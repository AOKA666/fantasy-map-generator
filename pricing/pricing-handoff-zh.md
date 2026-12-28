# 定价与商业模型校准交接摘要 — Fantasy Map Generator

## 当前结论
- 状态：[NEEDS_REVIEW]
- 一句话结论：继续免费。MVP 只提供免费范围，不设 Pro / Business / Lifetime 或咨询档，不写任何付费价格，不建公开价格页（Route Contract 禁止 /pricing），支付保持关闭。主词仍是 Fantasy Map Generator；机会分级保持 C_WATCH，当天结论保持 NO_CLEAN_NEW_WORD_TODAY，不是 BUILD_NOW。本草案待中控独立复核，不是 Pricing Gate 通过，不是上线授权。

## 输入来源
- 上游阶段：02 PRD，中控接受为执行草案（DONE_FOR_PIPELINE），不是 PRD Gate 通过。01 research 为 DONE_FOR_PIPELINE，C_WATCH。
- 关键材料：
  - /workspace/fantasy-map-generator/project-control.md
  - /workspace/fantasy-map-generator/prd/midctrl-review.md
  - /workspace/fantasy-map-generator/prd/prd-v1.md
  - /workspace/fantasy-map-generator/prd/prd-handoff-zh.md
  - /workspace/fantasy-map-generator/prd/route-contract.md
  - /workspace/fantasy-map-generator/prd/data-contract.md
  - /workspace/fantasy-map-generator/prd/page-matrix.md
  - /workspace/fantasy-map-generator/research/midctrl-review.md
  - /workspace/fantasy-map-generator/research/serp-competitor-summary.md
  - /workspace/fantasy-map-generator/research/evidence/competitors/competitor-notes.md
  - /workspace/fantasy-map-generator/research/evidence/metrics/spyfu-notes.md
- 待确认项：
  - 主 ICP 付费意愿没有证据 [待确认]。
  - 托管、带宽、分析、字体/地名/图标许可成本没有账单证据 [待确认]。单位成本 [待确认]。
  - 预估 DAU / 使用次数没有证据 [待确认]。SpyFu Monthly Volume 14,600 是第三方估算，不是 Semrush，也不是本站流量。
  - 下载尺寸像素未定，影响单次下载体积 [待确认]。
  - 域名未提供 [BLOCKED：仅阻断正式上线]。不编造域名或 hello@ 邮箱。

## 本阶段交付物
- 文件/链接：
  - /workspace/fantasy-map-generator/pricing/pricing-report.md
  - /workspace/fantasy-map-generator/pricing/cost-assumptions.md
  - /workspace/fantasy-map-generator/pricing/plan-matrix.md
  - /workspace/fantasy-map-generator/pricing/cta-and-entitlement.md
  - /workspace/fantasy-map-generator/pricing/pricing-handoff-zh.md
  - /workspace/fantasy-map-generator/pricing/input-hashes-before.sha256
- 核心判断：
  - 免费范围：打开即用、免注册；生成奇幻世界地图、New map、种子复现；少量地图类型、风格、尺寸选项；下载 PNG 无水印（SVG 为 P1）；无付费墙、无积分、无注册拦截；桌面与手机可用；无账户、无云端历史、无公开 API。免费范围就是 PRD 的完整 MVP，免费用户能体验核心价值。对外不承诺次数。
  - 为什么现在不收费：PRD MVP 要求免注册、免费、无付费墙、无积分，NOT-DO 禁止支付、订阅、积分、定价页结账；支付保持关闭，除非 Lock 另行授权；主 ICP 付费意愿没有证据；达到最低能力的直接竞品 Azgaar 与 fantasymapgenerators.com 都免费，收费会低于竞品最低能力中的免费要求；SpyFu 显示 $0.00（不是 Semrush），付费点击价值弱；差异化只是假设；Route Contract 禁止 /pricing 与 /checkout。
  - 竞品价格锚点：Inkarnate 年付 Base $29.99、Creator $39.99、Studio $79.99，免费档 3 Maps、Personal Use；FantasyGen 积分包 $4.9/10、$6.9/50、$19.9/150、$59.9/800，Basic $8/month、Pro $24/month（按年计费展示），新账户 1 张免费标准分辨率地图加 1 次免费编辑。两者分别是需账户的编辑器和 AI 生成，不是本站的一键程序生成，不能当成本站定价依据。来源：research/serp-competitor-summary.md、research/evidence/competitors/competitor-notes.md。
  - 成本：PRD 假设生成在浏览器本地程序化完成，不调用付费 AI，因此单次生成没有外部 API 调用。这是产品假设，不是账单。托管、带宽等实际成本 [待确认]。收入为 0，不计算盈亏平衡。
  - CTA：主 CTA 为 Download PNG，次 CTA 为 New map，均免费。没有升级、购买、订阅、积分或咨询购买 CTA。/contact 只用于联系站点。
  - entitlement：payments_enabled=false，plan="free"，paid_entitlements=[]，requires_account=false，requires_payment_for_download=false，credits_enabled=false，watermark_on_download=false，pricing_page_enabled=false。MVP 无业务 API，不需要服务端实现，也不需要支付密钥。
- 证据：竞品免费额度与价格来自调研保存的竞品记录；CPC 来自 spyfu-notes.md 与 research/midctrl-review.md。本阶段未重新打开竞品页面，未生成、注册或购买。

## 风险分级
- P0：无。本阶段没有支付、部署、绑域名或公开发布动作。域名未提供只阻断正式上线。
- P1：下游若为了凑套餐加上 Pro、价格页或升级按钮，会违反 PRD NOT-DO 和 Route Contract，并低于竞品最低能力的免费要求。
- P1：若把 Inkarnate 或 FantasyGen 的价格当成本站可收费依据，或把 SpyFu 写成 Semrush、把 SpyFu 搜索量当成本站流量，会误导判断。
- P2：托管与带宽成本无账单证据；下载尺寸未定。若未来改为服务端生成或接入 AI，需重新做定价。

## 给下一阶段的最小必要信息
- 下一阶段：由中控独立复核本定价草案。04 compliance 由合规法务并行处理，本阶段未做合规。05 文案及之后须等中控验收。
- 必须读取：pricing/pricing-report.md、pricing/plan-matrix.md、pricing/cta-and-entitlement.md、pricing/cost-assumptions.md、prd/route-contract.md、prd/data-contract.md。
- 不能改动：主词 Fantasy Map Generator；C_WATCH；NO_CLEAN_NEW_WORD_TODAY；research/ 与 prd/ 已有文件；支付保持关闭；不建 /pricing；不虚构 Pro / Lifetime 价格；公开联系邮箱只能是站点自己的 hello@域名，域名未定前不写邮箱。
- 启动 Prompt：请加载对应阶段 skill，读取 /workspace/fantasy-map-generator/pricing/ 与 prd/ 下的草案和合同，在保留主词 Fantasy Map Generator、C_WATCH、NO_CLEAN_NEW_WORD_TODAY 的前提下执行；站点继续免费，不写价格、升级按钮或 /pricing；不要编造域名、邮箱、价格、成本或收入；不要部署、推送、绑域名或公开发布。

[NEEDS_REVIEW]
