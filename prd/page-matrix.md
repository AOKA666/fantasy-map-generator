# 页面矩阵 — Fantasy Map Generator

阶段：02-product 草案。域名未提供，用 `[DOMAIN]` 占位。机会分级保持 C_WATCH / NO_CLEAN_NEW_WORD_TODAY。
英文 H1/H2/CTA 是 SEO-copy 输入草案，不是冻结文案。

| URL | index/noindex | 主词/目标词 | H1（草案） | H2（草案） | CTA | schema | 内链 | 素材/数据需求 | 用户任务 |
|---|---|---|---|---|---|---|---|---|---|
| / | index | Fantasy Map Generator | Fantasy Map Generator | How it works；FAQ（Can I create fantasy maps online for free? 等） | Generate / New map；Download PNG | WebApplication（applicationCategory: DesignApplication 或 UtilitiesApplication，待 SEO 复核）、FAQPage（仅当页面真实展示 FAQ） | → /privacy、/terms、/contact；锚点 #how-it-works、#faq | 生成器控件、地图画布、风格预设、地名生成用词表（许可 [待确认]）、OG 图（本站自己生成的地图） | 生成并下载一张奇幻世界地图 |
| /privacy | index，合规阶段可改 noindex | 无 | Privacy Policy | 按合规阶段输出 | 返回首页 | 无 | → /、/terms、/contact | 合规阶段文本 | 了解数据处理 |
| /terms | index，合规阶段可改 noindex | 无 | Terms of Use | 按合规阶段输出 | 返回首页 | 无 | → /、/privacy、/contact | 合规阶段文本 | 了解使用条款 |
| /contact | index，合规阶段可改 noindex | 无 | Contact | 无 | 返回首页 | 无 | → /、/privacy、/terms | 域名确定后才写站点自己的 hello@[DOMAIN]；域名未定前不写任何邮箱 | 联系站点 |
| 任意未知路径 | noindex，HTTP 404 | 无 | Page not found | 无 | Back to the generator | 无 | → / | 无 | 回到工具 |

技术文件（不是页面）：/robots.txt、/sitemap.xml、/favicon.ico、/og-image.png。

## 明确不建的页面
- /fantasy-city-map-generator、/fantasy-world-map-generator、/fantasy-map-maker、/fantasy-map-creator、/dnd-map-generator：观察池窄词，不做独立落地页，不替换主词。
- /azgaar、/inkarnate 或任何品牌对比页：品牌词，不做。
- /pricing、/login、/signup、/account、/checkout：MVP 不做，支付保持关闭。
- /blog 及内容矩阵：本站是工具站，不是内容站。

## 每个 indexable 页面的价值
- /：工具本身，用户在此完成生成和下载。
- /privacy、/terms、/contact：信任与合规必需页，避免 404；不承担获客。
