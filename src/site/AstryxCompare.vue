<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import '@astryxdesign/theme-neutral/fonts.css'
import '@astryxdesign/core/reset.css'
import '@astryxdesign/core/astryx.css'
import '@astryxdesign/theme-neutral/theme.css'
import { locale, t } from './locale'

const host = ref<HTMLElement>()
const ready = ref(false)
const failed = ref(false)
let unmount: (() => void) | undefined
let render: (() => void) | undefined
let themeObserver: MutationObserver | undefined

async function mount() {
  if (!host.value) return
  try {
    const mods = await Promise.all([
      import('react'), import('react-dom/client'),
      import('@astryxdesign/core/theme'), import('@astryxdesign/theme-neutral/built'),
      import('@astryxdesign/core/Avatar'), import('@astryxdesign/core/AvatarGroup'),
      import('@astryxdesign/core/Badge'), import('@astryxdesign/core/Banner'),
      import('@astryxdesign/core/Breadcrumbs'), import('@astryxdesign/core/Button'),
      import('@astryxdesign/core/ButtonGroup'), import('@astryxdesign/core/Card'),
      import('@astryxdesign/core/CheckboxInput'), import('@astryxdesign/core/Collapsible'),
      import('@astryxdesign/core/DateInput'), import('@astryxdesign/core/Divider'),
      import('@astryxdesign/core/DropdownMenu'), import('@astryxdesign/core/EmptyState'),
      import('@astryxdesign/core/Kbd'), import('@astryxdesign/core/List'),
      import('@astryxdesign/core/NumberInput'), import('@astryxdesign/core/Pagination'),
      import('@astryxdesign/core/Popover'), import('@astryxdesign/core/ProgressBar'),
      import('@astryxdesign/core/RadioList'), import('@astryxdesign/core/SegmentedControl'),
      import('@astryxdesign/core/Selector'), import('@astryxdesign/core/Skeleton'),
      import('@astryxdesign/core/Slider'), import('@astryxdesign/core/Spinner'),
      import('@astryxdesign/core/Stack'), import('@astryxdesign/core/StatusDot'),
      import('@astryxdesign/core/Stepper'), import('@astryxdesign/core/Switch'),
      import('@astryxdesign/core/TabList'), import('@astryxdesign/core/Table'),
      import('@astryxdesign/core/TextArea'), import('@astryxdesign/core/TextInput'),
      import('@astryxdesign/core/Token'), import('@astryxdesign/core/ToggleButton'),
      import('@astryxdesign/core/Tooltip'),
    ]) as any[]
    const [React, { createRoot }, { Theme }, { neutralTheme }] = mods
    const C: Record<string, any> = {}
    mods.slice(4).forEach(m => Object.assign(C, m))
    const h = React.createElement
    const root = createRoot(host.value)
    unmount = () => root.unmount()

    function Section(props: any) {
      return h('article', { className: 'ax-card' },
        h('header', null, h('h3', null, props.title), h('span', null, props.en)),
        h(C.Stack, { direction: 'vertical', gap: 4 }, props.children))
    }
    const row = (...children: any[]) => h(C.Stack, { direction: 'horizontal', gap: 2, align: 'center', wrap: 'wrap' }, ...children)

    function Demo() {
      const [name, setName] = React.useState('SUASM')
      const [note, setNote] = React.useState(t('液态玻璃材质，Astryx 结构。', 'Liquid glass material, Astryx structure.'))
      const [count, setCount] = React.useState(3)
      const [date, setDate] = React.useState('2026-12-25')
      const [notify, setNotify] = React.useState(true)
      const [checked, setChecked] = React.useState(true)
      const [plan, setPlan] = React.useState('glass')
      const [material, setMaterial] = React.useState('liquid')
      const [tab, setTab] = React.useState('overview')
      const [segment, setSegment] = React.useState('day')
      const [page, setPage] = React.useState(2)
      const [volume, setVolume] = React.useState(64)
      const [pressed, setPressed] = React.useState(true)
      const [saved, setSaved] = React.useState(0)
      const dark = document.documentElement.classList.contains('dark')

      const actions = h(Section, { title: t('操作', 'Actions'), en: 'Button · Toggle · Menu' },
        row(
          h(C.Button, { label: t('主要按钮', 'Primary'), variant: 'primary', onClick: () => setSaved((v: number) => v + 1) }),
          h(C.Button, { label: t('次要按钮', 'Secondary'), variant: 'secondary' }),
          h(C.Button, { label: t('幽灵按钮', 'Ghost'), variant: 'ghost' }),
          h(C.Button, { label: t('危险按钮', 'Destructive'), variant: 'destructive' }),
          h(C.Button, { label: t('加载中', 'Loading'), variant: 'secondary', isLoading: true }),
        ),
        row(
          h(C.ButtonGroup, { label: t('按钮组', 'Button group') },
            h(C.Button, { label: t('左', 'Left'), variant: 'secondary' }),
            h(C.Button, { label: t('中', 'Center'), variant: 'secondary' }),
            h(C.Button, { label: t('右', 'Right'), variant: 'secondary' })),
          h(C.ToggleButton, { label: t('收藏', 'Favorite'), isPressed: pressed, onPressedChange: setPressed }),
          h(C.DropdownMenu, {
            button: { label: t('更多操作', 'More actions') },
            items: [
              { label: t('编辑', 'Edit'), onClick: () => {} },
              { label: t('复制链接', 'Copy link'), onClick: () => {} },
              { type: 'divider' },
              { label: t('删除', 'Delete'), onClick: () => {} },
            ],
          }),
          h(C.Popover, { content: h('p', { style: { margin: 0, maxWidth: 220 } }, t('玻璃浮层：半透明、模糊、内高光。', 'Glass popover: translucent, blurred, inner highlight.')) },
            h(C.Button, { label: t('打开浮层', 'Open popover'), variant: 'secondary' })),
          h(C.Tooltip, { content: t('Astryx Tooltip', 'Astryx Tooltip') },
            h(C.Button, { label: t('悬停提示', 'Hover tip'), variant: 'ghost' })),
        ),
        h('span', { 'aria-live': 'polite', className: 'ax-note' },
          saved ? t(`主要按钮已点击 ${saved} 次`, `Primary clicked ${saved} time${saved === 1 ? '' : 's'}`) : t('全部可点击，不是图片。', 'Everything is clickable, not an image.')),
      )

      const forms = h(Section, { title: t('表单', 'Forms'), en: 'Input · Select · Switch' },
        h(C.TextInput, { label: t('显示名称', 'Display name'), value: name, onChange: setName, placeholder: t('输入名称', 'Enter a name') }),
        h(C.TextArea, { label: t('备注', 'Note'), value: note, onChange: setNote, rows: 2 }),
        row(
          h(C.NumberInput, { label: t('数量', 'Quantity'), value: count, onChange: (v: number | null) => setCount(v ?? 0), min: 0, max: 99 }),
          h(C.DateInput, { label: t('日期', 'Date'), value: date, onChange: (v: string | undefined) => setDate(v ?? '') }),
        ),
        h(C.Selector, {
          label: t('材质', 'Material'), value: material, onChange: setMaterial,
          options: [
            { value: 'liquid', label: t('液态玻璃', 'Liquid glass') },
            { value: 'frosted', label: t('磨砂玻璃', 'Frosted glass') },
            { value: 'clear', label: t('清透玻璃', 'Clear glass') },
          ],
        }),
        h(C.Slider, { label: t('玻璃浓度', 'Glass intensity'), value: volume, onChange: setVolume, min: 0, max: 100 }),
        h(C.Switch, { label: t('接收通知', 'Notifications'), description: t('重要更新时提醒', 'Alert me about important updates'), value: notify, onChange: setNotify }),
        h(C.CheckboxInput, { label: t('记住选择', 'Remember choice'), value: checked, onChange: setChecked }),
        h(C.RadioList, { label: t('方案', 'Plan'), value: plan, onChange: setPlan, orientation: 'horizontal' },
          h(C.RadioListItem, { label: t('玻璃版', 'Glass'), value: 'glass' }),
          h(C.RadioListItem, { label: t('原版', 'Original'), value: 'plain' })),
      )

      const navigation = h(Section, { title: t('导航', 'Navigation'), en: 'Tabs · Breadcrumbs · Steps' },
        h(C.Breadcrumbs, { label: t('面包屑', 'Breadcrumb') },
          h(C.BreadcrumbItem, { href: '#playground' }, t('实验室', 'Playground')),
          h(C.BreadcrumbItem, { href: '#astryx' }, 'Astryx'),
          h(C.BreadcrumbItem, { isCurrent: true }, t('玻璃化', 'Glass'))),
        h(C.TabList, { value: tab, onChange: setTab },
          h(C.Tab, { value: 'overview', label: t('概览', 'Overview') }),
          h(C.Tab, { value: 'components', label: t('组件', 'Components') }),
          h(C.Tab, { value: 'settings', label: t('设置', 'Settings') })),
        h(C.SegmentedControl, { label: t('时段', 'Period'), value: segment, onChange: setSegment },
          h(C.SegmentedControlItem, { value: 'day', label: t('日', 'Day') }),
          h(C.SegmentedControlItem, { value: 'week', label: t('周', 'Week') }),
          h(C.SegmentedControlItem, { value: 'month', label: t('月', 'Month') })),
        h(C.Stepper, { activeStep: 1, label: t('步骤', 'Steps') },
          h(C.Step, { step: 1, label: t('选择', 'Choose') }),
          h(C.Step, { step: 2, label: t('玻璃化', 'Glassify') }),
          h(C.Step, { step: 3, label: t('完成', 'Done') })),
        h(C.Pagination, { page, onChange: setPage, totalPages: 8, label: t('分页', 'Pagination') }),
        h(C.Collapsible, { trigger: t('展开说明', 'Expand details'), defaultIsOpen: true },
          h('p', { className: 'ax-note', style: { margin: 0 } },
            t('保留 Astryx 的排版、间距与交互，只换 LUX 玻璃材质。', 'Astryx layout, spacing and interaction stay; only the material becomes LUX glass.'))),
      )

      const feedback = h(Section, { title: t('反馈与状态', 'Feedback'), en: 'Banner · Progress · Badge' },
        h(C.Banner, { status: 'success', title: t('玻璃化完成', 'Glass applied'), description: t('真实 Astryx 组件，LUX 材质。', 'Real Astryx components, LUX material.') }),
        h(C.Banner, { status: 'info', title: t('提示', 'Heads up'), description: t('深色模式自动跟随本站。', 'Dark mode follows this site.') }),
        h(C.ProgressBar, { label: t('完成度', 'Completion'), value: volume, max: 100, hasValueLabel: true }),
        row(
          h(C.Badge, { label: 'Astryx 0.7.35', variant: 'info' }),
          h(C.Badge, { label: t('成功', 'Success'), variant: 'success' }),
          h(C.Badge, { label: t('警告', 'Warning'), variant: 'warning' }),
          h(C.Badge, { label: t('错误', 'Error'), variant: 'error' }),
          h(C.Token, { label: 'Liquid Glass', color: 'blue' }),
          h(C.Token, { label: 'MIT', color: 'purple' }),
          h(C.Kbd, { keys: '⌘K' }),
        ),
        row(
          h(C.StatusDot, { variant: 'success', label: t('在线', 'Online'), isPulsing: true }),
          h('span', { className: 'ax-note' }, t('在线', 'Online')),
          h(C.Spinner, { label: t('加载中', 'Loading') }),
          h('span', { className: 'ax-note' }, t('加载中', 'Loading')),
        ),
        h(C.Divider, { label: t('骨架屏', 'Skeleton') }),
        h(C.Stack, { direction: 'vertical', gap: 2 },
          h(C.Skeleton, { width: '72%', height: 14 }),
          h(C.Skeleton, { width: '48%', height: 14 })),
        h(C.EmptyState, { title: t('暂无内容', 'Nothing here'), description: t('空状态也是玻璃的。', 'The empty state is glass too.'), isCompact: true }),
      )

      const data = h(Section, { title: t('数据展示', 'Data'), en: 'Avatar · List · Table' },
        row(
          h(C.AvatarGroup, { size: 'md' },
            h(C.Avatar, { name: 'SUASM' }), h(C.Avatar, { name: 'LUX' }),
            h(C.Avatar, { name: 'Astryx' }), h(C.AvatarGroupOverflow, { count: 9 })),
          h(C.Badge, { label: t('成员', 'Members'), variant: 'neutral' }),
        ),
        h(C.List, { hasDividers: true },
          h(C.ListItem, { label: t('液态玻璃', 'Liquid glass'), description: t('半透明 + 折射感', 'Translucent with refraction'), endContent: h(C.Badge, { label: 'LUX', variant: 'blue' }) }),
          h(C.ListItem, { label: 'Astryx', description: t('Meta 设计系统结构', 'Meta design-system structure'), endContent: h(C.Badge, { label: 'MIT', variant: 'purple' }) }),
          h(C.ListItem, { label: t('实验室', 'Playground'), description: t('在这里对照改造', 'Compare the transformation here') })),
        h('div', { className: 'ax-table-wrap' },
          h(C.Table, {
            data: [
              { name: 'Button', type: t('操作', 'Action'), state: t('玻璃化', 'Glass') },
              { name: 'Input', type: t('表单', 'Form'), state: t('玻璃化', 'Glass') },
              { name: 'Table', type: t('数据', 'Data'), state: t('玻璃化', 'Glass') },
            ],
            columns: [
              { key: 'name', header: t('组件', 'Component') },
              { key: 'type', header: t('类型', 'Type') },
              { key: 'state', header: t('状态', 'State') },
            ],
            density: 'compact', hasHover: true,
          })),
        h(C.Card, { padding: 4 },
          h(C.Stack, { direction: 'vertical', gap: 2 },
            h('strong', null, t('玻璃卡片', 'Glass card')),
            h('span', { className: 'ax-note' }, t('卡片、输入框、浮层统一同一套玻璃。', 'Cards, inputs and popovers share one glass material.')))),
      )

      return h(Theme, { theme: neutralTheme, mode: dark ? 'dark' : 'light' },
        h('div', { className: 'ax-grid' }, actions, forms, navigation, feedback, data))
    }

    render = () => root.render(h(Demo))
    render()
    ready.value = true
  } catch (error) {
    console.error('Astryx demo failed to load', error)
    failed.value = true
  }
}

