# 后端实现交接 — Fantasy Map Generator

- 时间：2026-12-28 Asia/Shanghai
- 阶段：08-backend（仅本地实现）
- 状态：**[NEEDS_REVIEW]**

## 做了什么

- MVP **无业务 API**（`server.business_api=false`，`endpoints: []`）。
- 支付关闭：`backend/entitlement.json` 只读常量（`payments_enabled=false` 等）。
- 本地静态路由服务：`backend/src/local-server.mjs`
  - 服务 `frontend/public`
  - 尾斜杠 301
  - 禁止路由与未知路径真实 404（返回 404.html）
  - `/api/*` → 404 JSON `no_business_api`
- Worker 草稿：`backend/src/worker.js` + `wrangler.toml`（**本轮未部署**）。
- 无 D1/R2/Auth/支付密钥；无用户/订单表。

## 陆地覆盖返修

本轮陆地问题在浏览器生成逻辑，后端文件未改。本地服务仍是 `http://127.0.0.1:8787/`。

## 启动

```bash
cd /workspace/fantasy-map-generator
node backend/src/local-server.mjs
# http://127.0.0.1:8787/
```

## 未做

- 未创建 Cloudflare 资源，未 deploy，未 push。
- 未接支付/登录/分析。
- 未做 QA，未宣布 GO。

[NEEDS_REVIEW]
