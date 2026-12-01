# AGENTS.md — project continuation notes

## Product scope

Continue the presentation prototype in this directory. Preserve the two experiences and their distinct visual systems. Keep the guest flow English-first, mobile-first, and simple. This is not a production booking or operations system.

## Source of truth

- Activity source: `src/data/activities.json`.
- Original flyer supplied for this prototype: `E:\Download\Flyer (1).pdf` (one A3 page, title metadata `Resort Activities - November 2026`).
- Do not add activities or claim schedule dates beyond the flyer. Confirm a newly supplied flyer against both extracted text and a page render before changing JSON.
- Follow the latest guest-confirmed policies: the November 2026 flyer is the current published schedule; activities with no listed price are complimentary; use activity-specific age-group selections where the flyer row is broader, and classify all Kids Club location activities as Kids. Do not claim live availability or booking confirmation.
- Red dots mean advance reservation required; gold stars mean M Passport stamp eligibility. Preserve merged time ranges, Aqua Bike’s two classes, Foam Party’s 30-minute duration, and simultaneous activities.

## Implementation map

- `src/main.tsx`: application routes, guest flows, management QR/signage demo.
- `src/paths.ts`: base-aware app navigation and asset URL helpers for project subpaths.
- `.github/workflows/deploy.yml`: GitHub Pages build and deployment on pushes to `main`; Pages needs GitHub Actions as its source.
- `src/style.css`: design system and responsive layouts.
- `src/data/activities.json`: activity records; edit the JSON as the source of truth.
- `src/data/activities.ts`: type wrapper around activity JSON.
- `src/data/artifacts.ts`: twelve collectibles, fictional descriptions, locations, rarity, and image paths.
- `public/artifacts/`: generated, web-optimized found and hidden-state collectible artwork; keep one square image for each state of every artifact.
- `src/discovery.ts`: QR URL validation/building and duplicate-safe collection persistence.
- `src/discovery.test.ts`: QR and discovery persistence tests.
- `src/recommend.ts`: deterministic rule-based engine. Keep it explainable and preserve date-range mapping, selected-day filtering, price transparency, audience, pace, overlap, and split-family handling.
- `src/recommend.test.ts`: unit tests for the recommendation rules.

## Guardrails

- No AI APIs, paid integrations, database, login, user registration, booking engine, Marriott internal systems, paid/random reward mechanism, or camera-based AR.
- Use browser Local Storage for demo preferences and collectibles.
- Keep simulated discovery tools inside `/demo`, outside the guest collection screen.
- The guest confirmed the supplied flyer is the current published schedule; never state that live availability, a reservation, or a redemption has been confirmed.
- QR links use `/?discover=<artifact-id>`; validate the configured HTTP(S) public base URL, preserve deployment subpaths, and block printing for loopback/local URLs.
- Keep all twelve QR images and the management simulation controls inside `/demo`; duplicate scans must not change progress.
- Rewards are illustrative and subject to hotel approval.

## Commands

```bash
npm install
npm run dev
npm run test
npm run build
npm run preview
```

Before delivery, run tests/build and manually inspect landing, planner, collection, all QR discovery routes, repeat-scan behavior, and mobile/desktop layouts.

