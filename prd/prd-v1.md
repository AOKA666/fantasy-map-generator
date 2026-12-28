# 产品定义与 PRD v1 — Fantasy Map Generator

## 1. 基本信息

- 项目：fantasy-map-generator
- 主词：Fantasy Map Generator（Lock 指定，不替换）
- 域名/候选域名：未提供。本文用 `[DOMAIN]` 占位，不代表已有域名。不编造域名，不编造 hello@ 邮箱。
- 目标市场：US / English（默认）。调研记录 SERP 地理为 IP 推断，地理保持 [待确认]。
- 当前阶段：02-product（PRD 草案）
- 执行人/Agent：调研与产品
- 日期：2026-12-28 Asia/Shanghai
- 状态：草案已写完，交中控独立复核。**不是 PRD Gate 通过，不是上线授权。**
- 机会分级（必须保留）：**C_WATCH**；当天结论 **NO_CLEAN_NEW_WORD_TODAY**。不是新风口，不是 BUILD_NOW。本草案是因为 Lock 在 2026-12-28 11:41 Asia/Shanghai 指定「根据这个主词，用做站流水线给我做一个网站：Fantasy Map Generator」才继续写的执行草案。

## 2. 上游输入

- 输入文件：
  - `/workspace/fantasy-map-generator/project-control.md`
  - `/workspace/fantasy-map-generator/kanban-plan.md`
  - `/workspace/fantasy-map-generator/stage-status.md`
  - `/workspace/fantasy-map-generator/research/midctrl-review.md`
  - `/workspace/fantasy-map-generator/research/research-handoff-zh.md`
  - `/workspace/fantasy-map-generator/research/opportunity-report.md`
  - `/workspace/fantasy-map-generator/research/serp-competitor-summary.md`
  - `/workspace/fantasy-map-generator/research/watch-and-skip-pool.md`
  - `/workspace/fantasy-map-generator/research/evidence/`（competitor-notes.md、spyfu-notes.md、parent-visual-check.md、domain-age-and-tranco.md 等）
- 关键事实（来自调研，原样引用，不改写）：
  - 主词是稳定老词：美国 Google Trends 5 年单词语 262 周全部非零；12 个月单词语从 2025-12-28 的 98 降到 2026-12-27 的 39，近一年相对走弱。
  - 公开 SpyFu（countryCode US）：Monthly Volume 14,600，Fresh SV 19,700，Difficulty 6。**SpyFu 是第三方估算，不是 Semrush。** 两个字段不合并。词大不自动等于值得做。
  - SpyFu 种子页 CPC 显示 $0.00（抽取文本没有 Cost Per Click 标签），付费点击价值弱。
  - 工具意图成立。头部是 Azgaar（仓库创建 2017-03-16）和 Inkarnate；fantasymapgenerators.com 已对准主词做免费一键手绘风生成。
  - 主词 SERP 同一天两次实拍顺序不同，不合成一个稳定排名。
  - 相关查询第一条是品牌词 azgaar's fantasy map generator，品牌词不做本站主词。
- 关键假设：
  - 生成在浏览器本地用程序化算法完成，不调用付费 AI 或地图 API，因此单次生成没有外部 API 成本。这是产品假设，成本数字留给 03 pricing 核算。
- 缺失信息：
  - 域名未提供 [BLOCKED：仅阻断正式上线，不阻断 PRD]。
  - SERP 地理未确认为美国本地 [待确认]。
  - Semrush 数据缺失（KEYWORD_TOOL_API_KEY、GK_API_KEY 缺失，连接器 needsAuth）[待确认]。
  - 差异化是否足以让用户从 Azgaar / fantasymapgenerators.com 转过来，没有证据 [待确认]。

## 3. 本阶段结论

- 结论一句话：在保留 C_WATCH 和 NO_CLEAN_NEW_WORD_TODAY 的前提下，把 Lock 指定的主词 Fantasy Map Generator 定义成一个浏览器内的奇幻世界地图生成工具站：首页即工具，免注册、无水印、可下载，先达到竞品最低能力；这不是空白市场，差异化只能作为待验证假设。
- 证据：见第 2 节与第 9 节竞品最低能力。
- 风险：见第 16 节。

## 4. 定位

### 4.1 一句话定位
For writers, game masters and worldbuilders who need a fantasy world map quickly, Fantasy Map Generator is a free browser tool that generates a downloadable fantasy world map in one click, with a seed you can reuse, no signup and no watermark. Unlike full editors, it keeps the controls to a few choices.

（英文为定位草案，不是冻结文案。）

