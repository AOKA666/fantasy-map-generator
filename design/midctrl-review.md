# 中控独立复核 — 06 design — Fantasy Map Generator

复核时间：2026-12-28 12:13 之后 Asia/Shanghai
复核人：Grok Bot · 中控

## 核对了什么
- 设计真源齐全：pages/、states/、css、tokens、assets、screenshots、frontend-handoff.md、content-fit-matrix.md、design-handoff-zh.md。
- 看过桌面首页 1280×900、手机首页 390×844、手机下载成功态、失败态全页、404 桌面。
- 首页即工具。打开即显示本站自制羊皮纸地图。没有 Generate 按钮。
- 冻结 Title、Meta、H1、Hero、Download PNG、New map、How it works、FAQ 六问与 copy 一致。首页 H2 只有 How it works 和 FAQ。
- Random seed 是可见文字。
- 手机 390×844 首屏能看到完整地图和 Download PNG。地图没有被控件挡住。
- 无定价、登录、注册、升级入口。Contact 无具体邮箱，保留 DRAFT。Privacy 和 Terms 保留 DRAFT。
- 页脚有 Privacy、Terms、Contact 和非官方声明。
- 404 的 H1、正文、CTA 与冻结文案一致，并带 noindex。
- 示意地图、logo、favicon 是本站手写 SVG。
- 上游 research/、prd/、pricing/、compliance/ 在文案复核之后没有被改写。copy/midctrl-review.md 是中控自己写的复核记录。

## 交给工程的约束，不退回设计
- Map type / Style / Size 的选项名是设计占位，不是冻结文案。工程不要把占位写成已确认的产品选项名；实现时记录实际选项。
- 404 meta “This page does not exist. Return to the Fantasy Map Generator.” 是设计自拟。404 保持 noindex。
- 设计稿通过 Google Fonts CDN 加载字体。实现时优先自托管，并记录 OFL 许可。
- 设计稿不内嵌 JSON-LD。前端按 copy/faq-schema.md 加入 WebApplication + FAQPage。
- 状态稿的 noindex 不要带到线上首页。
- 生成失败态仍显示可点的 Download PNG，失败提示盖在仍可见的地图上。实现时，生成失败不得把这张示意地图当成成功结果下载。
- 手机地图上的 “Generated fantasy world map” 标签会盖住地图左下角。实现时不要让它挡住比例尺或地名到无法辨认；它不是冻结文案。
- 域名未提供。“no signup”“no watermark” 仍须实现后核实。

## 结论
- 接受本阶段为设计草案：状态 [DONE_FOR_PIPELINE]。这不是 Design Source Gate 通过，不是 Design DONE，不是上线授权。
- 可以派 07 frontend 与 08 backend。不要部署、绑域名或公开发布。
