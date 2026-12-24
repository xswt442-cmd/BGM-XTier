# BGM-XTier

<p align="center"><img src="static/web-app-manifest-512x512.png" alt="BGM-XTier" width="72" height="72"></p>

<p align="center">
  <a href="https://bgm-xtier.xswt.fyi/"><img src="static/og-cover.png" alt="BGM-XTier" width="100%"></a>
</p>

<p align="center">
  <a href="https://bgm-xtier.xswt.fyi/"><img src="https://img.shields.io/badge/Cloudflare-Live-F38020?logo=cloudflare&logoColor=white" alt="Cloudflare"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/xswt442-cmd/BGM-XTier" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/SvelteKit-5-FF3E00?logo=svelte&logoColor=white" alt="SvelteKit 5">
</p>

<p align="center">An anime tier-list builder for Bangumi. All rankings stay in your browser — no account, no database.</p>

<p align="center"><a href="README.md">简体中文</a> · <a href="https://bgm-xtier.xswt.fyi/">Live Demo</a></p>

## Features

- **Flexible search** — keyword plus filters for region, category, source, type, tags, air date, rating, and rating count, with batch-add to the ranking pool.
- **Quick entries** — this season's lineup and today's updates in one click.
- **Index & user loading** — rank the entries of any Bangumi index by ID, or a user's collection by username.
- **Drag-and-drop ranking** — rename, recolor, or delete tiers; adjust the tier label size; everything persists to `localStorage`.
- **Session management** — save a draft, exit and resume later, or export the finished tier as a 2× PNG (with an option to skip empty tiers) or SVG.
- **Share & backup** — copy a shareable link (the ranking is encoded into the URL, works on any device without an account) or export/import a JSON backup file.
- **Three-axis visual system** — color scheme (sun / night / sky) × VFX (neon / CRT) × UI feedback (arcade / pulse), freely combinable.
- **Bilingual UI** — Simplified Chinese / English, switched instantly.
- **Offline-capable** — a service worker precaches the app shell (self-hosted fonts included), so routes you have already visited reopen without a network.
- **Privacy-friendly** — all data stays in your browser; an optional Bangumi access token raises the API rate limit.

The only server-side code is a handful of stateless routes (cover-image proxy, error reporting, p1 API relay) that work around upstream CORS limits.

## Getting Started

**Prerequisites:** Node.js ≥ 22.19 and pnpm.

```bash
pnpm install      # install dependencies
pnpm dev          # dev server at http://localhost:5173
pnpm format:check # check formatting
pnpm lint         # run ESLint
pnpm check        # svelte-check type checking
pnpm test:unit    # unit tests
pnpm build        # production build
```

See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for verification and deployment details, and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for module boundaries.

## Usage

1. Click `CLICK TO START` on the landing page.
2. Search titles, or enter an index ID / username.
3. Drag titles into tier rows — your ranking is saved automatically.
4. On the tier page, click **SHARE** to copy a link of your ranking, or use **EXPORT JSON / IMPORT** to back it up or restore it later.

> **Access token:** enter a Bangumi access token in Settings (<https://next.bgm.tv/demo/access-token>) to raise the API rate limit. Anonymous access works without one.

## Tech Stack

| Layer         | Tech                                                  |
| ------------- | ----------------------------------------------------- |
| Framework     | SvelteKit · Svelte 5 (runes)                          |
| Styling       | Tailwind CSS v4 · @iconify/tailwind4 · tw-animate-css |
| UI components | bits-ui / shadcn-svelte                               |
| i18n          | Paraglide JS (`messages/en.json`, `messages/zh.json`) |
| Data          | openapi-fetch · @tanstack/svelte-query · p-limit      |
| Drag & drop   | svelte-dnd-action                                     |
| Persistence   | svelte-persisted-store (`localStorage`)               |
| Deployment    | `@sveltejs/adapter-cloudflare`                        |

## Deployment

Develop on `dev`. On push to `main`, `.github/workflows/deploy.yml` runs `ci.yml` as a gate, then calls `CF_DEPLOY_HOOK` to trigger Cloudflare Workers Builds and publish to [bgm-xtier.xswt.fyi](https://bgm-xtier.xswt.fyi/).

Required repository secret: `CF_DEPLOY_HOOK` (no Cloudflare API token is needed in GitHub).

## License

[MIT](LICENSE) © 2026 xswt442-cmd
