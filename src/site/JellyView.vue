<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Check, CodeXml, Download, Link2, Paintbrush, Pause, Play, RotateCcw, Settings, X } from 'lucide-vue-next'
import ReactHost from './ReactHost.vue'
import { jellyIconNames, jellySounds, jellyUiNames } from './jelly-catalog'
import { fetchJellySource, jellySlugOf } from './jelly-react'

// Jelly 切面（与组件/交互并排页签）：按 madeofjelly 原站三页签
// Icons / Components / Sounds，分类 All/AI/Controls/Workspace/Everyday，
// 三列大灰卡、卡内左下名称、右下浮动圆按钮（</> 源码、小果冻复制引入）。
// 图标 293（Vue 版原样）、组件 102（React 原件挂载）、声音 24，MIT 署名保留。
type Tab = 'icons' | 'components' | 'sounds'
const tab = ref<Tab>('icons')
const catsByTab: Record<Tab, string[]> = {
  icons: ['All', 'AI', 'Controls', 'Workspace', 'Everyday'],
  components: ['All', 'AI', 'Controls', 'Workspace'],
  sounds: ['All', 'Tap', 'Jelly', 'Toggle', 'Feedback', 'Motion', 'AI'],
}
const cats = computed(() => catsByTab[tab.value])
const cat = ref('All')
watch(tab, () => { if (!catsByTab[tab.value].includes(cat.value)) cat.value = 'All' })
const query = ref('')

const AI = new Set('Agent Sparkles Model Sources Context Connect Workflow Approval Knowledge Memory Reasoning Plan Queue RunLog Checkpoint Restore Diff Prompt Voice ThumbsUp ThumbsDown NewChat Thread Typing Summarize Rewrite ReadAloud DeepResearch Quote Handoff Guardrails TokenUsage TemporaryChat PromptLibrary Brain BotTeam CodeReview Sandbox ToolCall StructuredOutput Variable Trigger Parallel Evaluation Trace Temperature Vector Stream Citation Incognito ImageGenerate Canvas Transcribe ScanText Translate Wand AIRewriteToolbar AgentActivity AgentCanvas AgentHandoff AgentQueue ContextAttachment ContextMeter GenerationHistory InlineCitation LiveCollaboration MemorySaved MessageBranch ModelComparison ModelSelector PromptInput PromptVariables ReasoningTree SpeechInput StreamingResponse Suggestion ThinkingIndicator ToolApproval ToolCall Transcription UsageCredits VoiceOrb Artifact WebPreview Question'.split(' '))
const CONTROLS = new Set('Reply Repost Like Views Bookmark Share Bell Lock Timer Download Trash Star Play Volume Mic Attach Send Stop Retry Copy Edit Check Undo Plus More Filter Sort Pin Close Chevron ExternalLink Upload Export Warning Key Eye Expand ArrowRight Pause Enter Cursor Sliders List Grid Checklist Menu Minus Redo Command DragHandle Help Info MarkRead Toggle Radio Crop Rotate Flip Bold Italic Underline Strikethrough Heading AlignCenter Indent Scissors Pipette Frame PenTool Ruler Mute NextTrack Shuffle Playlist Captions PictureInPicture Record Timeline ChevronsUpDown Clock CircleX CircleAlert Hash Type Keyboard FolderOpen Swap CalendarClock FolderPlus Verified Loader ZoomIn ZoomOut Minimize AnimatedCounter ColorPicker CommandMenu CommandSearch ConfirmDelete CopyButton DownloadButton ElasticPopover FileDropzone FileUpload FilterChips FloatingToolbar HoldToConfirm JellySlider LiquidTabs MagneticDock NotificationToggle OtpInput Pagination PasswordInput PricingToggle ProgressRing PullToRefresh ReactionBar Resizable SeatStepper SegmentedControl SortSelect StackedNotifications StatusPicker SwipeToDelete TagInput TimePicker Toast UndoToast ViewSwitcher Breadcrumb MultiSelect'.split(' '))
const WORK = new Set('Camera Mail Folder Calendar Location Cart Wallet Gift File Image Globe Code Terminal Tools Branch User Inbox Users History Table Board Columns Group Tag Priority Status Assign Invite Mention Archive Link Database Sidebar Activity Billing Workspace Monitor Smartphone Emoji Subtask Briefcase Contact Ticket Form Report Calculator CreditCard Bank Coupon Import Zip Spreadsheet Presentation HardDrive Commit Repository Bug Server Network Puzzle Fingerprint Password RemoveUser SwitchAccount ShieldAlert Phone Bluetooth Battery Watch Laptop Compass Navigation Barcode Alarm Headphones Gallery SwitchCamera Devices Forward Snooze Sticker ScheduleSend Map Train Coffee Cookie Accessibility HeartPulse AssigneePicker Attachments AvatarStack BulkActions CommitCard ContextAttachment DataTable DateRange ExpandableSidebar FileTree GitHubStar HoverCard InlineEdit IntegrationCard InviteMember KanbanCard MentionInput NotificationInbox OnboardingChecklist Plan ReorderList ShareAccess SourceStack Subscribe TeamSwitcher TestResults ApiKeyReveal Checkpoint2 DailyGoal DailyStreak DeployStatus FollowUpComposer'.split(' '))
const catOf = (name: string) => AI.has(name) ? 'AI' : CONTROLS.has(name) ? 'Controls' : WORK.has(name) ? 'Workspace' : 'Everyday'
const spaced = (n: string) => n.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/\bAI\b/g, 'AI').replace('Otp', 'OTP')

interface Card { key: string; name: string; label: string; cat: string; importCode: string; sourcePath?: string; sourceName?: string }
const iconOrder = ['Home', 'Search', 'Settings', 'Folder', 'Download', 'Trash', 'Calendar', 'Location', 'Star', 'Cart', 'Wallet', 'Gift', 'Play', 'Volume', 'Mic']
const orderedIconNames = [...iconOrder.filter(n => (jellyIconNames as readonly string[]).includes(n)), ...jellyIconNames.filter(n => !iconOrder.includes(n))]
const iconCards = computed<Card[]>(() => orderedIconNames.map(name => ({
  key: 'icon-' + name, name, label: spaced(name), cat: catOf(name),
  importCode: `import { Jelly${name} } from 'madeofjelly/vue'`,
  sourcePath: `/jelly-src/icons/Jelly${name}.jsx`, sourceName: `Jelly${name}.jsx`,
})))
const uiCards = computed<Card[]>(() => jellyUiNames.map(name => ({
  key: 'ui-' + name, name, label: spaced(name), cat: catOf(name) === 'Everyday' ? 'Controls' : catOf(name),
  importCode: `import { ${name} } from 'madeofjelly/ui/${name}'`,
  sourcePath: `/jelly-src/ui/${name}.tsx`, sourceName: `${name}.tsx`,
})))
const soundCat = (path: string) =>
  ['soft-tap', 'press', 'release', 'tick'].includes(path) ? 'Tap'
  : ['pop', 'squish', 'bounce', 'plop'].includes(path) ? 'Jelly'
  : ['on', 'off', 'snap', 'switch'].includes(path) ? 'Toggle'
  : ['success', 'error', 'warning', 'complete'].includes(path) ? 'Feedback'
  : ['swipe', 'slide', 'expand', 'collapse'].includes(path) ? 'Motion' : 'AI'
