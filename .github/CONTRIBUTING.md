# Contributing

- Develop on `dev`. `main` is the release branch; merging or pushing to `main` triggers production deployment after CI passes.
- Read `AGENTS.md` and `docs/ARCHITECTURE.md` before changing code. Project boundaries take precedence over generic habits.
- Keep dependencies, build outputs, generated files, and local scratch data out of Git (`node_modules/`, `.svelte-kit/`, `src/lib/paraglide/`, `testplace/`).
- Run `pnpm format:check`, `pnpm lint`, `pnpm check`, and `pnpm test:unit` before submitting changes.
- Also run `pnpm build` and `pnpm test:e2e` when changing layout, drag and drop, export, persistence, or core page flows.
- Keep commits small and focused (one topic per commit). Use Conventional Commits in English only: `type(scope): summary` or `type: summary` (for example, `feat(tier): ...`, `fix(api): ...`, `docs(repo): ...`); do not use Chinese in commit messages.
- Describe changes and actual verification results in your pull request, and state any skipped checks explicitly.
- Report security issues privately as described in [SECURITY.md](SECURITY.md).

## 简体中文

- 日常开发使用 `dev` 分支。`main` 用于发布，推送至 `main` 会在 CI 通过后触发生产部署。
- 修改代码前阅读 `AGENTS.md` 和 `docs/ARCHITECTURE.md`，项目边界优先于通用习惯。
- 不要提交依赖、构建产物、生成文件和本地临时记录（`node_modules/`、`.svelte-kit/`、`src/lib/paraglide/`、`testplace/`）。
- 提交前运行 `pnpm format:check`、`pnpm lint`、`pnpm check` 和 `pnpm test:unit`。
- 改动布局、拖拽、导出、持久化或核心页面流程时，再运行 `pnpm build` 和 `pnpm test:e2e`。
- 保持小步提交（一次提交只处理一个主题）。提交信息统一使用英文 Conventional Commits：`type(scope): summary` 或 `type: summary`（例如 `feat(tier): ...`、`fix(api): ...`、`docs(repo): ...`），不要使用中文。
- PR 中说明变更内容和实际通过的验证，未运行的检查明确写出原因。
- 安全问题按 [SECURITY.md](SECURITY.md) 的说明私密报告。
