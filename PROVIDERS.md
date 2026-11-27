# Provider catalogue and evidence

P.ZON is a directory and hand-off router. It does not operate proxy servers or embed third-party proxy pages.

## Confirmed selectable web-proxy locations

### 4everproxy
Official web proxy: https://www.4everproxy.com/proxy
Official location list: https://www.4everproxy.com/locations

The provider distinguishes its WebServer selector from its IPLocation selector. Published locations include 10 locations explicitly marked Web Proxy servers: United States (Virginia, New York, Nevada), Canada (Quebec), France, United Kingdom (London), Germany, Poland, Australia (Sydney), Singapore, and Luxembourg. The location list also includes additional IP-location choices. P.ZON labels those separately because an IP-location option is not proof of a standalone web-proxy server in that country.

### hide.me
Official free web proxy: https://hide.me/en/proxy

The page explicitly offers Germany, Netherlands, and Finland.

## Limited / changing location evidence
- ProxySite: US and EU server groups; country-level mapping is not established here.
- Proxyium: its current homepage lists Poland/France (Fast), United States (Slow), and Singapore (Slow). Germany is not listed as a selectable exit location.
- CroxyProxy: included as an automatic-location fallback; no free-tier country selector is claimed.
- KProxy: included as a fallback; country-level server mapping is not claimed.

These entries are candidates, not a guarantee of uptime, speed, privacy, or availability. Free providers can change locations, rate limits, ads, and terms without notice.

## What P.ZON can measure
The browser-side check attempts to load the provider site's favicon and records a rough time-to-response. This is only a reachability hint. It does not measure proxy throughput, validate the exit IP, test target-site compatibility, or prove privacy.

## Privacy
P.ZON stores no browsing history in localStorage, cookies, IndexedDB, or a backend. Inputs, selected filters, and test results exist only in page memory and disappear when the page is closed or refreshed. Third-party providers and destination sites have their own data practices and may log traffic. Never enter passwords or sensitive account information into a public web proxy.
