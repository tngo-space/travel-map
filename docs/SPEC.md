# Travel map story: spec

Personal, frontend-only web app (single user, no backend, no login, no API keys). The user enters trips
(from, to, start date, end date, transport mode); the app animates them on a Protomaps map and exports
a 30 second vertical video (1080x1920, 30 fps) for social media stories. UI language: Vietnamese with
correct diacritics. Layout: form on the left, sticky phone preview on
the right, "Tạo video" button.

Stack: Vite, React, TypeScript, zustand, maplibre-gl, pmtiles, @protomaps/basemaps, mediabunny, vitest.
Versions are recent majors: read the installed types/docs in node_modules rather than relying on memory.
Dependencies are already installed. Do not add any without asking the coordinator.

## Shared contract
`src/types.ts` plus the exported signatures in the `index.ts` stub of each module. Implement the stubs
with the same signatures. All workers share this one folder at the same time: edit only paths you own,
never revert others' files, no git commands. Type errors in other modules are not yours; report them.
Use your own dev server port (engine 5181, ui 5182, export 5183) and stop only servers you started.

## Ownership
- engine: `src/engine/**`, `scripts/**`, `public/map/**`, `docs/MAP.md`
- ui: `src/ui/**`, `src/data/**`, `src/main.tsx`, `index.html`, `README.md`
- export: `src/export/**`, `src/routing/**`, `src/vehicles/**`

## Behaviour
- Story: intro (title + overview) -> each leg in order, vehicle moving along its line, the line drawing
  behind it, visited places staying marked -> outro (all routes in frame, totals: places, km, days).
  Total is always exactly `settings.duration`, whether there is 1 leg or 30.
- Plane: curved arc, plane icon. Car/motorbike: road route, matching icon. Train/boat: own icons.
- Frame is a pure function of (project, time): same input, same picture. No wall clock, no randomness.
- Keep text inside the story safe zone: nothing important in the top 250 px or bottom 340 px.
- Burn small "© OpenStreetMap · Protomaps" attribution into the frame.
- Privacy: trips live in the browser. Only place queries (geocoding) and coordinates (road routing) leave it.