const soundCards = computed<Card[]>(() => jellySounds.map(s => ({
  key: 'sound-' + s.path, name: s.fn, label: s.label, cat: soundCat(s.path),
  importCode: `import { ${s.fn} } from 'madeofjelly/sounds/${s.path}'`,
})))
const allCards = computed(() => tab.value === 'icons' ? iconCards.value : tab.value === 'components' ? uiCards.value : soundCards.value)
const filtered = computed(() => allCards.value.filter(c =>
  (cat.value === 'All' || c.cat === cat.value) &&
  (c.name + ' ' + c.label).toLowerCase().includes(query.value.trim().toLowerCase())))

const managers = [
  { id: 'npm', cmd: 'npm install madeofjelly' }, { id: 'pnpm', cmd: 'pnpm add madeofjelly' },
  { id: 'Yarn', cmd: 'yarn add madeofjelly' }, { id: 'Bun', cmd: 'bun add madeofjelly' },
  { id: 'Deno', cmd: 'deno add npm:madeofjelly' },
]
const manager = ref(managers[0])
const copied = ref('')
async function copy(text: string, key: string) {
  try { await navigator.clipboard.writeText(text); copied.value = key; setTimeout(() => copied.value = '', 1600) } catch { copied.value = '' }
}
// 图标/声音按需分包加载，避免 Jelly 切面一次背 293 图标 + 全部声音数据
const iconLoaders = import.meta.glob('../../node_modules/madeofjelly/vue/Jelly*.js') as Record<string, () => Promise<Record<string, unknown>>>
const iconCache = new Map<string, unknown>()
const iconComp = (name: string) => {
  if (!iconCache.has(name)) {
    const load = iconLoaders[`../../node_modules/madeofjelly/vue/Jelly${name}.js`]
    iconCache.set(name, defineAsyncComponent(async () => (await load())['Jelly' + name] as never))
  }
  return iconCache.get(name)
}
const soundLoaders = import.meta.glob('../../node_modules/madeofjelly/sounds/*.js') as Record<string, () => Promise<Record<string, unknown>>>
async function playSound(card: Card) {
  const path = jellySounds.find(s => s.fn === card.name)?.path
  if (!path) return
  try {
    const mod = await soundLoaders[`../../node_modules/madeofjelly/sounds/${path}.js`]()
    ;(mod[card.name] as (o?: object) => void)?.({ volume: 0.7 })
  } catch { /* 音频需用户手势 */ }
}

// 卡片接近视口才挂载（图标 293 / React 组件 102 分批）
const shown = ref<Set<string>>(new Set())
let observer: IntersectionObserver | undefined
function observeCards() {
  observer?.disconnect()
  observer = new IntersectionObserver(entries => {
    let changed = false
    const next = new Set(shown.value)
    for (const e of entries) if (e.isIntersecting) { next.add((e.target as HTMLElement).dataset.key!); observer?.unobserve(e.target); changed = true }
    if (changed) shown.value = next
  }, { rootMargin: '700px' })
  document.querySelectorAll<HTMLElement>('.jelly-card').forEach(el => { if (!shown.value.has(el.dataset.key!)) observer?.observe(el) })
}
watch([tab, cat, query], () => { shown.value = new Set(); void nextTick(observeCards) })
onMounted(observeCards)
onBeforeUnmount(() => observer?.disconnect())

// 详情弹窗：开源仓库只有图标/组件源码，没有官网弹窗代码，按原站截图实现同款。
// 图标：涂色 Paint parts/Whole icon、播放进度、React/HTML/SVG/Lottie 切换、Copy for AI。
// 组件：左演示右安装+源码、Copy for AI / Copy code、Hide code、npm/npx、下载 TSX。
const detail = ref<Card>()
const closing = ref(false)
const detailKind = ref<Tab>('icons')
const sourceText = ref('')
const showCode = ref(true)
const installMode = ref<'npm' | 'npx'>('npm')
const showSettings = ref(false)
const paintMode = ref<'parts' | 'whole'>('parts')
const palette = ['#141419', '#6b7280', '#c3c8d2', '#ffffff', '#f2496b', '#ff5a2e', '#ff8a2e', '#ffb02e', '#20c47c', '#0fb5ae', '#38b6ff', '#2e7bff', '#5a4bff', '#9b6bff', '#ff3d8a']
const brush = ref('#f2496b')
const wholeColor = ref<string>()
const partColors = ref<Record<string, string>>({})
const iconSize = ref(190)
const iconSpeed = ref(1)
const playing = ref(true)
const progress = ref(100)
const format = ref<'React' | 'HTML' | 'SVG' | 'Lottie'>('React')
const detailIcon = ref<{ play?: () => void; reset?: () => void }>()
const detailStage = ref<HTMLElement>()
let progressTimer: ReturnType<typeof setInterval> | undefined
function startProgress() {
  stopProgress()
  progressTimer = setInterval(() => {
    if (!playing.value) return
    progress.value += 2.2 * iconSpeed.value
    if (progress.value >= 100) { progress.value = 0; detailIcon.value?.reset?.(); detailIcon.value?.play?.() }
  }, 30)
}
function stopProgress() { if (progressTimer) clearInterval(progressTimer); progressTimer = undefined }
async function openDetail(card: Card, kind: Tab = tab.value) {
  detail.value = card; detailKind.value = kind
  showCode.value = true; showSettings.value = false; installMode.value = 'npm'; format.value = 'React'
  paintMode.value = 'parts'; brush.value = '#f2496b'; wholeColor.value = undefined; partColors.value = {}
  iconSize.value = 190; iconSpeed.value = 1; playing.value = true; progress.value = 100
  document.body.style.overflow = 'hidden'
  history.replaceState(null, '', `?jelly=${encodeURIComponent(card.name)}&kind=${kind}`)
  if (kind === 'sounds') void playSound(card)
  if (kind === 'icons') startProgress()
  if (!card.sourcePath) {
    sourceText.value = card.importCode + `\n\n// 在用户手势里调用：\n${card.name}({ volume: 0.5 })\n\n// Jelly sounds © 2026 Minwook Shin，MIT 许可证`
    return
  }
  sourceText.value = '源码加载中…'
  try { sourceText.value = await fetchJellySource(card.sourcePath) } catch { sourceText.value = '源码加载失败，请刷新重试。' }
}
function closeDetail() {
  if (!detail.value || closing.value) return
  closing.value = true
  setTimeout(() => {
    detail.value = undefined; closing.value = false; document.body.style.overflow = ''; stopProgress()
    history.replaceState(null, '', location.pathname)
  }, 190)
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') closeDetail()
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); searchInput.value?.focus(); searchInput.value?.select() }
}
onMounted(() => {
  window.addEventListener('keydown', onKey)
  const q = new URLSearchParams(location.search)
  const name = q.get('jelly'); const kind = q.get('kind') as Tab | null
  if (name && kind && ['icons', 'components', 'sounds'].includes(kind)) {
    tab.value = kind
    const card = (kind === 'icons' ? iconCards.value : kind === 'components' ? uiCards.value : soundCards.value).find(c => c.name === name)
    if (card) void openDetail(card, kind)
  }
})
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; stopProgress() })

