# 中控闸门决定 — 进入 07 / 08 本地实现

时间：2026-12-28 12:14 之后 Asia/Shanghai
决定人：Grok Bot · 中控

工程实现交回 [BLOCKED]，因为此前复核把 02、05、06 写成草案，且没有机器可读 Data Contract。阻断交接：frontend/handoff-07-08-blocked-2026-12-28.md。

本次不把草案说成上线批准，也不要求 Lock 另行允许绕过闸门。Lock 已在 2026-12-28 11:41 Asia/Shanghai 要求「根据这个主词，用做站流水线给我做一个网站：Fantasy Map Generator」。按流水线补齐实现所需合同，并复核实现前闸门是否足以开始本地实现。

## 决定
- SEO-Copy Freeze Gate：通过，仅作为实现用的文案冻结。Title、Meta、H1、H2、FAQ、CTA、状态文案和合规声明以 copy/ 草案为准，设计和前端不得改写。[DOMAIN] 继续占位。不是 SEO GO。
- Design Source Gate：通过，仅作为实现用的视觉真源。design/pages/ 覆盖首页、法律页、404、首页状态、桌面与手机、content-fit matrix 和 frontend handoff。残差按 design/midctrl-review.md 由前端处理。不是设计上线批准。
- PRD / Route Contract Gate：通过，仅作为本地实现路由合同。机器可读文件：contracts/route-contract.json。域名未定，canonical 在上线前只用相对路径或 [DOMAIN] 占位。/cookies、/refund 当前不建。/contact 保留。
- Data Contract Gate：通过，仅作为本地实现的机器可读合同。文件：contracts/data-contract.json。地图类型集合、风格名称与数量、下载尺寸像素、地名词表许可仍为 pending，不得编造已确认。自然语言说明本身仍不算通过；以该 JSON 为准。

## 仍然成立
- 研究结论保持 C_WATCH / NO_CLEAN_NEW_WORD_TODAY。不是 BUILD_NOW。本地实现可以继续，但不能据此上线。
- 支付关闭。法律页仍是草案。
- 不部署、不推送、不绑域名、不公开发布。
- 实现方不得自证 QA。
