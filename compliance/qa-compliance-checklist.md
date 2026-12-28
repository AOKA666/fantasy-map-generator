# QA 合规验收点 — Fantasy Map Generator（04 合规草案）

用于实现后的 04 合规复核与 09 QA。当前无实现，全部为待检查项。独立 QA 由 QA验收负责，实现方不得自证。不是 Compliance GO。保留 **C_WATCH / NO_CLEAN_NEW_WORD_TODAY**。

## P0
- [ ] /privacy、/terms、/contact 返回 200，内容与本目录草案经中控复核后的版本一致
- [ ] 公开发布前 DRAFT 标记已由中控确认处理；本地草案阶段保留 DRAFT
- [ ] 所有页面页脚有 Privacy、Terms、Contact 链接，点击不 404
- [ ] 全站无任何邮箱，或只显示站点自己的 hello@域名；无 Gmail、privacy@、support@、占位邮箱
- [ ] /contact 在域名确定前不显示邮箱
- [ ] 无公司法定名称、无具名管辖法律
- [ ] 无登录、注册、账户、支付、结账、价格、积分入口；/pricing、/login、/checkout 等不存在或真实 404
- [ ] 无上传入口；网络面板确认生成与下载不向服务器发送地图数据或生成设置
- [ ] 无 AI 图像生成请求
- [ ] 下载 PNG 实测无水印
- [ ] 页面无 claims-restrictions.md 中的禁用表达（best、official、free forever、unlimited、guaranteed、AI-powered、open source、用户数等）
- [ ] 不冒充 Azgaar 或 Inkarnate；title、H1、meta 不含其品牌词；页脚有非官方声明
- [ ] 无竞品截图、竞品地图、竞品 logo、竞品文案原句
- [ ] 主词仍是 Fantasy Map Generator；无观察池窄词或品牌词落地页
- [ ] 生成失败时显示可读提示，不用空白或占位图冒充结果

## P1
- [ ] 地名词表来源与许可有记录；第三方词表许可已确认，或使用自制音节规则
- [ ] 字体、图标、纹理来源与许可有记录，许可允许网页使用与下载图渲染
- [ ] 浏览器实测 Cookie / localStorage / sessionStorage 清单与 Privacy §4 一致
- [ ] 第三方请求清单（字体、CDN、分析）与 Privacy §6、§7 一致；未披露的第三方不得存在
- [ ] 若接入分析：Privacy 已更新，事件参数符合 data-contract §6
- [ ] 若实现 localStorage（P1）：只保存 GeneratorInput，Privacy §4 条件披露成立
- [ ] 若实现分享链接（P1）：Privacy §5 已披露
- [ ] 托管方与日志口径已确认并写入 Privacy §3
- [ ] 未启用的 /cookies、/refund 无链接指向，直接访问为 404 或 308
- [ ] 别名路径 308 到 canonical；尾斜杠版本跳转正确
- [ ] 未知路径真实 404

## P2
- [ ] 法律页 Last updated 为实际定稿日期
- [ ] 移动端页脚链接与法律页可读
- [ ] sitemap 含 /privacy、/terms、/contact
