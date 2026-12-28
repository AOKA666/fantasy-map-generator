# 后端实现交接 — Fantasy Map Generator

- 时间：2026-12-28 Asia/Shanghai
- 阶段：08-backend（仅本地实现，河流划痕返修）
- 状态：**[NEEDS_REVIEW]**

## 做了什么

- MVP **无业务 API**（`server.business_api=false`，`endpoints: []`）。
- 支付关闭：`backend/entitlement.json` 只读常量（`payments_enabled=false` 等）。
- 本地静态路由服务：`backend/src/local-server.mjs`，服务 `frontend/public`。
- Worker 草稿：`backend/src/worker.js` + `wrangler.toml`（**本轮未部署**）。

## 河流返修

中控退回的河流划痕在浏览器生成逻辑里。后端文件本轮未改。返修后的河流沿陆地弯曲、停在海岸；放不下像样河流时不画。详见 `frontend/handoff-07-08-2026-12-28.md`。

## 自检证据（工程实现自检，不是 QA）

浏览器：无头 Chrome 打开本地 `http://127.0.0.1:8787/`，通过页面控件设置 seed / 类型 / 风格 / 尺寸后导出画布。

目视：
- world ORRIS4821：河流弯曲，从内陆弯到海岸，停在岸边，没有直线划痕，没有平行直线。
- continent ORRIS4821：多条弯曲河流，停在海岸，没有直线划痕。atlas 风格同样弯曲。
- island G9HFFREJ：弯曲河流停在海岸，原先的直线和平行划痕已消失。
- archipelago ORRIS4821、archipelago WORLD0001：岛上只有少量短的弯曲河流，停在岸边，没有直线划痕。
- ink 风格 world ORRIS4821、large world WORLD0001：河流同样弯曲并停在海岸。
- 另抽查 8 个种子 × 4 类型 × standard/large 共 64 组：保留下来的河流弯曲度都在 1.14 以上。archipelago 有 2 组没有画出河流（K3LM9Q standard、B7B7B7 large），属于放不下就省略，没有留下直线。
- 把河流临时画成品红做像素检查：三个复核样例没有河流像素落在海里；large 样例河口处有约 4 个像素贴着岸线，放大看是河口接到海岸，没有伸进海里的线段。

截图（画布导出）：
- `frontend/selfcheck/river-fix-world-ORRIS4821.png`
- `frontend/selfcheck/river-fix-continent-ORRIS4821.png`
- `frontend/selfcheck/river-fix-island-G9HFFREJ.png`
- `frontend/selfcheck/river-fix-archipelago-ORRIS4821.png`
- `frontend/selfcheck/river-fix-archipelago-WORLD0001.png`
- `frontend/selfcheck/river-fix-world-ORRIS4821-ink.png`
- `frontend/selfcheck/river-fix-continent-ORRIS4821-atlas.png`
- `frontend/selfcheck/river-fix-world-WORLD0001-large.png`
- 下载文件：`frontend/selfcheck/river-fix-download-world-ORRIS4821.png`、`river-fix-download-continent-ORRIS4821.png`、`river-fix-download-island-G9HFFREJ.png`
- 数据：`frontend/selfcheck/river-fix-selfcheck.json`，脚本 `frontend/scripts/river-fix-selfcheck.mjs`

下载：页面 Download PNG 得到的 world ORRIS4821、continent ORRIS4821、island G9HFFREJ 与当时画布逐像素一致，所以下载文件里也是弯曲河流。

确定性：上述 8 个样例各自连续生成两次，画布 PNG 完全一致。四种类型下 ORRIS4821、G9HFFREJ、WORLD0001 三个 seed 的结果互不相同。

陆地仍可见（parchment，按陆地色统计）：
- world：14.95%–20.97%（ORRIS4821 15.92%）
- continent：19.36%–27.84%（ORRIS4821 26.61%）
- island：9.41%–14.52%（G9HFFREJ 12.19%）
- archipelago：5.53%–11.58%（ORRIS4821 6.72%）
与上一轮陆地返修后的范围基本一致，没有退回几乎全海。ink 风格海面是浅色，这个颜色统计不适用，目视陆地仍在。

页面控制台没有报错。

## 上游与约束

- 上游哈希：对照 `frontend/.upstream-before.sha256`，214 个文件中只有 `stage-status.md` 不匹配。这是中控把 07/08 改成 RETURNED 留下的未提交改动，本次没有改它，也没有还原它。其余 213 个文件一致，包括 contracts/ 三份合同和 research/prd/pricing/compliance/copy/design。
- `frontend/midctrl-review-07-08.md` 是中控留下的未跟踪文件，没有改动，也没有提交。
- 冻结文案未改。
- 地图类型集合、风格名称与数量、下载尺寸像素、地名词表许可继续 pending，没有写成已确认。
- C_WATCH / NO_CLEAN_NEW_WORD_TODAY 保留。支付关闭。无业务 API。
- 未部署、未推送、未绑域名、未公开发布。未做 QA，未宣布任何 GO。

## 启动

```bash
cd /workspace/fantasy-map-generator
node backend/src/local-server.mjs
# http://127.0.0.1:8787/
```

[NEEDS_REVIEW]
