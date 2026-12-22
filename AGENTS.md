# SUASM — Liquid Glass 项目说明

suasm.com 的源码仓库，由 Jiang 维护，Muse 负责网站运维。沟通用简体中文，代码与技术标识用英文。

## 结构

- `src/components/`：液态玻璃组件与公开 API；`src/components/upstream/` 为玻璃渲染引擎。
- `src/site/`：suasm.com 文档站（导航、示例、更新日志、样式）。
- `public/`：静态资源与给 Coding Agent 的技能文件。
- `dist/`、`dist-lib/` 是构建产物，不进仓库。

## 常用命令

```sh
npm ci          # 首次或 lockfile 变化后
npm run dev     # 本地预览
npm run check   # 类型检查
npm run build   # 类型检查 + 文档站与组件库构建
```

## 维护规则

- 作者 TuDouPn/LiquidGlass-Vue 有新版本时直接更新到本仓库并部署 suasm.com，作者的更新记录一并同步进网站更新日志；不用等 Jiang 逐次确认。
- 更新时保留 SUASM 品牌、LUX 标题、演示地点香港和站内已有记录；页脚与 LICENSE 里的 MIT 署名（TuDouPn、Bilal Abdullah Gürşen）必须保留。
- 页面文案和提交信息里不写「同步上游」「二创」；版本更新的提交写「更新到 vX.Y.Z」加一句话内容。
- 只做明确指定的改动，不自作主张加板块、改版式或换品牌文案。
- 部署前先备份服务器站点目录，构建通过、公网验证 200 后再推送仓库。
- 凭据不进仓库、不进提交信息。
