# Growth plan: more CSR funding, more donations, more visits

Site: sarvsewabharat.org. Reviewed: 28 December 2026. Updated the same day with organisation details and initiative fundraising. Status: plan only, no code changed yet.

## 1. Summary

**The site can take a donation, but it cannot win a CSR partner.** There is no page for companies, no proof pack to review, and no enquiry form for them. CSR-1 registration, the strongest asset, appears only as a small line on the homepage, donate page and footer, and inside one initiative page.

Do these six things first:

1. **Deploy the redesign.** Visitors still see the October version. `/volunteer/` returns 404 on the live site.
2. **Build a `/csr/` page** with fundable projects, documents and a proposal request form.
3. **Publish proof:** audited accounts, annual report, outcomes per programme and registration certificates.
4. **Measure donations.** Analytics records page views only, so nobody can tell which page or campaign brings money.
5. **Fix the share image.** Links to the homepage and donate page have no preview image, which hurts most on WhatsApp.
6. **Give each initiative its own fundraising goal**, starting with Shiksha Sankalp (section 6).

**Timing matters.** The financial year ends on 31 March 2027. Many companies finalise remaining CSR spend, and many donors make tax-related gifts, between January and March. The CSR page should go live in the first half of January.

### Organisation details

Supplied by the team. Check each one against its certificate before publishing.

| Detail | Value | Where to use it |
|---|---|---|
| Name | Sarv Sewa Sashktikarn Sangthan (SSSS) | Everywhere, spelled the same way |
| Established | 14 May 2015 | About, CSR, transparency |
| Registration No. | 20150018393/67 | Footer, CSR, transparency, donate |
| NGO Darpan ID | PB/2020/0254079 | CSR, transparency |
| NGO ID | 004570 | Hold until the issuing body is confirmed |
| PAN (organisation) | AAXAS8721J | CSR profile, transparency, receipts |
| 12A registration | AAXAS8721JE2026101 | CSR, transparency |
| 80G registration | AAXAS8721JE2026102 | Donate, receipts, CSR, transparency |
| CSR-1 registration | CSR00111802 | Header of CSR page, footer, CSR profile |
| e-Anudaan ID | PB/00045770 | Transparency; government grant applications |
| Head office | Ludhiana, Punjab, India | Footer, contact, Google Business Profile |
| Website | www.sarvsewabharat.org | See the address note below |

**Points to settle first**

- **Dates:** the site shows "(2012)" beside the Societies Registration Act, says work began in 2014, and counts years of service from 2014. If informal work did begin in 2014, use: "Volunteers since 2014, registered as a society on 14 May 2015."
- **12A and 80G:** confirm the start date, expiry date and whether each approval is provisional or regular. Companies will ask.
- **Website address:** the site's own settings use the version without `www`. Keep one version everywhere and redirect the other.

## 2. Goals and how we will measure them

No Search Console, Analytics or payment data was available for this review. Record the baseline in week 1, then set number targets.

| Goal | Main measure | Supporting measures |
|---|---|---|
| CSR funding | Qualified CSR enquiries per month | CSR page visits, proposal downloads, meetings, amount committed |
| Individual donations | Completed donations and amount per month | Donate page visit → payment started → payment completed |
| Initiative fundraising | Amount raised against each initiative's goal | Donors per initiative, average gift, number of supporter fundraisers |
| Visits | Non-brand Google clicks per month | Pages indexed, impressions, event and blood-donor page visits |
| Repeat support | Share of donors who give again | Monthly donors, email and WhatsApp opt-ins |

## 3. Audit findings

Evidence labels: **Live** = checked on the public site. **Code** = checked in this repository or its latest local build.

### Critical

