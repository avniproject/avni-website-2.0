/**
 * Pure helpers: no Google services here, so tests/lib.test.mjs can run them in Node.
 * Everything that touches Sheets, Gmail or the web lives in the other files.
 */

// Defaults for every setting. avni-google.json overrides any of them (deep merge).
const DEFAULT_CONFIG = {
  site: {
    url: 'https://avni-website-new.netlify.app',
    mustContain: 'Avni',
    slowMs: 5000,
    pages: ['/', '/features/', '/solutions/', '/pricing/', '/blog/', '/resources/case-studies/', '/resources/faq/',
      '/contact/', '/signup/', '/getting-started/', '/about/', '/sitemap.xml', '/robots.txt'],
    redirects: [], // [["/old-path", "/new-path/"], ...]
    contentIndex: '/content-index.json',
    bookingUrl: 'https://calendly.com/avnisupport-samanvayfoundation/product-demo-and-discussion',
  },
  schedule: {
    healthEveryMinutes: 30, // Apps Script allows 1, 5, 10, 15 or 30
    failuresBeforeAlert: 2,
    remindEveryHours: 6,
    e2eHour: 6,
    digestHour: 9,
    reportHour: 9,
    reportMondays: [2, 4], // 2nd and 4th Monday of the month
    reportDays: 14,
    staleLeadDays: 2,
    nightlyHour: 2,
    healthKeepDays: 30,
  },
  ga4: { propertyId: '', refreshDays: 7, backfillDays: 365 },
  drive: { folderId: '' }, // a folder in the team Shared Drive, so no file belongs to one person
  links: { lookerStudio: '' },
  // Personal data and keys: kept out of logs (see SECRET_KEYS)
  people: { leadAlerts: [], healthAlerts: [], reports: [] },
  discord: { leads: '', health: '', reports: '' },
};

// Top-level config sections whose values never appear in logs or Discord
const SECRET_KEYS = ['people', 'discord', 'admin'];

const LEAD_TYPES = ['contact', 'newsletter', 'signup', 'demo', 'test'];

const COLS = {
  Leads: ['Email', 'Name', 'Organisation', 'Phone', 'Country', 'Sector', 'Sources', 'First seen', 'Last seen',
    'Submissions', 'Latest message', 'Newsletter consent', 'Consent at', 'Status', 'Owner', 'Next follow-up', 'Notes'],
  Log: ['Received at', 'Id', 'Type', 'Via', 'Email', 'Name', 'Organisation', 'Phone', 'Country', 'Sector', 'Message',
    'Newsletter', 'Page', 'Raw'],
  Health: ['Time', 'Check', 'Target', 'OK', 'Code', 'ms', 'Detail'],
  Content: ['Type', 'Title', 'Path', 'Published', 'Author', 'Topic', 'First seen', 'Views 7d', 'Views 28d',
    'Views all', 'Users 28d', 'Avg engaged sec', 'Updated'],
  ContentDaily: ['Date', 'Path', 'Type', 'Title', 'Views', 'Users', 'Engaged sec'],
  Runs: ['Time', 'Action', 'Via', 'OK', 'ms', 'Summary', 'Build'],
};

const STATUSES = ['New', 'Contacted', 'Demo done', 'Trial', 'Won', 'Lost', 'Not a fit'];

function isObj(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }

function deepMerge(base, over) {
  if (!isObj(over)) return base;
  const out = Object.assign({}, base);
  Object.keys(over).forEach((k) => { out[k] = isObj(base[k]) && isObj(over[k]) ? deepMerge(base[k], over[k]) : over[k]; });
  return out;
}

/** Dotted paths that differ between two configs; values under SECRET_KEYS are shown as "(changed)". */
function changedPaths(before, after, prefix) {
  const out = [];
  const keys = Array.from(new Set(Object.keys(before || {}).concat(Object.keys(after || {}))));
  keys.forEach((k) => {
    const path = prefix ? prefix + '.' + k : k;
    const a = (before || {})[k];
    const b = (after || {})[k];
    if (isObj(a) && isObj(b)) { out.push.apply(out, changedPaths(a, b, path)); return; }
    if (JSON.stringify(a) === JSON.stringify(b)) return;
    const secret = SECRET_KEYS.indexOf(path.split('.')[0]) >= 0;
    out.push(secret ? path + ' (changed)' : path + ' = ' + JSON.stringify(b));
  });
  return out;
}

function cleanText(v, max) {
  if (v === undefined || v === null) return '';
  return String(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max || 500);
}

