# Smolr

**Make links smaller. Make impact bigger.**

Smolr is a link-management and QR platform by **Alphamoon Enterprises**. It brings short links, QR codes, link analytics and developer API access into one clean workspace.

- Production site: https://smolr.pages.dev
- Parent brand: https://alpha-moon.pages.dev
- Repository: https://github.com/Alphamoon-enterprises/link-qr-platform

© 2026 Alphamoon Enterprises. All rights reserved.

---

## Product overview

Smolr is planned as a multi-user SaaS platform with a responsive public site, authenticated workspace and REST API.

### 1. URL shortener
- Shorten long HTTP/HTTPS URLs.
- Generate random short codes.
- Support user-selected custom aliases.
- Edit destinations and titles.
- Pause, resume and delete links.
- Optional expiration dates.
- Redirect visitors and record click events.

### 2. QR Studio
- Generate QR codes for URLs and text.
- Download QR images.
- Associate saved QR records with a user and optionally a short link.
- Planned customization: foreground/background colours, logo, eyes, error correction and SVG/PNG exports.
- Planned dynamic QR codes that resolve through a Smolr short link so the destination can be changed later.

### 3. Dashboard and accounts
- Unified Google sign-up/sign-in using Google Identity Services; the same flow creates new accounts and signs in returning accounts.
- Secure, signed, HttpOnly session cookie.
- User profile and personal workspace.
- Manage links, QR records and developer API keys.
- Account-level link and click summaries.

### 4. Analytics
- Record redirect events.
- Store timestamp, referrer, country and coarse device category.
- Show click totals in the dashboard.
- Planned: date ranges, unique visitors, top links, device breakdown, country breakdown, referrer breakdown and export.

### 5. Developer API
- REST API with user-owned API keys.
- Bearer-token authentication.
- Create and list short links.
- Planned: update/delete links, QR endpoints, analytics endpoints, webhooks, scopes, quotas, rate limits and versioned API documentation.

### 6. Billing
Payment gateway and paid subscription activation are deliberately **on hold** until GST registration and business/payment prerequisites are ready. The application should remain useful without payment integration. Do not add payment secrets or enable paid checkout until explicitly resumed.

---

## Facelift page architecture

The facelift must follow a **simple landing page + independent product pages** structure. Do not keep expanding the homepage into a long, all-in-one tools page.

### Public pages

| Page | Route | Responsibility |
|---|---|---|
| Home | `/` | Brand introduction, primary URL-shortening entry point and clear links to the tools. Keep this page focused and concise. |
| QR Studio | `/qr-studio.html` | Standalone QR creation experience. Move the QR generator UI and its controls off the homepage into this page. |
| FAQ | `/faq.html` | Frequently asked questions about Smolr and its tools. |
| Support | `/support.html` | Contact and help information for users. |
| Sign in | `/signup.html` | Unified Google sign-up/sign-in entry point. |

### Authenticated and policy pages

- Dashboard: `/dashboard.html` — authenticated workspace for managing links, QR records and API keys.
- Terms: `/terms.html`
- Privacy: `/privacy.html`
- Acceptable Use: `/acceptable-use.html`

### Installable app (PWA)

- Add a web app manifest defining Smolr's app name, icons, theme colour and installation/display configuration.
- Make the authenticated Smolr experience installable from supported browsers, covering the homepage and dashboard workspace; do not force an install prompt on public visitors.
- Add a service worker to cache the app shell and essential static assets so the app can open in a basic offline state. Do not imply that authenticated server actions work offline.
- Provide a subtle, dismissible install prompt/card on the homepage or dashboard. Hide it after installation and never interrupt the URL-shortening flow.

### Notifications (opt-in only)

- Add a Notifications section under Dashboard Settings, with a clear enable/disable control and individual notification preferences.
- Use Web Push with VAPID and store push subscriptions in D1. Request browser notification permission only after the user explicitly enables notifications.
- Initial useful events: click milestones, link-expiry reminders, weekly insights and security alerts. Unusual-activity alerts can follow later.
- Avoid noisy per-click notifications; use meaningful milestones and summaries instead.
- Include notification history, links that open the relevant dashboard item, and handling for expired/failed push subscriptions.

**Privacy rule:** Notifications remain off until the user explicitly opts in. Users must be able to disable them and manage individual categories.

**Implementation status:** Manifest, service worker, install experience, push delivery, notification preferences and history are roadmap items until implemented and tested. Do not claim PWA/offline/push support merely because these requirements are documented.

