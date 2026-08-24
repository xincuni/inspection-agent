# 智能巡检 Agent 公开展示站

这是一个完全静态、使用脱敏演示数据的 Agent 展厅，不连接 Hermes、Thanos、飞书或任何 API。

## 本地预览

直接打开 `docs/index.html`，或在 `docs` 目录启动任意静态文件服务器。

## 发布到 GitHub Pages

1. 把本目录提交到一个 GitHub 仓库。
2. 打开仓库的 **Settings → Pages**。
3. 在 **Build and deployment** 中选择 **Deploy from a branch**。
4. 选择发布分支（通常为 `main`），目录选择 `/docs`。
5. 保存并等待 GitHub 生成公开网址。

站点没有依赖、构建步骤、环境变量或密钥。

## 文件

- `docs/index.html`：页面结构与文案
- `docs/styles.css`：完整响应式样式
- `docs/chart.css`：演示趋势图样式
- `docs/app.js`：本地模拟巡检交互，不含网络请求
- `docs/.nojekyll`：确保 GitHub Pages 直接发布静态文件

## 安全说明

- 页面 CSP 将 `connect-src` 设置为 `none`。
- 没有表单、统计脚本、Cookie 或第三方资源。
- 所有集群、服务、指标和时间均为演示内容。
- 不要向 `docs` 目录添加任何 App Secret、Token、服务器地址或真实业务数据。