onMounted(() => {
  void mount()
  themeObserver = new MutationObserver(() => render?.())
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
})
watch(locale, () => render?.())
onBeforeUnmount(() => {
  themeObserver?.disconnect()
  unmount?.()
  document.documentElement.removeAttribute('data-astryx-theme')
  document.documentElement.removeAttribute('data-theme')
})
</script>

<template>
  <section id="astryx" class="astryx-lab" aria-labelledby="astryx-title">
    <div class="lab-head">
      <div>
        <p class="eyebrow">Meta Astryx · MIT · LUX Glass</p>
        <h2 id="astryx-title">{{ t('Astryx 全套玻璃化', 'Astryx, fully glassified') }}</h2>
        <p>{{ t('想法：不改 Astryx 的结构、排版和交互，只把材质换成 LUX 液态玻璃——半透明、背景模糊、内高光、柔和阴影。操作、表单、导航、反馈、数据五组真实组件都在下面，可直接点。', 'The idea: keep Astryx structure, layout and interaction, swap only the material for LUX liquid glass — translucency, backdrop blur, inner highlight, soft shadow. Five groups of real components below, all clickable.') }}</p>
      </div>
      <a href="https://github.com/meta/astryx" target="_blank" rel="noreferrer">meta/astryx ↗</a>
    </div>
    <div ref="host" class="glass-host">
      <p v-if="!ready && !failed" class="loading">{{ t('正在加载 Astryx…', 'Loading Astryx…') }}</p>
      <p v-if="failed" role="alert">{{ t('Astryx 加载失败，请刷新重试。', 'Astryx failed to load. Refresh to retry.') }}</p>
    </div>
  </section>
