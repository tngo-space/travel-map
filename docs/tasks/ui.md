Read docs/SPEC.md and src/types.ts first. You own: src/ui/**, src/data/**, src/main.tsx, index.html, README.md.

Build the web interface.

1. Trip entry: list of legs, each with from, to, start date, end date and mode (plane, car, motorbike, train, boat; icons from vehicleSvg in src/vehicles). Add, edit, delete, reorder. A new leg defaults its origin to the previous destination and its start date to the previous end date. Validate: places must be chosen from results, end not before start; explain errors inline in Vietnamese. Warn, don't block, when dates are out of order; offer sort by date.
2. Place search: autocomplete with a small bundled list of Vietnamese provinces/cities and popular world cities (instant, diacritics-insensitive: "da lat" finds Đà Lạt) plus Photon (https://photon.komoot.io/api/, no key) for the rest. Debounce about 300 ms, cancel stale requests, handle offline. Full keyboard and screen-reader support (combobox pattern).
3. Bulk paste: one trip per line, format `Hà Nội > Đà Nẵng | 01/03/2026 - 05/03/2026 | máy bay`. Show a review with per-line errors before adding; never add silently wrong places.
4. Settings: title, subtitle, light/dark map theme, route colour, show dates, show km, duration (default 30 s; also 15 and 60).
5. Persistence: zustand saved to localStorage, versioned, tolerant of corrupt data. JSON backup export/import with validation. A "Dùng dữ liệu mẫu" button loads a sample Vietnam + abroad trip.
6. Preview: 9:16 phone frame, sticky on desktop, using createStoryRenderer from src/engine (append renderer.canvas, scaled with CSS). Play/pause, scrubber, time. Call setProject debounced on changes; handle loading, empty and error states; dispose correctly, including React StrictMode double mount. On mobile the preview is reached by a bottom button.
7. Export: "Tạo video" uses exportSupport/exportVideo from src/export: pause the preview, progress %, cancel, error with retry, then a player with "Lưu video" (download, filename from the title) and Web Share when files can be shared. Block edits to the project during export. Revoke object URLs.

Design: confident and travel-like, not a generic dashboard; one consistent visual identity, large type, good at 390 px and 1440 px width, visible focus, WCAG AA contrast, respects prefers-reduced-motion. Use system fonts or a local font with full Vietnamese support; no external CDN.

The other modules are being implemented right now by other workers; the stubs throw until they land, so your error state will show. Code against the signatures. Use a fake renderer in tests if you need one.

README.md: in Vietnamese; setup (`npm install`, `npm run map:fetch`, `npm run dev`), use, browser requirements, what data leaves the machine.

Done means: unit tests for parsing, search and storage pass; typecheck of your files passes; and you have used the page in a real browser (Orca's embedded browser through the `orca` CLI, or a headless local Chrome) at 390 px and 1440 px: added a leg, bulk-pasted, reloaded to check persistence. Put screenshots in docs/shots/. Report what you built, evidence and known limitations.
