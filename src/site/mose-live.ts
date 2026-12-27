// 列表活演示全局调度：同一时刻最多活 9 张。卡片接近视口时登记 want，
// 按离视口中心距离排队拿名额；满额时淘汰视口外最远的一张给更近的等待者，
// 视口内的不淘汰。滚远（1500px 外）或卸载时释放名额并立刻补位。
// 必须放模块级共享：写在 SFC <script setup> 里是每实例一份，上限会失效。
export interface LiveSlot {
  el: () => HTMLElement | undefined
  mount: () => void
  unmount: () => void
  live: boolean
  want: boolean
}

const LIVE_CAP = 9
const slots = new Set<LiveSlot>()

function distToCenter(el?: HTMLElement) {
  if (!el) return Infinity
  const r = el.getBoundingClientRect()
  return Math.abs(r.top + r.height / 2 - innerHeight / 2)
}
function inViewport(el?: HTMLElement) {
  if (!el) return false
  const r = el.getBoundingClientRect()
  return r.bottom > 0 && r.top < innerHeight
}
// 挂载错峰：一次只挂一张，等浏览器空闲再挂下一张，避免滚动时 9 张扎堆
// 解析脚本/建 Shadow DOM 造成长任务卡顿（海报打底，晚几帧活过来无感）
const mountQueue: LiveSlot[] = []
let mountRunning = false
function queueMount(slot: LiveSlot) {
  if (!mountQueue.includes(slot)) mountQueue.push(slot)
  if (mountRunning) return
  mountRunning = true
  const step = () => {
    const next = mountQueue.shift()
    if (!next) { mountRunning = false; pump(); return }
    if (next.live && next.want) next.mount()
    if ('requestIdleCallback' in window) requestIdleCallback(step, { timeout: 150 })
    else setTimeout(step, 50)
  }
  step()
}
function pump() {
  const liveSlots = [...slots].filter(s => s.live)
  const waiting = [...slots].filter(s => s.want && !s.live)
    .sort((a, b) => distToCenter(a.el()) - distToCenter(b.el()))
  for (const w of waiting) {
    if (liveSlots.length < LIVE_CAP) { w.live = true; liveSlots.push(w); queueMount(w); continue }
    const evictable = liveSlots.filter(s => !inViewport(s.el()))
      .sort((a, b) => distToCenter(b.el()) - distToCenter(a.el()))[0]
    if (!evictable || distToCenter(evictable.el()) <= distToCenter(w.el())) break
    evictable.live = false; evictable.unmount()
    liveSlots.splice(liveSlots.indexOf(evictable), 1)
    w.live = true; liveSlots.push(w); queueMount(w)
  }
}

export function registerLiveSlot(slot: LiveSlot) { slots.add(slot) }
export function unregisterLiveSlot(slot: LiveSlot) {
  slots.delete(slot)
  slot.want = false
  if (slot.live) { slot.live = false; pump() }
}
export function wantLive(slot: LiveSlot) { slot.want = true; pump() }
export function releaseLive(slot: LiveSlot) {
  slot.want = false
  if (slot.live) { slot.live = false; slot.unmount(); pump() }
}

// 组件脚本全局只加载一次（列表活演示与展开共用同一份注册）
const scriptCache = new Map<string, Promise<void>>()
export function loadMoseComponent(slug: string) {
  if (customElements.get('motion-' + slug)) return Promise.resolve()
  if (!scriptCache.has(slug)) scriptCache.set(slug, new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = `/mose/components/${slug}.js?v=20261227f`
    s.onload = () => resolve()
    s.onerror = () => { scriptCache.delete(slug); reject(new Error(slug)) }
    document.head.append(s)
  }))
  return scriptCache.get(slug)!
}
