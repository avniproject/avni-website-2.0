/**
 * Setup, timers, the backup Form, the nightly sweep and admin commands from the Claude CLI
 * (integrations/google/tools/gas.mjs). Admin commands need the admin key; only its SHA-256
 * hash is in this code (zz_build.js), the key itself stays in avni-google.json.
 */

function admin(body) {
  if (!body.key || sha256(body.key) !== BUILD.adminKeyHash) return { ok: false, error: 'bad key' };
  const via = 'cli';
  try {
    switch (body.action) {
      case 'setConfig': return { ok: true, result: logged('setConfig', via, () => setConfig(body.config, body.webAppUrl)) };
      case 'setup': return { ok: true, result: logged('setup', via, setup) };
      case 'health': return { ok: true, result: logged('health', via, () => health(false)) };
      case 'e2e': return { ok: true, result: logged('e2e', via, () => health(true)) };
      case 'digest': return { ok: true, result: logged('digest', via, digest) };
      case 'report': return { ok: true, result: logged('report', via, () => report(true)) };
      case 'content': return { ok: true, result: logged('content', via, syncContent) };
      case 'analytics': return { ok: true, result: logged('analytics', via, syncAnalytics) };
      case 'nightly': return { ok: true, result: logged('nightly', via, nightly) };
      case 'deletePerson': return { ok: true, result: logged('deletePerson', via, () => deletePerson(body.arg)) };
      case 'status': return { ok: true, result: status() };
      default: return { ok: false, error: 'unknown action' };
    }
  } catch (e) {
    return { ok: false, error: String(e && e.message || e) };
  }
}

function sha256(s) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8)
    .map((b) => ('0' + (b & 0xff).toString(16)).slice(-2)).join('');
}

/** Stores the whole config JSON; logs which settings changed (secret values hidden). */
function setConfig(config, webAppUrl) {
  const props = PropertiesService.getScriptProperties();
  const before = JSON.parse(props.getProperty('CONFIG') || '{}');
  props.setProperty('CONFIG', JSON.stringify(config));
  if (webAppUrl) props.setProperty('WEB_APP_URL', webAppUrl);
  const changes = changedPaths(before, config);
  return changes.length ? changes.join('; ') : 'no changes';
}

/** Creates (once) the Sheet, tabs, backup Form and timers. Safe to run again. */
function setup() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('SHEET_ID')) {
    const book = SpreadsheetApp.create('Avni website leads');
    props.setProperty('SHEET_ID', book.getId());
  }
  const book = ss();
  Object.keys(COLS).forEach(tab);
  const first = book.getSheetByName('Sheet1');
  if (first && book.getSheets().length > 1) book.deleteSheet(first);

  // Leads: dropdowns for the team, and only the script may touch Log, Health, Runs, ContentDaily
  const leads = tab('Leads');
  const col = (name) => COLS.Leads.indexOf(name) + 1;
  leads.getRange(2, col('Status'), 5000, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
  leads.getRange(2, col('Next follow-up'), 5000, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireDate().build());
  ['Log', 'Health', 'Runs', 'ContentDaily'].forEach((n) => {
    const sh = tab(n);
    if (!sh.getProtections(SpreadsheetApp.ProtectionType.SHEET).length) {
      const p = sh.protect().setDescription('Written by the script only');
      p.removeEditors(p.getEditors()).addEditor(Session.getEffectiveUser());
    }
  });
  book.setActiveSheet(leads);
  book.moveActiveSheet(1);

  const form = setupBackupForm(book);
  const moved = moveToSharedDrive(book.getId());
  installTriggers();
  const runsAs = Session.getEffectiveUser().getEmail();
  props.setProperty('TIMER_OWNER', runsAs);
  return { sheetUrl: book.getUrl(), backupFormUrl: form.postUrl, backupFormEntry: form.entry, runsAs: runsAs, movedToSharedDrive: moved };
}

/** Puts the Sheet, the backup Form and this script in the team's Shared Drive folder (config drive.folderId). */
function moveToSharedDrive(sheetFileId) {
  const folderId = cfg().drive.folderId;
  if (!folderId) return 'no drive.folderId set: files stay in the owner\'s My Drive';
  const folder = DriveApp.getFolderById(folderId);
  const ids = [sheetFileId, PropertiesService.getScriptProperties().getProperty('BACKUP_FORM_ID'), ScriptApp.getScriptId()];
  ids.filter(Boolean).forEach((id) => {
    const f = DriveApp.getFileById(id);
    if (!f.getParents().hasNext() || f.getParents().next().getId() !== folderId) f.moveTo(folder);
  });
  return 'Sheet, Form and script are in folder ' + folder.getName();
}

/** A one-question Google Form the website falls back to if the inbox fails. */
function setupBackupForm(book) {
  const props = PropertiesService.getScriptProperties();
  let form = props.getProperty('BACKUP_FORM_ID') ? FormApp.openById(props.getProperty('BACKUP_FORM_ID')) : null;
  if (!form) {
    form = FormApp.create('Avni website leads (backup)');
    form.addParagraphTextItem().setTitle('payload');
    form.setDestination(FormApp.DestinationType.SPREADSHEET, book.getId());
    props.setProperty('BACKUP_FORM_ID', form.getId());
  }
  try { form.setRequireLogin(false); } catch (e) { /* only exists on Workspace accounts */ }
  form.setCollectEmail(false);
  const item = form.getItems()[0].asParagraphTextItem();
  const prefill = form.createResponse().withItemResponse(item.createResponse('x')).toPrefilledUrl();
  const entry = 'entry.' + prefill.match(/entry\.(\d+)=/)[1];
  const view = form.getPublishedUrl();
  props.setProperty('BACKUP_FORM_VIEW', view);
  return { postUrl: view.replace(/\/viewform.*$/, '/formResponse'), entry: entry };
}

