# Cloudflare Worker deployment

This repository deploys as a Cloudflare Worker with static assets. For
Cloudflare Workers Builds, set:

```sh
# Build command
bun run build

# Deploy command
bunx wrangler deploy
```

Alternatively, use `bun run deploy` as the deploy command and leave the
separate build command empty; the script builds assets before deploying.

`wrangler.jsonc` configures `worker.ts` and serves static assets from `./public`.
Configure `WEBHOOK_SECRET` as a Cloudflare Worker secret.
