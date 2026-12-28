# 域名年龄与 Tranco

采集：2026-12-28 Asia/Shanghai。
RDAP：`https://rdap.org/domain/<domain>`。
Wayback：availability API 的 closest snapshot，查询时间戳 1996-01-01。closest 不是严格的首次存档，只作旁证。首次存档不是产品上线年，也不是 Ahrefs DR。
Tranco：公开权威度代理，不是 DR。空 ranks 记为 not_on_list。采用各域名返回记录中日期最大的一条。

近三年口径：当前 RDAP 注册日在 2023-12-28 或之后，相对 2026-12-28。

| 站点 | RDAP 注册日 | Wayback closest | Tranco 最新 | 近三年 |
|---|---|---|---|---|
| fantasymapgenerators.com | 2026-07-16 | 2022-01-17 | not_on_list | 当前注册在近三年内，但 2022 年已有存档，可能是域名复用。不能把 2026-07-16 直接当成产品首次出现。 |
| fantasygen.net | 2025-06-17 | 2025-07-09 | not_on_list | 是 |
| inkarnate.com | 2011-06-07 | 2002-11-21 | 2026-12-27 rank 105230 | 否。Wayback 早于当前 RDAP 注册日，可能复用或注册记录变更。 |
| redblobgames.com | 2011-09-28 | 2012-03-07 | 2026-12-27 rank 168851 | 否 |
| reedsy.com | 2013-11-23 | 未另取 | 2026-12-27 rank 22207 | 否 |
| thebookdesigner.com | 2009-09-12 | CDX 2009-09-29 | 2026-12-27 rank 410884 | 否 |
| orogen.studio | 2026-02-24 | 2026-03-02 | 2026-12-27 rank 2284412 | 是 |
| fantasytowngenerator.com | 2020-05-24 | 2021-03-14 | not_on_list | 否 |
| dungeonscrawl.com | 2020-05-24 | 未取 | 2026-12-27 rank 568016 | 否 |
| ziva.sh | RDAP 404，注册日未取得 | 2025-11-09 | 2026-12-27 rank 912099 | 注册日未知。存档从 2025-11 出现，不能单独当作注册日。 |
| adobe.com | 1986-11-17 | 未取 | 2026-12-27 rank 68 | 否，大平台 |
| github.com | 未取 RDAP | 未取 | 2026-12-27 rank 31 | 大平台 |
| reddit.com | 未取 RDAP | 未取 | 2026-12-27 rank 120 | 大平台 |
| Azgaar/Fantasy-Map-Generator 仓库 | GitHub API created_at 2017-03-16 | azgaar.github.io 根路径 CDX 2018-09-24，状态 404 | github.com rank 31 | 否。仓库创建于 2017，不是近三年新站。stars 6326 不是流量。 |

inkarnate.com、metos.app、inkling.digital、mapmage.app 的 RDAP 另存于 rdap/。metos.app 注册 2022-04-22，超过三年。inkling.digital 注册 2026-06-30。mapmage.app 注册 2025-11-27。这三家只出现在对照词记录里，不并入主词近三年计数。
