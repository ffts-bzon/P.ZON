# P.ZON

P.ZON is a privacy-conscious smart directory for public web proxy websites. It helps users filter providers by region and country, check basic provider-site reachability, and hand off browsing to the provider's own website.

## Current build
- Country and region filters.
- Provider catalogue with explicit confidence labels.
- Separates 4everproxy Web Proxy locations from additional IP-location options.
- Includes hide.me's three published free web-proxy locations.
- Includes limited-data fallback providers without inventing country coverage.
- Lightweight provider homepage reachability check.
- Auto-selects the fastest provider homepage among those that respond.
- Opens the provider in a new tab and copies the destination URL when clipboard permission is available.
- No account, backend, analytics, cookies, localStorage, or persistent browsing-history database.
- Clear-session control resets all in-memory state.

## Important limitations
P.ZON does not proxy traffic itself. Third-party provider pages may block embedding or direct URL prefill, so the app opens the provider and asks the user to paste the copied destination URL and confirm the country in the provider's own selector. P.ZON cannot guarantee that the provider actually assigns the selected exit country.

The speed check only measures an image request to the provider homepage. It is not a proxy throughput test, exit-IP verification, target-site compatibility test, or media playback test.

Public web proxies are not equivalent to a full-device VPN. They may log activity, inject ads, expose metadata, or fail on logins, streaming, WebRTC, and complex sites. Do not use them for sensitive accounts.

## Deploy
This is a static site. Publish the repository root with GitHub Pages (Settings, Pages, Deploy from a branch, smart-proxy-engine, root). No build step or server is required.

## Development
Work on smart-proxy-engine. Keep main as the clean baseline.
