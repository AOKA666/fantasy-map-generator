# 禁词与合规扫描 — Fantasy Map Generator（05 copy 草案）

状态：[NEEDS_REVIEW]。依据 compliance/claims-restrictions.md、pricing/cta-and-entitlement.md、project-control.md。保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY。

## 1. 扫描范围

- 公开页面文案：copy/seo-copy-freeze.md、copy/landing-copy.md、copy/faq-schema.md、copy/cta-copy.md 中的英文文案，以及 faq-schema.md 的 JSON-LD。
- 方法：对四个文件逐行做不区分大小写的关键词匹配，再人工区分“公开文案”与“内部说明 / 禁用清单 / 文件路径”。
- 法律页正文不在 05 改写范围，以 04 草案为准，本次不重扫其正文。

## 2. 扫描结果

| 禁用或受限表达 | 公开文案中是否出现 | 说明 |
|---|---|---|
| best / #1 / top / most realistic / the ultimate | 否 | 匹配到的 “top” 只是 “desktop” 的子串，不是该词。PAA “What is the best fantasy map generator?” 只在内部说明中作为“不纳入”记录，不上页面 |
| official / officially / endorsed by / partner of | 否 | — |
| guaranteed / 100% unique / every map is unique | 否 | — |
| unlimited / unlimited free / free forever / no limits / forever | 否 | 只在内部说明中写明“不与 forever / unlimited 连用” |
| free | 是，允许 | Title “Free World Maps”、Meta “Free”、FAQ Q1。与 03 pricing 继续免费一致，未与 forever / unlimited 连用 |
| no signup / no account | 是，条件允许 | Title、Meta、FAQ。须实现后核实无登录 |
| no watermark | 是，条件允许 | Meta、首屏辅助说明、FAQ Q1。须下载文件实测无水印 |
| instant / in seconds | 否 | — |
| open source | 否 | — |
| AI-powered / AI generated / AI map | 否 | 公开文案不出现 AI |
| private / never tracked / no data collected / 100% secure / GDPR / CCPA | 否 | FAQ Q6 只写 “Maps are generated in your browser and are not uploaded to this site's servers.” |
| 用户数、下载量、评分、奖项、用户评价 | 否 | — |
| commercial use allowed / royalty-free / you own every map / copyright-free | 否 | — |
| 价格、套餐、订阅、积分、退款、升级 | 否 | 匹配到的 pricing / upgrade / checkout 等只在内部文件路径、禁止路由说明和“不提供的 CTA”清单中 |
| 次数承诺 | 否 | — |
| 冒充 Azgaar 或 Inkarnate | 否 | 两个品牌名只出现在页脚非官方声明 “Not affiliated with Azgaar's Fantasy Map Generator or Inkarnate.”，不在 title、H1、meta |
| 观察池窄词作为主词 | 否 | 主词只用 Fantasy Map Generator |
| P1 功能（SVG 下载、分享链接、标签编辑、本地保存） | 否 | — |
| 邮箱 | 否 | 公开文案无任何邮箱；只在内部说明中写 hello@[DOMAIN] 占位 |
| 公司法定名称、具名管辖法律 | 否 | — |
| BUILD_NOW | 否（公开文案） | 只在内部说明中写“不是 BUILD_NOW” |

## 3. 必须出现的披露

| 披露 | 落位 | 状态 |
|---|---|---|
| Not affiliated with Azgaar's Fantasy Map Generator or Inkarnate. | 全站页脚 | 已写入 |
| 页脚链接 Privacy、Terms、Contact | 全站页脚 | 已写入 |
| Sorry, the map could not be generated in this browser. Please try again or use a different browser. | 生成失败状态 | 已写入 landing-copy.md、cta-copy.md |
| 分享链接提示 | 仅 P1 实现时 | 未写入（P1 未实现前不写） |

## 4. JSON-LD 校验

- faq-schema.md 中 1 个 JSON 代码块，json.loads 解析通过。
- @graph 类型：WebApplication、FAQPage；FAQPage 含 6 个 Question。
- 不含 offers、price、aggregateRating、review。
- 绝对 URL 使用 https://[DOMAIN]/ 占位。

## 5. 结论

公开文案未发现禁用表达。条件允许的 “no signup”“no watermark” 须实现后核实。本扫描不是合规 GO。

## 交付物、验收清单与下游交接

- 交付物：本文件是 05 copy 交付物之一，完整清单见 copy/copy-handoff-zh.md。
- 验收清单：Headline 结果导向；CTA 是动词+结果；FAQ 首句直答；禁用空泛 AI 味词。详见 copy/landing-copy.md 第 5 节。
- 下游交接：见 copy/copy-handoff-zh.md。状态 [NEEDS_REVIEW]，待中控独立复核。
