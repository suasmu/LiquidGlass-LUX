// 展开舞台缩放：对齐 mose 的 scalable 规则（audit85 五批实测，2026-12-27）。
// mose 在视口 ≥1180×810 时给 scalable 组件 zoom:1.36，其余自然尺寸；
// 本站舞台 1040 宽为用户定版（窄于 mose 1235），不改舞台，只对齐组件 zoom，
// 超出舞台才等比缩小适配。scene-lens 按 mose 原件 1020×638（8:5）居中，不满幅。
// 旧逻辑只按自然高 ≤96 放大，漏了 status-badges/page-rail/V2 组等一大批
// scalable 组件（展开小 26–43%），又误放大 time-roller（mose 自然尺寸）。
// 用 offsetWidth/offsetHeight（布局尺寸，不受 FLIP transform 影响）测自然尺寸。
//
// 缓存只存「未被舞台宽度约束」的自然尺寸：窄屏先打开时 width:min(X,100%)
// 组件量到的是被压窄的宽（如 pattern-press-v2 设计 480 量成 302），旧逻辑
// 把它缓存后放大预览/拉宽窗口仍按 302×1.36 显示，组件放大不起来；反过来
// 宽屏量到的自然尺寸在窄屏直接 zoom 缩小，标签不重排、字小一截。现规则：
// - 舞台够宽（availW ≥ 缓存自然宽）：用缓存，zoom 按 1.36/1 对齐 mose；
// - 舞台变窄（availW < 自然宽）：按当前 availW 重新量测让组件内部重排
//   （min(X,100%) 组件回流到舞台宽、zoom 回到 ≤1），固定宽组件量测仍是
//   固定宽，zoom=availW/w 等比缩小不裁切；窄屏量测不覆盖自然尺寸缓存，
//   拉宽/放大预览后立刻恢复 1.36。
const naturalCache = new Map<string, [number, number]>()

// mose scalable 且实测 zoom 1.36 的组件（含 V2 组 77–85 除 ink-register-v2，
// 其 mose 原件 zoom=1；track-lab-v2 原件宽高比不同，按 1.36 规则对齐）
const SCALE_136 = new Set([
  'page-rail', 'search-field', 'issue-reader', 'code-boxes',
  'color-pour', 'comet-rating', 'iris-lock', 'font-lab', 'gel-switch',
  'pattern-press-v2', 'print-raster-v2', 'vapor-bloom-v2', 'aureole-v2',
  'flare-mesh-v2', 'track-lab-v2', 'iris-lock-v2',
])
// 自然高 ≤96 的小控件 mose 同样 1.36，但 time-roller 实测自然尺寸，排除
const SCALE_1 = new Set(['time-roller'])
// scene-lens 原件尺寸：mose 实测 1020×638，舞台内居中留边，不拉满高
// 实测展开宽与本站当前宽的比值修正（响应式组件，zoom 按倍率叠加）
const SCALE_RATIO: Record<string, number> = {
  'arc-letter': 666 / 620, // mose 666×460 vs 本站 620×428
  'ink-register': 517 / 620, // mose 517×475 vs 本站 620×668（更宽更扁，收回）
}

export function fitStageZoom(host: HTMLElement | null | undefined, stage: HTMLElement | null | undefined, slug = '', example = '') {
  const el = host?.firstElementChild as HTMLElement | null
  if (!host || !stage || !el) return
  // 网格列撑满宿主：否则 width:min(X,100%) 组件的百分比对着 shrink-to-fit
  // 的 auto 列解析，量成 min-content（gel-switch 180 而非设计宽 345）
  host.style.gridTemplateColumns = 'minmax(0,1fr)'
  host.style.maxWidth = 'none'
  // 可用区按舞台真实 padding 算（双栏 64/24、详情 64/16/58、窄屏 56/12/20、
  // 满幅 0），旧逻辑写死 -48/-128，窄屏白白少算一截、详情又多算；
  // 底部 hint 悬浮占位至少留 44，避免组件压到提示文字上
  const cs = getComputedStyle(stage)
  const padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight)
  const padTop = parseFloat(cs.paddingTop)
  const padBottom = parseFloat(cs.paddingBottom)
  const availW = Math.max(200, stage.clientWidth - padX)
  const availH = Math.max(160, stage.clientHeight - padTop - Math.max(padBottom, 44))
  if (slug === 'scene-lens') { const w = Math.min(1020, availW, availH * 1.6); host.style.width = Math.floor(w) + 'px'; host.style.height = Math.floor(w / 1.6) + 'px'; host.style.zoom = '1'; return }
  // 三个整站组件展开不拉满 1040 舞台：按 680×425 显示（用户反馈 800 展开太大了），
  // 圆角与留白都更像一张站点卡片；点放大预览时才放宽到 1040。
  if (['atelier-site', 'vektor-site', 'aether-site'].includes(slug)) {
    const full = stage.classList.contains('full') || !!stage.closest('.full')
    const w = Math.min(full ? 880 : 680, availW, availH * 1.6)
    host.style.width = Math.floor(w) + 'px'; host.style.height = Math.floor(w / 1.6) + 'px'; host.style.zoom = '1'; host.style.borderRadius = Math.round(w * 24 / 680) + 'px'; host.style.overflow = 'hidden'; return
  }
  host.style.borderRadius = ''; host.style.overflow = ''
  host.style.height = ''
  const key = slug + '\n' + example
  const cached = slug ? naturalCache.get(key) : undefined
  let natural: [number, number] | undefined
  if (cached && availW >= cached[0]) {
    natural = cached
  } else {
    host.style.zoom = '1'
    // 先给宿主舞台可用宽再测：width:min(X,100%) 的响应式组件在 shrink-to-fit
    // 宿主里会量成 min-content（如 gel-switch 180 而非设计宽 345），zoom 随之偏小；
    // 窄屏则正好让它按舞台宽回流重排，标签不溢出
    host.style.width = availW + 'px'
    // 强制布局后读 offset 尺寸：transform（FLIP 反向缩放）不影响布局尺寸，测宽稳定
    const w = el.offsetWidth || el.scrollWidth
    const h = el.offsetHeight || el.scrollHeight
    if (!w || !h) return
    natural = [w, h]
    // 只有量测宽没顶到舞台可用宽（未被约束）才缓存为自然尺寸；
    // 顶格说明可能被 min(X,100%) 压窄，缓存了会毒化之后的放大预览
    if (slug && w < availW - 1) naturalCache.set(key, natural)
  }
  const [w, h] = natural
  const base = SCALE_RATIO[slug] ?? (SCALE_136.has(slug) || (h <= 96 && !SCALE_1.has(slug)) ? 1.36 : 1)
  const z = Math.max(.2, Math.min(base, availW / w, availH / h))
  host.style.width = Math.ceil(w) + 'px'
  host.style.zoom = String(+z.toFixed(3))
}
