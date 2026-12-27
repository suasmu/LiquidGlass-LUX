<script setup lang="ts">
import { t } from './locale'
import { computed, defineAsyncComponent, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { GlassSlideToConfirm, sweepFrom } from '../components'
import { pullPage, sweepPageForNavigation } from '../components/upstream/glass-sweep'
import { catalog } from './catalog'
import { catalogDemos } from './catalog-demos'
import HeroGlass from './HeroGlass.vue'
const HomeOrbit = defineAsyncComponent(() => import('./HomeOrbit.vue'))
import { siteSweep } from './site-sweep'
const HomeInstall = defineAsyncComponent(() => import('./HomeInstall.vue'))
const BendMarquee = defineAsyncComponent(() => import('./BendMarquee.vue'))
// 组件一览缩略为静态完整预览图（public/index-thumbs，源组件 HomeIndexPreview 离线渲染），
// 绕开 Bend 捕获嵌套玻璃 canvas 的错位；点击展开双栏弹窗与交互页一致。
const GlassExpand = defineAsyncComponent(() => import('./GlassExpand.vue'))
const MoseExpand = defineAsyncComponent(() => import('./MoseExpand.vue'))

const router = useRouter()
const entrance = ref<HTMLElement>()
const indexMarquee = ref<HTMLElement>()
const indexOffscreen = ref(true)
const headline = computed(() => t('让界面流动起来。', 'Make your interface flow.'))
const parts = computed(() => headline.value.match(/[a-zA-Z.]+|./gu) ?? [])
const sweepOrigin = 'center'
let stopPull: (() => void) | undefined
const interactionPreview = ref([
  { slug: 'drift-voice', name: '潮汐语音球', nameEn: 'Drift Voice' },
  { slug: 'photo-deck', name: '层叠相册', nameEn: 'Photo Deck' },
  { slug: 'task-card', name: '折叠任务卡片', nameEn: 'Task Card' },
  { slug: 'sound-island', name: '灵动音乐岛', nameEn: 'Sound Island' },
  { slug: 'drop-zone', name: '拖拽导入', nameEn: 'Drop Zone' },
  { slug: 'toast-stack', name: '层叠通知', nameEn: 'Toast Stack' },
  { slug: 'city-ride', name: '折叠城市地图', nameEn: 'City Ride' },
  { slug: 'gate-pass', name: '登机牌', nameEn: 'Gate Pass' },
  { slug: 'grain-pass', name: '颗粒入场券', nameEn: 'Grain Pass' },
  { slug: 'invoice-fold', name: '折叠收据', nameEn: 'Invoice Fold' },
  { slug: 'progress-card', name: '传输进度卡', nameEn: 'Progress Card' },
  { slug: 'edition-picker', name: '印刷版画', nameEn: 'Edition Picker' },
  { slug: 'file-fan', name: '文件扇面', nameEn: 'File Fan' },
  { slug: 'recipe-scale', name: '配方换算', nameEn: 'Recipe Scale' },
  { slug: 'season-split', name: '晨昏对照', nameEn: 'Season Split' },
  { slug: 'sky-forecast', name: '分时天空', nameEn: 'Sky Forecast' },
  { slug: 'spine-shelf', name: '书脊书架', nameEn: 'Spine Shelf' },
  { slug: 'studio-index', name: '作品索引', nameEn: 'Studio Index' },
])
const interactionRows = computed(() => [interactionPreview.value.slice(0, 9), interactionPreview.value.slice(9, 18)])
const indexPreview = ref([...catalog].slice(0, 18))
const indexRows = computed(() => [indexPreview.value.slice(0, 9), indexPreview.value.slice(9, 18)])
type ExpandOrigin = { x: number; y: number; w: number; h: number }
const glassExpand = ref<{ slug: string; origin: ExpandOrigin | null } | null>(null)
const moseExpand = ref<{ item: any; origin: ExpandOrigin | null } | null>(null)
const moseItems = ref<any[]>([])
function originOf(e: Event, selector: string): ExpandOrigin | null {
  const card = (e.currentTarget as HTMLElement)
  const thumb = card.querySelector<HTMLElement>(selector)
  const r = (thumb || card).getBoundingClientRect()
  return { x: r.left, y: r.top, w: r.width, h: r.height }
}
function openGlass(slug: string, e: Event) {
  glassExpand.value = { slug, origin: originOf(e, '.home-index-stage') }
}
async function openMose(slug: string, e: Event) {
  const origin = originOf(e, 'img')
  if (!moseItems.value.length) await shuffleInteractionPreview()
  const item = moseItems.value.find((i: any) => i.slug === slug)
  if (item) moseExpand.value = { item, origin }
  else void router.push('/interaction/' + slug)
}
function shuffleIndexPreview() {
  const pool = [...catalog]
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]] }
  indexPreview.value = pool.slice(0, 18)
}
// 首页交互组件每次刷新随机抽十八张，两排各九张、互不重复
async function shuffleInteractionPreview() {
  try {
    const res = await fetch('/mose/catalog.json?v=20261227b')
    if (!res.ok) return
    const items = await res.json() as { slug: string; zh: string; title: string }[]
    moseItems.value = items
    const pool = [...items]
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[pool[i], pool[j]] = [pool[j], pool[i]]
    }
    interactionPreview.value = pool.slice(0, 18).map(item => ({ slug: item.slug, name: item.zh, nameEn: item.title }))
  } catch { /* 目录加载失败时保留默认十八张 */ }
}
const features = computed(() => [
  { value: 'UI SDK', title: t('键盘与焦点管理', 'Keyboard and focus'), description: t('LUX 3.7 版 UI SDK 为控件提供键盘操作、焦点管理和 ARIA 语义。', 'The LUX 3.7 UI SDK handles keyboard interaction, focus, and ARIA semantics.') },
  { value: '1', title: t('共享 WebGL2 上下文', 'Shared WebGL2 context'), description: t('页面上的玻璃组件共享渲染器，只在画面需要更新时绘制。', 'Glass components share a renderer that draws when the scene changes.') },
  { value: 'CSS', title: t('在更多浏览器中使用', 'Works in more browsers'), description: t('浏览器无法使用 WebGL2 时，组件会以 CSS 样式显示，依然可以操作。', 'Components fall back to interactive CSS styles when WebGL2 is unavailable.') },
])

