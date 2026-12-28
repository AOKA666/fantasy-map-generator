# Route Contract 初稿 — Fantasy Map Generator

阶段：02-product 草案，供文案、设计、前后端和 SEO 复核使用。域名未提供，canonical 中的域名待定，用 `[DOMAIN]` 占位。

## 路由表

| 路径 | 类型 | HTTP | index | canonical | 渲染 | 必需内容 | 失败行为 |
|---|---|---|---|---|---|---|---|
| / | 工具首页 | 200 | index | https://[DOMAIN]/ | 静态 HTML + 客户端生成 | H1 含 Fantasy Map Generator；生成器；Download PNG；How it works；FAQ；页脚链接 | 生成失败显示可读错误，不白屏 |
| /privacy | 法务 | 200 | index（合规可改） | https://[DOMAIN]/privacy | 静态 | 合规阶段文本 | 不得 404 |
| /terms | 法务 | 200 | index（合规可改） | https://[DOMAIN]/terms | 静态 | 合规阶段文本 | 不得 404 |
| /contact | 联系 | 200 | index（合规可改） | https://[DOMAIN]/contact | 静态 | 域名确定后：站点自己的 hello@[DOMAIN]；域名未定前：不写邮箱 | 不得 404；不得出现编造邮箱 |
| /robots.txt | 文件 | 200 | — | — | 静态 | 允许抓取公开页；Sitemap 行待域名确定 | — |
| /sitemap.xml | 文件 | 200 | — | — | 静态 | /、/privacy、/terms、/contact | — |
| 其他 | 404 页 | 404 | noindex | 无 | 静态 | 回到首页的链接 | 返回真实 404 状态码，不用 200 软 404 |

## 可选状态路由
- `/?seed=<seed>&type=<type>&style=<style>&size=<size>`：P1 分享链接。带参数的 URL canonical 指向 `/`，不单独收录。参数非法时回退默认值，不报错页。

## 尾斜杠与重定向
- 统一无尾斜杠。`/privacy/` 301 到 `/privacy`（实现时确认托管平台默认行为）。
- www 与裸域统一方式待域名确定 [待确认]。

## 禁止出现的路由
- /pricing、/login、/signup、/checkout、/account。
- 观察池窄词和品牌词的独立落地页。

## 导航合同
- Header：站点名 → /；How it works、FAQ 为首页锚点。
- Footer：/privacy、/terms、/contact；非官方声明。
- 所有页面的页脚链接一致，避免法务页 404。

## 联系方式合同
- 公开联系邮箱只能是站点自己的 hello@域名。域名未提供，当前不写邮箱。
- 不写公司法定名称，不写具名管辖法律。

> 约束：主词 Fantasy Map Generator 不变；机会分级保持 C_WATCH，当天结论保持 NO_CLEAN_NEW_WORD_TODAY。
