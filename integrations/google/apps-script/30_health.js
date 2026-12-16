/** Health checks: every few minutes (pages, redirects, inbox, backup Form) and a daily end-to-end test lead. */

function checkUrl(name, url, test) {
  const t0 = Date.now();
  try {
    const r = UrlFetchApp.fetch(url, { muteHttpExceptions: true, followRedirects: test.followRedirects !== false });
    const ms = Date.now() - t0;
    const detail = test.check(r, ms);
    return { name: name, target: url, ok: !detail, code: r.getResponseCode(), ms: ms, detail: detail || '' };
  } catch (e) {
    return { name: name, target: url, ok: false, code: 0, ms: Date.now() - t0, detail: String(e).slice(0, 200) };
  }
}

function runChecks(withE2E) {
  const c = cfg();
  const base = c.site.url.replace(/\/$/, '');
  const props = PropertiesService.getScriptProperties();
  const results = c.site.pages.map((p) => checkUrl('page ' + p, base + p, {
    check: (r, ms) => r.getResponseCode() !== 200 ? 'HTTP ' + r.getResponseCode()
      : (p.endsWith('/') && r.getContentText().indexOf(c.site.mustContain) < 0) ? 'missing "' + c.site.mustContain + '"'
        : ms > c.site.slowMs ? 'slow: ' + ms + ' ms' : '',
  }));
  c.site.redirects.forEach((pair) => results.push(checkUrl('redirect ' + pair[0], base + pair[0], {
    followRedirects: false,
    check: (r) => {
      const loc = String(r.getHeaders()['Location'] || r.getHeaders()['location'] || '');
      return [301, 308].indexOf(r.getResponseCode()) < 0 ? 'HTTP ' + r.getResponseCode()
        : loc.replace(base, '') !== pair[1] ? 'goes to ' + loc : '';
    },
  })));
  results.push(checkUrl('content index', base + c.site.contentIndex, {
    check: (r) => { try { return JSON.parse(r.getContentText()).items ? '' : 'no items'; } catch (e) { return 'not JSON'; } },
  }));
  const webApp = props.getProperty('WEB_APP_URL');
  if (webApp) results.push(checkUrl('lead inbox', webApp + '?ping=1', { check: (r) => r.getContentText().indexOf('"ok":true') < 0 ? 'no ok' : '' }));
  const form = props.getProperty('BACKUP_FORM_VIEW');
  if (form) results.push(checkUrl('backup form', form, { check: (r) => r.getResponseCode() !== 200 ? 'HTTP ' + r.getResponseCode() : '' }));
  if (c.site.bookingUrl) results.push(checkUrl('demo booking', c.site.bookingUrl, { check: (r) => r.getResponseCode() !== 200 ? 'HTTP ' + r.getResponseCode() : '' }));
  if (withE2E) results.push(e2eTest(webApp));
  return results;
}

/** Sends a real test lead through the public web app address and checks it reached Log. */
function e2eTest(webApp) {
  const t0 = Date.now();
  const id = 'test-' + Utilities.getUuid();
  if (!webApp) return { name: 'test lead', target: '', ok: false, code: 0, ms: 0, detail: 'no WEB_APP_URL' };
  try {
    UrlFetchApp.fetch(webApp, { method: 'post', contentType: 'text/plain', muteHttpExceptions: true,
      payload: JSON.stringify({ type: 'test', id: id, email: 'health-check@avniproject.org', name: 'Daily test' }) });
    const found = findRow('Log', 'Id', id) > 0;
    return { name: 'test lead', target: webApp, ok: found, code: 200, ms: Date.now() - t0, detail: found ? '' : 'inbox answered but no Log row' };
  } catch (e) {
    return { name: 'test lead', target: webApp, ok: false, code: 0, ms: Date.now() - t0, detail: String(e).slice(0, 200) };
  }
}

/** Runs the checks, saves them to Health and sends alerts only on a change of state. */
function health(withE2E) {
  const c = cfg();
  const props = PropertiesService.getScriptProperties();
  const states = JSON.parse(props.getProperty('HEALTH_STATE') || '{}');
  const now = Date.now();
  const results = runChecks(withE2E);
  const alerts = [];
  results.forEach((r) => {
    const next = nextHealthState(states[r.name], r.ok, now, c.schedule);
    states[r.name] = next.state;
    if (next.alert === 'down') alerts.push('🔴 **Down: ' + r.name + '** · ' + r.detail);
    if (next.alert === 'still') alerts.push('🟠 **Still down: ' + r.name + '** · ' + minutesText(next.downForMs) + ' · ' + r.detail);
    if (next.alert === 'fixed') alerts.push('🟢 **Fixed: ' + r.name + '** · was down ' + minutesText(next.downForMs));
  });
  props.setProperty('HEALTH_STATE', JSON.stringify(states));
  const t = stamp();
  appendObjs('Health', results.map((r) => ({ 'Time': t, 'Check': r.name, 'Target': r.target, 'OK': r.ok, 'Code': r.code, 'ms': r.ms, 'Detail': r.detail })));
  if (alerts.length) notifyHealth(alerts.join('\n'));
  const bad = results.filter((r) => !r.ok);
  return results.length + ' checks, ' + bad.length + ' failing' + (bad.length ? ': ' + bad.map((r) => r.name).join(', ') : '');
}