const works = computed(() => [
  { name: 'LUX', meta: '2026 · Components · Live', desc: t('30 个液态玻璃组件，实时折射背景。', '30 liquid-glass components with real-time refraction.'), to: '/components' },
  { name: 'Craft', meta: '2026 · Interaction · Live', desc: t('85 个可实玩的交互组件，带 AI 提示词与 MCP。', '85 playable interaction studies with AI prompts and MCP.'), to: '/interaction' },
  { name: 'SUASM Source', meta: '2026 · iOS Tools · Live', desc: t('精选 iOS 工具软件源，77 个应用持续同步。', 'A curated iOS tool source with 77 apps, kept in sync.'), href: 'https://suasm.com/appstore' },
  { name: 'SUASN', meta: '2026 · Desktop · Building', desc: t('给电商创作者的桌面工具，正在开发。', 'A desktop tool for commerce creators, in development.'), to: '/#now' },
  { name: 'AI Office', meta: '2026 · Experiment · Live', desc: t('AI 打工团队办公室，多智能体协作实验。', 'An AI team office experiment in multi-agent collaboration.'), to: '/#now' },
  { name: 'Glass Guide', meta: '2026 · Product · Live', desc: t('iOS 液态玻璃微信美化教程。', 'An iOS liquid-glass customization guide.'), to: '/#about' },
])
const nowItems = computed(() => [
  t('开发 SUASN 桌面工具', 'Building SUASN, a desktop tool'),
  t('逐帧打磨 85 个交互组件', 'Refining 85 interaction components frame by frame'),
  t('维护 SUASM 软件源同步', 'Maintaining the SUASM source sync'),
  t('探索 AI 辅助的设计工程', 'Exploring AI-assisted design engineering'),
])

function sliderElement() {
  return entrance.value?.querySelector('[role="slider"]')
}

let indexObserver: IntersectionObserver | undefined
onMounted(() => {
  shuffleIndexPreview()
  if (indexMarquee.value && typeof IntersectionObserver !== 'undefined') {
    indexObserver = new IntersectionObserver(([e]) => { indexOffscreen.value = !e.isIntersecting }, { rootMargin: '120px 0px' })
    indexObserver.observe(indexMarquee.value)
  } else indexOffscreen.value = false
  void shuffleInteractionPreview()
  const slider = sliderElement()
  if (slider) stopPull = pullPage(slider, sweepOrigin)
})
onUnmounted(() => { stopPull?.(); indexObserver?.disconnect() })

function preloadCatalogDemos() {
  return Promise.allSettled(Object.values(catalogDemos).map(demo => demo.preload()))
}

