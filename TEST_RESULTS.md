# QA results — 1 December 2026

- **Flyer inspection:** rendered the supplied one-page A3 PDF and extracted its text with pdfplumber; checked the seven weekdays, merged rows, Aqua Bike’s two classes, Foam Party’s shorter session, red reservation dots, gold M Passport stars, capacities, prices, locations, and footnotes.
- **Activity data:** 64 normalized records cover Monday through Sunday. Reef Center audience labels and absent prices remain unconfirmed. Source flyer effective dates are not stated; flyer metadata identifies November 2026.
- **Recommendation tests:** `npm run test` — 8 passed. Coverage includes inclusive check-in/check-out date ranges, all weekdays, selected-day filtering, separate Aqua Bike classes, same-day past-session exclusion, price transparency without budget filtering, same-participant conflict prevention, and simultaneous kid/adult sessions in split-family mode.
- **Discovery UI:** manually opened all 12 `?discover=` routes, verified the artifact reveal, repeated a scan to confirm no duplicate award, and confirmed collection progress persisted at 12/12 across the guest UI.
- **Management demo:** verified all 12 scannable QR images and simulation controls are present on the separate management page. QR URLs are configurable through the public base URL field.
- **Build:** `npm run build` — successful Vite production build.
- **Responsive inspection:** visually reviewed the landing page, planner, and itinerary at a narrow viewport and the planner/results at a desktop-sized viewport; corrected narrow heading overflow.

## Prototype limitations

Activity schedule validity, live opening status, spaces, and reservations are not connected to hotel systems. Complimentary status is not stated by the flyer, so the complimentary-only filter returns no confirmed results. Camera AR, staff administration, and reward redemption are future/approval-dependent work.
- **Persistence:** the 12/12 collection remained after a full page reload; the selected Solo travel group also remained after reloading the planner.


- **Date-range UI:** manually selected a two-day check-in/check-out range and verified separate Tuesday and Wednesday itineraries, including both endpoint dates.
