# Leads, health checks and reports, all in Google

Every website form lands in one Google Sheet. The site checks itself every 30 minutes. Posts and their
Google Analytics views feed a Looker Studio report, and a report email goes out on the 2nd and 4th
Monday of each month. Alerts go to Discord and Gmail. Plan with flowcharts: `Avni-Leads-and-Health-Checks-Google-Plan.pdf`.

## Files

| File | What it is |
|---|---|
| `avni-google.json` | **The one file with every setting and key.** Not committed (this repo is public). Back it up in the team vault |
| `avni-google.example.json` | Same structure with blanks, committed, so anyone can see what goes where |
| `apps-script/` | The Google Apps Script code (`00_lib.js` pure logic, tested; the rest uses Google services) |
| `tools/gas.mjs` | The only command you need: `npm run google -- <command>` |
| `tests/lib.test.mjs` | Tests for the logic: validation, duplicate merging, consent, alert rules, report Mondays |
| `DEPLOYS.md` | One line per deploy: when, git commit, Apps Script version, note |
| `looker-studio.md` | How the Looker Studio report is built |
| `../../config/leads.json` | Public addresses the website posts to. Written by the tool, committed |
| `../../lib/inbound.ts` | The website side: inbox first, backup Google Form if that fails |
| `../../app/content-index.json/route.ts` | `/content-index.json`: every blog and case study, read hourly by the script |

## Change a setting (live in seconds)

Edit `avni-google.json`, then `npm run google -- config`. No redeploy. The Runs tab logs which settings
changed; values under `people`, `discord` and `admin` show only as "(changed)".

| To change | Edit |
|---|---|
| Who gets lead alerts, health alerts, reports | `people.leadAlerts`, `people.healthAlerts`, `people.reports` |
| Discord channels | `discord.leads`, `discord.health`, `discord.reports` (webhook URLs: channel → Edit → Integrations → Webhooks) |
| Pages and redirects checked | `site.pages`, `site.redirects` (`[["/old", "/new/"]]`) |
| Site address (at launch: `https://avniproject.org`) | `site.url` |
| Report Mondays and period | `schedule.reportMondays`, `schedule.reportDays` |
| Timer hours, alert rules | `schedule.*` (after changing timer hours or `healthEveryMinutes`: `run setup` re-creates the timers) |
| Google Analytics property | `ga4.propertyId` (GA4 → Admin → Property details, the number) |
| Dashboard link in emails | `links.lookerStudio` |

## Commands

```
npm run google -- test                 logic tests (run before every push)
npm run google -- push "what changed"  upload code, update the web app at the same address, push config
npm run google -- config               push avni-google.json live
npm run google -- run status           build, counts, timers, health state, last 15 runs (no personal data)
npm run google -- run health           run the health checks now
npm run google -- run e2e              health checks + a real test lead through the public address
npm run google -- run content          sync posts from /content-index.json
npm run google -- run analytics        pull GA4 numbers
npm run google -- run digest           send the daily digest now
npm run google -- run report           send the fortnightly report now (any day)
npm run google -- run nightly          copy backup Form entries, trim old health rows
npm run google -- run deletePerson x@y.org   remove a person from Leads and Log (DPDP request)
```

Admin commands carry the admin key from `avni-google.json`; the script holds only its SHA-256 hash.

## First-time setup

Steps marked 👤 need a person in a browser; Claude does the rest.

1. 👤 Use the shared team Google account that should own the Sheet and script.
2. 👤 Turn on the Apps Script API: https://script.google.com/home/usersettings
3. 👤 `! npx -y @google/clasp@2.4.2 login` and allow access.
4. `npm run google -- init`, then fill in `people`, `discord` and `ga4` in `avni-google.json`.
5. `npm run google -- create`, then `npm run google -- push "first deploy"`.
6. 👤 Open the web app address the tool prints, sign in as the owner, click **Allow**.
   If Google says the app can't be shared outside the organisation, the Workspace admin must allow it
   (Admin console → Apps → Google Workspace → Drive and Docs → sharing outside the organisation).
7. `npm run google -- config`, then `npm run google -- run setup`: creates the Sheet, tabs, dropdowns,
   locks, the backup Form and the timers, and writes `config/leads.json`.
8. `npm run google -- run e2e`, then commit `config/leads.json` and deploy the site.
9. 👤 Move the Sheet and Form into the team Shared Drive and share the Sheet with bizdev.
10. Build the Looker Studio report (`looker-studio.md`) and put its link in `links.lookerStudio`.

## Where to look (traceability)

| Question | Look in |
|---|---|
| What did a visitor send? | Log tab (every submission as received, locked) |
| Where is this lead now? | Leads tab: Status, Owner, Next follow-up, Notes |
| Did a timer run, and what happened? | Runs tab (every run: time, action, timer or CLI, OK, ms, summary, build) |
| Is the site up? Since when is it down? | Health tab, `run status`, Discord #site-health |
| Which code is live? | `DEPLOYS.md`, the `Build` column in Runs, `run status` |
| Who changed a setting? | Runs tab `setConfig` rows, and git history of `avni-google.example.json` |
| Who opened or edited the Sheet? | Sheet → File → Version history, and Tools → Activity dashboard |
| Script errors | script.google.com → the project → Executions |

## Timers (India time)

| Every | Does |
|---|---|
| 30 min | health checks: 13 pages, redirects, content index, inbox, backup Form, booking page |
| hour | new blogs and case studies → Content tab, Discord #reports |
| day, 2 am | copy backup Form entries into Leads; trim Health to 30 days |
| day, 6 am | end-to-end test lead |
| day, 7 am | Google Analytics numbers → ContentDaily and Content |
| day, 9 am | digest email: new leads, leads waiting 2+ days, health. If it doesn't arrive, the timers have stopped |
| Monday, 9 am | report email, sent on the 2nd and 4th Monday only |

## If something breaks

- **Website form shows an error**: `run status`, then `run e2e`. If the inbox is down, leads still reach
  the backup Form and are copied in at 2 am.
- **"bad key"**: `avni-google.json` and the live code disagree. Run `push`.
- **Web app answers with a Google sign-in page**: the owner hasn't clicked Allow (setup step 6), or new
  permissions were added. Open the web app address as the owner again.
- **No GA numbers**: `ga4.propertyId` empty, or the owner account has no access to the GA4 property.
- **Roll back code**: `git checkout <commit> -- integrations/google/apps-script && npm run google -- push "rollback"`.
