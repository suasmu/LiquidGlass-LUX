<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import { version } from '../../package.json'
import { GlassAccordion } from '../components'
import { locale, t } from './locale'
import { componentUpdates } from './component-updates'

const releases = new Map<string, Array<(typeof componentUpdates)[number]>>()
for (const update of componentUpdates) {
  const release = releases.get(update.version)
  if (release) release.push(update)
  else releases.set(update.version, [update])
}

function accordionItems(changes: typeof componentUpdates) {
  return changes.map(change => ({
    value: change.component,
    title: t(...change.title),
    content: t(...change.description),
  }))
}

const updates = [
  {
    date: '2026-12-31',
    title: ['更新到 v0.11.0 · 触摸响应与轻量渲染', 'Updated to v0.11.0 · Touch response and light rendering'],
    description: [
      '滑块触摸拖动提前绘制，选择框弹层提前准备，共享渲染器减少重复绘制；弱设备自动使用轻量折射，触屏滚动时静态卡片保留画面。选择框与搜索框新增大中小三档尺寸，弹窗支持异步提交，底部导航新增面板组件。现有页面外观与定版动画不变。',
      'Sliders paint earlier while touch-dragging, select panels prepare ahead, and the shared renderer avoids duplicate work. Weaker devices switch to light refraction and static cards keep their frame while touch-scrolling. Select and Search gain three sizes, dialogs support async submit, and Tab Bar gains a panel component. Existing pages and settled animations are unchanged.',
    ],
    links: [{ path: '/components', label: ['查看全部组件', 'View components'] }],
  },
  {
    date: '2026-12-26',
    title: ['LUX 3.7 · 组件精简与展开修复', 'LUX 3.7 · Catalog trim and expand fixes'],
    description: [
      '组件精简 40 收至 30，合并重复条目并移除与液态玻璃关系弱的组件；修复展开弹窗内对话框溢出与透镜错位，详情预览区收高；性能优化主包减半，首屏加载更快。',
      'Catalog trimmed from 40 to 30, merging duplicates and removing components unrelated to liquid glass. Dialog overflow and lens misalignment in expand views are fixed, detail previews are shorter, and the main bundle is halved for faster first load.',
    ],
    links: [{ path: '/components', label: ['查看全部组件', 'View components'] }],
  },
  {
    date: '2026-12-26',
    title: ['组件精简 · 40 收至 30', 'Catalog trimmed · 40 to 30'],
    description: [
      '合并重复条目：搜索框含分组搜索、底部导航含弹性形态、数字滚动含平滑模式、操作菜单含下拉形态；通知只留消息弹窗。移除与液态玻璃关系弱的数据表格、拖拽排序、文件上传区、日历选择与验证码输入。气泡浮层改名气泡卡片，气泡提示改名悬停提示。组件库导出不变。',
      'Duplicate entries merged: Search includes grouped results, Tab Bar the elastic form, Counter the smooth mode, Menu the dropdown form; notifications keep Sonner only. Data table, sortable list, dropzone, day picker and OTP input removed. Popover and tooltip renamed for clarity. Library exports unchanged.',
    ],
    links: [{ path: '/components', label: ['查看全部组件', 'View components'] }],
  },
  {
    date: '2026-12-26',
    title: ['LUX 3.6 · 交互展开打磨', 'LUX 3.6 · Interaction expand polish'],
    description: [
      '交互组件展开框架与框内组件占比对齐参考站实测，左框收窄、左右间距收紧；组件页展开箭头还原经典样式与悬停动画，分组搜索展开居中，去掉蓝色焦点圈，修复放大全屏残影，撤掉飘雪。',
      'Interaction expand frames and in-frame component sizing now match measured reference ratios, with a narrower stage and tighter gap. The expand arrow returns to its classic style with hover motion, grouped search centers properly, the blue focus ring is gone, fullscreen expand is fixed, and snowfall is removed.',
    ],
    links: [{ path: '/interaction', label: ['体验交互组件', 'Try interactions'] }],
  },
  {
    date: '2026-12-21',
    title: ['本周更新 · 数字滚动新用法', 'This week · A new Counter idea'],
    description: [
      '给数字滚动补了一个一周进度示例：专注分钟、今日步数和本周完成率并排滚动，点「推进一天」一起更新。',
      'Counter gets a weekly progress example: focus minutes, steps today and week completion roll together when you advance a day.',
    ],
    links: [{ path: '/components/counter#examples', label: ['去试一试', 'Try it'] }],
  },
  {
    date: '2026-12-20',
    title: ['SUASM 上线 · 每周更新开始', 'SUASM launches · weekly updates begin'],
    description: [
      'SUASM 个人网站正式上线。以后每周固定更新一次新想法内容，更新记录都会写在这里。',
      'The SUASM personal site is live. New ideas ship weekly, and every update will be logged here.',
    ],
    links: [{ path: '/', label: ['回到首页', 'Back home'] }],
  },
  ...Array.from(releases, ([release, changes]) => ({
    date: changes[0].date,
    title: release === 'unreleased' ? ['待发布组件更新', 'Upcoming component updates']
      : release === '0.7.4' ? ['v0.7.4 底部导航栏拖动预览', 'v0.7.4 Tab Bar drag preview']
      : release === '0.7.3' ? ['v0.7.3 底部导航栏外观更新', 'v0.7.3 Tab Bar styling']
      : release === '0.7.2' ? ['v0.7.2 玻璃单选框', 'v0.7.2 Radio']
      : release === '0.7.1' ? ['v0.7.1 底部抽屉关闭按钮', 'v0.7.1 Sheet close button']
      : release === '0.7.0' ? ['v0.7.0 底部抽屉与滑动列表退场动画', 'v0.7.0 Sheet and Swipe List exit animations']
      : release === '0.6.0' ? ['v0.6.0 底部导航栏', 'v0.6.0 Tab Bar']
      : release === '0.6.1' ? ['v0.6.1 手风琴布局修复', 'v0.6.1 Accordion layout fix']
      : [`v${release} 组件交互修复`, `v${release} Component interaction fixes`],
    changes,
    links: release === '0.7.4' || release === '0.7.3' ? [
      { path: '/components/tab-bar', label: ['体验底部导航栏', 'Try Tab Bar'] },
    ] : release === '0.7.2' ? [
      { path: '/components/radio', label: ['体验单选框', 'Try Radio'] },
    ] : release === '0.7.1' ? [
      { path: '/components/sheet#examples', label: ['查看通知中心示例', 'View the notification example'] },
    ] : release === '0.7.0' ? [
      { path: '/components/sheet', label: ['体验底部抽屉', 'Try Sheet'] },
      { path: '/components/swipe-list#examples', label: ['切换退场动画', 'Try exit animations'] },
    ] : release === '0.6.0' ? [
      { path: '/components/tab-bar', label: ['体验底部导航栏', 'Try Tab Bar'] },
    ] : release === '0.6.1' ? [
      { path: '/components/accordion#examples', label: ['查看手风琴示例', 'View Accordion examples'] },
    ] : [],
  })),
  {
    date: '2026-12-19',
    title: ['玻璃实验室与示例代码', 'Glass Playground and example code'],
    description: [
      '选择材质预设，调节折射、色散和磨砂等参数，拖动玻璃观察效果。自选背景图片仅在本地处理。修复 Windows 换行导致复制示例时保留站内翻译依赖的问题。',
      'Choose a material preset, adjust refraction, dispersion and blur, and drag the glass over a background. Your photos stay on your device. Copied examples now omit the site translation import even with Windows line endings.',
    ],
    links: [{ path: '/playground', label: ['打开玻璃实验室', 'Open the playground'] }],
  },
  {
    date: '2026-12-17',
    title: ['首页入场动画', 'Homepage introduction'],
    description: [
      '恢复首页入场动画和标题分段显示。移动端浏览器重复触发尺寸更新时，动画可以继续播放。',
      'The homepage introduction and staged title reveal are back. Redundant resize events on mobile no longer interrupt the animation.',
    ],
  },
  {
    date: '2026-12-14',
    title: ['v0.5.2 大视口扫幕显存优化与组件目录滚动提速', 'v0.5.2 Lower sweep GPU memory on large displays and smoother catalog scrolling'],
    description: [
      '高分桌面和大窗口下触发 sweepPage 时改为由 WebGL 波浪直接完成过渡，绕过全屏 View Transition 快照，并及时释放聚拢画布、临时截图画布和转场纹理，显著降低转场瞬间的 GPU 显存峰值。组件目录页静止背景光，滚动期间复用随卡片移动的玻璃缓存并在不透明卡片内限定背景采样范围（组件展开超出卡片时自动回退整页采样）。',
      'On high-DPI and large desktop viewports, sweepPage now renders the transition directly in the WebGL wave without full-screen View Transition snapshots, and releases gather, capture and transition buffers promptly to cut peak GPU memory. The component catalog keeps its ambient light still, reuses glass reflections while scrolling until motion settles, and scopes snapshots to opaque cards with automatic full-page fallback when a control expands past the card.',
    ],
    links: [
      { path: '/components/sweep', label: ['查看扫幕转场', 'View Sweep'] },
      { path: '/components', label: ['浏览组件目录', 'Browse Components'] },
    ],
  },
  {
    date: '2026-12-14',
    title: ['v0.5.1 长列表、扫幕转场与玻璃渲染优化', 'v0.5.1 Faster lists, smoother transitions and glass rendering fixes'],
    description: [
      '下拉列表从第八项起同时展开，长列表可以更早滚动。拖动按钮时阴影不再跳动，玻璃背后的多行高亮和边框也会逐行绘制。按钮操作完成后直接展开波浪，浅色页面的波浪边缘更清晰。首页首次滑动时会复用未变化的背景快照，大幅背景图则异步解码，减少卡顿。',
      'Long lists unlock scrolling sooner because options from the eighth onward appear together. Button shadows stay steady during drags, and wrapped highlights and borders render line by line. Waves start when an action completes and have clearer edges on light pages. The home slider reuses an unchanged background on first pull, and large background images decode asynchronously.',
    ],
    links: [
      { path: '/components/select', label: ['查看选择器', 'View Select'] },
      { path: '/components/sweep', label: ['查看扫幕转场', 'View Sweep'] },
    ],
  },
  {
    date: '2026-12-13',
    title: ['开放共享玻璃引擎（实验性 API）', 'Shared glass engine (experimental API)'],
    description: [
      '从 0.5.0 起，可从包入口导入 getGlassEngine 函数和 GlassEngine、GlassView 类型。自定义动画玻璃体可与内置组件共用渲染引擎，无需复制引擎源码。该接口仍处于实验阶段，后续版本可能调整。',
      'Version 0.5.0 exports getGlassEngine and the GlassEngine and GlassView types from the package root. Custom animated glass can share the renderer with built-in components without copying the engine source. This experimental API may change in future releases.',
    ],
  },
  {
    date: '2026-12-13',
    title: ['新增思考球（Thinking orbs）', 'Introducing Thinking orbs'],
    description: [
      'GlassThinkingOrbs 用九种粒子动效展示 Agent 的工作阶段。切换状态时，粒子会从思考时的球体变成检索时的雷达，或在撰写回复时逐行排列。传入 label 即可显示带文字扫光的玻璃胶囊，可分别调节玻璃透明度和动画速度。',
      'GlassThinkingOrbs animates nine agent states. Particles morph from a sphere while thinking into a radar sweep while searching, then form lines as the agent writes. Set label to show a glass pill with shimmering text. Glass tint and animation speed are independently adjustable.',
    ],
    link: { path: '/components/thinking-orbs', label: ['试用思考球', 'Try Thinking orbs'] },
  },
  {
    date: '2026-12-13',
    title: ['思考球共享动画帧，离屏时暂停绘制', 'Thinking orbs share an animation loop and pause offscreen'],
    description: [
      '同一页面的思考球共用一个绘制循环，目标帧率为 60 FPS。文字扫光与粒子同步刷新，撰写状态会跳过画面没有变化的帧。切到后台或滚出视口后暂停绘制，开启系统的减少动态效果选项后显示静态图形。',
      'All visible orbs share one animation loop targeting 60 FPS. Text shimmer follows the particle updates, and the writing state skips identical frames. Drawing pauses offscreen and in background tabs. Reduced motion shows a still frame.',
    ],
  },
  {
    date: '2026-12-13',
    title: ['首页新增互动音量卡和思考球', 'Interactive volume card and Thinking orbs on the homepage'],
    description: [
      '首页「动手试试」区域的玻璃卡片会实时折射两条反向流动的彩色色带。拖动滑杆或点击 ±10 按钮，卡片上的音量会同步更新。点按右下角的思考球，可依次体验思考、检索、执行和撰写四种状态。',
      'In “Try them out”, the volume card refracts two bands of color moving in opposite directions. Drag the slider or use the ±10 buttons to update the volume. Tap the orb to cycle through thinking, searching, working and writing.',
    ],
    link: { path: '/', label: ['前往首页体验', 'Try it on the homepage'] },
  },
  {
    date: '2026-12-13',
    title: ['精简组件示例工具栏', 'Simpler example toolbars'],
    description: [
      '组件示例右上角不再显示 .vue 文件名。预览和代码切换、动态背景等示例开关仍可使用。',
      'Component examples no longer show the .vue filename. The Preview and Code tabs and controls such as the moving background toggle remain available.',
    ],
  },
  {
    date: '2026-12-12',
    title: ['新增滑动操作列表', 'Swipeable action list'],
    description: [
      '新增 GlassSwipeList。每行可显示标题和正文，向左滑动或点按更多按钮可展开操作。同一时间只展开一行，行距和操作按钮圆角可调。官网示例可以切换动态背景，查看拖动和悬停时的玻璃效果。',
      'GlassSwipeList shows a title and description per row. Swipe left or use the More button to reveal actions, one row at a time. Row spacing and action corner radii are configurable. Turn on the moving background in the demo to see how the glass responds to dragging and hovering.',
    ],
    link: { path: '/components/swipe-list', label: ['试用滑动操作列表', 'Try the swipe list'] },
  },
  {
    date: '2026-12-12',
    title: ['组件目录的玻璃卡片跟随背景', 'Catalog glass cards follow the moving background'],
    description: [
      'GlassCard 示例使用 Open-Meteo 显示洛阳的当前温度和当天预报。组件目录里的色带移动时，天气卡片内的折射会同步更新。卡片滚出可视区域后暂停连续刷新。',
      'The GlassCard demo uses Open-Meteo to show the current temperature and today’s forecast in Luoyang. Refraction follows the moving color bands in the catalog and pauses when the card scrolls out of view.',
    ],
    link: { path: '/components/card', label: ['查看天气卡片', 'View the weather card'] },
  },
  {
    date: '2026-12-12',
    title: ['首页滑入目录时提前绘制首屏玻璃', 'The home swipe starts rendering glass in the first viewport'],
    description: [
      '从首页滑入目录时，首屏直接挂载真实组件并启动实时折射。下方卡片提前准备预览，滚动停下来再逐个启用交互。转场期间开始滚动会提前结束扫幕，省去一次页面取样。性能测试覆盖了转场后立刻下滑的场景。',
      'Swiping into the catalog mounts the real demos in the first viewport and starts rendering refraction. Cards farther down prepare previews before they enter view, then become interactive one at a time as scrolling settles. Starting to scroll during the transition ends the sweep and saves a page capture. The performance suite covers swiping in and immediately scrolling.',
    ],
    link: { path: '/components', label: ['浏览组件目录', 'Browse the component catalog'] },
  },
  {
    date: '2026-12-12',
    title: ['v0.3.0 菜单开合动效与组合 API', 'v0.3.0 Menu animation and composition API'],
    description: [
      'GlassMenu 的触发器玻璃朝菜单方向展开，略过目标后回弹，关闭时缩回触发器。新增可组合的触发器、菜单内容和菜单项，支持复选、单选、分组、子菜单、快捷键提示和按钮组触发。原有 label 和 items 写法继续可用。文档预览可用 GlassSwitch 切换常规和快速节奏。',
      'The trigger glass travels toward the menu, overshoots and settles, then shrinks back into the trigger on close. The composable API supports checkboxes, radios, groups, submenus, shortcut hints, and triggers inside button groups. The label and items API remains available. A GlassSwitch in the docs preview lets you switch between the two tempos.',
    ],
    link: { path: '/components/menu', label: ['查看菜单示例', 'View the menu examples'] },
  },
  {
    date: '2026-12-12',
    title: ['数字滚轮与可选的滑杆读数动画', 'Number reel and optional slider readout animation'],
    description: [
      '新增 GlassCounter。只有变化的数位会滚动，连续更新时会从当前位置继续。GlassSlider 可通过 roll-value 打开滚轮，默认直接显示读数。Slider 和 Tabs 主示例均展示数字滚动，启用减少动态效果时直接显示新值。',
      'GlassCounter rolls only the digits that change and continues from their current position on rapid updates. GlassSlider keeps its plain readout by default and enables the reel with roll-value. The main Slider and Tabs examples both demonstrate it. Reduced motion shows the new value immediately.',
    ],
    link: { path: '/components/slider', label: ['查看数字滚轮', 'Try the number reel'] },
  },
  {
    date: '2026-12-12',
    title: ['减少玻璃快照的样式读取', 'Fewer style reads for glass snapshots'],
    description: [
      'DOM 快照只在绘制需要时读取圆角，并复用布局和背景样式。主玻璃引擎、聚拢和扫幕关闭了未使用的 WebGL 深度与模板缓冲。',
      'DOM snapshots read corner radii only when drawing needs them and reuse layout and background style values. The main glass engine, gather effect, and sweep skip unused WebGL depth and stencil buffers.',
    ],
  },
  {
    date: '2026-12-12',
    title: ['按钮组新增展开标签示例', 'Expandable label example for button groups'],
    description: [
      'GlassButtonGroup 的主示例加入绿色返回按钮。按钮平时只显示箭头，悬浮或键盘聚焦时展开标签，展示选项的 reveal 用法。',
      'A green Back button in the main GlassButtonGroup example demonstrates the reveal option. It starts as an arrow and expands to show its label on hover or keyboard focus.',
    ],
    link: { path: '/components/button-group', label: ['查看按钮组示例', 'View the button group example'] },
  },
  {
    date: '2026-12-12',
    title: ['官网测试页与顶部导航', 'Website test results and navigation'],
    description: [
      '新增测试页，公开本项目的测试环境、结果和适用范围。顶部导航用玻璃高亮标记当前栏目，窄屏可以从菜单打开各页面。',
      'The new Tests page covers this project’s test setup, results, and what they apply to. The header highlights the active section with a glass indicator and folds into a menu on narrow screens.',
    ],
    link: { path: '/perf', label: ['查看测试结果', 'View test results'] },
  },
  {
    date: '2026-12-11',
    title: ['v0.2.0 新增玻璃轮播', 'v0.2.0 Glass carousel'],
    description: [
      '新增 GlassCarousel，用于横向或纵向浏览一组图片或卡片。两端可以淡出和折射，并支持循环与自动播放。',
      'Added GlassCarousel for browsing images or cards horizontally or vertically. Edges can fade and refract, and slides can loop or play automatically.',
    ],
    link: { path: '/components/carousel', label: ['查看轮播', 'View the carousel'] },
  },
  {
    date: '2026-12-11',
    title: ['玻璃渲染和组件总览更新', 'Glass rendering and component catalog'],
    description: [
      '减少静止玻璃的重复背景采样，修复单边框的折射、滚动时的反光、叠放阴影和扫幕高光。组件总览采用白底等高布局，搜索结果展开时浮在相邻卡片上方。',
      'Glass reuses more background samples when idle. This update also fixes refraction on single-sided borders, reflections during scrolling, overlapping shadows, and sweep highlights. The catalog uses white, equal-height cards with search results layered above neighboring demos.',
    ],
    link: { path: '/components', label: ['浏览组件', 'Browse components'] },
  },
  {
    date: '2026-12-11',
    title: ['新增 AI 接入指南', 'Coding agent guide'],
    description: [
      '新增 llms.txt、SKILL.md 和中英文组件文档。复制提示词给 Coding Agent，即可让它查阅组件 API 和 LUX 3.7 示例。',
      'The guide includes llms.txt, SKILL.md, and bilingual component documentation. Copy the prompt to give your coding agent a starting point for APIs and LUX 3.7 examples.',
    ],
    link: { path: '/guide/ai', label: ['查看 AI 接入', 'View the AI guide'] },
  },
  {
    date: '2026-12-10',
    title: ['官网上线', 'Website launch'],
    description: [
      '上线 20 个组件和扫幕转场的交互预览与中英文文档。顶部导航支持语言切换和 GitHub Star 展示，浏览器标签页使用液态玻璃图标。',
      'The website launched with interactive previews and bilingual docs for 20 components and the sweep transition, a language picker and GitHub star count in the header, and a liquid glass favicon.',
    ],
  },
] as const

