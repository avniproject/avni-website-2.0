/**
 * Config, Sheet access and the Runs log. Config lives in Script Properties as one JSON value,
 * pushed from avni-google.json by `npm run google -- config`, so a change is live at once.
 */

function cfg() {
  const raw = PropertiesService.getScriptProperties().getProperty('CONFIG');
  return deepMerge(DEFAULT_CONFIG, raw ? JSON.parse(raw) : {});
}

function sheetId() { return PropertiesService.getScriptProperties().getProperty('SHEET_ID'); }

function ss() {
  const id = sheetId();
  if (!id) throw new Error('No Sheet yet: run `npm run google -- run setup`');
  return SpreadsheetApp.openById(id);
}

/** The tab, created with bold frozen headers if missing. */
function tab(name) {
  const book = ss();
  let sh = book.getSheetByName(name);
  if (!sh) {
    sh = book.insertSheet(name);
    sh.getRange(1, 1, 1, COLS[name].length).setValues([COLS[name]]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function appendObjs(name, objs) {
  if (!objs.length) return;
  const sh = tab(name);
  const rows = objs.map((o) => objToRow(COLS[name], o));
  sh.getRange(sh.getLastRow() + 1, 1, rows.length, COLS[name].length).setValues(rows);
}

function readObjs(name) {
  const sh = tab(name);
  const n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, COLS[name].length).getValues().map((r, i) => Object.assign(rowToObj(COLS[name], r), { _row: i + 2 }));
}

/** Row number of the first cell in `col` exactly equal to value, or 0. */
function findRow(name, col, value) {
  const sh = tab(name);
  const c = COLS[name].indexOf(col) + 1;
  if (sh.getLastRow() < 2) return 0;
  const hit = sh.getRange(2, c, sh.getLastRow() - 1, 1).createTextFinder(String(value)).matchEntireCell(true).findNext();
  return hit ? hit.getRow() : 0;
}

function stamp() { return new Date(); } // stored as a real date so Sheets and Looker Studio can filter by time
function today(offsetDays) { return Utilities.formatDate(new Date(Date.now() + (offsetDays || 0) * 86400000), 'Asia/Kolkata', 'yyyy-MM-dd'); }

/** Runs fn and writes one row to Runs: what ran, how it was started, result, time taken, build. */
function logged(action, via, fn) {
  const t0 = Date.now();
  let ok = true;
  let summary = '';
  try {
    const result = fn();
    summary = typeof result === 'string' ? result : JSON.stringify(result || '');
    return result;
  } catch (err) {
    ok = false;
    summary = String(err && err.stack || err);
    throw err;
  } finally {
    try {
      if (sheetId()) appendObjs('Runs', [{ 'Time': stamp(), 'Action': action, 'Via': via, 'OK': ok, 'ms': Date.now() - t0,
        'Summary': summary.slice(0, 2000), 'Build': BUILD.sha }]);
    } catch (e) { console.error('Runs log failed', e); }
    if (!ok && action !== 'health') notifyHealth('**Job failed: ' + action + '**\n' + summary.slice(0, 300));
  }
}
