# 定价与商业模型校准 — 定价报告草案 — Fantasy Map Generator

## 1. 基本信息

- 项目：fantasy-map-generator
- 主词：Fantasy Map Generator（Lock 指定，不替换）
- 域名/候选域名：未提供。本文用 `[DOMAIN]` 占位，不代表已有域名。不编造域名，不编造 hello@ 邮箱。
- 目标市场：US / English（默认，[待确认]）
- 当前阶段：03-pricing（定价草案）
- 执行人/Agent：调研与产品
- 日期：2026-12-28 Asia/Shanghai
- 状态：**[NEEDS_REVIEW]**。这是交中控独立复核的草案，**不是 Pricing Gate 通过，不是上线授权**。
- 机会分级（必须保留）：**C_WATCH**；当天结论 **NO_CLEAN_NEW_WORD_TODAY**。不是 BUILD_NOW，不是新风口。
- 上游状态：02 PRD 已被中控接受为执行草案（DONE_FOR_PIPELINE），**不是 PRD Gate 通过**。

## 2. 上游输入

- 输入文件：
  - `/workspace/fantasy-map-generator/project-control.md`
  - `/workspace/fantasy-map-generator/prd/midctrl-review.md`
  - `/workspace/fantasy-map-generator/prd/prd-v1.md`
  - `/workspace/fantasy-map-generator/prd/prd-handoff-zh.md`
  - `/workspace/fantasy-map-generator/prd/route-contract.md`
  - `/workspace/fantasy-map-generator/prd/data-contract.md`
  - `/workspace/fantasy-map-generator/prd/page-matrix.md`
  - `/workspace/fantasy-map-generator/research/midctrl-review.md`
  - `/workspace/fantasy-map-generator/research/serp-competitor-summary.md`
  - `/workspace/fantasy-map-generator/research/evidence/competitors/competitor-notes.md`
  - `/workspace/fantasy-map-generator/research/evidence/metrics/spyfu-notes.md`
  - `/workspace/fantasy-map-generator/research/opportunity-report.md`
- 关键约束（来自上游，原样保留）：
  - PRD MVP 第 5 条：免注册、免费、无付费墙、无积分。
  - PRD NOT-DO：不做支付、订阅、积分、定价页结账。支付保持关闭。
  - Route Contract 禁止出现的路由：/pricing、/login、/signup、/checkout、/account。
  - Data Contract：下载 PNG 无水印；拦截为无注册、无付费、无积分；MVP 无业务 API；不接入 AI 图像生成 API。
  - 项目板：支付保持关闭，除非 Lock 另行授权。
- 关键假设：
  - PRD 假设生成在浏览器本地用程序化算法完成，不调用付费 AI 或地图 API。**这是产品假设，不是成本账单。**
- 缺失信息：
  - 主 ICP（奇幻小说/故事作者）付费意愿没有证据 [待确认]。
  - 托管、带宽、域名、字体/素材许可等实际成本没有账单证据 [待确认]。
  - 预估 DAU / 使用次数没有证据 [待确认]。SpyFu Monthly Volume 14,600 是第三方估算，不是 Semrush，也不是本站流量，不能当作用量。
  - 域名未提供 [BLOCKED：仅阻断正式上线，不阻断本定价草案]。
  - 支付服务商与费率：支付关闭，本阶段不选、不接 [不适用]。

## 3. 本阶段结论

- 结论一句话：**继续免费。MVP 只提供免费范围，不设付费档，不写 Pro / Lifetime 价格，不建公开价格页，支付保持关闭。**
- 免费范围：见第 6 节与 `plan-matrix.md`。核心是：浏览器内生成奇幻世界地图、重新生成、种子复现、少量类型/风格/尺寸选项、下载 PNG 无水印，免注册、无付费墙、无积分。
- 为什么现在不收费：见第 7 节。
- 证据：竞品价格与免费额度见第 4 节；成本见第 5 节。
- 风险：见第 10 节。

## 4. 竞品锚点（竞品定价表）

只引用调研已保存的证据，本阶段没有重新打开竞品页面，也没有生成、注册或购买。

