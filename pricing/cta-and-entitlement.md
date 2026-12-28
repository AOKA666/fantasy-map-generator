# 升级/咨询 CTA 与后端 entitlement 字段建议 — Fantasy Map Generator（03-pricing 草案）

状态：[NEEDS_REVIEW]。不是 Pricing Gate 通过，不是上线授权。
主词 Fantasy Map Generator；C_WATCH；NO_CLEAN_NEW_WORD_TODAY。

## 1. CTA

| 位置 | CTA | 行为 | 说明 |
|---|---|---|---|
| 首页工具区 | Download PNG | 下载当前地图 PNG，无水印，无注册、无付费、无积分拦截 | 主 CTA，免费 |
| 首页工具区 | New map | 重新生成 | 次 CTA，免费 |
| 首页工具区 | Generate / 随机种子 / 复制种子 | 生成或复现 | 免费 |
| Header | How it works、FAQ 锚点 | 页内跳转 | 无定价、无登录入口 |
| Footer | Privacy、Terms、Contact | 跳转信任页 | /contact 域名确定后才放站点自己的 hello@[DOMAIN] |

不提供的 CTA：

- 升级、Upgrade、Go Pro、Subscribe、Buy credits、Checkout。
- 咨询购买、申请开通、Waitlist 付费档。
- 登录、注册。

原因：只有免费范围；支付关闭；Route Contract 禁止 /pricing、/login、/signup、/checkout、/account。

## 2. 后端 entitlement 字段建议

MVP 无业务 API、无账户、无服务端存储（prd/data-contract.md §4–§5）。因此 entitlement **不需要服务端实现**。以下是给前后端的配置口径，用来防止后续阶段误加付费逻辑。若实现为静态配置，建议只读常量：

| 字段 | 建议值 | 说明 |
|---|---|---|
| `payments_enabled` | `false` | 支付关闭，除非 Lock 另行授权 |
| `plan` | `"free"` | 唯一档 |
| `paid_entitlements` | `[]` | 没有付费权益 |
| `requires_account` | `false` | 免注册 |
| `requires_payment_for_download` | `false` | 下载无付费拦截 |
| `credits_enabled` | `false` | 无积分 |
| `watermark_on_download` | `false` | 下载无水印 |
| `download_formats` | `["png"]`（SVG 为 P1） | Data Contract §3 |
| `checkout_routes` | `[]` | 不存在 /pricing、/checkout |
| `pricing_page_enabled` | `false` | 不建公开价格页 |

- 不需要用户表、订单表、订阅表、积分表。
- 不需要支付服务商密钥。若未来接入，密钥只写变量名，且须 Lock 授权并重新评估。
- 不记录个人身份信息。

## 3. 给 QA 的验证点

| 编号 | 检查 | 通过标准 |
|---|---|---|
| P-QA1 | 全站查找 pricing / upgrade / pro / subscribe / checkout / credits / login / signup | 没有这些入口或按钮 |
| P-QA2 | 访问 /pricing、/checkout、/login、/signup、/account | 返回真实 404 |
| P-QA3 | 下载 PNG | 无注册、无付费、无积分拦截；文件无水印 |
| P-QA4 | 页面文案 | 不出现次数承诺或“无限”类表述；不出现价格 |
| P-QA5 | /contact | 不出现编造邮箱；域名未定前不写邮箱 |
| P-QA6 | 网络请求 | 没有支付服务商请求 |

这些是建议验证点，不代表已验收。