### Navigation and homepage rules

- Keep the top navigation simple: **Tools**, **FAQ**, **Support**, **Sign in** and **Get started** where appropriate to the viewport.
- The Tools navigation should lead users to the available standalone tool pages; do not create placeholder destinations that appear functional.
- The homepage may retain the primary URL-shortening form and concise tool-preview/entry cards, but the full QR Studio generator belongs only on `/qr-studio.html`.
- Keep future tools as separate pages when they become real, usable products. Do not add empty or speculative pages to the navigation.
- Preserve the agreed Smolr visual system and responsive behaviour across all pages.

**Implementation status:** This is the approved facelift architecture and implementation target. The independent QR Studio, FAQ and Support pages are planned until their files and working page content are actually implemented. Do not mark them complete based on this documentation alone.

---

## Planned product expansion: Smolr Pages

**Product direction:** Smolr is not intended to be a Bitly clone. The goal is to grow it incrementally into a practical link-management and lightweight online-presence platform for small businesses, creators and professionals, beginning with customers in Kochi, Thiruvananthapuram, Kozhikode and urban/semi-urban areas across Kerala.

Smolr Pages is a proposed product family, not an implemented feature. The initial objective is to help a business publish one mobile-friendly page that can be shared through WhatsApp, Instagram, a short link or a QR Code. The page should turn existing attention into useful actions such as calls, messages, directions, enquiries and bookings; publishing a page alone does not guarantee organic traffic.

### Product principles

- Keep Smolr distinct; use Bitly as market research, not as a product blueprint to clone.
- Reuse one page engine and reusable content blocks across multiple templates.
- Prioritize simple setup, mobile-first presentation and low operating costs.
- Keep a useful free tier with transparent limits; do not promise unlimited hosting or storage.
- Validate real customer demand and willingness to pay before expanding features or introducing subscriptions.
- Keep full e-commerce, complex booking systems and enterprise features outside the initial scope.

### Proposed launch templates (priority 1)

| Template | What it provides | Initial customer groups |
|---|---|---|
| Link-in-bio | One shareable page with business information, social profiles and important links | Instagram sellers, boutiques, creators, freelancers and small businesses |
| Digital business card | Profile, role, company, phone, email, social links, QR Code and downloadable vCard | Sales professionals, consultants, agents, freelancers and shop owners |
| Products and services showcase | Photo cards, descriptions, optional prices and enquiry actions | Boutiques, restaurants, cafés, salons, bakeries, furniture shops and local manufacturers |
| Promotions and campaign page | Offer, event or launch information, expiry and a clear call to action | Retailers, restaurants, gyms, event organizers and educational institutions |
| Local business identity | Address, opening hours, map link, contact methods and services | Clinics, salons, workshops, repair shops, tuition centres and hospitality businesses |

### Later template opportunities (priority 2)

- Event information and registration pages.
- Appointment/service pages linking to an existing booking tool.
- Real-estate/property showcase pages.
- Freelancer and creative portfolios.
- Restaurant menus and order-enquiry pages.
- Travel, homestay and resort experience pages.

These should be built from the same page engine and content blocks, not as separate applications.

### Proposed shared page-builder capabilities

- Template selection and a simple guided editor; no complex drag-and-drop requirement for the first release.
- Reusable blocks: logo/profile image, cover image, business name and description, action buttons, product/service cards, photo gallery, contact information and opening hours.
- Mobile preview before publishing.
- Public page URL under a Smolr path, with QR Code generation and sharing.
- Basic page-view and button-click counts, subject to privacy-conscious measurement.
- Image validation, resizing and compression; use external video embeds rather than hosting video initially.
- Canva-friendly image/QR exports as the first integration step. A native Canva app is a later exploration, subject to platform requirements and demand.

### Free-first operating model (proposal; not a commitment)

The initial free tier may include one published page, basic templates, profile/contact buttons, up to 10 product or service cards, a limited compressed image gallery, QR generation, basic engagement counts and Smolr branding. Limits must be finalized after storage, bandwidth, abuse and support costs are measured.

A possible later **Smolr Plus** experiment is ₹99–₹149/month for multiple pages, expanded templates/customization, removal of Smolr branding, larger media allowance and richer analytics. This is a hypothesis to validate with local businesses, not an approved price or active billing plan. Billing remains on hold until GST and payment prerequisites are ready.

### Customer validation focus

