# Fantasy Map Generator · 07 本地返修交接（Terms 链接 + 生成脚本加载失败提示）

时间：2026-12-28 13:30 左右 Asia/Shanghai
执行：工程实现
范围：只修中控指定的两项。本地实现，不是 QA / SEO / Compliance GO，不是上线批准。

## 提交
- 返修前 HEAD：`1a7860483efc5185989cb77e2ddcefdc26e2c24a`
- 返修实现提交：`235faf46ea3a865691d73f5ce0866e5f6ca770c2`（fix(local): link Privacy Policy in /terms and show error when generator script fails）
- 本交接文件在实现提交之后单独本地提交，因此仓库最终 HEAD 是交接提交，比实现提交新一个提交。未 amend，未 push，未部署，未绑域名，未公开发布。

## 改动文件
- `frontend/public/terms.html`：第 10 节正文的 Markdown 链接改为 HTML 链接。
- `frontend/public/js/app.js`：生成脚本缺失时 boot 不再抛错，打开即显示错误，角标改为 “Map not generated”。
- `frontend/scripts/local-rework-selfcheck.mjs`：本次复测脚本（无头 Chrome + CDP）。
- `frontend/selfcheck/local-rework-2026-12-28/`：复测 JSON、截图、上游哈希校验输出。
- `frontend/handoff-07-local-rework-2026-12-28.md`：本文件。

未改：`frontend/public/js/map-generator.js`（河流算法未动）、contracts/ 三份合同、research/prd/pricing/compliance/copy/design 上游文件、`compliance/terms.md`、`stage-status.md`，以及中控和其他复核留下的未提交文件。未做分享链接。

## 1. /terms 正文 Privacy Policy 链接
- 改前：`<p>How the Site handles information is described in the [Privacy Policy](/privacy).</p>`
- 改后：`<p>How the Site handles information is described in the <a href="/privacy">Privacy Policy</a>.</p>`
- 句子含义不变。DRAFT 横幅保留。第 12 节中文占位「[本站 hello@ 地址待域名确定后填写]」保留，没有填写邮箱。
- 构建是否会覆盖：没有构建步骤。`frontend/package.json` 只有 start/serve，`backend/src/local-server.mjs` 直接把 `frontend/public/terms.html` 作为 `/terms` 返回，不会从 `compliance/terms.md` 重新生成。`compliance/terms.md` 第 56 行仍是 Markdown 写法，这是上游草案，未改。以后如果有人从该 Markdown 重新生成 HTML，需要再次转成链接。
- 复测（http://127.0.0.1:8787/terms，无头 Chrome）：
  - 第 10 节渲染为 `How the Site handles information is described in the Privacy Policy.`，其中 “Privacy Policy” 是 `href="/privacy"` 的链接。
  - 页面正文不再出现字面 `[Privacy Policy](/privacy)`。`frontend/public` 全目录检索也没有残留的 `](/` 字面 Markdown 链接。
  - 点击该链接后地址为 `/privacy`，H1 为 “Privacy Policy”。
  - DRAFT 仍在；中文 hello@ 占位仍在；页面没有邮箱地址。
  - 截图：`frontend/selfcheck/local-rework-2026-12-28/terms-privacy-link.png`（整页截图，固定页眉在中部重复出现是截图方式造成的，不是页面问题）。

## 2. 生成脚本 /js/map-generator.js 加载失败
- 原因：boot 在检查 `FMG` 之前调用 `FMG.normalizeSeed`，脚本缺失时抛 `ReferenceError: FMG is not defined`，到不了 `runGenerate` 里已有的错误分支。
- 修改：
  - 新增 `generatorMissing()`。boot 在使用 `FMG` 之前检查；缺失时调用 `showGeneratorUnavailable()` 并返回。
  - `showGeneratorUnavailable()` 把 `lastResult` 设为 `{ ok: false, isPlaceholder: true }`，显示已有文案 “Sorry, the map could not be generated in this browser. Please try again or use a different browser.”，并把角标和画布 aria-label 改为 “Map not generated”。
  - `newMap`、`randomSeed` 在 `FMG` 缺失时同样只显示错误，不调用 `FMG.randomSeed`。地图类型、风格、尺寸、种子的 change 处理都走 `runGenerate`，它原本就检查 `FMG`。
  - 生成失败（包括 Canvas 2D 不可用、生成抛错）时角标也改为 “Map not generated”；成功生成时恢复 “Generated fantasy world map”。
