# f2github-page

[f2github](https://github.com/guwan/f2github) 的官方网站，部署在 GitHub Pages。

站点地址：<https://guwan.github.io/f2github-page/>

## 本地预览

无需构建工具，直接用浏览器打开 `index.html`，或起一个静态服务器：

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## 部署

1. 在 `guwan/f2github-page` 仓库进入 **Settings → Pages**。
2. Source 选择 **Deploy from a branch**。
3. Branch 选择 `main`，目录选择 `/ (root)`，保存。
4. 等待数分钟后访问 <https://guwan.github.io/f2github-page/>。

也可以添加 `.github/workflows/pages.yml` 改用 GitHub Actions 部署，当前方案不需要任何 CI。

## 内容维护

- `index.html`：页面结构与文案
- `assets/styles.css`：样式
- `assets/app.js`：移动端导航、复制按钮、最新 Release 查询
- `favicon.svg`：站点图标

发布版本信息通过 GitHub API 从 `guwan/f2github` 的 latest release 读取；无发布记录时显示兜底文案，不影响页面使用。

## 许可

[MIT](LICENSE)
