<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue'

const props = withDefaults(defineProps<{
  switchOn?: boolean
  segment?: string
  volume?: number
  query?: string
}>(), { switchOn: true, segment: 'Games', volume: 72, query: 'Liquid Glass' })

const emit = defineEmits<{
  change: [name: 'switch' | 'segment' | 'volume' | 'action' | 'search', value: boolean | string | number]
}>()

const on = ref(props.switchOn)
const segment = ref(props.segment)
const volume = ref(Math.max(0, Math.min(100, props.volume)))
const query = ref(props.query)
const action = ref('Done')
const pressing = ref(false)
const segEl = ref<HTMLElement>()
const pill = ref({ width: 0, x: 0 })
const segments = ['Today', 'Apps', 'Games']

function movePill() {
  const btn = segEl.value?.querySelector<HTMLElement>(`[data-v="${segment.value}"]`)
  if (btn) pill.value = { width: btn.offsetWidth, x: btn.offsetLeft - 4 }
}
onMounted(() => nextTick(movePill))
watch(segment, () => nextTick(movePill))

function toggleSwitch() { on.value = !on.value; emit('change', 'switch', on.value) }
function pickSegment(v: string) { segment.value = v; emit('change', 'segment', v) }
function setVolume(v: number) { volume.value = Math.max(0, Math.min(100, Math.round(v))) }
function fromEvent(e: PointerEvent) {
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
  setVolume((e.clientX - r.left) / r.width * 100)
}
function down(e: PointerEvent) {
  pressing.value = true
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  fromEvent(e)
}
function move(e: PointerEvent) { if (pressing.value) fromEvent(e) }
function up() { if (pressing.value) { pressing.value = false; emit('change', 'volume', volume.value) } }
function key(e: KeyboardEvent) {
  if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { setVolume(volume.value + 4); emit('change', 'volume', volume.value) }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { setVolume(volume.value - 4); emit('change', 'volume', volume.value) }
}
function done() { action.value = action.value === 'Done' ? 'Continue' : 'Done'; emit('change', 'action', action.value) }
const searchInput = ref<HTMLInputElement>()
function clear() { query.value = ''; emit('change', 'search', ''); searchInput.value?.focus() }
</script>