Start discovery and pilot conversations with five practical customer groups:
1. Boutiques and clothing stores — product catalogue and WhatsApp enquiries.
2. Restaurants and cafés — menu, location, order contact and promotions.
3. Salons and beauty studios — services, prices and booking enquiries.
4. Real-estate agents — digital business card and property showcase.
5. Photographers and freelancers — portfolio, identity and enquiries.

Measure whether customers publish a page, share it, receive useful enquiries and return to update it. Do not treat page views alone as proof of business value.

### Proposed implementation phases

1. **Business identity:** Link-in-bio and digital business card templates.
2. **Business showcase:** Product/service cards, gallery and enquiry buttons.
3. **Promotions:** Offer, event and campaign templates.
4. **Insights:** Page views, button clicks, traffic sources and campaign summaries.
5. **Integrations:** Canva app exploration, custom domains, booking integrations and APIs.

### Cost and architecture considerations

The existing Cloudflare Pages, Pages Functions and D1 stack is the starting point for public page delivery and page metadata. Evaluate Cloudflare R2 for uploaded media only after checking current plan quotas, expected image volume, egress/operations costs and abuse controls. Apply upload limits, image compression, ownership checks, rate limits and deletion policies. Keep all free-tier limits configurable and review actual usage before public expansion.

**Status:** Product discovery and roadmap only. No Smolr Pages editor, page schema, templates, R2 integration, subscription or Canva app is claimed as implemented. Add implementation checklist items when a phase is approved for development.

---

## Technology

| Layer | Technology |
|---|---|
| Frontend | HTML, CSS, vanilla JavaScript |
| Hosting | Cloudflare Pages |
| Server-side endpoints | Cloudflare Pages Functions |
| Database | Cloudflare D1 (SQLite) |
| Authentication | Google Identity Services + server-verified ID token |
| Sessions | HMAC-signed HttpOnly cookie |
| Developer API | REST + hashed Bearer API keys |
| QR generation | Browser-side QR library initially |
| Analytics | D1 click-event records initially |

The current deployment is a static Pages site. The server-side functions become active after the D1 database binding and required secrets are configured.

## Repository structure

```text
.
├── index.html                 # Focused public landing page and URL-shortening entry point
├── qr-studio.html             # Standalone QR creation experience (facelift target)\n├── faq.html                   # FAQ page (facelift target)\n├── support.html               # Support page (facelift target)\n├── dashboard.html             # Google sign-in and user workspace
├── signup.html                 # Unified Google sign-up/sign-in entry point
├── signup.js                   # Shared Google authentication flow and safe return navigation
├── app.css                    # Shared site, dashboard and authentication styles
├── app.js                     # Dashboard client logic
├── functions/
│   ├── api/
│   │   └── [[path]].js        # Auth, account, links, QR, keys and REST API
│   └── s/
│       └── [slug].js          # Short-link redirect handler at /s/:slug
├── _routes.json               # Pages Functions route exclusions for static assets
├── schema.sql                 # D1 database schema
├── wrangler.toml              # Pages/D1 configuration
├── terms.html                 # Terms of Service draft
├── privacy.html               # Privacy Policy draft
├── acceptable-use.html        # Acceptable Use Policy draft
├── docs/
│   └── API.md                 # Developer API reference
├── _headers                   # Static security headers
└── README.md                  # Product specification and living progress
```

## Local development

Requirements: Node.js and Wrangler CLI.

1. Install Wrangler: `npm install --save-dev wrangler`.
2. Create a D1 database: `npx wrangler d1 create smolr-db`.
3. Put the returned database ID into `wrangler.toml`.
4. Apply the schema: `npx wrangler d1 execute smolr-db --file=./schema.sql --remote`.
5. Set local secrets in `.dev.vars` (never commit this file):

```dotenv
GOOGLE_CLIENT_ID=your-google-oauth-web-client-id
SESSION_SECRET=replace-with-a-long-random-secret
```

6. Run locally with Pages Functions: `npx wrangler pages dev .`.

## Cloudflare Pages setup

Project: `smolr`  
Production branch: `main`  
Framework preset: None  
Build command: leave blank  
Build output directory: `.`

Configure the D1 binding in Pages project settings:
- Variable name: `DB`
- Database: `smolr-db`

The D1 database has been created, its ID is recorded in `wrangler.toml`, and the five application tables have been created in its SQL Console. Confirm that the existing Pages `DB` binding points to this exact D1 database before relying on the live Functions.

