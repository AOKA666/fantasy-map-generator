# 合规评估报告 — Fantasy Map Generator（04 compliance 草案）

## 1. 基本信息

- 项目：fantasy-map-generator
- 主词：Fantasy Map Generator（Lock 指定，不替换）
- 机会分级：保留 **C_WATCH**；当天结论保留 **NO_CLEAN_NEW_WORD_TODAY**。不是 BUILD_NOW，不是新风口。
- 域名/候选域名：未提供。本文用 `[DOMAIN]` 占位，不代表已有域名。不编造域名，不编造邮箱。
- 目标市场：US / English（默认，[待确认]；调研记录 SERP 地理为 IP 推断）
- 当前阶段：04-compliance（草案）
- 执行人/Agent：合规法务
- 日期：2026-12-28 Asia/Shanghai
- 状态：**[NEEDS_REVIEW]**。草案已写完，待中控独立复核。**这不是 Compliance GO，不是上线授权。**
- 声明：本报告及本目录所有法律页草稿是**产品披露核查，不是律师意见**，不下法律结论。

## 2. 上游输入

- 输入文件：
  - /workspace/fantasy-map-generator/project-control.md
  - /workspace/fantasy-map-generator/prd/midctrl-review.md（02 PRD 接受为执行草案，不是 PRD Gate 通过）
  - /workspace/fantasy-map-generator/prd/prd-v1.md
  - /workspace/fantasy-map-generator/prd/prd-handoff-zh.md
  - /workspace/fantasy-map-generator/prd/route-contract.md
  - /workspace/fantasy-map-generator/prd/data-contract.md
  - /workspace/fantasy-map-generator/prd/asset-inventory.md
  - /workspace/fantasy-map-generator/prd/page-matrix.md、seo-copy-input.md、visual-style-brief.md
  - /workspace/fantasy-map-generator/research/midctrl-review.md
  - /workspace/fantasy-map-generator/research/serp-competitor-summary.md
  - /workspace/fantasy-map-generator/research/evidence/competitors/competitor-notes.md
- 03 pricing 与本阶段并行，本阶段开始时 pricing/ 目录尚不存在，未读取定价产物。
  - 补充（2026-12-28 12:00 Asia/Shanghai 之后）：pricing/ 已产出，中控复核 pricing/midctrl-review.md 接受为定价草案，结论“继续免费”，只有免费范围，不设付费档，对外不承诺次数，支付关闭，entitlement 建议 payments_enabled=false。与本草稿的 Refund 不适用、不写价格的口径一致。
- 关键事实（来自 PRD，不改写）：
  - MVP 是浏览器端程序化生成；MVP 无业务 API；不接入 AI 图像生成；不上传用户生成的地图到服务器。
  - 免注册、免费、无付费墙、无积分；下载 PNG 无水印、不强制署名。
  - 支付保持关闭。页面矩阵无 /pricing、登录、结账。
  - 不做账户、登录、云端地图库、社区画廊。
  - 不复制竞品代码、地图、素材或文案；Azgaar 许可证 GitHub API 报 NOASSERTION，不能假定可复用。
  - 不做 Azgaar / Inkarnate 品牌词页面，不冒充这些品牌；页脚有非官方声明草案。
- 缺失信息：
  - 域名未提供 [BLOCKED：仅阻断正式上线与公开邮箱填写，不阻断本草案]。
  - 托管平台、托管日志内容与保留期未定 [待确认]。
  - 分析工具未选定（Data Contract 只列了计划事件）[待确认]。
  - 地名词表、字体、图标、纹理许可未确认 [待确认]。
  - 是否自托管字体、是否加载任何第三方 CDN 资源未定 [待确认]。

## 3. 本阶段结论

- 结论一句话：按 PRD 的浏览器端程序化生成、无账户、无上传、支付关闭的 MVP，写出 Privacy、Terms、Cookie 口径、Refund 不适用说明、claims 限制、法律页路由合同和 QA 合规验收点；草案可供文案与工程落地参考，但域名、托管日志、分析工具和素材许可未定，须中控复核，且不是 Compliance GO。
- 证据：第 2 节所列 PRD 与调研文件。
- 风险：见第 7 节。

## 4. 数据清单（对照 prd/data-contract.md）

