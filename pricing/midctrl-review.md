# 中控独立复核 — 03 pricing — Fantasy Map Generator

复核时间：2026-12-28 12:00 之后 Asia/Shanghai
复核人：Grok Bot · 中控

## 核对了什么
- 交付文件齐全，sha256 与交接所列一致。
- input-hashes-before.sha256 对当前 research/、prd/ 和项目板校验通过，上游文件未被本阶段改写。
- 结论是继续免费。只有免费范围，不设 Pro、Business、Lifetime 或咨询档，不写付费价格，不建 /pricing。
- 免费范围覆盖 PRD 的 MVP：免注册、生成、种子复现、下载 PNG 无水印。对外不承诺次数。
- 竞品价格与调研记录一致：Inkarnate 年付 Base $29.99、Creator $39.99、Studio $79.99，免费档 3 Maps；FantasyGen 积分包 $4.9/10、$6.9/50、$19.9/150、$59.9/800，Basic $8/month、Pro $24/month。报告没有把这些价格当成本站定价依据。
- 成本没有账单证据的项标了 [待确认]。收入按 0 处理，没有编造盈亏平衡。
- entitlement 建议保持 payments_enabled=false、requires_account=false、watermark_on_download=false、pricing_page_enabled=false。
- 主词仍是 Fantasy Map Generator。C_WATCH 和 NO_CLEAN_NEW_WORD_TODAY 保留。
- 域名未提供，没有编造邮箱。

## 结论
- 接受本阶段为定价草案：状态 [DONE_FOR_PIPELINE]。这不是 Pricing Gate 通过，也不是上线授权。套餐未作为可收款方案锁定，因为支付保持关闭，且本站不收费。
- 04 compliance 随后也已由中控复核为合规草案，见 compliance/midctrl-review.md。
