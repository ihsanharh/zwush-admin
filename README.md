# zwush-admin

**Zwush Vault** — private operations, finance, and inventory PWA and Cloudflare Worker BFF proxy for **Zwush Store** (`zwush-core`).

## Key Features

- **PIN-Locked Admin Session**: 4–8 digit PIN unlock via `/api/admin/auth/*` with an `HttpOnly` sliding session cookie and automatic lock redirect on `401`.
- **Home Vault**: Live Bank / Cash balance, Business Net Worth, Asset Value, m-Banking (`BANK`) & GoPay Merchant (`QRIS`) channel breakdown, Global Combined Inventory, per-account GiftAccount wallets, Asset Valuation at latest restock rates, Monthly Performance Matrix, dynamic Hive Price Calculator, and Prive 70% / 30% Calculator.
- **Orders Queue**: Master-detail queue merging live orders (`/api/orders?limit=50`) with paginated historical HIVE sales (`/api/admin/finance/transactions?category=HIVE&limit=200`), supporting gamertag updates, gift retries, manual completion, refunds, cancellations, silent notifications, 3-method COGS/margin calculation, and Prive tracking (`Mark Paid (Prive)` / `Mark as Prive`).
- **Finance & Analytics**: `Day | Week | Month | Year | All` performance switcher with interactive SVG revenue vs. net profit chart, All-Methods vs. Brazil-Method-Only toggle, 3-method procurement breakdown (Brazil Method, Windows Bundle, Turkey Method + 178-row Excel archive summary), ROI/efficiency ratios, HIVE/COIN category cards, OP/giveaway/write-off tracking, and searchable sales transaction log.
- **Inventory & Cash Ledger**: Global combined inventory summary, latest restock rates, live Brazil ledger alongside read-only Windows Bundle and 178-row Turkey Excel historic tabs, Bank & GoPay Merchant balance sync / settlement transfers, Dec 12 Brazil batch logging, and a 9-mode Quick Log modal (`COIN_SALE`, `FX_DEPOSIT`, `MINECOIN_BUY`, `TOKEN_CONVERT`, `GIVEAWAY`, `OP_COST`, `PRIVE`, `BANK_ADJUST`, `TOKEN_WRITE_OFF`) with 1-tap presets and optional backdating.
- **Store & Settings**: Microsoft GiftAccount management (`gibot` Device Code login, refresh, enable/disable, retire, ban/write-off), maintenance mode & message, global store discount (`0–90%`), catalog & marketplace image sync, promo vouchers, carousel banners, featured promo bundle, Storefront Link Generator (`zwush.store` deep-links with spotlight glow & voucher autofill), dark/light theme toggle, admin PIN rotation, and native VAPID Web Push alerts (`public/sw.js`).

## Project Structure

```text
├── worker.ts                    # Cloudflare Worker entrypoint (routes /api/* + serves public/)
├── functions/api/[[path]].ts    # Edge API proxy handler calling proxyAdminApiRequest
├── lib/proxy.ts                 # Strict BFF route allowlist, secret injection, timeouts & security headers
├── server.ts                    # Local Bun dev/preview server & BFF proxy (default port 4322)
├── src/
│   ├── input.css                # Tailwind CSS entrypoint
│   └── app/                     # Modular frontend source (vanilla JS + custom accessible controls)
│       ├── main.js              # Bootstrapping, PIN lock screen, routing, polling & service worker
│       ├── api.js               # Same-origin JSON fetch wrapper with 401 session lock handler
│       ├── components.js        # Custom select popover, role="switch" toggles, pills, modals & toasts
│       ├── theme.js             # Dark / light theme persistence and PWA theme-color sync
│       ├── eraCost.js           # 3-era cost basis, latest-restock rates & summary reconciliation
│       ├── historicInventory.js # Read-only 178-row Turkey Method Excel inventory archive
│       └── views/               # home.js, orders.js, finance.js, ledger.js, store.js
├── public/                      # Static assets & built bundles served by Cloudflare Workers / Bun
│   ├── index.html               # App shell with cache-busted CSS/JS asset tags
│   ├── app.js                   # Minified bundle built from src/app/main.js
│   ├── styles.css               # Design tokens, custom controls & responsive vault layout
│   ├── tailwind.min.css         # Minified Tailwind CSS bundle built from src/input.css
│   ├── sw.js                    # Web Push & notification click Service Worker
│   ├── manifest.webmanifest     # PWA manifest
│   ├── _headers                 # Cloudflare security & cache-control rules
│   └── assets/                  # PWA icons & SVG mark
├── tests/                       # Bun test suite (proxy, UI constraints, era cost, finance & ledger views)
├── tailwind.config.js           # Tailwind content & font configuration
├── wrangler.jsonc               # Cloudflare Workers + Static Assets configuration
└── DEPLOYMENT.md                # Cloudflare Workers Builds deployment notes
```

