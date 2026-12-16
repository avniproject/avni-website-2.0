/**
 * The lead inbox (web app). The website posts JSON as text/plain (no CORS pre-check).
 * Posts with an "action" are admin commands from the Claude CLI and need the admin key.
 */

function doGet(e) {
  if (e && e.parameter && e.parameter.ping) return json({ ok: true, build: BUILD.sha });
  return json({ ok: true });
}

function doPost(e) {
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json({ ok: false, error: 'not json' }); }
  if (body && body.action) return json(admin(body));
  return json(receive(body, 'inbox'));
}

/** Saves one submission: Log row always, Leads row added or updated, alerts. */
function receive(body, via) {
  const v = validateSubmission(body);
  if (!v.ok) return { ok: v.error === 'spam', error: v.error }; // spam gets "ok" so bots learn nothing
  const sub = v.value;
  if (!sub.id) sub.id = Utilities.getUuid();
  if (rateLimited(sub.email)) return { ok: false, error: 'too many' };

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  let row;
  try {
    if (findRow('Log', 'Id', sub.id)) return { ok: true, duplicate: true }; // same submission via the backup path
    const now = stamp();
    appendObjs('Log', [{ 'Received at': now, 'Id': sub.id, 'Type': sub.type, 'Via': via, 'Email': sub.email,
      'Name': sub.name, 'Organisation': sub.organisation, 'Phone': sub.phone, 'Country': sub.country,
      'Sector': sub.sector, 'Message': sub.message, 'Newsletter': sub.newsletter, 'Page': sub.page,
      'Raw': JSON.stringify(body).slice(0, 4000) }]);
    if (sub.type === 'test') return { ok: true, id: sub.id };
    row = findRow('Leads', 'Email', sub.email);
    const sh = tab('Leads');
    const existing = row ? rowToObj(COLS.Leads, sh.getRange(row, 1, 1, COLS.Leads.length).getValues()[0]) : null;
    const merged = objToRow(COLS.Leads, mergeLead(existing, sub, now));
    if (row) sh.getRange(row, 1, 1, merged.length).setValues([merged]);
    else { row = sh.getLastRow() + 1; sh.getRange(row, 1, 1, merged.length).setValues([merged]); }
  } finally {
    lock.releaseLock();
  }
  notifyLead(sub, row);
  return { ok: true, id: sub.id };
}

/** At most 5 submissions per email per 10 minutes. */
function rateLimited(email) {
  const cache = CacheService.getScriptCache();
  const key = 'rl:' + email;
  const n = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(n), 600);
  return n > 5;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
