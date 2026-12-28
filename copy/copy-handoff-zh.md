# 落地页文案与转化结构交接摘要 — Fantasy Map Generator

## 当前结论
- 状态：[NEEDS_REVIEW]
- 一句话结论：已按 PRD 页面矩阵，为 / 冻结 title、meta、H1/H2、首屏、控件与状态文案、FAQ、schema 和 CTA，并为 /privacy、/terms、/contact 只冻结 title、meta、H1。主词仍是 Fantasy Map Generator，保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY，不是 BUILD_NOW。站点继续免费，支付关闭。域名未提供，法律页仍是 DRAFT。本草案待中控独立复核，不是 SEO-Copy Freeze Gate 通过，不是 SEO GO，不是上线授权。

## 输入来源
- 上游阶段：01 research、02 PRD、03 pricing、04 compliance，均由中控接受为草案（DONE_FOR_PIPELINE）。
- 关键材料：
  - /workspace/fantasy-map-generator/project-control.md、stage-status.md、blocked-log.md、kanban-plan.md、stage-dag.md
  - /workspace/fantasy-map-generator/research/midctrl-review.md、research-handoff-zh.md、opportunity-report.md、serp-competitor-summary.md、watch-and-skip-pool.md
  - /workspace/fantasy-map-generator/prd/ 全部（含 midctrl-review.md、seo-copy-input.md、page-matrix.md、route-contract.md）
  - /workspace/fantasy-map-generator/pricing/ 全部（含 midctrl-review.md、plan-matrix.md、cta-and-entitlement.md）
  - /workspace/fantasy-map-generator/compliance/ 全部（含 midctrl-review.md、claims-restrictions.md、legal-route-contract.md、privacy.md、terms.md、cookie-policy.md、refund-policy.md）
- 待确认项：
  - 域名未提供 [BLOCKED：仅阻断正式上线与公开邮箱]。canonical 与 schema 用 https://[DOMAIN]/ 占位。
  - 站点名未另定品牌，暂沿用 PRD 草案 “Fantasy Map Generator”，未发明品牌。
  - 地图类型集合、风格名称与数量、下载尺寸像素 [待确认]，公开文案不列具体选项。
  - “no signup”“no watermark” 须实现后核实。
  - WebApplication 的 applicationCategory 暂用 DesignApplication，待 10 SEO 复核。
  - 法律页正文仍是 04 DRAFT，含 [To be confirmed] 占位。
  - 目标市场 US / English 为默认，SERP 地理 [待确认]。

## 本阶段交付物
- 文件/链接：
  - /workspace/fantasy-map-generator/copy/seo-copy-freeze.md
  - /workspace/fantasy-map-generator/copy/landing-copy.md
  - /workspace/fantasy-map-generator/copy/faq-schema.md
  - /workspace/fantasy-map-generator/copy/cta-copy.md
  - /workspace/fantasy-map-generator/copy/claims-scan.md
  - /workspace/fantasy-map-generator/copy/copy-handoff-zh.md
- 核心判断：
  - / Title：Fantasy Map Generator – Free World Maps, No Signup
  - / Meta：Generate a fantasy world map in your browser. Pick a seed and style, then download a PNG. Free, no signup, no watermark.
  - / H1：Fantasy Map Generator
  - / 主 H2：How it works；另一 H2：FAQ
  - /privacy Title：Privacy Policy – Fantasy Map Generator；H1：Privacy Policy
  - /terms Title：Terms of Use – Fantasy Map Generator；H1：Terms of Use
  - /contact Title：Contact – Fantasy Map Generator；H1：Contact
  - 首页 FAQ 6 问，答案首句直答；不回答 PAA “What is the best fantasy map generator?”。
  - Schema：WebApplication + FAQPage，不含 offers、price、aggregateRating、review；JSON 解析通过。
  - CTA：主 Download PNG，次 New map；无升级、购买、登录、注册 CTA。
  - 页面范围未增加；404 只写 UI 文案，noindex。
- 证据：title、meta、H1、How it works、FAQ 问题沿用 prd/seo-copy-input.md 草案；CTA 沿用 pricing/cta-and-entitlement.md；失败提示与非官方声明沿用 compliance/claims-restrictions.md §3；禁词扫描见 copy/claims-scan.md。
- 约束落实：
  - 免费与支付：不写价格、套餐、升级或 /pricing；无购买或结账文案；不承诺次数。
  - 禁词：公开文案未出现 best、official、free forever、unlimited、AI-powered；不冒充 Azgaar 或 Inkarnate，页脚保留非官方声明。
  - 域名与邮箱：未编造域名或邮箱；公开文案无邮箱。
  - 法律页：保留 DRAFT，05 未改写法律正文。
  - 不写公司法定名称，不写具名管辖法律。

## 质量门槛自检
- 通过项：Headline 结果导向；CTA 是动词+结果；FAQ 首句直答；禁用空泛 AI 味词；5 秒内知道 What/Who/Why/CTA；页面文案可直接给设计排版；禁词扫描完成；JSON-LD 可解析；上游文件校验和未变。
- 未通过项：中控独立复核待进行；“no signup”“no watermark” 待实现后核实；域名与法律页定稿待确认。

## 风险分级
- P0：域名未提供，正式上线前必须有域名；部署、公开发布未授权。不阻断本文案草案。
- P1：主词为 C_WATCH 稳定老词，差异化没有证据，文案不宣称差异化或排名。
- P1：若实现后存在登录或下载水印，“no signup”“no watermark” 会与实际不符，须回到 05 修改。
- P1：法律页 DRAFT 若被当成可发布文本上线，会违反 04 要求。
- P2：地图类型、风格、尺寸选项文字待确认后补；applicationCategory 待 SEO 复核；目标市场默认值待确认。

## 给下一阶段的最小必要信息
- 下一阶段：由中控独立复核本 05 文案草案后，决定是否派 06 design。本阶段未进入设计、实现或上线，未派下游。
- 必须读取：copy/seo-copy-freeze.md、copy/landing-copy.md、copy/faq-schema.md、copy/cta-copy.md、copy/claims-scan.md、prd/visual-style-brief.md、compliance/claims-restrictions.md、compliance/legal-route-contract.md。
- 不能改动：冻结的 title、meta、H1/H2、FAQ、CTA；主词 Fantasy Map Generator；C_WATCH；NO_CLEAN_NEW_WORD_TODAY；支付保持关闭；法律页 DRAFT；公开联系邮箱只能是站点自己的 hello@域名，域名未定前不写邮箱。
- 启动 Prompt：请加载 site-design-student，读取 /workspace/fantasy-map-generator/copy/ 下已冻结文案与 prd/、compliance/ 草案，在保留主词 Fantasy Map Generator、C_WATCH 与 NO_CLEAN_NEW_WORD_TODAY 的前提下做 06 design；不要改写冻结文案；不要编造域名、邮箱、评价或素材来源；不要部署、推送、绑域名或公开发布。

## 验收清单与下游交接
- 验收清单：见上文“质量门槛自检”。
- 下游交接：见上文“给下一阶段的最小必要信息”。

[NEEDS_REVIEW]