const updatesByDate = new Map<string, Array<(typeof updates)[number]>>()
for (const update of [...updates].sort((a, b) => b.date.localeCompare(a.date))) {
  const day = updatesByDate.get(update.date)
  if (day) day.push(update)
  else updatesByDate.set(update.date, [update])
}

const dateFormat = computed(() => new Intl.DateTimeFormat(locale.value, {
  dateStyle: 'medium',
  timeZone: 'UTC',
}))
</script>

<template>
  <article class="guide">
    <header class="page-head">
      <div class="breadcrumb">{{ t('开始使用', 'Getting started') }}</div>
      <div class="changelog-title">
        <h1>{{ t('更新日志', 'Changelog') }}</h1>
        <span class="version"><span class="sr-only">{{ t('当前版本', 'Current version') }} </span>v{{ version }}</span>
      </div>
    </header>

    <ol class="timeline">
      <li v-for="[date, day] in updatesByDate" :key="date" class="timeline-entry">
        <time :datetime="date">{{ dateFormat.format(new Date(date)) }}</time>
        <span class="timeline-line" aria-hidden="true"></span>
        <div class="timeline-detail">
          <section v-for="update in day" :key="update.title[0]" class="timeline-item">
            <h2>{{ t(update.title[0], update.title[1]) }}</h2>
            <GlassAccordion v-if="'changes' in update" class="release-changes" data-glass-snapshot-root
              variant="tiles" multiple :items="accordionItems(update.changes)" />
            <p v-else>{{ t(update.description[0], update.description[1]) }}</p>
            <RouterLink v-for="link in ('links' in update ? update.links : 'link' in update ? [update.link] : [])"
              :key="link.path" class="text-link" :to="link.path">
              {{ t(link.label[0], link.label[1]) }}
              <ArrowRight :size="16" aria-hidden="true" />
            </RouterLink>
          </section>
        </div>
      </li>
    </ol>
  </article>