function pickColor(c: string) {
  brush.value = c
  if (paintMode.value === 'whole') { wholeColor.value = c; partColors.value = {} }
}
function paintPart(e: MouseEvent) {
  if (detailKind.value !== 'icons') return
  if (paintMode.value === 'whole') { wholeColor.value = brush.value; partColors.value = {}; return }
  const svg = detailStage.value?.querySelector('svg[data-color]')
  const root = svg?.firstElementChild
  if (!svg || !root) return
  // 与 madeofjelly partColors 编号一致：[根, ...带 fill/stroke 的元素] 逐属性 p0,p1…
  const els = [root, ...root.querySelectorAll('[fill],[stroke]')]
  let idx = 0; const map = new Map<Element, string>()
  for (const el of els) for (const attr of ['fill', 'stroke']) if (el.hasAttribute(attr)) { if (!map.has(el)) map.set(el, 'p' + idx); idx++ }
  let key: string | undefined
  for (const hit of document.elementsFromPoint(e.clientX, e.clientY)) {
    let t: Element | null = hit
    while (t && t !== svg && !map.has(t)) t = t.parentElement
    if (t && map.has(t)) { key = map.get(t); break }
    if (hit === detailStage.value) break
  }
  if (key) partColors.value = { ...partColors.value, [key]: brush.value }
}
function resetPaint() { wholeColor.value = undefined; partColors.value = {} }
function togglePlay() {
  playing.value = !playing.value
  if (playing.value) { progress.value = 0; detailIcon.value?.reset?.(); detailIcon.value?.play?.() }
}
function scrub(e: Event) {
  progress.value = Number((e.target as HTMLInputElement).value)
  detailIcon.value?.reset?.(); detailIcon.value?.play?.()
}
const iconPropsCode = computed(() => {
  const bits: string[] = [`size={64}`]
  if (wholeColor.value) bits.push(`color="${wholeColor.value}"`)
  if (Object.keys(partColors.value).length) bits.push(`partColors={${JSON.stringify(partColors.value)}}`)
  if (iconSpeed.value !== 1) bits.push(`speed={${iconSpeed.value}}`)
  return bits.join(' ')
})
function currentSvg(): string {
  const svg = detailStage.value?.querySelector('svg[data-color]')
  if (!svg) return ''
  const clone = svg.cloneNode(true) as SVGSVGElement
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); clone.setAttribute('width', '64'); clone.setAttribute('height', '64')
  return new XMLSerializer().serializeToString(clone)
}
async function lottieJson(): Promise<string> {
  const svgText = currentSvg()
  const url = URL.createObjectURL(new Blob([svgText], { type: 'image/svg+xml' }))
  try {
    const img = new Image(); await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url })
    const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 256
    canvas.getContext('2d')?.drawImage(img, 0, 0, 256, 256)
    const data = canvas.toDataURL('image/png')
    return JSON.stringify({ v: '5.7.4', fr: 60, ip: 0, op: 60, w: 256, h: 256, nm: detail.value?.label ?? 'Jelly', ddd: 0,
      assets: [{ id: 'icon', w: 256, h: 256, u: '', p: data, e: 1 }],
      layers: [{ ddd: 0, ind: 1, ty: 2, nm: detail.value?.label ?? 'Jelly', refId: 'icon', sr: 1,
        ks: { o: { a: 0, k: 100 }, r: { a: 0, k: 0 }, p: { a: 0, k: [128, 128, 0] },
          s: { a: 1, k: [{ t: 0, s: [100, 100, 100] }, { t: 18, s: [86, 112, 100] }, { t: 36, s: [108, 92, 100] }, { t: 60, s: [100, 100, 100] }] },
          a: { a: 0, k: [128, 128, 0] } }, ao: 0, ip: 0, op: 60, st: 0, bm: 0 }] }, null, 2)
  } finally { URL.revokeObjectURL(url) }
}
async function formatCode(): Promise<string> {
  const card = detail.value; if (!card) return ''
  if (format.value === 'SVG') return currentSvg()
  if (format.value === 'Lottie') return lottieJson()
  if (format.value === 'HTML') return `<button id="jelly-${card.name.toLowerCase()}" aria-label="${card.label}"></button>\n<script type="module">\n  import { Jelly${card.name} } from 'madeofjelly/vanilla'\n  Jelly${card.name}(document.querySelector('#jelly-${card.name.toLowerCase()}'), { size: 64${wholeColor.value ? `, color: '${wholeColor.value}'` : ''}${Object.keys(partColors.value).length ? `, partColors: ${JSON.stringify(partColors.value)}` : ''} })\n<\/script>`
  return `import { Jelly${card.name} } from 'madeofjelly'\n\n<Jelly${card.name} ${iconPropsCode.value} />`
}
const formatExt = computed(() => format.value === 'React' ? 'tsx' : format.value === 'HTML' ? 'html' : format.value === 'SVG' ? 'svg' : 'json')
function downloadText(name: string, text: string, type = 'text/plain') {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 4000)
}
async function copyFormat() { await copy(await formatCode(), 'format') }
async function downloadFormat() { downloadText(`${detail.value?.label.replace(/\s+/g, '') ?? 'Jelly'}.${formatExt.value}`, await formatCode()) }
async function copyForAi() {
  const card = detail.value; if (!card) return
  const code = detailKind.value === 'icons'
    ? `import { Jelly${card.name} } from 'madeofjelly'\n<Jelly${card.name} ${iconPropsCode.value} />`
    : sourceText.value
  await copy(`把这个 madeofjelly ${detailKind.value === 'icons' ? '图标' : detailKind.value === 'components' ? '组件' : '声音'}「${card.label}」加进我的项目。\n先安装：npm install madeofjelly\n${detailKind.value === 'components' ? `把下面源码粘贴到 ${card.name}.tsx，再引入使用。` : '按下面代码引入使用。'}\n保留 MIT 许可证署名（作者 Minwook Shin）。\n\n${code}`, 'ai')
}
function copyLink() { void copy(location.href, 'link') }
// 切换 pill 滑动：量按钮位置，pill 平移+变宽（原站 jt-pill）
const segEl = ref<HTMLElement>()
const pillStyle = ref({ transform: 'translateX(0px)', width: '96px' })
function measurePill() {
  const btn = segEl.value?.querySelector<HTMLElement>('button[aria-selected="true"]')
  if (btn) pillStyle.value = { transform: `translateX(${btn.offsetLeft - 4}px)`, width: btn.offsetWidth + 'px' }
}
watch(tab, () => void nextTick(measurePill))
onMounted(() => { measurePill(); window.addEventListener('resize', measurePill) })
onBeforeUnmount(() => window.removeEventListener('resize', measurePill))
const bounceKey = ref(0)
// 鼠标彩色拖尾：固定画布，彩色圆点沿轨迹淡出缩小
const trailCanvas = ref<HTMLCanvasElement>()
let trailDots: { x: number; y: number; r: number; c: string; a: number }[] = []
let trailRaf = 0; let trailColor = 0; let lastTrail = 0
const trailColors = ['#399fff', '#ff4769', '#ffb323', '#1dc48a', '#9571ff', '#ff673c']
function onTrailMove(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const now = performance.now(); if (now - lastTrail < 24) return; lastTrail = now
  trailDots.push({ x: e.clientX, y: e.clientY, r: 7, c: trailColors[trailColor++ % trailColors.length], a: 0.75 })
  if (trailDots.length > 90) trailDots.splice(0, trailDots.length - 90)
  if (!trailRaf) trailRaf = requestAnimationFrame(drawTrail)
}
function drawTrail() {
  trailRaf = 0
  const cv = trailCanvas.value; if (!cv) return
  if (cv.width !== innerWidth || cv.height !== innerHeight) { cv.width = innerWidth; cv.height = innerHeight }
  const ctx = cv.getContext('2d'); if (!ctx) return
  ctx.clearRect(0, 0, cv.width, cv.height)
  trailDots = trailDots.filter(d => d.a > 0.02)
  for (const d of trailDots) {
    ctx.globalAlpha = d.a; ctx.fillStyle = d.c
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill()
    d.a *= 0.92; d.r *= 0.94; d.y -= 0.35
  }
  ctx.globalAlpha = 1
  if (trailDots.length) trailRaf = requestAnimationFrame(drawTrail)
  else ctx.clearRect(0, 0, cv.width, cv.height)
}
onBeforeUnmount(() => cancelAnimationFrame(trailRaf))
const searchInput = ref<HTMLInputElement>()
const detailInstall = computed(() => {
  const card = detail.value; if (!card) return ''
  if (installMode.value === 'npx') return detailKind.value === 'components' ? `npx madeofjelly add ui ${card.name}` : `npx madeofjelly add ${card.name.toLowerCase()}`
  return 'npm install madeofjelly'
})
</script>

