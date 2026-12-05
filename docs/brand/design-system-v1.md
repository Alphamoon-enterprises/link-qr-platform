# Smolr Design System v1.0

Status: Approved visual direction; implementation tokens are ready for review.

## Brand direction

Smolr is a lightweight toolkit for making everyday sharing simpler. The identity combines a clear, friendly wordmark, a small expressive bee mascot, and a lighthouse hero illustration.

### Core principles

- White space first; avoid visual clutter.
- Use yellow as a restrained, purposeful accent.
- Use charcoal for primary text and strong readability.
- Use functional Bento cards, not decorative boxes.
- Keep the bee mascot small and expressive; it supports the brand rather than competing with the product.
- Prefer simple, useful interactions over unnecessary animation.
- Preserve existing application behaviour during the V2 facelift.

## Colour tokens

| Token | Value | Usage |
|---|---|---|
| `--smolr-charcoal` | `#252525` | Primary text, wordmark, icons |
| `--smolr-yellow` | `#FFC928` | Brand accent, primary CTA, logo dot |
| `--smolr-yellow-soft` | `#FFF5CC` | Soft highlights and selected surfaces |
| `--smolr-white` | `#FFFFFF` | Main canvas and card surfaces |
| `--smolr-off-white` | `#F5F5F2` | Secondary page sections |
| `--smolr-muted` | `#64748B` | Secondary copy and helper text |
| `--smolr-border` | `#E7E7E3` | Subtle borders and separators |

### Colour use

- Default page background: white.
- Use off-white to distinguish larger sections, not every card.
- Yellow buttons use charcoal text.
- Do not place long paragraphs in yellow-on-white or white-on-yellow combinations.
- Charcoal is the default text colour; muted grey is for supporting information only.
- Navy is not a core UI text colour in this direction. It may remain inside the lighthouse artwork if present.

## Typography

**Preferred family: Plus Jakarta Sans.**

Use a robust system sans-serif fallback. Load the font locally or through the project's approved font strategy; avoid introducing a new external dependency until the current build setup is reviewed.

Suggested roles:
- Display / hero: 700–800 weight, tight line-height.
- Page heading: 700 weight.
- Card heading: 650–700 weight.
- Body: 400–500 weight.
- Navigation and buttons: 600 weight.
- Small helper text: 400–500 weight.

Typography should feel friendly and confident, not childish. Keep line lengths comfortable and avoid oversized headings on mobile.

## Logo system

Primary lockup direction:
- Horizontal composition.
- Cute bee mascot on the left.
- Lowercase rounded `smolr` wordmark in charcoal.
- Yellow full stop.
- Keep the mascot visually smaller than the wordmark's total visual weight.
- Flight trail is optional and should be omitted at small sizes.

Required exports before production use:
- SVG master with editable vector paths.
- Transparent PNG at 1x, 2x and 4x.
- Wordmark-only variant.
- Bee-only icon for favicon and compact UI.
- Light and dark-background variants.

Generated logo concepts are visual references, not production-ready vector masters. Rebuild/trace the approved mark as clean vector artwork and verify small-size legibility before shipping.

## Lighthouse hero artwork

- Keep the lighthouse, oversized golden sun, birds, mist and rocky coastline as the signature homepage illustration.
- Place it to the right of the hero copy on wide screens.
- Blend the lower/left edge softly into the white canvas where practical.
- On mobile, stack the hero content and artwork; preserve the lighthouse focal point and avoid covering the URL input.
- Confirm the exact source asset and usage rights before publishing. If the exact original file is unavailable, use a faithful newly generated replacement and record it as the V2 asset.

## Layout and spacing

Use a consistent 4px spacing base:
- 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 80px.

Guidance:
- Content container: target max width 1200px, with fluid side padding.
- Desktop section spacing: 64–88px.
- Mobile section spacing: 40–56px.
- Card padding: 20–24px desktop; 16–20px mobile.
- Card radius: 16–20px.
- Inputs and buttons: 12–16px radius.
- Borders: 1px, subtle neutral.
- Shadows: rare, soft and low contrast.

## Bento cards

Bento cards must serve a clear navigation or product purpose:
- URL Shortener
- QR Studio
- More tools / future utilities

Each card should have a concise title, one short explanatory line, a clear action affordance and a simple icon. Avoid decorative metrics or invented product claims.

## Core components

### Buttons
- Primary: yellow background, charcoal label.
- Secondary: white background, charcoal label, subtle border.
- Tertiary: text-only, charcoal.
- Provide clear hover, focus-visible, active and disabled states.
- Keep touch targets comfortable on mobile.

### Inputs
- White surface, subtle border, charcoal text.
- Muted placeholder.
- Visible focus ring with sufficient contrast.
- Inline validation and helpful error copy.
- URL input and submit action must remain usable on narrow screens.

### Navigation
- Wordmark on the left.
- Simple links for Tools, FAQ and Support.
- Sign-in / account action only where currently supported.
- Avoid adding Pricing or account promises unless those routes and product decisions are confirmed in the existing application.

### Footer
- Compact, clear and useful.
- Include only real navigation, product information and legal links that exist.
- Use the bee as a small optional signature, not a large decorative graphic.

## Interaction and accessibility

- No autoplay or decorative motion.
- Use short transitions only when they clarify state changes.
- Respect reduced-motion preferences.
- Preserve keyboard navigation and visible focus.
- Maintain readable contrast, semantic headings, labels and accessible button names.
- Do not rely on colour alone to communicate errors or success.

## Responsive behaviour

- Desktop: two-column hero; lighthouse artwork on the right.
- Tablet: reduce heading scale and artwork size; keep the URL input prominent.
- Mobile: single-column hero, stacked CTA/input layout, Bento cards in one column or a compact two-column grid only when readable.
- Navigation must collapse cleanly without hiding essential destinations.

## Implementation guardrails

- This document defines the V2 visual direction; it does not authorize changing production.
- Implement on `v2/blue-to-yellow-facelift` only.
- Inspect the existing project structure and current routes before adding CSS or components.
- Preserve API contracts, authentication, database schema and existing URL/QR behaviour.
- Add visual changes incrementally and regression-test each existing flow.
- Do not activate billing or introduce paid checkout as part of the facelift.

## Acceptance checklist

- [ ] Logo master and variants prepared and legible at small sizes.
- [ ] Lighthouse source asset confirmed and optimized.
- [ ] Plus Jakarta Sans integration checked against current build and licensing.
- [ ] Colour tokens implemented centrally.
- [ ] Buttons, inputs, cards and navigation share consistent states.
- [ ] Desktop, tablet and mobile layouts reviewed.
- [ ] Keyboard and reduced-motion behaviour checked.
- [ ] Existing URL shortening, QR generation, authentication and API flows regression-tested.
