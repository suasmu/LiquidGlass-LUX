// 展开舞台缩放：对齐 mose 的自然尺寸 scale 逻辑（audit85 实测）。
// mose 左舞台 1235×840；本站舞台 1040 宽为用户定版（窄 195px），不改舞台，
// 只对齐组件 scale：自然尺寸 scale=1 呈现，小控件（自然高 ≤96，
// ai-button/like-counter/neon-launch 等实测）放大 1.36 封顶，font-lab 同为实测 1.36；
// 超出舞台才等比缩小适配。
// 旧逻辑统一 zoom 至 1.5，且用 getBoundingClientRect 测宽：FLIP 反向缩放
// transform 未结束时测宽被放大，zoom 算小，重复打开尺寸漂移（batch3/4）。
// 这里改用 offsetWidth/offsetHeight（布局尺寸，不受 transform 影响）测自然尺寸，
// 并按 slug+example 缓存，重复打开、上下切换回来都是同一个 zoom。
const naturalCache = new Map<string, [number, number]>()
const SCALE_136 = new Set(['font-lab'])

export function fitStageZoom(host: HTMLElement | null | undefined, stage: HTMLElement | null | undefined, slug = '', example = '') {
  const el = host?.firstElementChild as HTMLElement | null
  if (!host || !stage || !el) return
  const key = slug + '\n' + example
  let natural = slug ? naturalCache.get(key) : undefined
  if (!natural) {
    host.style.zoom = '1'
    host.style.width = ''
    // 强制布局后读 offset 尺寸：transform（FLIP 反向缩放）不影响布局尺寸，测宽稳定
    const w = el.offsetWidth || el.scrollWidth
    const h = el.offsetHeight || el.scrollHeight
    if (!w || !h) return
    natural = [w, h]
    if (slug) naturalCache.set(key, natural)
  }
  const [w, h] = natural
  const availW = Math.max(200, stage.clientWidth - 48)
  const availH = Math.max(160, stage.clientHeight - 128)
  const base = h <= 96 || SCALE_136.has(slug) ? 1.36 : 1
  const z = Math.max(.2, Math.min(base, availW / w, availH / h))
  host.style.width = Math.ceil(w) + 'px'
  host.style.zoom = String(+z.toFixed(3))
}
