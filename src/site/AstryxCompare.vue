<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import '@astryxdesign/theme-neutral/fonts.css'
import '@astryxdesign/core/reset.css'
import '@astryxdesign/core/astryx.css'
import '@astryxdesign/theme-neutral/theme.css'
import { GlassButton, GlassInput, GlassSwitch } from '../components'
import { locale, t } from './locale'

const luxName = ref('SUASM')
const luxNotify = ref(true)
const luxSaved = ref(0)
const astryxHost = ref<HTMLElement>()
const astryxReady = ref(false)
const astryxError = ref(false)
let unmountAstryx: (() => void) | undefined
let renderAstryx: (() => void) | undefined
let themeObserver: MutationObserver | undefined

async function mountAstryx() {
  if (!astryxHost.value) return
  try {
    const [React, { createRoot }, { Theme }, { neutralTheme }, { Badge }, { Button }, { Card }, { Stack }, { Switch }, { TextInput }] = await Promise.all([
      import('react'),
      import('react-dom/client'),
      import('@astryxdesign/core/theme'),
      import('@astryxdesign/theme-neutral/built'),
      import('@astryxdesign/core/Badge'),
      import('@astryxdesign/core/Button'),
      import('@astryxdesign/core/Card'),
      import('@astryxdesign/core/Stack'),
      import('@astryxdesign/core/Switch'),
      import('@astryxdesign/core/TextInput'),
    ])
    const root = createRoot(astryxHost.value)
    unmountAstryx = () => root.unmount()

    function AstryxDemo() {
      const [name, setName] = React.useState('SUASM')
      const [notify, setNotify] = React.useState(true)
      const [saved, setSaved] = React.useState(0)
      const dark = document.documentElement.classList.contains('dark')
      return React.createElement(Theme, { theme: neutralTheme, mode: dark ? 'dark' : 'light', children: React.createElement(Card, { padding: 5 },
          React.createElement(Stack, { direction: 'vertical', gap: 4 },
            React.createElement(Stack, { direction: 'horizontal', gap: 2, align: 'center', justify: 'between' },
              React.createElement('strong', null, t('个人资料', 'Profile')),
              React.createElement(Badge, { label: 'Astryx 0.7.35' }),
            ),
            React.createElement(TextInput, {
              label: t('显示名称', 'Display name'),
              value: name,
              placeholder: t('输入名称', 'Enter a name'),
              onChange: setName,
            }),
            React.createElement(Switch, {
              label: t('接收通知', 'Notifications'),
              description: t('重要更新时提醒', 'Alert me about important updates'),
              value: notify,
              onChange: setNotify,
            }),
            React.createElement(Stack, { direction: 'horizontal', gap: 2, align: 'center' },
              React.createElement(Button, {
                label: t('保存设置', 'Save settings'),
                variant: 'primary',
                onClick: () => setSaved(value => value + 1),
              }),
              React.createElement('span', { 'aria-live': 'polite' },
                saved ? t(`已保存 ${saved} 次`, `Saved ${saved} time${saved === 1 ? '' : 's'}`) : t('尚未保存', 'Not saved yet')),
            ),
          ),
        ) })
    }

    renderAstryx = () => root.render(React.createElement(AstryxDemo))
    renderAstryx()
    astryxReady.value = true
  } catch (error) {
    console.error('Astryx demo failed to load', error)
    astryxError.value = true
  }
}

onMounted(() => {
  void mountAstryx()
  themeObserver = new MutationObserver(() => renderAstryx?.())
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
})
watch(locale, () => renderAstryx?.())
onBeforeUnmount(() => {
  themeObserver?.disconnect()
  unmountAstryx?.()
  document.documentElement.removeAttribute('data-astryx-theme')
  document.documentElement.removeAttribute('data-theme')
})
</script>

<template>
  <section class="astryx-compare" aria-labelledby="astryx-title">
    <div class="compare-head">
      <div>
        <p class="eyebrow">Meta Astryx · MIT</p>
        <h2 id="astryx-title">{{ t('Astryx 对照区', 'Astryx comparison') }}</h2>
        <p>{{ t('同一组资料设置：左边是 LUX 液态玻璃，右边是真实 Astryx React 组件。', 'The same profile settings: LUX liquid glass on the left, real Astryx React components on the right.') }}</p>
      </div>
      <a href="https://github.com/meta/astryx" target="_blank" rel="noreferrer">meta/astryx ↗</a>
    </div>

    <div class="compare-grid">
      <article class="compare-panel lux-panel">
        <header><span>LUX 3.5</span><span class="version">Liquid Glass</span></header>
        <div class="lux-demo">
          <strong>{{ t('个人资料', 'Profile') }}</strong>
          <GlassInput v-model="luxName" :label="t('显示名称', 'Display name')" :placeholder="t('输入名称', 'Enter a name')" class="w-full" />
          <GlassSwitch v-model="luxNotify" :label="t('接收通知', 'Notifications')" :description="t('重要更新时提醒', 'Alert me about important updates')" />
          <div class="lux-actions">
            <GlassButton @click="luxSaved++">{{ t('保存设置', 'Save settings') }}</GlassButton>
            <span aria-live="polite">{{ luxSaved ? t(`已保存 ${luxSaved} 次`, `Saved ${luxSaved} time${luxSaved === 1 ? '' : 's'}`) : t('尚未保存', 'Not saved yet') }}</span>
          </div>
        </div>
      </article>

      <article class="compare-panel astryx-panel">
        <header><span>Astryx</span><span class="version">React 19 · Neutral</span></header>
        <div ref="astryxHost" class="astryx-host">
          <p v-if="!astryxReady && !astryxError" class="loading">{{ t('正在加载 Astryx…', 'Loading Astryx…') }}</p>
          <p v-if="astryxError" role="alert">{{ t('Astryx 加载失败，请刷新重试。', 'Astryx failed to load. Refresh to retry.') }}</p>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.astryx-compare { margin-top: clamp(56px, 8vw, 96px); }
.compare-head { display: flex; align-items: end; justify-content: space-between; gap: 24px; margin-bottom: 22px; }
.compare-head h2 { font-size: clamp(28px, 4vw, 44px); letter-spacing: -.04em; line-height: 1.1; }
.compare-head p { max-width: 680px; margin-top: 10px; color: var(--quiet); line-height: 1.65; }
.compare-head .eyebrow { margin: 0 0 8px; color: var(--accent); font-size: 13px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.compare-head a { flex: none; color: var(--accent); font-weight: 650; text-decoration: none; }
.compare-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(16px, 2.5vw, 28px); align-items: start; }
.compare-panel { min-width: 0; border: 1px solid var(--line); border-radius: 24px; padding: clamp(18px, 2.5vw, 28px); background: var(--panel); }
.lux-panel { background: linear-gradient(145deg, color-mix(in srgb, var(--panel) 72%, transparent), color-mix(in srgb, #b9d9ff 24%, var(--panel))); backdrop-filter: blur(18px) saturate(1.5); }
.compare-panel header { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 32px; margin-bottom: 20px; font-weight: 750; }
.version { color: var(--quiet); font-size: 13px; font-weight: 600; }
.lux-demo { display: grid; gap: 22px; }
.lux-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; color: var(--quiet); font-size: 14px; }
.astryx-host { min-height: 310px; }
.astryx-host :deep(button) { color: light-dark(#fff, #000); }
.loading { color: var(--quiet); }
@media (max-width: 800px) {
  .compare-head { align-items: start; flex-direction: column; gap: 10px; }
  .compare-grid { grid-template-columns: minmax(0, 1fr); }
}
</style>
