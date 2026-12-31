<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { loadMoseComponent, pieceScaleCache, registerLiveSlot, releaseLive, unregisterLiveSlot, wantLive, type LiveSlot } from './mose-live'

// 列表活演示（全部 85 个，与 mose.lol 同构）：静态缩略图作海报打底，卡片接近视口时
// 才挂载真组件、滚远卸载；全局同一时刻最多活 9 张（调度器按离视口中心距离排队，
// 满额时淘汰视口外最远的一张给更近的），避免 85 个组件同时跑动画/画布拖垮列表。
// 单击仍由卡片打开展开弹窗（mose 亦然）；拖动留给组件本身，抑制拖完的 click；
// 滚轮不进组件（防组件 preventDefault 劫持页面滚动），展开后才可滚轮交互。
const props = defineProps<{ slug: string; example: string; alt: string }>()

// mose.lol 列表缩放（audit85 五批实测，2026-12-27）：800×500 舞台 scale=cover/800
// 居中，组件再按逐组件 piece scale 缩放——fit 进 800×500 的 ratio 框
// （默认 .795、小控件 .425、个别 focus 系数），封顶 small 2.6 / 其余 1.38，
// artwork 满幅。旧逻辑只有舞台固定 0.515，小组件列表明显偏小、大组件溢出裁切。
const SMALL = new Set(['ai-button', 'align-switch', 'like-counter', 'filter-chip', 'avatar-chip', 'live-status', 'upload-button', 'neon-launch'])
const FOCUS: Record<string, number> = {
  'search-field': .82, 'neon-launch': .56, 'sky-forecast': .81, 'split-bill': .764,
  'cart-burst': .82, 'drift-voice': .795, 'photo-deck': .81, 'sound-island': .8,
  'market-candles': .82, 'city-ride': .83, 'season-split': .93, 'scene-lens': .88,
  'like-counter': .34, 'venue-map': .84, 'toast-stack': .69, 'orbit-cards': .83,
  'radial-tools': .524, 'ripple-clap': .752, 'signal-orb': .753, 'color-pour': .61,
}
function pieceScale(slug: string, w: number, h: number) {
  if (!w || !h) return 1
  const small = SMALL.has(slug)
  const ratio = ['comet-rating', 'issue-reader'].includes(slug) ? .97 : FOCUS[slug] ?? (small ? .425 : .795)
  return Math.min(800 * ratio / w, 500 * ratio / h, small ? 2.6 : slug === 'color-pour' ? 1.9 : 1.38)
}

const root = ref<HTMLElement>()
const stage = ref<HTMLElement>()
const live = ref(false)
const scale = ref(0.5)

let mountObserver: IntersectionObserver | undefined
let unmountObserver: IntersectionObserver | undefined
let resizeObserver: ResizeObserver | undefined
let seq = 0
let downAt: [number, number] | undefined
let suppressClick = false

let pieceObserver: ResizeObserver | undefined
let lastPieceScale = 0
let fitQueued = false
function fit() {
  const el = root.value
  if (!el || !el.clientWidth) return
  // 800×500 舞台与 800×500 海报同一 contain 规则：宽高都算，取小者，
  // 否则卡片比例变化（窄屏/嵌入）时活演示与海报大小对不上、边缘裁切
  const next = el.clientHeight ? Math.min(el.clientWidth / 800, el.clientHeight / 500) : el.clientWidth / 800
  // 尺寸没真变就不写响应式样式，避免滚动中无谓重排/重绘
  if (Math.abs(next - scale.value) > 0.0005) scale.value = next
  const leaf = stage.value?.firstElementChild as HTMLElement | null
  if (leaf && leaf.offsetWidth && leaf.offsetHeight) {
    // 缩放缓存+冻结：同一组件首次算出的 pieceScale 存缓存，重挂直接复用，
    // 活演示显示后完全冻结不再跟随自然尺寸变化，消掉来回缩放。
    // 唯一例外是防溢出：异步撑开后缩放后尺寸超出 800×500 舞台时，
    // 只往小缩到刚好装下并更新缓存，防裁切。
    let ps = pieceScaleCache.get(props.slug)
    if (ps === undefined) {
      ps = pieceScale(props.slug, leaf.offsetWidth, leaf.offsetHeight)
      pieceScaleCache.set(props.slug, ps)
    } else if (leaf.offsetWidth * ps > 800 || leaf.offsetHeight * ps > 500) {
      ps = Math.min(ps, 800 / leaf.offsetWidth, 500 / leaf.offsetHeight)
      pieceScaleCache.set(props.slug, ps)
    }
    if (Math.abs(ps - lastPieceScale) < 0.0005) return
    lastPieceScale = ps
    leaf.style.transformOrigin = '50% 50%'
    leaf.style.transform = `scale(${ps})`
  }
}
// ResizeObserver 回调合并到一帧一次，且不在回调里同步量尺寸改样式
function queueFit() {
  if (fitQueued) return
  fitQueued = true
  requestAnimationFrame(() => { fitQueued = false; fit() })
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
  fit()
  pieceObserver?.disconnect()
  pieceObserver = new ResizeObserver(queueFit)
  pieceObserver.observe(el)
  // 等组件首帧画出来再淡出海报，避免闪白；淡出前再 fit 一次，
  // 组件内部异步布局（字体/图片/画布）改了自然尺寸时 piece scale 跟上
  requestAnimationFrame(() => requestAnimationFrame(() => { if (my === seq) { fit(); live.value = true } }))
}