</template>

<style scoped>
.changelog-title {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px clamp(12px, 1.4vw, 20px);
}

.version {
  padding: 5px 11px;
  border-radius: 999px;
  font: 600 14px/1.3 var(--mono);
  color: var(--focus);
  background: color-mix(in srgb, currentColor 9%, transparent);
  border: 1px solid color-mix(in srgb, currentColor 18%, transparent);
}

.timeline {
  margin: 32px 0 0;
  padding: 0;
  list-style: none;
}

.timeline-entry {
  display: grid;
  grid-template-columns: 136px 1px minmax(0, 1fr);
  column-gap: 22px;
}

.timeline-entry time {
  padding-top: 2px;
  color: var(--quiet);
  font-family: var(--mono);
  font-size: 15px;
  line-height: 20px;
}

.timeline-line {
  position: relative;
}

.timeline-line::after {
  content: '';
  position: absolute;
  inset: 11px 0 -11px;
  background: var(--line);
}

.timeline-line::before {
  content: '';
  position: absolute;
  top: 7px;
  left: -4px;
  z-index: 1;
  width: 9px;
  height: 9px;
  border: 2px solid var(--line-strong);
  border-radius: 50%;
  background: var(--page);
}

.timeline-entry:first-child .timeline-line::before {
  border-color: var(--focus);
  background: var(--focus);
}

.timeline-entry:last-child .timeline-line::after { display: none; }

.timeline-detail { padding-bottom: 32px; }
.timeline-entry:last-child .timeline-detail { padding-bottom: 0; }
.timeline-item { display: flex; flex-wrap: wrap; column-gap: 20px; }
.timeline-item > :is(h2, p) { flex-basis: 100%; min-width: 0; }
.timeline-item + .timeline-item { margin-top: 24px; }
.timeline-detail h2 { font-size: 23px; line-height: 1.3; }
.timeline-detail p { margin-top: 8px; color: var(--quiet); font-size: 16px; line-height: 1.7; }
.timeline-detail a { min-height: 44px; }

.release-changes {
  flex-basis: 100%;
  min-width: 0;
  max-width: none;
  margin-top: 14px;
}

@media (max-width: 530px) {
  .timeline { margin-top: 27px; padding-inline-start: 4px; }
  .timeline-entry { grid-template-columns: 1px minmax(0, 1fr); column-gap: 17px; }
  .timeline-line { grid-column: 1; grid-row: 1 / span 2; }
  .timeline-entry time { grid-column: 2; grid-row: 1; margin-bottom: 7px; }
  .timeline-detail { grid-column: 2; grid-row: 2; }
}
</style>
