# Project Control Board

项目：fantasy-map-generator
种子词 / 主词：Fantasy Map Generator
域名：未提供。正式上线前必须有域名，但不阻断调研。
目标市场：US / English（默认，[待确认]）
项目类型：工具站（待调研确认）
当前模式：automation_factory
当前状态：RUNNING
事实源：本目录 Kanban + project-control.md

启动：Lock 于 2026-12-28 11:41 Asia/Shanghai 说「根据这个主词，用做站流水线给我做一个网站：Fantasy Map Generator」。
必须按流水线逐阶段派专职 Bot。上一阶段经中控验收后，才能派下一阶段。不要一口气做页面再补阶段记录。
独立 QA 由 QA验收负责，实现方不得自证。

## 学员只需要处理
- [ ] 域名是否已注册
- [ ] 是否允许生产部署
- [ ] 是否允许公开发布/外链提交
- 支付保持关闭，除非 Lock 另行授权

## 约束
- 本轮请求是做站，不是上线授权。不要部署、不要推送、不要绑域名、不要提交目录或 Search Console。
- 不要为上传预览发起需要 Lock 逐个点同意的操作。
- 公开联系邮箱只能是站点自己的 hello@域名；没有域名就不要编邮箱。
- 不写公司法定名称，不写具名管辖法律。
- 没有证据的搜索量、难度、流量不要编造。
- Lock 做垂直细分小站。约 800 月搜索对他来说够用，但这不是自动否决更小词的门槛。调研仍须给出趋势、工具意图、SERP 可进入性和机会分级。
- 不要复制其他项目的密钥、结论或页面当本轮产物。
- 不要改动其他已有站点。

## 自动流水线
- 01 research：关键词调研
- 02 PRD：调研与产品
- 03 pricing：调研与产品
- 04 compliance：合规法务
- 05 copy：文案与设计
- 06 design：视觉设计
- 07 frontend / 08 backend：工程实现
- 09 QA：QA验收（独立验收，实现方不得自证）
- 10 SEO / 11 launch / 12 review：上线增长。上线和公开发布未授权。

## 当前状态
- running：07 frontend、08 backend
- waiting：实现后的 SEO / PM / 合规复核及之后
- blocked：域名未提供
- done：00 setup（项目板已建）；01 research（DONE_FOR_PIPELINE，C_WATCH，不是 BUILD_NOW）；02 PRD（DONE_FOR_PIPELINE，执行草案，不是 PRD Gate 通过）；03 pricing（DONE_FOR_PIPELINE，继续免费，不是 Pricing Gate 通过）；04 compliance（DONE_FOR_PIPELINE，合规草案，不是 Compliance GO）；05 copy（DONE_FOR_PIPELINE，文案冻结草案，不是 SEO-Copy Freeze Gate 通过）；06 design（DONE_FOR_PIPELINE，设计草案，不是 Design Source Gate 通过）