| # | Finding | Evidence | Why it matters |
|---|---|---|---|
| 1 | Redesign is not deployed | Live homepage last modified 23 Oct 2026; `/volunteer/` is 404 | None of the recent work is helping yet |
| 2 | No CSR page or CSR journey | `/csr/` is 404 (Live); no CSR link in header or footer (Code) | A CSR manager has nowhere to go |
| 3 | No outcome evidence | Stats are volunteers, districts, events and years (Code) | These show activity. Funders ask what changed, for whom and at what cost |
| 4 | No audited accounts, annual report, certificates or governing body listed | Code | These are normal checks before a company funds an NGO |
| 5 | Donation steps are not tracked | Only the default GA4 page tag exists (Code) | Marketing spend cannot be judged |
| 6 | Homepage, donate and contact have no share image at all; about, events and initiatives lack `og:image` | Local build; homepage and donate also confirmed Live | Weak previews on WhatsApp, Facebook and LinkedIn |

Cause of 6: a page-level `openGraph` or `twitter` block replaces the layout's block, including its image.

### Important: SEO

| # | Finding | Evidence |
|---|---|---|
| 7 | No `robots.txt` | Live 404 |
| 8 | No canonical tags; `www` and non-`www` both return the full site | Live |
| 9 | No structured data on any of the 11 working live pages checked | Live |
| 10 | Live sitemap has 8 URLs, omits every initiative and event page, and includes policy pages that the current code marks `noindex` | Live. The new sitemap in code fixes the page list, but stamps every page with the build date |
| 11 | The four Run for Sindhu pages use identical descriptions and highlights | Code. Google may treat them as duplicates |
| 12 | The long organisation name in the title template uses about 33 characters, so page titles are cut off; "Donate" and "Events" carry no search terms | Code |
| 13 | No articles or guides that answer what donors, students or companies search for | Code |
| 14 | A web search for the exact organisation name did not return this site | One US-based search. Confirm in Search Console |
| 15 | Missing pages show the host's generic 404 page, without navigation | Live |

### Important: donation experience

| # | Finding | Evidence |
|---|---|---|
| 16 | Amount buttons do not say what ₹500 or ₹5,000 pays for | Code |
| 17 | Donor must pick a cause; "Where needed most" is blocked until the payment API accepts it | Code comment in `lib/causes.ts` |
| 18 | No monthly giving, although the refund policy describes recurring donations | Code |
| 19 | Success page does not mention the 80G receipt or when it arrives, and has a double full stop | Code |
| 20 | Past event pages have no Donate button, only Volunteer | Code |
| 21 | Share text promises "a sapling" or "a meal", but neither is a cause on the donate form | Code |
| 22 | 80G text does not mention conditions such as the tax regime or cash limit | Code |

### Important: trust and content accuracy

| # | Finding | Action |
|---|---|---|
| 23 | "(2012)" beside the Act and "began in 2014" both appear, but the team gives 14 May 2015 as the establishment date | Correct it using the certificate; see "Points to settle first" |
| 24 | "341 districts" and "Pan-India (28 States, 8 UTs)" have no supporting evidence, while state ambassadors are still being appointed | Publish a basis, or describe actual reach and call the rest a goal |
| 25 | Operation Sindoor 2.0 still says "Join us this October" | Replace with results and photos |
| 26 | Run for Sindhu says registrations fund supplies and exam fees, with no totals | Publish the amount raised, amount used and students helped for each edition |

### Performance

- The three live homepage slides total about 5 MB in the repository copies, and the original logo is 2.5 MB. The redesign replaces these with much smaller WebP files.
- In the local build, the homepage still references about 1.6 MB of images and 685 KB of uncompressed JavaScript.
- Next.js image resizing is off because the site is a static export, so phones download desktop-size images.
- Live first-byte time was about 1 second from the review location. Re-test from India before acting on it.
- `public/` is 36 MB. It holds unused originals, generated images and a screenshot of **an unrelated news website**. Everything in this folder becomes public on deploy.

### What already works well

