# 架构与边界

BGM-xswtier 是 SvelteKit 单页应用。排名数据只保存在浏览器 localStorage，线上只有少量无状态 serverless 路由用于跨域访问和错误收集。

## 目录职责

| 位置                    | 职责                                             |
| ----------------------- | ------------------------------------------------ |
| `src/routes/`           | 页面、路由和 `+server.ts` 端点                   |
| `src/lib/api/`          | Bangumi API 客户端与数据转换，统一经过共享请求层 |
| `src/lib/states/`       | 排名池、当前榜单、草稿、主题、语言等客户端状态   |
| `src/lib/utils/`        | 纯函数，包括序列化、导出、拖拽整理和性能辅助     |
| `src/lib/components/`   | 页面组件与 UI 基础组件                           |
| `src/routes/api/`       | 封面代理、错误上报和 p1 API 转发                 |
| `src/service-worker.js` | 应用壳、静态资源和封面代理的离线缓存             |
| `tests/unit/`           | 纯函数、状态层和文案一致性测试                   |
| `tests/e2e/`            | 基于生产构建的 Playwright 流程测试               |

## 数据流

1. 关键词搜索、目录导入和用户收藏通过 `src/lib/api/` 获取条目，写入排名池。
2. 当前榜单与未排名条目由 `src/lib/states/tierData.svelte.ts` 管理，变更经去抖后写入 `tierData-v2`。
3. 手动暂存会写入独立的 `bgmtier-draft-v1` 快照，退出后可以恢复。
4. 分享链接和 JSON 备份共用 `src/lib/utils/tierSerialize.ts`，分享链接携带完整数据，打开时不再查询 API。
5. 图片导出在离屏克隆体上处理封面代理和渲染，不改动页面上的原始 DOM。

## 必须保持的约束

- `localStorage` 是唯一数据源。不要增加账号、数据库或服务端持久化。
- `src/routes/api/` 只处理跨域转发和错误上报，不保存用户数据。封面代理只放行 allowlist 主机，并拒绝重定向。
- `src/lib/utils/` 不依赖 runes 或状态层，供 URL 和 JSON 两条路径共用。
- 中英文文案的键和插值变量由 `tests/unit/messages.test.ts` 校验。
- 字体自托管，离线能力不能依赖外部字体链接。Service Worker 不缓存 `/api/p1` 用户数据。
- 拖拽条目内不要放原生 `<button>`。条目身份属性留在 zone 外层，持久化前过滤 shadow 占位项。
- 颜色、环境特效和交互反馈是三套独立视觉轴，不合并成单个预设。
