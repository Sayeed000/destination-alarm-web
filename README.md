# Destination Alarm: Web-first functional preview

Open using a local HTTP server (`python3 -m http.server 8080`) and visit `http://localhost:8080`, or deploy on HTTPS. Browser geolocation is not available on insecure remote HTTP. Internet is required for Leaflet CDN, OpenStreetMap tiles and Nominatim search.

## Implemented
<<<<<<< HEAD
Upload `sw.js` with `index.html` (used for notifications). Real browser GPS `watchPosition`, interactive map, map tap and marker drag, address search, manual coordinates, 50/100/200/500/1000m radius, 3-reading/5-second conservative arrival confirmation, stale/accuracy filtering, local approach and arrival notifications when permitted, Web Audio oscillator alarm, vibration API when supported, acknowledgement, snooze, local saved destinations and trip history.

## Not implemented
Firebase auth/sync, routes and road ETA, trip sharing, custom alarm audio, offline map, server backend, native mobile background services. This is a standalone web-first implementation rather than a compiled Flutter Web build. Do not rely on it as a safety-critical alarm: browser suspension, silent mode, autoplay policy, and OS notification restrictions can block alerts. Tested only in headless Chromium with simulated GPS; no real-device tests.
=======
Real browser GPS `watchPosition`, interactive map, map tap and marker drag, address search, manual coordinates, 50/100/200/500/1000m radius, 3-reading/5-second conservative arrival confirmation, stale/accuracy filtering, local approach and arrival notifications when permitted, Web Audio oscillator alarm, vibration API when supported, acknowledgement, snooze, local saved destinations and trip history.

## Not implemented
Firebase auth/sync, routes and road ETA, trip sharing, custom alarm audio, offline map, server backend, native mobile background services. This is a standalone web-first implementation rather than a compiled Flutter Web build. Do not rely on it as a safety-critical alarm: browser suspension, silent mode, autoplay policy, and OS notification restrictions can block alerts. No device/browser tests were performed.
>>>>>>> second-repo/main

## Privacy
Location fixes stay in memory for proximity calculations; destination and summary trip metadata use browser localStorage. Map and search providers receive map tile/search requests. No continuous GPS history is stored. Clear browser site data to remove saved destinations and history.
# destination-alarm-web