- Donation form has clear errors, optional PAN, UPI, QR and bank transfer.
- HTTPS works, pages are static HTML, and each redesigned page checked has one main heading.
- Header keeps Donate visible at every screen size.
- YouTube loads only on request, and reduced-motion settings are respected.

**AI search readiness: about 3/10.** Pages are readable by crawlers, but there is no structured data, cited evidence, question-and-answer content or visible update date.

*Limits: this was a source, built-HTML and live-response review. Screens were not checked visually, no payment was made, and no Lighthouse test was run. Section 9 covers these.*

## 4. CSR plan (highest value)

### 4.1 What a CSR manager needs to decide

| Question | What the site must show |
|---|---|
| Can we legally fund you? | CSR-1 number, society registration, PAN, current 12A and 80G approvals |
| Can we trust you with money? | Three years of audited accounts, governing body, bank details on request |
| Does it fit our CSR policy? | Each programme matched to Schedule VII of the Companies Act |
| What do we get for ₹5 lakh? | Fixed project sizes with budget, beneficiaries, place and timeline |
| How will you report? | Reporting schedule, sample report, utilisation certificate |
| Who do we talk to? | A named CSR contact, phone, email and reply time |

### 4.2 New page: `/csr/`

Title: **CSR Partner NGO in Punjab | CSR-1 Registered | Sarv Sewa**

Order of sections:

1. **Opening:** "Fund education, women's skills and health projects in Punjab with a CSR-1 registered NGO." Buttons: *Request a proposal* and *Download CSR profile (PDF)*.
2. **Compliance strip:** CSR-1 CSR00111802, 12A, 80G, society registration (20150018393/67) and NGO Darpan (PB/2020/0254079), each linking to its certificate.
3. **Projects ready to fund:** three or four cards (section 4.3).
4. **Results so far:** verified outcomes only, each with a date and source.
5. **How it works:** enquiry → proposal → due diligence → agreement → delivery → reports.
6. **What partners receive:** quarterly report, expense statement, photos with consent, site visits, employee volunteering.
7. **Past partners:** logos and quotes, only with written permission.
8. **Questions and answers:** eligibility, minimum size, reporting, locations, admin cost.
9. **Enquiry form:** name, company, work email, phone, focus area, budget range, message.

Also needed:

- A "CSR partners" link in the header and footer, and a CSR block on the homepage.
- A "Fund this programme through CSR" button on each initiative page.
- A thank-you page, so enquiries can be counted.
- An alert to the named contact, with a reply within one working day.

The existing contact API accepts name, email, phone and message. The first version can put the CSR fields in the message, as the volunteer form does. No backend change is needed.

### 4.3 Projects to package

The team must supply real costs. Do not publish estimates as facts.

| Programme | Likely Schedule VII area | Example unit | Outcome to report |
|---|---|---|---|
| Shiksha Sankalp | Education | One student for one year | Students who stayed in education or passed |
| Shakti Sankalp | Vocational skills, women's empowerment | One batch of trainees | Women trained, certified and earning |
| Life Savers | Preventive health care | One camp or donor network quarter | Units collected, requests met |
| Run for Sindhu | Education or sport; confirm with a CA | Event partnership | Funds raised and students supported |

Offer three sizes for each, such as pilot, one district and multi-district. A CA should confirm the Schedule VII match. An event sponsorship bought for marketing may not count as CSR.

### 4.4 New page: `/transparency/`

- Registration certificates and approval validity dates
- Annual reports and audited accounts for the last three years
- How money is spent: programmes, administration, fundraising
- Governing body names and roles
- Policies: child protection, prevention of sexual harassment, conflict of interest, complaints

Redact personal PANs, signatures, home addresses and phone numbers before publishing.

### 4.5 Outreach (the page alone will not bring funding)

