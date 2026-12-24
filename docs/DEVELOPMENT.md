# 开发与验证

## 环境

- Node.js 22.19 或更高版本
- pnpm 10.18.3，版本由 `package.json` 的 `packageManager` 固定

## 常用命令

| 命令                | 用途                                             |
| ------------------- | ------------------------------------------------ |
| `pnpm install`      | 安装依赖并生成 Paraglide 产物                    |
| `pnpm dev`          | 启动本地开发服务                                 |
| `pnpm format:check` | 检查 Prettier 格式                               |
| `pnpm lint`         | 运行 ESLint 检查                                 |
| `pnpm check`        | 编译文案、同步 SvelteKit 类型并运行 svelte-check |
| `pnpm test:unit`    | 运行 Vitest 单元测试                             |
| `pnpm build`        | 构建生产产物                                     |
| `pnpm test:e2e`     | 使用生产构建运行 Playwright 流程测试             |

运行单个测试文件可用 `pnpm exec vitest run tests/unit/messages.test.ts`。

## 检查与发布

- `.github/workflows/ci.yml` 运行格式检查、ESLint、类型检查、单测、构建和 E2E。
- `.githooks/pre-push` 只运行 `pnpm lint`、`pnpm check` 和 `pnpm test:unit`。不要在推送钩子里加入 Playwright。
- 日常开发在 `dev` 分支进行。建议先确认 `dev` 的 CI 通过，再将 `main` 快进到该提交并推送。
- 推送至 `main`（或手动触发）会运行 `.github/workflows/deploy.yml`：先调用 `ci.yml` 作为门禁，通过后调用 `CF_DEPLOY_HOOK` 触发 Cloudflare Workers Builds 发布到 `bgm-xtier.xswt.fyi`（发布前会校验 `main` 分支 HEAD 是否仍为当前提交，避免旧任务覆盖）。
- 仓库 Actions secret 只需配置 `CF_DEPLOY_HOOK`，无需存放 Cloudflare API Token。Cloudflare Workers Builds 保持 `path_excludes: ["*"]`，避免裸推绕过 CI 门禁或重复发布。
- 在已登录 Cloudflare 的环境中可用 `pnpm run deploy` 手动本地发布。
- 生成目录和本地记录不提交，包括 `node_modules/`、`.svelte-kit/`、`src/lib/paraglide/` 和 `testplace/`。