</template>

<style scoped>
.astryx-lab { margin-top: clamp(56px, 8vw, 96px); }
.lab-head { display: flex; align-items: end; justify-content: space-between; gap: 24px; margin-bottom: 22px; }
.lab-head h2 { font-size: clamp(28px, 4vw, 44px); letter-spacing: -.04em; line-height: 1.1; }
.lab-head p { max-width: 760px; margin-top: 10px; color: var(--quiet); line-height: 1.65; }
.lab-head .eyebrow { margin: 0 0 8px; color: var(--accent); font-size: 13px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.lab-head a { flex: none; color: var(--accent); font-weight: 650; text-decoration: none; }
.loading { color: var(--quiet); }

/* Colorful backdrop so the glass blur is actually visible */
.glass-host {
  position: relative; border-radius: 28px; padding: clamp(14px, 2.5vw, 28px);
  background:
    radial-gradient(560px 320px at 8% 0%, rgb(96 165 250 / .55), transparent 65%),
    radial-gradient(520px 340px at 92% 12%, rgb(244 114 182 / .45), transparent 65%),
    radial-gradient(640px 420px at 50% 105%, rgb(52 211 153 / .4), transparent 65%),
    linear-gradient(150deg, rgb(219 234 254 / .8), rgb(252 231 243 / .7) 55%, rgb(209 250 229 / .75));
  border: 1px solid var(--line);
}
:global(.dark) .glass-host {
  background:
    radial-gradient(560px 320px at 8% 0%, rgb(37 99 235 / .5), transparent 65%),
    radial-gradient(520px 340px at 92% 12%, rgb(219 39 119 / .38), transparent 65%),
    radial-gradient(640px 420px at 50% 105%, rgb(5 150 105 / .35), transparent 65%),
    linear-gradient(150deg, rgb(30 41 59 / .9), rgb(49 46 80 / .85) 55%, rgb(20 40 45 / .9));
}
.glass-host :deep(.ax-grid) { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(14px, 2vw, 24px); align-items: start; }
.glass-host :deep(.ax-card) {
  min-width: 0; border-radius: 24px; padding: clamp(18px, 2.2vw, 26px);
  background: linear-gradient(145deg, rgb(255 255 255 / .58), rgb(255 255 255 / .3));
  border: 1px solid rgb(255 255 255 / .65);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .8), 0 18px 40px rgb(30 41 82 / .14);
  backdrop-filter: blur(20px) saturate(1.6);
  -webkit-backdrop-filter: blur(20px) saturate(1.6);
}
:global(.dark) .glass-host :deep(.ax-card) {
  background: linear-gradient(145deg, rgb(255 255 255 / .14), rgb(255 255 255 / .06));
  border-color: rgb(255 255 255 / .18);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .22), 0 18px 40px rgb(0 0 0 / .35);
}
.glass-host :deep(.ax-card > header) { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin-bottom: 18px; }
.glass-host :deep(.ax-card > header h3) { font-size: 19px; letter-spacing: -.02em; }
.glass-host :deep(.ax-card > header span) { color: var(--quiet); font-size: 12px; font-weight: 650; letter-spacing: .04em; white-space: nowrap; }
.glass-host :deep(.ax-note) { color: var(--quiet); font-size: 14px; line-height: 1.6; }
.glass-host :deep(.ax-table-wrap) { overflow-x: auto; border-radius: 16px; }