1. List 100 companies with operations or CSR projects in Ludhiana, Chandigarh, Mohali and nearby districts. Published CSR policies and annual reports show their focus areas.
2. Rank them by programme match, location and any existing contact.
3. Contact 10 per week with a short email, a one-page project note and a link to `/csr/`.
4. Follow up twice, then move on. Track each one in a simple sheet: contacted, replied, meeting, proposal, due diligence, funded.
5. Create or update profiles on NGO Darpan, LinkedIn, Google Business Profile, and giving or CSR platforms the organisation qualifies for.
6. Approach industry associations and CSR consultants in Punjab.

### 4.6 Rules to keep in view

- Independent societies generally need **three years of similar work** plus tax registrations to act as a CSR implementing agency. Keep evidence ready.
- CSR law is changing. A 2026 Bill proposes raising the net-profit trigger from ₹5 crore to ₹10 crore, and draft rule changes were issued in November 2026. The review found no confirmation that the Bill is law. **Ask a CA before publishing any legal statement.**

## 5. Individual donation plan

### 5.1 Donate page

1. Show what each amount supports, using approved costs: "₹1,000: study material for one student."
2. Add "Where needed most" as the default, after the payment API accepts it.
3. Put trust near the button: 80G, registration number, secure gateway, link to accounts.
4. Keep required fields to name, phone and email. Keep PAN only for people who want a receipt.
5. Add monthly giving with UPI AutoPay or card mandate, if the gateway account supports it. Until then, correct the refund policy.
6. Add a short set of answers: receipt timing, refunds, safety, use of funds.

### 5.2 80G message

Suggested text, for CA approval:

> Donations may qualify for a tax deduction under Section 80G (Section 133 of the Income-tax Act, 2025). The benefit depends on your tax regime and limits. Cash gifts above ₹2,000 do not qualify.

For donations made from 1 April 2026, the donation statement and certificate moved from Forms 10BD and 10BE to **Forms 113 and 114**. Confirm that the receipt process uses the new forms.

### 5.3 After the donation

- Success page: receipt timing, what happens next, one share button and an invitation to give monthly.
- Failed payment page: return the donor to the same cause and amount, and show UPI as the alternative.
- Within 5 minutes: thank-you email or WhatsApp. Within 30 days: one real update. After 90 days: ask again.
- Only message people who have agreed to it.

### 5.4 Other entry points

- Donate button on every event page, linked to that cause.
- Campaign pages with one goal, one deadline and a progress figure the team updates honestly.
- Festival, birthday and memorial giving, and runners raising funds for Run for Sindhu.

## 6. Fundraising for each initiative

### 6.1 The idea

Today every initiative has a Donate button, but no goal, cost, deadline or result. People give more readily to a clear need. **Each initiative gets one active campaign that shows what is needed, what a gift does and what happened with the money.**

Start with one campaign, Shiksha Sankalp. Prove it works, then copy it. Six campaigns at once would split attention and donors.

### 6.2 Campaign for each initiative

Costs must come from the team's real budgets. No amounts are suggested here because none have been verified.

| Initiative | Campaign message | Unit to fund | Best audience | Progress to show |
|---|---|---|---|---|
| **Shiksha Sankalp** (first) | Keep a student in college | Books, exam fee, one term, one year | Individuals, alumni, CSR | Students supported |
| **Shakti Sankalp** | Help a woman learn a skill and earn | Training kit, one trainee, one batch | CSR, women's groups, local business | Women trained; women earning |
| **Life Savers** | Help a donor reach a patient in time | One camp, donor testing or travel, helpline month | Hospitals, companies, families helped | Camps held; requests met |
| **Social Work Internship** | Train a young community leader | One intern, one field project | Colleges, CSR, alumni | Interns completed; projects done |
| **Run for Sindhu** | Every kilometre supports a child's education | Runner fundraising page, team entry, sponsor package | Runners, companies, sports brands | Raised, spent, students helped |
| **Operation Sindoor Cup** | Sponsor a local team | Team kit, ground, match day | Local business, sports shops | Teams supported |
| **Sansad Darshan Yatra** | Send a rural student to Parliament | One student's travel and stay | Individuals, schools, trusts | Students taken |

