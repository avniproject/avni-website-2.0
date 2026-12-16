import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';

const lib = createRequire(import.meta.url)('../apps-script/00_lib.js');

test('validateSubmission: cleans, lowercases, rejects bad input', () => {
  const ok = lib.validateSubmission({ type: 'contact', email: ' Asha@Example.ORG ', name: '  Asha\u0007 ', newsletter: true, id: 'abc12345-x' });
  assert.equal(ok.ok, true);
  assert.equal(ok.value.email, 'asha@example.org');
  assert.equal(ok.value.name, 'Asha');
  assert.equal(ok.value.newsletter, true);
  assert.equal(lib.validateSubmission({ type: 'contact', email: 'nope' }).error, 'bad email');
  assert.equal(lib.validateSubmission({ type: 'hack', email: 'a@b.org' }).error, 'unknown type');
  assert.equal(lib.validateSubmission({ type: 'contact', email: 'a@b.org', website: 'x' }).error, 'spam');
  assert.equal(lib.validateSubmission({ type: 'contact', email: 'a@b.org', id: 'bad id!' }).value.id, '');
  assert.equal(lib.validateSubmission({ type: 'contact', email: 'a@b.org', newsletter: 'yes' }).value.newsletter, false);
  assert.equal(lib.validateSubmission({ type: 'contact', email: 'a@b.org', message: 'x'.repeat(9000) }).value.message.length, 5000);
});

test('sheetSafe: submitted formulas are stored as text', () => {
  assert.equal(lib.sheetSafe('=HYPERLINK("x")'), '\'=HYPERLINK("x")');
  assert.equal(lib.sheetSafe('+91 98'), "'+91 98");
  assert.equal(lib.sheetSafe('Asha'), 'Asha');
  assert.equal(lib.sheetSafe(5), 5);
});

test('mergeLead: one row per person, team columns and consent kept', () => {
  const a = lib.mergeLead(null, { type: 'newsletter', email: 'a@b.org', newsletter: true }, 'T1');
  assert.equal(a['Sources'], 'newsletter');
  assert.equal(a['Newsletter consent'], 'Yes');
  assert.equal(a['Consent at'], 'T1');
  assert.equal(a['Status'], 'New');
  const withTeam = { ...a, 'Status': 'Contacted', 'Owner': 'Ravi', 'Notes': 'call Monday' };
  const b = lib.mergeLead(withTeam, { type: 'contact', email: 'a@b.org', name: 'Asha', message: 'hi', newsletter: false }, 'T2');
  assert.equal(b['Sources'], 'newsletter, contact');
  assert.equal(b['Submissions'], 2);
  assert.equal(b['First seen'], 'T1');
  assert.equal(b['Last seen'], 'T2');
  assert.equal(b['Name'], 'Asha');
  assert.equal(b['Newsletter consent'], 'Yes'); // not withdrawn by a later form
  assert.equal(b['Consent at'], 'T1');
  assert.equal(b['Status'], 'Contacted');
  assert.equal(b['Owner'], 'Ravi');
  assert.equal(b['Notes'], 'call Monday');
});

test('leadDiscordText: never includes email or phone', () => {
  const t = lib.leadDiscordText({ type: 'signup', email: 'a@b.org', phone: '+91 9999999999', organisation: 'Asha Trust', country: 'India' }, 7);
  assert.match(t, /Asha Trust/);
  assert.doesNotMatch(t, /a@b\.org|9999/);
});

test('isReportDay: 2nd and 4th Mondays only', () => {
  const nths = [2, 4];
  // December 2026: Mondays are 7, 14, 21, 28
  assert.equal(lib.isReportDay(7, 1, nths), false);
  assert.equal(lib.isReportDay(14, 1, nths), true);
  assert.equal(lib.isReportDay(21, 1, nths), false);
  assert.equal(lib.isReportDay(28, 1, nths), true);
  assert.equal(lib.isReportDay(14, 2, nths), false); // a Tuesday
  assert.equal(lib.isReportDay(8, 1, nths), true); // earliest possible 2nd Monday
  assert.equal(lib.isReportDay(29, 1, nths), false); // a 5th Monday
});

test('nextHealthState: alert on down after 2 fails, remind every 6 h, then fixed', () => {
  const s = { failuresBeforeAlert: 2, remindEveryHours: 6 };
  const H = 3600000;
  let r = lib.nextHealthState(undefined, false, 0, s);
  assert.equal(r.alert, null);
  r = lib.nextHealthState(r.state, false, 0.5 * H, s);
  assert.equal(r.alert, 'down');
  r = lib.nextHealthState(r.state, false, 1 * H, s);
  assert.equal(r.alert, null);
  r = lib.nextHealthState(r.state, false, 6.6 * H, s);
  assert.equal(r.alert, 'still');
  r = lib.nextHealthState(r.state, true, 7 * H, s);
  assert.equal(r.alert, 'fixed');
  assert.equal(r.downForMs, 7 * H);
  r = lib.nextHealthState(r.state, true, 7.5 * H, s);
  assert.equal(r.alert, null);
  // one blip that recovers never alerts
  r = lib.nextHealthState(undefined, false, 0, s);
  r = lib.nextHealthState(r.state, true, H, s);
  assert.equal(r.alert, null);
});

test('changedPaths: logs setting changes, hides secret values', () => {
  const out = lib.changedPaths(
    { schedule: { digestHour: 9 }, discord: { leads: 'https://old' }, people: { reports: ['a@b.org'] } },
    { schedule: { digestHour: 10 }, discord: { leads: 'https://new' }, people: { reports: ['a@b.org'] } });
  assert.deepEqual(out, ['schedule.digestHour = 10', 'discord.leads (changed)']);
});

test('normalisePath: GA paths match content paths', () => {
  assert.equal(lib.normalisePath('/blog/x'), '/blog/x/');
  assert.equal(lib.normalisePath('/blog/x/?utm_source=y#top'), '/blog/x/');
  assert.equal(lib.normalisePath('/sitemap.xml'), '/sitemap.xml');
});

test('example config has every section the defaults have', () => {
  const example = JSON.parse(readFileSync(new URL('../avni-google.example.json', import.meta.url)));
  Object.keys(lib.DEFAULT_CONFIG).forEach((k) => assert.ok(k in example, 'missing ' + k));
  Object.keys(lib.DEFAULT_CONFIG.schedule).forEach((k) => assert.ok(k in example.schedule, 'missing schedule.' + k));
});

test('every column list used by the script exists', () => {
  ['Leads', 'Log', 'Health', 'Content', 'ContentDaily', 'Runs'].forEach((t) => assert.ok(lib.COLS[t].length > 3));
  // syncAnalytics writes 6 values from column 8 of Content
  assert.equal(lib.COLS.Content.indexOf('Views 7d'), 7);
  assert.equal(lib.COLS.Content.length, 13);
});
