<script setup lang="ts">
// 与交互页双栏弹窗同一套展开效果：左预览从缩略图位置 FLIP 展开（420ms 缓出无回弹，
// 组件本体反向缩放不拉伸），右栏滑入淡入；关闭左卡 360ms 缩回原卡淡淡消失，
// 右栏 480ms 分段慢慢淡没。整体比交互页略小一号，避免首页展开过满。
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { ChevronLeft, ChevronRight, Maximize, Minimize, MousePointer2, X } from 'lucide-vue-next'

export interface ExpandOrigin { x: number; y: number; w: number; h: number }

const props = defineProps<{
  title: string
  subtitle?: string
  group: string
  tabs: string[]
  ctaLabel: string
  detailLabel: string
  hint?: string
  origin?: ExpandOrigin | null
  /** 关闭时缩回的目标选择器（当前缩略图），找不到则用 origin */
  returnSelector?: string
  /** mose: 框架按 mose.lol 公式封顶；默认玻璃组件 1400×820 定版 */
  frame?: 'glass' | 'mose'
  /** 左舞台放大铺满视口（隐藏右栏） */
  fullscreenable?: boolean
}>()
const emit = defineEmits<{ close: []; prev: []; next: []; cta: []; detail: [] }>()

const tab = ref(0)
const full = ref(false)
const closing = ref(false)
const entering = ref(false)
const settled = ref(false)
const backdropEl = ref<HTMLElement>()
const previewEl = ref<HTMLElement>()
const infoEl = ref<HTMLElement>()
const hostEl = ref<HTMLElement>()
const FLIP_EASE = 'cubic-bezier(.33,1,.68,1)'
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const mobile = () => matchMedia('(max-width: 900px)').matches

async function flipIn() {
  await nextTick()
  const preview = previewEl.value, info = infoEl.value, backdrop = backdropEl.value, o = props.origin
  if (!preview || !info || reduced()) { entering.value = false; return }
  const r = preview.getBoundingClientRect()
  const anims: Animation[] = []
  const track = (a?: Animation) => { if (a) anims.push(a); return a }
  track(backdrop?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: FLIP_EASE, fill: 'both' }))
  if (o && o.w > 0) {
    const sx = Math.max(o.w / r.width, .04), sy = Math.max(o.h / r.height, .04)
    const endRadius = mobile() ? 22 : 28
    track(preview.animate([
      { transform: `translate(${o.x - r.left}px,${o.y - r.top}px) scale(${sx},${sy})`, transformOrigin: '0 0', opacity: .25, borderRadius: `${Math.min(17 / sx, 96)}px / ${Math.min(17 / sy, 96)}px`, boxShadow: '0 8px 24px rgb(30 50 90/.10)' },
      { transform: 'none', transformOrigin: '0 0', opacity: 1, borderRadius: endRadius + 'px', boxShadow: '0 24px 80px rgb(0 0 0/.16)' },
    ], { duration: 420, easing: FLIP_EASE, fill: 'both' }))
    const base = mobile() ? .86 : 1
    track(hostEl.value?.animate([
      { transform: `scale(${Math.min(base / sx, 3)},${Math.min(base / sy, 3)})` },
      { transform: `scale(${base})` },
    ], { duration: 420, easing: FLIP_EASE, fill: 'both' }))
  } else {
    track(preview.animate([
      { transform: 'translateY(24px) scale(.98)', opacity: 0 },
      { transform: 'none', opacity: 1 },
    ], { duration: 420, easing: FLIP_EASE, fill: 'both' }))
  }
  preview.querySelectorAll('.expand-tools,.expand-hint').forEach(el => el.animate(
    [{ opacity: 0 }, { opacity: 1 }], { duration: 180, delay: 140, easing: FLIP_EASE, fill: 'backwards' }))
  track(info.animate([
    { transform: mobile() ? 'translateY(28px)' : 'translateX(28px)', transformOrigin: '100% 50%', opacity: 0 },
    { transform: 'none', transformOrigin: '100% 50%', opacity: 1 },
  ], { duration: 420, easing: FLIP_EASE, fill: 'both' }))
  entering.value = false
  // 动画结束后取消 fill 并释放合成层，避免按展开起始小尺寸光栅化的图层被放大后发糊
  void Promise.allSettled(anims.map(a => a.finished)).then(() => {
    if (closing.value) return
    anims.forEach(a => a.cancel())
    settled.value = true
  })
}

