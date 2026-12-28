# 前端实现交接 — Fantasy Map Generator

- 时间：2026-12-28 Asia/Shanghai
- 阶段：07-frontend（仅本地实现）
- 状态：**[NEEDS_REVIEW]**
- 本地服务：`http://127.0.0.1:8787/`（`node backend/src/local-server.mjs`）
- 本地 commit：`6c2113ede9828d0cff6ace8d1d6945982813e5f9`（无 remote，未 push）

## 做了什么

- 按 `design/pages/` 落地 `frontend/public/`：`/`、`/privacy`、`/terms`、`/contact`、真实 404、`robots.txt`、`sitemap.xml`。
- 浏览器内程序化生成（Canvas）：打开即有地图，无 Generate 按钮。
- 下载 PNG：`fantasy-map-<seed>.png`，无水印、无注册拦截；失败态 `isPlaceholder` 禁止当成功下载。
- 冻结 Title/Meta/H1/H2/FAQ/CTA 按 copy 落地；首页 JSON-LD：WebApplication + FAQPage（无 offers/price/aggregateRating/review；`https://[DOMAIN]` 占位）。
- 自托管 OFL 字体（Fraunces / Source Sans 3 / Libre Baskerville，`@fontsource` → `frontend/public/fonts/` + OFL 文本）。
- 手机 ≤860px：Download PNG `order:-3` 在地图正下方；badge 移到右上，避免挡比例尺/地名。
- 未接入第三方分析；无定价/登录/注册入口。

## 实际选项（values_status: pending）

见 `frontend/OPTIONS.md`。

| 字段 | 实现值 | 说明 |
|---|---|---|
| mapType | world / continent / island / archipelago | pending，设计占位标签 |
| style | parchment / ink / atlas | pending |
| size | standard / large | pending；pixels=null |
| 本地像素 | standard 960×640；large 1440×960 | 非已确认产品尺寸；未采用 2048 为确认值 |
| 地名 | 程序化音节 | 无第三方词表许可 |

## 本地自检（非 QA）

- 路由：`/` `/privacy` `/terms` `/contact` `/robots.txt` `/sitemap.xml` → 200；`/privacy/` → 301；禁止路由与未知路径 → 404。
- 首页无 noindex；404 有 noindex 且无 canonical。
- JSON-LD 可解析；冻结主文案仍在；无 Generate；Random seed 可见文字。
- 同 seed 像素样本一致；失败阻断下载；文件名规则正确。
- 截图：`frontend/selfcheck/home-desktop-1280x900.png`、`home-mobile-390x844.png`。

## 未做

- 未部署、未推送、未绑域名、未公开发布。
- 未做 QA 验收，未宣布任何 GO。
- 未改上游 design/copy/prd/compliance/pricing/research/contracts。

## 已知缺口

- 选项名/数量、下载像素、地名词表许可仍 pending。
- 域名未定；法律页 DRAFT；分析未选。
- 研究结论仍 C_WATCH / NO_CLEAN_NEW_WORD_TODAY。

[NEEDS_REVIEW]
