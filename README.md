# Recreation Innovation 2027 — Merlin Beach

A presentation prototype for Phuket Marriott Resort & Spa, Merlin Beach. It contains two independent mobile-first guest experiences:

- **Your Perfect Day**: a deterministic, weighted activity planner based on the supplied one-page weekly activity flyer.
- **Merlin Hidden World**: a twelve-artifact QR discovery collection with original cinematic artifact artwork, printable signage concepts, and local progress.

This is a demonstration, not a live resort service. It has no AI API, database, login, booking flow, prize redemption, AR camera, internal Marriott integration, or live availability. Activity sessions reflect the flyer titled **Resort Activities — November 2026**, which Recreation confirmed as the current published schedule. This prototype does not show live operating availability.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Preferences and discovered artifacts are saved in browser Local Storage.

## Verify and build

```bash
npm run test
npm run build
npm run preview
```

The production output is `dist/`. Deploy that folder to any static host. QR links use query routes (`/?discover=artifact-id`), so the host should serve the app at its configured base path. In **Management demo → Public site base URL**, enter the full public `https://` URL before printing QR signs. The URL is saved locally and the 12 QR images regenerate as it changes. Localhost URLs are preview-only and printing is disabled until a non-local URL is set. Deployment subpaths are preserved.

## Demonstration flow

1. Open the landing page and choose either concept.
2. In **Your Perfect Day**, select a check-in/check-out dates, travel group, ages, interests, pace, and family mode. Results are grouped by date and include both check-in and check-out dates; compare session times with your arrival and departure plans. The returned sessions are weekday matches from the flyer. Use the disclosure and activity details to explain that operating status and reservations are not live.
3. In **Merlin Hidden World**, open the collection. Scan a printed QR code with a phone camera, or use the separate **Management demo** controls to simulate a discovery. Discovery routes save the artifact immediately and ignore repeat scans.
4. The management page contains all twelve generated QR codes and individual signage concepts, with a print action that unlocks after a public base URL is set. Collectible images live in `public/artifacts/` and are mapped in `src/data/artifacts.ts`. Milestone rewards are illustrative and subject to hotel approval.

## Activity data and interpretation

The source JSON is `src/data/activities.json`. `src/data/activities.ts` supplies its TypeScript types; `src/recommend.ts` filters and ranks those records.

- Days, names, times, locations, audience labels, published prices, capacities, red-dot reservation flags, gold-star M Passport flags, membership restrictions, and flyer notes were transcribed from the PDF text and its rendered A3 layout.
- Aqua Bike has distinct 11:00–11:30 and 11:30–12:00 sessions (max 4 each). Foam Party is represented as 16:00–16:30. Merged sessions such as Front Yard Fun Games, PlayStation 5 Competition, and Movie Night retain their full durations.
- The guest confirmed that activities without a listed price are complimentary. These are labelled **Complimentary**; flyer prices remain visible where printed. The planner does not filter by price.
- Reef Center audience labels and the flyer rows with broad family labels are mapped using the guest's activity-specific selections. The chosen age group is shown in each activity card. Activities at Kids Club are classified as Kids per Recreation guidance.
- Kids activities retain the 10-minute early-arrival note. The global schedule note includes the sports attire/shoes instruction and Kids Club extension 8134.
- Dates select the weekday only. Recommendations are suggestions only. Operating availability, reservation completion, and remaining spaces are not queried or confirmed.

## QR collection storage

- `merlin-found`: array of artifact IDs discovered on this browser/device.
- `merlin-preferences-v2`: last planner preferences.
- `merlin-base-url`: management demo’s QR base URL.

Clearing site data resets the local demo collection and preferences.

## GitHub Pages deployment

This repository includes `.github/workflows/deploy.yml`. After the repository is created as **public** on GitHub Free and Pages is set to use **GitHub Actions**, every push to `main` builds and publishes the site. The workflow sets the Vite base path to the repository name, so app navigation, images, and discovery QR routes work from the project URL. No server, secrets, or paid service is required.

GitHub Pages on the Free plan requires a public repository and publishes a public website. Anyone with the URL can view the demo and the repository source. The prototype stores preferences and discoveries only in each visitor’s browser Local Storage.

The Management demo defaults its QR base URL to the deployed Pages URL. QR codes embed that URL when rendered; regenerate and replace signs if the public URL changes.

For other static hosts, run `npm run build` and deploy `dist/`. Set `VITE_BASE_PATH` at build time if the app is served below the domain root.



