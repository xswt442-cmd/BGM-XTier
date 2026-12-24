# Agent guide

BGM-XTier is a browser-local anime tier-list builder for Bangumi. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for module boundaries and [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for setup and deployment.

## Workflow

- Develop on `dev`. Pushing `main` triggers `.github/workflows/deploy.yml` (`ci.yml` gate + `CF_DEPLOY_HOOK`). Push `main` or run `pnpm run deploy` only when explicitly asked.
- Keep commits small and focused (one topic per commit; do not bundle unrelated changes).
- Use Conventional Commits in English only: `type(scope): summary` or `type: summary` (for example, `feat(tier): ...`, `fix(api): ...`, `docs(repo): ...`). Do not use Chinese in commit messages.
- Stage and commit explicit paths (`git commit --only <paths>`); never `git add -A`. Do not commit, push, or tag unless asked.
- Keep `testplace/` out of Git.

## Engineering

- No account, database, or server persistence. `localStorage` is the sole source of truth, and share URLs carry full payloads (`src/lib/utils/tierSerialize.ts` serves both URL and JSON).
- `src/routes/api/` is stateless CORS/error plumbing only; do not introduce a second runtime.
- `src/lib/api/` must go through the shared client (token injection and timeouts). `src/lib/utils/` stays pure (no runes, no state imports). `src/lib/schemas/` is maintained by hand.
- Keep `messages/en.json` and `messages/zh.json` in parity (`tests/unit/messages.test.ts`). UI brand name is `BGM-XTier`; the Chinese term is `动漫` (not `番剧`).
- DnD invariants: never put a native `<button>` inside a dndzone item (use `span[role="button"]` with keyboard handlers); keep item identity attributes only on zone wrappers; filter shadow placeholders in persistence, never in drag handlers.
- Keep the three visual axes (color, VFX, UI feedback) independent, fonts self-hosted for offline support, and layouts responsive (desktop / tablet / mobile).
- Do not add unrequested features.

## Verify

```sh
pnpm format:check
pnpm lint
pnpm check
pnpm test:unit
pnpm build
pnpm test:e2e
```

Static checks suffice for CSS, copy, and docs. Layout, DnD, persistence, and core flows require E2E. State any skipped checks explicitly.
