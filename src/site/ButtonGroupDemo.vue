<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { Archive, ArrowLeft, Clock, Flag } from 'lucide-vue-next'
import { t } from './locale'

const props = defineProps<{ compact?: boolean }>()
const actions = computed(() => [
  { value: t('归档', 'Archive'), icon: Archive, color: '#0a84ff', tint: 'rgba(10,132,255,.14)' },
  { value: t('举报', 'Report'), icon: Flag, color: '#ff3b30', tint: 'rgba(255,59,48,.12)' },
  { value: t('稍后提醒', 'Remind me later'), icon: Clock, color: '#f59e0b', tint: 'rgba(245,158,11,.16)' },
])
const selected = ref(0)
const toast = ref('')
const toastOn = ref(false)
const track = ref<HTMLElement>()
const buttons = ref<HTMLElement[]>([])
const lens = ref({ left: 4, width: 80 })
const dragging = ref(false)
let toastTimer: ReturnType<typeof setTimeout> | undefined
let raf = 0
let pendingX: number | undefined

function place(index: number) {
  const btn = buttons.value[index]
  if (!btn) return
  lens.value = { left: btn.offsetLeft, width: btn.offsetWidth }
}
function select(index: number, announce = true) {
  selected.value = index
  place(index)
  if (announce) {
    toast.value = `${t('已选择', 'Selected')} ${actions.value[index].value}`
    toastOn.value = true
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => { toastOn.value = false }, 1800)
  }
}
function nearest(x: number) {
  let best = 0, dist = Infinity
  buttons.value.forEach((btn, i) => {
    const c = btn.offsetLeft + btn.offsetWidth / 2
    if (Math.abs(c - x) < dist) { dist = Math.abs(c - x); best = i }
  })
  return best
}
function onDown(e: PointerEvent) {
  const el = track.value
  if (!el) return
  el.setPointerCapture(e.pointerId)
  dragging.value = true
  move(e)
}
function move(e: PointerEvent) {
  if (!dragging.value || !track.value) return
  const rect = track.value.getBoundingClientRect()
  pendingX = e.clientX - rect.left
  if (raf) return
  raf = requestAnimationFrame(() => {
    raf = 0
    if (pendingX === undefined || !track.value) return
    const x = pendingX
    const i = nearest(x)
    selected.value = i
    const w = buttons.value[i]?.offsetWidth ?? 80
    lens.value = { left: Math.max(4, Math.min(x - w / 2, track.value.clientWidth - w - 4)), width: w }
  })
}
function onUp() {
  if (!dragging.value) return
  dragging.value = false
  select(selected.value)
}
function back() {
  toast.value = `${t('已选择', 'Selected')} ${t('返回', 'Back')}`
  toastOn.value = true
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toastOn.value = false }, 1800)
}
onMounted(() => nextTick(() => place(0)))
onBeforeUnmount(() => { clearTimeout(toastTimer); cancelAnimationFrame(raf) })
</script>

<template>
  <div class="bg-demo" :class="{ compact: props.compact }">
    <img class="bg-scene" src="/scenes/lake.webp" alt="" aria-hidden="true" />
    <span class="bg-veil" aria-hidden="true" />
    <div class="bg-row">
      <button type="button" class="bg-back" :aria-label="t('返回', 'Back')" @click="back">
        <ArrowLeft :size="17" aria-hidden="true" /><span>{{ t('返回', 'Back') }}</span>
      </button>
      <div ref="track" class="bg-track" role="toolbar" :aria-label="t('邮件操作', 'Email actions')"
        @pointerdown="onDown" @pointermove="move" @pointerup="onUp" @pointercancel="onUp">
        <span class="bg-lens" :class="{ dragging }" :style="{ left: lens.left + 'px', width: lens.width + 'px', background: actions[selected].tint }" aria-hidden="true" />
        <template v-for="(a, i) in actions" :key="a.value">
          <span v-if="i === 2" class="bg-sep" aria-hidden="true" />
          <button :ref="el => { if (el) buttons[i] = el as HTMLElement }" type="button" class="bg-item"
            :class="{ on: selected === i }" :aria-pressed="selected === i" @click.stop="select(i)">
            <component :is="a.icon" :size="15" :stroke-width="1.8" :style="{ color: a.color }" aria-hidden="true" />{{ a.value }}
          </button>
        </template>
      </div>
    </div>
    <div class="bg-toast" :class="{ on: toastOn }" role="status">{{ toast }}</div>
  </div>
