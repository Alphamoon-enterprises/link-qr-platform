# Smolr

**Make links smaller. Make impact bigger.**

Smolr is a link-management and QR platform by **Alpha Moon Enterprises**. It brings short links, QR codes, link analytics and developer API access into one clean workspace.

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
- Google sign-in using Google Identity Services.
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
├── signup.html                 # Dedicated Google account creation page
├── signup.js                   # Sign-up flow and safe return navigation
├── app.css                    # Dashboard styles
├── app.js                     # Dashboard client logic
├── functions/
│   ├── api/
│   │   └── [[path]].js        # Auth, account, links, QR, keys and REST API
│   └── s/
│       └── [slug].js          # Short-link redirect handler at /s/:slug
├── _routes.json               # Pages Functions route exclusions for static assets
├── schema.sql                 # D1 database schema
├── wrangler.toml              # Pages/D1 configuration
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
- [x] Dedicated responsive Google sign-up page with safe return navigation to the homepage Quick Link.
- [x] Responsive Google sign-in button sizing and mobile auth-card layout on signup and dashboard pages.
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
- [ ] Add automated tests, validation, security review and privacy/terms pages.
- [ ] Add payment gateway and subscription billing (ON HOLD pending GST readiness).

### Next action / resume point

**Resume here:** After this authentication UX update deploys, test the homepage Quick Link while signed out: confirm it opens `/signup.html`, complete Google sign-up, and confirm the browser returns to the homepage Quick Link section. Test the signup and dashboard Google buttons at narrow mobile, tablet and desktop widths. Then create a link, confirm the result uses `/s/{slug}`, open it and confirm redirect/click tracking, and test the QR handoff. Next, verify dashboard Edit, Pause, Resume, Expiry and Delete against production D1, then continue with QR record persistence and dynamic QR workflows. Existing saved links use `/s/{slug}`; root-style URLs are no longer handled. Do not add the OAuth client secret to the frontend or repository.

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