| 编号 | 数据 | PRD 依据 | 是否离开浏览器 | 是否个人数据 | 披露位置 | 状态 |
|---|---|---|---|---|---|---|
| D-1 | 生成输入：seed、mapType、style、size、labels | data-contract §1 | 否（浏览器内存） | seed 为 1–32 位字母数字，可能由用户自拟；不要求个人身份信息 | privacy.md §2 | 按 PRD |
| D-2 | 生成结果：画布、features（陆地、海岸线、河流、山脉、标签位置） | data-contract §2 | 否，只在浏览器内存 | 否 | privacy.md §2 | 按 PRD |
| D-3 | 下载 PNG（MVP）/ SVG（P1），文件名 fantasy-map-<seed>.png | data-contract §3 | 保存到用户自己的设备，不经服务器 | 文件名含 seed | privacy.md §2 | 按 PRD |
| D-4 | localStorage 键 `fmg:last-input`，保存最近一次 GeneratorInput | data-contract §4，标为可选 P1 | 否 | 不含个人身份信息 | privacy.md §4 | **条件披露**：只有实现了才适用；实现后复核 |
| D-5 | 分享链接 URL 参数 seed/type/style/size | route-contract 可选状态路由，P1 | 打开链接时 URL 会随请求到达托管方 | seed 可能被用户自拟 | privacy.md §5 | **条件披露**，P1 |
| D-6 | 托管/CDN 请求日志（IP、User-Agent、请求 URL、时间等） | PRD 只写 Cloudflare-first 技术方向，未定托管与日志 | 是（托管基础设施） | IP 等技术数据可能属于个人数据范畴；本文不下法律结论 | privacy.md §3 | [待确认] 托管方、日志字段、保留期 |
| D-7 | 分析事件 map_generated、map_downloaded、seed_copied、generation_failed | data-contract §6，工具选择由后续阶段决定 | 若启用则发往分析服务 | 事件参数含 mapType、style、trigger、format、size；合同未把 seed 列为参数 | privacy.md §6 | [待确认] 未选定工具，**不得写成已接入** |
| D-8 | Cookie | PRD 未写任何 Cookie | [待确认] | [待确认] | cookie-policy.md | 当前无已知第一方 Cookie；托管方安全 Cookie [待确认] |
| D-9 | 字体、图标、纹理文件请求 | asset-inventory A4、A6、A7 | 若从第三方 CDN 加载，请求会到第三方 | 第三方可能看到 IP | privacy.md §7 | [待确认] 建议自托管 |
| D-10 | 用户上传 | PRD：不上传用户地图 | 不适用 | — | privacy.md §2 | MVP 无上传 |
| D-11 | 账户、登录、支付数据 | PRD NOT-DO；支付保持关闭 | 不适用 | — | privacy.md §2、terms.md | MVP 无 |
| D-12 | AI 图像生成请求 | PRD：不接入 | 不适用 | — | privacy.md §2 | MVP 无；未来接入需重评 |
| D-13 | 联系邮件 | 域名确定后的站点 hello@ 地址 | 用户主动发邮件时 | 邮件地址与内容 | privacy.md §9 | 域名未定，邮箱待填 |

## 5. 第三方映射

| 服务 | 是否已接入 | 用途 | 可能收到的数据 | 保留期 | 退出方式 | 状态 |
|---|---|---|---|---|---|---|
| 托管 / CDN 基础设施 | 未部署；Cloudflare-first 只是技术方向 | 交付页面与静态资源、安全防护 | 请求日志中的 IP、User-Agent、URL 等 | [待确认] | 用户无法单独退出基础设施日志；可在 Privacy 中说明 | [待确认] |
| 分析工具 | **未选定、未接入** | 统计生成、下载等事件 | 事件参数（不含个人身份信息，按 Data Contract） | [待确认] | 若使用 Cookie，需评估同意控件 | [待确认] |
| 第三方字体 / 图标 CDN | 未定 | 加载字体或图标 | 请求方 IP 等 | [待确认] | 改为自托管即可避免 | [待确认]，建议自托管 |
| AI 图像生成 API | 不接入（MVP） | — | — | — | — | 未来接入须重评，密钥只写变量名（如 IMAGE_GEN_API_KEY） |
| 支付服务商 | 不接入，支付保持关闭 | — | — | — | — | 未来授权支付须先补披露与 Refund |
| 登录 / 账户服务 | 不做 | — | — | — | — | — |
| 邮件服务 | 未定 | 接收 hello@ 邮件 | 发件人地址与邮件内容 | [待确认] | — | 域名确定后 [待确认] |
| 广告 | PRD 未写广告 | — | — | — | — | 不假定有广告；若以后加广告须重评 |

## 6. 素材 / IP / 来源政策

| 项 | PRD 状态 | 合规要求 | 风险级 |
|---|---|---|---|
| 生成算法 D1 | 本站自行实现 | 不复制 Azgaar 或其他竞品代码；Azgaar 许可证 NOASSERTION，不能假定可复用 | P1（上线前需工程确认来源为自研或许可明确） |
| 地名词表 D2 | 自制音节组合优先；第三方词表许可 [待确认] | 优先自制音节规则；若用第三方词表，须记录来源与许可并确认允许商用和再分发；不得复制竞品地名数据 | P1 |
| 字体 A7 | 许可 [待确认] | 记录字体名称、来源、许可文件；确认允许网页嵌入与把字形渲染进下载图片；建议自托管 | P1 |
| 图标 A6 | 开源图标集需记录许可 [待确认] | 记录图标集、许可与署名要求；或自制 | P1 |
| 纹理 A4 | 自制或许可明确 [待确认] | 自制优先；不用竞品纹理 | P2 |
| 装饰元素 A5、logo A1、favicon A2 | 自制 | 不模仿竞品 logo 到可被认作同一产品 | P2 |
| OG 图 A3、How it works 示意 A8 | 本站自己生成的地图 / 实现后截取 | 不用竞品地图或截图 | P2 |
| 竞品素材 | 不需要 | 不使用竞品截图、地图、logo | P1 |
| 品牌 | 页脚非官方声明 | 不冒充 Azgaar 或 Inkarnate；品牌名不作标题关键词 | P1 |

