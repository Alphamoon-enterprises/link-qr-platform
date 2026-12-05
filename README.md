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
├── index.html                 # Public landing page and Quick Link
├── qr-studio.html             # Dedicated browser-based QR creation page
├── dashboard.html             # Google sign-in and user workspace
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
│   ├── API.md                 # Developer API reference
│   └── brand-evolution-blue-to-yellow.md # Smolr brand facelift decision record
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

## Brand system — Blue to Yellow

The active facelift direction is recorded in [docs/brand-evolution-blue-to-yellow.md](docs/brand-evolution-blue-to-yellow.md).

- Deep navy: `#06151E`
- Cobalt blue: `#2563FF` (primary actions and links)
- Warm yellow: `#FFC400` (bee identity accent)
- Warm cream: `#FFFAF0` (page canvas)
- White: `#FFFFFF` (cards and input surfaces)
- Soft grey: `#E8E9EB` (borders and dividers)
- Typeface: Inter
- Logo: independent bee symbol beside the Smolr wordmark
- UI principle: minimal, mobile-first, friendly and polished; generous whitespace and restrained decoration.

This is the new facelift direction on `facelift/blue-to-yellow`; it is not yet the verified production identity.


### 2026-12-05 — Unified authentication and homepage refresh
- Reworked the account entry page into one Google sign-up/sign-in experience. Google Identity Services handles new and returning Google accounts through the same approved **Continue with Google** button.
- Added intent-aware copy for dashboard entry and Quick Link creation. The Google button retains Google's approved wording; the page explains the action the visitor is completing.
- Quick Link now returns visitors to the homepage after authentication and resumes the pending link creation.
- Redesigned the authentication card as a vertical, left-aligned layout with Smolr logo, bold brand caption and more deliberate spacing.
- Updated homepage hero copy, Quick Link action (**Smolr it →**) and navigation CTA (**Get me in →**).
- Standardized visible business attribution to **Alphamoon Enterprises**.
- Policy links have been wired into the interface; initial policy draft pages are now present; legal review, contact details and final operational commitments remain pending before public launch.


---

## Design decisions and facelifts

Significant product and visual decisions are recorded separately so the main README remains a practical technical and product reference.

- **[Smolr Brand Evolution — Blue to Yellow](docs/brand-evolution-blue-to-yellow.md):** bee identity, minimal visual direction, colour system, homepage structure, dedicated QR Studio, authentication-card facelift, approved footer sign-off and subtle dashed flight-path guidance. This is the active facelift record; implementation and live verification are tracked separately.

### Active facelift branch: `facelift/blue-to-yellow`

- [x] Record the bee identity and minimal visual direction.
- [x] Rebuild the public homepage structure and copy.
- [x] Move basic QR generation to a dedicated `/qr-studio.html` page.
- [x] Refresh the unified Google authentication card styling.
- [x] Exclude the new static QR Studio page from Pages Functions routing.
- [x] Add the approved “Thanks for 🐝-ing here!” footer sign-off across the public, QR Studio and account surfaces.
- [x] Record minimal, selective dashed bee flight-path guidance in the brand decision document.
- [ ] Review the branch at mobile and desktop widths.
- [ ] Verify Quick Link authentication return and link creation.
- [ ] Verify QR generation, PNG download and homepage URL handoff.
- [ ] Verify Google sign-in and static page delivery on Cloudflare Pages.

**Deployment status:** These changes are committed to the facelift branch only. Production deployment and browser/device verification have not yet been performed.


### 2026-12-05 — Blue to Yellow facelift
- Created the separate brand decision record at `docs/brand-evolution-blue-to-yellow.md`.
- Started the `facelift/blue-to-yellow` branch to keep the redesign isolated from production.
- Rebuilt the homepage with a minimal bee identity, navy/blue/yellow palette, clearer Quick Link invitation, QR Studio promotion and simpler benefit copy.
- Added a dedicated basic QR Studio page with browser-side QR generation, PNG download and short-link handoff.
- Refreshed the unified Google authentication card while preserving the existing Google sign-in flow.
- Added the QR Studio static-page exclusion to `_routes.json`.
- Source changes are committed on the facelift branch; visual, functional and production verification remain pending.


### 2026-12-05 — Bee brand language
- Approved “Thanks for 🐝-ing here!” as Smolr's recurring footer sign-off.
- Added the sign-off to the homepage, QR Studio, sign-in and dashboard footers using restrained footer styling.
- Recorded the dashed flight path as a subtle, selective decorative brand detail; it should not clutter every screen or distract from product tasks.
- Updated the separate Blue to Yellow facelift record and the main README tracker.


## Experience Layer — approved page architecture

See [docs/experience-layer-architecture.md](docs/experience-layer-architecture.md) for the approved page map and milestone checklist.

- Main navigation: Home, QR Studio, unified Sign in / Get started.
- Footer pages: FAQ, Contact & Support, Terms, Privacy and Acceptable Use.
- Dashboard: keep Settings and Notifications as sections until the corresponding features are implemented.
- Next milestone: **Smolr — The Experience Layer**. Complete brand assets, public-site polish, QR Studio and authentication QA, FAQ/Contact pages, dashboard feedback states and responsive/accessibility testing before PWA or Web Push work.
- Contact page publication is gated on confirming a real support channel. Do not invent contact details or support commitments.


### 2026-12-05 — Experience Layer architecture approved
- Confirmed minimal primary navigation: Home, QR Studio and one unified Google sign-in/get-started entry.
- Approved separate footer-linked FAQ and Contact & Support pages.
- Kept Settings and Notifications as dashboard sections until real functionality justifies separate routes.
- Created `docs/experience-layer-architecture.md` as the decision record and next-milestone checklist.
- Next milestone is Smolr — The Experience Layer; PWA, Web Push and the five-delivery notification trial remain later milestones.
