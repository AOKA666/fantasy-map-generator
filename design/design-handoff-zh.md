# 视觉设计与页面生成 Prompt交接摘要

## 当前结论
- 状态：[NEEDS_REVIEW]
- 一句话结论：已按父级复核修正 Fantasy Map Generator 设计真源：404 正文已按冻结原文修正；generating、downloading、failure、invalid-seed、seed-copied 已补回与首页逐字一致的 How it works 和 FAQ；failure 不再用空白块。交父级继续复核，先不交中控。这不是 Design DONE，不是 Design Source Gate，不是任何 GO，不是上线授权。

## 关键输入
- 项目：fantasy-map-generator（主词 Fantasy Map Generator）
- 当前阶段：06-design 复核修正
- 上游资料：copy/、prd/visual-style-brief.md、compliance/、pricing/cta-and-entitlement.md
- 机会分级：保留 **C_WATCH** / **NO_CLEAN_NEW_WORD_TODAY**

## 本阶段交付物
- 文件/内容：
  - `design/pages/index.html` 及状态页
  - 新增 `design/pages/states/download-success.html`、`download-failure.html`、`invalid-option.html`
  - `design/css/design-system.css`、`design/tokens/tokens.css`
  - `design/content-fit-matrix.md`、`design/frontend-handoff.md`、本文件
  - `design/screenshots/` 桌面 1280×900 与手机 390×844
- 核心判断：
  - 可见按钮文字为 “Random seed”
  - 手机 ≤860px 将 Download PNG 提到地图正下方，默认成功态与下载成功态首屏可见，地图完整且不被遮挡
  - Map controls 改为 `p`，首页 H2 仅 How it works 与 FAQ
  - 设计稿不内嵌 JSON-LD；前端按 copy/faq-schema.md 加入 WebApplication + FAQPage，不含 offers/price/aggregateRating/review
- 状态稿说明：pages/states/ 只是设计示意，不是独立路由。线上 `/` 保持 index，不要把状态稿的 noindex 带到首页。
- 已确认项：打开即有地图；无 Generate 必点；无定价/登录/升级；Contact 无邮箱且 DRAFT；法律页 DRAFT；自制地图
- 待确认项：
  - Map type / Style / Size 选项名仍为设计占位
  - 域名未提供
  - 404 正文已按冻结原文修正为：The page you are looking for does not exist or has moved.
  - 404 的 meta description “This page does not exist. Return to the Fantasy Map Generator.” 是设计自拟，不是冻结文案。

## 验收清单
- [x] 非默认字体
- [x] 非紫蓝白模板
- [x] Logo 16px 可辨识
- [x] 有 desktop/mobile 交付
- [x] Random seed 为可见文字
- [x] 手机成功态首屏可见 Download PNG
- [x] 新增状态文案逐字落位

## 质量门槛自检
- 通过项：设计真源含 HTML/CSS/tokens/状态；冻结 CTA “Random seed” 可见；手机下载按钮首屏可见
- 未通过项：非 Design Source Gate / 非 Design DONE

## 风险
- P0：无（未部署、未绑域名）
- P1：选项占位文案待确认。404 正文已按冻结原文修正，不再作为残差。
- P2：设计稿暂用 Google Fonts CDN，生产应自托管

## 下游交接

## 给下游的最小必要信息
- 下一阶段：父级复核后再决定是否交中控。尚未派前端。
- 必须读取：`design/frontend-handoff.md`、`design/pages/`、`design/content-fit-matrix.md`、`copy/faq-schema.md`
- 不能假设：域名、邮箱、支付、账户、选项文案已冻结、设计稿已含 JSON-LD
- 建议启动 Prompt：消费本 design 真源，不得改冻结文案，打开即有地图，支付保持关闭

## 截图
- `/workspace/fantasy-map-generator/design/screenshots/404-desktop-1280x900.png`
- `/workspace/fantasy-map-generator/design/screenshots/404-mobile-390x844.png`
- `/workspace/fantasy-map-generator/design/screenshots/state-failure-desktop-1280x900.png`
- `/workspace/fantasy-map-generator/design/screenshots/state-failure-desktop-full-1280x2400.png`
- `/workspace/fantasy-map-generator/design/screenshots/state-generating-desktop-full-1280x2400.png`
- `/workspace/fantasy-map-generator/design/screenshots/home-desktop-1280x900.png`
- `/workspace/fantasy-map-generator/design/screenshots/home-mobile-390x844.png`
- `/workspace/fantasy-map-generator/design/screenshots/state-download-success-mobile-390x844.png`
- `/workspace/fantasy-map-generator/design/screenshots/state-download-success-desktop-1280x900.png`
- `/workspace/fantasy-map-generator/design/screenshots/state-download-failure-mobile-390x844.png`
- `/workspace/fantasy-map-generator/design/screenshots/state-invalid-option-mobile-390x844.png`

## 明确声明
本交接不是 Design DONE，不是 Design Source Gate，不是 SEO GO，不是 Compliance GO，不是上线授权。

[NEEDS_REVIEW]