**Life Savers rule:** raise money for camps and coordination only. Never suggest that blood is being sold or that a patient must pay.

### 6.3 How to set a goal

1. List the direct costs for one unit, with quotations or past bills.
2. Add a fair, stated share of running costs.
3. Multiply by the number of units the team can truly deliver in the period.
4. Subtract funds already promised.
5. Get the governing body to approve the budget.

Keep the first campaign to 6 to 8 weeks with a goal the team can reach. A small goal that is met builds more trust than a large one that stalls.

### 6.4 What each initiative page will show

In this order, so a phone visitor sees the need and the button first:

1. Headline, one real photo and one sentence on the need
2. Progress panel: goal, amount raised, number of donors, end date and "last updated" date
3. Three gift choices, each with its approved impact, plus "Other amount"
4. **Donate** button, with **Share on WhatsApp** beside it
5. One beneficiary story, with consent
6. Budget: what the money pays for
7. Updates and results from the last campaign
8. For companies: "Fund this programme through CSR", linking to `/csr/`
9. Questions: 80G receipt, refunds, and what happens if the goal is passed or missed

On phones, keep the Donate button fixed at the bottom without covering the WhatsApp button. The progress bar needs a text value, so it does not rely on colour alone.

### 6.5 Ways to raise money

| Method | How it works | When |
|---|---|---|
| One-time gifts | Initiative page → donate form with the cause already chosen | Phase 1 |
| WhatsApp campaign | Volunteers share a tagged link and one short story | Phase 1 |
| Corporate sponsor or CSR grant | Proposal from `/csr/`, one project note per initiative | Phase 1 |
| Matching gift | A company matches public gifts up to an agreed limit, in writing | Phase 2 |
| Supporter fundraisers | A runner, student or birthday donor gets a personal link and goal | Phase 4 |
| Monthly giving | Small regular gift to one initiative | Phase 4 |
| Employee giving | Staff donate or volunteer with their company | Phase 4 |
| Government grants | Apply through e-Anudaan and similar schemes, where eligible | From January |

### 6.6 First campaign: Shiksha Sankalp

| Week | Work |
|---|---|
| 1 | Approve budget, goal, photos and consent; prepare page |
| 2 | Quiet launch: ask committee members, volunteers and past donors first |
| 3 | Public launch on WhatsApp, Instagram, Facebook and local press |
| 4–5 | Share one student story and one progress update each week |
| 6 | Ask local companies for a matching gift |
| 7 | Final-week reminder with the exact amount still needed |
| 8 | Close, thank every donor, publish the result |

A mid-January start would finish just before the March year-end giving period.

### 6.7 How it will be built

- **Step 1, no backend change:** store goal, raised amount, donor count, end date, budget and update date in a new `lib/campaigns.ts`. The team confirms the figures weekly against bank and gateway records, then the site is rebuilt. Always show the update date.
- **Step 2, needs the API developer:** a totals endpoint for each cause, counting confirmed payments only.
- UPI and bank gifts do not carry a cause today. Ask donors to send the cause with their transaction ID, or totals will be wrong.
- The donate form already opens with a cause selected for six of the seven rows above. **Social Work Internship is not a donation cause yet.** The payment API must accept it first.
- The donate link needs a new option to carry the chosen amount, for example `/donate?cause=shiksha-sankalp&amount=1000`.

### 6.8 Fundraising rules

- Use money for the stated purpose. Say in advance where extra money will go if the goal is passed.
- Show real totals only: no invented donors, false deadlines or fake urgency.
- Get written consent for stories and photos, and a guardian's consent for children. Do not use a child's full name or school.
- Show donor names only when they agree.
- **Do not accept foreign contributions unless FCRA registration or permission is confirmed.** It was not in the details supplied.
- Record event sponsorship separately from donations. A CA should confirm tax treatment and which payments qualify for 80G.
- Publish a closing report within 30 days: raised, spent, balance, people helped.

