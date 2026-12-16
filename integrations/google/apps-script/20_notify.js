/** Discord and Gmail. A failed alert is logged, never allowed to break saving a lead. */

function discord(channel, text) {
  const url = cfg().discord[channel];
  if (!url) return;
  try {
    UrlFetchApp.fetch(url, { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      payload: JSON.stringify({ content: text.slice(0, 1900), allowed_mentions: { parse: [] } }) });
  } catch (e) { console.error('Discord ' + channel + ' failed', e); }
}

function mail(to, subject, htmlBody) {
  if (!to || !to.length) return;
  try { MailApp.sendEmail({ to: to.join(','), subject: subject, htmlBody: htmlBody, name: 'Avni website' }); }
  catch (e) { console.error('Mail failed: ' + subject, e); }
}

function sheetLink(row) { return 'https://docs.google.com/spreadsheets/d/' + sheetId() + (row ? '/edit#gid=0&range=A' + row : ''); }

function notifyLead(sub, row) {
  const c = cfg();
  discord('leads', leadDiscordText(sub, row) + '\n' + sheetLink(row));
  const rows = [['Type', sub.type], ['Name', sub.name], ['Email', sub.email], ['Phone', sub.phone],
    ['Organisation', sub.organisation], ['Sector', sub.sector], ['Country', sub.country],
    ['Newsletter', sub.newsletter ? 'Yes' : 'No'], ['Message', sub.message], ['Page', sub.page]]
    .filter((r) => r[1]).map((r) => '<tr><td style="color:#667085;padding:2px 12px 2px 0">' + r[0] + '</td><td>' + esc(r[1]) + '</td></tr>').join('');
  mail(c.people.leadAlerts, 'New ' + sub.type + ': ' + (sub.organisation || sub.name || sub.email),
    '<table style="font:14px sans-serif">' + rows + '</table><p><a href="' + sheetLink(row) + '">Open in the Leads sheet</a></p>');
}

function notifyHealth(text) {
  discord('health', text);
  mail(cfg().people.healthAlerts, 'Avni website: ' + text.replace(/\*\*/g, '').split('\n')[0], '<pre style="font:13px monospace">' + esc(text.replace(/\*\*/g, '')) + '</pre>');
}

function esc(s) { return String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch])); }
