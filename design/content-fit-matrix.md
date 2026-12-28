# Content-Fit Matrix — Fantasy Map Generator

核对冻结文案是否在设计中完整落位，未被裁切或删除。

复核修正：2026-12-28 Asia/Shanghai。保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY。

| 区块 | 冻结内容 | 落位 | Desktop | Mobile | 备注 |
|---|---|---|---|---|---|
| Title | Fantasy Map Generator – Free World Maps, No Signup | `<title>` | ✓ | ✓ | 逐字 |
| Meta | Generate a fantasy world map in your browser. Pick a seed and style, then download a PNG. Free, no signup, no watermark. | meta description | ✓ | ✓ | 逐字 |
| H1 | Fantasy Map Generator | 首屏 | ✓ | ✓ | |
| Hero | Create a fantasy world map in one click. Change the seed or style until it fits your story, then download it. | 首屏 lede | ✓ | ✓ | |
| 主 CTA | Download PNG | 控件面板 | ✓ 首屏可见 | ✓ 首屏可见 | 手机 ≤860px：Download PNG 用 flex order 提到地图正下方、其余控件之前。地图完整可见，不被控件遮挡。文案未改。 |
| 次 CTA | New map | 控件面板 | ✓ | ✓ | 手机上在 Download PNG 下方 |
| Random seed | Random seed | Seed 行按钮可见文字 | ✓ | ✓ | 可见文字为 “Random seed”，不只依赖 aria-label。桌面控件栏加宽到 360px，种子 ORRIS4821 与按钮文字均未截断。 |
| Copy seed | Copy seed | Seed 行 | ✓ | ✓ | |
| Seed 等控件标签 | Seed / Map type / Style / Size | 控件面板 | ✓ | ✓ | 选项名 World / Continent / Island / Archipelago；Parchment / Ink / Atlas；Standard / Large 仍为设计占位 [待确认] |
| 控件面板标题 | Map controls（非冻结标题） | `p.control-panel__title`，aside aria-label="Map controls" | ✓ | ✓ | 已从 h2 改为 p，避免多出一个 H2。首页 H2 只有 How it works 与 FAQ。 |
| 辅助 | Free, no signup, no watermark. | 下载按钮附近 | ✓ | ✓ | 实现后核实 |
| H2 How it works | How it works | #how-it-works | ✓ | ✓ | |
| 三步 H3+正文 | 冻结三步全文 | 同区 | ✓ | ✓ | |
| H2 FAQ | FAQ | #faq | ✓ | ✓ | |
| FAQ 六问六答 | faq-schema.md | 全部可见 | ✓ | ✓ | 设计稿不内嵌 JSON-LD |
| 页脚 | Privacy / Terms / Contact + 非官方声明 | footer | ✓ | ✓ | 无邮箱 |
| /privacy | Title/Meta/H1 + DRAFT 正文 | privacy.html | ✓ | ✓ | 不改写正文；保留 DRAFT |
| /terms | 同上 | terms.html | ✓ | ✓ | 保留 DRAFT |
| /contact | Title/Meta/H1 + 域名未定说明 | contact.html | ✓ | ✓ | 无邮箱；保留 DRAFT |
| 404 | H1 Page not found；正文 The page you are looking for does not exist or has moved.；CTA Back to the generator | 404.html | ✓ | ✓ | 正文已按 copy/seo-copy-freeze.md §6 与 landing-copy 4.4 冻结原文修正，逐字一致。meta description “This page does not exist. Return to the Fantasy Map Generator.” 是设计自拟，不是冻结文案。noindex |
| 状态：生成中 | Generating your map… | states/generating.html | ✓ | ✓ | 已按 index.html 逐字补回 How it works 与 FAQ |
| 状态：失败 | Sorry, the map could not be generated in this browser. Please try again or use a different browser. | states/failure.html | ✓ | ✓ | 失败提示盖在地图区域上，不再用空白米色块。已按 index.html 逐字补回 How it works 与 FAQ |
| 状态：种子非法 | Use 1 to 32 letters or numbers for the seed. | states/invalid-seed.html | ✓ | ✓ | 已按 index.html 逐字补回 How it works 与 FAQ |
| 状态：下载中 | Preparing your PNG… | states/downloading.html | ✓ | ✓ | 已按 index.html 逐字补回 How it works 与 FAQ |
| 状态：复制成功 | Seed copied | states/seed-copied.html | ✓ | ✓ | 已按 index.html 逐字补回 How it works 与 FAQ |
| 状态：下载成功 | Your PNG has been downloaded. | states/download-success.html | ✓ | ✓ 首屏可见 Download PNG | 新增 |
| 状态：下载失败 | The download did not start. Please try again. | states/download-failure.html | ✓ | ✓ | 新增；Download PNG 仍可再次点击 |
| 状态：其他输入非法 | That option is not available. The default was used instead. | states/invalid-option.html | ✓ | ✓ | 新增；提示放在 Map type 下方，默认 World 保留 |

## 手机下载按钮如何在首屏可见

- 断点 ≤860px：地图在上，控件在下。
- 控件面板改为纵向 flex。`Download PNG`（`.btn--download`）order -3，下载状态提示 order -2，辅助说明 order -1。
- 因此默认成功态、下载成功态在 390×844 首屏中，地图完整出现后立刻看到 Download PNG，不必滚过 Seed / Map type / Style / Size。
- 桌面仍是左控件、右地图，Download PNG 在控件栏内，首屏可见。

## 未放入本设计（按上游禁止）
- 定价区、登录、注册、升级、/pricing
- Examples 竞品图
- Generate 强制前置（本设计默认打开即有地图；不并列暗示必须先点 Generate）