### 6.9 What to track

Goal progress, donors, average gift, page visit → completed donation, WhatsApp shares, source of each gift and repeat donors. Review weekly during a campaign. If many people visit but few give, improve the story, gift choices and form before buying more traffic.

## 7. Traffic plan

### 7.1 Technical SEO

1. Add `robots.txt` with the sitemap address; allow search and AI search crawlers.
2. Add a canonical tag to every page. Redirect `www` to non-`www` at the host.
3. Restore share images on every page through one shared metadata helper.
4. Add structured data that matches visible content: `NGO` and `WebSite` on the homepage, `BreadcrumbList` on inner pages, `Event` with exact dates for upcoming events, `Article` for guides.
5. Use real update dates in the sitemap.
6. Shorten the title suffix to "Sarv Sewa".
7. Add a branded 404 page and confirm the host serves it.
8. Set up Google Search Console and Bing Webmaster Tools, then submit the sitemap.
9. Optional: `llms.txt`. It is cheap, but its benefit is unproven.

### 7.2 Titles to change

| Page | Proposed title |
|---|---|
| Home | Sarv Sewa Sashktikarn Sangthan: NGO in Ludhiana, Punjab |
| Donate | Donate to an NGO in Punjab, 80G Receipt \| Sarv Sewa |
| CSR | CSR Partner NGO in Punjab, CSR-1 Registered \| Sarv Sewa |
| Shiksha Sankalp | Sponsor a Student's Education in India \| Shiksha Sankalp |
| Life Savers | Blood Donors in Punjab and Chandigarh \| Sarv Sewa |
| Shakti Sankalp | Women's Skill Training NGO in Punjab \| Shakti Sankalp |
| Internship | Social Work Internship in Punjab \| Sarv Sewa |
| Run for Sindhu | Run for Sindhu Marathon, Chandigarh \| Sarv Sewa |

### 7.3 Content by audience

Search volumes were not available. Check each topic in Search Console or Keyword Planner before writing.

| Audience | Topics | Leads to |
|---|---|---|
| Companies | CSR-1 NGO in Punjab; education CSR projects; how to choose an NGO for CSR | `/csr/` |
| Donors | How the 80G receipt works; sponsor a student; monthly giving | `/donate/` |
| Patients and blood donors | Need blood in Ludhiana or Chandigarh; who can donate blood | Life Savers |
| Students | Social work internship; student fee help | Internship, Shiksha Sankalp |
| Runners | Next marathon date, route, registration, results | Run for Sindhu |

- Publish two useful pieces per month, each with a named author, date, sources and original photos.
- Start with three impact stories, with written consent. They serve companies, donors and search together.
- Make one permanent `/run-for-sindhu/` page. Give each past edition its own facts, results and photos.
- Hindi and Punjabi pages can follow once the English pages perform. Translate properly and add language tags.

### 7.4 Channels

- **Google for Nonprofits and Ad Grants:** up to US$10,000 per month in search ads for approved nonprofits. Apply after the redesign, CSR page and conversion tracking are live. Accounts must keep a 5% click-through rate.
- **Google Business Profile:** for local searches in Ludhiana.
- **LinkedIn:** weekly posts for CSR managers, using real project results.
- **Instagram, Facebook and WhatsApp:** tag every link so results can be compared.
- **Local press and partner colleges:** ask for a link to the matching page.

## 8. Implementation phases

Dates assume approval by the end of December and timely content from the team.

### Phase 0: go live and measure (by 3 January)