function close() {
  if (closing.value) return
  const finish = () => emit('close')
  if (reduced()) { finish(); return }
  closing.value = true
  const preview = previewEl.value, info = infoEl.value, backdrop = backdropEl.value
  const target = props.returnSelector ? document.querySelector<HTMLElement>(props.returnSelector) : null
  const cr = target?.getBoundingClientRect()
  const o = cr && cr.width ? { x: cr.left, y: cr.top, w: cr.width, h: cr.height } : props.origin
  if (!preview || !info) { setTimeout(finish, 480); return }
  backdrop?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 360, easing: FLIP_EASE, fill: 'forwards' })
  preview.querySelectorAll('.expand-tools,.expand-hint').forEach(el => el.animate(
    [{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: FLIP_EASE, fill: 'forwards' }))
  if (o && o.w > 0) {
    const r = preview.getBoundingClientRect()
    const sx = Math.max(o.w / r.width, .04), sy = Math.max(o.h / r.height, .04)
    const endRadius = mobile() ? 22 : 28
    preview.animate([
      { transform: 'none', transformOrigin: '0 0', opacity: 1, borderRadius: endRadius + 'px', boxShadow: '0 24px 80px rgb(0 0 0/.16)' },
      { transform: `translate(${o.x - r.left}px,${o.y - r.top}px) scale(${sx},${sy})`, transformOrigin: '0 0', opacity: 0, borderRadius: `${Math.min(17 / sx, 96)}px / ${Math.min(17 / sy, 96)}px`, boxShadow: '0 8px 24px rgb(30 50 90/.10)' },
    ], { duration: 360, easing: FLIP_EASE, fill: 'forwards' })
    const base = mobile() ? .86 : 1
    hostEl.value?.animate([
      { transform: `scale(${base})` },
      { transform: `scale(${Math.min(base / sx, 3)},${Math.min(base / sy, 3)})` },
    ], { duration: 360, easing: FLIP_EASE, fill: 'forwards' })
  } else {
    preview.animate([
      { transform: 'none', opacity: 1 },
      { transform: 'translateY(24px) scale(.98)', opacity: 0 },
    ], { duration: 340, easing: FLIP_EASE, fill: 'forwards' })
  }
  // 右栏慢慢消失：480ms 分段淡出 + 小幅右移 + 轻微失焦，与交互页一致
  const slide = (px: number) => mobile() ? `translateY(${px}px)` : `translateX(${px}px)`
  info.animate([
    { transform: 'none', transformOrigin: '100% 50%', opacity: 1, filter: 'blur(0px)', offset: 0 },
    { transform: slide(5), transformOrigin: '100% 50%', opacity: .88, filter: 'blur(0px)', offset: .35 },
    { transform: slide(13), transformOrigin: '100% 50%', opacity: .48, filter: 'blur(2px)', offset: .7 },
    { transform: slide(22), transformOrigin: '100% 50%', opacity: 0, filter: 'blur(5px)', offset: 1 },
  ], { duration: 480, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'forwards' })
  setTimeout(finish, 480)
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') { if (full.value) full.value = false; else close() }
  else if (e.key === 'ArrowLeft') emit('prev')
  else if (e.key === 'ArrowRight') emit('next')
}
const overlayEl = ref<HTMLElement>()
function syncStageVars() {
  const preview = previewEl.value
  const el = overlayEl.value
  if (!preview || !el) return
  // 用布局偏移而非 getBoundingClientRect，避免 FLIP 动画中量到起始位置
  let x = 0, y = 0, node: HTMLElement | null = preview
  while (node && node !== el) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent as HTMLElement | null }
  el.style.setProperty('--stage-x', x + 'px')
  el.style.setProperty('--stage-y', y + 'px')
  el.style.setProperty('--stage-w', preview.offsetWidth + 'px')
  el.style.setProperty('--stage-h', preview.offsetHeight + 'px')
}
onMounted(() => {
  entering.value = !reduced()
  requestAnimationFrame(syncStageVars)
  setTimeout(syncStageVars, 500)
  setTimeout(syncStageVars, 1000)
  window.addEventListener('resize', syncStageVars)
  document.body.style.overflow = 'hidden'
  document.documentElement.style.overflow = 'hidden'
  window.addEventListener('keydown', onKey)
  void flipIn()
})
onBeforeUnmount(() => {
  document.body.style.overflow = ''
  document.documentElement.style.overflow = ''
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', syncStageVars)
})
defineExpose({ close, tab })
</script>

