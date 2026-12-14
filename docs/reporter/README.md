# DWMS Reporter PWA (Objective 1 — Feature 44)

Installable Progressive Web App (PWA) client for submitting waste-location reports in the Distributed Waste Management System (DWMS), featuring English (`en`) and French (`fr`) localisation, offline queueing via IndexedDB, and WCAG 2.2 Level AA accessibility.

## Key Capabilities
- **Installable PWA (`edge` static bundle):** Web App Manifest (`/manifest.webmanifest` with `192x192`, `512x512`, and `maskable` icons) and Service Worker (`/sw.js`) pre-caching the app shell and translation bundles while bypassing mutating requests (`POST`, `PATCH`) and `/v1/api/locations/reports`.
- **Internationalisation (`i18n`):** Supports `en` (default) and `fr` via `/locales/{lng}.json`, persists language selection locally, updates `<html lang="...">`, and sends `Accept-Language` on gateway calls.
- **Offline Queue & Replay:** Stores offline submissions in IndexedDB (`local_id` ULID, `observed_at` preserved) and replays them in FIFO order with `X-Idempotency-Key` once connectivity returns.
- **Accessibility (WCAG 2.2 AA):** Text contrast ≥ 4.5:1 (≥ 3:1 for large text/UI), text labels + glyphs alongside `amount_bucket` colours, programmatic form labels, `aria-live` status announcements, full keyboard navigation, and ≥ 24×24 px touch targets.

## Project Structure
```text
frontend/reporter/
├── public/
│   ├── manifest.webmanifest
│   ├── sw.js
│   └── locales/
│       ├── en.json
│       └── fr.json
└── src/
