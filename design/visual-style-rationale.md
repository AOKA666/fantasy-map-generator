# Visual Style Rationale — Fantasy Map Generator

阶段：06-design 草案。给中控独立复核。不是 Design Source Gate，不是 Design DONE。

日期：2026-12-28 Asia/Shanghai  
机会分级：保留 **C_WATCH** / **NO_CLEAN_NEW_WORD_TODAY**。

## 1. 站点类型与约束

- 类型：浏览器内程序化奇幻世界地图生成工具（首页即工具）。
- 气质输入：prd/visual-style-brief.md — 工具优先；地图有羊皮纸/古地图感；界面干净易读。
- 禁止：Azgaar / Inkarnate / fantasymapgenerators 界面与素材；紫蓝白 AI SaaS 模板；与 ai clothes swap、SkinGen 撞脸。
- 支付关闭；无登录/注册/定价；域名未定。

## 2. 三种风格比较

| 方案 | 描述 | 优点 | 风险 | 是否采用 |
|---|---|---|---|---|
| A. Cartographer's Desk（选用） | 暖纸色工作台 + 墨色控件 + 羊皮纸地图画布；主 CTA 用深朱红（oxblood）；衬线品牌字 + 易读无衬线控件 | 与产品类型强绑定；SERP 预期是「工具出图」而非 SaaS；和照片冲印台/奶油工作室完全不同 | 若装饰过重会压过控件；需控制对比度 | **采用** |
| B. Modern Atlas Studio | 冷灰白底、海军蓝强调、极简线框地图、几何无衬线 | 现代清晰、工程感强 | 易滑向通用 AI 工具站；与奇幻品类气质弱；易和竞品「清爽工具」撞车 | 不采用 |
| C. Dark Tavern Map Table | 深木色/烛光、金箔边、暗色 UI、高对比地图 | 奇幻氛围浓 | 移动端对比与可读性难；易像游戏落地页；SEO 长文（FAQ）在暗底上阅读负担大 | 不采用 |

## 3. 为什么选 A

1. **站点类型**：首页即工具，地图是主角。暖纸色把「地图结果」和「界面控件」自然分层，用户打开就能看到自制羊皮纸地图。
2. **内容密度**：How it works + 6 条 FAQ 需要浅色可读底；暗色方案 C 不利长文。
3. **目标市场 / SERP**：US English 工具意图；Cartographer 气质比紫渐变三卡片更可信，也避免和竞品截图式 UI 雷同。
4. **反撞脸**：不用照片冲印台（ai clothes swap）、不用奶油工作室（SkinGen）；不用紫蓝白、不用 Inter。

## 4. 选定方向摘要（一句话）

**暖纸色制图师工作台：打开即见自制羊皮纸奇幻地图，墨色控件，朱红 Download PNG。**

## 5. 字体与色彩（详见 design-system.md）

- 品牌/H1：Fraunces（Google Fonts，SIL OFL 1.1）
- 界面：Source Sans 3（Adobe，SIL OFL 1.1）
- 地图标签：Libre Baskerville（SIL OFL 1.1）
- 主色：纸色 `#F3EBDD`、墨色 `#1F1A14`、海洋 `#6A8B96`、土地 `#C9B896`、CTA `#9C2F2F`
- 明确避开：Inter、紫色渐变、居中 hero + 三图标卡片模板

## 6. [待确认]

- Map type / Style / Size 选项具体文案（copy 未冻结选项名）— 设计用占位：World / Continent / Island；Parchment / Ink；Standard / Large。
- 最终托管字体是自托管还是 CDN：asset-sources 记录许可证；工程优先自托管。
