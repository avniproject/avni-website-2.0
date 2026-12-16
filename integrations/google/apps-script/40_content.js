/**
 * Published blogs and case studies (from the site's /content-index.json) and their Google Analytics
 * numbers. Hourly: new posts are added to Content and announced. Daily: GA4 numbers refresh.
 * Looker Studio reads the Content and ContentDaily tabs.
 */

function syncContent() {
  const c = cfg();
  const r = UrlFetchApp.fetch(c.site.url.replace(/\/$/, '') + c.site.contentIndex, { muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) throw new Error('content index HTTP ' + r.getResponseCode());
  const items = JSON.parse(r.getContentText()).items || [];
  const known = {};
  readObjs('Content').forEach((o) => { known[o['Path']] = o; });
  const added = [];
  const sh = tab('Content');
  items.forEach((it) => {
    const path = normalisePath(it.path);
    const row = { 'Type': it.type, 'Title': it.title, 'Path': path, 'Published': it.date, 'Author': it.author || '', 'Topic': it.topic || '' };
    const old = known[path];
    if (!old) { added.push(Object.assign(row, { 'First seen': stamp() })); return; }
    // keep titles and dates in step with the site if someone edits a post
    if (old['Title'] !== it.title || String(old['Published']).slice(0, 10) !== it.date) {
      sh.getRange(old._row, 1, 1, 6).setValues([objToRow(COLS.Content.slice(0, 6), row)]);
    }
  });
  appendObjs('Content', added);
  added.forEach((a) => {
    const text = '📰 **New ' + (a['Type'] === 'blog' ? 'blog post' : 'case study') + ' published: ' + a['Title'] + '**\n' + c.site.url.replace(/\/$/, '') + a['Path'];
    discord('reports', text);
  });
  return items.length + ' items, ' + added.length + ' new';
}

/** Pulls daily views per page from GA4 into ContentDaily, then totals into Content. */
function syncAnalytics() {
  const c = cfg();
  if (!c.ga4.propertyId) return 'skipped: no ga4.propertyId';
  const props = PropertiesService.getScriptProperties();
  const firstRun = !props.getProperty('GA_BACKFILLED');
  const days = firstRun ? c.ga4.backfillDays : c.ga4.refreshDays; // GA keeps adjusting the last few days
  const start = today(-days);
  const content = {};
  readObjs('Content').forEach((o) => { content[o['Path']] = o; });

  const report = AnalyticsData.Properties.runReport({
    dateRanges: [{ startDate: start, endDate: 'today' }],
    dimensions: [{ name: 'date' }, { name: 'pagePath' }],
    metrics: [{ name: 'screenPageViews' }, { name: 'activeUsers' }, { name: 'userEngagementDuration' }],
    dimensionFilter: { orGroup: { expressions: [
      { filter: { fieldName: 'pagePath', stringFilter: { matchType: 'BEGINS_WITH', value: '/blog/' } } },
      { filter: { fieldName: 'pagePath', stringFilter: { matchType: 'BEGINS_WITH', value: '/resources/case-studies/' } } },
    ] } },
    limit: 100000,
  }, 'properties/' + c.ga4.propertyId);

  const byKey = {};
  (report.rows || []).forEach((row) => {
    const d = row.dimensionValues[0].value;
    const date = d.slice(0, 4) + '-' + d.slice(4, 6) + '-' + d.slice(6, 8);
    const path = normalisePath(row.dimensionValues[1].value);
    if (!content[path]) return; // listing pages, old URLs, typos
    const k = date + '|' + path;
    const m = row.metricValues.map((x) => Number(x.value));
    const cur = byKey[k] || { 'Date': date, 'Path': path, 'Type': content[path]['Type'], 'Title': content[path]['Title'], 'Views': 0, 'Users': 0, 'Engaged sec': 0 };
    cur['Views'] += m[0]; cur['Users'] += m[1]; cur['Engaged sec'] += Math.round(m[2]);
    byKey[k] = cur;
  });

  // replace the refreshed window, keep older days as they are
  const sh = tab('ContentDaily');
  const keep = readObjs('ContentDaily').filter((o) => fmtDate(o['Date']) < start);
  const rows = keep.map((o) => Object.assign(o, { 'Date': fmtDate(o['Date']) })).concat(Object.keys(byKey).map((k) => byKey[k]));
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, COLS.ContentDaily.length).clearContent();
  appendObjs('ContentDaily', rows);
  props.setProperty('GA_BACKFILLED', 'yes');

  // totals per post
  const d7 = today(-7); const d28 = today(-28);
  const tot = {};
  rows.forEach((o) => {
    const t = tot[o['Path']] || (tot[o['Path']] = { v7: 0, v28: 0, all: 0, u28: 0, eng: 0, users: 0 });
    t.all += o['Views']; t.eng += o['Engaged sec']; t.users += o['Users'];
    if (o['Date'] >= d28) { t.v28 += o['Views']; t.u28 += o['Users']; }
    if (o['Date'] >= d7) t.v7 += o['Views'];
  });
  const csh = tab('Content');
  const now = stamp();
  Object.keys(content).forEach((p) => {
    const t = tot[p] || { v7: 0, v28: 0, all: 0, u28: 0, eng: 0, users: 0 };
    csh.getRange(content[p]._row, 8, 1, 6).setValues([[t.v7, t.v28, t.all, t.u28, t.users ? Math.round(t.eng / t.users) : 0, now]]);
  });
  return Object.keys(byKey).length + ' day-page rows since ' + start;
}

function fmtDate(v) { return v instanceof Date ? Utilities.formatDate(v, 'Asia/Kolkata', 'yyyy-MM-dd') : String(v).slice(0, 10); }
