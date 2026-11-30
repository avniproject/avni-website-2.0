# Inbound requests: one place for every request from the website

Every request from the website lands as one row in a Notion database for the bizdev team.
People who agree to hear from us are also added to Mailchimp.

| What the visitor does | Sent by | Notion "Type" | Added to Mailchimp |
|---|---|---|---|
| Contact form | `components/contact/ContactForm.tsx` | Contact form | if they tick "Send me occasional Avni news" |
| Newsletter box | `components/sections/Newsletter.tsx` | Newsletter | yes |
| Trial sign-up | `components/signup/SignupForm.tsx` | Trial sign-up | if they tick the marketing consent box |
| Book a demo (Calendly) | Calendly, straight to n8n | Demo booked | no (Calendly asks no consent) |

The website posts to `https://avniproject.app.n8n.cloud/webhook/avni-inbound` (`lib/inbound.ts`).
The sign-up form still posts to the existing `avni-signup` workflow as well. The contact form also
still goes to Netlify Forms. Once this flow is live and checked, the Netlify copy can be removed.

## Set up (about 30 minutes, by whoever runs n8n)

1. **Notion database.** In the bizdev workspace, create a full-page database named
   "Website requests" with these properties. The names and types must match exactly.

   | Property | Type | Notes |
   |---|---|---|
   | Name | Title | organisation, or the person's name if no organisation |
   | Type | Select | Contact form, Newsletter, Trial sign-up, Demo booked |
   | Status | Select | New, Picked up, In conversation, Closed, Not a fit |
   | Owner | Person | set by bizdev when they pick it up |
   | Contact name | Text | |
   | Email | Email | |
   | Phone | Phone | |
   | Sector | Text | |
   | Country | Text | |
   | Message | Text | for demos: the time booked and Calendly's answers |
   | Source page | URL | page the form was sent from |
   | Newsletter | Checkbox | agreed to hear from us |
   | Received | Date | |

   Share the database with the n8n Notion integration (••• menu → Connections). Then copy its link.

2. **Import the flow.** In n8n: Workflows → Import from file → `avni-website-inbound.json`.

3. **Credentials.** Open each node marked "set me" and pick or create the credential:
   - **Notion**, in "Add row in Notion". Then paste the database link into its Database field.
   - **Mailchimp**, in both Mailchimp nodes. The API key is in Mailchimp → Profile → Extras → API keys.
   - **Calendly**, in "Demo booked (Calendly)". Calendly webhooks need the Standard plan or above.
     On the free plan, delete this node and its "Demo booking" node; demos then stay in Calendly only.

4. **Mailchimp audience.** In both Mailchimp nodes, replace in the URL:
   - `MAILCHIMP_DC` with the part after the dash in the API key, e.g. `us21`;
   - `MAILCHIMP_AUDIENCE_ID` with Audience → Settings → Audience name and defaults → Audience ID.

5. **Notifications (optional).** In Notion, add an automation on the database: when a page is
   added, notify the bizdev owner or post in Slack.

6. **Turn it on and test.** Activate the workflow. On the preview site, send the contact form and
   subscribe to the newsletter with a test email. Check that both rows appear in Notion and
   that the newsletter email appears in Mailchimp tagged "Website: newsletter".

## How it behaves
- A request with no valid email, or an unknown type, is dropped.
- Mailchimp is updated, never duplicated: someone already on the list keeps their status
  and gets the new tag.
- The newsletter box tells the visitor if n8n doesn't accept the request. Until the flow is
  active, the newsletter will show an error. Contact and sign-up are unaffected.
