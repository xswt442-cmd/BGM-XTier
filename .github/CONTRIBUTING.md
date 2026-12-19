# 参与开发

- 日常开发使用 `dev` 分支。`main` 用于发布，只有维护者明确要求时才推送。
- 修改前阅读 `AGENTS.md` 和 `docs/ARCHITECTURE.md`。项目边界优先于通用习惯。
- 不提交依赖、构建产物和本地记录，包括 `node_modules/`、`.svelte-kit/`、`src/lib/paraglide/`、`testplace/` 和 `dev-docs/`。
- 提交前运行 `pnpm format:check`、`pnpm check` 和 `pnpm test:unit`。
- 改动拖拽、导出、持久化或页面流程时，再运行 `pnpm build` 和 `pnpm test:e2e`。
- PR 说明变更内容和实际验证。未运行的检查写明原因。
