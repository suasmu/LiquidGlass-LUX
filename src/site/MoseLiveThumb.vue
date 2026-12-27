<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { loadMoseComponent, registerLiveSlot, releaseLive, unregisterLiveSlot, wantLive, type LiveSlot } from './mose-live'

// 列表活演示（全部 85 个，与 mose.lol 同构）：静态缩略图作海报打底，卡片接近视口时
// 才挂载真组件、滚远卸载；全局同一时刻最多活 9 张（调度器按离视口中心距离排队，
// 满额时淘汰视口外最远的一张给更近的），避免 85 个组件同时跑动画/画布拖垮列表。
// 单击仍由卡片打开展开弹窗（mose 亦然）；拖动留给组件本身，抑制拖完的 click；
// 滚轮不进组件（防组件 preventDefault 劫持页面滚动），展开后才可滚轮交互。
const props = defineProps<{ slug: string; example: string; alt: string }>()

// mose.lol 实测（2026-12-27，1728 视口）：cover 449×304，centerpiece 为 800×500 舞台
// transform scale(0.56125)=449/800 居中；1440 视口 cover 412×278、scale=412/800。
// 本站按同一舞台比例渲染，不再按各组件自然尺寸 fit 到 94%（那会每张大小不一）。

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

function fit() {
  const el = root.value
  if (!el || !el.clientWidth) return
  scale.value = el.clientWidth / 800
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
    <img class="mose-live-poster" :src="'/mose/thumbs/' + slug + '.webp?v=20261227g'" :alt="alt" loading="lazy" decoding="async" fetchpriority="low" draggable="false" />
    <span ref="stage" class="mose-live-stage" :style="{ transform: `translate(-50%, -50%) scale(${scale})` }" aria-hidden="true" />
  </span>
</template>

<style scoped>
.mose-live{position:relative;display:block;width:100%;height:100%;overflow:hidden;touch-action:pan-y}
.mose-live-poster{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;transition:opacity .35s ease}
.mose-live.on .mose-live-poster{opacity:0}
.mose-live-stage{position:absolute;left:50%;top:50%;width:800px;height:500px;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .35s ease;pointer-events:none}
.mose-live.on .mose-live-stage{opacity:1;pointer-events:auto}
.mose-live-stage>*{margin-inline:auto}
@media(prefers-reduced-motion:reduce){.mose-live-poster,.mose-live-stage{transition:none}}
</style>
