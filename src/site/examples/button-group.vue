<script setup lang="ts">
import { Archive, ArrowLeft, Clock, Ellipsis, Flag } from 'lucide-vue-next'
import { t } from '../locale'
import { GlassButtonGroup, GlassButtonGroupItem } from '../../components'
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
const actions = [
  { value: t('归档', 'Archive'), label: t('归档', 'Archive'), tint: 'rgba(168,214,255,.92)', icon: Archive },
  { value: t('举报', 'Report'), label: t('举报', 'Report'), tint: 'rgba(255,196,196,.92)', icon: Flag },
  { value: t('稍后提醒', 'Remind me later'), label: t('稍后提醒', 'Remind me later'), separator: true, tint: 'rgba(255,224,168,.92)', icon: Clock },
]
const selected = ref('')
const wrap = ref<HTMLElement>()
// Droplet selection: the chosen item is a gooey blob melted into the capsule.
// Switching splits a droplet off the old item; it bridges across and merges into the new one.
const blob = ref({ left: 0, width: 0, on: false, tint: actions[0].tint })
const drop = ref({ left: 0, scale: 0, on: false })
const bridge = ref({ left: 0, width: 0, on: false })
let timers: ReturnType<typeof setTimeout>[] = []
function rectOf(value: string) {
  const root = wrap.value
  if (!root) return null
  const btn = root.querySelector<HTMLElement>(`button[data-v="${CSS.escape(value)}"]`) ?? root.querySelector<HTMLElement>(`button[aria-label="${CSS.escape(value)}"]`)
  if (!btn) return null
  const r = btn.getBoundingClientRect(), w = root.getBoundingClientRect()
  const z = root.offsetWidth ? w.width / root.offsetWidth : 1
  return { left: (r.left - w.left) / z, width: r.width / z, center: (r.left - w.left + r.width / 2) / z }
}
function syncBlob(value: string) {
  const to = rectOf(value)
  if (to && blob.value.on) blob.value = { ...blob.value, left: to.left, width: to.width }
}
function pick(value: string) {
  const prev = selected.value
  selected.value = value
  nextTick(() => {
    const to = rectOf(value)
    if (!to) { blob.value.on = false; return }
    const from = prev && prev !== value ? rectOf(prev) : null
    timers.forEach(clearTimeout); timers = []
    if (from && blob.value.on) {
      drop.value = { left: from.center, scale: 1, on: true }
      bridge.value = { left: Math.min(from.center, to.center), width: Math.abs(to.center - from.center), on: true }
      blob.value = { left: to.left, width: to.width, on: true, tint: actions.find(a => a.value === value)?.tint ?? blob.value.tint }
      timers.push(setTimeout(() => { drop.value = { ...drop.value, scale: 0 } }, 180))
      timers.push(setTimeout(() => { bridge.value.on = false; drop.value.on = false }, 520))
    } else {
      blob.value = { left: to.left, width: to.width, on: true, tint: actions.find(a => a.value === value)?.tint ?? blob.value.tint }
    }
    // Reveal labels expand the button after measuring; re-sync once settled.
    timers.push(setTimeout(() => syncBlob(value), 380))
  })
}
function pickBack(value: string) {
  selected.value = value
  blob.value.on = false; drop.value.on = false; bridge.value.on = false
}
const dragging = ref(false)
function onPointerDown(e: PointerEvent) {
  const root = wrap.value; if (!root) return
  const toolbars = root.querySelectorAll<HTMLElement>('[role="toolbar"]')
  if (!(e.target as HTMLElement).closest('button[data-v]')) return
  dragging.value = true
  ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
}
function onPointerMove(e: PointerEvent) {
  if (!dragging.value || !wrap.value) return
  const w = wrap.value.getBoundingClientRect()
  const x = e.clientX - w.left
  const rects = actions.map(a => rectOf(a.value)).filter(Boolean) as {left:number;width:number;center:number}[]
  const min = rects[0].left, max = rects[rects.length-1].left + rects[rects.length-1].width - blob.value.width
  blob.value = { ...blob.value, left: Math.min(max, Math.max(min, x - blob.value.width / 2)), on: true }
  bridge.value.on = false; drop.value.on = false
}
function onPointerUp(e: PointerEvent) {
  if (!dragging.value || !wrap.value) return
  dragging.value = false
  const w = wrap.value.getBoundingClientRect(); const x = e.clientX - w.left
  let best = actions[0], bd = 1e9
  for (const a of actions) { const r = rectOf(a.value); if (r && Math.abs(r.center - x) < bd) { bd = Math.abs(r.center - x); best = a } }
  pick(best.value)
}
function onKey(e: KeyboardEvent) {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
  const i = Math.max(0, actions.findIndex(a => a.value === selected.value))
  const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + actions.length) % actions.length
  pick(actions[n].value)
}
// Reveal labels expand/shrink their button after the blob is measured (hover in/out),
// which also shifts neighbours. Follow every button's size so the blob never stays
// at the expanded width once the label collapses.
let resizeObserver: ResizeObserver | undefined
onMounted(() => nextTick(() => {
  pick(actions[0].value)
  if (wrap.value && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      if (selected.value && blob.value.on && !dragging.value) syncBlob(selected.value)
    })
    wrap.value.querySelectorAll('button').forEach(btn => resizeObserver?.observe(btn))
  }
}))
onUnmounted(() => resizeObserver?.disconnect())
</script>

