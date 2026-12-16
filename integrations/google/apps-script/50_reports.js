/** The 9 am daily digest, and the report on the 2nd and 4th Monday of each month. */

function digest() {
  const c = cfg();
  const yesterday = today(-1);
  const leads = readObjs('Leads');
  const fresh = leads.filter((l) => String(l['First seen']).slice(0, 10) === yesterday || fmtDate(l['First seen']) === yesterday);
  const staleBefore = today(-c.schedule.staleLeadDays);
  const stale = leads.filter((l) => l['Status'] === 'New' && fmtDate(l['First seen']) < staleBefore);
  const h = healthSummary(1);
  const html = section('New leads yesterday (' + fresh.length + ')', leadTable(fresh))
    + section('Still "New" after ' + c.schedule.staleLeadDays + ' days (' + stale.length + ')', leadTable(stale))
    + section('Website health, last 24 hours', '<p>' + h.uptime + '% of checks passed · ' + h.failures + ' failed checks</p>')
    + footer();
  mail(c.people.reports.length ? c.people.reports : c.people.leadAlerts, 'Avni website daily: ' + fresh.length + ' new leads, ' + stale.length + ' waiting', html);
  return fresh.length + ' new, ' + stale.length + ' stale';
}

/** Runs every Monday; sends only on the configured Mondays unless forced. */
function report(force) {
  const c = cfg();
  const now = new Date();
  const dom = Number(Utilities.formatDate(now, 'Asia/Kolkata', 'd'));
  const weekday = Number(Utilities.formatDate(now, 'Asia/Kolkata', 'u'));
  if (!force && !isReportDay(dom, weekday, c.schedule.reportMondays)) return 'not a report Monday';
  const days = c.schedule.reportDays;
  const from = today(-days);

  const leads = readObjs('Leads');
  const fresh = leads.filter((l) => fmtDate(l['First seen']) >= from);
  const bySource = countBy(fresh, (l) => String(l['Sources']).split(',')[0].trim() || 'unknown');
  const byStatus = countBy(leads, (l) => l['Status'] || 'New');

  const content = readObjs('Content');
  const published = content.filter((o) => fmtDate(o['Published']) >= from);
  const daily = readObjs('ContentDaily').filter((o) => fmtDate(o['Date']) >= from);
  const periodViews = {};
  daily.forEach((o) => { periodViews[o['Path']] = (periodViews[o['Path']] || 0) + Number(o['Views']); });
  const titleOf = {}; content.forEach((o) => { titleOf[o['Path']] = o; });
  const top = Object.keys(periodViews).sort((a, b) => periodViews[b] - periodViews[a]).slice(0, 10);
  const totalBlog = sum(daily.filter((o) => o['Type'] === 'blog'), 'Views');
  const totalCase = sum(daily.filter((o) => o['Type'] !== 'blog'), 'Views');
  const allTime = content.slice().sort((a, b) => Number(b['Views all']) - Number(a['Views all'])).slice(0, 5);
  const h = healthSummary(days);
  const base = c.site.url.replace(/\/$/, '');

  const html = '<h2 style="font:600 20px sans-serif;color:#0b2540">Avni website: last ' + days + ' days</h2>'
    + kpis([['New leads', fresh.length], ['Posts published', published.length], ['Blog views', totalBlog], ['Case study views', totalCase], ['Uptime', h.uptime + '%']])
    + section('Leads by source', table(['Source', 'Leads'], Object.keys(bySource).map((k) => [k, bySource[k]])))
    + section('All leads by status', table(['Status', 'Leads'], STATUSES.filter((s) => byStatus[s]).map((s) => [s, byStatus[s]])))
    + section('Published in this period', published.length ? table(['Type', 'Title', 'Date'], published.map((o) => [o['Type'], link(base + o['Path'], o['Title']), fmtDate(o['Published'])])) : '<p>Nothing new.</p>')
    + section('Most read in this period', top.length ? table(['Title', 'Type', 'Views'], top.map((p) => [link(base + p, (titleOf[p] || {})['Title'] || p), (titleOf[p] || {})['Type'] || '', periodViews[p]])) : '<p>No Google Analytics data yet.</p>')
    + section('Most read of all time', table(['Title', 'Views'], allTime.map((o) => [link(base + o['Path'], o['Title']), o['Views all']])))
    + section('Website health', '<p>' + h.uptime + '% of checks passed · ' + h.failures + ' failed checks</p>')
    + footer();
  mail(c.people.reports, 'Avni website report: ' + fresh.length + ' leads, ' + (totalBlog + totalCase) + ' views (' + days + ' days)', html);
  discord('reports', '📊 **Fortnightly report sent** · ' + fresh.length + ' new leads · ' + published.length + ' posts published · ' + (totalBlog + totalCase) + ' views · uptime ' + h.uptime + '%');
  return fresh.length + ' leads, ' + published.length + ' published, ' + (totalBlog + totalCase) + ' views';
}

function healthSummary(days) {
  const from = Date.now() - days * 86400000;
  const rows = readObjs('Health').filter((o) => new Date(o['Time']).getTime() >= from);
  const bad = rows.filter((o) => o['OK'] !== true && o['OK'] !== 'TRUE').length;
  return { uptime: rows.length ? Math.round((1 - bad / rows.length) * 1000) / 10 : 100, failures: bad };
}

function countBy(list, fn) { const o = {}; list.forEach((x) => { const k = fn(x); o[k] = (o[k] || 0) + 1; }); return o; }
function sum(list, col) { return list.reduce((s, o) => s + Number(o[col] || 0), 0); }
function link(href, text) { return '<a href="' + esc(href) + '" style="color:#2a7559">' + esc(text) + '</a>'; }
function section(title, inner) { return '<h3 style="font:600 15px sans-serif;color:#0b2540;margin:20px 0 6px">' + esc(title) + '</h3>' + inner; }
function table(head, rows) {
  const th = head.map((h) => '<th style="text-align:left;color:#667085;font-weight:600;padding:4px 14px 4px 0;border-bottom:1px solid #D0D5DD">' + h + '</th>').join('');
  const tr = rows.map((r) => '<tr>' + r.map((v) => '<td style="padding:4px 14px 4px 0;border-bottom:1px solid #EAECF0">' + (String(v).indexOf('<a ') === 0 ? v : esc(v)) + '</td>').join('') + '</tr>').join('');
  return '<table style="border-collapse:collapse;font:14px sans-serif">' + '<tr>' + th + '</tr>' + tr + '</table>';
}
function leadTable(list) {
  return list.length ? table(['Name', 'Organisation', 'Source', 'Status'], list.map((l) => [l['Name'], l['Organisation'], l['Sources'], l['Status']])) : '<p>None.</p>';
}
function kpis(items) {
  return '<table style="border-collapse:separate;border-spacing:8px 0;margin:8px -8px"><tr>' + items.map((k) =>
    '<td style="background:#E8F3EE;border-radius:8px;padding:10px 14px;font:13px sans-serif;color:#2a7559">' + esc(k[0]) + '<br><b style="font-size:22px;color:#0b2540">' + esc(k[1]) + '</b></td>').join('') + '</tr></table>';
}
function footer() {
  const c = cfg();
  return '<p style="font:13px sans-serif;color:#667085;margin-top:24px">'
    + (c.links.lookerStudio ? link(c.links.lookerStudio, 'Looker Studio dashboard') + ' · ' : '')
    + link(sheetLink(), 'Leads sheet') + ' · build ' + BUILD.sha + '</p>';
}
