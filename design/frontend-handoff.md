# Frontend Handoff — Fantasy Map Generator

给前端实现（尚未派工）。本目录是设计真源，不是可部署工程。

## 必须读取
- `pages/` 全部 HTML（路由与状态）
- `css/design-system.css` + `tokens/`
- `content-fit-matrix.md`、`asset-sources.md`、`design-system.md`
- 上游冻结：`copy/seo-copy-freeze.md`、`copy/landing-copy.md`、`copy/faq-schema.md`
- `prd/data-contract.md`、`prd/route-contract.md`
- `compliance/` 法律正文（只排版，不改写）

## 不能改动
- 冻结 Title / Meta / H1 / H2 / FAQ / CTA 文字（颜色 span 可以）
- 不得加定价、登录、注册、升级入口
- 不得用竞品地图/截图/logo
- 法律页保留 DRAFT；Contact 域名未定前不写邮箱
- 主词 Fantasy Map Generator；保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY

## JSON-LD
设计稿 HTML **不内嵌 JSON-LD**。前端实现时按 `copy/faq-schema.md` 在首页加入 **WebApplication + FAQPage**。
- FAQPage 仅在页面真实展示 FAQ 时输出。
- 不含 `offers`、`price`、`priceCurrency`、`aggregateRating`、`review`。
- 域名未提供，绝对 URL 继续用 `https://[DOMAIN]/` 占位，不要编造域名。
- applicationCategory 暂用 DesignApplication，留给 10 SEO 复核。

## 状态稿不是独立路由
`pages/states/` 下的 HTML **只是设计示意**，不是独立路由。状态稿上的 `noindex` 可以保留，供设计稿自身使用。
线上 `/` 保持 index。不要把状态稿的 noindex 带到首页。首页 `/` 仍为 index。

## 实现要点
1. **打开即有地图**：首屏加载后画布显示生成结果。不要做成空白画布 + 必须先点 Generate。设计稿没有 Generate 按钮。
2. 生成在浏览器内程序化完成（PRD 假设）；`isPlaceholder` 必须为 false。
3. 控件可见文字：Seed、Random seed、Copy seed、Map type、Style、Size、New map、Download PNG。Random seed 必须是可见文字，不能只写在 aria-label。
4. 控件面板标题 “Map controls” 是 `p.control-panel__title`，不是标题层级。首页 H2 只有 How it works 和 FAQ。
5. 选项具体文案 [待确认]；设计占位 World/Continent/Island/Archipelago；Parchment/Ink/Atlas；Standard/Large。
6. **手机成功态**：≤860px 时 Download PNG 排在地图正下方、其他控件之前，保证 390×844 首屏可见，且地图完整、不被控件遮挡。桌面保持左控件右地图。
7. 状态页与文案：
   - generating：Generating your map…
   - downloading：Preparing your PNG…
   - download-success：Your PNG has been downloaded.
   - download-failure：The download did not start. Please try again.
   - failure：Sorry, the map could not be generated in this browser. Please try again or use a different browser.
   - invalid-seed：Use 1 to 32 letters or numbers for the seed.
   - invalid-option：That option is not available. The default was used instead.
   - seed-copied：Seed copied
8. 下载：`fantasy-map-<seed>.png`，无水印、无注册拦截。下载按钮在生成成功后始终可见。
9. 字体生产环境优先自托管；记录许可。
10. 路由：`/`、`/privacy`、`/terms`、`/contact`、真实 404；禁止 `/pricing` `/login` `/signup` `/checkout` `/account`。
11. 分析未选定前不接入。
12. 支付保持关闭：`payments_enabled=false`。

## Token 入口
`tokens/tokens.css` / `tokens/tokens.json`。桌面控件栏宽度 `--fmg-control-w: 360px`，为容纳可见文字 “Random seed” 且不截断种子。

## 截图验收参考
- `screenshots/home-desktop-1280x900.png`
- `screenshots/home-mobile-390x844.png`
- `screenshots/state-download-success-mobile-390x844.png`
- `screenshots/state-download-failure-desktop-1280x900.png`
- `screenshots/state-invalid-option-desktop-1280x900.png`