| 竞品 | 类型 | 免费范围 / 额度（原文或调研记录） | 价格（调研记录） | 与本站关系 | 来源 |
|---|---|---|---|---|---|
| Azgaar's Fantasy Map Generator | 程序生成，可编辑世界地图 | 页面描述称 free web application；欢迎框 “You may use maps as they are, edit them or even create a new map from scratch.”；未见注册要求；有 Patreon | 无定价页 | 直接竞品，已达到最低能力 | research/serp-competitor-summary.md；research/evidence/competitors/competitor-notes.md §1 |
| fantasymapgenerators.com | 程序生成，一键手绘风，已对准主词 | “FREE · INSTANT · NO SIGNUP · NO AI”；“Free forever — No credits, no trials and no paywalls, ever.”；no watermark | 页面自称免费 | 直接竞品，已达到最低能力 | research/serp-competitor-summary.md；competitor-notes.md §2 |
| Inkarnate | 手绘/贴纸式编辑器，需账户 | “Free to start. No credit card required.” Hobby Free：787 HD Art Assets，2K Export，Personal Use，3 Maps，无商业授权 | 年付 Base $29.99，Creator $39.99，Studio $79.99 | 替代方案（编辑器），不是一键生成 | research/serp-competitor-summary.md；competitor-notes.md §3 |
| FantasyGen | AI 文本生成地图 | 定价 FAQ：“A new account gets 1 free map at standard resolution plus 1 free edit of that map, with no credit card required. The free trial is limited to one account per device.” | 积分包 $4.9/10、$6.9/50、$19.9/150、$59.9/800；Basic $8/month、Pro $24/month，按年计费展示 | 替代方案（AI 生成），PRD 明确 MVP 不做 AI 生成 | research/serp-competitor-summary.md；competitor-notes.md §4 |
| Mapgen4 | 程序模拟地形 | “Everything you create with it is yours to do with as you please.”；未见注册 | 无 | 替代方案 | competitor-notes.md §5 |
| donjon Fantasy World Generator | 程序生成 | 页面没有免费或额度说明 | 有捐赠入口（Buy Me a Coffee / Patreon） | 替代方案 | competitor-notes.md §6 |
| Ziva | 程序生成，三步向导 | FAQ 称浏览器内运行、无账户、无 AI；工具页没有数字免费上限 | 调研明确不采用 Ziva 平台套餐价作为地图工具额度 | 替代方案 | competitor-notes.md §7 |
| World Orogen | 程序世界工具 | “Free and open source”；“No account, no install, you own every map you make.” | 无 | 替代方案 | competitor-notes.md §8 |

锚点解读：

1. **与本站同一任务的直接竞品（Azgaar、fantasymapgenerators.com）都是免费的**，fantasymapgenerators.com 还明确写了免注册、无水印、无积分、无付费墙。这正是调研给出的竞品最低能力：浏览器里一键或少步骤生成一张可下载的奇幻世界地图，免注册、无水印。
2. 有价格的两个竞品是**不同产品形态**：Inkarnate 是需账户的编辑器，按年付订阅；FantasyGen 是 AI 生成，按积分或订阅。它们的价格**不能**当作本站一键程序生成工具的定价依据，也不能证明本站主 ICP 愿意付费。
3. 付费点击价值：SpyFu 种子页 Google Provided Data 区块显示 $0.00 和 Monthly Cost $0.00，抽取文本没有单独的 Cost Per Click 标签。**这是 SpyFu 估算，不是 Semrush。** 调研据此记为付费点击价值弱。来源：research/evidence/metrics/spyfu-notes.md；research/midctrl-review.md；research/opportunity-report.md。
4. 手动成本（手绘、请人绘制）没有价格证据，不估算。

## 5. 成本模型（摘要）

详见 `cost-assumptions.md`。

- 单次生成的外部 API 成本：在 PRD 的产品假设下（浏览器本地程序化生成，不调用付费 AI 或地图 API），为 0 外部 API 调用。**这是假设，不是账单。**
- 单位成本（每次访问 / 每次生成分摊的托管与带宽成本）：**[待确认]**。没有托管账单、没有带宽用量、没有本站流量数据，无法计算。
- 免费用户日成本、付费用户月成本：免费用户日成本 [待确认]；没有付费用户，付费用户月成本不适用。
- 盈亏平衡：**不算**。收入为 0（支付关闭），成本无证据，任何盈亏平衡数字都会是编造。
- 滥用风险：生成在用户浏览器里完成，服务端不承担生成计算；主要成本风险是静态资源带宽，以及未来若接入服务端生成或 AI 时的按次成本。MVP 无业务 API，不上传地图。

## 6. 免费范围

| 项目 | MVP 免费范围 | 依据 |
|---|---|---|
| 访问 | 打开即用，免注册、无登录 | PRD MVP 5；CM4 |
| 生成 | 生成奇幻世界地图；New map / 重新生成；输入或复制种子复现 | PRD MVP 1–2；T1–T3 |
| 选项 | 少量地图类型、风格预设、输出尺寸（standard / large，像素 [待确认]） | PRD MVP 3；Data Contract |
| 下载 | PNG，无水印；SVG 为 P1 | PRD MVP 4；Data Contract §3；T5 |
| 付费拦截 | 无付费墙、无积分、无注册墙 | PRD MVP 5；Data Contract §3 |
| 设备 | 桌面与手机浏览器 | PRD MVP 6；T6 |
| 账户 / 云端 | 无账户、无云端地图库 | PRD NOT-DO |
| 次数 | 不设账户次数或积分。生成在用户浏览器本地完成，本站不按次计费。对外文案不承诺次数，不写“次数不限”一类表述 | PRD 假设；Data Contract §5 |

免费范围就是 PRD 定义的 MVP 全部能力。免费用户能完整体验核心价值（生成并下载一张可用的奇幻世界地图），没有被截断的付费功能。