<template>
  <div class="jelly-page" @pointermove="onTrailMove">
    <canvas ref="trailCanvas" class="jelly-trail" aria-hidden="true" />
    <div class="jelly-topbar">
      <label class="jelly-search">
        <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="#977aff"/><circle cx="8.6" cy="8.6" r="2.2" fill="#c9b8ff"/><path d="M15.5 15.5 21 21" stroke="#977aff" stroke-width="4.4" stroke-linecap="round"/></svg>
        <input ref="searchInput" v-model="query" type="search" placeholder="Search" aria-label="Search" />
        <kbd>⌘ K</kbd>
      </label>
    </div>
    <section class="jelly-hero">
      <h1><span class="jelly-subject"><span :aria-hidden="tab !== 'icons'">Icons</span><span :aria-hidden="tab !== 'components'">UI</span><span :aria-hidden="tab !== 'sounds'">Sounds</span></span> with <span class="jelly-phrase">a little <button :key="bounceKey" type="button" class="jelly-bounce-word" aria-label="bounce." @click="bounceKey++"><svg viewBox="0 0 334 86" aria-hidden="true" fill="none" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(27 55) rotate(-7)"><g stroke="#399fff" style="--delay:0ms"><path d="M-17 -40V17"/><path d="M19 0A18 18.5 0 1 1-17 0A18 18.5 0 1 1 19 0Z"/></g></g><g transform="translate(86 51) rotate(7)"><g style="--delay:92ms"><path fill="#ff4769" d="M-27 1C-27-17-16-28 0-28S27-18 27 0C27 18 16 27 0 27S-27 18-27 1Z"/><path stroke="#511732" stroke-width="5.4" d="M-7-5v6M7-5v6"/></g></g><g transform="translate(144 57) rotate(-5)"><g stroke="#ffb323" style="--delay:184ms"><path d="M-17-18V2C-17 24 11 24 17 7"/><path d="M17-18V18"/></g></g><g transform="translate(200 53) rotate(5)"><g stroke="#1dc48a" style="--delay:276ms"><path d="M-17 18V-18"/><path d="M-17-4C-10-25 17-23 17-2V18"/></g></g><g transform="translate(253 56) rotate(-9)"><g stroke="#9571ff" style="--delay:368ms"><path d="M13-14C1-24-17-17-17 0S1 24 13 14"/></g></g><g transform="translate(304 53) rotate(-6)"><g stroke="#ff673c" style="--delay:460ms"><path stroke-width="14.5" d="M-17-1H18C18-25-18-25-18 0C-18 19-1 24 14 16"/></g></g></svg></button></span></h1>
      <div class="jelly-managers" role="tablist" aria-label="包管理器">
        <button v-for="m in managers" :key="m.id" role="tab" :aria-selected="manager.id === m.id" :class="{ on: manager.id === m.id }" @click="manager = m">{{ m.id }}</button>
      </div>
      <div class="jelly-install">
        <code>{{ manager.cmd }}</code>
        <button class="jelly-install-copybtn" aria-label="复制安装命令" @click="copy(manager.cmd, 'install')"><Check v-if="copied === 'install'" :size="16" /><svg class="jelly-copy-ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3.5" fill="#9571ff"/><rect x="4" y="4" width="12" height="12" rx="3.5" fill="#c4a8ff"/></svg><span>{{ copied === 'install' ? 'Copied' : 'Copy' }}</span></button>
      </div>
      <div ref="segEl" class="jelly-seg" role="tablist" aria-label="果冻内容">
        <span class="jelly-pill" aria-hidden="true" :style="pillStyle" />
        <button role="tab" :aria-selected="tab === 'icons'" :class="{ on: tab === 'icons' }" @click="tab = 'icons'"><svg class="jelly-buddy" aria-hidden="true" viewBox="0 0 40 40"><path fill="#ff4769" d="M3 25C4 11 9 5 20 5S36 12 37 25C38 34 31 37 26 33Q24 31 22 34Q19 37 15 34Q13 31 10 33C4 36 1 31 3 25Z"/><path class="jelly-eyes" stroke="#441633" stroke-width="3.5" stroke-linecap="round" d="M15 18v3m10-3v3"/></svg><span>Icons</span></button>
        <button role="tab" :aria-selected="tab === 'components'" :class="{ on: tab === 'components' }" @click="tab = 'components'"><svg class="jelly-buddy" aria-hidden="true" viewBox="0 0 40 40"><path fill="#ff4769" d="M3 25C4 11 9 5 20 5S36 12 37 25C38 34 31 37 26 33Q24 31 22 34Q19 37 15 34Q13 31 10 33C4 36 1 31 3 25Z"/><path class="jelly-eyes" stroke="#441633" stroke-width="3.5" stroke-linecap="round" d="M15 18v3m10-3v3"/></svg><span>Components</span></button>
        <button role="tab" :aria-selected="tab === 'sounds'" :class="{ on: tab === 'sounds' }" @click="tab = 'sounds'"><svg class="jelly-buddy" aria-hidden="true" viewBox="0 0 40 40"><path fill="#ff4769" d="M3 25C4 11 9 5 20 5S36 12 37 25C38 34 31 37 26 33Q24 31 22 34Q19 37 15 34Q13 31 10 33C4 36 1 31 3 25Z"/><path class="jelly-eyes" stroke="#441633" stroke-width="3.5" stroke-linecap="round" d="M15 18v3m10-3v3"/></svg><span>Sounds</span></button>
      </div>
      <div class="jelly-filters">
        <div class="jelly-cats" role="tablist" aria-label="分类">
          <button v-for="c in cats" :key="c" role="tab" :aria-selected="cat === c" :class="{ on: cat === c }" @click="cat = c">{{ c }}</button>
        </div>
      </div>
    </section>

    <section class="jelly-grid" :aria-label="tab === 'icons' ? '果冻图标' : tab === 'components' ? '果冻组件' : '果冻声音'">
      <article v-for="card in filtered" :key="card.key" class="jelly-card" :data-key="card.key">
        <div class="jelly-stage is-clickable" @click="openDetail(card)">
          <template v-if="shown.has(card.key)">
            <component :is="iconComp(card.name)" v-if="tab === 'icons'" :size="76" trigger="hover" />
            <ReactHost v-else-if="tab === 'components'" :slug="jellySlugOf(card.name)" />
            <span v-else class="jelly-wave" aria-hidden="true"><i v-for="n in 18" :key="n" :style="{ height: (10 + ((n * 37) % 34)) + 'px' }" /></span>
          </template>
          <span v-else class="jelly-wait" aria-hidden="true" />
          <span class="jelly-card-name">{{ card.label }}</span>
          <span class="jelly-float">
            <button class="jelly-float-btn is-code" :title="'查看 ' + card.label + ' 源码'" :aria-label="'查看 ' + card.label + ' 源码'" @click.stop="openDetail(card)"><CodeXml :size="17" /></button>
            <button class="jelly-float-btn is-jelly" :title="'复制 ' + card.label + ' 引入代码'" :aria-label="'复制 ' + card.label + ' 引入代码'" @click.stop="copy(card.importCode, card.key)">
              <Check v-if="copied === card.key" :size="16" />
              <svg v-else viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#f2496b" d="M12 3c4.4 0 8 3.4 8 8.2 0 3-1.4 4.6-1.4 6.6 0 1.2-1 2.2-2.3 2.2-1.5 0-2-1-3.1-1s-1.6 1-3.2 1S8.4 19 7 19c-1.4 0-2.4-1-2.4-2.2 0-2-1.6-3.6-1.6-6.6C3 6.4 7 3 12 3Z"/><circle cx="9" cy="11" r="1.3" fill="#fff"/><circle cx="15" cy="11" r="1.3" fill="#fff"/></svg>
            </button>
          </span>
        </div>
      </article>
      <p v-if="!filtered.length" class="jelly-empty">没有符合条件的{{ tab === 'icons' ? '图标' : tab === 'components' ? '组件' : '声音' }}。<button @click="cat = 'All'; query = ''">清空筛选</button></p>
    </section>

    <p class="jelly-credit">Jelly © 2026 Minwook Shin（madeofjelly），<a href="/jelly-src/LICENSE-madeofjelly.txt">MIT 许可证</a> · 图标 293 个 · 组件 102 个 · 声音 24 个</p>

    <div v-if="detail" class="jelly-overlay" :class="{ closing }" role="dialog" aria-modal="true" :aria-label="detail.label + ' 详情'" @click.self="closeDetail">
      <div class="jelly-detail">
        <!-- 左：演示舞台 -->
        <div ref="detailStage" class="jelly-detail-stage"
          :style="detailKind === 'icons' ? { background: `color-mix(in srgb, ${brush} 13%, var(--panel))` } : undefined"
          @click="paintPart">
          <button v-if="detailKind === 'icons'" class="jelly-round jelly-back" aria-label="重置颜色" title="重置颜色" @click.stop="resetPaint"><RotateCcw :size="16" /></button>
          <component :is="iconComp(detail.name)" v-if="detailKind === 'icons'" ref="detailIcon"
            :size="iconSize" :speed="iconSpeed" trigger="click" :color="wholeColor" :part-colors="partColors" />
          <Paintbrush v-if="detailKind === 'icons'" class="jelly-brush" :size="30" :style="{ color: brush }" aria-hidden="true" />
          <ReactHost v-else-if="detailKind === 'components'" :slug="jellySlugOf(detail.name)" />
          <button v-else class="jelly-sound-play" :aria-label="'试听 ' + detail.label" @click.stop="playSound(detail)">
            <span class="jelly-wave" aria-hidden="true"><i v-for="n in 18" :key="n" :style="{ height: (14 + ((n * 37) % 44)) + 'px' }" /></span>
          </button>
          <div v-if="detailKind === 'icons'" class="jelly-palette" @click.stop>
            <button v-for="c in palette" :key="c" class="jelly-swatch" :class="{ on: brush === c }"
              :style="{ background: c }" :aria-label="'颜色 ' + c" @click="pickColor(c)"><Check v-if="brush === c" :size="15" /></button>
            <label class="jelly-swatch jelly-custom" aria-label="自定义颜色" title="自定义颜色">
              <input type="color" :value="brush" @input="pickColor(($event.target as HTMLInputElement).value)" />
            </label>
          </div>
        </div>
        <!-- 右：详情面板 -->
        <div class="jelly-detail-panel">
          <div class="jelly-detail-head">
            <h2>{{ detail.label }}</h2>
            <span class="jelly-detail-tools">
              <button class="jelly-round" :class="{ on: showSettings }" aria-label="设置" title="设置" @click="showSettings = !showSettings"><Settings :size="16" /></button>
              <button v-if="detailKind === 'icons'" class="jelly-round" aria-label="复制链接" title="复制链接" @click="copyLink()"><Check v-if="copied === 'link'" :size="16" /><Link2 v-else :size="16" /></button>
              <button class="jelly-round is-x" aria-label="关闭" @click="closeDetail"><X :size="17" /></button>
            </span>
          </div>
          <p v-if="detailKind === 'components'" class="jelly-detail-desc">Animated {{ detail.label.toLowerCase() }} component, ready to paste into your project.</p>
          <div v-if="showSettings" class="jelly-settings">
            <label v-if="detailKind === 'icons'">大小 <input v-model.number="iconSize" type="range" min="96" max="240" step="2" /> {{ iconSize }}px</label>
            <label v-if="detailKind === 'icons'">速度 <input v-model.number="iconSpeed" type="range" min="0.5" max="2" step="0.1" /> {{ iconSpeed.toFixed(1) }}×</label>
            <p v-if="detailKind !== 'icons'">来自 madeofjelly，MIT 许可证，作者 Minwook Shin。</p>
          </div>

          <template v-if="detailKind === 'icons'">
            <div class="jelly-paint-seg" role="tablist" aria-label="涂色方式">
              <button role="tab" :aria-selected="paintMode === 'parts'" :class="{ on: paintMode === 'parts' }" @click="paintMode = 'parts'"><Paintbrush :size="15" />Paint parts</button>
              <button role="tab" :aria-selected="paintMode === 'whole'" :class="{ on: paintMode === 'whole' }" @click="paintMode = 'whole'">Whole icon</button>
            </div>
            <p class="jelly-detail-hint">{{ paintMode === 'parts' ? 'Pick a color, then click a part to paint it.' : 'Pick a color to paint the whole icon.' }}</p>
            <div class="jelly-progress">
              <button class="jelly-round" :aria-label="playing ? '暂停' : '播放'" @click="togglePlay"><Pause v-if="playing" :size="15" /><Play v-else :size="15" /></button>
              <input type="range" min="0" max="100" step="0.1" :value="progress" aria-label="播放进度"
                :style="{ background: `linear-gradient(90deg, ${brush} ${progress}%, var(--surface) ${progress}%)` }" @input="scrub" />
            </div>
            <div class="jelly-spacer" />
            <div class="jelly-formats" role="tablist" aria-label="导出格式">
              <button v-for="f in (['React', 'HTML', 'SVG', 'Lottie'] as const)" :key="f" role="tab" :aria-selected="format === f"
                :class="{ on: format === f }" @click="format = f"><i :class="'fmt-' + f.toLowerCase()" aria-hidden="true" />{{ f }}</button>
            </div>
            <div class="jelly-detail-actions">
              <button class="jelly-ai-btn" @click="copyForAi"><svg class="jelly-ai-ico" viewBox="0 0 40 40" width="20" height="20" aria-hidden="true"><path fill="#ff4769" d="M3 25C4 11 9 5 20 5S36 12 37 25C38 34 31 37 26 33Q24 31 22 34Q19 37 15 34Q13 31 10 33C4 36 1 31 3 25Z"/><path stroke="#441633" stroke-width="3.5" stroke-linecap="round" d="M15 18v3m10-3v3"/></svg><span>{{ copied === 'ai' ? 'Copied' : 'Copy for AI' }}</span></button>
              <button class="jelly-copy-btn" @click="copyFormat"><svg class="jelly-copy-ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3.5" fill="#9571ff"/><rect x="4" y="4" width="12" height="12" rx="3.5" fill="#c4a8ff"/></svg><span>{{ copied === 'format' ? 'Copied' : 'Copy' }}</span></button>
              <button class="jelly-round jelly-dl" aria-label="下载" title="下载" @click="downloadFormat"><Download :size="16" /></button>
            </div>
          </template>

          <template v-else>
            <div class="jelly-step"><span>1</span><strong>Install once</strong></div>
            <div class="jelly-install jelly-detail-install">
              <code>{{ detailInstall }}</code>
              <button class="jelly-install-copybtn" aria-label="复制安装命令" @click="copy(detailInstall, 'dinstall')"><Check v-if="copied === 'dinstall'" :size="15" /><svg class="jelly-copy-ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3.5" fill="#9571ff"/><rect x="4" y="4" width="12" height="12" rx="3.5" fill="#c4a8ff"/></svg><span>{{ copied === 'dinstall' ? 'Copied' : 'Copy' }}</span></button>
            </div>
            <div class="jelly-step"><span>2</span><strong>Paste into {{ detailKind === 'components' ? detail.name + '.tsx' : 'your code' }}</strong></div>
            <pre v-if="showCode" class="jelly-source jelly-detail-source">{{ sourceText }}</pre>
            <div class="jelly-detail-actions">
              <button class="jelly-ai-btn" @click="copyForAi"><svg class="jelly-ai-ico" viewBox="0 0 40 40" width="20" height="20" aria-hidden="true"><path fill="#ff4769" d="M3 25C4 11 9 5 20 5S36 12 37 25C38 34 31 37 26 33Q24 31 22 34Q19 37 15 34Q13 31 10 33C4 36 1 31 3 25Z"/><path stroke="#441633" stroke-width="3.5" stroke-linecap="round" d="M15 18v3m10-3v3"/></svg><span>{{ copied === 'ai' ? 'Copied' : 'Copy for AI' }}</span></button>
              <button class="jelly-copy-btn" @click="copy(sourceText, 'source')"><svg class="jelly-copy-ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3.5" fill="#9571ff"/><rect x="4" y="4" width="12" height="12" rx="3.5" fill="#c4a8ff"/></svg><span>{{ copied === 'source' ? 'Copied' : 'Copy code' }}</span></button>
            </div>
            <div class="jelly-detail-foot">
              <button @click="showCode = !showCode">{{ showCode ? 'Hide code' : 'Show code' }}</button>
              <button :class="{ on: installMode === 'npm' }" @click="installMode = 'npm'">npm</button><span aria-hidden="true">/</span>
              <button :class="{ on: installMode === 'npx' }" @click="installMode = 'npx'">npx</button>
              <span class="jelly-spacer" />
              <a v-if="detail.sourcePath" :href="detail.sourcePath" :download="detail.sourceName"><Download :size="15" />{{ detailKind === 'components' ? 'TSX' : 'Source' }}</a>
              <button v-else @click="downloadText(detail.name + '.js', sourceText)"><Download :size="15" />JS</button>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.jelly-page{width:min(1452px,calc(100vw - 44px));margin-inline:auto;padding:14px 0 56px}