<template>
  <div ref="overlayEl" class="expand-overlay" :class="{ closing, entering, settled, full, 'frame-mose': frame === 'mose' }" role="dialog" aria-modal="true"
    :aria-label="title + (subtitle ? ' ' + subtitle : '')" @click.self="close">
    <div ref="backdropEl" class="expand-backdrop" aria-hidden="true"></div>
    <div class="expand-dual">
      <section ref="previewEl" class="expand-preview">
        <div class="expand-stage">
          <div class="expand-tools"><slot name="tools" /><button v-if="fullscreenable" :title="full ? '退出放大 (Esc)' : '放大预览'" :aria-label="full ? '退出放大' : '放大预览'" @click="full = !full"><Minimize v-if="full" :size="19" /><Maximize v-else :size="19" /></button></div>
          <div ref="hostEl" class="expand-host"><slot name="preview" /></div>
          <p v-if="hint" class="expand-hint"><MousePointer2 :size="14" />{{ hint }}</p>
        </div>
      </section>
      <aside ref="infoEl" class="expand-info">
        <div class="expand-top">
          <span class="expand-group">{{ group }}</span>
          <div class="expand-nav">
            <button title="上一个组件" aria-label="上一个组件" @click="emit('prev')"><ChevronLeft :size="18" /></button>
            <button title="下一个组件" aria-label="下一个组件" @click="emit('next')"><ChevronRight :size="18" /></button>
            <button title="关闭" aria-label="关闭" @click="close"><X :size="18" /></button>
          </div>
        </div>
        <h2>{{ title }}<small v-if="subtitle">{{ subtitle }}</small></h2>
        <div class="expand-tabs" role="tablist" aria-label="交付方式">
          <span class="expand-tab-indicator" aria-hidden="true"
            :style="{ transform: `translateX(calc(${tab} * (100% + 2px)))` }"></span>
          <button v-for="(label, i) in tabs" :key="label" role="tab" :aria-selected="tab === i"
            :class="{ on: tab === i }" @click="tab = i">{{ label }}</button>
        </div>
        <div class="expand-body" :key="title + tab"><slot name="body" :tab="tab" /></div>
        <div class="expand-foot">
          <button class="expand-cta" @click="emit('cta')"><slot name="cta">{{ ctaLabel }}</slot></button>
          <div class="expand-sub"><button @click="emit('detail')">{{ detailLabel }}</button></div>
        </div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.expand-overlay{position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:24px 32px;overflow:hidden}