### 4.2 替代方案
- Azgaar's Fantasy Map Generator：打开即生成可编辑世界地图，能力深，自称 free web application。
- fantasymapgenerators.com：选地图类型、风格、尺寸和种子，一键生成可编辑手绘风地图，可下载 PNG / SVG，自称 Free forever、no signup、no watermark、no AI。
- Inkarnate：手绘/贴纸式编辑器，需账户；免费档 3 张地图。
- FantasyGen：AI 文本生成地图，新账户 1 张免费标准分辨率地图。
- Mapgen4、donjon、Ziva、Orogen：程序化地形/世界工具。
- 手绘、通用图像工具、请人绘制。

### 4.3 差异化（全部是假设，没有用户证据，[待确认]）
- 假设 1：比 Azgaar 更少的控件和更直接的「生成 → 下载」路径。Azgaar 能力深，但选项多；这只是推断，没有可用性测试证据。
- 假设 2：种子可复现、可分享同一张地图的链接，方便作者和 GM 回到同一世界。fantasymapgenerators.com 已有 SEED 和 Copy Link，所以这不是独占能力。
- 假设 3：少量风格预设，让同一生成结果有不同观感。fantasymapgenerators.com 已有 5 种风格，所以这只是达到同等水平。
- 结论：不宣称本站有已被证明的差异化。MVP 的目标是**至少达到竞品最低能力**，并保持小站范围。

## 5. 用户与 ICP

至少 3 类用户：

| 类别 | 用户 | 任务 | 痛点 | 依据 |
|---|---|---|---|---|
| U1 | 奇幻小说/故事作者 | 给作品或投稿准备一张世界地图，下载后放进文档或分享 | 不会画图，不想学复杂编辑器 | Azgaar README 提到 fantasy writers；SERP 有 Reedsy 清单（写作平台） |
| U2 | 跑团 GM / worldbuilding 爱好者 | 为战役生成一个世界，换种子找满意的大陆形状，记录种子以便复现 | 需要快速出多张候选图 | SERP 有 Reddit r/worldbuilding “Best World Map Generator?”；Azgaar README 提到 game masters |
| U3 | 想要可编辑精细地图的制图爱好者 | 深度编辑国家、城镇、河流、文化 | 需要完整编辑器 | Azgaar、Inkarnate 已深度覆盖；本站不主攻 |
| U4 | 只想看看奇幻地图的随意访客 | 点一下生成，下载或截图 | 不想注册 | PAA “Can I create fantasy maps online for free?” |

- **主 ICP：U1 奇幻小说/故事作者**，U2 为紧邻的次要用户。理由：任务明确（要一张能下载使用的世界地图），一键生成即可满足，不需要和 Azgaar 比编辑深度。
- 付费/转化：没有证据表明主 ICP 愿意付费。SpyFu CPC 显示 $0.00，免费竞品覆盖核心任务。支付保持关闭，转化口径留给 03 pricing [待确认]。
- 可触达：通过主词自然搜索进入。能否获得排名没有证据 [待确认]。
- U3 不是主 ICP：满足他们需要完整编辑器，超出小站范围。

## 6. 站点类型

- **浏览器内的奇幻地图生成工具站**，不是内容站（按调研「推荐站点类型」）。
- 交互基线：首页首屏就是生成器；打开页面即显示一张已生成的地图或一个明确的 Generate 按钮；生成、换种子、换风格、下载都在同一页完成；不需要注册。
- 技术方向（供工程参考，不是实现决定）：静态优先 + 浏览器端 Canvas/SVG 程序化生成，Cloudflare-first。是否需要 Workers 后端取决于是否保存地图或统计，MVP 不需要服务端生成。

## 7. MVP

MVP 必须做到：

1. 首页打开后，用户一键或零额外步骤得到一张奇幻世界地图（大陆、海洋、海岸线可辨认，带若干地名标签）。
2. 可以重新生成（New map / 随机种子），可以输入或复制种子，同一种子 + 同一设置得到同一张地图。
3. 少量选项：地图范围类型（例如 World / Continent / Island / Archipelago，参考竞品已有做法，具体集合 [待确认]）、风格预设（2–4 种，[待确认]）、输出尺寸（至少一种标准尺寸和一种较大尺寸）。
4. 下载：至少 PNG，无水印。SVG 为 P1。
5. 免注册、免费、无付费墙、无积分。
6. 桌面和手机浏览器都能生成和下载。
7. 页面有简短的 How it works / FAQ，回答 PAA 中的真实问题（例如能否免费在线制作），内容为英文草案。
8. 法务页 /privacy、/terms 可访问，不 404。/contact 只在域名确定后放站点自己的 hello@域名。

