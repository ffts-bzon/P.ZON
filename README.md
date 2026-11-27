# P.ZON

A minimal static launcher for third-party web proxies.

## Current behavior
- One destination field.
- Auto mode lets 4everproxy choose its closest web-proxy server.
- Manual location preference is a guide for the provider's WebServer selector.
- Opens the official 4everproxy page and copies the destination when Safari permits clipboard access.
- No account, analytics, cookies, localStorage, or browsing-history database.

## Important limitation
This static GitHub Pages site cannot set 4everproxy's internal server selector or create its temporary proxy session. The user must paste the copied URL into 4everproxy and press GO. P.ZON does not claim to have completed a proxy connection.

Location choices reflect 4everproxy's published Web Proxy server locations, not every IPLocation-only option. Third-party proxy operators may process or log traffic. Do not use public proxies for sensitive accounts.

## Deploy
GitHub Pages publishes the repository root from `main`. No build step or backend is required.
