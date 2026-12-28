# 前端实现交接 — Fantasy Map Generator

- 时间：2026-12-28 Asia/Shanghai
- 阶段：07-frontend（仅本地实现，陆地覆盖返修）
- 状态：**[NEEDS_REVIEW]**
- 本地服务：`http://127.0.0.1:8787/`
- 上一版本地 commit：`7ffb579cb45d33ad235b44bd6cc8ccd683d48a28`（无 remote，未 push）

## 这次修了什么

复核发现不少种子几乎没有陆地。原因是高度场用噪声乘遮罩，海平面阈值经常把整张图压成海；archipelago 的遮罩更容易全海。

- 改 `frontend/public/js/map-generator.js`：按地图类型放置确定性陆地团块，再用噪声和角度起伏做出不规则海岸。同一 seed + mapType 仍走同一随机序列，因此同输入复现同一张图。
  - world：四个分开的锚点陆地，保证多块陆地。
  - continent：中心一块大陆，可带一座小岛。
  - island：中心一座可见岛屿。
  - archipelago：7–9 座分开的岛屿。
- 改 `frontend/public/css/design-system.css`：
  - `.map-overlay { display: flex }` 会盖掉 `hidden`，生成结束后 “Generating your map…” 仍留在地图上。补了 `.map-overlay[hidden] { display: none !important; }`。
  - 手机 ≤860px 把 “Generated fantasy world map” 移到地图下方，不再盖住比例尺或地名。该标签不是冻结文案。
- 未加 Generate。打开即有地图。失败态仍按 `isPlaceholder` 禁止把示意结果当成功下载。
- 未改冻结 title、meta、H1/H2、FAQ、CTA。

## 抽查

抽查种子（24 个）：DAEQNUQ9V、ORRIS4821、WORLD0001、AAAA1111、G9HFFREJ、SEED0001–SEED0010、MAPALPHA、MAPBETA、TESTSEED、ZXCV1234、QWERTY99、HELLOMAP、FANTASY1、NORTHSEA、SOUTHLAND。风格 parchment，尺寸 standard。陆地按画布像素中偏暖的陆地色统计，可见陆块阈值约 0.2% 画布。

修复前（`frontend/selfcheck/land-before.json`）：
- world：24 个里 6 个陆地低于约 2%。DAEQNUQ9V 为 0.12%。
- continent：4 个低于约 2%。
- island：22 个低于约 2%。
- archipelago：24 个全部低于约 2%，多数为 0。

修复后（`frontend/selfcheck/land-after-final.txt`）：

| 类型 | 陆地占比 | 可见陆块 | 低于 2% |
|---|---|---|---|
| world | 14.81%–20.89% | 每个种子 4 块 | 0/24 |
| continent | 19.31%–31.87% | 至少 1 块大陆 | 0/24 |
| island | 9.16%–14.61% | 每个种子 1 座岛 | 0/24 |
| archipelago | 5.29%–11.39% | 每个种子 7–9 座岛 | 0/24 |

同 seed ORRIS4821 + archipelago 两次生成校验和一致；换成 WORLD0001 则不同。

截图：
- `frontend/selfcheck/home-desktop-1280x900.png`：打开页随机种子 BQKTHU7XU，world，可见多块陆地。
- `frontend/selfcheck/home-desktop-seed-DAEQNUQ9V.png`：原先几乎全海的 DAEQNUQ9V，现有四块陆地，生成遮罩已消失。
- `frontend/selfcheck/home-mobile-390x844.png`：DAEQNUQ9V，首屏可见完整地图和 Download PNG；标签在地图下方。
- `frontend/selfcheck/archipelago-ORRIS4821.png`、`archipelago-WORLD0001.png`、`archipelago-AAAA1111.png`：多座岛屿。

## 仍 pending

- 地图类型集合、风格名称与数量：values_status pending。实现仍用 world / continent / island / archipelago，以及 parchment / ink / atlas。不是已确认产品选项。
- 下载尺寸像素：pixels=null。本地 standard 960×640，large 1440×960。2048 只是建议，未写成已确认产品尺寸。
- 地名词表许可仍 pending。地名继续用程序化音节。
- 域名未定，法律页 DRAFT，分析未选。
- 研究结论仍为 C_WATCH / NO_CLEAN_NEW_WORD_TODAY。

## 未做

- 未部署、未推送、未绑域名、未公开发布。
- 未做 QA，未宣布任何 GO。
- 上游 214 个文件哈希与 `frontend/.upstream-before.sha256` 一致。

[NEEDS_REVIEW]