- [ ] Remove the unrelated screenshot and unused files from `public/`, after the team confirms the list
- [ ] Test, then deploy the redesign
- [x] Share images, `robots.txt` and canonicals (in code, not deployed)
- [ ] `www` redirect, set at the host (rule below)
- [x] Track `donate_start`, `payment_redirect`, `upi_click`, `copy_bank_details`, `volunteer_signup`, `contact_message` (in code, not deployed)
- [ ] Track `purchase` (needs the payment API developer)
- [x] Track `csr_enquiry` (in code, not deployed)
- [ ] Set up Search Console and Bing; record the baseline
- [x] Correct the ended Operation Sindoor 2.0 text
- [ ] Correct unsupported claims, once the team confirms the figures
- [x] Add the society registration number and May 2015 registration date
- [ ] Check the CSR-1, society, 12A, 80G and NGO Darpan numbers on `/csr/` and `/transparency/` against the certificates before deploying

`purchase` must come from a payment confirmed by the backend. Opening the success page is not proof of payment.

**`www` redirect for Hostinger.** Add this at the top of the existing `.htaccess` in the site's root folder. Back up that file first and keep its other rules, because the payment and contact API may depend on them.

```apache
RewriteEngine On
RewriteCond %{HTTP_HOST} ^www\.sarvsewabharat\.org$ [NC]
RewriteCond %{REQUEST_URI} !^/api/
RewriteRule ^ https://sarvsewabharat.org%{REQUEST_URI} [R=301,L]
```

**Files:** `app/layout.tsx`, page metadata, new `app/robots.ts`, new `lib/seo.ts`, new `lib/analytics.ts`, donate pages, `lib/events-data.ts`.

### Phase 1: CSR launch (by 15 January)

- [x] `/csr/`, enquiry form and thank-you page (in code, not deployed)
- [x] `/transparency/` with registration details (in code, not deployed)
- [ ] Add certificates, audited accounts, annual reports and governing body to `/transparency/`
- [ ] CSR profile PDF and one-page notes for the first two projects
- [x] CSR links in header, footer, homepage and initiatives (in code, not deployed)
- [ ] Begin outreach: 10 companies per week
- [x] Crowdfunding design on all four initiative pages (in code, not deployed)
- [ ] Replace the sample campaigns in `lib/campaigns.ts` with approved figures; samples show only in the development preview
- [ ] Launch the Shiksha Sankalp campaign once its budget is approved

**Files:** new `app/csr/`, `app/transparency/`, `lib/csr-projects.ts`, `lib/campaigns.ts`, `components/forms/CsrForm.tsx`, `components/initiatives/FundraisingPanel.tsx`; edits to `lib/site.ts`, `Header.tsx`, `Footer.tsx`, `app/page.tsx`, initiative page.

### Phase 2: better donations (by 31 January)

- [x] Trust links and donor questions on the donate page (in code, not deployed)
- [x] Impact per amount, shown when a cause has a published campaign (needs approved figures)
- [ ] "Where needed most" (needs backend)
- [x] Better success and failed pages; Donate on event pages (in code, not deployed)
- [ ] Receipt and thank-you messages (needs backend)
- [ ] February–March year-end giving campaign
- [ ] Prepare the second campaign, Shakti Sankalp; seek one matching-gift partner

### Phase 3: traffic (February–March)

- [x] New titles, structured data and branded 404 (in code, not deployed)
- [ ] Make the host serve the new 404 page: check that `ErrorDocument 404 /404.html` is in the site's `.htaccess`
- [ ] Add `Event` structured data when the next event has an exact date
- [ ] Three impact stories and four guides
- [ ] Publish the Shiksha Sankalp closing report; launch Shakti Sankalp
- [ ] Live totals for each cause (needs backend)
- [x] Permanent Run for Sindhu page (in code, not deployed)
- [ ] Give the first three runs their own facts, results and photos
- [ ] Ad Grants application
- [x] Smaller images for phones; two unused packages removed. Always deploy with `npm run build`, not `next build`, or photos will be missing

### Phase 4: grow (April onwards)

