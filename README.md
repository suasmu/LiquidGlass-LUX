# SUASM · LUX 3.5 — Liquid Glass

[![CI](https://github.com/suasmu/LiquidGlass-SUASM/actions/workflows/ci.yml/badge.svg)](https://github.com/suasmu/LiquidGlass-SUASM/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE) [![LUX 3](https://img.shields.io/badge/LUX-3-42b883.svg)](https://suasm.com/)

**简体中文** · [English](README.en.md)

在线体验：[suasm.com](https://suasm.com/) · 交互组件：[suasm.com/interaction](https://suasm.com/interaction) · 仓库：[suasmu/LiquidGlass-SUASM](https://github.com/suasmu/LiquidGlass-SUASM)

SUASM 是 Jiang 自己的 Liquid Glass 网站与 LUX 3 组件项目：以 v0.7.4 结构为底，加入导航透镜、随机展示、彩色胶囊、风景玻璃轮播、组件一览双排卷曲，以及 Mose 102 个交互组件的站内集成。玻璃表面实时折射背后的颜色与图案，边缘带高光与轻微色散；交互组件在本站框架内运行，不跳转外部站点。

> 版本口径：本站保持 v0.7.4 底子，只加入新东西，不整版替换已改好的内容；后续新功能以隔离副本/新条目方式增量加入。

## 效果展示

| 场景 | 说明 | 截图（入仓时放 `docs/assets/`） |
| --- | --- | --- |
| 首页 | 浮动卡与「动手试试」九卡每次刷新随机排位；交互区两排滑动 | ![首页](docs/assets/home.png) |
| 组件一览 | 双排大卡 marquee，左右边缘卷曲、柔焦淡出，中间清晰 | ![组件一览](docs/assets/home-index.png) |
| 交互 | Mose 102 组件列表、搜索、筛选、收藏、随机弹窗 | `v09-interaction.png` |
| 玻璃轮播 | 五张真实风景照片卡，自动播放、拖动吸附、点侧卡切换 | ![玻璃轮播](docs/assets/carousel.png) |
| 按钮组 | 嵌套分组、水滴透镜拖动吸附、图标 reveal | ![按钮组](docs/assets/button-group.png) |
| 导航透镜 | 顶部胶囊点击与拖动跟手、松手吸附跳转 | `nav-lens-dragging.png` |

演示视频：[docs/assets/preview.mp4](docs/assets/preview.mp4)

## 项目原理

### 1. Liquid Glass 组件层（LUX 3）

- 组件在 `src/components/`，玻璃渲染引擎在 `src/components/upstream/`，站点在 `src/site/`。
- 背景折射依赖 WebGL2：引擎采样组件背后的颜色/图案，经折射、色散、磨砂与边缘高光合成玻璃表面；WebGL2 不可用时回退 CSS 磨砂样式。
- 动态背景可用 `GlassCard` 的 `live` 属性持续采样；静态背景用默认设置省电。
- 扫幕转场依赖 View Transition API，`sweepPage()` 返回 `false` 时执行原本的页面更新逻辑。
- 自定义动画玻璃体可用实验性 API `getGlassEngine()` / `GlassEngine` / `GlassView` 与组件共享同一引擎；服务端或 WebGL2 不可用时返回 `null`，须保留静态回退。

### 2. Mose 交互集成（102 个 Web Components）

- 入口：顶部导航「交互」→ `/interaction`，详情 `/interaction/<slug>`；旧路径跳转新路径；目录数据 `/mose/catalog.json` 共 102 条。
- 分类：动效与交互 22、按钮与控件 22、卡片与媒体 19、工具与面板 16、视觉背景 12、文字与排版 11。
- 框架为中心：本站 Liquid Glass 只套外框（卡片、顶部胶囊、弹窗、按钮），不改变组件尺寸与本来效果，不加白框；组件 1:1 真实渲染，无 zoom、无拉伸。
- 原生 Web Component：每个组件独立自定义元素（开放式 Shadow DOM），不依赖 LUX 运行时；详情页提供 AI 提示词、用法、源码、MCP 说明、参数调节与下载（单个/全部 zip）。
- 目录驱动：中文名、英文原名、说明、分类、提示词、属性、事件、示例共用同一份数据，列表/搜索（⌘K）/筛选/排序/收藏夹/我的喜欢/随机弹窗共用。
- 性能：点击立即弹骨架、悬停/触摸预加载、卡片玻璃渐变底代替逐张 backdrop-filter、网格分批 24 张、content-visibility、缩略图懒加载异步解码。
- 中文优先：组件名中文为主、英文原名并列；代码、标签名、属性/事件名、MCP 键名保留英文，保证可直接复制。

### 3. 首页动态展示

- 交互两排滑动：每排 9 个、刷新随机抽 18 个互不重复，上排左移下排反向，边线容器内 overflow hidden + 边缘 mask 渐隐，悬停/聚焦暂停，`prefers-reduced-motion` 静止。
- 组件一览：双排大卡（320×176、间距 16、9+9），上排 78s、下排 88s 反向；容器约 1152px，中间清晰、左右半露卷曲模糊；纯白底、细浅灰双层卡框。
- 边缘卷曲使用 CanvasUI Bend（HTML-in-Canvas + WebGL 圆弧折叠：zone 128 / angle 76 / rounding 108 / perspective 760 / direction in，旋转 -90° 横向化）。**仅作为本站的一部分使用，不作为组件再分发，其源码不随本仓库提供**（见许可证一节）。
- 彩色胶囊背景：两排实色胶囊滑动（56×24px、间距 8px），颜色 `#0a84ff/#ff6b3d/#30d158/#ff375f/#ffd60a/#bf5af2`。
- 玻璃轮播：五张风景照片（雪山湖泊、沙漠落日、森林晨雾、海岸礁石、城市夜幕），本地 WebP，自动 4.5 秒、悬停/聚焦/拖动暂停、拖动吸附、点侧卡、键盘与手机滑动。

### 4. 增量新功能（隔离副本）

新功能只增不改：以隔离副本 `src/components-v09/` 加入新条目——玻璃材质 `/components/glass-surface`、分组搜索 `/components/grouped-search`、弹性底部导航 `/components/elastic-tab-bar`、旋转风景 `/components/hero-scene`；实时采样 live/hybrid 作为变体合并进分段控件 `/components/tabs`，不单独成条目。顶部导航为透镜拖动胶囊（400×44，点击跳转、拖动跟手松手吸附、方向键、手机汉堡菜单）。

## 制作过程

1. 以 LiquidGlass-Vue v0.7.4 为底换 SUASM 品牌与文案，保留 MIT 署名。
2. 集成 Mose 102 组件：真实组件 JS、缩略图、媒体素材、catalog 与许可证随站；中文命名、随机弹窗、点赞收藏、详情页签与下载。
3. 首页改造：随机九卡、交互两排滑动、彩色胶囊、风景轮播、导航透镜、按钮组水滴透镜。
4. 组件一览：从文字列表改双排大卡 marquee，逐项对照 CanvasUI 真实效果与开源参数（容器宽、卡尺寸、边缘衰减、速度、底色卡框）调到一致；虚线框按站长要求不加。
5. 验收方式：本地同构建截图 + 公网 HTTP/浏览器实测；改完换缓存哈希，强刷可见；只改明确指定的一处，不乱改其他组件。

## 组件清单

### Liquid Glass（LUX）

| 分类 | 组件 |
| --- | --- |
| 操作 | `GlassButton`、`GlassActionButton`、`GlassButtonGroup`、`GlassTabBar`、`GlassTabs`、`GlassSlideToConfirm`、`GlassSwipeList`、`GlassDropdownMenu`、`GlassMenu` |
| 展示 | `GlassCard`、`GlassCarousel`、`GlassBadge`、`GlassPopover`、`GlassAccordion` |
| 表单 | `GlassInput`、`GlassSearch`、`GlassSelect`、`GlassSlider`、`GlassSwitch`、`GlassCheckbox`、`GlassRadioGroup`、`GlassRadio`、`GlassDateReel` |
| 反馈 | `GlassThinkingOrbs`、`GlassSheet`、`GlassDialog`、`GlassToaster` 与 `toast()` |
| 页面转场 | `sweepPage()` 与 `sweepFrom()` |
| 新增条目 | 玻璃材质、分组搜索、弹性底部导航、旋转风景；分段控件含实时采样变体 |

完整导出见 `src/components/index.ts`，交互示例见 `src/site/examples/`。

### 交互组件（Mose）

102 个，六分类（见上）。每个组件详情页含中文名/英文原名、演示、AI 提示词、用法（HTML/React）、源码、MCP、说明、参数调节、下载。

## 开发者详情

### 环境与命令

需要 Node.js 22.12 或更高版本，LUX 3.5。

```sh
npm ci          # 首次或 lockfile 变化后
npm run dev     # 本地预览文档站
npm run check   # LUX + TypeScript 类型检查
npm run build   # 类型检查 + 文档站与组件库构建
npm run build:lib
npm run preview # 预览已构建文档站
```

### 目录结构

```text
src/components/       Liquid Glass 组件与公开 API
src/components/upstream/  玻璃渲染引擎
src/components-v09/   增量新功能隔离副本
src/site/             suasm.com 站点（导航、示例、样式、交互集成）
public/               静态资源、Mose 素材与许可证、轮播图片来源
docs/assets/          README 截图与演示视频
dist/                 文档站构建产物（不进仓库）
dist-lib/             组件库构建产物（不进仓库）
```

注意：`src/site/vendor-canvasui/`（CanvasUI Bend）被 `.gitignore` 排除，不进公开仓库；克隆后首页卷曲需自行按其许可证取得并放入，或回退 CSS 效果。部署密钥、凭据不进仓库。

### 安装到项目

```sh
npm install @thegw/liquidglass-vue
```

```ts
import '@thegw/liquidglass-vue/style.css'
```

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { GlassButton, GlassCard } from '@thegw/liquidglass-vue'
const count = ref(0)
</script>

<template>
  <GlassCard>
    <p aria-live="polite">已点击 {{ count }} 次</p>
    <GlassButton @click="count++">点一下</GlassButton>
  </GlassCard>
</template>
```

测试源码改动：仓库根目录 `npm run build:lib && npm pack`，再把生成的 tgz 装到 LUX 项目（文件名以实际输出为准）。

### 部署

1. 构建通过后备份站点目录（排除大目录如 suasn/ipa/appstore，如适用）。
2. 部署 `dist/` 到站点目录，公网验证首页/组件/交互返回 200 且新哈希生效。
3. 验证正常后再推送仓库；截图验收不提交仓库（或放 `docs/assets/` 精选图）。

### 贡献

欢迎 Issues 与 Pull Request。报告渲染/交互问题请附组件名、浏览器版本、复现步骤；改组件后在文档站示例验证，提交前运行 `npm run check`。只做明确指定的改动，不自作主张加板块或换品牌文案。

## 相关项目

- [suasm-ui](https://github.com/suasmu/suasm-ui) — shadcn 风格单文件液态玻璃组件，复制即用。
- [awesome-liquid-glass](https://github.com/suasmu/awesome-liquid-glass) — 液态玻璃资源清单。
- [suasm.com](https://suasm.com) — 在线演示。

## 上游与许可证

- LiquidGlass-Vue：TuDouPn 的 LUX 3 移植，源于 Bilal Abdullah Gürşen 的 Liquid Glass UI（MIT）。署名与许可证保留：[LICENSE](LICENSE) · [LICENSE.upstream](LICENSE.upstream)。
- Mose 交互组件：© 2026 Motion Kit contributors，MIT；许可证与素材说明随站保留（`public/mose/LICENSE-Mose.txt`、`public/mose/NOTICES.txt`）。
- CanvasUI Bend：© 2026 David Haz，MIT + Commons Clause；仅作为本站的一部分使用，不把组件本身再分发/出售/转授权，其源码不随本仓库提供，也不做成组件目录条目。
- 轮播风景照片：Pexels 免费可商用，来源记录在 `public/carousel/SOURCES.md`。
- 本项目其余部分采用 MIT 许可。
