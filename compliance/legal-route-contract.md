# 法律页 Route Contract — Fantasy Map Generator（04 合规草案）

状态：[NEEDS_REVIEW]。基于 prd/route-contract.md、prd/page-matrix.md。域名未提供，只用相对路径或 `[DOMAIN]` 占位。保留 **C_WATCH / NO_CLEAN_NEW_WORD_TODAY**。不是 Compliance GO。

## 1. 法律与辅助路由决定

| 路由 | 决定 | HTTP | index | 页脚链接 | 内容来源 | 理由 |
|---|---|---|---|---|---|---|
| /privacy | **必须** | 200 | 保留 index（04 不强制改 noindex） | 必须 | compliance/privacy.md | PRD 要求存在，避免 404 |
| /terms | **必须** | 200 | 保留 index | 必须 | compliance/terms.md | 同上 |
| /contact | **保留**（PRD 页面矩阵已列） | 200 | 保留 index | 必须 | 本文件第 3 节口径 | PRD 列为信任页；域名确定前不写邮箱 |
| /cookies | **当前不需要独立页** | 404 或 308 到 /privacy | — | 不加 | cookie-policy.md，并入 /privacy §4 | 无已知第一方 Cookie；无账户；支付关闭；分析未选定 |
| /refund | **当前不需要** | 404 或 308 到 /terms | — | 不加 | refund-policy.md | 支付关闭，无购买 |
| /acceptable-use | 不独立成页 | — | — | 不加 | terms.md §4 | 内容少，放 Terms 内 |

## 2. 访问与别名

- /privacy、/terms、/contact 返回 200，内容为本目录草案经中控复核后的版本。带 DRAFT 标记的文本不得作为正式内容公开发布。
- 若使用别名（如 /privacy-policy、/terms-of-service），必须 308 跳转到 canonical。
- 尾斜杠：`/privacy/` 等跳转到无尾斜杠版本（沿用 PRD，跳转码以实现时托管平台行为为准，建议 308）。
- 未启用的 /cookies、/refund：不放链接；直接访问返回真实 404，或 308 到对应法务页（工程二选一并回写）。不得出现空白页或 “coming soon”。
- 未知路径返回真实 404，noindex。
- canonical：https://[DOMAIN]/privacy 等，域名确定后填写。
- sitemap：包含 /、/privacy、/terms、/contact（沿用 PRD）。

## 3. /contact 口径（英文草案，DRAFT）

域名未定前：

> **DRAFT**
> # Contact
> A contact email for this site will be listed here once the site's domain is decided.

域名确定后：

> # Contact
> You can contact this site at hello@[DOMAIN].

- 只显示站点自己的 hello@ 地址。不放联系表单（PRD 未要求，表单会新增数据收集）。
- 不写公司法定名称。

## 4. 禁止路由（沿用 PRD）

- /pricing、/login、/signup、/checkout、/account。
- 观察池窄词与品牌词（/azgaar、/inkarnate 等）独立落地页。

## 5. 页脚合同

- 所有页面页脚一致：Privacy → /privacy；Terms → /terms；Contact → /contact。
- 非官方声明：“Not affiliated with Azgaar's Fantasy Map Generator or Inkarnate.”
- 不加 Cookies、Refund 链接。
- 域名确定前页脚不显示邮箱。

## 6. 生成器相关合规要求（给设计与工程）

| 项 | 要求 | 依据 |
|---|---|---|
| 上传 | 不提供上传入口 | PRD：不上传用户地图 |
| 网络请求 | 生成与下载不向服务器发送地图数据或设置；实现后用网络面板核对 | data-contract §4、§5 |
| 本地存储 | 若实现 P1，只用 `fmg:last-input` 保存 GeneratorInput，不存个人身份信息 | data-contract §4 |
| 分析 | 未选定前不接入；若接入，事件参数按 data-contract §6，不记录 seed 以外用户输入，并先更新 Privacy | data-contract §6 |
| 第三方资源 | 字体、图标、纹理优先自托管；来源与许可记录在案 | asset-inventory |
| AI | 不接入 AI 图像生成；未来接入须重评，密钥只写变量名 | data-contract §5 |
| 支付 | 无结账、价格、积分入口 | PRD NOT-DO |
| 水印 | 下载文件无水印 | PRD |
