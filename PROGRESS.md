# Avni website: progress in plain words

_Last updated: 4 Dec 2026_

A plain-language view of where the new website stands, what has been done, and what is left. The technical detail lives on the GitHub cards (epic #383 and cards #384–#390 on the Platform Ops Board); this page is for anyone who wants the picture without reading those. The Card column links each item to its card (the cards are in a private repo, so the links open for the Avni team only).

## At a glance

The new website is mostly built and running on a preview address. Roughly **40–60 hours of our own work** are left before launch, plus time waiting on a few people for access and decisions.

- **Live preview:** [avni-website-new.netlify.app](https://avni-website-new.netlify.app). The current site at avniproject.org is untouched until launch day.
- **Biggest open decision:** which homepage design to use. Previews A and B are with Arjun for review.
- **Biggest open content gap:** the About / Our story page. The old sites have almost no written history, so it needs the team's input.
- **Goal:** launch in Avni's 10th year, with the "10 years of Avni" ribbon on the homepage.

## Time left

About 50 hours of our work, or 6–8 working days, if review feedback comes back within a day or two. These are rough estimates; feedback rounds are the biggest unknown.

| Item | Hours (rough) | Needs from others | Card |
| --- | --- | --- | --- |
| Choose the homepage and make it the real homepage (with the ribbon) | 6–8 | Arjun's choice | [#388](https://github.com/avniproject/avni-product-ops/issues/388) |
| About / Our story page | 6–10 | History, team list, funders we can name | [#388](https://github.com/avniproject/avni-product-ops/issues/388) |
| Read through every page for wrong or placeholder text (Services, Solutions, Use cases) | 6–8 | Bizdev review of the sector texts | [#388](https://github.com/avniproject/avni-product-ops/issues/388) |
| Check the whole site on phones and fix what breaks | 5–6 | — | [#388](https://github.com/avniproject/avni-product-ops/issues/388) |
| One inbox for requests: switch the flow on and test it end to end | 2–3 | n8n owner imports the flow | [#387](https://github.com/avniproject/avni-product-ops/issues/387) |
| Sign-up form: test after the anti-spam check is fixed | 1 | Domain added to reCAPTCHA | [#387](https://github.com/avniproject/avni-product-ops/issues/387) |
| Security settings on the server (card #390) | 2 | — | [#390](https://github.com/avniproject/avni-product-ops/issues/390) |
| Visitor tracking (Google Analytics, Clarity) | 1 | The tracking IDs | [#386](https://github.com/avniproject/avni-product-ops/issues/386) |
| Connect to Google Search Console, submit the page list | 1 | Access to the avniproject.org domain account | [#386](https://github.com/avniproject/avni-product-ops/issues/386) |
| Check the seven demo logins still work | 1 | — | [#388](https://github.com/avniproject/avni-product-ops/issues/388) |
| Launch day: point avniproject.org to the new site, test old links and forms | 3–4 | Whoever manages the domain | [#389](https://github.com/avniproject/avni-product-ops/issues/389) |
| Feedback rounds and fixes | 8–10 | Team reviews | [#383](https://github.com/avniproject/avni-product-ops/issues/383) |
| **Total** | **42–55** | |  |

## Done so far

Siddharth's first build (9–12 Nov 2025) gave the design, page templates and technical setup. Since 24 Nov 2026 the work has been turning that into a site we can launch. Each item says what was wrong or missing, what we did, and how anyone can check it.

| Item | What was wrong or missing | What we did | How to check | Card |
| --- | --- | --- | --- | --- |
| Blogs and case studies | None of the old site's posts were on the new site | Moved 141 blog posts and 18 case studies, with their images, videos and tables. Added 37 author profiles and partner logos (taken unchanged from partners' own sites) | Open [Blog](https://avni-website-new.netlify.app/blog/) and [Case studies](https://avni-website-new.netlify.app/resources/case-studies/) | [#388](https://github.com/avniproject/avni-product-ops/issues/388) |
| Editing without a developer | Only a developer could add or change a post | Set up Pages CMS (after trying two others), so the team can write and publish posts in a browser | Ask for CMS access and try editing a draft | [#385](https://github.com/avniproject/avni-product-ops/issues/385) |
| Pages that didn't exist | The menu and footer linked to pages that were missing or empty | Built Pricing, Contact, FAQ, Data Protection (DPDP Act), Events, Features, Media gallery and Getting Started | Open each page from the menu or footer | [#388](https://github.com/avniproject/avni-product-ops/issues/388) |
| Real content in place of sample text | Solutions and Use cases had sample text | Wrote sector texts for 11 sectors with real programmes running on Avni, and real use-case content | [Solutions](https://avni-website-new.netlify.app/solutions/) (texts still need bizdev review) | [#388](https://github.com/avniproject/avni-product-ops/issues/388) |
| One pair of buttons | About 10 different button labels went to different places | Every page now has the same two: "Get started" (sign-up) and "Book a demo" (Calendly) | Look at any page's main buttons | [#387](https://github.com/avniproject/avni-product-ops/issues/387) |
| One inbox for requests | Contact, newsletter and sign-up requests went to different places, or nowhere | Every form also sends a copy to one automated flow (n8n), which adds a row in a Notion table for bizdev and, if the person agreed, adds them to Mailchimp. **Built but not switched on yet** | Waiting on the n8n owner (see below). Setup steps: `integrations/n8n/README.md` | [#387](https://github.com/avniproject/avni-product-ops/issues/387) |
| Old links keep working | Old addresses (like /blog/... or /tags/...) would have shown "page not found" | Set up forwarding for all 241 addresses of the old site to the matching new page | Try an old link on the preview address | [#384](https://github.com/avniproject/avni-product-ops/issues/384) |
| Hidden-from-Google bug | Every page told Google "I am the homepage", so posts would mostly not appear in search | Each page now gives its own address. Also removed a fake Google verification code and some duplicate tags | On any page: right-click, View page source, search for `canonical` | [#386](https://github.com/avniproject/avni-product-ops/issues/386) |
| Videos missing | 48 videos (homepage recordings, feature demos) were never saved in the project | Added them back | Play the videos on the Features page | [#388](https://github.com/avniproject/avni-product-ops/issues/388) |
| Made-up visuals | Some sections used invented numbers and drawings | Replaced them with real screenshots, real partner quotes and real dashboards | — | [#388](https://github.com/avniproject/avni-product-ops/issues/388) |
| Homepage options | The first homepage didn't say clearly what Avni is | Made two full homepage drafts (A and B) and a page of hero options with real field photos, for Arjun to choose from | [Preview A](https://avni-website-new.netlify.app/preview/home-a/), [Preview B](https://avni-website-new.netlify.app/preview/home-b/), [Hero options](https://avni-website-new.netlify.app/preview/hero-options/) | [#388](https://github.com/avniproject/avni-product-ops/issues/388) |
| 10-year ribbon | The homepage strip advertised Launchpad, whose deadline had passed and whose button went to a missing page | Replaced it with an orange "10 years of Avni. Thank you for being part of this journey!" ribbon | [Homepage](https://avni-website-new.netlify.app/) | [#389](https://github.com/avniproject/avni-product-ops/issues/389) |

## Waiting on others

Six things are blocked on a person, access or a decision. None of them is much work once unblocked.

| What | Who | What's needed | Card |
| --- | --- | --- | --- |
| Homepage choice (A or B, and which hero) | Arjun | Choices in the "Homepage review" tab of the review sheet | [#388](https://github.com/avniproject/avni-product-ops/issues/388) |
| Our story content | Team / founders | Year Samanvay started and who started it; the first programme Avni was built for; why and when OpenCHS was renamed Avni; one moment from the 10 years worth telling; current team list; funders we can name | [#388](https://github.com/avniproject/avni-product-ops/issues/388) |
| One inbox for requests | Whoever runs our n8n account | Import the ready-made flow, connect Notion and Mailchimp, switch it on. Also confirm whether our Calendly plan allows sending demo bookings to it | [#387](https://github.com/avniproject/avni-product-ops/issues/387) |
| Sign-up form on the preview | Whoever manages our Google reCAPTCHA (anti-spam) | Add avni-website-new.netlify.app to the allowed sites. Until then, sign-up fails on the preview (it works on avniproject.org) | [#387](https://github.com/avniproject/avni-product-ops/issues/387) |
| Visitor tracking | Whoever manages Google Analytics / Clarity | The two tracking IDs | [#386](https://github.com/avniproject/avni-product-ops/issues/386) |
| Google Search Console and launch | Whoever manages the avniproject.org domain | Access to verify the domain, and to point it to the new site on launch day | [#389](https://github.com/avniproject/avni-product-ops/issues/389) |

## Still to do

**Before launch**

- [ ] Make the chosen homepage the real homepage, with the ribbon
- [ ] Write and build the About / Our story page
- [ ] Read every page for wrong or placeholder text; bizdev reviews the 11 sector texts
- [ ] Check the whole site on phones
- [ ] Switch on and test the one inbox for requests; then remove the duplicate copy that contact forms still send to Netlify
- [ ] Test sign-up end to end
- [ ] Add security settings on the server (card #390)
- [ ] Add visitor tracking
- [ ] Check the demo logins on the Getting Started page
- [ ] Launch day: switch avniproject.org to the new site, test old links and forms

**After launch**

- [ ] Connect Google Search Console and submit the list of pages
- [ ] Check each page's title and description as they appear in Google
- [ ] A share picture (the preview on WhatsApp or LinkedIn) for each main page
- [ ] "Contact Sales" in the header menu: change to "Book a demo" if agreed (the header was left as-is on purpose)

## Keeping this up to date

This page is updated at the end of each working day, at the same time as the GitHub cards: tick finished items, move anything that got unblocked, and add a line to the change log. Anyone on the team can edit it too.

- **Preview site:** [avni-website-new.netlify.app](https://avni-website-new.netlify.app)
- **GitHub epic (technical tracking):** [#383 on the Platform Ops Board](https://github.com/orgs/avniproject/projects/25?pane=issue&itemId=320033828&issue=avniproject%7Cavni-product-ops%7C383), with cards #384–#390

## Change log

Newest first. One line per working day.

| Date | What changed |
| --- | --- |
| 4 Dec 2026 | Hero options with real field photos; both previews now open with people; yellow highlight on key words; fixed a wrong photo caption; this page started |
| 3 Dec 2026 | Fixed the hidden-from-Google bug; forwarding for every old address; Getting Started page; 10-year ribbon in place of the expired Launchpad strip |
| 30 Nov 2026 | One pair of buttons sitewide; one inbox for requests (built, not yet switched on); 48 missing videos added |
| 29 Nov 2026 | Homepage drafts A and B for review; author photos and roles |
| 28 Nov 2026 | Homepage clean-up: removed made-up visuals, readable section labels, consistent backgrounds |
| 27 Nov 2026 | Sector texts for Solutions; Data Protection page; Media gallery; Pages CMS chosen; real testimonials and homepage sections |
| 26 Nov 2026 | Netlify setup and old-link forwarding; Features and FAQ pages; Solutions with real case studies |
| 25 Nov 2026 | Events, Contact and Pricing pages; demo buttons open Calendly; partner logos on case studies |
| 24 Nov 2026 | Moved all blogs and case studies from the old site; first CMS |
| 9–12 Nov 2025 | Siddharth's first build: design, page templates, technical setup |