来源政策：所有进入站点或下载文件的素材与数据必须是本站自制，或有可记录的许可；许可未确认的素材不得进入上线版本。本政策是产品要求，不是法律结论。

## 7. 风险分级

- **P0（上线前必须解决，不阻断本草案）**：
  - 域名未提供。正式上线前必须有域名；公开邮箱只能在域名确定后填写站点自己的 hello@ 地址。
  - 上线、部署、公开发布未授权（项目约束）。
- **P1（需修复、确认或明确披露）**：
  - 地名词表、字体、图标许可未确认；Azgaar 代码不可假定可复用。许可未确认的素材不得上线。
  - 托管方、请求日志字段与保留期未定；Privacy §3 目前只能按类别写。
  - 分析工具未选定；若实现后接入分析而 Privacy 未更新，即披露不一致。
  - 若实现 localStorage（P1）或分享链接（P1），须核对 Privacy §4、§5 条件披露。
  - 品牌混淆：页面不得冒充 Azgaar 或 Inkarnate，页脚须有非官方声明。
  - “free” 类表述须与 03 pricing 结论一致；不得写 free forever / unlimited。
- **P2（可上线后跟进）**：
  - 法律页 Last updated 日期在定稿时填写。
  - 纹理、装饰元素来源记录。
  - 目标市场 US / English 为默认，SERP 地理 [待确认]。
  - 若以后加入广告、账户、支付或 AI 生成，须重新评估。

## 8. Cookie / Refund 决定

- **Cookie**：当前不设独立 /cookies 页。理由：PRD 未写任何 Cookie；无账户；支付关闭；分析工具未选定。Cookie 与本地存储口径并入 Privacy §4。若以后接入分析、广告或非必要 Cookie，再评估独立页与同意控件。详见 cookie-policy.md。
- **Refund**：当前不设独立 /refund 页，也不写退款政策。理由：支付保持关闭，没有购买、订阅或积分，写退款政策会假装存在购买。Terms 中只说明当前不提供付费功能。若 Lock 以后授权支付，须先补 Refund 口径再收费。详见 refund-policy.md。

## 9. 交付物

- compliance-report.md（本文件）
- privacy.md（Privacy Policy 草稿，英文，DRAFT）
- terms.md（Terms of Use 草稿，英文，DRAFT）
- cookie-policy.md（Cookie 口径，并入 Privacy，不独立成页）
- refund-policy.md（Refund 不适用说明）
- claims-restrictions.md（禁用表达 / claims 限制）
- legal-route-contract.md（法律页 route contract）
- qa-compliance-checklist.md（QA 合规验收点）
- compliance-handoff-zh.md（中文交接摘要）

## 10. 验收清单

- [x] 必须声明非法律意见：本报告第 1 节及各法律页草稿均声明
- [x] 必须列第三方服务：第 5 节
- [x] 必须有联系方式占位：Privacy、Terms、Contact 口径均写“本站 hello@ 地址待域名确定后填写”，无具体邮箱
- [x] 不得承诺未实现能力：未写已有账户、支付、分析、AI；条件功能标 P1 / 待确认
- [x] 法律页与实际数据收集一致：按 PRD 数据合同写；未实现项标条件或待确认，实现后复核
- [x] 第三方服务全部披露：已知与计划中的第三方均列出并标状态
- [x] 高风险素材/IP 有免责声明或替代方案：第 6 节来源政策；Terms 非官方声明
- [ ] footer/legal route 不会 404：尚无实现，列为 QA 验收点
- [ ] 中控独立复核：待进行

## 11. 下游交接

- 给下游 Skill：中控复核后，05 copy（site-copywriting-student）、06 design、07/08 工程；实现后 04 合规复核与 09 QA。
- 下游必须读取：本目录全部文件，尤其 claims-restrictions.md、legal-route-contract.md、qa-compliance-checklist.md。
- 下游不能改动：主词 Fantasy Map Generator；C_WATCH；NO_CLEAN_NEW_WORD_TODAY；支付保持关闭；公开邮箱只能是站点自己的 hello@域名。
- 下游启动 Prompt：见 compliance-handoff-zh.md。