/** Stops a submitted value from running as a spreadsheet formula. */
function sheetSafe(v) {
  return typeof v === 'string' && /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Checks a form submission from the website. Returns {ok, error?, value?}. */
function validateSubmission(body) {
  if (!isObj(body)) return { ok: false, error: 'not json' };
  if (body.website) return { ok: false, error: 'spam' }; // hidden trap field, people never fill it
  const type = cleanText(body.type, 20);
  if (LEAD_TYPES.indexOf(type) < 0) return { ok: false, error: 'unknown type' };
  const email = cleanText(body.email, 200).toLowerCase();
  if (!EMAIL_RE.test(email)) return { ok: false, error: 'bad email' };
  const id = cleanText(body.id, 64);
  return {
    ok: true,
    value: {
      id: /^[A-Za-z0-9-]{8,64}$/.test(id) ? id : '',
      type: type,
      email: email,
      name: cleanText(body.name, 200),
      organisation: cleanText(body.organisation, 200),
      phone: cleanText(body.phone, 40),
      country: cleanText(body.country, 80),
      sector: cleanText(body.sector, 120),
      message: cleanText(body.message, 5000),
      newsletter: body.newsletter === true,
      page: cleanText(body.page, 500),
    },
  };
}

/** The Leads row after a new submission. Team columns (Status, Owner, follow-up, Notes) are kept. */
function mergeLead(existing, sub, nowIso) {
  const e = existing || {};
  const sources = String(e['Sources'] || '').split(',').map((s) => s.trim()).filter(Boolean);
  if (sources.indexOf(sub.type) < 0) sources.push(sub.type);
  const consentGiven = e['Newsletter consent'] === 'Yes' || sub.newsletter;
  return Object.assign({}, e, {
    'Email': sub.email,
    'Name': sub.name || e['Name'] || '',
    'Organisation': sub.organisation || e['Organisation'] || '',
    'Phone': sub.phone || e['Phone'] || '',
    'Country': sub.country || e['Country'] || '',
    'Sector': sub.sector || e['Sector'] || '',
    'Sources': sources.join(', '),
    'First seen': e['First seen'] || nowIso,
    'Last seen': nowIso,
    'Submissions': (Number(e['Submissions']) || 0) + 1,
    'Latest message': sub.message || e['Latest message'] || '',
    // consent stays until the person withdraws it; a later form without the tick doesn't remove it
    'Newsletter consent': consentGiven ? 'Yes' : 'No',
    'Consent at': e['Newsletter consent'] === 'Yes' ? e['Consent at'] : (sub.newsletter ? nowIso : ''),
    'Status': e['Status'] || 'New',
  });
}

/** Discord gets no email or phone: name, organisation, source and country only. */
function leadDiscordText(sub, rowNumber) {
  const who = sub.organisation || sub.name || 'Someone';
  const parts = [sub.type, sub.sector, sub.country].filter(Boolean).join(' · ');
  return '**New lead: ' + who + '**\n' + parts + (rowNumber ? ' · Leads row ' + rowNumber : '');
}

/** Monday that is the nth Monday of its month, for n in `nths`. weekday: 1 = Monday ... 7 = Sunday. */
function isReportDay(dayOfMonth, weekday, nths) {
  return weekday === 1 && nths.indexOf(Math.ceil(dayOfMonth / 7)) >= 0;
}

/**
 * Health alert logic for one check. Alerts only when the state changes, with a reminder every
 * remindEveryHours while it stays broken. A check must fail failuresBeforeAlert times in a row first.
 */
function nextHealthState(prev, ok, nowMs, sched) {
  const p = prev || { fails: 0, down: false, since: null, lastAlert: 0 };
  const since = p.since == null ? nowMs : p.since; // time of the first failure in this run of failures
  if (ok) {
    if (p.down) return { state: { fails: 0, down: false, since: null, lastAlert: 0 }, alert: 'fixed', downForMs: nowMs - since };
    return { state: { fails: 0, down: false, since: null, lastAlert: 0 }, alert: null };
  }
  const fails = p.fails + 1;
  if (!p.down && fails >= sched.failuresBeforeAlert) {
    return { state: { fails: fails, down: true, since: since, lastAlert: nowMs }, alert: 'down' };
  }
  if (p.down && nowMs - p.lastAlert >= sched.remindEveryHours * 3600000) {
    return { state: Object.assign({}, p, { fails: fails, lastAlert: nowMs }), alert: 'still', downForMs: nowMs - since };
  }
  return { state: Object.assign({}, p, { fails: fails, since: since }), alert: null };
}

function rowToObj(cols, row) { const o = {}; cols.forEach((c, i) => { o[c] = row[i]; }); return o; }
function objToRow(cols, obj) { return cols.map((c) => sheetSafe(obj[c] === undefined ? '' : obj[c])); }

/** "/blog/x" and "/blog/x/?utm=1" both become "/blog/x/" so GA paths match the content list. */
function normalisePath(p) {
  let s = String(p || '').split('?')[0].split('#')[0];
  if (!s.startsWith('/')) s = '/' + s;
  if (!/\.[a-z0-9]+$/i.test(s) && !s.endsWith('/')) s += '/';
  return s;
}

function minutesText(ms) {
  const m = Math.round(ms / 60000);
  return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + (m % 60) + ' min';
}

if (typeof module !== 'undefined') {
  module.exports = { DEFAULT_CONFIG, SECRET_KEYS, COLS, STATUSES, deepMerge, changedPaths, cleanText, sheetSafe,
    validateSubmission, mergeLead, leadDiscordText, isReportDay, nextHealthState, rowToObj, objToRow, normalisePath,
    minutesText };
}
