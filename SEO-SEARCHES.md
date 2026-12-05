# Avni website: searches we want to be found for

_Drafted 5 Dec 2026 by Nupoor. **Arjun to review.** Linked from [PROGRESS.md](PROGRESS.md)._

## What this is

People find a website by typing a search into Google. For each search below we name the page that should answer it, what that page says today, and the change we suggest so Google (and the reader) can tell the page answers it.

**How the searches were chosen:** the words NGOs, funders and the team use for Avni's work, the words in Arjun's and Ashok's feedback (case management, monitoring, dashboards, security), and how partners describe Avni (ACT's annual report). We have **not** measured how often each one is searched. After launch, Google Search Console will show the real searches that bring people, and we revisit this list a month after launch.

**Where the words go, in order of importance:**
1. **Page title**: the blue link in Google results (keep under about 60 characters)
2. **Description**: the two grey lines under it (about 150 characters)
3. **Main heading** on the page
4. **The text** on the page

**Decided:** we don't name other tools anywhere on the site (no "alternative to …" or "Avni vs …" pages).

## Arjun: how to review

For each row, write in the **Arjun** column: **OK**, **change: …**, or **drop** (we don't want to be found for this). Edit this file on GitHub, or add comments in the "Homepage review" tab of the team inputs sheet with the row number. Nothing on the website changes until you've reviewed.

---

## A. What Avni is

| # | Search | Page that should answer it | What the page says now | Suggested change | Arjun |
|---|---|---|---|---|---|
| 1 | NGO data collection app · field data collection app for NGOs | Homepage | Title: "The App for Frontline Teams at NGOs". Description: "…to collect data, manage cases and monitor programmes…" | Description: "Avni is the open-source **data collection and case management app** for NGO frontline teams: works offline, follows up every person, shows programme progress live." | |
| 2 | case management software for NGOs · beneficiary tracking software | Use cases (Case management) · Homepage | Use cases title has "Case Management". Its main heading is "Solutions That Work For Every Use Case", which doesn't say what the page is about | Use cases main heading: "**Case Management, Surveys and Reporting for NGO Programmes**". Add "beneficiary tracking" to the Case management text | |
| 3 | programme monitoring app · data collection for monitoring and evaluation · M&E data collection | Homepage · Features | Homepage has a **Programme Monitoring** card: dashboards in the app, and reports in Metabase, Superset or Jasper "give managers and funders the data for monitoring and evaluation". **Features page never mentions monitoring** | Avni collects and checks the data and monitors programme delivery; the evaluation itself is done on that data in the BI tools. So we say "programme monitoring" and "data for monitoring and evaluation", **not** "M&E software". Features title: "Features: **Data Collection, Case Management and Programme Monitoring**", plus one line on reports in Metabase, Superset and Jasper | |
| 4 | offline data collection app · data collection app without internet | Features | Description: "work offline in your language" | Features description: "Collect data **offline** on any Android phone, in your field workers' language. Build forms without code, plan visits, and see dashboards and reports." | |
| 5 | open source MIS for NGOs · free MIS software for NGO · NGO management information system | Pricing · Our story | Pricing says "open source and free" but **"MIS" appears nowhere on Pricing or Our story** | NGOs do run Avni as their programme MIS (Ashwini calls it the "pillar of community MIS"). Pricing description: "Avni is **free, open-source software NGOs use as their programme MIS**. Pay only if you want help to build your app or hosting on the Avni cloud." | |
| 6 | digital public good for health · DPG data collection | Our story · Homepage | Both mention the Digital Public Goods Registry | No change needed | |
| 7 | no-code app builder for NGOs · build a data collection app without coding | Features · Getting started | Features: "Build your field app without code" | No change to the title. Getting started description: add "no coding needed" | |
| 8 | Android app for field workers · mobile app for field staff | Homepage · Features | Homepage says "frontline teams", "on the phone" | Add "Android" once in the homepage banner line or Features description, since people search for it | |

## B. Kinds of work (use cases)

| # | Search | Page that should answer it | What the page says now | Suggested change | Arjun |
|---|---|---|---|---|---|
| 9 | household survey app · offline survey app · survey app with skip logic | Use cases (Surveys) | Covered: "Run surveys across thousands of homes, offline, with skip logic and checks" | No change needed | |
| 10 | longitudinal study app · cohort study data collection · HDSS software | Use cases (Cohort studies) | Covered, with Yenepoya HDSS as the example | Add the words "longitudinal study" to the Cohort studies text | |
| 11 | health camp software · mobile medical unit app · camp management app | Use cases (Camps) · camp mode blog post | Covered on Use cases | Link the Camps section to the camp mode post (both ways) | |
| 12 | NGO dashboards · reporting software for NGOs · Metabase for NGOs | Use cases (Reporting) | Covered, names Metabase and Superset | Add Jasper, to match the homepage | |
| 13 | WhatsApp messages to beneficiaries · WhatsApp for field workers · Glific integration | Features | Features mentions sending WhatsApp messages through Glific or Wati | No change needed | |
| 14 | DPDP Act for NGOs · DPDP compliance NGO · beneficiary data protection | Data protection | Covered in title, heading and text | No change needed. Keep "getting ready for", not "compliant", until the team confirms | |

## C. Sectors

**Something to fix first:** all sectors share one address (`/solutions/?sector=healthcare`, `?sector=education` …). Google treats that as **one page**, and only reads the sector shown first, so a search like "ASHA worker app" can't find the Healthcare text. We suggest giving each sector its own address (`/solutions/healthcare/`, `/solutions/education/` …) with its own title and description. About 2–3 hours of work; the old `?sector=` links keep working.

| # | Search | Page that should answer it | What the page says now | Suggested change | Arjun |
|---|---|---|---|---|---|
| 15 | ASHA worker app · community health worker app · app for ANMs | Solutions: Healthcare | The Healthcare text mentions ASHAs and ANMs, but Google can't see it (see above) | Healthcare page title: "**App for Community Health Workers and ASHAs**". Description from the Healthcare text | |
| 16 | anganwadi app · nutrition monitoring app · growth monitoring app · malnutrition tracking | Solutions: Healthcare / Nutrition · Features (WHO growth charts) | Spread across pages, not in any title | Healthcare description to name nutrition and growth monitoring. Features: keep "WHO growth charts" visible | |
| 17 | school monitoring app · classroom observation app · education programme MIS | Solutions: Education | Education text covers classroom observation, literacy, creches | Education page title: "**App for Education Programmes: Classroom Observation and Learning**" | |
| 18 | water body monitoring app · watershed project monitoring · Jal Jeevan Mission app | Solutions: Water & Sanitation · ATECF and Arghyam case studies | Text exists; same address problem | Water page title: "**Monitoring Water and Sanitation Programmes**" | |
| 19 | SHG monitoring app · livelihood programme MIS · artisan programme tracking | Solutions: Livelihood | Text exists; same address problem | Livelihood page title: "**App for Livelihood and SHG Programmes**" | |
| 20 | waste picker app · waste management programme app | Solutions: Waste Management · Hasiru Dala case study | Text exists; same address problem | Waste page title: "**App for Waste Management Programmes**" | |
| 21 | sports programme monitoring · sports for development app | Solutions: Sports · Khelmel post | Text exists; same address problem | Sports page title: "**App for Sports for Development Programmes**" | |

## D. Later

- **Hindi searches** (for example "आशा कार्यकर्ता ऐप"), once the Hindi version is built after launch.
- **Real search data:** a month after launch, compare this list with Search Console and drop or add rows.

---

## Change log

| Date | What changed |
| --- | --- |
| 5 Dec 2026 | Comparison searches dropped (we don't name other tools); monitoring worded as "programme monitoring" and "data for monitoring and evaluation", not "M&E software"; MIS kept, as NGOs run Avni as their programme MIS |
| 5 Dec 2026 | First draft, 24 searches, for Arjun's review |