P1（不阻断 MVP）：SVG 下载、分享链接（URL 带种子和设置）、简单的标签编辑、本地保存最近生成记录。

## 8. NOT-DO

- 不把主词换成观察池窄词（fantasy city map generator、fantasy world map generator、fantasy map maker、fantasy map creator、dnd map generator）。
- 不为观察池窄词或品牌词建独立落地页。
- 不做 Azgaar / Inkarnate 品牌词页面，不在标题或文案中冒充这些品牌。
- 不做完整地图编辑器（手绘笔刷、贴纸素材库、图层系统、国家/文化/宗教模拟）。
- 不做城市地图、地下城/战斗地图、六边形战术图作为 MVP 功能或独立页面。
- 不做 AI 文本生成地图，不接入付费图像生成 API（MVP）。
- 不做名称生成器独立功能页。
- 不做账户、登录、云端地图库、社区画廊。
- 不做支付、订阅、积分、定价页结账。支付保持关闭。
- 不做内容站/博客矩阵。
- 不复制竞品代码、地图、素材、文案。Azgaar 许可证 GitHub API 报 NOASSERTION，不能假定可复用。
- 不在下载图上加水印，不强制署名。
- 不部署、不推送、不绑域名、不公开发布。
- 不把 C_WATCH 改写成 BUILD_NOW 或新风口。

## 9. 竞品最低能力（competitive minimum）

调研原文：浏览器里一键或少步骤生成一张可下载的奇幻世界地图，免注册、无水印。Azgaar 和 fantasymapgenerators.com 已经做到这一点。新站如果只做同样的一键世界地图，差异不明显。

本站必须达到：

| 编号 | 最低能力 | 已做到的竞品 | 本站 MVP 要求 |
|---|---|---|---|
| CM1 | 浏览器内打开即可使用 | Azgaar、fantasymapgenerators.com | 首页即工具 |
| CM2 | 一键或少步骤生成奇幻世界地图 | Azgaar（打开即生成）、fantasymapgenerators.com（Generate） | 首屏一次点击内出图 |
| CM3 | 可下载 | fantasymapgenerators.com PNG / SVG；Mapgen4 高分辨率下载 | 至少 PNG |
| CM4 | 免注册 | Azgaar、fantasymapgenerators.com、Mapgen4、Ziva、Orogen | 无登录、无注册墙 |
| CM5 | 无水印 | fantasymapgenerators.com 自称 no watermark；Azgaar 水印未通过导出核实 | 下载文件无水印 |
| CM6 | 免费 | 上述免费工具 | 无付费墙、无积分 |

说明：达到 CM1–CM6 只是不落后，不等于有差异化，也不改变 C_WATCH。

## 10. 首页 IA

从上到下：

1. Header：站点名（草案 “Fantasy Map Generator”）、锚点链接 How it works / FAQ。无登录、无定价入口。
2. Hero + 工具区（首屏）：
   - H1（英文草案）：Fantasy Map Generator
   - 一句说明（草案）：Generate a fantasy world map in your browser. Free, no signup, no watermark.
   - 地图画布：打开即显示一张生成结果，或显示 Generate 按钮后出图。
   - 控件：Generate / New map、Seed 输入 + 随机、Map type、Style、Size。
   - 主 CTA：Download PNG。次 CTA：New map。
3. How it works：3 步（Generate → Adjust seed or style → Download）。
4. FAQ：回答 PAA 真实问题，例如 “Can I create fantasy maps online for free?”、“How do I create my own fantasy map?”。不回答 “What is the best fantasy map generator?” 时自称最佳。
5. Footer：Privacy、Terms、Contact（域名确定前不放邮箱）、一句非官方声明（与 Azgaar、Inkarnate 无关联）。

不放：定价表、注册按钮、博客列表、观察池窄词入口。

## 11. 页面矩阵（SEO 页面矩阵）

详见 `page-matrix.md`。摘要：

| URL | index | 目标词 | 用户任务 |
|---|---|---|---|
| / | index | Fantasy Map Generator | 生成并下载奇幻世界地图 |
| /privacy | index（可由合规改为 noindex） | 无 | 了解数据处理 |
| /terms | index（可由合规改为 noindex） | 无 | 了解使用条款 |
| /contact | index（域名确定后才放邮箱） | 无 | 联系站点 |
| 404 | noindex | 无 | 回到工具 |

只有 `/` 是 SEO 目标页。每个 indexable 页面都有真实用途，没有为窄词堆的薄页面。

