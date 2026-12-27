<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { loadMoseComponent, registerLiveSlot, releaseLive, unregisterLiveSlot, wantLive, type LiveSlot } from './mose-live'

// 列表活演示（全部 85 个，与 mose.lol 同构）：静态缩略图作海报打底，卡片接近视口时
// 才挂载真组件、滚远卸载；全局同一时刻最多活 9 张（调度器按离视口中心距离排队，
// 满额时淘汰视口外最远的一张给更近的），避免 85 个组件同时跑动画/画布拖垮列表。
// 单击仍由卡片打开展开弹窗（mose 亦然）；拖动留给组件本身，抑制拖完的 click；
// 滚轮不进组件（防组件 preventDefault 劫持页面滚动），展开后才可滚轮交互。
const props = defineProps<{ slug: string; example: string; alt: string }>()

// 组件自然尺寸（900px 容器实测，2026-12-27 全 85 个），按此定宽渲染再等比缩放进卡片，
// 避免容器查询重排；不在表内时挂载后实测兜底。
const NATURAL: Record<string, [number, number]> = {
  'drift-voice': [336, 343], 'photo-deck': [410, 333], 'task-card': [460, 411], 'sound-island': [396, 244],
  'drop-zone': [396, 330], 'toast-stack': [395, 359], 'city-ride': [396, 422], 'gate-pass': [370, 268],
  'grain-pass': [294, 362], 'invoice-fold': [335, 260], 'progress-card': [248, 104], 'edition-picker': [366, 420],
  'file-fan': [324, 324], 'recipe-scale': [424, 416], 'season-split': [540, 355], 'sky-forecast': [390, 279],
  'sky-forecast-v2': [354, 324], 'spine-shelf': [452, 334], 'studio-index': [466, 334], 'venue-map': [370, 352],
  'action-cluster': [580, 188], 'status-badges': [485, 158], 'glass-star': [860, 632], 'orbit-cards': [780, 585],
  'card-mockup': [412, 309], 'cart-burst': [316, 400], 'contour-globe': [620, 388], 'pearl-shell': [620, 388],
  'pixel-lens': [465, 581], 'radial-tools': [412, 239], 'ripple-clap': [394, 370], 'scene-lens': [580, 363],
  'signal-orb': [571, 371], 'vinyl-shelf': [490, 394], 'ai-button': [152, 56], 'align-switch': [255, 76],
  'like-counter': [97, 56], 'filter-chip': [178, 56], 'avatar-chip': [168, 56], 'live-status': [126, 56],
  'search-field': [535, 334], 'upload-button': [134, 56], 'arc-letter': [490, 338], 'font-lab': [380, 385],
  'ink-register': [380, 349], 'issue-reader': [420, 290], 'code-boxes': [370, 115], 'color-pour': [262, 147],
  'comet-rating': [340, 193], 'gel-switch': [345, 194], 'iris-lock': [368, 288], 'month-ribbon': [345, 311],
  'neon-launch': [236, 60], 'origin-picker': [335, 197], 'page-rail': [420, 294], 'plan-meter': [333, 291],
  'spectrum-drop': [330, 203], 'split-bill': [338, 327], 'studio-booking': [370, 355], 'tide-slider': [760, 626],
  'cookie-dial': [319, 374], 'crop-studio': [405, 362], 'film-tickets': [370, 387], 'fold-notes': [344, 246],
  'issue-stack': [348, 284], 'layer-canvas': [390, 364], 'mail-lanes': [570, 399], 'market-candles': [420, 302],
  'photo-light': [500, 390], 'project-estimate': [445, 289], 'prompt-console': [372, 526], 'pulse-area': [400, 285],
  'release-track': [350, 378], 'scroll-map': [442, 196], 'time-roller': [342, 78], 'week-planner': [380, 164],
  'pattern-press-v2': [480, 312], 'print-raster-v2': [535, 348], 'vapor-bloom-v2': [470, 305], 'ink-register-v2': [517, 475],
  'aureole-v2': [430, 280], 'flare-mesh-v2': [444, 376], 'track-lab-v2': [560, 352], 'iris-lock-v2': [368, 326],
  'glass-star-v2': [632, 465],
}

