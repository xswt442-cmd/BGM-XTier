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
| `pnpm check`        | 编译文案、同步 SvelteKit 类型并运行 svelte-check |
| `pnpm test:unit`    | 运行 Vitest 单元测试                             |
| `pnpm build`        | 构建生产产物                                     |
| `pnpm test:e2e`     | 使用生产构建运行 Playwright 流程测试             |

运行单个测试文件可用 `pnpm exec vitest run tests/unit/messages.test.ts`。

## 检查与发布

- `.github/workflows/ci.yml` 运行格式检查、类型检查、单测、构建和 E2E。
- `.githooks/pre-push` 只运行 `pnpm check` 和 `pnpm test:unit`。不要在推送钩子里加入 Playwright。
- 日常开发在 `dev` 分支进行。建议先确认 `dev` 的 CI 通过，再将 `main` 快进到该提交并推送。
- 只有推送至 `main` 且 `verify`、`e2e` 均通过时，`publish` 才会调用 Cloudflare Deploy Hook。仓库 Actions 密钥 `CF_DEPLOY_HOOK` 保存 Worker `bgm-xtier` 的 `main` 分支钩子完整地址。不要同时启用 Cloudflare 的直接推送构建，以免重复发布。
- Workers Builds 在根目录运行 `pnpm build` 和 `pnpm exec wrangler deploy`，发布到 `bgm-xtier.xswt.fyi`。Actions 输出构建 ID，最终发布结果在 Cloudflare 的构建记录中查看。
- 在已登录 Cloudflare 的环境中可用 `pnpm run deploy` 手动发布。
- 生成目录和本地记录不提交，包括 `node_modules/`、`.svelte-kit/`、`src/lib/paraglide/`、`testplace/` 和 `dev-docs/`。