## 12. 真实用户任务（P0，供后续 PM Gate 复验）

| 编号 | 任务 | 通过标准 | 优先级 |
|---|---|---|---|
| T1 | 桌面浏览器打开首页，不注册 | 首屏看到生成器；一次点击内（或打开即）出现一张奇幻世界地图，陆地、海洋、海岸线可辨认，不是空白、纯色或占位图 | P0 |
| T2 | 点击 New map 或换种子 | 出现另一张不同的地图；页面不报错 | P0 |
| T3 | 输入之前记录的种子和相同设置 | 得到与之前相同的地图（像素或结构一致） | P0 |
| T4 | 切换地图类型或风格 | 地图随之变化，且仍是可辨认的奇幻地图 | P0 |
| T5 | 点击 Download PNG | 浏览器下载一个 PNG 文件，能打开，内容与画布一致，无水印，无注册或付费拦截 | P0 |
| T6 | 手机视口（约 390px 宽）重复 T1 和 T5 | 控件可用，能生成并下载 | P0 |
| T7 | 打开 /privacy、/terms、/contact | 返回 200，不是 404；/contact 不出现编造邮箱 | P0 |
| T8 | 检查全站 | 没有登录、支付、积分入口；页面主词仍是 Fantasy Map Generator | P0 |
| T9 | 生成失败或浏览器不支持 Canvas 时 | 显示可读错误提示，不白屏 | P1 |
| T10 | 分享链接（若做 P1） | 打开链接还原同一种子和设置的地图 | P1 |

PM Gate 复验时必须看真实生成结果和真实下载文件，不能用截图占位或纯色图代替。

## 13. Route Contract（初稿）

详见 `route-contract.md`。

## 14. Data Contract

详见 `data-contract.md`。

## 15. 交互 / 数据 / 素材需求与 visual_style_brief

详见 `asset-inventory.md` 与 `visual-style-brief.md`。

## 16. 风险

- P0：无上线、支付或域名动作。域名未提供，正式上线前必须有域名。
- P1：市场风险。主词是 C_WATCH 的稳定老词，头部 Azgaar、Inkarnate 和已对准主词的免费一键工具 fantasymapgenerators.com 已覆盖最低能力，差异化没有证据。
- P1：若下游把 SpyFu 14,600 当成值得做或写成 Semrush，会误导判断。
- P2：SERP 地理为 IP 推断 [待确认]；主词 SERP 两次顺序不同；生成地图中的地名若使用第三方名称库需确认许可 [待确认]。

## 17. Owner Review 入口

Owner Review 在 QA 之后、上线之前，由 Lock 决定。本阶段只预留入口，不代表已进入或已通过：

- 入口材料：本 PRD、页面矩阵、Route Contract、后续 PM Gate / QA 报告、本地预览地址（实现后提供）。
- Lock 需要决定：域名是否注册；是否允许生产部署；是否允许公开发布/外链提交；是否接受在 C_WATCH 下继续投入。
- 支付保持关闭，除非 Lock 另行授权。
- 本 PRD 草案不构成 Owner Review 通过，也不构成上线授权。

## 18. 交付物

- `prd-v1.md`（本文件）
- `page-matrix.md`
- `route-contract.md`
- `data-contract.md`
- `asset-inventory.md`
- `visual-style-brief.md`
- `seo-copy-input.md`（SEO-Copy Freeze 输入，英文草案，未冻结）
- `prd-handoff-zh.md`

## 19. 验收清单

- [x] 必须有 NOT-DO（第 8 节）
- [x] 必须有首页 IA（第 10 节）
- [x] 必须有 SEO 页面矩阵（第 11 节、page-matrix.md）
- [x] 必须有下游交接摘要（prd-handoff-zh.md）
- [x] 主词未被替换；C_WATCH 与 NO_CLEAN_NEW_WORD_TODAY 保留
- [x] 竞品最低能力写明，未假装空白市场
- [x] 没有编造搜索量、域名、邮箱
- [x] 支付保持关闭
- [ ] 中控独立复核（待进行）

## 20. 下游交接

- 给下游 Skill：中控复核后，03 pricing（site-pricing-calibration）与 04 compliance（student-site-compliance-pipeline）可并行。
- 下游必须读取：本文件、route-contract.md、data-contract.md、prd-handoff-zh.md、research/midctrl-review.md。
- 下游不能改动：主词 Fantasy Map Generator；C_WATCH；NO_CLEAN_NEW_WORD_TODAY；research/ 下的调研记录。
- 下游启动 Prompt：见 prd-handoff-zh.md。