<template>
  <div class="apple-controls">
    <div class="grid">
      <div class="cell">
        <button class="sw" type="button" role="switch" :aria-checked="on" aria-label="开关" @click="toggleSwitch">
          <span class="mark" /><span class="knob" />
        </button>
      </div>
      <div class="cell">
        <div ref="segEl" class="seg" role="tablist">
          <span class="pill" :style="{ width: pill.width + 'px', transform: `translateX(${pill.x}px)` }" />
          <button v-for="s in segments" :key="s" type="button" :data-v="s" :class="{ on: segment === s }"
            role="tab" :aria-selected="segment === s" @click="pickSegment(s)">{{ s }}</button>
        </div>
      </div>
      <div class="cell">
        <div class="vol">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="M16 8.8a4.5 4.5 0 0 1 0 6.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>
          <div class="track" :class="{ press: pressing }" role="slider" tabindex="0" aria-label="音量"
            aria-valuemin="0" aria-valuemax="100" :aria-valuenow="volume"
            @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up" @keydown="key">
            <div class="fill" :style="{ width: volume + '%' }" />
            <div class="thumb" :style="{ left: volume + '%' }" />
          </div>
        </div>
      </div>
      <div class="cell">
        <button class="done" type="button" @click="done">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6" /></svg>
          <span>{{ action }}</span>
        </button>
      </div>
      <div class="cell">
        <button class="start" type="button" @click="emit('change', 'action', 'Get Started')">Get Started</button>
      </div>
      <div class="cell">
        <div class="search" :class="{ has: query.length > 0 }">
          <label class="field">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></svg>
            <input ref="searchInput" v-model="query" aria-label="搜索" @input="emit('change', 'search', query)">
          </label>
          <button class="clear" type="button" aria-label="清除" @click="clear">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.apple-controls{width:min(600px,100%);font:400 15px/1.4 -apple-system,BlinkMacSystemFont,"SF Pro Text","PingFang SC",system-ui,sans-serif;color:#1d1d1f;-webkit-font-smoothing:antialiased}
*{box-sizing:border-box}button,input{font:inherit;color:inherit}
button{border:0;cursor:pointer;-webkit-tap-highlight-color:transparent;user-select:none;touch-action:manipulation}
:focus-visible{outline:2px solid #3291ff;outline-offset:3px}
.grid{display:grid;grid-template-columns:1fr 1fr;border-radius:28px;overflow:hidden;box-shadow:0 18px 50px rgba(20,30,60,.10),0 2px 8px rgba(20,30,60,.06)}
.cell{min-height:148px;display:grid;place-items:center;padding:20px 14px}
.cell:nth-child(1),.cell:nth-child(4),.cell:nth-child(5){background:#fff}
.cell:nth-child(2),.cell:nth-child(3),.cell:nth-child(6){background:#efeff4}
.sw{width:118px;height:64px;border-radius:40px;background:#34c759;position:relative;transition:background .35s;padding:0;box-shadow:inset 0 1px 2px rgba(0,0,0,.08),0 8px 20px rgba(52,199,89,.28)}
.sw .mark{position:absolute;left:24px;top:50%;width:3px;height:20px;border-radius:2px;background:#fff;transform:translateY(-50%);transition:opacity .25s}
.sw .knob{position:absolute;top:5px;left:59px;width:54px;height:54px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0%,#eaffef 38%,#b9f2c6 72%,#8fe3a6 100%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),inset -6px -8px 14px rgba(52,199,89,.35),0 3px 8px rgba(0,0,0,.18);transition:left .5s cubic-bezier(.34,1.45,.4,1),transform .45s cubic-bezier(.34,1.6,.4,1)}
.sw:active .knob{transform:scaleX(1.14) scaleY(.92)}
.sw[aria-checked="false"]{background:#e4e4ea;box-shadow:inset 0 1px 2px rgba(0,0,0,.06)}
.sw[aria-checked="false"] .mark{opacity:0}
.sw[aria-checked="false"] .knob{left:5px;background:radial-gradient(circle at 35% 30%,#fff 0%,#f4f4f7 55%,#d9d9e0 100%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),0 3px 8px rgba(0,0,0,.16)}
.seg{position:relative;display:flex;background:#e3e3e8;border-radius:40px;padding:4px;box-shadow:inset 0 1px 3px rgba(0,0,0,.05)}
.seg .pill{position:absolute;top:4px;left:4px;height:40px;border-radius:40px;background:linear-gradient(180deg,#fff,#f6f6f8);box-shadow:0 3px 10px rgba(0,0,0,.14),inset 0 1px 0 #fff;transition:transform .5s cubic-bezier(.34,1.35,.4,1),width .5s cubic-bezier(.34,1.35,.4,1)}
.seg button{position:relative;z-index:1;height:40px;padding:0 20px;border-radius:40px;background:none;font-size:14px;color:#55555c;transition:color .25s}
.seg button.on{color:#1d1d1f;font-weight:600}
.vol{display:flex;align-items:center;gap:12px;width:min(250px,92%)}
.vol svg{flex:none;color:#8a8a92}
.track{position:relative;flex:1;height:28px;cursor:pointer;touch-action:none}
.track::before{content:"";position:absolute;left:0;right:0;top:50%;height:6px;border-radius:4px;background:#d8d8de;transform:translateY(-50%)}
.fill{position:absolute;left:0;top:50%;height:6px;border-radius:4px;background:#0a84ff;transform:translateY(-50%)}
.thumb{position:absolute;top:50%;width:46px;height:30px;border-radius:20px;background:linear-gradient(180deg,#fff,#f2f2f5);box-shadow:0 4px 12px rgba(0,0,0,.18),inset 0 1px 0 #fff;transform:translate(-50%,-50%);transition:width .35s cubic-bezier(.34,1.5,.4,1),height .35s cubic-bezier(.34,1.5,.4,1)}
.thumb::after{content:"";position:absolute;left:0;top:50%;width:16px;height:8px;border-radius:0 6px 6px 0;background:#0a84ff;transform:translateY(-50%);opacity:.85}
.track.press .thumb{width:64px;height:40px}
.done,.start{height:52px;padding:0 34px;border-radius:40px;font-size:16px;font-weight:600;display:inline-flex;align-items:center;gap:8px;transition:transform .5s cubic-bezier(.3,1.6,.4,1)}
.done{background:linear-gradient(180deg,#fff,#f4f4f7);color:#1d1d1f;box-shadow:0 12px 30px rgba(30,50,110,.16),inset 0 1px 0 #fff,inset 0 0 0 1px rgba(0,0,0,.04)}
.done svg{color:#34c759}
.start{background:linear-gradient(180deg,#3da2ff,#0a84ff);color:#fff;box-shadow:0 12px 28px rgba(10,132,255,.35),inset 0 1px 0 rgba(255,255,255,.55)}
.done:hover,.start:hover{transform:scaleX(1.045) scaleY(.965)}
.done:active,.start:active{transform:scaleX(.94) scaleY(1.06);transition-duration:.12s}
.search{display:flex;align-items:center;gap:8px}
.field{display:flex;align-items:center;gap:8px;height:48px;padding:0 18px;border-radius:40px;background:linear-gradient(180deg,#fff,#f6f6f8);box-shadow:0 10px 26px rgba(30,50,110,.13),inset 0 1px 0 #fff;transition:transform .45s cubic-bezier(.34,1.5,.4,1)}
.field svg{color:#8a8a92;flex:none}
.field input{border:0;outline:0;background:none;width:104px;font-size:15px;padding:0}
.clear{width:44px;height:44px;border-radius:50%;background:linear-gradient(180deg,#fff,#f4f4f7);box-shadow:0 10px 24px rgba(30,50,110,.14),inset 0 1px 0 #fff;color:#55555c;display:grid;place-items:center;transform:scale(0);opacity:0;transition:transform .5s cubic-bezier(.3,1.7,.4,1),opacity .25s;pointer-events:none}
.search.has .clear{transform:scale(1);opacity:1;pointer-events:auto}
.search.has .field{transform:scaleX(.97)}
@media (max-width:520px){.cell{min-height:118px;padding:14px 8px}.seg button{padding:0 13px}.field input{width:76px}}
@media (prefers-reduced-motion:reduce){*{transition-duration:.01ms!important}}
</style>
