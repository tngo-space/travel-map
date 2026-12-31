# Story map

Run `npm run map:fetch` from the project root before starting Vite or building the app. The script checks UTC dates from today through seven days ago and selects the first working [Protomaps daily build](https://docs.protomaps.com/basemaps/downloads). It uses HTTP byte ranges to extract just the requested areas. A complete planet file is never stored.

The script uses `pmtiles` on PATH when available. Otherwise it downloads the official [go-pmtiles v1.31.2 release](https://github.com/protomaps/go-pmtiles/releases/tag/v1.31.2) for macOS or Linux on arm64 or x86_64, checks its SHA-256 digest and caches the binary under the ignored `node_modules/.cache/travel-map/` directory. Running `npm ci` clears that cache. Nothing is installed globally.

## Assets

The 2026-12-31 build produced the following files under `public/map/`. The six PMTiles archives are ignored by Git. The entire directory contains 388,725,315 bytes (371 MiB). The deployment host needs to serve them as static files with range requests enabled (HTTP 206). Vite supports this in development.

| File or group | Contents | Bytes |
| --- | --- | ---: |
| `world.pmtiles` | All world tiles at z0–6 | 45,246,652 |
| `vietnam.pmtiles` | z7–11, 102–117.5° E and 6.5–23.5° N, including both offshore groups | 67,436,944 |
| `japan.pmtiles` | z7–11, 129–147° E and 30–46.5° N, including Honshu and Hokkaido | 113,827,451 |
| `korea.pmtiles` | z7–11, 123–131° E and 32–40° N, including Jeju | 47,418,119 |
| `shanghai.pmtiles` | z7–11, 115–126° E and 26–36° N, including Hangzhou | 70,533,609 |
| `east-asia.pmtiles` | z7–8, 95–156° E and 0–49° N, for wide transitions between regions | 43,510,206 |
| `fonts/` | Noto Sans Medium glyphs and OFL | 582,383 |
| `sprites/` | Light and dark v4 sprite atlases at 1× | 39,326 |
| `BeVietnamPro-Bold.ttf` and its OFL | Vietnamese overlay font | 130,625 |

To extend coverage, add a row to [regions.json](../src/engine/regions.json) with a unique archive name, a bounding box in west, south, east, north order, and a maximum zoom up to 11. Run `npm run map:fetch` again. The downloader and renderer read the same list. Each extract steps down one zoom level at a time if its estimate or output exceeds 300 MB. The script stages all six archives, fonts and sprites under the project cache. It publishes them only after all downloads succeed and the projected directory size is below 1,000,000,000 bytes. A failed download leaves the old archives in place.

[Protomaps basemaps assets](https://github.com/protomaps/basemaps-assets) provide the sprites and glyphs. The ranges cover Latin, extended Latin, combining marks, Vietnamese and common punctuation. The overlay loads [Be Vietnam Pro](https://github.com/google/fonts/tree/main/ofl/bevietnampro) from the local origin. The map credits OpenStreetMap contributors and Protomaps within every frame.

## Map behavior

Each renderer registers its own MapLibre protocol. At z0–6 it reads the local world archive. At z7–11 it tries overlapping local regions in list order, including partial edge tiles. Only a local miss needs a remote PMTiles range request. Without internet access the app skips the remote probe and MapLibre crops the nearest available ancestor. Offline here assumes the app and its static files are still served locally.

Remote requests share discovery of a recent daily build for up to an hour. Five tile reads may run at once. Failed reads retry after 140 ms and 380 ms. A single failed tile leaves the working archive available to the other requests. The cache stores only successful remote directory reads. Each network range has a 3.6-second timeout. Preview tiles have a five-second remote budget. An exact frame shares a nine-second remote budget across the queue, retries and ancestor requests. Aborting an export also cancels pending waits.

MapLibre treats a cropped parent as a loaded tile. The protocol records transient misses separately from known empty areas. A new export refreshes degraded preview tiles as they enter view. A paused preview can recover on reconnect or after ten seconds. If a remote tile remains unavailable after the frame budget, the encoded frame uses the best available parent.

Use **`http://localhost:5173`** for remote detail. The daily build server permits browser reads from this exact origin. Changing the hostname or port can block CORS even when the same URL returns bytes to a CLI. Vite pins both development and preview to this origin. Earlier testing on port 5181 confirmed that Paris–Versailles fell back to z6. Static files must still be reachable from the app origin. Uncached road directions require the separate routing service.

Each story excludes basemap text near its stops once, before playback. The overlay reserves space for pins, names, vehicles and cards. Overview labels for Quần đảo Hoàng Sa and Quần đảo Trường Sa use approximate group centers based on the published geographic extents from [Đà Nẵng](https://danang.gov.vn/web/dng/dia-danh/-/quang-nam-da-nang-qua-cac-dia-danh-phan-8-i) and [Khánh Hòa](https://dulichso.khanhhoa.gov.vn/article/bia-chu-quyen-quan-dao-truong-sa-tai-dao-song-tu-tay-va-dao-nam-yet-980). A leader line indicates a displaced label. At crowded stops a name may be omitted when no safe space remains. Intro and outro pins compete by visit count, with ties going to the starting point. A shared arrival and departure counts as one visit.

## Playback and checks

The pure timeline fits unwrapped Web Mercator paths, allocates leg time by distance and samples each path by cumulative length. Totals count distinct stop coordinates and the union of inclusive calendar days. A completed frame is a 1080×1920 canvas. The synchronous preview refreshes again on map idle if a seek needed new tiles. Exact rendering drives MapLibre redraws until idle, including glyph placement. Protocol URLs avoid MapLibre's animation-frame scheduling when initializing inline styles and sources. Call `dispose()` to release WebGL.

Run `npm test -- src/engine` and `npm run typecheck`. Start `npm run dev` and open [the development harness](http://localhost:5173/src/engine/harness.html?noRAF). The `noRAF` flag disables frame callbacks before the engine loads. Use [the sample trip](http://localhost:5173/src/engine/harness.html?sample&noRAF&t=10.2) to inspect transitions and [Paris–Versailles](http://localhost:5173/src/engine/harness.html?abroad&noRAF&t=14) to check remote tiles. Use `theme=dark` and `t=22.7` for a dark car frame, or add `national`, `long` or `abroad` for wider Vietnam, Hà Nội–Paris or Paris–Versailles. The console exposes `await frameAt(seconds)` and `renderer.canvas`.

## Regional export check

The contact sheet (kept local, not in the repository) shows crops from the exported MP4 at the intro, all 20 legs and the outro. The small z values give camera zoom, so a wide flight and a street-level close-up have different levels of detail. Both overview frames retain Hà Nội.

Two isolated Chrome profiles imported the itinerary through the UI on port 5173 and generated the video in 11.52 s and 9.93 s, measured from clicking **Tạo video** until the video appeared. The second run produced 900 H.264 frames at 1080×1920 and 30 fps, exactly 30 seconds. The app received 452 local HTTP 206 archive responses and needed no remote map data. The Tokyo and Shanghai close-ups reached camera zoom 11.3. The two Seoul flights fit both endpoints at about z4.3. A separate Seoul close-up with remote access disabled used 13 local Korea range responses.

A regression test reproduced the old behavior by failing one tile and requesting a healthy neighbor immediately afterwards. The neighbor now loads from the same working archive. A separate browser check loaded a coarse Paris view offline, then restored the connection and verified that the same view regained detail without a camera move.

## Transition checks

The first 0.36 seconds of each new phase dissolve the outgoing overlay into the incoming one. The dissolve shortens to 32% of the phase for tightly packed stories. Both scenes use the current camera. In the sample trip, larger zoom changes get more time, capped at half the phase including the initial hold. The vehicle waits through 93% of the eased camera move. On packed trips with fewer than three seconds per leg on average, the camera accelerates, cruises and decelerates while the vehicle can begin moving sooner. The duration and phase boundaries stay fixed.

[The contact sheet](shots/transitions.png) shows 15 consecutive 30 fps frames around each boundary. Orange marks the first frame of the new phase. The last two rows sample the larger zoom changes every fifth frame.

To compare motion, I rendered all 900 frames of the light sample in headless Chrome with frame callbacks disabled. I reduced each frame to 270×480 and averaged absolute differences across RGB channels on a 0–255 scale. The table compares each first frame against its predecessor.

| First frame (zero-based) | Transition | Before | After |
| ---: | --- | ---: | ---: |
| 75 | Intro to flight | 9.460 | 0.000 |
| 302 | Flight to motorbike | 6.613 | 0.054 |
| 425 | Motorbike to car | 2.867 | 0.000 |
| 549 | Car to flight | 3.359 | 0.000 |
| 795 | Flight to outro | 6.458 | 0.000 |

The largest difference after the change was 7.981 at frame 577 (19.23 s), during the zoom out. Maximum zoom speed fell from 9.26 to 3.86 zoom levels per second. These figures include the basemap and use the real sample routes. New map builds and routing results can change individual measurements.

## Earlier stills and timing

The light and dark PNGs in `docs/shots/engine-{light,dark}-{intro,flight,car,outro,national}.png` are full-resolution canvas captures. The four story times are 1, 10, 22.7 and 29.9 seconds. The real Đà Nẵng–Hội An resolver returned 595 coordinates over 30.365 km. With frame callbacks disabled, all four captures were byte-identical after seeking away and back. The 900-frame light run in headless Chrome averaged 2.35 ms (median 1.0 ms, p95 3.7 ms, maximum 359.1 ms) per `renderAt` call, excluding project setup, encoding and image readback. Timings depend on the GPU and tile cache.
