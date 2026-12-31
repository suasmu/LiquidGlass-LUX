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

// 上限按屏宽：桌面三列同屏约 7 张给 9，手机单列同屏约 3 张给 4，
// 多挂的都是屏外组件，白白解析脚本/跑动画拖滚动
const liveCap = () => innerWidth < 700 ? 4 : 9
const slots = new Set<LiveSlot>()

function distToCenter(el?: HTMLElement) {
  if (!el) return Infinity
  const r = el.getBoundingClientRect()
  return Math.abs(r.top + r.height / 2 - innerHeight / 2)
}
// 淘汰迟滞：视口外 800px 内的活卡不淘汰。旧写法只要出视口就能被更近的
// 等待者顶掉，上下滑动时边缘卡反复淘汰/重挂（实测单张一轮滑 8 次切换），
// 每次切换海报↔活演示交叉淡化就是一闪。现在近处卡保住名额，没名额的
// 等待者排队，等持有者真滚远（>800px 可淘汰、>1500px 强制释放）再补位；
// 上限不顶爆，远处卡也占不久——滚远立刻释放给队列最前面的近处卡。
function evictableGap(el?: HTMLElement) {
  if (!el) return true
  const r = el.getBoundingClientRect()
  return r.bottom < -800 || r.top > innerHeight + 800
}
// pieceScale 缓存（按 slug）：重挂复用同一缩放值，不再每次重新量、重新缩，
// 消掉海报与活演示大小不一致造成的来回缩放感。
export const pieceScaleCache = new Map<string, number>()
// 挂载错峰：一次只挂一张，等浏览器空闲再挂下一张，避免滚动时 9 张扎堆
// 解析脚本/建 Shadow DOM 造成长任务卡顿（海报打底，晚几帧活过来无感）
const mountQueue: LiveSlot[] = []
let mountRunning = false
function queueMount(slot: LiveSlot) {
  if (!mountQueue.includes(slot)) mountQueue.push(slot)
  if (mountRunning) return
  mountRunning = true
  const step = () => {
    // 过期任务（已滚远/被淘汰）直接跳过不等待：快速上下滑后队列能积压
    // 上百个，逐个等间隔会让真正要挂的卡迟迟活不过来
    let next = mountQueue.shift()
    while (next && !(next.live && next.want)) next = mountQueue.shift()
    if (!next) { mountRunning = false; pump(); return }
    next.mount()
    // 每张间隔约两帧再挂下一张：9 张约 0.3 秒活完（间隔太宽海报换活演示
    // 拖到滑动中途才发生，反而像缩放跳动），又不扎堆成一个长任务
    setTimeout(step, 32)
  }
  step()
}
function pump() {
  // 每张卡只量一次位置：旧写法在 sort 比较函数里反复 getBoundingClientRect，
  // 137 张卡滚动时每进一张就触发一轮 O(n log n) 次强制布局，是卡顿主因之一
  const dist = new Map<LiveSlot, number>()
  const distOf = (s: LiveSlot) => {
    let d = dist.get(s)
    if (d === undefined) { d = distToCenter(s.el()); dist.set(s, d) }
    return d
  }
  const liveSlots = [...slots].filter(s => s.live)
  const waiting = [...slots].filter(s => s.want && !s.live)
    .sort((a, b) => distOf(a) - distOf(b))
  for (const w of waiting) {
    if (liveSlots.length < liveCap()) { w.live = true; liveSlots.push(w); queueMount(w); continue }
    const evictable = liveSlots.filter(s => evictableGap(s.el()))
      .sort((a, b) => distOf(b) - distOf(a))[0]
    if (!evictable || distOf(evictable) <= distOf(w)) break
    evictable.live = false; evictable.unmount()
    liveSlots.splice(liveSlots.indexOf(evictable), 1)
    w.live = true; liveSlots.push(w); queueMount(w)
  }
}

// 窗口缩放后卡片进出视口、离中心距离全变：rAF 合并一次重排调度，
// 否则放大/缩小窗口后活演示名额还留在旧位置的卡片上（新进视口的不活、
// 已出视口的占着名额）。模块级只挂一个监听。
let resizeQueued = false
if (typeof window !== 'undefined') window.addEventListener('resize', () => {
  if (resizeQueued) return
  resizeQueued = true
  requestAnimationFrame(() => { resizeQueued = false; pump() })
}, { passive: true })
// 滚动中持有者跨过 800px 淘汰线时没人触发 pump，等待者会一直排队到
// 持有者滚出 1500px 才补位。滚动时若有等待者，rAF 合并重排一次；
// 无等待者直接跳过，正常滚动零开销。
let scrollQueued = false
if (typeof window !== 'undefined') window.addEventListener('scroll', () => {
  if (scrollQueued) return
  let hasWaiting = false
  for (const s of slots) if (s.want && !s.live) { hasWaiting = true; break }
  if (!hasWaiting) return
  scrollQueued = true
  requestAnimationFrame(() => { scrollQueued = false; pump() })
}, { passive: true })

export function registerLiveSlot(slot: LiveSlot) { slots.add(slot) }
export function unregisterLiveSlot(slot: LiveSlot) {
  slots.delete(slot)
  slot.want = false
  if (slot.live) { slot.live = false; pump() }
}
export function wantLive(slot: LiveSlot) { if (slot.want && slot.live) return; slot.want = true; pump() }
export function releaseLive(slot: LiveSlot) {
  if (!slot.want && !slot.live) return
  slot.want = false
  if (slot.live) { slot.live = false; slot.unmount(); pump() }
}

// 组件 JS 全局唯一入口：列表活演示、展开弹窗、详情、首页展开共用同一份
// 注册与同一条带版本 URL。旧代码各处自建 loaded Map 并发时重复插 script，
// 源码/色值/下载又 fetch 无版本 URL，同一组件被请求两次（无版本 + ?v=）。
export const MOSE_VERSION = '20261229a'
export const moseComponentUrl = (slug: string) => `/mose/components/${slug}.js?v=${MOSE_VERSION}`
const scriptCache = new Map<string, Promise<void>>()
export function loadMoseComponent(slug: string) {
  if (customElements.get('motion-' + slug)) return Promise.resolve()
  if (!scriptCache.has(slug)) scriptCache.set(slug, new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = moseComponentUrl(slug)
    s.onload = () => resolve()
    s.onerror = () => { scriptCache.delete(slug); reject(new Error(slug)) }
    document.head.append(s)
  }))
  return scriptCache.get(slug)!
}
// 源码文本与 script 同 URL + force-cache（命中 script 的 HTTP 缓存，不再发
// 第二次网络请求），且 Promise 级去重：源码页、色值提取、下载包共用一份。
const sourceCache = new Map<string, Promise<string>>()
export function fetchMoseComponentSource(slug: string) {
  if (!sourceCache.has(slug)) sourceCache.set(slug, (async () => {
    const res = await fetch(moseComponentUrl(slug), { cache: 'force-cache' })
    if (!res.ok) throw new Error(slug + ' ' + res.status)
    return res.text()
  })().catch(err => { sourceCache.delete(slug); throw err }))
  return sourceCache.get(slug)!
}