.jelly-trail{position:fixed;inset:0;z-index:60;pointer-events:none}
.jelly-topbar{display:flex;justify-content:center}
.jelly-search{display:flex;align-items:center;gap:9px;width:clamp(255px,25vw,358px);height:42px;padding:0 15px;border:0;border-radius:999px;background:var(--surface);color:var(--quiet);transition:box-shadow .25s,background .25s,scale .34s cubic-bezier(.22,1.35,.29,1)}
.jelly-search:focus-within{scale:1.025;box-shadow:0 0 0 2px var(--line);background:var(--panel)}
.jelly-search input{flex:1;min-width:0;border:0;outline:0;background:transparent;color:var(--ink);font-size:14px;font-weight:520}
.jelly-search input::placeholder{color:var(--quiet)}
.jelly-search kbd{font:12px var(--mono);color:var(--quiet);border:0;background:none;padding:0;transition:opacity .2s}
.jelly-search:focus-within kbd{opacity:0}
.jelly-hero{display:grid;justify-items:center;text-align:center;padding:88px 0 0}
.jelly-hero h1{font-size:clamp(45px,5.95vw,92px);line-height:1.07;font-weight:615;letter-spacing:-.043em;word-spacing:.018em;color:var(--ink);white-space:nowrap}
.jelly-subject{display:inline-grid;vertical-align:baseline;text-align:right}
.jelly-subject span{grid-area:1/1;justify-self:end;transform-origin:55% 82%;transition:opacity .2s .105s,filter .27s .095s,transform .49s .075s cubic-bezier(.2,1.48,.34,1)}
.jelly-subject span[aria-hidden=true]{opacity:0;filter:blur(.115em);transform:translateY(.075em) scale(1.07,.68);transition:opacity .15s ease-in,filter .18s,transform .19s cubic-bezier(.45,0,.67,.4)}
.jelly-phrase{white-space:nowrap}
.jelly-bounce-word{display:inline-block;position:relative;padding:0;width:3.16em;height:.813em;margin-left:.025em;vertical-align:baseline;top:.083em;border:0;background:none;cursor:pointer;border-radius:14px}
.jelly-bounce-word svg{width:100%;height:100%;overflow:visible;pointer-events:none}
.jelly-bounce-word svg>g>g{transform-origin:0 0;animation:jelly-idle 3.1s ease-in-out var(--delay,0ms) infinite}
.jelly-bounce-word:hover svg>g>g{animation-play-state:paused}
@keyframes jelly-idle{0%,26%,100%{translate:0 0;scale:1}4%{translate:0 1.6px;scale:1.035 .95}11%{translate:0 -8px;scale:.975 1.045}17%{translate:0 1.3px;scale:1.035 .95}21%{translate:0 -1.4px;scale:.99 1.012}}
@media(prefers-reduced-motion:reduce){.jelly-bounce-word svg>g>g{animation:none}}
.jelly-managers{display:flex;gap:31px;margin-top:42px;flex-wrap:wrap;justify-content:center}
.jelly-managers button{border:0;background:transparent;color:var(--quiet);font-size:13px;font-weight:620;height:32px;padding:0 14px;border-radius:999px;cursor:pointer}
.jelly-managers button.on{background:var(--surface);color:var(--ink)}
.jelly-install{display:flex;align-items:center;gap:14px;width:388px;max-width:94vw;height:50px;margin-top:15px;background:var(--surface);border:0;border-radius:999px;padding:0 18px 0 22px}
.jelly-install code{flex:1;min-width:0;text-align:left;font:14px var(--mono);color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.jelly-install-copybtn{flex:none;display:inline-flex;align-items:center;gap:7px;border:0;background:none;color:var(--ink);font-size:14px;font-weight:560;cursor:pointer;padding:6px 2px}
.jelly-seg{position:relative;isolation:isolate;display:grid;grid-template-columns:96px 150px 112px;margin-top:67px;background:var(--surface);border:0;border-radius:100px;padding:4px;user-select:none}
.jelly-pill{position:absolute;top:4px;left:4px;height:38px;border-radius:99px;background:var(--panel);box-shadow:0 1px 2px rgb(20 20 36/.05),0 2px 6px rgb(20 20 36/.07);pointer-events:none;transition:transform .45s cubic-bezier(.22,1.35,.29,1),width .45s cubic-bezier(.22,1.35,.29,1)}
.jelly-seg button{position:relative;height:38px;display:grid;place-items:center;border:0;background:transparent;padding:0;border-radius:99px;font-size:14.5px;font-weight:570;letter-spacing:-.025em;color:var(--quiet);cursor:pointer;transition:color .22s}
.jelly-seg button span{transition:transform .45s cubic-bezier(.22,1.35,.29,1)}
.jelly-seg button.on span{transform:translateX(12px)}
.jelly-buddy{position:absolute;left:16px;width:20px;height:20px;opacity:0;transform-origin:50% 82%;transform:translateY(2px) scale(.3,.12) rotate(14deg);transition:opacity .095s,transform .15s ease-in}
.jelly-seg button.on .jelly-buddy{opacity:1;transform:none;transition:opacity .14s .1s,transform .45s .08s cubic-bezier(.22,1.72,.32,1)}
.jelly-eyes{transition:transform .18s}
.jelly-seg button.on,.jelly-seg button:hover{color:var(--ink)}
.jelly-filters{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;margin-top:20px}
.jelly-cats{display:flex;gap:5px;flex-wrap:wrap;justify-content:center}
.jelly-cats button{border:0;background:transparent;color:var(--ink);font-size:14px;font-weight:580;height:34px;padding:0 13px;border-radius:99px;cursor:pointer}
.jelly-cats button.on{background:rgb(255 71 105/.086);color:#e8355a}
:root.dark .jelly-cats button.on{color:#ff8fab}
.jelly-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:22px}
.jelly-stage{position:relative;display:grid;place-items:center;height:clamp(252px,21vw,362px);padding:12px;border-radius:28px;background:var(--stage);--jelly-fill:var(--panel);--jelly-ink:var(--ink);overflow:hidden}
.jelly-stage>*{max-width:100%}
.jelly-stage.is-sound{cursor:pointer}
.jelly-wait{width:76px;height:76px;border-radius:24px;background:color-mix(in srgb,var(--ink) 7%,transparent)}
.jelly-card-name{position:absolute;left:20px;bottom:16px;font-size:14px;font-weight:540;color:var(--quiet);pointer-events:none}
.jelly-float{position:absolute;right:13px;bottom:13px;display:flex;gap:8px;opacity:0;transform:translateY(4px);transition:opacity .18s ease,transform .18s ease}
.jelly-card:hover .jelly-float,.jelly-card:focus-within .jelly-float{opacity:1;transform:none}
@media(hover:none){.jelly-float{opacity:1;transform:none}}
.jelly-float-btn{width:39px;height:39px;border:0;border-radius:50%;background:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:0 2px 10px rgb(20 20 30/.14);transition:transform .15s ease}
.jelly-float-btn:hover{transform:scale(1.08)}
.jelly-float-btn.is-code{color:#9b6bff}
.jelly-float-btn.is-jelly{color:#f2496b}
.jelly-wave{display:flex;align-items:center;gap:4px;height:56px}
.jelly-wave i{width:5px;border-radius:99px;background:linear-gradient(180deg,#f2496b,#ffb02e);display:block}
.jelly-empty{grid-column:1/-1;text-align:center;color:var(--quiet);padding:50px 0;font-size:15px}
.jelly-empty button{border:0;background:none;color:var(--accent);cursor:pointer;font-size:15px}
.jelly-credit{text-align:center;opacity:.6;font-size:13px;margin-top:40px;color:var(--ink)}
.jelly-credit a{color:inherit;text-decoration:underline}
.jelly-overlay{position:fixed;inset:0;z-index:80;display:grid;place-items:center;padding:16px;overflow:hidden;background:rgb(238 240 247/.52);backdrop-filter:blur(18px) saturate(1.25);animation:jelly-defocus .24s ease-out;transition:opacity .18s ease-out}
.jelly-overlay.closing{opacity:0}
@keyframes jelly-defocus{from{opacity:0;backdrop-filter:blur(0)}to{opacity:1;backdrop-filter:blur(18px) saturate(1.25)}}
.jelly-dialog{position:relative;width:min(640px,94vw);max-height:92svh;overflow-x:hidden;overflow-y:auto;scrollbar-width:none;-ms-overflow-style:none;border-radius:28px;background:var(--panel);color:var(--ink);padding:26px;box-shadow:0 24px 80px rgb(0 0 0/.22)}
.jelly-dialog h2{font-size:24px;font-weight:640;letter-spacing:-.03em}
.jelly-dialog h2 small{font-size:14px;font-weight:520;color:var(--quiet)}
.jelly-dialog>p{margin-top:10px;font-size:15px;line-height:1.6;color:var(--quiet)}
.jelly-x{position:absolute;top:16px;right:16px;width:34px;height:34px;border:0;border-radius:50%;background:var(--surface);color:var(--ink);display:grid;place-items:center;cursor:pointer}
.jelly-dialog-install{margin-top:18px;border-radius:17px}
.jelly-source{margin-top:14px;padding:16px;background:var(--surface);border-radius:17px;font:12.5px/1.6 var(--mono);max-height:42svh;min-width:0;max-width:100%;overflow:auto;white-space:pre-wrap;word-break:break-word;scrollbar-width:none;-ms-overflow-style:none}
.jelly-source::-webkit-scrollbar{display:none;width:0;height:0}
.jelly-dialog-foot{display:flex;gap:8px;margin-top:16px}
.jelly-dialog-foot a,.jelly-dialog-foot button{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font-size:14px;font-weight:560;padding:9px 16px;border-radius:999px;cursor:pointer}

.jelly-stage.is-clickable{cursor:pointer}
.jelly-detail{display:grid;grid-template-columns:minmax(0,520px) minmax(0,478px);gap:16px;width:min(1014px,96vw);height:min(520px,94svh);min-width:0;max-width:100%;transition:width .34s cubic-bezier(.29,.08,.18,1);animation:jelly-pop .31s cubic-bezier(.19,.88,.32,1.08)}
.jelly-detail>*{min-width:0;max-width:100%}
.jelly-overlay.closing .jelly-detail{transform:scale(.96) translateY(12px);opacity:0;transition:opacity .18s ease-out,transform .19s ease-in}
@keyframes jelly-pop{from{opacity:0;transform:scale(.96) translateY(12px)}to{opacity:1;transform:none}}
.jelly-detail-stage{position:relative;display:grid;place-items:center;min-height:0;border-radius:28px;background:var(--stage);--jelly-fill:var(--panel);--jelly-ink:var(--ink);overflow:hidden;padding:24px 24px 110px}
.jelly-detail-stage>*{max-width:100%}
.jelly-back{position:absolute;top:16px;left:16px;color:#f2496b}
.jelly-brush{position:absolute;right:22%;bottom:34%;transform:rotate(18deg);pointer-events:none;filter:drop-shadow(0 3px 6px rgb(20 20 30/.18))}
.jelly-palette{position:absolute;left:50%;transform:translateX(-50%);bottom:18px;display:grid;grid-template-columns:repeat(8,34px);gap:9px;background:#fff;padding:14px 18px;border-radius:24px;box-shadow:0 10px 34px rgb(20 20 30/.14)}
.jelly-swatch{width:34px;height:34px;border:1px solid rgb(20 20 30/.10);border-radius:50%;display:grid;place-items:center;color:#fff;cursor:pointer;padding:0}
.jelly-swatch.on{box-shadow:0 0 0 2px #fff,0 0 0 4px #f2496b}
.jelly-custom{background:conic-gradient(#f2496b,#ffb02e,#20c47c,#38b6ff,#9b6bff,#f2496b);position:relative;overflow:hidden}
.jelly-custom input{position:absolute;inset:-8px;opacity:0;cursor:pointer}
.jelly-sound-play{border:0;background:transparent;cursor:pointer;padding:30px}
.jelly-detail-panel{display:flex;flex-direction:column;gap:14px;min-width:0;min-height:0;overflow-x:hidden;overflow-y:auto;border-radius:28px;background:var(--panel);color:var(--ink);padding:20px 22px;box-shadow:0 24px 80px rgb(0 0 0/.16);scrollbar-width:none;-ms-overflow-style:none}
.jelly-detail-panel::-webkit-scrollbar{display:none;width:0;height:0}
.jelly-detail-panel>*{min-width:0;max-width:100%}
.jelly-detail-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
.jelly-detail-head h2{font-size:25px;font-weight:660;letter-spacing:-.03em}
.jelly-detail-tools{display:flex;gap:8px}
.jelly-round{width:36px;height:36px;flex:none;border:0;border-radius:50%;background:var(--surface);color:var(--ink);display:grid;place-items:center;cursor:pointer}
.jelly-round.on{background:color-mix(in srgb,#20c47c 18%,var(--panel));color:#0d9d63}
.jelly-round.is-x{color:#f2496b}
.jelly-detail-desc{color:var(--quiet);font-size:14.5px;margin-top:-8px}
.jelly-settings{display:grid;gap:10px;background:var(--surface);border-radius:17px;padding:14px 16px;font-size:14px;color:var(--quiet)}
.jelly-settings label{display:flex;align-items:center;gap:10px}
.jelly-settings input[type=range]{flex:1;accent-color:#f2496b}
.jelly-paint-seg{display:flex;background:var(--surface);border-radius:999px;padding:4px}
.jelly-paint-seg button{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:7px;border:0;background:transparent;padding:11px;border-radius:999px;font-size:14.5px;font-weight:580;color:var(--quiet);cursor:pointer}
.jelly-paint-seg button.on{background:var(--panel);color:var(--ink);box-shadow:0 2px 10px rgb(20 20 30/.12)}
.jelly-paint-seg button.on svg{color:#f2496b}
.jelly-detail-hint{color:var(--quiet);font-size:14px}
.jelly-progress{display:flex;align-items:center;gap:14px}
.jelly-progress input[type=range]{flex:1;-webkit-appearance:none;appearance:none;height:8px;border-radius:99px;outline:0;cursor:pointer}
.jelly-progress input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:#fff;border:5px solid #f2496b;box-shadow:0 2px 8px rgb(20 20 30/.2)}
.jelly-progress input[type=range]::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:#fff;border:5px solid #f2496b}
.jelly-spacer{flex:1}
.jelly-formats{display:flex;gap:4px;background:var(--surface);border-radius:999px;padding:4px}
.jelly-formats button{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;border:0;background:transparent;padding:9px 4px;border-radius:999px;font-size:13.5px;font-weight:580;color:var(--quiet);cursor:pointer}
.jelly-formats button.on{background:var(--panel);color:var(--ink);box-shadow:0 2px 10px rgb(20 20 30/.10)}
.jelly-formats i{width:13px;height:13px;border-radius:4px;display:inline-block}
.fmt-react{background:#38b6ff;border-radius:50%!important}.fmt-html{background:#ff5a2e}.fmt-svg{background:#ffb02e}.fmt-lottie{background:#0fb5ae}
.jelly-detail-actions{display:flex;gap:10px;min-width:0;max-width:100%}
.jelly-ai-btn,.jelly-copy-btn{flex:1;min-width:0;height:44px;display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:999px;padding:0 10px;font-size:14.5px;font-weight:600;cursor:pointer;white-space:nowrap}
.jelly-ai-btn{background:var(--surface);color:var(--ink)}
.jelly-copy-btn{background:#17171d;color:#fff}
.jelly-dl{width:auto;height:auto;border-radius:999px;padding:0 18px;color:#2e7bff;background:var(--surface)}
.jelly-step{display:flex;align-items:center;gap:10px;font-size:15px}
.jelly-step span{width:24px;height:24px;border-radius:50%;background:var(--surface);color:var(--quiet);display:grid;place-items:center;font-size:13px;font-weight:620}
.jelly-detail-install{margin-top:0;width:auto;height:44px;border-radius:17px;justify-content:flex-start;min-width:0;max-width:100%;padding:0 14px 0 16px}
.jelly-detail-install code{flex:1;min-width:0}
.jelly-install-copy{font-size:14px;font-weight:560;padding-right:8px}
.jelly-detail-source{margin-top:0;flex:1 1 auto;align-self:stretch;width:100%;min-width:0;max-width:100%;min-height:140px;max-height:none;overflow-x:auto;overflow-y:auto;white-space:pre;word-break:normal}
.jelly-detail-foot{display:flex;align-items:center;gap:6px;color:var(--quiet);font-size:14px}
.jelly-detail-foot button,.jelly-detail-foot a{display:inline-flex;align-items:center;gap:5px;border:0;background:none;color:var(--quiet);font-size:14px;font-weight:540;cursor:pointer;padding:4px}
.jelly-detail-foot button.on{color:var(--ink)}
.jelly-detail-foot a{color:#2e7bff}
.jelly-detail-credit{font-size:12.5px;color:var(--quiet);opacity:.75}
.jelly-detail-credit a{color:inherit}
@media(max-width:1060px){.jelly-detail{grid-template-columns:minmax(0,1.09fr) minmax(0,1fr)}}
@media(max-width:820px){.jelly-page{width:calc(100vw - 32px)}.jelly-overlay{padding:12px}.jelly-detail{grid-template-columns:minmax(0,1fr);grid-template-rows:max-content max-content;align-content:start;width:100%;overflow-x:hidden;overflow-y:auto;height:94svh;scrollbar-width:none;-ms-overflow-style:none}.jelly-detail::-webkit-scrollbar{display:none;width:0;height:0}.jelly-detail-stage{min-height:460px}.jelly-detail-panel{overflow:visible;height:auto}.jelly-detail-source{flex:none;height:300px}.jelly-detail-install{padding-left:14px;gap:8px}.jelly-detail-install code{font-size:12.5px}.jelly-palette{grid-template-columns:repeat(8,30px);gap:7px;padding:12px}.jelly-swatch{width:30px;height:30px}}
@media(max-width:640px){.jelly-page{width:calc(100vw - 24px)}.jelly-grid{gap:9px}}
@media(max-width:860px){.jelly-hero{padding-top:44px}.jelly-hero h1{font-size:clamp(35px,10.4vw,57px);white-space:normal}.jelly-bounce-word{display:block;font-size:1.38em;margin:0 auto .16em;top:.03em}.jelly-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.jelly-cats{gap:2px;flex-wrap:nowrap}.jelly-cats button{font-size:13.5px;padding:0 10px}.jelly-managers{width:100%;justify-content:space-between;gap:4px}.jelly-install{width:100%}.jelly-seg{width:100%;max-width:350px;grid-template-columns:26fr 43fr 31fr;margin-top:44px}.jelly-seg button{font-size:13px}.jelly-seg button.on span{transform:translateX(9px)}.jelly-buddy{left:calc(50% - 40px);width:16px;height:16px}.jelly-search{width:min(358px,86vw)}}
</style>
