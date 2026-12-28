# Claims 限制与禁用表达 — Fantasy Map Generator（04 合规草案）

状态：[NEEDS_REVIEW]。产品披露核查，不是律师意见，不是 Compliance GO。保留 **C_WATCH / NO_CLEAN_NEW_WORD_TODAY**。
域名未提供，不写邮箱。英文为口径方向，不是冻结文案。

## 1. 通用高风险表达

| 表达 | 处理 | 原因 |
|---|---|---|
| best / #1 / top / most realistic / the ultimate | 禁用 | 不可证明；FAQ 不回答 “What is the best fantasy map generator?” 时自称最佳 |
| official / officially / endorsed by / partner of | 禁用 | 本站与任何竞品或品牌无关联 |
| guaranteed / 100% unique / every map is unique | 禁用或需证据 | 程序化生成可能重复或相似，未验证 |
| unlimited / unlimited free / free forever / no limits / forever | 禁用 | 竞品自称用语，不作本站承诺；长期可用性不能保证 |
| free | 可用，但须与实际一致，并与 03 pricing 结论一致；不与 forever / unlimited 连用 | PRD MVP 免费、无付费墙 |
| no signup / no account | 仅在实现确实无登录时可用 | PRD MVP 无账户，实现后核实 |
| no watermark | 仅在下载文件实测无水印后可用 | PRD 要求无水印，实现后核实 |
| instant / in seconds | 需实测证据 | 未测 |
| open source / open-source | 禁用，除非 Lock 决定开源并给出许可证 | 未决定开源 |
| AI-powered / AI generated / AI map | 禁用（MVP） | MVP 不接入 AI 图像生成 |
| private / never tracked / no data collected / 100% secure / GDPR compliant / CCPA compliant | 禁用 | 托管日志可能处理技术请求数据；不下合规法律结论 |
| 用户数、下载量、评分、奖项、用户评价 | 禁用，除非有真实证据 | 没有证据 |
| commercial use allowed / royalty-free / you own every map / copyright-free | 暂不使用 [NEEDS_REVIEW] | 涉及权利归属，本文不下法律结论；字体、地名词表许可未确认 |

## 2. 项目特定禁用与方向

| 类别 | 禁用 | 可用方向（非冻结文案） |
|---|---|---|
| 品牌冒充 | 在 title、H1、meta、logo、域名展示或正文中把 Azgaar、Inkarnate 当作本站名称；“Azgaar alternative” 类标题关键词；模仿竞品 logo 或界面到可被认作同一产品 | 页脚非官方声明：“Not affiliated with Azgaar's Fantasy Map Generator or Inkarnate.” |
| 竞品内容 | 使用竞品截图、竞品生成的地图、竞品文案原句（如 “Free forever — No credits, no trials and no paywalls, ever.”） | 使用本站自己生成的地图作示意 |
| 主词 | 把观察池窄词（fantasy city map generator、fantasy world map generator、fantasy map maker、fantasy map creator、dnd map generator）写成页面主词或独立落地页 | 主词只用 Fantasy Map Generator |
| 功能夸大 | 宣称完整编辑器、城市地图、地下城地图、国家/文化模拟、SVG 下载（SVG 为 P1，未实现前不写）、分享链接（P1，未实现前不写）、云端保存 | 只写已实现的生成、换种子、类型/风格/尺寸、PNG 下载 |
| 本地处理 | “nothing ever leaves your browser” 之类绝对说法 | “Maps are generated in your browser.” 托管请求数据按 Privacy 披露 |
| 付费 | 价格、套餐、订阅、积分、退款、升级 Pro | 不写（支付保持关闭） |
| 次数 | 承诺生成或下载次数，如 “unlimited maps”、“no daily limits” | 不承诺次数（03 pricing：对外不承诺次数） |
| 机会分级 | 把 C_WATCH 写成新风口、BUILD_NOW、热门趋势 | 内部保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY |

## 3. 必须出现的披露（英文方向，供 05 文案落地）

- 页脚非官方声明：“Not affiliated with Azgaar's Fantasy Map Generator or Inkarnate.”
- 页脚链接：Privacy、Terms、Contact（/contact 在域名确定前不显示邮箱）。
- 生成失败或浏览器不支持时：“Sorry, the map could not be generated in this browser. Please try again or use a different browser.”（不显示空白或占位图冒充结果）
- 若实现分享链接（P1）：“Anyone with this link can open the same map and see its settings.”

## 4. 联系方式

- 公开联系邮箱只能是站点自己的 hello@域名。
- 域名未定前：页面不显示邮箱，也不显示占位邮箱；内部草稿用 “[本站 hello@ 地址待域名确定后填写]”。
- 不用 Gmail 或其他个人邮箱，不用 privacy@ / support@ 等其他前缀。
- 不写公司法定名称，不写具名管辖法律。
