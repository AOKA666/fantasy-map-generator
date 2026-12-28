# SEO-Copy Freeze — Fantasy Map Generator（05 copy 草案）

## 1. 基本信息

- 项目：fantasy-map-generator
- 主词：Fantasy Map Generator（Lock 指定，不替换）
- 机会分级：保留 **C_WATCH**；当天结论保留 **NO_CLEAN_NEW_WORD_TODAY**。不是 BUILD_NOW，不是新风口。
- 域名/候选域名：未提供。本文只用上游占位 `[DOMAIN]`，不代表已有域名。不编造域名，不编造邮箱。
- 站点名：上游未另定品牌名。Header 站点名沿用 prd/prd-v1.md §10 的草案 “Fantasy Map Generator”，不发明品牌。
- 目标市场：US / English（默认，[待确认]）。公开页面文案为英文。
- 当前阶段：05-copy（SEO-Copy Freeze 草案）
- 执行人/Agent：文案与设计
- 日期：2026-12-28 Asia/Shanghai
- 状态：**[NEEDS_REVIEW]**。交中控独立复核。这不是 SEO-Copy Freeze Gate 通过，不是 SEO GO，不是上线授权。

## 2. 上游输入

- 项目板：project-control.md、stage-status.md、blocked-log.md、kanban-plan.md、stage-dag.md
- 调研：research/midctrl-review.md、research/research-handoff-zh.md、research/opportunity-report.md、research/serp-competitor-summary.md、research/watch-and-skip-pool.md
- PRD：prd/ 全部（prd-v1.md、page-matrix.md、route-contract.md、data-contract.md、asset-inventory.md、visual-style-brief.md、seo-copy-input.md、prd-handoff-zh.md、midctrl-review.md）
- 定价：pricing/ 全部（pricing-report.md、plan-matrix.md、cta-and-entitlement.md、cost-assumptions.md、pricing-handoff-zh.md、midctrl-review.md）
- 合规：compliance/ 全部（claims-restrictions.md、legal-route-contract.md、privacy.md、terms.md、cookie-policy.md、refund-policy.md、qa-compliance-checklist.md、compliance-report.md、compliance-handoff-zh.md、midctrl-review.md）
- 上游状态：03 pricing 与 04 compliance 均被中控接受为草案（DONE_FOR_PIPELINE），不是 Pricing Gate / Compliance GO。

## 3. 页面范围（以 prd/page-matrix.md 与 compliance/legal-route-contract.md 为准）

| 路径 | index | 本阶段冻结范围 | 正文来源 |
|---|---|---|---|
| / | index | title、meta、H1、全部 H2/H3、首屏、控件与状态文案、FAQ、schema、CTA、页脚 | 本阶段 landing-copy.md |
| /privacy | index（04 保留 index） | 只冻结 title、meta、H1 | 正文以 compliance/privacy.md 草案为准，保留 DRAFT |
| /terms | index（04 保留 index） | 只冻结 title、meta、H1 | 正文以 compliance/terms.md 草案为准，保留 DRAFT |
| /contact | index（04 保留 index） | 只冻结 title、meta、H1 | 正文以 compliance/legal-route-contract.md §3 草案为准，保留 DRAFT |
| 任意未知路径 | noindex，HTTP 404 | 只写 UI 文案，不做 SEO 冻结 | 本阶段 cta-copy.md |

不新增页面。不建 /pricing、/login、/signup、/checkout、/account、/cookies、/refund，不建观察池窄词或品牌词落地页。

## 4. 冻结表：/