</template>

<style scoped>
.bg-demo { position: relative; width: min(560px, 100%); height: 132px; border-radius: 24px; overflow: hidden; display: grid; place-items: center; background: #e8f0f4; }
.bg-scene { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 62%; filter: saturate(.55) brightness(1.12); }
.bg-veil { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(255,255,255,.62), rgba(255,255,255,.38)); }
.bg-demo.compact { height: 104px; width: 100%; }
.bg-demo.compact .bg-row { flex-wrap: nowrap; gap: 6px; }
.bg-demo.compact .bg-back { height: 34px; min-width: 34px; padding: 0 8px; }
.bg-demo.compact .bg-item { height: 28px; padding: 0 9px; font-size: 12.5px; gap: 4px; }
.bg-row { position: relative; z-index: 1; display: flex; align-items: center; gap: 10px; flex-wrap: nowrap; justify-content: center; padding: 0 10px; max-width: 100%; }
.bg-back, .bg-track { flex: none; }
.bg-back, .bg-track {
  background: rgba(255,255,255,.58); backdrop-filter: blur(14px) saturate(1.5); -webkit-backdrop-filter: blur(14px) saturate(1.5);
  border: 1px solid rgba(255,255,255,.75); box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 8px 24px rgba(30,70,120,.16); color: #17202b;
}
.bg-back { display: inline-flex; align-items: center; gap: 0; height: 40px; min-width: 40px; padding: 0 11px; border-radius: 999px; cursor: pointer; font-weight: 600; font-size: 14px; transition: transform .18s cubic-bezier(.34,1.56,.64,1); }
.bg-back span { max-width: 0; opacity: 0; overflow: hidden; white-space: nowrap; transition: max-width .32s cubic-bezier(.4,0,.2,1), opacity .25s, margin .32s; }
.bg-back:hover span, .bg-back:focus-visible span { max-width: 48px; opacity: 1; margin-left: 6px; }
.bg-back:active { transform: scale(.94); }
.bg-track { position: relative; display: inline-flex; align-items: center; gap: 2px; padding: 4px; border-radius: 999px; touch-action: none; user-select: none; }
.bg-lens {
  position: absolute; top: 4px; bottom: 4px; border-radius: 999px; pointer-events: none;
  border: 1px solid rgba(255,255,255,.85); box-shadow: inset 0 1px 0 #fff, 0 4px 14px rgba(30,90,160,.18);
  backdrop-filter: blur(6px) saturate(1.6); -webkit-backdrop-filter: blur(6px) saturate(1.6);
  transition: left .45s cubic-bezier(.22,1.36,.36,1), width .45s cubic-bezier(.22,1.36,.36,1), background .25s; will-change: left, width;
}
.bg-lens.dragging { transition: width .16s ease-out, background .2s; transform: scale(1.05); }
.bg-item {
  position: relative; z-index: 1; display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 14px;
  border: 0; background: transparent; border-radius: 999px; cursor: pointer; font-size: 14px; font-weight: 550; color: #3c4756; white-space: nowrap;
  transition: transform .18s cubic-bezier(.34,1.56,.64,1), color .2s;
}
.bg-item.on { color: #0b1220; font-weight: 700; }
.bg-item:active { transform: scale(.95); }
.bg-sep { width: 1px; height: 16px; background: rgba(20,40,70,.18); margin: 0 2px; }
.bg-toast {
  position: absolute; z-index: 2; bottom: 12px; left: 50%; transform: translate(-50%, 8px); opacity: 0; pointer-events: none;
  background: rgba(255,255,255,.66); backdrop-filter: blur(14px) saturate(1.5); -webkit-backdrop-filter: blur(14px) saturate(1.5);
  border: 1px solid rgba(255,255,255,.8); border-radius: 999px; padding: 6px 14px; font-size: 13px; font-weight: 600; color: #17202b;
  box-shadow: 0 8px 24px rgba(30,70,120,.18); transition: opacity .3s, transform .3s cubic-bezier(.34,1.4,.64,1);
}
.bg-toast.on { opacity: 1; transform: translate(-50%, 0); }
@media (prefers-reduced-motion: reduce) { .bg-lens, .bg-item, .bg-back, .bg-toast { transition: none; } }
</style>