const root = ref<HTMLElement>()
const stage = ref<HTMLElement>()
const live = ref(false)
const scale = ref(0.5)
const natural = ref<[number, number]>(NATURAL[props.slug] || [480, 320])

let mountObserver: IntersectionObserver | undefined
let unmountObserver: IntersectionObserver | undefined
let resizeObserver: ResizeObserver | undefined
let seq = 0
let downAt: [number, number] | undefined
let suppressClick = false

function fit() {
  const el = root.value
  if (!el || !el.clientWidth) return
  scale.value = Math.min((el.clientWidth * 0.94) / natural.value[0], (el.clientHeight * 0.94) / natural.value[1])
}

async function mount() {
  if (live.value || !stage.value) return
  const my = ++seq
  try {
    await loadMoseComponent(props.slug)
  } catch { return } // 加载失败就留静态海报，不报错、不留白
  if (my !== seq || !stage.value || live.value) return
  const tpl = document.createElement('template')
  tpl.innerHTML = props.example
  const el = tpl.content.firstElementChild as HTMLElement | null
  if (!el || el.localName !== 'motion-' + props.slug) return
  stage.value.replaceChildren(el)
  if (!NATURAL[props.slug] && el.offsetWidth && el.offsetHeight) {
    natural.value = [el.offsetWidth, el.offsetHeight]
  }
  fit()
  // 等组件首帧画出来再淡出海报，避免闪白
  requestAnimationFrame(() => requestAnimationFrame(() => { if (my === seq) live.value = true }))
}

function unmount() {
  seq++
  live.value = false
  stage.value?.replaceChildren()
}

const slot: LiveSlot = {
  el: () => root.value,
  mount: () => void mount(),
  unmount,
  live: false,
  want: false,
}

function onPointerDown(e: PointerEvent) { downAt = [e.clientX, e.clientY] }
function onPointerUp(e: PointerEvent) {
  if (downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 7) suppressClick = true
  downAt = undefined
}
function onClickCapture(e: MouseEvent) {
  if (!suppressClick) return
  suppressClick = false
  e.stopPropagation()
  e.preventDefault()
}

onMounted(() => {
  fit()
  resizeObserver = new ResizeObserver(fit)
  if (root.value) resizeObserver.observe(root.value)
  // 减少动态效果 / 省流量时只留静态海报
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || conn?.saveData) return
  registerLiveSlot(slot)
  mountObserver = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) wantLive(slot)
  }, { rootMargin: '500px' })
  // 迟滞卸载：滚到 1500px 外才拆，避免来回滚动反复挂载；拆后把名额给排队者
  unmountObserver = new IntersectionObserver(entries => {
    if (entries.some(e => !e.isIntersecting)) releaseLive(slot)
  }, { rootMargin: '1500px' })
  if (root.value) { mountObserver.observe(root.value); unmountObserver.observe(root.value) }
})

onBeforeUnmount(() => {
  mountObserver?.disconnect()
  unmountObserver?.disconnect()
  resizeObserver?.disconnect()
  unregisterLiveSlot(slot)
  unmount()
})
</script>

<template>
  <span ref="root" class="mose-live" :class="{ on: live }" @pointerdown="onPointerDown" @pointerup="onPointerUp" @click.capture="onClickCapture" @wheel.capture.stop @dragstart.prevent>
    <img class="mose-live-poster" :src="'/mose/thumbs/' + slug + '.webp?v=20261227f'" :alt="alt" loading="lazy" decoding="async" fetchpriority="low" draggable="false" />
    <span ref="stage" class="mose-live-stage" :style="{ width: natural[0] + 'px', transform: `translate(-50%, -50%) scale(${scale})` }" aria-hidden="true" />
  </span>
</template>

<style scoped>
.mose-live{position:relative;display:block;width:100%;height:100%;overflow:hidden;touch-action:pan-y}
.mose-live-poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:opacity .35s ease}
.mose-live.on .mose-live-poster{opacity:0}
.mose-live-stage{position:absolute;left:50%;top:50%;display:block;opacity:0;transition:opacity .35s ease;pointer-events:none}
.mose-live.on .mose-live-stage{opacity:1;pointer-events:auto}
.mose-live-stage>*{margin-inline:auto}
@media(prefers-reduced-motion:reduce){.mose-live-poster,.mose-live-stage{transition:none}}
</style>