Configure production environment variables/secrets:
- `GOOGLE_CLIENT_ID`: Google OAuth Web application client ID.
- `SESSION_SECRET`: long random secret (use a secret, not a plain variable).

After changing Pages Functions or bindings, wait for the Pages deployment to complete and test `GET /api/health`.

### Google OAuth setup

1. Create/select a project in Google Cloud Console.
2. Configure the OAuth consent screen and add authorized test users while in testing.
3. Create an OAuth Client ID of type **Web application**.
4. Add `https://smolr.pages.dev` to Authorized JavaScript origins.
5. Add any custom production domain later when configured.
6. The Google Web OAuth Client ID is configured in the dashboard `google-client-id` meta tag and must also be configured as the Cloudflare Pages `GOOGLE_CLIENT_ID` secret.
7. Never put the session secret in frontend code.

The backend verifies the Google ID token audience and verified email before creating a session. For production launch, complete Google's consent-screen verification requirements applicable to the chosen scopes.

## API authentication and security

- Browser dashboard requests use the HttpOnly session cookie.
- External server-to-server API requests use a Bearer API key.
- Only a hash of each API key is stored in D1; the raw key is shown once.
- Keep API keys on trusted servers. Never embed secret keys in websites or apps distributed to users.
- Session signing depends on `SESSION_SECRET`.
- Do not commit `.dev.vars`, secrets, OAuth client secrets or raw API keys.
- Add rate limiting, abuse controls, API quotas, security review and privacy disclosures before broad public launch.

## Living project tracker

This section is the source of truth for project progress. Update it in the same commit whenever implementation status changes. Every future code commit should include a matching README tracker update and a short entry in the progress log.

### Current status

- [x] Initial Smolr landing page and visual identity.
- [x] Responsive layout and light/dark theme toggle.
- [x] Browser QR generation and PNG download.
- [x] Homepage Quick Link creates real links through the authenticated API and displays the canonical `/s/:slug` URL; signed-out visitors are redirected to the dedicated account creation page.
- [x] Homepage copy action copies the saved short URL; QR handoff encodes the live short URL.
- [x] D1 schema for users, links, click events, QR records and API keys.
- [x] Pages Functions foundation for Google sign-in, sessions, links, QR records, API keys and analytics summary.
- [x] Short-link redirect handler with click-event recording.
- [x] Dashboard starter with Google sign-in, link creation/listing and API key generation.
- [x] Homepage quick-link creation uses the same authenticated link API as the dashboard.
- [x] Unified responsive Google authentication entry point with intent-aware copy and safe return navigation; homepage Quick Link resumes after authentication.
- [x] Responsive vertical authentication card with Smolr branding, generous spacing, left-aligned content and Google button sizing.
- [x] Developer API reference (initial v1).
- [x] Cloudflare Pages/D1 setup documentation.
- [x] Create the production D1 database and record its ID in `wrangler.toml`.
- [x] Apply the five application tables and indexes in the D1 SQL Console.
- [x] Confirm the Pages D1 binding is operational through live authenticated API and link creation tests.
- [x] Complete Google sign-in successfully with the configured account.
- [x] Configure `GOOGLE_CLIENT_ID` and `SESSION_SECRET` in Cloudflare Pages; live sign-in/session verified.
- [x] Create Google Auth Platform project and configure app branding/audience for testing.
- [x] Create Google OAuth Web Client and configure the Smolr Pages JavaScript origin.
- [x] Add the Google OAuth Client ID to the dashboard source.
- [x] Add `_routes.json` exclusions so static pages, dashboard assets, signup assets and docs bypass Pages Functions.
- [x] Move short-link redirects to the dedicated `/s/:slug` route to avoid collisions with root-level static pages.
- [x] Update dashboard short-link display and API `short_url` responses to use `/s/:slug`.
- [x] Remove the conflicting root-level `/:slug` Function route.
- [x] Verify Google sign-in and authenticated dashboard session on the live site.
- [x] Verify link creation, custom alias, `/s/:slug` redirect and click tracking end-to-end (user confirmed redirect and click count).
- [ ] Verify API key creation and authenticated API requests end-to-end.
- [x] Implement dashboard controls for editing, pausing, resuming, expiry updates and deletion (production testing still pending).
- [ ] Add QR record persistence from the QR Studio UI and dynamic QR workflows.
- [ ] Add richer analytics and date/device/referrer reports.
- [ ] Add API rate limiting, scopes, quotas, key revocation UI and usage reporting.
- [ ] Add automated tests, validation and security review.\n- [x] Add initial Terms of Service, Privacy Policy and Acceptable Use Policy draft pages and link them from the site.\n- [ ] Complete legal review, add official support/privacy contact details, finalize retention/deletion practices and approve policy versions for public launch.\n- [x] Add initial Terms of Service, Privacy Policy and Acceptable Use Policy draft pages and link them from the site.\n- [ ] Complete legal review, add official support/privacy contact details, finalize retention/deletion practices and publish approved policy versions.
- [ ] Add payment gateway and subscription billing (ON HOLD pending GST readiness).

