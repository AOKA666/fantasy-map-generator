# Cookie 说明（并入 Privacy 的草案，不单独成页）— Fantasy Map Generator

状态：草案 [NEEDS_REVIEW]。04 建议当前**不设独立 /cookies 页**。产品披露核查，不是律师意见，不是 Compliance GO。保留 **C_WATCH / NO_CLEAN_NEW_WORD_TODAY**。

## 判断依据
- prd/data-contract.md 未写任何 Cookie。
- MVP 无账户、无登录；支付保持关闭。
- 分析事件只是“供后续埋点”，工具选择由后续阶段决定，当前未选定、未接入。
- localStorage 键 `fmg:last-input` 是可选 P1，且 localStorage 不是 Cookie，但仍属浏览器本地存储，需要披露。
- PRD 未写广告。

因此当前没有已知的第一方分析、广告或跨站追踪 Cookie。可能存在托管/安全基础设施为交付与防护设置的必要 Cookie [待确认，取决于托管配置]。

## 决定
- 不建 /cookies，页脚不加 Cookies 链接。
- Cookie 与本地存储口径写入 privacy.md 第 4 节。
- 不放假的 Cookie 同意横幅；若以后接入非必要 Cookie 或分析，再评估同意控件。

## English snippet（与 privacy.md §4 一致）
The Site is designed to work without advertising or tracking cookies. If the "remember last settings" feature is included, the Site may save your most recent generator settings in your browser's local storage; this stays on your device. The hosting or security infrastructure may set cookies that are needed to deliver and protect the Site. [To be confirmed with the hosting setup.]

If we later add analytics or any non-essential cookies, we will update this policy and, where required, ask for your consent before they are set.

## 触发重评
- 选定并接入任何分析工具（含会话录制类）→ 更新 Privacy，评估同意控件，必要时启用 noindex /cookies。
- 加入广告、账户、登录或支付 → 重评 Cookie 与同意。
- 实现后合规复核时，用浏览器实际检查 Cookie、localStorage、sessionStorage 与第三方请求清单，与 Privacy 对照。
