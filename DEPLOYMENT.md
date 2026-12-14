# Cloudflare Worker deployment

This repository deploys as a Cloudflare Worker with static assets. Set the
Cloudflare custom deploy command to:

```sh
bun run deploy
```

The script builds the JavaScript and CSS assets, then deploys `./worker.ts`
with the static assets from `./public`.

Configure `WEBHOOK_SECRET` as a Cloudflare Worker secret. `CORE_API_URL`
defaults to `https://zwush.ihsanharh.com` in `wrangler.jsonc`.