.expand-backdrop{position:absolute;inset:0;background:rgb(110 111 115/.48);backdrop-filter:blur(20px) saturate(1.15);-webkit-backdrop-filter:blur(18px) saturate(1.15);pointer-events:none;will-change:opacity}
.expand-overlay.entering .expand-backdrop,.expand-overlay.entering .expand-preview,.expand-overlay.entering .expand-info{opacity:0}
.expand-overlay.closing{pointer-events:none}
.expand-overlay.settled .expand-backdrop,.expand-overlay.settled .expand-preview,.expand-overlay.settled .expand-host,.expand-overlay.settled .expand-info{will-change:auto}
.expand-dual{position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,1fr) 392px;gap:24px;align-items:center;width:min(1400px,100%);height:min(820px,calc(100svh - 48px))}
.expand-preview{min-width:0;height:calc(100% - 72px);min-height:0;border-radius:28px;overflow:hidden;background:#f3f5f8;box-shadow:0 24px 80px rgb(0 0 0/.16);will-change:transform,opacity}
:root.dark .expand-preview{background:#1e1f20}
.expand-stage{position:relative;transform:translateZ(0);height:100%;min-height:0;border-radius:28px;padding:64px 24px;background:#f3f5f8;display:grid;place-items:center;overflow:auto;scrollbar-width:none}
.expand-stage::-webkit-scrollbar{display:none}
:root.dark .expand-stage{background:#1e1f20;color:#f7f7fa}
.expand-tools{position:absolute;top:24px;right:24px;display:flex;padding:6px;gap:6px;background:#fff;border-radius:999px;box-shadow:0 2px 14px rgb(0 0 0/.06);z-index:3}
.expand-tools:empty{display:none}
:root.dark .expand-tools{background:#2a2b2e}
.expand-tools :deep(button){width:40px;height:40px;border:0;border-radius:50%;background:transparent;color:inherit;cursor:pointer;display:grid;place-items:center}
.expand-host:has(> .glass-expand-demo){width:min(640px,100%)}
.expand-host{max-width:100%;display:grid;place-items:center;transform-origin:50% 50%;will-change:transform}
.expand-hint{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 48px);margin:0;padding:6px 14px;border-radius:999px;background:rgb(255 255 255/.82);backdrop-filter:blur(10px);font-size:13px;color:#55565a;display:flex;align-items:center;gap:6px;z-index:3;text-align:center}
:root.dark .expand-hint{background:rgb(30 31 32/.88);color:#c9c9ce}
.expand-info{display:flex;flex-direction:column;height:100%;min-height:0;border-radius:28px;padding:26px 34px 24px;background:#fff;box-shadow:0 24px 80px rgb(0 0 0/.16);color:#17181a;will-change:transform,opacity}
:root.dark .expand-info{background:#1c1d1f;color:#f5f5f7}
.expand-top{display:flex;justify-content:space-between;align-items:center}
.expand-group{align-self:flex-start;font-size:13px;padding:7px 14px;border-radius:999px;background:#f0f0f1;color:#55565a}
:root.dark .expand-group{background:#2a2b2e;color:#c9c9ce}
.expand-nav{display:flex;align-items:center;gap:6px}
.expand-nav button{width:36px;height:36px;border:0;border-radius:50%;background:transparent;color:inherit;cursor:pointer;display:grid;place-items:center}
.expand-nav button:hover{background:#f0f0f1}
:root.dark .expand-nav button:hover{background:#2a2b2e}
.expand-info h2{margin:18px 0 0;font-size:28px;font-weight:650;line-height:1.2;letter-spacing:-.01em}
.expand-info h2 small{font-size:15px;font-weight:500;color:#9a9ba0;margin-left:8px}
.expand-tabs{position:relative;display:flex;gap:2px;height:40px;margin:24px 0 0;padding:3px;border-radius:999px;background:#f0f0f1}
:root.dark .expand-tabs{background:#2a2b2e}
.expand-tab-indicator{position:absolute;top:3px;left:3px;width:calc((100% - 10px)/3);height:34px;border-radius:999px;background:#fff;box-shadow:0 1px 6px rgb(0 0 0/.10);transition:transform .38s cubic-bezier(.32,.72,0,1);will-change:transform}
:root.dark .expand-tab-indicator{background:#3a3b3f}
.expand-tabs button{position:relative;z-index:1;flex:1;height:34px;border:0;border-radius:999px;background:transparent;color:#55565a;font-size:14px;font-weight:560;cursor:pointer;white-space:nowrap;transition:color .25s}
:root.dark .expand-tabs button{color:#c9c9ce}
.expand-tabs button.on{color:#17181a}
:root.dark .expand-tabs button.on{color:#fff}
.expand-body{flex:1;min-height:0;overflow:auto;padding:24px 0 20px;font-size:15px;line-height:1.78;color:#55565a;scrollbar-width:none;animation:expand-body-in .28s cubic-bezier(.32,.72,0,1)}
.expand-body::-webkit-scrollbar{display:none}
:root.dark .expand-body{color:#b9b9bf}
.expand-body :deep(p){margin:0 0 14px}
.expand-body :deep(h3){margin:26px 0 10px;font-size:16px;font-weight:650;color:#17181a;display:flex;align-items:baseline;gap:10px}
:root.dark .expand-body :deep(h3){color:#f5f5f7}
.expand-body :deep(h3:first-child){margin-top:0}
.expand-body :deep(h3 span){font-size:12.5px;font-weight:500;color:#a3a4a9;font-variant-numeric:tabular-nums}
.expand-body :deep(code){font:13px ui-monospace,Menlo,monospace;background:#f0f0f1;color:#333;border-radius:7px;padding:2px 7px}
:root.dark .expand-body :deep(code){background:#2a2b2e;color:#e8e8ea}
.expand-body :deep(pre){white-space:pre-wrap;word-break:break-word;font:13px/1.75 ui-monospace,Menlo,monospace;background:#f4f4f5;color:#3c3d41;border-radius:16px;padding:16px 18px;margin:0 0 14px}
:root.dark .expand-body :deep(pre){background:#26272a;color:#d8d8dc}
.expand-foot{display:grid;gap:8px;padding-top:14px}
.expand-cta{height:43px;border:0;border-radius:999px;background:#333;color:#fff;font-size:15px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px}
:root.dark .expand-cta{background:#f5f5f7;color:#17181a}
.expand-cta:active{scale:.985}
.expand-sub{display:flex;gap:8px}
.expand-sub button{flex:1;height:40px;border:1px solid rgb(0 0 0/.10);border-radius:999px;background:#f0f0f1;color:#17181a;font-size:14.5px;font-weight:560;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:0 14px;transition:background .2s,transform .2s}
.expand-sub button:hover{background:#e6e6e8;transform:translateY(-1px)}
.expand-sub button:active{scale:.985}
:root.dark .expand-sub button{border-color:rgb(255 255 255/.10);background:#2a2b2e;color:#f5f5f7}
@keyframes expand-body-in{from{opacity:0;transform:translateY(6px)}}
.expand-overlay.frame-mose{padding:clamp(20px,1.7vw,34px)}
.frame-mose .expand-dual{grid-template-columns:minmax(0,1040px) min(390px,23vw);grid-template-rows:minmax(0,1fr);gap:30px;justify-content:center;width:100%;height:100%;min-height:0}
.frame-mose .expand-preview{width:min(1040px,100%);height:min(960px,calc(100svh - 160px));margin:auto}
.frame-mose .expand-info{height:100%;min-height:0}
.expand-overlay.full{padding:0}
.expand-overlay.full .expand-info{display:none}
.expand-overlay.full .expand-dual{width:100%;height:100%}
.expand-overlay.full .expand-preview{position:fixed;inset:0;z-index:5}
.expand-overlay.full .expand-stage{border-radius:0}
@media(max-width:900px){
  .expand-overlay{padding:10px}
  .expand-dual{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(280px,40svh) minmax(0,1fr);gap:12px;height:calc(100svh - 20px);align-items:stretch}
  .expand-preview{height:auto;border-radius:22px}
  .frame-mose .expand-preview{width:auto;height:auto;margin:0}
  .frame-mose .expand-dual{grid-template-columns:minmax(0,1fr);gap:12px;height:calc(100svh - 20px)}
  .expand-stage{border-radius:22px;padding:56px 12px 20px}
  .expand-hint{bottom:8px;font-size:12px}
  .expand-host{transform:scale(.86)}
  .expand-tools{top:14px;right:14px}
  .expand-info{border-radius:22px;padding:14px 20px}
  .expand-info h2{margin-top:10px;font-size:23px}
  .expand-tabs{margin-top:12px}
  .expand-body{padding:12px 0 10px;font-size:14px}
  .expand-foot{gap:8px;padding-top:10px}
}
@media(prefers-reduced-motion:reduce){
  .expand-body{animation:none}
  .expand-tab-indicator{transition:none}
}
</style>