function explore() {
  const slider = sliderElement()
  const change = async () => {
    if (router.currentRoute.value.path !== '/' || (slider && !slider.isConnected)) return
    await router.push('/interaction')
    await nextTick()
    document.getElementById('main')?.focus({ preventScroll: true })
  }

  if (slider && sweepPageForNavigation({ ...sweepFrom(slider, sweepOrigin), tune: siteSweep, work: preloadCatalogDemos(), change })) return
  return change()
}
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <HeroGlass />
    <div class="page-wrap hero-inner">
      <p class="hero-eyebrow">Jiang — SUASM®</p>
      <h1 id="hero-title" :aria-label="headline"><span v-for="(part, i) in parts" :key="i">{{ part }}</span></h1>
      <p>{{ t('Design engineer & independent maker building liquid-glass interfaces and small tools under SUASM. 做液态玻璃界面、交互组件和独立产品。', 'Design engineer & independent maker building liquid-glass interfaces and small tools under SUASM.') }}</p>
      <div ref="entrance" class="hero-entrance" @pointerdown.once.passive="preloadCatalogDemos" @focusin.once="preloadCatalogDemos">
        <div data-sweep-keep>
          <GlassSlideToConfirm
            :label="t('滑动探索 Craft', 'Slide to explore Craft')"
            :pending-label="t('正在打开', 'Opening')"
            :success-label="t('正在打开', 'Opening')"
            :fill="false"
            :hint="false"
            :shimmer="false"
            size="lg"
            :on-confirm="explore"
          />
        </div>
      </div>
    </div>
  </section>

  <HomeOrbit />
  <section id="work" class="home-section" aria-labelledby="home-work-title">
    <div class="page-wrap home-work">
      <p class="home-kicker">Selected Work</p>
      <h2 id="home-work-title">{{ t('精选作品', 'Selected work') }}<span>{{ t('。少而准，每个都能打开使用。', '. Few, precise, and usable.') }}</span></h2>
      <ul class="work-list">
        <li v-for="work in works" :key="work.name">
          <RouterLink v-if="work.to" :to="work.to" class="work-row">
            <strong>{{ work.name }}</strong><span class="work-desc">{{ work.desc }}</span><small>{{ work.meta }}</small><span aria-hidden="true">↗</span>
          </RouterLink>
          <a v-else :href="work.href" class="work-row">
            <strong>{{ work.name }}</strong><span class="work-desc">{{ work.desc }}</span><small>{{ work.meta }}</small><span aria-hidden="true">↗</span>
          </a>
        </li>
      </ul>
    </div>
  </section>

  <section id="now" class="home-section" aria-labelledby="home-now-title">
    <div class="page-wrap home-now">
      <p class="home-kicker">Now — Dec 2026</p>
      <h2 id="home-now-title">{{ t('正在做', 'Now') }}</h2>
      <ul><li v-for="item in nowItems" :key="item">{{ item }}</li></ul>
    </div>
  </section>


  <section class="home-section home-index-section" aria-labelledby="home-index-title">
    <div class="page-wrap home-index">
      <h2 id="home-index-title">{{ t('LUX 组件一览', 'LUX Components') }}<span>{{ t('。每个组件各司其职，从按钮到页面过渡。', '. From buttons to page transitions.') }}</span></h2>
      <nav :aria-label="t('首页组件索引', 'Homepage component index')">
        <BendMarquee><div ref="indexMarquee" class="home-index-marquee" :class="{ 'is-offscreen': indexOffscreen || !!glassExpand }">
          <div v-for="(row, rowIndex) in indexRows" :key="rowIndex" class="home-index-row" :class="{ reverse: rowIndex === 1 }">
            <div class="home-index-track">
              <ul v-for="copy in 2" :key="copy" :aria-hidden="copy === 2 || undefined">
                <li v-for="entry in row" :key="entry.slug">
                  <button type="button" class="home-index-card" :tabindex="copy === 2 ? -1 : undefined"
                    :aria-label="t('展开 ' + entry.name, 'Expand ' + entry.englishName)" @click="openGlass(entry.slug, $event)">
                    <span class="home-index-card-inner">
                      <span class="home-index-stage" :data-cat="entry.category" :data-index-thumb="entry.slug">
                        <img class="home-index-thumb home-index-thumb-light" :src="'/index-thumbs/' + entry.slug + '.webp?v=20261226c'" alt="" width="672" height="296" loading="lazy" decoding="async" draggable="false">
                        <img class="home-index-thumb home-index-thumb-dark" :src="'/index-thumbs/' + entry.slug + '-dark.webp?v=20261226c'" alt="" width="672" height="296" loading="lazy" decoding="async" draggable="false">
                      </span>
                      <span class="home-index-meta"><span class="home-index-cat" :data-cat="entry.category"></span><strong>{{ t(entry.name, entry.englishName) }}</strong><small>{{ entry.component }}</small></span>
                    </span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div></BendMarquee>
        <RouterLink class="glass-pill-link home-index-all" to="/components">{{ t('全部组件', 'All components') }}</RouterLink>
      </nav>
    </div>
  </section>


  <section class="home-section" aria-labelledby="home-interaction-title">
    <div class="page-wrap home-interaction">
      <h2 id="home-interaction-title">{{ t('Craft 交互组件', 'Craft — Interaction') }}<span>{{ t('。85 个可实玩的交互组件，点开就能体验。', '. 85 playable interaction components.') }}</span></h2>
      <div class="home-interaction-marquee" :class="{ 'is-paused': !!moseExpand }">
        <div v-for="(row, rowIndex) in interactionRows" :key="rowIndex" class="home-interaction-row" :class="{ reverse: rowIndex === 1 }">
          <div class="home-interaction-track">
            <ul v-for="copy in 2" :key="copy" :aria-hidden="copy === 2 || undefined">
              <li v-for="item in row" :key="item.slug">
                <button type="button" class="home-interaction-card" :tabindex="copy === 2 ? -1 : undefined"
                  :aria-label="t('展开 ' + item.name, 'Expand ' + item.nameEn)" @click="openMose(item.slug, $event)">
                  <img :src="'/mose/thumbs/' + item.slug + '.webp?v=20261227e'" :data-mose-thumb="item.slug" :alt="copy === 2 ? '' : t(item.name, item.nameEn)" loading="lazy" decoding="async" draggable="false">
                  <span>{{ t(item.name, item.nameEn) }}</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <RouterLink class="glass-pill-link home-interaction-all" to="/interaction">{{ t('查看全部 85 个交互组件', 'View all 85 interaction components') }}</RouterLink>
    </div>
  </section>

  <section class="home-section" aria-labelledby="home-features-title">
    <div class="page-wrap home-features">
      <h2 id="home-features-title">{{ t('轻量接入 LUX 3.7 项目', 'Easy to add to LUX 3.7') }}</h2>
      <ul>
        <li v-for="feature in features" :key="feature.value">
          <span class="home-feature-value">{{ feature.value }}</span>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.description }}</p>
        </li>
      </ul>
      <div class="home-interaction-import">
        <div>
          <h3>{{ t('交互组件，原生 Web Component', 'Interaction components as native Web Components') }}</h3>
          <p>{{ t('不用框架，一行引入就能在任何页面使用。', 'No framework needed. One line works on any page.') }}</p>
        </div>
        <code>&lt;script src="/mose/components/gel-switch.js"&gt;&lt;/script&gt;</code>
        <RouterLink class="glass-pill-link" to="/interaction/gel-switch">{{ t('看用法', 'View usage') }}</RouterLink>
      </div>
    </div>
  </section>

  <HomeInstall />


  <section id="about" class="home-section" aria-labelledby="home-about-title">
    <div class="page-wrap home-about">
      <p class="home-kicker">About · Connect</p>
      <h2 id="home-about-title">Jiang</h2>
      <p>{{ t('独立创作者，在 SUASM 厂牌下做液态玻璃界面、交互组件和独立产品。作品先行，逐帧打磨。', 'Independent maker building liquid-glass interfaces, interaction components, and small products under SUASM.') }}</p>
      <nav class="connect-row" :aria-label="t('联系方式', 'Connect')">
        <a class="glass-pill-link" href="https://github.com/suasmu/LiquidGlass-LUX">GitHub</a>
        <RouterLink class="glass-pill-link" to="/interaction">Craft</RouterLink>
        <RouterLink class="glass-pill-link" to="/components">Components</RouterLink>
        <a class="glass-pill-link" href="https://suasm.com/appstore">SUASM Source</a>
        <RouterLink class="glass-pill-link" to="/guide/changelog">Notes</RouterLink>
      </nav>
    </div>
  </section>

  <GlassExpand v-if="glassExpand" :slug="glassExpand.slug" :origin="glassExpand.origin"
    :return-selector="`[data-index-thumb=&quot;${glassExpand.slug}&quot;]`" @close="glassExpand = null" />
  <MoseExpand v-if="moseExpand" :item="moseExpand.item" :items="moseItems" :origin="moseExpand.origin"
    :return-selector="`[data-mose-thumb=&quot;${moseExpand.item.slug}&quot;]`" @close="moseExpand = null" />
</template>