- [x] Supporter fundraiser page and links (in code, not deployed)
- [ ] In Analytics, add `fundraiser` to the redacted URL query parameters, because names can appear in these links
- [ ] Monthly giving (needs the payment API; see `docs/PAYMENT-API-REQUESTS.md`)
- [ ] Campaigns for the remaining initiatives, one at a time
- [ ] Annual report for 2026–27
- [x] Hindi and Punjabi pages written, hidden until reviewed
- [ ] A fluent speaker checks both, then set `languagesReviewed` to `true` in `lib/languages.ts`
- [x] Monthly review template: `docs/MONTHLY-REVIEW.md`
- [ ] Monthly review: keep what brings enquiries or donations, stop what does not

## 9. Checks before each release

- `npm run lint` and `npm run build` pass
- Phone and desktop check of home, donate, CSR and one initiative page
- One small real donation: payment, success page, receipt and analytics event
- Contact, volunteer and CSR forms reach the right inbox
- Campaign totals match bank and gateway records, and each link opens the right cause and amount
- WhatsApp and LinkedIn previews show the correct image
- Structured data passes Google's Rich Results Test
- Mobile Lighthouse run; field targets: LCP under 2.5 s, INP under 200 ms, CLS under 0.1
- Keyboard and screen-reader check of all forms

## 10. Needed from the team

**Blocking the CSR launch**

1. CSR-1, 12A, 80G, NGO Darpan and society certificates, with validity dates (numbers received, documents still needed)
2. Audited accounts for the last three years
3. Named CSR contact
4. Real cost and beneficiary numbers for two projects
5. Evidence for the 12,426 volunteers, 341 districts and 134+ events

**Needed soon after**

6. Governing body list and policies
7. Partner names, quotes and photo permissions
8. Funds raised and students helped in each Run for Sindhu edition
9. Access to hosting, Analytics, Search Console and the payment dashboard
10. Contact for the payment API developer
11. A CA to approve tax and CSR wording

**For initiative fundraising**

12. Approved Shiksha Sankalp budget, unit costs, goal and end date
13. One student story and photos, with signed consent
14. One person to confirm campaign totals every week
15. FCRA status, and the body that issued NGO ID 004570

## 11. Main risks

| Risk | Response |
|---|---|
| Documents arrive late | Launch `/csr/` with verified items and "available on request" |
| Claims cannot be proved | Remove them; smaller true numbers are safer |
| Enquiries get slow replies | One named owner and a one-day reply rule |
| CSR funding takes months | Start outreach in January; aim for next year's budgets too |
| A campaign misses its goal | Start small, ask close supporters first, state in advance how a partial amount will be used |
| Donated money is mixed between causes | Record each gift by cause and reconcile weekly |
| SEO takes months | Use outreach, WhatsApp and Ad Grants for earlier results |

## 12. Sources

Mostly secondary guidance; confirm legal points with a CA.

- [CSR funding for NGOs: eligibility and CSR-1 (TaxGuru)](https://taxguru.in/corporate-law/csr-funding-ngos-eligibility-csr-1-registration-compliance-requirements.html)
- [CSR-1 and the 2026 draft changes (CalcGuru)](https://calcguru.in/csr-1-registration-ngo/)
- [Corporate Laws (Amendment) Bill, 2026 (PRS)](https://prsindia.org/billtrack/the-corporate-laws-amendment-bill-2026)
- [Draft CSR rule changes, November 2026 (Lakshmikumaran & Sridharan)](https://www.lkslaw.com/insights/updates/corporate-law-update/draft-companies-corporate-social-responsibility-policy-second-amendment-rules-2026)
- [Forms 113 and 114 FAQs (Income Tax Department)](https://www.incometaxindia.gov.in/documents/d/guest/form-113-114-faqs)
- [Section 133, Income-tax Act, 2025 (Income Tax Department)](https://www.incometaxindia.gov.in/w/section-133-94)
- [Google Ad Grants](https://www.google.com/intl/en/grants/)
- [Ad Grants click-through rate rule (Google)](https://support.google.com/grants/answer/7651240?hl=en-GB)
