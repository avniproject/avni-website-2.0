#!/usr/bin/env node
/**
 * One command for the Google side of the website: npm run google -- <command>
 *
 *   init               create avni-google.json from the example and a new admin key
 *   create             create the Apps Script project (once)
 *   push [note]        upload the code, update the web app (same address), push config, log to DEPLOYS.md
 *   config             push avni-google.json live (no redeploy) and write config/leads.json for the website
 *   run <action> [arg] setup | health | e2e | digest | report | content | analytics | nightly | status | deletePerson <email>
 *   handover           make the signed-in clasp account the one that runs everything (same web address)
 *   test               run the logic tests
 *
 * Needs `npx @google/clasp@2.4.2 login` once (done by a person, in their browser).
 */
import { readFileSync, writeFileSync, existsSync, appendFileSync, copyFileSync, rmSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '..');
const REPO = join(DIR, '..', '..');
const CONFIG = join(DIR, 'avni-google.json');
const EXAMPLE = join(DIR, 'avni-google.example.json');
const PUBLIC = join(REPO, 'config', 'leads.json');
const CLASP = 'npx -y @google/clasp@2.4.2';

const [cmd, ...args] = process.argv.slice(2);
const load = () => JSON.parse(readFileSync(CONFIG, 'utf8'));
const save = (c) => writeFileSync(CONFIG, JSON.stringify(c, null, 2) + '\n');
const sh = (c, opts = {}) => execSync(c, { cwd: DIR, encoding: 'utf8', stdio: ['inherit', 'pipe', 'inherit'], ...opts });
const need = (ok, msg) => { if (!ok) { console.error('✗ ' + msg); process.exit(1); } };

/** Everything the script needs: the whole file except the admin key and tool bookkeeping. */
function scriptConfig(c) {
  const { admin, google, _readme, ...rest } = c;
  return rest;
}

async function call(action, extra = {}) {
  const c = load();
  need(c.google.webAppUrl, 'no web app yet: run `push` first');
  const res = await fetch(c.google.webAppUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action, key: c.admin.key, ...extra }),
  });
  const text = await res.text();
  let out;
  try { out = JSON.parse(text); } catch { need(false, 'web app did not answer JSON (has the owner opened the web app once and clicked Allow?):\n' + text.slice(0, 300)); }
  need(out.ok, action + ' failed: ' + out.error);
  return out.result;
}

function writePublic(c) {
  const pub = { endpoint: c.google.webAppUrl, backupFormUrl: c.google.backupFormUrl, backupFormEntry: c.google.backupFormEntry };
  writeFileSync(PUBLIC, JSON.stringify(pub, null, 2) + '\n');
}

const commands = {
  init() {
    if (!existsSync(CONFIG)) copyFileSync(EXAMPLE, CONFIG);
    const c = load();
    if (!c.admin.key) c.admin.key = randomBytes(24).toString('base64url');
    save(c);
    console.log('✓ ' + CONFIG + ' ready (admin key set). Fill in people, discord and ga4, then `create`.');
  },

  create() {
    const c = load();
    need(!c.google.scriptId, 'script already exists: ' + c.google.scriptId);
    const parent = c.drive && c.drive.folderId ? ` --parentId ${c.drive.folderId}` : '';
    sh(`${CLASP} create --type standalone --title "Avni website leads" --rootDir ./apps-script${parent}`);
    // clasp 2.4 writes its .clasp.json inside rootDir
    const written = join(DIR, 'apps-script', '.clasp.json');
    c.google.scriptId = JSON.parse(readFileSync(written, 'utf8')).scriptId;
    rmSync(written);
    save(c);
    console.log('✓ script ' + c.google.scriptId + '. Next: `push`.');
  },

  async push() {
    const c = load();
    need(c.google.scriptId && c.admin.key, 'run `init` and `create` first');
    writeFileSync(join(DIR, '.clasp.json'), JSON.stringify({ scriptId: c.google.scriptId, rootDir: './apps-script' }));
    const sha = sh('git rev-parse --short HEAD', { cwd: REPO }).trim() + (sh('git status --porcelain -- .', { cwd: DIR }).trim() ? '+local' : '');
    const build = { sha, at: new Date().toISOString(), adminKeyHash: createHash('sha256').update(c.admin.key).digest('hex') };
    writeFileSync(join(DIR, 'apps-script', 'zz_build.js'), '// Written by tools/gas.mjs on push. Not committed.\nconst BUILD = ' + JSON.stringify(build) + ';\n');
    sh(`${CLASP} push -f`);
    const note = (args.join(' ') || 'push').replace(/"/g, "'");
    const out = c.google.deploymentId
      ? sh(`${CLASP} deploy -i ${c.google.deploymentId} -d "${sha} ${note}"`)
      : sh(`${CLASP} deploy -d "${sha} ${note}"`);
    const m = out.match(/- (AKfy[\w-]+) @(\d+)/);
    need(m, 'could not read the deployment from clasp:\n' + out);
    if (!c.google.deploymentId) {
      c.google.deploymentId = m[1];
      c.google.webAppUrl = `https://script.google.com/macros/s/${m[1]}/exec`;
      save(c);
      writePublic(c);
      console.log('\n➜ First deploy. The owner must open this once in the browser and click Allow:\n  ' + c.google.webAppUrl + '\n  then run `config` and `run setup`.');
    }
    appendFileSync(join(DIR, 'DEPLOYS.md'), `| ${new Date().toISOString().slice(0, 16).replace('T', ' ')} | ${sha} | @${m[2]} | ${note} |\n`);
    console.log(`✓ deployed version @${m[2]} (${sha}) to the same web address`);
    if (c.google.deploymentId && out) { try { await commands.config(); } catch { /* first deploy: not authorised yet */ } }
  },

  async config() {
    const c = load();
    const result = await call('setConfig', { config: scriptConfig(c), webAppUrl: c.google.webAppUrl });
    writePublic(c);
    console.log('✓ config live: ' + result);
  },

  async run() {
    const [action, arg] = args;
    need(action, 'which action?');
    const result = await call(action, { arg });
    if (action === 'setup') {
      const c = load();
      Object.assign(c.google, { sheetUrl: result.sheetUrl, backupFormUrl: result.backupFormUrl, backupFormEntry: result.backupFormEntry });
      save(c);
      writePublic(c);
      console.log('✓ config/leads.json updated for the website (commit it)');
    }
    console.log(typeof result === 'string' ? result : JSON.stringify(result, null, 2));
  },

  async handover() {
    // the new account deploys the same web app (it then runs as them) and re-creates the timers as them;
    // the old account's timers remove themselves the next time they fire
    args.splice(0, args.length, 'handover');
    await commands.push();
    const result = await call('setup');
    console.log('✓ timers now run as ' + result.runsAs + '. ' + result.movedToSharedDrive);
  },

  test() {
    sh('node --test tests/lib.test.mjs', { stdio: 'inherit' });
  },
};

need(commands[cmd], 'commands: ' + Object.keys(commands).join(', '));
await commands[cmd]();