- 复测：用 CDP Fetch 拦截 `http://127.0.0.1:8787/js/map-generator.js`（`net::ERR_BLOCKED_BY_CLIENT`），打开首页：
  - `typeof FMG` 为 `undefined`。
  - 打开时没有未处理异常，控制台没有 error。
  - 覆盖层可见，文字为 “Sorry, the map could not be generated in this browser. Please try again or use a different browser.”
  - 角标为 “Map not generated”，不再是 “Generated fantasy world map”。画布 aria-label 同样为 “Map not generated”。
  - 点 Download PNG：没有下载事件，下载目录没有新文件，状态文字为 “The download did not start. Please try again.”，错误提示仍在。
  - 再点 New map、Random seed，并触发 mapType / seed 的 change：仍无异常，仍显示错误，没有下载文件。
  - 截图：`frontend/selfcheck/local-rework-2026-12-28/generator-blocked-open.png`、`frontend/selfcheck/local-rework-2026-12-28/generator-blocked-download.png`

## Canvas 2D 不可用（回归）
- 在页面脚本执行前让 `HTMLCanvasElement.prototype.getContext('2d')` 返回 null，然后打开首页。
- 打开即显示 “Sorry, the map could not be generated in this browser. Please try again or use a different browser.”，无异常。角标为 “Map not generated”。
- 点 Download PNG 没有下载文件。
- 截图：`frontend/selfcheck/local-rework-2026-12-28/canvas2d-unavailable-open.png`

## 正常首页与河流（回归）
- 正常打开首页：`typeof FMG` 为 object，覆盖层隐藏，角标为 “Generated fantasy world map”，有地图，无异常。截图：`frontend/selfcheck/local-rework-2026-12-28/home-normal-open.png`
- world ORRIS4821、continent ORRIS4821、island G9HFFREJ：同一设置连续生成两次，PNG 完全相同；并且与已接受的河流返修图 `frontend/selfcheck/river-fix-world-ORRIS4821.png`、`river-fix-continent-ORRIS4821.png`、`river-fix-island-G9HFFREJ.png` 逐字节相同。河流仍是弯曲的，停在海岸，没有退回直线划痕。陆地占比分别为 15.92%、26.61%、12.19%。
  - `frontend/selfcheck/local-rework-2026-12-28/river-check-world-ORRIS4821.png`
  - `frontend/selfcheck/local-rework-2026-12-28/river-check-continent-ORRIS4821.png`
  - `frontend/selfcheck/local-rework-2026-12-28/river-check-island-G9HFFREJ.png`
- 正常下载：`fantasy-map-ORRIS4821.png` 与画布一致。
- 复测数据：`frontend/selfcheck/local-rework-2026-12-28/rework-selfcheck.json`

## 其他约束
- 支付关闭：响应头 `x-fmg-payments-enabled: false`；`/login` `/pricing` `/checkout` 为 404。
- 研究结论保持 C_WATCH / NO_CLEAN_NEW_WORD_TODAY。
- 地图类型集合、风格名称与数量、下载尺寸像素、地名词表许可继续 pending。
- 域名未提供，未编造域名或邮箱。法律页仍为 DRAFT。

## 上游哈希
- `sha256sum -c frontend/.upstream-before.sha256`：只有 `stage-status.md: FAILED`，其余全部 OK。
- `stage-status.md` 的不匹配来自中控自己的状态更新（07 RETURNED、08/10/02/04 状态行），本次没有改回，也没有提交它。
- 输出：`frontend/selfcheck/local-rework-2026-12-28/upstream-hash-check.txt`

## 工作树
- 提交后仍未提交、且本次未触碰的项：`M stage-status.md`、`compliance/evidence/`、`compliance/implementation-compliance-handoff-2026-12-28-zh.md`、`compliance/implementation-compliance-review-2026-12-28.md`、`frontend/midctrl-review-07-08-river.md`、`frontend/midctrl-review-07-08.md`、`frontend/midctrl-review-compliance-impl.md`、`frontend/midctrl-review-pm-impl.md`、`frontend/midctrl-review-seo-local.md`、`pm-gate/`、`seo/`。

## 待复核
- 两项返修交中控复核。本交接不代表任何 GO。

[NEEDS_REVIEW]
