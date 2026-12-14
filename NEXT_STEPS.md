# Green Hub — Next Steps & Implementation Roadmap

This document outlines the recommended next steps to take **Green Hub** (by **Catharsis**, for **UniPd & Padova**) from its current static prototype to a live, maintainable production platform.

---

## 1. Replace Placeholder Content with Real UniPd & Padova Data

Before public launch, replace sample `.example.org` emails and illustrative placeholders:

- **Opportunities Catalog (`data/opportunities.js`)**
  - Verify and add real UniPd research labs, PhD calls, bachelor's/master's thesis topics, internships, green jobs, volunteering groups, activism networks, Padova events, and vegetarian/vegan-friendly spots.
  - Ensure every entry has an active contact email/link, accurate `category` (`research`, `thesis`, `internships`, `green-jobs`, `volunteering`, `activism`, `events`, `habits`), and `department` (`DAFNAE`, `DII`, `ICEA`, `BIO`, `GEOSCIENZE`, `DSEA`, `DFA`, `CITY`).
- **CO₂ Impact Model (`data/impact-config.js`)**
  - Replace the illustrative `420 kg CO₂e/student/year` baseline with documented UniPd Sustainability Office / RUS data when available, and update `isPlaceholder: false` and `sourceNote`.
- **Team, Objectives & Contacts (`data/pages-data.js`, `contacts.html`, `suggest.html`, `privacy.html`)**
  - Update the Catharsis team roster, official contact email (replacing `hello@catharsis-greenhub.example.org` and `editorial@catharsis-greenhub.example.org`), and any social/Telegram links.

---

## 2. Wire Up Form Submissions (Keeping Editorial Moderation)

Currently, `suggest.html` and `contacts.html` validate inputs client-side and show confirmation messages without publishing anything to the site.

Recommended low-maintenance options:
- **Option A — Formspree / Web3Forms / Basin** (easiest for static sites):
  - Point the `<form>` submission via `fetch()` to a Formspree/Web3Forms endpoint so proposals and feedback arrive in your Catharsis team inbox.
- **Option B — Google Forms / Tally → Google Sheets**:
  - Send proposals into a shared moderation spreadsheet where editors mark rows as `APPROVED` or `REJECTED`.

*Rule to preserve:* Submissions must **never** publish directly to `data/opportunities.js` without human review.

---

## 3. Automate Opportunity Discovery (Human-in-the-Loop Pipeline)

To keep opportunities fresh without manual searching every week, set up an automated **discovery → review → PR** pipeline:

1. **Public Sources to Monitor**
   - **UniPd Public Calls & News**: Department news/events RSS feeds, UniPd Sostenibile, Orto Botanico events, *Il Bo Live* sustainability/climate tags, and public PhD/fellowship call pages.
   - **IRIS / Padua Research Archive**: OAI-PMH / public feeds for active sustainability research groups.
   - **Partner Intake**: Send a semesterly reminder + link to `suggest.html` (or a pre-filled Google Form) to department thesis coordinators and student associations. *(Avoid scraping authenticated SSO portals like Career Service or LinkedIn.)*
2. **Weekly GitHub Actions Workflow**
   - Runs a Python/Node script on a weekly cron schedule (`0 8 * * 1`).
   - Fetches new items from configured public RSS/HTML feeds and filters by sustainability keywords (`climate`, `energy`, `biodiversity`, `circular economy`, `sostenibilità`, `transizione ecologica`, etc.).
   - Formats candidate items into the exact `GREENHUB_DATA.opportunities` schema (with `en` and `it` fields).
   - Opens a **GitHub Pull Request** (or appends to a moderation Google Sheet) rather than committing straight to `main`.
3. **Editorial Approval**
   - A Catharsis editor reviews the PR, verifies the contact details, and clicks **Merge**—triggering an automatic redeploy.

---

## 4. Deployment, SEO & Analytics

- **Static Hosting**: Deploy directly to **GitHub Pages**, **Cloudflare Pages**, or **Netlify** (no build step required).
- **Social Sharing / Open Graph**: Add `<meta property="og:title">`, `<meta property="og:description">`, and `<meta property="og:image" content="assets/hero-students.jpg">` to each HTML page so links look great on Telegram, WhatsApp, Instagram, and LinkedIn.
- **Privacy-Friendly Analytics**: Add a cookie-free analytics script (e.g., **Umami**, **Plausible**, or **Cloudflare Web Analytics**) to see which categories and departments students use most, and update `privacy.html` if needed.

---

## 5. UniPd & Padova Launch Checklist

- [ ] Validate all external links and contact emails in `data/opportunities.js` and `data/pages-data.js`.
- [ ] Connect `suggest.html` and `contacts.html` to an intake inbox/sheet.
- [ ] Deploy to a live URL and test EN/IT switching on mobile and desktop.
- [ ] Share with 3–5 UniPd student associations and department coordinators to seed initial real listings.
- [ ] Set up the weekly GitHub Actions opportunity-discovery PR workflow.

---

## Ready-to-Use Prompts for Next Steps

Copy and paste one of the prompts below into your next session depending on what you want to tackle first:

### Prompt 1 — Connect Forms & Add SEO/Open Graph Tags
```text
In c:\Users\fabri\Desktop\catharsis\website:
1. Update suggest.html and contacts.html so form submissions POST via fetch() to a configurable endpoint (placeholder constant FORM_ENDPOINT at the top of a new js/forms-config.js file, with graceful fallback to the current confirmation preview if unconfigured). Keep the strict rule that submissions are NEVER published directly to the live catalog.
2. Add clean Open Graph and Twitter Card meta tags (using assets/hero-students.jpg and logo.png) across all HTML pages for link previews.
3. Update privacy.html to document the form submission endpoint clearly in both EN and IT.
4. Verify all modified pages in the browser.
```

### Prompt 2 — Build the Automated UniPd Opportunity Discovery Pipeline
```text
In c:\Users\fabri\Desktop\catharsis\website:
Create an automated opportunity-discovery pipeline that respects human editorial review:
1. Add a scripts/fetch_opportunities.py script that reads a configurable list of public UniPd/Padova RSS feeds and public web pages (configured in scripts/sources.json), filters entries by sustainability/climate keywords (EN + IT), deduplicates against existing IDs in data/opportunities.js, and outputs candidate JSON entries matching the exact schema of GREENHUB_DATA.opportunities.
2. Add a scripts/sync_from_csv.py helper that converts approved rows from a moderation CSV/Google Sheet export into valid entries in data/opportunities.js.
3. Add a .github/workflows/discover-opportunities.yml GitHub Actions workflow (weekly cron + manual workflow_dispatch) that runs the discovery script and opens a Pull Request with candidate entries for Catharsis editorial review (never committing directly to main).
4. Document setup and usage in scripts/README.md.
```

### Prompt 3 — Replace Placeholder Data & Impact Metrics
```text
In c:\Users\fabri\Desktop\catharsis\website:
I have real data to replace the placeholders. Update:
1. data/opportunities.js with the following real UniPd/Padova opportunities and contacts: [PASTE YOUR LIST HERE]
2. data/impact-config.js with these updated UniPd student/CO2 figures: [PASTE YOUR NUMBERS & SOURCE NOTE HERE]
3. data/pages-data.js with our real Catharsis team members and emails: [PASTE TEAM INFO HERE]
Ensure full EN and IT translations are preserved and verify everything in the browser.
```
