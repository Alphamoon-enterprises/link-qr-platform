# Smolr

A minimal URL-shortening and QR platform by Alpha Moon Enterprises.

## Current build

- Responsive, mobile-first landing page
- Inter typography and the approved Smolr colour system
- Light/dark theme toggle
- Browser-based QR generation and PNG download
- URL shortener interface preview (live redirects are not active until the Worker API is deployed)
- Alpha Moon attribution and parent-site link

## Deploy to Cloudflare Pages

This is currently a static HTML frontend.

1. Create a Cloudflare Pages project connected to this repository.
2. Select the `main` branch.
3. Framework preset: **None**.
4. Build command: leave blank.
5. Build output directory: `/`.
6. Deploy.

Target project name: `smolr` (for `smolr.pages.dev`).

## Next implementation phase

The live shortening and management features require a Cloudflare Worker API and D1 database. Do not treat the front-end preview slug as a working redirect.

Planned backend:
- Create, resolve, edit and delete short links
- Custom aliases and expiry options
- Click event collection and analytics
- Dynamic QR destinations and saved QR management
- Authentication and user dashboard

## Brand system

- True Cobalt: `#3765F6`
- Neon Mint: `#70FC8E`
- Cool Mist: `#C0C6D0`
- Ghost Grey: `#F2F3F6`
- Obsidian: `#191D25`
- Typeface: Inter

© 2026 Alphamoon Enterprises. All rights reserved.
