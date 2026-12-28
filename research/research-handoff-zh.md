# 关键词研究 Agent 交接摘要

## 当前结论
- 状态：[NEEDS_REVIEW]
- 一句话结论：`Fantasy Map Generator` 是稳定老词，评为 C_WATCH；当天 NO_CLEAN_NEW_WORD_TODAY。0 个 A_NOW / B_QUEUE。不建议派 02 PRD，不宣布 BUILD_NOW。

## 关键输入
- 项目：fantasy-map-generator
- 当前阶段：01-research
- 种子词：Fantasy Map Generator
- 市场：US / English（默认，[待确认]）
- 域名：未提供，不阻断调研
- 上游资料：中控派工，以及 `/workspace/fantasy-map-generator/project-control.md`
- Lock 口径：垂直细分小站。约 800 月搜索对他够用，但 800 不是自动否决更小词的门槛，词大也不自动等于值得做。

## 本阶段交付物
- 文件：
  - `/workspace/fantasy-map-generator/research/opportunity-report.md`
  - `/workspace/fantasy-map-generator/research/serp-competitor-summary.md`
  - `/workspace/fantasy-map-generator/research/watch-and-skip-pool.md`
  - `/workspace/fantasy-map-generator/research/research-handoff-zh.md`
  - 证据：`/workspace/fantasy-map-generator/research/evidence/`
- 核心判断：
  - 美国 Google Trends 5 年单词语 2021-12-26 至 2026-12-27 共 262 周全部非零。这是稳定老词，不是新词。
  - 12 个月单词语从 2025-12-28 的 98 降到 2026-12-27 的 39。每周仍非零，但近一年相对走弱。
  - 12 个月对比 G1 印刷 Average：Fantasy Map Generator 8，gpts 50。有 SpyFu 自身搜索量时，gpts 只作参照。
  - 公开 SpyFu，保存页初始状态 countryCode 为 US：Monthly Volume 14,600，Fresh SV 19,700，Difficulty 6。Monthly Volume 与 Fresh SV 不合并。
  - 14,600 高于约 800 的参照，但种子是品类主词。Lock 不做大词，词大不自动值得做。
  - 工具意图成立。实拍 SERP 以奇幻地图生成工具为主。
  - 可进入性只部分成立。头部是 Azgaar 和 Inkarnate。Azgaar 仓库创建于 2017-03-16。fantasygen.net 注册于 2025-06-17。fantasymapgenerators.com 当前注册于 2026-07-16，但 Wayback closest 为 2022-01-17，可能复用。
  - 免费竞品已经覆盖一键生成、免注册、无水印。SpyFu 种子页在 Monthly Cost $0.00 之前显示 $0.00，抽取文本没有写出 Cost Per Click 标签。付费点击价值弱。
- 已确认项：
  - Trends 官方页面，United States，Web Search，All categories。无 429，无验证码。
  - live SERP host 为 www.google.com。
  - 竞品定价页已打开。SERP 上的 Free 没有当成无限免费。
  - 没有部署、推送、绑域名或公开发布。
  - 没有打开 dash.3ue / Semrush，没有点击「更新指标」。
- 待确认项：
  - SERP 页脚写 “From your IP address”，位置是 Washington DC (Hagerstown MD), Virginia。这不是已确认的美国本地 SERP。地理 [待确认]。
  - 主词 SERP 两次实拍顺序不同。第一次截图第 2 条自然结果是 fantasymapgenerators.com。稍后顶部截图第 2 条是 Inkarnate。两次都保留，不合成一个稳定排名。
  - 稍后第 1 页里 GitHub 仓库和 fantasymapgenerators.com 的位置来自采集记录，没有落在已保存的顶部或中部截图里。
  - 第一次笔记写主词页没有 People Also Ask。稍后页脚截图有 People Also Ask。以稍后截图为准。
  - KEYWORD_TOOL_API_KEY 与 GK_API_KEY 缺失。官方 Semrush 连接器 needsAuth。本轮用公开 SpyFu 代替，SpyFu 不是 Semrush。
  - `fantasy city map generator` 没有单独 Trends。SpyFu Monthly Volume 540，低于 800，但不因此自动否决。只放观察池。
  - ziva.sh 的 RDAP 返回 404，注册日未知。

## 质量门槛自检
- 通过项：
  - 主词有 Trends、与 gpts 的基准对比、12 个月 freshness 和实拍 SERP。
  - 没有把稳定老词伪装成新词。
  - 没有用品牌词或定义词硬做工具站。Azgaar 品牌查询放在放弃池。
  - 没有编造搜索量、难度或流量。
  - 没有复制其他项目的调研结论。
- 未通过项：
  - 没有可交给 PRD 的主推荐。结论是观察，不是开站。
  - SERP 地理未确认为美国本地。
  - 主词排名在两次实拍之间变化，稍后快照的中间两条未全部目视确认。

## 风险
- P0：无。没有上线、支付或域名动作。
- P1：若把 14,600 月搜索直接当成值得做，会忽略这是稳定老的品类主词，以及 Azgaar、Inkarnate 和已对准主词的免费工具。主词两次 SERP 顺序不同，不能把某一次排名写成固定事实。
- P2：SERP 地理来自 IP 推断。SpyFu 是第三方估算。fantasymapgenerators.com 可能是域名复用。CPC 字段标签在种子抽取文本中缺失。城市词缺 Trends。

## 给下游的最小必要信息
- 下一阶段：不建议启动产品定义与 PRD。由中控独立复核后决定。
- 必须读取：
  - `/workspace/fantasy-map-generator/research/opportunity-report.md`
  - `/workspace/fantasy-map-generator/research/serp-competitor-summary.md`
  - `/workspace/fantasy-map-generator/research/watch-and-skip-pool.md`
- 不能假设：
  - 不能假设主词是新词。
  - 不能假设 14,600 等于值得做。
  - 不能假设 540 因低于 800 就否决。
  - 不能把 SpyFu 数字写成 Semrush。
  - 不能把两次不同的 SERP 顺序合成一次。
  - 不能把 Adobe 第 2 页广告算成自然结果。
  - 不能把品牌词 Azgaar 当成产品主词。
  - 域名未提供，不能编造 hello@ 邮箱。
- 建议启动 Prompt：本轮不提供 02 PRD 启动 Prompt。若中控复核后仍要继续，再由中控派工。

[NEEDS_REVIEW]