function unmount() {
  seq++
  pieceObserver?.disconnect()
  lastPieceScale = 0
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

// 海报加载失败重试一次（去缓存参数）；alt 为空，失败也不露破图图标和文字
function posterRetry(e: Event) {
  const img = e.currentTarget as HTMLImageElement
  if (!img.dataset.retried) { img.dataset.retried = '1'; img.src = '/mose/thumbs/' + props.slug + '.webp' }
  else img.style.visibility = 'hidden'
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
// 三个整站组件缩略图里的按钮/导航/滑杆要能直接点：点击先在组件内部
// 生效，再在这里拦住冒泡，避免外层卡片链接把展开弹窗打开并重置状态。
const SITE_SLUGS = new Set(['atelier-site', 'vektor-site', 'aether-site'])
function onClickBubble(e: MouseEvent) {
  if (!SITE_SLUGS.has(props.slug)) return
  const hit = e.composedPath().some(node => node instanceof Element && node.matches('button,input,select,textarea,a,[data-go],.task,.sw'))
  if (hit) { e.stopPropagation(); e.preventDefault() }
}

onMounted(() => {
  fit()
  resizeObserver = new ResizeObserver(queueFit)
  if (root.value) resizeObserver.observe(root.value)
  // 减少动态效果 / 省流量时只留静态海报
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || conn?.saveData) return
  registerLiveSlot(slot)
  mountObserver = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) wantLive(slot)
  }, { rootMargin: '500px' })
  // 迟滞卸载：滚到 3000px 外才拆（名额紧张时 800px 外即可被淘汰腾位，见调度器），避免来回滚动反复挂载；拆后把名额给排队者
  unmountObserver = new IntersectionObserver(entries => {
    if (entries.some(e => !e.isIntersecting)) releaseLive(slot)
  }, { rootMargin: '3000px' })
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
  <span ref="root" class="mose-live" :class="{ on: live, 'site-thumb': SITE_SLUGS.has(slug) }" @pointerdown="onPointerDown" @pointerup="onPointerUp" @click.capture="onClickCapture" @click="onClickBubble" @wheel.capture.stop @dragstart.prevent>
    <img class="mose-live-poster" :src="'/mose/thumbs/' + slug + '.webp?v=20261229b'" alt="" aria-hidden="true" width="800" height="500" loading="lazy" decoding="async" fetchpriority="low" draggable="false" @error="posterRetry" />
    <span ref="stage" class="mose-live-stage" :style="{ transform: `translate(-50%, -50%) scale(${scale})` }" aria-hidden="true" />
  </span>
</template>

<style scoped>
.mose-live{position:relative;display:block;width:100%;height:100%;overflow:hidden;touch-action:pan-y}
.mose-live.site-thumb{border-radius:17px}
.mose-live.site-thumb .mose-live-poster{border-radius:17px}
/* 切换去闪：挂载时活演示先在海报上淡入（.2s），海报等活演示就绪后
   直接隐藏（延迟 .2s 的瞬时切换），不再两边同时交叉淡化出重影；
   卸载时两者都无过渡，海报瞬间回来、舞台瞬间消失，不闪白。 */
.mose-live-poster{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block}
.mose-live.on .mose-live-poster{opacity:0;transition:opacity .01s linear .2s}
.mose-live-stage{position:absolute;left:50%;top:50%;width:800px;height:500px;display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none}
.mose-live.on .mose-live-stage{opacity:1;pointer-events:auto;transition:opacity .2s ease}
/* flex:none 防组件被 800 舞台压窄回流（标签重排成与海报/展开不同的版式），
   自然尺寸量测才准，超出部分由 pieceScale 等比缩进 ratio 框不裁切 */
.mose-live-stage>*{margin-inline:auto;flex:none;max-width:none}
@media(prefers-reduced-motion:reduce){.mose-live-poster,.mose-live-stage{transition:none}}
</style>