| 字段 | 冻结文案（草案，待中控复核） | 依据 / 说明 |
|---|---|---|
| Title | Fantasy Map Generator – Free World Maps, No Signup | 沿用 prd/seo-copy-input.md 草案。50 字符。"Free" 与 03 pricing 继续免费一致；"No Signup" 须实现后核实无登录（claims-restrictions §1） |
| Meta description | Generate a fantasy world map in your browser. Pick a seed and style, then download a PNG. Free, no signup, no watermark. | 沿用 PRD 草案。120 字符。"no watermark" 须下载文件实测无水印后才可上线 |
| Canonical | https://[DOMAIN]/ | 域名未提供 |
| H1 | Fantasy Map Generator | 含主词 |
| Hero 说明 | Create a fantasy world map in one click. Change the seed or style until it fits your story, then download it. | 沿用 PRD 草案 |
| 主 CTA | Download PNG | pricing/cta-and-entitlement.md |
| 次 CTA | New map | 同上 |
| H2（主） | How it works | 锚点 #how-it-works |
| H3 | Generate a world map / Try new seeds, map types and styles / Download your map as a PNG | How it works 三步 |
| H2 | FAQ | 锚点 #faq |
| H3（FAQ 问题） | Can I create fantasy maps online for free? / How do I create my own fantasy map? / Can I get the same map again? / Do I need an account? / Can I use this fantasy map generator on my phone? / Does this site save the maps I make? | 见 faq-schema.md |
| Schema | WebApplication + FAQPage（页面真实展示 FAQ 时） | 不含 offers、price、aggregateRating、review |
| OG title / description | 与 Title / Meta 相同 | OG 图用本站自己生成的地图（asset-inventory A3，P1） |

Title 与 Meta 的字符数按字符计，最终 SERP 截断由 10 SEO 复核确认。

## 5. 冻结表：/privacy、/terms、/contact（只冻结 title / meta / H1）

| 路径 | Title | Meta description | H1 | Canonical |
|---|---|---|---|---|
| /privacy | Privacy Policy – Fantasy Map Generator | Read how the Fantasy Map Generator site handles information when you generate and download maps in your browser. | Privacy Policy | https://[DOMAIN]/privacy |
| /terms | Terms of Use – Fantasy Map Generator | Read the terms that apply when you use the Fantasy Map Generator site to generate and download fantasy world maps. | Terms of Use | https://[DOMAIN]/terms |
| /contact | Contact – Fantasy Map Generator | Find how to contact the Fantasy Map Generator site. | Contact | https://[DOMAIN]/contact |

- 法律页 H2：不由 05 冻结。正文与其中的小节标题以 04 草案为准（privacy.md、terms.md），保留 DRAFT 与 [To be confirmed] 占位。05 不改写法律正文，不把它写成可公开发布文本。
- 法律页 schema：无（page-matrix）。
- 法律页 CTA：返回首页，文案见 cta-copy.md。
- /contact 正文：域名未定前用 04 草案 “A contact email for this site will be listed here once the site's domain is decided.”，页面不显示邮箱或占位邮箱。域名确定后才显示站点自己的 hello@[DOMAIN]。

## 6. 404（noindex）

- Title：Page not found – Fantasy Map Generator
- H1：Page not found
- 正文：The page you are looking for does not exist or has moved.
- CTA：Back to the generator → /
- 返回真实 404 状态码，noindex，无 canonical。

## 7. 全站共用文案

- Header：站点名 “Fantasy Map Generator”（链接到 /）；锚点 How it works、FAQ。无登录、无定价入口。
- Footer 链接：Privacy → /privacy；Terms → /terms；Contact → /contact。
- Footer 非官方声明：Not affiliated with Azgaar's Fantasy Map Generator or Inkarnate.
- Footer 不显示邮箱（域名未定）。

## 8. 冻结规则

- 设计不得删除或改写本文件冻结的 title、meta、H1/H2、FAQ、CTA；可以调整排版与视觉层级。
- 前端不得现场重写冻结文案。
- 任何改动须回到 05 并由中控复核。
- 实现后若核实存在登录、水印或功能差异，相关 “no signup / no watermark / free” 表述须回到 05 修改。

## 9. 待确认

- 域名未提供 [BLOCKED：仅阻断正式上线与公开邮箱]。
- 站点名/品牌名未另定，暂用主词。
- 地图类型集合、风格名称与数量、下载尺寸像素 [待确认]：公开文案只写 “map type / style / size”，不列具体名称或像素。
- “no signup”“no watermark” 须实现后核实。
- WebApplication 的 applicationCategory 待 10 SEO 复核。
- 法律页正文仍是 DRAFT，待中控与 Owner 决定定稿方式。

## 交付物、验收清单与下游交接

- 交付物：本文件是 05 copy 交付物之一，完整清单见 copy/copy-handoff-zh.md。
- 验收清单：Headline 结果导向；CTA 是动词+结果；FAQ 首句直答；禁用空泛 AI 味词。详见 copy/landing-copy.md 第 5 节。
- 下游交接：见 copy/copy-handoff-zh.md。状态 [NEEDS_REVIEW]，待中控独立复核。
