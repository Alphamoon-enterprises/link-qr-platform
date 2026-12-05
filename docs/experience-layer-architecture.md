# Smolr Experience Layer — Page Architecture

**Decision status:** Approved architecture and next milestone  
**Date:** 2026-12-05  
**Product:** Smolr  
**Owner:** Alphamoon Enterprises  
**Working branch:** `facelift/blue-to-yellow`

## Product experience principle

Smolr should feel complete without becoming complicated. Every page must have one clear purpose. Keep primary navigation minimal; place supporting destinations in the footer or inside the authenticated workspace.

## Approved public navigation

The main header has only three destinations:

1. **Home** — `/`: explain Smolr and let visitors try Quick Link.
2. **QR Studio** — `/qr-studio.html`: create and download QR codes.
3. **Sign in / Get started** — `/signup.html`: one Google authentication entry point for both new and returning users.

Do not add Features, FAQ or Contact as primary header links. The unified authentication page should not create separate sign-up and sign-in routes.

## Approved public pages

| Route | Purpose | Navigation placement |
|---|---|---|
| `/` | Homepage, hero, Quick Link, product introduction and account invitation | Main navigation |
| `/qr-studio.html` | Standalone browser-based QR creation and download | Main navigation |
| `/signup.html` | Unified Google sign-up/sign-in | Main navigation |
| `/faq.html` | Frequently asked questions, clear product explanations and troubleshooting | Footer |
| `/contact.html` | Support contact, issue reporting and abuse-report guidance | Footer |
| `/terms.html` | Terms of Service draft | Footer |
| `/privacy.html` | Privacy Policy draft | Footer |
| `/acceptable-use.html` | Acceptable Use Policy draft | Footer |

The FAQ and Contact pages are approved as separate pages. Their copy, support address/form and operational promises must be verified before publication. Do not invent an email address or imply a staffed support service that has not been established.

## Authenticated workspace

Keep the first version of the workspace compact:

- `/dashboard.html` — overview, link management, QR records when persistence is implemented, analytics summaries and API-key management.
- **Settings** — initially a section or panel within the dashboard, not a separate route. Include profile/session controls and notification preferences when the notification feature exists.
- **Notifications** — initially a dashboard panel/section for notification history and the five-successful-delivery trial allowance when Web Push is implemented. Do not create a non-functional placeholder page.
- Avoid adding standalone routes for settings and notifications until real navigation or product complexity justifies them.

## Footer system

Use a consistent footer across public and account pages:

- Terms
- Privacy
- Acceptable Use
- FAQ
- Contact
- The approved small brand sign-off: **“Thanks for 🐝-ing here!”**
- Formal attribution: **Made with purpose by Alphamoon Enterprises**

Keep the bee sign-off visually quiet. The dashed flight path is a selective decorative detail, not a mandatory element on every page.

## Next milestone: Smolr — The Experience Layer

**Goal:** make the current product coherent, understandable and pleasant to use before adding PWA and push-notification complexity.

### Work sequence

1. **Brand assets**
   - Finalise the minimal standalone bee mark and wordmark lockup.
   - Prepare SVG logo, favicon and app-icon source assets.
   - Prepare one restrained dashed flight-path asset.
2. **Public site**
   - Refine homepage typography, spacing, mobile layout and copy.
   - Preserve Quick Link behaviour and authentication return flow.
   - Keep the header limited to Home, QR Studio and unified authentication.
3. **QR Studio**
   - Review mobile layout and basic generation/download.
   - Validate URL handoff from Quick Link.
   - Keep advanced logo/pattern/frame customization out of scope until separately designed and implemented.
4. **Authentication**
   - Validate the redesigned unified Google authentication card.
   - Preserve official Google button treatment and safe return navigation.
5. **FAQ and Contact**
   - Create concise FAQ page based only on verified product behaviour.
   - Create Contact & Support page after confirming a real support contact channel and abuse-report route.
6. **Workspace polish**
   - Improve dashboard empty states, success/error feedback, loading states and link-preview actions.
   - Keep settings and notification history as dashboard sections until fully functional.
7. **Quality assurance**
   - Test mobile and desktop layouts, keyboard navigation, accessible labels, contrast and reduced-motion behaviour.
   - Verify Cloudflare Pages static routing and all links.
   - Verify live Quick Link, Google authentication, QR generation and downloads before release.

### Explicitly out of scope for this milestone

- PWA installation and service worker.
- Web Push infrastructure and the five-successful-delivery trial.
- Paid subscriptions and checkout.
- Smolr Pages/page builder.
- Advanced QR customization beyond the currently verified basic generator.
- Unverified analytics or notification claims.

These are separate future milestones.

## Release gate

Do not merge the facelift branch or mark this milestone complete until the page routes, authentication flow, Quick Link, QR Studio and mobile/desktop layouts have been tested. Do not claim live deployment based only on GitHub source commits.

## Decision summary

Approved choices: simple three-item header; separate FAQ page; separate Contact & Support page; footer-only links for supporting/legal pages; dashboard sections instead of premature Settings/Notifications routes; Experience Layer as the next milestone.
