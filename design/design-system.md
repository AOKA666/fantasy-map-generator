# Design System — Fantasy Map Generator

阶段：06-design 草案。设计真源，不是前端工程实现包。

## 视觉概念
**Cartographer's Desk（制图师工作台）**：暖纸色界面 + 羊皮纸奇幻地图画布 + 墨色控件 + 朱红 Download CTA。

## 字体（非默认）
| 用途 | 字体 | 许可 |
|---|---|---|
| 品牌 / H1 | Fraunces | SIL OFL 1.1（Google Fonts；生产建议自托管） |
| 界面控件 / 正文 | Source Sans 3 | SIL OFL 1.1（Adobe / Google Fonts；生产建议自托管） |
| 地图标签 | Libre Baskerville | SIL OFL 1.1 |

明确不使用 Inter、Roboto、系统默认作为品牌主字体。

## 色彩
见 `tokens/tokens.css` 与 `tokens/tokens.json`。

- 纸色 `#F3EBDD` / 抬起面 `#FBF6EC`
- 墨色 `#1F1A14` / 次级 `#5C5348`
- 海洋 `#6A8B96` / 土地 `#C9B896`
- 主 CTA 朱红 `#9C2F2F`
- 焦点/次要动作墨绿 `#2F5D50`
- 非紫蓝白模板；无紫色渐变

## 间距与圆角
- 间距阶梯：4 / 8 / 12 / 16 / 24 / 32 / 48 / 64
- 圆角：控件 6px；面板 12px；How-it-works 左侧强调条为非对称「纸笺」语言（左 4px 铜线）

## 组件
- Header：Logo 28px（16px 仍可辨识的简化罗盘+陆地图标）+ 站点名 + 锚点 How it works / FAQ
- Control panel：标题 “Map controls” 为 p.control-panel__title（非 h2）。Seed / Random seed / Copy seed / Map type / Style / Size / New map / Download PNG
- Map panel：打开即显示自制 SVG 地图；生成中/下载中叠层；失败红色错误叠层（不显示空白冒充结果）
- How it works：编号纸笺三步（非居中三图标营销卡）
- FAQ：六问六答全部可见
- Footer：Privacy | Terms | Contact + 非官方声明
- Legal：DRAFT 横幅 + 正文排版；Contact 无邮箱

## Logo
- 文件：`assets/logo.svg`、`assets/favicon.svg`
- 16×16 可辨识：纸色底 + 海洋块 + 陆地块 + 红北针
- 不模仿 Azgaar / Inkarnate logo

## 响应式
- ≥860px：左控件 / 右地图
- <860px：上地图 / 下控件。Download PNG 排在地图正下方、其余控件之前，390×844 成功态首屏可见；地图完整可见、不被控件遮挡。
- 截图：桌面 1280×900；手机 390×844

## 反 AI 味自检
- [x] 非默认字体
- [x] 非紫蓝白模板
- [x] Logo 16px 可辨识
- [x] 有 desktop/mobile 交付
- [x] 首页即工具，非居中 hero + 三卡片 SaaS 模板
- [x] 与 ai clothes swap / SkinGen 视觉不撞脸
