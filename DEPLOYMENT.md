# Cloudflare Pages deployment

This repository deploys as a Cloudflare Pages project. Set the Cloudflare
custom deploy command to:

```sh
bun run deploy
```

The script uses the repository-pinned Wrangler binary to build the JavaScript
and CSS assets, then deploy `./public` with `wrangler pages deploy`. Do not use
`wrangler deploy`, which targets Workers and requires a Worker entry point or
assets configuration.
