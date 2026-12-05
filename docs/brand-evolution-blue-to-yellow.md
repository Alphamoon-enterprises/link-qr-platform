# Smolr Brand Evolution — Blue to Yellow

**Decision status:** Direction approved for implementation exploration  
**Date:** 2026-12-05  
**Product:** Smolr  
**Owner:** Alphamoon Enterprises

## Why this facelift

Smolr is evolving from a blue-only utility interface into a more distinctive, friendly and recognisable product identity. The goal is not a decorative redesign. The interface should remain minimal, fast to understand and comfortable on mobile.

## Decisions recorded

- **Brand direction:** Bee.
- **Personality:** Balanced — credible and polished, but friendly and approachable.
- **Logo construction:** An independent bee symbol beside the `smolr` wordmark. The bee is not merged into a letter.
- **Mascot treatment:** Two levels:
  - A simplified geometric bee mark for the logo, favicon and app icon.
  - A more expressive bee character for onboarding, empty states and occasional product moments.
- **Visual approach:** Minimal layouts, restrained decoration, generous whitespace and clear hierarchy. Avoid busy hero illustrations and excessive gradients.
- **QR Studio:** Move from the homepage into a dedicated `/qr-studio.html` page, provided static routing remains clean.
- **Homepage:** Keep Quick Link prominent, direct QR Studio actions to its own page, remove the standalone “Link management / Coming online next” card, and express product benefits in simple language.
- **Authentication:** Refresh the unified Google sign-in/sign-up card to match the new identity. Keep Google's approved “Continue with Google” button wording.

## Proposed colour system

| Role | Colour | Use |
|---|---|---|
| Deep navy | `#06151E` | Primary text, dark surfaces and logo outline |
| Cobalt blue | `#2563FF` | Main actions, links and focus states |
| Warm yellow | `#FFC400` | Bee body accent and selective highlights |
| Warm cream | `#FFFAF0` | Main page canvas |
| White | `#FFFFFF` | Cards and input surfaces |
| Soft grey | `#E8E9EB` | Borders and dividers |

Blue remains the primary action colour. Yellow is an accent, not a replacement for all blue controls. This preserves continuity while making the bee identity recognisable.

## Bee brand language and flight-path signature

**Approved footer sign-off:** “Thanks for 🐝-ing here!”

- Use this exact phrase as Smolr's small, friendly footer signature across the homepage, QR Studio, authentication and dashboard surfaces.
- Keep the sign-off visually quiet: small type, normal footer hierarchy, and no badge, banner or oversized mascot treatment.
- “Let it 🐝” may be used sparingly in campaign or onboarding copy, not as a replacement for clear product instructions.
- Keep the bee itself as a helpful companion, not a character that competes with the product.

### Dashed flight path

- A fine, simple dashed flight path may appear as a small decorative detail in footers, welcome/empty states or successful-action moments.
- Use it selectively and vary its placement; do not draw a large path across every screen.
- Keep it low-contrast, lightweight and secondary to the content. Avoid continuous animation by default; if motion is later introduced, respect reduced-motion preferences.
- Treat the path as decoration and hide it from assistive technology so it does not add noise to screen-reader output.

## Voice and copy principles

- Use short, polite, everyday words.
- Explain what a feature does before using technical terminology.
- Prefer specific actions such as “Create a QR code” over vague labels.
- Avoid overpromising features that are not implemented.
- Keep the product internationally approachable; use Alphamoon Enterprises for formal attribution.

## Homepage structure

1. Header: bee + wordmark, QR Studio, Why Smolr, sign in and create account.
2. Hero: “Make links smaller. Make impact bigger.” with a concise explanation and two clear actions.
3. Quick Link: visible on the first screen, with a URL field and “Smolr it” action. Saving a live link continues to require the existing authenticated API; signed-out users are taken through Google authentication and returned to finish.
4. QR Studio feature: short introduction and direct link to the dedicated page.
5. Product benefits: link organisation, useful insights and simple responsive experience.
6. Final account invitation and concise footer.

## QR Studio page

- Dedicated static page at `/qr-studio.html`.
- Preserve browser-side QR generation and PNG download.
- Accept an optional `?value=` parameter so a newly created short link can be handed into QR Studio.
- Keep the page independent of authenticated dashboard functionality for basic QR generation.
- Advanced branded QR options (logo, patterns, colours, frames and saved/dynamic QR workflows) remain future work unless separately implemented and verified.

## Authentication card

- Use the same bee symbol and wordmark as the public site.
- Retain one Google sign-in/sign-up flow.
- Preserve intent-aware messaging and safe return navigation.
- Do not replace or imitate Google's official authentication button.

## Scope and non-goals

This facelift covers public homepage presentation, a dedicated basic QR Studio page, and the Google authentication card. It does **not** implement PWA installation, Web Push, the five-delivery notification trial, paid plans, or advanced QR customisation. Those remain separate milestones.

## Implementation and verification checklist

- [x] Record the approved bee footer sign-off and subtle flight-path guidance.
- [ ] Review the facelift branch at mobile and desktop widths.
- [ ] Verify Quick Link signed-out flow and return-to-create behaviour.
- [ ] Verify authenticated link creation and copy action.
- [ ] Verify QR Studio direct navigation, generation, download and URL handoff.
- [ ] Verify Google sign-in for new and returning users.
- [ ] Verify static page routing on Cloudflare Pages.
- [ ] Review accessibility, keyboard focus and reduced-motion behaviour.
- [ ] Confirm live deployment before marking the facelift complete.

## Design rationale

“Blue to Yellow” describes the identity evolution, not a literal replacement of blue with yellow. Blue remains the primary interaction colour; yellow gives the bee its own recognisable accent. The aim is a calmer, cleaner interface with a memorable symbol — not a crowded mascot-led landing page.


## Experience Layer page architecture

The approved public navigation, page map, footer system, authenticated workspace structure and next milestone are recorded separately in [docs/experience-layer-architecture.md](experience-layer-architecture.md). The header remains intentionally minimal: Home, QR Studio and one unified Google sign-in/get-started entry. FAQ and Contact are separate footer-linked pages.
