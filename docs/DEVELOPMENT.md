# 开发与验证

## 环境

- Node.js 20.19 或更高版本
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

## Windows 构建

`@sveltejs/adapter-vercel` 在 Windows 上创建悬空目录软链时可能失败。只验证前端产物时，先设置 `SKIP_VERCEL_ADAPTER=1` 再构建。

```powershell
$env:SKIP_VERCEL_ADAPTER = '1'
pnpm build
```

`playwright.config.ts` 已为 Windows 的 E2E 构建设置该变量。CI 和 Vercel 使用完整 adapter 构建。

## 检查与发布

- `.github/workflows/ci.yml` 运行格式检查、类型检查、单测、构建和 E2E。
- `.githooks/pre-push` 只运行 `pnpm check` 和 `pnpm test:unit`。不要在推送钩子里加入 Playwright。
- 日常开发在 `dev` 分支进行。推送 `main` 会触发 Vercel 部署，只有明确要求发布时才操作 `main`。
- 生成目录和本地记录不提交，包括 `node_modules/`、`.svelte-kit/`、`src/lib/paraglide/`、`testplace/` 和 `dev-docs/`。
