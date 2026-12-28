# 合规与基础法律页面交接摘要 — Fantasy Map Generator

## 当前结论
- 状态：[NEEDS_REVIEW]
- 一句话结论：已按 PRD 的浏览器端程序化生成 MVP 写出 04 合规草案：Privacy、Terms、Cookie 口径（并入 Privacy）、Refund 不适用说明、claims 限制、法律页路由合同和 QA 合规验收点。草案待中控独立复核。这不是 Compliance GO，不是上线授权。本文是产品披露核查，不是律师意见。
- 主词仍是 Fantasy Map Generator。保留 C_WATCH 和 NO_CLEAN_NEW_WORD_TODAY。

## 输入来源
- 上游阶段：02 PRD（中控接受为执行草案，DONE_FOR_PIPELINE，不是 PRD Gate 通过）。03 pricing 并行；写作开始时未见 pricing 产物，之后 pricing/ 产出并经中控复核为定价草案，结论继续免费、不设付费档、支付关闭，与本草案 Refund 不适用一致。
- 关键材料：project-control.md；prd/midctrl-review.md；prd/prd-v1.md；prd/prd-handoff-zh.md；prd/route-contract.md；prd/data-contract.md；prd/asset-inventory.md；prd/page-matrix.md；prd/seo-copy-input.md；prd/visual-style-brief.md；research/midctrl-review.md；research/serp-competitor-summary.md；research/evidence/competitors/competitor-notes.md。
- 待确认项：
  - 域名未提供 [BLOCKED：仅阻断正式上线与公开邮箱填写]。
  - 托管方、请求日志字段与保留期 [待确认]。
  - 分析工具未选定、未接入 [待确认]。
  - 地名词表、字体、图标、纹理许可 [待确认]；Azgaar 许可证 NOASSERTION，不能假定可复用。
  - 字体、图标是否自托管 [待确认]。
  - localStorage 记住设置、分享链接为 P1，是否实现 [待确认]。
  - 目标市场 US / English 为默认 [待确认]。

## 本阶段交付物
- 文件/链接：/workspace/fantasy-map-generator/compliance/ 下 compliance-report.md、privacy.md、terms.md、cookie-policy.md、refund-policy.md、claims-restrictions.md、legal-route-contract.md、qa-compliance-checklist.md、compliance-handoff-zh.md。
- 核心判断：
  - 数据：生成输入、生成结果和下载都在浏览器内完成；不上传用户地图；无账户、无支付数据；无 AI 请求。托管日志、分析、第三方字体 CDN 均未定，按类别披露并标待确认，未写成已接入。
  - Privacy / Terms：英文草稿，保留 DRAFT；联系方式写“[本站 hello@ 地址待域名确定后填写]”；不写公司法定名称，不写具名管辖法律；Terms 含非官方声明与可接受使用。
  - Cookie：不设独立 /cookies 页，口径并入 Privacy §4。理由：PRD 未写 Cookie，无账户，支付关闭，分析未选定。
  - Refund：不适用，不设 /refund，不写退款政策。理由：支付关闭，无购买。
  - /contact：沿用 PRD 保留，域名确定前不显示邮箱。
  - claims：禁用 best、official、free forever、unlimited、guaranteed、AI-powered、open source、绝对隐私说法、无证据的用户数；commercial use / you own every map 暂不使用，标 [NEEDS_REVIEW]；不冒充 Azgaar 或 Inkarnate。
- 证据：PRD Data Contract、Route Contract、素材清单与 NOT-DO；调研竞品记录中 Azgaar 许可证 NOASSERTION。

## 质量门槛自检
- 通过项：声明非法律意见；列出第三方服务及状态；有联系方式占位且无编造邮箱；未承诺未实现能力；法律页草稿与 PRD 数据合同一致；素材/IP 有来源政策与非官方声明。
- 未通过项：footer/legal route 不 404 需实现后验证；素材许可、托管日志、分析工具待确认；中控复核待进行。

## 风险分级
- P0：域名未提供，正式上线前必须有域名；上线、部署、公开发布未授权。不阻断本草案。
- P1：地名词表、字体、图标许可未确认，许可未确认的素材不得上线；Azgaar 代码不可假定可复用；托管日志口径未定；分析若接入而 Privacy 未更新会披露不一致；P1 本地存储或分享链接实现后须核对条件披露；品牌混淆风险；free 类表述须与 03 pricing 一致。
- P2：法律页 Last updated 待定稿填写；纹理与装饰元素来源记录；目标市场默认值待确认；以后若加广告、账户、支付或 AI 须重评。

## 给下一阶段的最小必要信息
- 下一阶段：中控独立复核本草案后，供 05 copy 冻结文案、06 design、07/08 工程落地；实现后做 04 合规复核，结果供 09 QA。
- 必须读取：compliance/claims-restrictions.md、compliance/legal-route-contract.md、compliance/privacy.md、compliance/terms.md、compliance/qa-compliance-checklist.md。
- 不能改动：主词 Fantasy Map Generator；C_WATCH；NO_CLEAN_NEW_WORD_TODAY；支付保持关闭；公开邮箱只能是站点自己的 hello@域名；research/ 与 prd/ 已有文件。
- 启动 Prompt：请读取 /workspace/fantasy-map-generator/compliance/ 下合规草案，在保留主词 Fantasy Map Generator、C_WATCH 与 NO_CLEAN_NEW_WORD_TODAY 的前提下执行下一阶段；遵守 claims 限制与法律页路由合同；不要编造域名或邮箱；不要部署、推送、绑域名或公开发布。

[NEEDS_REVIEW]
