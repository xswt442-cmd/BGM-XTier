# BGM-XTier

<p align="center"><img src="static/web-app-manifest-512x512.png" alt="BGM-XTier" width="72" height="72"></p>

<p align="center">
  <a href="https://bgm-xtier.xswt.fyi/"><img src="static/og-cover.png" alt="BGM-XTier" width="100%"></a>
</p>

<p align="center">
  <a href="https://bgm-xtier.xswt.fyi/"><img src="https://img.shields.io/badge/Cloudflare-%E5%9C%A8%E7%BA%BF-F38020?logo=cloudflare&logoColor=white" alt="Cloudflare"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/xswt442-cmd/BGM-XTier" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/SvelteKit-5-FF3E00?logo=svelte&logoColor=white" alt="SvelteKit 5">
</p>

<p align="center">Bangumi 动漫 Tier 排名工具：数据留在浏览器本地，无账号、无数据库。</p>

<p align="center"><a href="README.en.md">English</a> · <a href="https://bgm-xtier.xswt.fyi/">在线访问</a></p>

## 功能特性

- **灵活搜索** —— 关键词 + 区域 / 分类 / 来源 / 类型 / 标签 / 开播时间 / 评分 / 评分人数筛选，结果可批量加入排名池。
- **快捷入口** —— 一键查看本季在播与本日更新。
- **目录 / 用户加载** —— 按目录 ID 排名目录内条目，或按用户名排名 TA 的收藏。
- **拖拽排名** —— 档位可改名 / 改色 / 删除、字号可调，排名持久化到 `localStorage`。
- **会话管理** —— 暂存草稿、暂存并退出、清空会话；成品可导出为 2× PNG（可跳过空档位）或 SVG。
- **分享与备份** —— 一键复制分享链接（排名编码进 URL，任意设备免登录打开），或导出 / 导入 JSON 备份文件。
- **三轴视觉系统** —— 配色（暖阳 / 黑夜 / 蓝天）× 特效（霓虹 / CRT）× 界面反馈（街机 / 呼吸），任意组合。
- **中英双语** —— 界面即时切换简体中文 / English。
- **离线可用** —— service worker 预缓存应用外壳（含自托管字体），访问过的路由断网也能重开。
- **隐私友好** —— 数据全部留在浏览器；可选的 Bangumi access token 用于提高 API 限流额度。

服务端仅包含少量无状态路由（封面图代理、错误上报、p1 接口转发），用于绕开上游 CORS 限制。

## 快速开始

**环境要求：** Node.js ≥ 22.19 与 pnpm。

```bash
pnpm install      # 安装依赖
pnpm dev          # 本地开发 http://localhost:5173
pnpm format:check # 检查格式
pnpm lint         # ESLint 检查
pnpm check        # svelte-check 类型检查
pnpm test:unit    # 单元测试
pnpm build        # 生产构建
```

开发、验证和部署说明见 [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)，模块边界见 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)。

## 使用说明

1. 首页点击 `CLICK TO START` 进入。
2. 搜索条目，或输入目录 ID / 用户名。
3. 拖拽条目到各档位，排名自动保存。
4. 在 Tier 页点击「分享」复制排名链接，或用「导出 JSON / 导入」备份与恢复。

> **访问令牌：** 在设置中填写 Bangumi access token（<https://next.bgm.tv/demo/access-token>）可提高 API 限流额度；不填则以匿名身份访问。

## 技术栈

| 层      | 技术                                                   |
| ------- | ------------------------------------------------------ |
| 框架    | SvelteKit · Svelte 5 (runes)                           |
| 样式    | Tailwind CSS v4 · @iconify/tailwind4 · tw-animate-css  |
| UI 组件 | bits-ui / shadcn-svelte                                |
| 国际化  | Paraglide JS（`messages/en.json`、`messages/zh.json`） |
| 数据    | openapi-fetch · @tanstack/svelte-query · p-limit       |
| 拖拽    | svelte-dnd-action                                      |
| 持久化  | svelte-persisted-store（`localStorage`）               |
| 部署    | `@sveltejs/adapter-cloudflare`                         |

## 部署

日常开发使用 `dev` 分支。推送到 `main` 后，`.github/workflows/deploy.yml` 会先调用 `ci.yml` 完成全量检查与 E2E，再调用 `CF_DEPLOY_HOOK` 触发 Cloudflare Workers Builds 发布到 [bgm-xtier.xswt.fyi](https://bgm-xtier.xswt.fyi/)。

部署工作流只需仓库 secret：`CF_DEPLOY_HOOK`（无需在 GitHub 中存放 Cloudflare API Token）。

## 许可证

[MIT](LICENSE) © 2026 xswt442-cmd
