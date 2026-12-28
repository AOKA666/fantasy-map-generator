# Landing Copy — Fantasy Map Generator（05 copy 草案）

## 1. 基本信息

- 项目：fantasy-map-generator
- 主词：Fantasy Map Generator
- 机会分级：保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY。不是 BUILD_NOW。
- 域名：未提供，只用 `[DOMAIN]` 占位。
- 当前阶段：05-copy
- 日期：2026-12-28 Asia/Shanghai
- 状态：[NEEDS_REVIEW]。不是 SEO-Copy Freeze Gate 通过，不是上线授权。
- 说明：英文为公开页面文案草案；中文为内部说明，不上页面。

## 2. 上游输入

- prd/seo-copy-input.md、prd/prd-v1.md §7 MVP、§10 首页 IA、prd/data-contract.md、prd/asset-inventory.md
- pricing/cta-and-entitlement.md、pricing/plan-matrix.md
- compliance/claims-restrictions.md、compliance/legal-route-contract.md
- 关键假设：生成在浏览器内由程序化算法完成（PRD 假设，实现后核实）。
- 缺失信息：域名、地图类型集合、风格名称与数量、下载尺寸像素 [待确认]。

## 3. 本阶段结论

- 首页即工具。首屏给出 H1、一句说明、地图画布和控件，主 CTA 是 Download PNG。下方是 How it works 与 FAQ。没有定价区、注册区或评价区。

## 4. 交付物

### 4.1 / 首页文案块（按页面从上到下）

#### Header
- 站点名（链接到 /）：Fantasy Map Generator
- 导航锚点：How it works ｜ FAQ

#### Hero + 工具区（首屏）
- H1：Fantasy Map Generator
- Hero 说明：Create a fantasy world map in one click. Change the seed or style until it fits your story, then download it.
- 地图画布：打开即显示一张生成结果（实现方式由工程决定：打开即生成，或显示 Generate 按钮）。画布无障碍替代文本：Generated fantasy world map
- 控件标签与按钮：
  - Generate（仅在需要点击后出图时显示）
  - New map
  - Seed（输入框标签）；占位提示：Letters and numbers
  - Random seed（随机种子按钮，可用图标 + 可访问名称）
  - Copy seed（复制种子按钮）
  - Map type
  - Style
  - Size
  - Download PNG（主按钮）
- 当前种子显示：Seed: <seed>
- 首屏辅助说明（放在下载按钮附近，可选）：Free, no signup, no watermark.
  - 内部说明：“no signup” 与 “no watermark” 须实现后核实；不与 forever / unlimited 连用。

控件选项名称（Map type、Style、Size 的具体选项）[待确认]，本阶段不冻结选项文字。

#### How it works（H2，锚点 #how-it-works）
- H2：How it works
- 步骤 1（H3）：Generate a world map
  - 正文：Open the page and a fantasy world map is ready, with land, oceans, coastlines and place names.
- 步骤 2（H3）：Try new seeds, map types and styles
  - 正文：Click New map for a different layout, or type a seed to bring back a map you liked. Switch the map type or style to change the look.
- 步骤 3（H3）：Download your map as a PNG
  - 正文：Click Download PNG to save the map to your device. The file matches what you see on the page.

#### FAQ（H2，锚点 #faq）
见 faq-schema.md。问题与答案在页面上真实展示。

#### 页脚
- 链接：Privacy ｜ Terms ｜ Contact
- 非官方声明：Not affiliated with Azgaar's Fantasy Map Generator or Inkarnate.

### 4.2 生成器状态文案

| 状态 | 文案 | 依据 |
|---|---|---|
| 生成中 | Generating your map… | asset-inventory：生成中有可见反馈 |
| 生成成功 | （不额外提示，画布显示结果） | — |
| 生成失败 / 浏览器不支持 | Sorry, the map could not be generated in this browser. Please try again or use a different browser. | claims-restrictions §3 必须披露 |
| 种子非法 | Use 1 to 32 letters or numbers for the seed. | data-contract §1 |
| 其他输入非法 | That option is not available. The default was used instead. | data-contract §1 回退默认值 |
| 复制种子成功 | Seed copied | — |
| 下载中 | Preparing your PNG… | — |
| 下载成功 | Your PNG has been downloaded. | — |
| 下载失败 | The download did not start. Please try again. | — |

生成中按钮禁用重复点击；失败时不显示空白或占位图冒充结果。

### 4.3 信任页（只冻结 title / meta / H1，正文用 04 草案）

| 路径 | Title | Meta | H1 | 正文 |
|---|---|---|---|---|
| /privacy | Privacy Policy – Fantasy Map Generator | Read how the Fantasy Map Generator site handles information when you generate and download maps in your browser. | Privacy Policy | compliance/privacy.md（DRAFT，保留） |
| /terms | Terms of Use – Fantasy Map Generator | Read the terms that apply when you use the Fantasy Map Generator site to generate and download fantasy world maps. | Terms of Use | compliance/terms.md（DRAFT，保留） |
| /contact | Contact – Fantasy Map Generator | Find how to contact the Fantasy Map Generator site. | Contact | compliance/legal-route-contract.md §3（DRAFT，保留） |

### 4.4 404
- H1：Page not found
- 正文：The page you are looking for does not exist or has moved.
- CTA：Back to the generator

### 4.5 不写的内容
- 不写定价区、套餐、价格、升级、注册、登录。
- 不写用户数、下载量、评分、评价、奖项。
- 不写 SVG 下载、分享链接、标签编辑、本地保存（均为 P1，未实现前不写）。
- 不写城市地图、地下城地图、完整编辑器。
- 不写 AI。

## 5. 验收清单

- [x] Headline 结果导向：H1 为工具主词，Hero 说明写出“一键生成、换种子或风格、下载”的结果
- [x] CTA 是动词+结果：Download PNG、New map、Back to the generator
- [x] FAQ 首句直答：见 faq-schema.md
- [x] 禁用空泛 AI 味词：未使用 AI 相关表述或空泛营销词，见 claims-scan.md
- [x] 5 秒内知道 What/Who/Why/CTA：H1 + Hero 说明 + Download PNG
- [x] 每个页面文案能直接给设计排版
- [x] 禁词和合规风险已处理

## 6. 下游交接

- 给下游 Skill：中控复核后，06 design（site-design-student）。
- 下游必须读取：copy/seo-copy-freeze.md、copy/landing-copy.md、copy/faq-schema.md、copy/cta-copy.md、copy/claims-scan.md。
- 下游不能改动：冻结的 title、meta、H1/H2、FAQ、CTA；主词；C_WATCH / NO_CLEAN_NEW_WORD_TODAY；支付关闭；法律页 DRAFT。
- 详见 copy/copy-handoff-zh.md。
