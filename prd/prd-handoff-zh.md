# 产品定义与 PRD交接摘要 — Fantasy Map Generator

## 当前结论
- 状态：[NEEDS_REVIEW]
- 一句话结论：已按 Lock 指定的主词 Fantasy Map Generator 写出 PRD 草案、页面矩阵、Route Contract、Data Contract、素材清单和视觉简报。站点类型为浏览器内的奇幻地图生成工具站。机会分级保持 C_WATCH，当天结论保持 NO_CLEAN_NEW_WORD_TODAY，不是 BUILD_NOW，不是新风口。本草案待中控独立复核，不是 PRD Gate 通过，不是上线授权。

## 输入来源
- 上游阶段：01 research（中控接受为调研记录，DONE_FOR_PIPELINE，C_WATCH）。Lock 于 2026-12-28 11:41 Asia/Shanghai 指定用该主词做站，因此继续写 PRD 草案。
- 关键材料：
  - /workspace/fantasy-map-generator/project-control.md
  - /workspace/fantasy-map-generator/kanban-plan.md
  - /workspace/fantasy-map-generator/stage-status.md
  - /workspace/fantasy-map-generator/research/midctrl-review.md
  - /workspace/fantasy-map-generator/research/research-handoff-zh.md
  - /workspace/fantasy-map-generator/research/opportunity-report.md
  - /workspace/fantasy-map-generator/research/serp-competitor-summary.md
  - /workspace/fantasy-map-generator/research/watch-and-skip-pool.md
  - /workspace/fantasy-map-generator/research/evidence/
- 待确认项：
  - 域名未提供 [BLOCKED：仅阻断正式上线]。不编造域名或 hello@ 邮箱。
  - 目标市场 US / English 为默认；SERP 地理为 IP 推断，保持 [待确认]。
  - Semrush 数据缺失；SpyFu 数字（Monthly Volume 14,600，Fresh SV 19,700，Difficulty 6）是第三方估算，不是 Semrush。
  - 差异化没有用户证据：更少控件、种子复现、风格预设都只是假设，且 fantasymapgenerators.com 已有种子、Copy Link 和多种风格。
  - 地图类型集合、风格数量、下载尺寸、地名词表许可、字体与图标许可 [待确认]。
  - 主 ICP 是否愿意付费没有证据；支付保持关闭。

## 本阶段交付物
- 文件/链接：
  - /workspace/fantasy-map-generator/prd/prd-v1.md
  - /workspace/fantasy-map-generator/prd/page-matrix.md
  - /workspace/fantasy-map-generator/prd/route-contract.md
  - /workspace/fantasy-map-generator/prd/data-contract.md
  - /workspace/fantasy-map-generator/prd/asset-inventory.md
  - /workspace/fantasy-map-generator/prd/visual-style-brief.md
  - /workspace/fantasy-map-generator/prd/seo-copy-input.md
  - /workspace/fantasy-map-generator/prd/prd-handoff-zh.md
- 核心判断：
  - 主词：Fantasy Map Generator，未被观察池窄词替换。
  - 站点类型：浏览器内的奇幻地图生成工具站，不是内容站。首页即工具。
  - 主 ICP：奇幻小说/故事作者，需要一张能下载使用的世界地图；跑团 GM / worldbuilding 爱好者为次要用户。深度编辑型制图爱好者不主攻。
  - MVP：打开即得或一键生成一张可辨认的奇幻世界地图；New map / 种子复现；少量地图类型、风格、尺寸选项；下载 PNG 无水印；免注册、免费；桌面与手机可用；How it works 与 FAQ；/privacy、/terms、/contact 可访问。
  - 竞品最低能力：浏览器里一键或少步骤生成一张可下载的奇幻世界地图，免注册、无水印。Azgaar 和 fantasymapgenerators.com 已经做到。本站必须达到，但达到不等于有差异化，也不改变 C_WATCH。不假装这是空白市场。
  - NOT-DO：不换主词；不为观察池窄词或品牌词建独立落地页；不做完整编辑器；不做城市/地下城地图；不做 AI 生成；不做账户、支付、定价结账；不做内容矩阵；不复制竞品代码素材；不加水印；不部署、不推送、不绑域名、不公开发布。
  - 页面矩阵：只有 / 是 SEO 目标页；/privacy、/terms、/contact 为信任与合规页；未知路径真实 404。
  - P0 用户任务 T1–T8：首屏出图、重新生成、种子复现、切换类型/风格、下载 PNG 无水印无拦截、手机端生成下载、法务页不 404、无登录支付且主词不变。
  - Owner Review 入口已预留，在 QA 之后，由 Lock 决定域名、部署、公开发布。
- 证据：调研中的竞品最低能力表、competitor-notes.md、SERP 截图、Trends 与 SpyFu 记录，均在 research/ 下，本阶段未改动。

## 风险分级
- P0：无上线、支付或域名动作。域名未提供，正式上线前必须有域名。
- P1：市场风险。主词是 C_WATCH 稳定老词，Azgaar、Inkarnate 和已对准主词的免费一键工具已覆盖最低能力，差异化没有证据。
- P1：下游若把 SpyFu 14,600 当成值得做或写成 Semrush，会误导判断。
- P2：SERP 地理为 IP 推断；主词 SERP 两次顺序不同；地名、字体、图标许可待确认。

## 给下一阶段的最小必要信息
- 下一阶段：由中控独立复核本 PRD 草案后，决定是否派 03 pricing 与 04 compliance（可并行）。本阶段未进入定价、合规、文案、设计、实现或上线。
- 必须读取：prd/prd-v1.md、prd/route-contract.md、prd/data-contract.md、prd/page-matrix.md、research/midctrl-review.md、research/serp-competitor-summary.md。
- 不能改动：主词 Fantasy Map Generator；C_WATCH；NO_CLEAN_NEW_WORD_TODAY；research/ 下调研记录；支付保持关闭；公开联系邮箱只能是站点自己的 hello@域名，域名未定前不写邮箱。
- 启动 Prompt：请加载对应阶段 skill，读取 /workspace/fantasy-map-generator/prd/ 下 PRD 草案与合同，在保留 C_WATCH 与 NO_CLEAN_NEW_WORD_TODAY、主词 Fantasy Map Generator 不变的前提下执行本阶段；不要编造域名、邮箱、搜索量或价格；不要部署、推送、绑域名或公开发布。

[NEEDS_REVIEW]