### Next action / resume point

**Resume here:** Continue the existing core-platform verification before starting the Smolr Pages build: test the deployed signup flow and Google authentication at mobile/tablet/desktop widths, verify dashboard link-management actions against production D1, then complete QR record persistence and dynamic QR workflows. Also verify API-key creation and authenticated API requests. Smolr Pages is now documented as a proposed product roadmap only; do not begin its implementation until the core link/QR workflows are stable and the first local-business use cases are validated. Keep billing on hold pending GST readiness.

### Progress log

| Date | Milestone | Result |
|---|---|---|
| Earlier | Initial frontend | Published at smolr.pages.dev |
| Earlier | Mobile QR and theme refinements | Committed |
| Earlier | Backend foundation | Added to repository; requires Cloudflare configuration |
| 2026-12-03 | D1 database created | Database ID added to `wrangler.toml` |
| 2026-12-03 | D1 schema applied | Five application tables and indexes created; live authenticated API and link creation confirmed the Pages binding works |
| 2026-12-03 | Google OAuth setup | Smolr Cloud project and Web Client created; Pages origin configured; Client ID added to dashboard source |
| 2026-12-03 | Dashboard routing follow-up | Root-level `/:slug` Function conflicted with static asset routing. Moved redirects to `/s/:slug`, updated dashboard/API URL generation, and removed the root catch-all; dashboard and short-link redirect manually verified by user |
| 2026-12-03 | Link management | Added dashboard Edit, Pause/Resume and Delete controls, plus expiry editing support in the authenticated API; production verification pending |
| 2026-12-05 | Homepage Quick Link | Replaced the fake demo slug with authenticated `/api/links` creation, canonical `/s/:slug` display/copy, and QR handoff using the live short URL; production verification pending |
| 2026-12-05 | Authentication UX and responsive Google sign-in | Added a dedicated `/signup.html` page, redirected signed-out homepage link creation directly to signup, preserved return navigation to Quick Link after authentication, and made Google Identity Services buttons responsive to container width; live-device verification pending |
| 2026-12-05 | Smolr Pages product roadmap | Documented the proposed free-first Pages direction, Kerala target segments, priority templates, shared page-builder capabilities, Canva-friendly exports, cost controls and phased validation plan; planning only, not implemented |

## Commit and progress-maintenance rule

For every future implementation commit:
1. Update the relevant source files.
2. Update the checklist above (check completed items; add new work if needed).
3. Update the **Next action / resume point** to the next unfinished task.
4. Add a dated entry to the progress log.
5. Include the README update in the same commit as the code change.

Do not mark an item complete merely because code exists; mark it complete only after the feature has been configured and verified in the target environment.

---

## Brand system

- True Cobalt: `#3765F6`
- Neon Mint: `#70FC8E`
- Cool Mist: `#C0C6D0`
- Ghost Grey: `#F2F3F6`
- Obsidian: `#191D25`
- Typeface: Inter
- UI principle: minimal, modern, mobile-first, purposeful spacing and restrained curves.


### 2026-12-05 — Unified authentication and homepage refresh
- Reworked the account entry page into one Google sign-up/sign-in experience. Google Identity Services handles new and returning Google accounts through the same approved **Continue with Google** button.
- Added intent-aware copy for dashboard entry and Quick Link creation. The Google button retains Google's approved wording; the page explains the action the visitor is completing.
- Quick Link now returns visitors to the homepage after authentication and resumes the pending link creation.
- Redesigned the authentication card as a vertical, left-aligned layout with Smolr logo, bold brand caption and more deliberate spacing.
- Updated homepage hero copy, Quick Link action (**Smolr it →**) and navigation CTA (**Get me in →**).
- Standardized visible business attribution to **Alphamoon Enterprises**.
- Policy links have been wired into the interface; initial policy draft pages are now present; legal review, contact details and final operational commitments remain pending before public launch.