## Development, Build & Testing

Requires [Bun](https://bun.sh/).

```bash
# Install dependencies (including wrangler & tailwindcss)
bun install

# Start local dev server at http://localhost:4322
bun run dev

# Point to a local zwush-core instance with your shared webhook secret
CORE_API_URL=http://localhost:3000 WEBHOOK_SECRET=your-secret bun run dev

# Rebuild minified JS and Tailwind CSS bundles into public/
bun run build

# Run the unit test suite
bun test
```

Individual build scripts:
- `bun run build:js` — bundles & minifies `src/app/main.js` → `public/app.js`
- `bun run build:css` — compiles & minifies `src/input.css` → `public/tailwind.min.css`

> **Note:** After editing files under `src/` or `public/styles.css`, run `bun run build` and bump the `?v=` query parameter in `public/index.html` before deploying.

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `CORE_API_URL` | `https://zwush.ihsanharh.com` | Upstream `zwush-core` API origin proxied by `/api/*`. |
| `WEBHOOK_SECRET` | *(required)* | Shared secret injected server-side as `X-Webhook-Secret` (never exposed to the browser). |
| `PORT` | `4322` | Local Bun server port (`server.ts` only). |
| `TRUST_PROXY` | `false` | Local `server.ts` only — set to `true` only behind a trusted reverse proxy to honor `CF-Connecting-IP` / `X-Forwarded-For`. |

## BFF Proxy, Auth & Security

Both the Cloudflare Worker (`functions/api/[[path]].ts`) and local Bun server (`server.ts`) share `lib/proxy.ts`:

- **Strict route allowlist**: Only permits `/api/admin/*`, `/api/orders`, `/api/accounts`, `/api/vouchers`, `/api/banners`, `/api/featured`, `/api/catalog`, `/api/catalog/sync*`, and `GET` on `/api/bot/balance`, `/api/stats/public`, and `/api/pricing/*`. Path-traversal and encoded-delimiter sequences (`..`, `//`, `\`, `%2f`, `%5c`, control characters) are rejected with `403`.
- **Server-side credential injection & cookie forwarding**: Unconditionally sets `X-Admin-Proxy: 1` and `X-Webhook-Secret`, forwards `Cookie` / `Set-Cookie` headers for the `zwush_admin_session` cookie, and strips `X-Webhook-Secret` from upstream or error responses.
- **Request limits & timeouts**: Enforces a `8 MiB` (`MAX_PROXY_BODY_BYTES`) request body limit (`413`) and uses a `20s` upstream timeout (`90s` for `/api/accounts/login`, `/api/accounts/refresh-all`, `/api/accounts/:id/refresh`, and `/api/catalog/sync-marketplace`).
- **Security & cache headers**: Enforces `Content-Security-Policy` (`PAGE_CSP` / `API_CSP`), `Permissions-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Strict-Transport-Security` (via `public/_headers`), and `Cache-Control: no-store` on all `/api/*` responses.

## Deploy to Cloudflare Workers

Configured via `wrangler.jsonc` (`main: ./worker.ts`, static assets directory `./public`, `run_worker_first: ["/api/*"]`):

1. Install dependencies and build the latest static bundles:
   ```bash
   bun install
   bun run build
   ```
2. Configure the `WEBHOOK_SECRET` secret in Cloudflare Workers (matches `zwush-core`):
   ```bash
   bunx wrangler secret put WEBHOOK_SECRET
   ```
3. Ensure `CORE_API_URL` is configured in `wrangler.jsonc` or Cloudflare Worker environment variables (`https://zwush.ihsanharh.com`).
4. Deploy with `bun run deploy` (runs `bun run build && bunx wrangler deploy`). See [DEPLOYMENT.md](./DEPLOYMENT.md) for Cloudflare Workers Builds settings.