/* Glassify Astryx surfaces: buttons, inputs, cards, banners, menus */
.glass-host :deep(button),
.glass-host :deep(input:not([type='checkbox']):not([type='radio']):not([type='range'])),
.glass-host :deep(textarea),
.glass-host :deep(select) {
  backdrop-filter: blur(14px) saturate(1.5);
  -webkit-backdrop-filter: blur(14px) saturate(1.5);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .55), 0 6px 18px rgb(30 41 82 / .1);
}
.glass-host :deep(input:not([type='checkbox']):not([type='radio']):not([type='range'])),
.glass-host :deep(textarea) { background-color: rgb(255 255 255 / .45) !important; }
:global(.dark) .glass-host :deep(input:not([type='checkbox']):not([type='radio']):not([type='range'])),
:global(.dark) .glass-host :deep(textarea) { background-color: rgb(255 255 255 / .08) !important; }
.glass-host :deep(.astryx-button) { border: 1px solid rgb(255 255 255 / .5); }
.glass-host :deep(.astryx-button[data-variant='primary']) { color: #fff; background-color: rgb(17 24 39 / .88); }
.glass-host :deep(table) { background: rgb(255 255 255 / .35); backdrop-filter: blur(14px) saturate(1.5); }
:global(.dark) .glass-host :deep(table) { background: rgb(255 255 255 / .06); }

@media (max-width: 860px) {
  .lab-head { align-items: start; flex-direction: column; gap: 10px; }
  .glass-host :deep(.ax-grid) { grid-template-columns: minmax(0, 1fr); }
}
</style>
