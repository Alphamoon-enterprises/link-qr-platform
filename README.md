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
├── index.html                 # Public landing page and QR generator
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

- [x] Complete FAQ and Support pages with current-feature guidance, troubleshooting and security reminders.
- [x] Restore the approved lighthouse homepage artwork and warm-paper/yellow accent direction, add Pages/Developer navigation, and connect homepage Quick Link QR handoff to the dashboard.

- [x] Add a PWA manifest, Smolr app icon, install prompt handling, root-scoped service worker and branded offline fallback.
- [ ] Verify installability and offline behaviour on Android Chrome and iOS Safari; confirm cached shell never caches API or redirect responses.

- [x] Add the Smolr developer API preview page with a clear distinction between implemented API v1 endpoints and roadmap items.

- [x] Add a clearly labelled Smolr Pages demo preview and link it from the dashboard; publishing remains unavailable.

- [x] Expand QR Studio with static and dynamic QR creation, editable dynamic destinations, campaign association, colour controls, PNG export, pause/resume, duplication and deletion.
- [x] Add stable `/q/:token` redirects and owner-scoped QR scan analytics; legacy QR records remain static by default.
- [ ] Apply migration `0003_dynamic_qr.sql` to a test D1 database and verify create/edit/pause/resume/scan tracking on mobile and desktop.
- [ ] Verify PNG export, contrast/scannability and QR destination changes before production.

- [x] Add link search and group/campaign/status filters to the dashboard library on `feature/dashboard-experience`.
- [x] Replace prompt-based link editing with an owner-scoped edit dialog for destination, alias, title, group, campaign and expiry.
- [x] Add owner-controlled expiry when creating a link; the API validates future expiry values.
- [x] Add link duplication with a fresh generated slug and copied destination/title/group/campaign; duplicated links start without expiry.
- [ ] Verify link filters, edits, duplication and expiry end-to-end against a test D1 database before production.
- [x] Correct the links-list SQL click-count subquery alias and return group/campaign IDs required by dashboard filters and editing.

- [ ] Visually verify the dashboard experience layer on mobile and desktop.
- [x] Add the initial dashboard experience layer on `feature/dashboard-experience`: warm-paper styling, workspace navigation, and clearly labelled QR Studio, Pages, Notifications and Plans preview cards. This is a UI foundation only; preview cards do not imply those services are fully implemented.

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
- [x] Responsive vertical authentication card with Smolr branding, generous spacing, left-aligned content and responsive Google button sizing.
- [x] Warm beige/cream authentication visual refresh with a subtle bee flight-path illustration, left-aligned Google sign-in and in-card Alphamoon/legal footer.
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
- [x] Add static QR record persistence and management from the dashboard QR Studio UI.
- [x] Implement dynamic QR token/redirect schema, scan attribution and dashboard workflows on `feature/dynamic-qr-studio`; D1 migration and end-to-end verification pending.
- [ ] Apply `migrations/0002_link_organisation.sql` to the production D1 database before using link groups/campaigns.
- [x] Add account-scoped link groups and campaigns to the dashboard on `feature/link-organisation` (production migration pending).
- [ ] Add richer analytics and date/device/referrer reports.
- [ ] Add API rate limiting, scopes, quotas, key revocation UI and usage reporting.
- [ ] Add automated tests, validation and security review.
- [x] Add initial Terms of Service, Privacy Policy and Acceptable Use Policy draft pages and link them from the site.
- [ ] Complete legal review, add official support/privacy contact details, finalize retention/deletion practices and approve policy versions for public launch.
- [x] Add initial Terms of Service, Privacy Policy and Acceptable Use Policy draft pages and link them from the site.
- [ ] Complete legal review, add official support/privacy contact details, finalize retention/deletion practices and publish approved policy versions.
- [ ] Add payment gateway and subscription billing (ON HOLD pending GST readiness).

### Next action / resume point

**Resume here:** Apply `migrations/0003_dynamic_qr.sql` after confirming `0002_link_organisation.sql` is applied in a test D1 database; test dynamic QR create/edit/pause/resume/scan analytics and static QR regression; visually verify on mobile/desktop. Keep production migrations and deployment separate until approved. Smolr Pages remains a proposed roadmap; keep billing on hold pending GST readiness.

### Progress log

| 2026-12-05 | Lighthouse homepage integration | Integrated the approved lighthouse hero and logo assets, warm paper palette, product navigation and Quick Link-to-QR handoff on the feature branch |
| 2026-12-05 | FAQ and Support content | Replaced empty page shells with product FAQs and practical support/troubleshooting guidance |
| 2026-12-05 | Link workspace controls | Added link search and filters, edit dialog for group/campaign/expiry, create-time expiry validation and duplicate action on `feature/dashboard-experience`; test-D1 verification pending |
| 2026-12-05 | PWA foundation | Added installable web app manifest, bee app icon, install prompt handler, offline service worker and fallback page; device verification pending |
| 2026-12-05 | Developer API preview | Added a developer landing page that lists only current endpoints and labels playground, scopes, quotas and additional APIs as planned |
| 2026-12-05 | Smolr Pages demo | Added a sample business-page preview clearly labelled as non-publishable and linked it from the dashboard |
| 2026-12-05 | Static QR Studio foundation | Added saved static QR creation, previews, PNG download, duplication and owner-scoped deletion |\n| 2026-12-05 | Dynamic QR Studio | Added stable `/q/:token` redirects, editable destinations, pause/resume, campaign association, colour controls and scan attribution on `feature/dynamic-qr-studio`; migration and end-to-end verification pending |
| 2026-12-05 | Link API query correction | Fixed duplicate SQL alias in link click-count query and included group/campaign IDs for the dashboard editor and filters |
| 2026-12-05 | Dashboard experience layer | Added workspace navigation and clearly labelled QR Studio, Pages, Notifications and Plans previews with warm-paper styling on `feature/dashboard-experience`; visual verification pending |
| 2026-12-05 | Link organisation foundation | Added group/campaign schema migration, owner-scoped API endpoints and dashboard selectors on `feature/link-organisation`; apply migration before testing |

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
| 2026-12-05 | Warm beige authentication refresh | Updated the vertical sign-in card with a warm beige/cream palette, subtle bee flight-path illustration, generous whitespace, left-aligned content, Google sign-in and in-card Alphamoon/legal footer; live-device visual verification pending |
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
