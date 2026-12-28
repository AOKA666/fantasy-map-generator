# Refund 口径 — Fantasy Map Generator

状态：草案 [NEEDS_REVIEW]。产品披露核查，不是律师意见，不是 Compliance GO。保留 **C_WATCH / NO_CLEAN_NEW_WORD_TODAY**。

## 结论
- **当前不适用，不设独立 /refund 页，不写退款政策。**

## 理由
- project-control.md：支付保持关闭，除非 Lock 另行授权。
- prd/prd-v1.md NOT-DO：不做支付、订阅、积分、定价页结账。
- prd/route-contract.md：禁止 /pricing、/checkout。
- MVP 免费、免注册、无付费墙、无积分。当前没有购买，也就没有可退款的交易。写退款政策会假装存在购买。
- 03 pricing 中控复核（pricing/midctrl-review.md）：结论继续免费，只有免费范围，不设付费档，不写付费价格，支付关闭。与本口径一致。

## 页面口径
- terms.md 第 2 节只写：The Site currently does not offer paid features, payments, subscriptions, or credits. No purchase can be made on the Site.
- 页脚不加 Refund 链接。
- 不出现价格、套餐、退款期限或“money-back”等表述。

## 触发重评
- 若 Lock 以后授权支付：须先确定支付服务商、价格、退款规则，补 Refund 口径（独立页或并入 Terms），并更新 Privacy 的支付数据披露，之后才能收费。支付服务商与规则届时 [待确认]，由 Lock 或中控决定。
