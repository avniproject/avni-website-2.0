# Looker Studio report: "Avni website"

One report, one data source per Sheet tab. Looker Studio refreshes Google Sheets data every 15 minutes,
so a new post appears within about 75 minutes of going live (hourly sync + refresh) and views update daily.

## Data sources (Add data → Google Sheets → "Avni website leads")

| Name | Tab | Notes |
|---|---|---|
| Content | Content | Published = Date, Views* = Number |
| Content daily | ContentDaily | Date = Date (YYYY-MM-DD), Views/Users/Engaged sec = Number |
| Leads | Leads | First seen = Date & time |
| Health | Health | Time = Date & time, OK = Boolean |

Use "Owner's credentials" on each data source so viewers don't need access to the Sheet.

## Page 1: Content

- Date range control (default last 28 days) and filter controls: Type, Topic.
- Scorecards: posts published (Content, count of Path, filtered by Published in range), total views, blog views, case study views (Content daily, sum of Views).
- Time series: Content daily, Date × sum of Views, breakdown Type.
- Table "Most read": Content daily, Title + Type, sum of Views, sum of Users, sorted by Views; click-through to Path.
- Table "All posts": Content, Title, Type, Published, Author, Topic, Views 7d, Views 28d, Views all, Avg engaged sec; sorted by Published, newest first.

## Page 2: Leads

- Scorecards: new leads (count of Email by First seen in range), with newsletter consent.
- Time series: leads per week (First seen, ISO week).
- Bar charts: by Sources, by Status, by Country.
- Table: Status = New and First seen older than 2 days (the follow-up list).

## Page 3: Website health

- Scorecard: uptime = sum of (OK = true) / count, as %.
- Time series: failed checks per day.
- Table: failing checks, latest first (Time, Check, Detail).

After building: Share → anyone in the organisation with the link can view. Put the link in
`links.lookerStudio` in `avni-google.json` and run `npm run google -- config`, so emails link to it.