<template>
  <div class="bg-orig grid justify-items-center gap-3">
    <svg width="0" height="0" class="absolute" aria-hidden="true">
      <defs>
        <filter id="bg-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b" /><feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" /></filter>
      </defs>
    </svg>
    <div ref="wrap" class="relative flex flex-wrap items-center justify-center gap-2.5" tabindex="0" @pointerdown="onPointerDown" @pointermove="onPointerMove" @pointerup="onPointerUp" @keydown="onKey">
      <span class="bg-goo" aria-hidden="true">
        <span class="bg-bridge" :class="{ on: bridge.on }" :style="{ left: bridge.left + 'px', width: bridge.width + 'px', background: blob.tint }" />
        <span class="bg-drop" :class="{ on: drop.on }" :style="{ left: drop.left + 'px', background: blob.tint, transform: `translate(-50%,-50%) scale(${drop.scale})` }" />
        <span class="bg-blob" :class="{ on: blob.on }" :style="{ left: blob.left + 'px', width: blob.width + 'px', background: blob.tint }" />
      </span>
      <GlassButtonGroup :label="t('导航', 'Navigation')" material="tinted" class="bg-[#8fd0b2] text-[#0b3d2c]"
        :options="[{ value: t('返回', 'Back'), label: t('返回', 'Back'), reveal: t('返回', 'Back') }]"
        @select="pickBack">
        <template #icon><ArrowLeft :stroke-width="1.5" aria-hidden="true" /></template>
      </GlassButtonGroup>
      <GlassButtonGroup :label="t('邮件操作', 'Email actions')" material="clear">
        <GlassButtonGroupItem :data-v="actions[0].value" @click="pick(actions[0].value)"><Archive :stroke-width="1.5" class="text-[#0a6cff]" aria-hidden="true" /> {{ actions[0].label }}</GlassButtonGroupItem>
        <GlassButtonGroupItem :data-v="actions[1].value" @click="pick(actions[1].value)"><Flag :stroke-width="1.5" class="text-[#e5484d]" aria-hidden="true" /> {{ actions[1].label }}</GlassButtonGroupItem>
      </GlassButtonGroup>
      <GlassButtonGroup :label="t('稍后提醒', 'Remind me later')" material="clear"
        :options="[{ value: actions[2].value, label: actions[2].label, reveal: actions[2].label }]"
        @select="pick">
        <template #icon><Clock :stroke-width="1.5" class="text-[#d97706]" aria-hidden="true" /></template>
      </GlassButtonGroup>
      <GlassButtonGroup :label="t('更多', 'More')" material="clear">
        <GlassButtonGroupItem :aria-label="t('更多', 'More')" @click="selected = t('更多', 'More'); blob.on = false"><Ellipsis :stroke-width="1.5" aria-hidden="true" /></GlassButtonGroupItem>
      </GlassButtonGroup>
    </div>
    <p v-if="selected" :key="selected" class="bg-hint" role="status">{{ t('已选择', 'Selected') }} {{ selected }}</p>
  </div>
</template>

<style scoped>
.bg-goo { position: absolute; inset: 0; pointer-events: none; z-index: 1; filter: url(#bg-goo); mix-blend-mode: multiply; }
.bg-blob, .bg-drop, .bg-bridge { position: absolute; background: rgba(168, 214, 255, .92); opacity: 0; }
.bg-blob {
  top: 4px; bottom: 4px; border-radius: 999px; box-shadow: inset 0 1px 0 rgba(255,255,255,.95), inset 0 -1px 2px rgba(30,90,160,.18);
  transition: background .35s, left .55s cubic-bezier(.22,1.25,.36,1), width .55s cubic-bezier(.22,1.25,.36,1), opacity .25s;
}
.bg-blob.on { opacity: 1; }
.bg-drop {
  top: 50%; width: 30px; height: 30px; border-radius: 50%;
  transition: transform .45s cubic-bezier(.34,1.4,.64,1), opacity .2s;
}
.bg-drop.on { opacity: 1; }
.bg-bridge {
  top: 50%; height: 22px; border-radius: 999px; transform: translateY(-50%) scaleY(.4);
  transition: opacity .4s ease .08s, transform .45s cubic-bezier(.22,1,.36,1);
}
.bg-bridge.on { opacity: 1; transform: translateY(-50%) scaleY(1); }
.bg-orig :deep(button) { position: relative; z-index: 2; transition: transform .22s cubic-bezier(.34,1.8,.64,1), color .2s; }
.bg-orig :deep(button:active) { transform: scale(.93); }
.bg-hint { animation: bg-fade .35s cubic-bezier(.34,1.4,.64,1); }
@keyframes bg-fade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) {
  .bg-goo { filter: none; }
  .bg-blob, .bg-drop, .bg-bridge, .bg-orig :deep(button), .bg-hint { transition: none; animation: none; }
}
</style>