## 7. 为什么现在不收费

1. **上游合同要求免费。** PRD MVP 写明免注册、免费、无付费墙、无积分；NOT-DO 写明不做支付、订阅、积分、定价页结账。
2. **支付保持关闭。** 项目板写明支付保持关闭，除非 Lock 另行授权。本阶段不设计收款，不接入支付。
3. **没有付费意愿证据。** PRD 写明没有证据表明主 ICP 愿意付费。
4. **直接竞品免费。** 达到最低能力的 Azgaar 和 fantasymapgenerators.com 都免费；若本站对同样的一键生成下载收费，会低于竞品最低能力 CM6（免费）。
5. **付费点击价值弱。** SpyFu 显示 $0.00（不是 Semrush）。
6. **没有可收费的差异化。** PRD 写明差异化全部是假设，没有用户证据。
7. **路由不允许价格页。** Route Contract 禁止 /pricing、/checkout。
8. **机会分级是 C_WATCH。** 定价结论不改变 C_WATCH，也不构成 BUILD_NOW。

因此不为了凑套餐编造 Pro、Lifetime 或咨询价格。

## 8. 套餐设计

- 只有一档：**免费**。详见 `plan-matrix.md`。
- 不设 Pro、Business、Lifetime。
- 不设咨询型套餐或人工开通。没有证据表明存在这类需求。
- 未来若要考虑收费，前置条件见 `plan-matrix.md` 的“未来重新评估条件”。这些条件目前都不满足。

## 9. 转化口径与 CTA

详见 `cta-and-entitlement.md`。

- 主 CTA：Download PNG（免费下载）。次 CTA：New map。
- 没有升级 CTA、没有购买按钮、没有订阅、没有积分购买、没有咨询购买。
- /contact 只用于联系站点；域名确定后才放站点自己的 hello@[DOMAIN]，域名未定前不写邮箱。它不是销售或咨询开通入口。

## 10. 风险

- P0：无。本阶段没有支付、部署、域名或公开发布动作。域名未提供只阻断正式上线。
- P1：若下游为了“有套餐”加上 Pro、价格页或升级按钮，会违反 PRD NOT-DO 和 Route Contract，并低于竞品最低能力的免费要求。
- P1：若把 Inkarnate 或 FantasyGen 的价格当成本站可收费的依据，会混淆编辑器/AI 产品与一键程序生成工具。
- P1：若把 SpyFu 数字写成 Semrush，或把 SpyFu Monthly Volume 当成本站流量来估算成本，会误导判断。
- P2：托管与带宽成本无账单证据；下载尺寸像素未定，影响单次下载体积 [待确认]。
- P2：若未来改成服务端生成或接入 AI，成本结构改变，需要重新做定价。

## 11. 交付物

- `pricing-report.md`（本文件）
- `cost-assumptions.md`（成本假设表）
- `plan-matrix.md`（套餐矩阵：只有免费范围）
- `cta-and-entitlement.md`（CTA 与后端 entitlement 字段建议）
- `pricing-handoff-zh.md`（交接摘要）
- `input-hashes-before.sha256`（开始前 research/、prd/、project-control.md 的 sha256）

## 12. 验收清单

- [x] 必须有竞品定价表（第 4 节）
- [x] 必须有单位成本（第 5 节与 cost-assumptions.md；数值无证据，标 [待确认]，未编造）
- [x] 必须有 Pro 额度上限：本草案不设 Pro，因此没有 Pro 额度；未虚构 Pro 额度或价格
- [x] 不得出现次数不限类承诺：本站不承诺次数；竞品原文中的数量表述未照抄
- [x] 价格有竞品锚点和成本依据：锚点有来源；成本依据不足处标 [待确认]
- [x] 免费额度能体验价值但不亏穿：免费范围覆盖完整 MVP；“不亏穿”无法用账单验证，成本 [待确认]
- [x] 没有“无限”或承诺过度
- [x] CTA 与真实开通路径一致：只有免费下载，没有购买路径
- [x] 主词未替换；C_WATCH 与 NO_CLEAN_NEW_WORD_TODAY 保留
- [x] 支付保持关闭；没有 /pricing
- [x] 没有编造域名、邮箱、价格、成本、转化率或收入
- [ ] 中控独立复核（待进行）

## 13. 下游交接

- 给下游 Skill：由中控独立复核本草案后决定。04 compliance 由合规法务并行处理，本阶段未做合规。
- 下游必须读取：本文件、plan-matrix.md、cta-and-entitlement.md、cost-assumptions.md、pricing-handoff-zh.md、prd/route-contract.md、prd/data-contract.md。
- 下游不能改动：主词 Fantasy Map Generator；C_WATCH；NO_CLEAN_NEW_WORD_TODAY；research/ 与 prd/ 已有文件；支付保持关闭；不建 /pricing。
- 下游启动 Prompt：见 pricing-handoff-zh.md。