/** Nightly: copy backup Form entries that never reached Log, and trim old Health rows. */
function nightly() {
  const book = ss();
  const backup = book.getSheets().filter((s) => s.getFormUrl && s.getFormUrl())[0];
  let copied = 0;
  if (backup && backup.getLastRow() > 1) {
    backup.getRange(2, 2, backup.getLastRow() - 1, 1).getValues().forEach((r) => {
      let body; try { body = JSON.parse(r[0]); } catch (e) { return; }
      if (body.id && findRow('Log', 'Id', body.id)) return;
      const res = receive(body, 'backup');
      if (res.ok && !res.duplicate) copied++;
    });
  }
  const keepFrom = Date.now() - cfg().schedule.healthKeepDays * 86400000;
  const h = tab('Health');
  const times = h.getLastRow() > 1 ? h.getRange(2, 1, h.getLastRow() - 1, 1).getValues() : [];
  const old = times.filter((t) => new Date(t[0]).getTime() < keepFrom).length; // rows are in time order
  if (old) h.deleteRows(2, old);
  return copied + ' copied from backup, ' + old + ' old health rows removed';
}

function deletePerson(email) {
  const e = String(email || '').toLowerCase().trim();
  if (!e) throw new Error('give an email');
  let n = 0;
  ['Leads', 'Log'].forEach((name) => {
    const rows = readObjs(name).filter((o) => String(o['Email']).toLowerCase() === e).map((o) => o._row).reverse();
    rows.forEach((r) => { tab(name).deleteRow(r); n++; });
  });
  return n + ' rows removed'; // the email itself is not logged
}

function status() {
  const props = PropertiesService.getScriptProperties();
  const runs = readObjs('Runs').slice(-15).map((o) => [fmtTime(o['Time']), o['Action'], o['Via'], o['OK'], String(o['Summary']).slice(0, 120)]);
  return {
    build: BUILD, sheet: sheetLink(), webApp: props.getProperty('WEB_APP_URL'),
    runsAs: Session.getEffectiveUser().getEmail(), timerOwner: props.getProperty('TIMER_OWNER'),
    counts: { leads: tab('Leads').getLastRow() - 1, log: tab('Log').getLastRow() - 1, content: tab('Content').getLastRow() - 1 },
    triggers: ScriptApp.getProjectTriggers().map((t) => t.getHandlerFunction()),
    health: JSON.parse(props.getProperty('HEALTH_STATE') || '{}'),
    lastRuns: runs,
  };
}
function fmtTime(v) { return v instanceof Date ? Utilities.formatDate(v, 'Asia/Kolkata', 'yyyy-MM-dd HH:mm') : String(v); }

/**
 * Timer functions. Times are India time (appsscript.json). Timers run as the account that last ran
 * setup (TIMER_OWNER). After a handover, the old account's timers delete themselves the next time they
 * fire, so nothing runs twice and nothing depends on one person staying.
 */
function timer(action, fn) {
  const me = Session.getEffectiveUser().getEmail();
  const owner = PropertiesService.getScriptProperties().getProperty('TIMER_OWNER');
  if (owner && me && owner !== me) {
    ScriptApp.getProjectTriggers().forEach((t) => ScriptApp.deleteTrigger(t));
    console.log('Timers of ' + me + ' removed: ' + owner + ' runs them now');
    return;
  }
  logged(action, 'timer', fn);
}
function tHealth() { timer('health', () => health(false)); }
function tE2E() { timer('e2e', () => health(true)); }
function tDigest() { timer('digest', digest); }
function tReport() { timer('report', () => report(false)); }
function tContent() { timer('content', syncContent); }
function tAnalytics() { timer('analytics', syncAnalytics); }
function tNightly() { timer('nightly', nightly); }

function installTriggers() {
  ScriptApp.getProjectTriggers().forEach((t) => ScriptApp.deleteTrigger(t));
  const s = cfg().schedule;
  ScriptApp.newTrigger('tHealth').timeBased().everyMinutes(s.healthEveryMinutes).create();
  ScriptApp.newTrigger('tE2E').timeBased().everyDays(1).atHour(s.e2eHour).create();
  ScriptApp.newTrigger('tDigest').timeBased().everyDays(1).atHour(s.digestHour).create();
  ScriptApp.newTrigger('tReport').timeBased().onWeekDay(ScriptApp.WeekDay.MONDAY).atHour(s.reportHour).create();
  ScriptApp.newTrigger('tContent').timeBased().everyHours(1).create();
  ScriptApp.newTrigger('tAnalytics').timeBased().everyDays(1).atHour(7).create();
  ScriptApp.newTrigger('tNightly').timeBased().everyDays(1).atHour(s.nightlyHour).create();
}
