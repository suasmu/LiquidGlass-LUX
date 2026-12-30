<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowDownToLine, ArrowLeft, ArrowUp, BookOpen, Bookmark, Braces, Check, ChevronLeft, ChevronRight, CodeXml, Contrast, Copy, Download, Heart, LayoutGrid, Maximize, Minimize, MousePointer2, PackageOpen, PanelLeft, RotateCcw, Search, Shuffle, SlidersHorizontal, Sparkles, X } from 'lucide-vue-next'
import { moseDefaultIcons, moseIconPaths } from './mose-icons'
import { GlassSearch, GlassTabs } from '../components'
import MoseLiveThumb from './MoseLiveThumb.vue'
import SectionTabs from './SectionTabs.vue'
import { fitStageZoom } from './mose-stage'
import { fetchMoseComponentSource, loadMoseComponent } from './mose-live'

interface MoseItem {
  slug: string; title: string; zh: string; desc: string; hint: string; prompt: string
  props: string[][]; events: string[][]; example: string; group: string; origin?: string; icon?: string; addedDate?: string
}
const route = useRoute(); const router = useRouter()
const props = defineProps<{ embedded?: boolean }>()
const items = ref<MoseItem[]>([]); const loadError = ref('')
const query = ref(''); const group = ref('全部'); const sideQuery = ref('')
const collapsed = ref(false); const stageSwap = ref(false); const stageFull = ref(false); const tab = ref<'usage' | 'source' | 'prompt' | 'mcp' | 'api'>('prompt'); const mode = ref<'html' | 'react'>('html')
const sort = ref<'hand' | 'new' | 'az'>('hand'); const origin = ref(''); const likesOnly = ref(false); const savedOnly = ref(false); const filterOpen = ref(false); const sortOpen = ref(false)
const sortOptions = [{ value: 'hand', label: '精选' }, { value: 'new', label: '最新' }, { value: 'az', label: 'A–Z' }] as const
function closeMenus(event: PointerEvent) { if (!(event.target as HTMLElement).closest('.mose-filter-wrap,.mose-sort-wrap')) { filterOpen.value = false; sortOpen.value = false } }
const sourceText = ref(''); const downloading = ref(false); const paramsOpen = ref(false); const paramValues = ref<Record<string, string>>({})
const custom = ref<Record<string, { example: string; prompt: string }>>({})
const copied = ref(''); const stage = ref<HTMLElement>(); const host = ref<HTMLElement>(); const stageLoading = ref(false); const pending = ref<MoseItem>()
const visibleCount = ref(24); const sentinel = ref<HTMLElement>(); let sentinelObserver: IntersectionObserver | undefined
// 列表活演示（全部 85 个）：卡片里挂真组件，海报打底，IO 挂卸 + 全局上限 9（见 MoseLiveThumb）
const likes = ref<Set<string>>(new Set(JSON.parse(localStorage.getItem('suasm:mose-likes') || '[]')))
const saves = ref<Set<string>>(new Set(JSON.parse(localStorage.getItem('suasm:mose-saves') || '[]')))
const categoryOrder = ['卡片与媒体', '动效与交互', '按钮与控件', '视觉背景', '文字与排版', '工具与面板']
// 分类图标与左列表组件图标同风格：16px 细线、圆角端点、无底圈
const categoryIconPaths: Record<string, [string, Record<string, string>][]> = {
  '卡片与媒体': [['rect', { x: '7.5', y: '3.5', width: '13', height: '13', rx: '3' }], ['rect', { x: '3.5', y: '7.5', width: '13', height: '13', rx: '3' }]],
  '动效与交互': [['path', { d: 'M4 10v4' }], ['path', { d: 'M8 7v10' }], ['path', { d: 'M12 4.5v15' }], ['path', { d: 'M16 7v10' }], ['path', { d: 'M20 10v4' }]],
  '按钮与控件': [['rect', { x: '3', y: '7', width: '18', height: '10', rx: '5' }], ['circle', { cx: '16', cy: '12', r: '2.6' }]],
  '视觉背景': [['circle', { cx: '12', cy: '12', r: '8.5' }], ['path', { d: 'M12 3.5a8.5 8.5 0 0 1 0 17Z', fill: 'currentColor', stroke: 'none', opacity: '.28' }]],
  '文字与排版': [['path', { d: 'M3.5 19 7.5 6l4 13' }], ['path', { d: 'M5.2 14.8h4.6' }], ['circle', { cx: '16.3', cy: '15', r: '3.6' }], ['path', { d: 'M19.9 11.4V19' }]],
  '工具与面板': [['rect', { x: '3.5', y: '4.5', width: '17', height: '15', rx: '3' }], ['path', { d: 'M3.5 9.5h17' }], ['path', { d: 'M9.5 9.5v10' }], ['path', { d: 'M15 9.5v10' }]],
}
function pickGroup(g: string, e: Event) {
  group.value = g
  ;(e.currentTarget as HTMLElement).scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', inline: 'center', block: 'nearest' })
}
const groups = computed(() => ['全部', ...categoryOrder.filter(g => items.value.some(i => i.group === g))])
const groupOptions = computed(() => groups.value.map(g => ({ value: g, label: g })))
const searchLayers = computed(() => [{ value: 'interaction', label: '交互组件', items: items.value.map(i => ({ value: i.slug, label: i.zh, description: i.title, keywords: [i.title, i.slug, i.group] })) }])
const origins = computed(() => [...new Set(items.value.map(i => i.origin).filter(Boolean))].sort() as string[])
const ordered = computed(() => categoryOrder.flatMap(g => items.value.filter(i => i.group === g)))
const todayLocal = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') }
const isFresh = (i: MoseItem) => i.addedDate === todayLocal()
const iconOf = (i: MoseItem) => moseIconPaths[i.icon || moseDefaultIcons[i.slug] || ''] || []
const exampleOf = (i: MoseItem) => custom.value[i.slug]?.example || i.example
const promptOf = (i: MoseItem) => custom.value[i.slug]?.prompt || i.prompt
const countOf = (g: string) => g === '全部' ? items.value.length : items.value.filter(i => i.group === g).length
const match = (i: MoseItem, q: string) => [i.title, i.zh, i.slug, i.group, i.desc].join(' ').toLowerCase().includes(q.trim().toLowerCase())
// 页面标注中文化：组件名以中文意译为主，英文原名仅保留在代码、标签名与接口标识中
const hintZh = (hint: string) => hint
  .replace('点击 Start 开始', '点击「开始」开始')
  .replace('点按 Boarding pass', '点按登机牌')
  .replace('按 Esc 或', '按退出键或')
  .replace('点击 Filter 选择', '点击「筛选」选择')
  .replace('按 Esc 清空', '按退出键清空')
  .replace('点击 Shuffle 随机组合', '点击「随机组合」')
  .replace('可通过 Tab 切换', '可通过键盘切换焦点')
  .replace('点击 Build prompt', '点击「生成提示词」')
const typeZh = (type: string) => ({ string: '文本', number: '数字', boolean: '布尔', JSON: '数据' } as Record<string, string>)[type] || type
const filtered = computed(() => { const base = sort.value === 'new' ? [...items.value].reverse() : ordered.value; const list = base.filter(i => (group.value === '全部' || i.group === group.value) && (!likesOnly.value || likes.value.has(i.slug)) && (!savedOnly.value || saves.value.has(i.slug)) && (!origin.value || origin.value === (i.origin || 'Mose')) && query.value.trim().toLowerCase().split(/\s+/).every(w => [i.title, i.zh, i.slug, i.group, i.origin, i.hint, i.desc].join(' ').toLowerCase().includes(w))); return sort.value === 'az' ? list.sort((a, b) => a.title.localeCompare(b.title)) : list })
function resetFilters() { group.value = '全部'; query.value = ''; likesOnly.value = false; savedOnly.value = false; sort.value = 'hand'; origin.value = ''; filterOpen.value = false; sortOpen.value = false }
const sideGroups = computed(() => categoryOrder.map(g => ({ g, list: items.value.filter(i => i.group === g && match(i, sideQuery.value)) })).filter(x => x.list.length))
const current = computed(() => items.value.find(i => i.slug === route.params.slug) || (pending.value?.slug === route.params.slug ? pending.value : undefined))
const visible = computed(() => filtered.value.slice(0, visibleCount.value))
const usageText = computed(() => {
  const i = current.value; if (!i) return ''
  const ex = exampleOf(i)
  if (mode.value === 'react') return `import { useEffect, useRef } from 'react'\nimport './${i.slug}.js'\n\nexport default function Demo() {\n  const ref = useRef(null)\n  useEffect(() => {\n    const el = ref.current?.querySelector('motion-${i.slug}')\n    const onEvent = (event) => console.log(event.detail)\n    ${i.events[0] ? `el?.addEventListener('${i.events[0][0]}', onEvent)\n    return () => el?.removeEventListener('${i.events[0][0]}', onEvent)` : ''}\n  }, [])\n  return <div ref={ref} dangerouslySetInnerHTML={{ __html: \`${ex}\` }} />\n}`
  return `<script src="./${i.slug}.js"><\/script>\n${ex}` + (i.events[0] ? `\n\n<script>\n  document.querySelector("motion-${i.slug}")\n    .addEventListener("${i.events[0][0]}", (event) => {\n      console.log(event.detail);\n    });\n<\/script>` : '')
})
const mcpText = computed(() => current.value ? JSON.stringify({ component: current.value.zh, slug: current.value.slug, tag: 'motion-' + current.value.slug, group: current.value.group, description: current.value.desc, example: exampleOf(current.value), props: current.value.props, events: current.value.events, prompt: promptOf(current.value) }, null, 2) : '')
const tabText = computed(() => tab.value === 'prompt' ? (current.value ? promptOf(current.value) : '') : tab.value === 'mcp' ? mcpText.value : tab.value === 'source' ? sourceText.value : usageText.value)
const tabNote = computed(() => tab.value === 'prompt' ? '提示词已收录在组件包的 prompt.txt 中。' : tab.value === 'api' ? '使用 addEventListener 监听事件，通过 event.detail 读取数据。' : tab.value === 'source' ? '复制后保存为 ' + current.value?.slug + '.js。使用原生 JavaScript 和 Shadow DOM，无需安装依赖。' : mode.value === 'react' ? '下载组件后，将 ' + current.value?.slug + '.js 放在示例同一目录。' : '下载组件后，把 ' + current.value?.slug + '.js 放在 HTML 旁边。双击包内的 demo.html 可独立试用。')
const escHtml = (v: string) => v.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const highlighted = computed(() => tabText.value.split('\n').map((line, idx) => {
  const html = escHtml(line).replace(/(&quot;.*?&quot;|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\/\/.*)|\b(const|let|var|function|return|new|if|else|for|of|import|from|export|default|class|extends|this|await|async|true|false|null)\b|(\b\d+(?:\.\d+)?\b)|(&lt;\/?[\w-]+)/g, (m, str, com, kw, num, tag) => `<span class="${str ? 'st' : com ? 'cm' : kw ? 'kw' : num ? 'num' : 'tg'}">${m}</span>`)
  return `<div><span class="ln">${idx + 1}</span><span>${html || ' '}</span></div>`
}).join(''))
const isArtwork = (i?: MoseItem) => !!i && (i.slug === 'scene-lens' || ['Grainient', 'Horizon X', 'Unslop'].includes(i.origin || ''))
const isScalable = (i?: MoseItem) => !!i && !isArtwork(i) && !['卡片与媒体', '工具与面板'].includes(i.group) && !['card-mockup', 'cart-burst', 'split-bill', 'studio-booking', 'plan-meter', 'origin-picker', 'month-ribbon', 'spectrum-drop', 'color-pour'].includes(i.slug)
const stageClass = (i?: MoseItem) => ({ artwork: isArtwork(i), scalable: isScalable(i) })

// 原项目交互提示框：底部居中 toast，1960ms 自动消失（site.js message()）
const toast = ref(''); const toastShow = ref(false); let toastTimer: ReturnType<typeof setTimeout> | undefined
function showToast(text: string) {
  toast.value = text; toastShow.value = true
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toastShow.value = false, 1960)
}
function toggleLike(item: MoseItem) {
  likes.value.has(item.slug) ? likes.value.delete(item.slug) : likes.value.add(item.slug)
  localStorage.setItem('suasm:mose-likes', JSON.stringify([...likes.value]))
  showToast(likes.value.has(item.slug) ? '已加入喜欢' : '已取消喜欢')
}
function toggleSave(item: MoseItem) {
  saves.value.has(item.slug) ? saves.value.delete(item.slug) : saves.value.add(item.slug)
  localStorage.setItem('suasm:mose-saves', JSON.stringify([...saves.value]))
  showToast(saves.value.has(item.slug) ? '已加入收藏夹' : '已取消收藏')
}
async function copyText() {
  try { await navigator.clipboard.writeText(tabText.value); copied.value = tab.value; showToast(tab.value === 'prompt' ? '已复制 AI 提示词' : tab.value === 'mcp' ? '已复制 MCP 数据' : '已复制完整代码'); setTimeout(() => copied.value = '', 1600) } catch { copied.value = '' }
}
// 与列表活演示/展开弹窗共用同一加载器：并发预加载+打开不重复请求同一 JS
const loadComponent = loadMoseComponent
// 详情舞台缩放与展开弹窗同一规则（mose-stage.ts）：V2 组等 scalable 组件
// zoom 1.36、窄屏回流/等比缩小不裁切。旧详情 mount 从不 fit，组件只有
// 自然尺寸，点「放大预览」舞台变大组件也不放大。
function fitDetailZoom() {
  fitStageZoom(host.value, stage.value, current.value?.slug || '', current.value ? exampleOf(current.value) : '')
}
let mountSeq = 0
async function mount() {
  const seqId = ++mountSeq
  if (!current.value) return
  stageLoading.value = true
  await nextTick()
  // 先让详情框架/标题/骨架画出来，再加载并执行组件 JS，避免点击后等组件才弹出
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
  if (!host.value || !current.value) { stageLoading.value = false; return }
  const slug = current.value.slug
  host.value.replaceChildren()
  try {
    await loadComponent(slug)
    if (seqId !== mountSeq || current.value?.slug !== slug || !host.value) return
    const tpl = document.createElement('template'); tpl.innerHTML = exampleOf(current.value)
    const el = tpl.content.firstElementChild
    if (el && el.localName === 'motion-' + current.value.slug) { host.value.replaceChildren(el); fitDetailZoom(); requestAnimationFrame(() => requestAnimationFrame(fitDetailZoom)); setTimeout(fitDetailZoom, 160) }
  } catch { if (host.value) host.value.textContent = '组件加载失败，请刷新重试。' } finally { if (seqId === mountSeq && current.value?.slug === slug) stageLoading.value = false }
}
function preload(item: MoseItem) { pending.value = item; void loadComponent(item.slug).catch(() => {}) }
function fullscreen() { stageFull.value = !stageFull.value; document.body.style.overflow = stageFull.value ? 'hidden' : ''; requestAnimationFrame(() => requestAnimationFrame(fitDetailZoom)) }
function resetStage() { void mount(); showToast('已复位') }
const seq = computed(() => filtered.value.includes(current.value as MoseItem) && filtered.value.length > 1 ? filtered.value : ordered.value)
function stepDetail(dir: number) { if (!current.value) return; const at = seq.value.indexOf(current.value); void router.push('/interaction/' + seq.value[(at + dir + seq.value.length) % seq.value.length].slug) }
async function loadSource() { if (!current.value) return; sourceText.value = '源码加载中…'; try { sourceText.value = await fetchMoseComponentSource(current.value.slug) } catch { sourceText.value = '源码加载失败，请刷新重试。' } }
// 参数调整（原站 tune/settings）
function parseAttrs(html: string) { const t = document.createElement('template'); t.innerHTML = html; return Object.fromEntries(Array.from(t.content.firstElementChild?.attributes || [], a => [a.name, a.value])) }
const paramItem = ref<MoseItem>()
// 目录里「内置六张 / 内置 MP3」这类是占位说明，不是真值，绝不能写进组件属性
const isPlaceholderValue = (type: string, initial: string) => initial.startsWith('内置') || (type === 'JSON' && !!initial && !/^[[{]/.test(initial.trim()))
function openParams(item?: MoseItem) { const i = item || current.value; if (!i) return; paramItem.value = i; const attrs = parseAttrs(exampleOf(i)); paramValues.value = Object.fromEntries(i.props.map(([k, type, v]) => [k, attrs[k] ?? (isPlaceholderValue(type, v) ? '' : v)])); paramsOpen.value = true }
function applyParams() {
  const i = paramItem.value; if (!i) return; const attrs = parseAttrs(exampleOf(i))
  for (const [k, type, initial] of i.props) {
    const v = String(paramValues.value[k] ?? '').trim() // number 输入 v-model 会转成数字，必须先转字符串
    if (!v || isPlaceholderValue(type, v) || v === initial && isPlaceholderValue(type, initial)) { delete attrs[k]; continue }
    if (type === 'JSON') { try { JSON.parse(v) } catch { showToast(k + ' 不是有效的 JSON，未应用'); return } }
    if (type === 'number' && Number.isNaN(Number(v))) { showToast(k + ' 需要填写数字，未应用'); return }
    attrs[k] = v
  }
  const tag = 'motion-' + i.slug
  const example = '<' + tag + Object.entries(attrs).map(([k, v]) => ' ' + k + '="' + v.replaceAll('"', '&quot;') + '"').join('') + '></' + tag + '>'
  custom.value = { ...custom.value, [i.slug]: { example, prompt: i.prompt + (example === i.example ? '' : '\n\n请按这个实例的配置输出可运行示例。\n' + example) } }
  paramsOpen.value = false; if (randomOpen.value && randomItem.value?.slug === i.slug) void mountRandom(); else void mount(); showToast('已更新预览和用法')
}
function restoreParams() { const i = paramItem.value; if (!i) return; const next = { ...custom.value }; delete next[i.slug]; custom.value = next; paramsOpen.value = false; if (randomOpen.value && randomItem.value?.slug === i.slug) void mountRandom(); else void mount(); showToast('已恢复示例参数') }
// 下载组件包（zip store，无压缩）
const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0 })
function crc32(data: Uint8Array) { let c = 0xffffffff; for (const b of data) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0 }
function zipStore(files: { name: string; data: Uint8Array }[]) {
  const enc = new TextEncoder(); const chunks: Uint8Array[] = []; const central: Uint8Array[] = []; let offset = 0
  for (const f of files) {
    const name = enc.encode(f.name); const crc = crc32(f.data)
    const head = new DataView(new ArrayBuffer(30)); head.setUint32(0, 0x04034b50, true); head.setUint16(4, 20, true); head.setUint16(8, 0x800, true); head.setUint32(14, crc, true); head.setUint32(18, f.data.length, true); head.setUint32(22, f.data.length, true); head.setUint16(26, name.length, true)
    chunks.push(new Uint8Array(head.buffer), name, f.data)
    const cen = new DataView(new ArrayBuffer(46)); cen.setUint32(0, 0x02014b50, true); cen.setUint16(4, 20, true); cen.setUint16(6, 20, true); cen.setUint16(10, 0x800, true); cen.setUint32(16, crc, true); cen.setUint32(20, f.data.length, true); cen.setUint32(24, f.data.length, true); cen.setUint16(28, name.length, true); cen.setUint32(42, offset, true)
    central.push(new Uint8Array(cen.buffer), name); offset += 30 + name.length + f.data.length
  }
  const cenSize = central.reduce((n, c) => n + c.length, 0)
  const end = new DataView(new ArrayBuffer(22)); end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, cenSize, true); end.setUint32(16, offset, true)
  return new Blob([...chunks, ...central, new Uint8Array(end.buffer)] as BlobPart[], { type: 'application/zip' })
}
async function componentFiles(i: MoseItem, prefixDir = '') {
  const enc = new TextEncoder()
  const js = (await fetchMoseComponentSource(i.slug)).replaceAll('/mose/media/', 'media/')
  const files = [{ name: prefixDir + i.slug + '.js', data: enc.encode(js) }, { name: prefixDir + 'prompt.txt', data: enc.encode(promptOf(i)) },
    { name: prefixDir + 'demo.html', data: enc.encode('<!DOCTYPE html><html lang="zh-CN"><meta charset="utf-8"><title>' + i.zh + '</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#f2f2f1"><script src="./' + i.slug + '.js"><\/script>' + exampleOf(i) + '</body></html>') }]
  for (const m of new Set(js.match(/media\/[\w.-]+\.(?:webp|png|mp3|jpg|wav)/g) || [])) {
    const res = await fetch('/mose/' + m); if (res.ok) files.push({ name: prefixDir + m, data: new Uint8Array(await res.arrayBuffer()) })
  }
  return files
}
async function downloadItems(list: MoseItem[], filename: string) {
  if (downloading.value) return; downloading.value = true
  try {
    const enc = new TextEncoder(); const files: { name: string; data: Uint8Array }[] = []
    for (const f of ['LICENSE-Mose.txt', 'NOTICES.txt']) { const r = await fetch('/mose/' + f); if (r.ok) files.push({ name: f === 'LICENSE-Mose.txt' ? 'LICENSE' : f, data: new Uint8Array(await r.arrayBuffer()) }) }
    for (const i of list) files.push(...await componentFiles(i, list.length > 1 ? i.slug + '/' : ''))
    const url = URL.createObjectURL(zipStore(files)); const a = document.createElement('a'); a.href = url; a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(url), 30000)
    showToast('已生成 ' + filename)
  } catch { showToast('打包失败，请重新下载') } finally { downloading.value = false }
}
function toTop() { window.scrollTo({ top: 0, behavior: 'smooth' }) }
function rememberCard(item: MoseItem) { sessionStorage.setItem('suasm:mose-return', JSON.stringify({ slug: item.slug, y: scrollY })) }
function openCard(item: MoseItem, e: MouseEvent) { if ((e.target as HTMLElement).closest('button,a')) return; rememberCard(item); openPeek(item, e) }
function openBySlug(slug: string) { const i = items.value.find(x => x.slug === slug); if (i) openPeek(i); else void router.push('/interaction/' + slug) }
const mcpConnectOpen = ref(false); const mcpClosing = ref(false); const mcpAddrCopied = ref(false)
function onKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && !current.value) { e.preventDefault(); document.querySelector<HTMLInputElement>('.mose-topbar input')?.focus() }
  if (e.key === 'Escape') { if (mcpConnectOpen.value) closeMcpConnect(); else if (paramsOpen.value) paramsOpen.value = false; else if (modalFull.value) modalFull.value = false; else if (randomOpen.value) closeRandom(); else if (stageFull.value) fullscreen() }
}
let lastPick = ''
let randomSeq = 0
// 展开弹窗缩放对齐 mose 自然尺寸逻辑（见 mose-stage.ts）：offset 测自然尺寸不受
// FLIP transform 影响、按 slug 缓存，重复打开尺寸不变；zoom 布局级缩放不糊。
function fitModalZoom() {
  const host = randomHost.value
  fitStageZoom(host, host?.closest('.mose-modal-stage') as HTMLElement | null, randomItem.value?.slug || '', randomItem.value ? exampleOf(randomItem.value) : '')
}
// 窗口缩放重排：详情/弹窗舞台按新尺寸重新 fit（窄屏组件回流、标签不溢出，
// 拉宽恢复 1.36），分类/文档标签溢出时把选中项滚回可视区。旧逻辑只在
// 打开/切换放大时 fit，缩放窗口后组件尺寸与标签位置都停在旧布局。
let resizeQueued = false
function onWindowResize() {
  if (resizeQueued) return
  resizeQueued = true
  requestAnimationFrame(() => {
    resizeQueued = false
    fitDetailZoom(); fitModalZoom()
    for (const sel of ['.mose-category-tabs', '.mose-tabs']) {
      const bar = document.querySelector<HTMLElement>(sel)
      const on = bar?.querySelector<HTMLElement>('button.on')
      if (bar && on && bar.scrollWidth > bar.clientWidth + 1) {
        bar.scrollLeft = Math.max(0, on.offsetLeft - (bar.clientWidth - on.offsetWidth) / 2)
      }
    }
  })
}
async function mountRandom() {
  const seqId = ++randomSeq
  if (!randomItem.value) return
  randomLoading.value = true
  await nextTick()
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
  if (!randomOpen.value || !randomHost.value || !randomItem.value) { randomLoading.value = false; return }
  const slug = randomItem.value.slug
  randomHost.value.replaceChildren()
  try {
    await loadComponent(slug)
    if (seqId !== randomSeq || !randomOpen.value || randomItem.value?.slug !== slug || !randomHost.value) return
    const tpl = document.createElement('template'); tpl.innerHTML = exampleOf(randomItem.value)
    const el = tpl.content.firstElementChild
    if (el && el.localName === 'motion-' + slug) {
      randomHost.value.replaceChildren(el)
      fitModalZoom(); requestAnimationFrame(() => requestAnimationFrame(fitModalZoom)); setTimeout(fitModalZoom, 160)
    }
  } catch { if (randomHost.value) randomHost.value.textContent = '组件加载失败，请换一个试试。' }
  finally { if (randomItem.value?.slug === slug) randomLoading.value = false }
}
const modalMode = ref<'random' | 'peek'>('random'); const modalClosing = ref(false)
const modalTab = ref<'prompt' | 'mcp' | 'scene'>('prompt'); const modalSwap = ref(false); const modalFull = ref(false)
watch(modalFull, () => requestAnimationFrame(() => requestAnimationFrame(fitModalZoom)))
const mcpEndpoint = computed(() => randomItem.value ? 'https://suasm.com/api/mcp/' + randomItem.value.slug : '')
const modalMcpConfig = computed(() => randomItem.value ? JSON.stringify({ mcpServers: { ['suasm-' + randomItem.value.slug]: { url: mcpEndpoint.value } } }, null, 2) : '')
// AI 提示词页色值：从组件源码实测提取（前景 / 强调 / 两档灰），与 Mose 编号文档的 tone 代码块同位
const modalTones = ref<string[]>(['#17181a', '#3869b8', '#939397', '#83848a'])
const toneCache = new Map<string, string[]>()
function extractTones(source: string) {
  const counts = new Map<string, number>()
  for (const m of source.matchAll(/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-fA-F])/g)) {
    let h = m[1].toLowerCase(); if (h.length === 3) h = [...h].map(c => c + c).join('')
    counts.set('#' + h, (counts.get('#' + h) || 0) + 1)
  }
  const rgb = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
  const lum = (h: string) => { const [r, g, b] = rgb(h); return .2126 * r + .7152 * g + .0722 * b }
  const sat = (h: string) => { const v = rgb(h); return Math.max(...v) - Math.min(...v) }
  const all = [...counts.keys()].filter(h => h !== '#000000' && h !== '#ffffff')
  const dark = all.filter(h => lum(h) < .28).sort((a, b) => lum(a) - lum(b))[0] || '#17181a'
  const accent = all.includes('#3869b8') ? '#3869b8' : all.filter(h => sat(h) > .18 && lum(h) > .08 && lum(h) < .85).sort((a, b) => (counts.get(b)! - counts.get(a)!) || sat(b) - sat(a))[0] || '#3869b8'
  const greys = all.filter(h => sat(h) < .09 && lum(h) >= .28 && lum(h) <= .72 && h !== dark).sort((a, b) => lum(b) - lum(a))
  return [dark, accent, greys[0] || '#939397', greys[1] || greys[0] || '#83848a']
}
async function loadTones(item: MoseItem) {
  const hit = toneCache.get(item.slug); if (hit) { modalTones.value = hit; return }
  try {
    const text = await fetchMoseComponentSource(item.slug)
    const tones = extractTones(text); toneCache.set(item.slug, tones)
    if (randomItem.value?.slug === item.slug) modalTones.value = tones
  } catch { /* 取不到源码时保留默认色值 */ }
}
function openMcpConnect() { mcpAddrCopied.value = false; mcpClosing.value = false; mcpConnectOpen.value = true }
function closeMcpConnect() {
  if (!mcpConnectOpen.value || mcpClosing.value) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { mcpConnectOpen.value = false; return }
  mcpClosing.value = true; setTimeout(() => { mcpConnectOpen.value = false; mcpClosing.value = false }, 240)
}
async function copyMcpAddress() {
  try { await navigator.clipboard.writeText(mcpEndpoint.value); mcpAddrCopied.value = true; showToast('已复制 MCP 地址'); setTimeout(() => mcpAddrCopied.value = false, 1600) } catch { mcpAddrCopied.value = false }
}
function resetModalStage() { void mountRandom(); showToast('已复位') }
const modalOrigin = ref<{ x: number; y: number; w: number; h: number } | null>(null)
const dualEl = ref<HTMLElement>(); const previewEl = ref<HTMLElement>(); const infoEl = ref<HTMLElement>(); const backdropEl = ref<HTMLElement>()
const modalEntering = ref(false)
const modalSettled = ref(false)
function captureOrigin(e?: Event) {
  const t = e?.currentTarget as HTMLElement | undefined
  const card = t?.closest('.mose-card') as HTMLElement | null
  const thumb = card?.querySelector('.mose-thumb') as HTMLElement | null
  const r = (thumb || card || t)?.getBoundingClientRect()
  modalOrigin.value = r ? { x: r.left, y: r.top, w: r.width, h: r.height } : null
}
const FLIP_EASE = 'cubic-bezier(.22,.85,.21,1)' // mose 展开缓动（audit85 对齐）
function reducedMotion() { return matchMedia('(prefers-reduced-motion: reduce)').matches }
async function flipIn() {
  await nextTick()
  const preview = previewEl.value, info = infoEl.value, backdrop = backdropEl.value, o = modalOrigin.value
  if (!preview || !info || reducedMotion()) { modalEntering.value = false; return }
  const mobile = matchMedia('(max-width: 900px)').matches
  const r = preview.getBoundingClientRect()
  // 遮罩独立淡入：只有背景毛玻璃虚化，左卡与右栏不被洗白
  const anims: Animation[] = []
  const track = (a?: Animation) => { if (a) anims.push(a); return a }
  track(backdrop?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: FLIP_EASE, fill: 'both' }))
  if (o) {
    // 左卡 FLIP：从列表卡片缩略图的真实位置/尺寸展开到预览区（左上角对齐，非整块弹窗缩放）
    const sx = Math.max(o.w / r.width, .04), sy = Math.max(o.h / r.height, .04)
    const endRadius = mobile ? 22 : 28
    track(preview.animate([
      { transform: `translate(${o.x - r.left}px,${o.y - r.top}px) scale(${sx},${sy})`, transformOrigin: '0 0', opacity: 1 },
      { transform: 'none', transformOrigin: '0 0', opacity: 1 },
    ], { duration: 380, easing: FLIP_EASE, fill: 'both' }))
    // 组件随预览框一起从卡片尺寸长大（mose shared 元素同款）；旧反向缩放
    // 让 host 在打开期达稳定尺寸 1.84–2.5 倍（batch3 实测过冲），已去掉
  } else {
    track(preview.animate([
      { transform: 'translateY(24px) scale(.98)', opacity: 0 },
      { transform: 'none', opacity: 1 },
    ], { duration: 380, easing: FLIP_EASE, fill: 'both' }))
  }
  preview.querySelectorAll('.mose-stage-tools,.mose-hint').forEach(el => el.animate(
    [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 210, easing: 'ease-out', fill: 'backwards' }))
  // 右栏 400ms linear translateX(24px) 滑入（mose ASIDE 实测，无延迟）
  track(info.animate([
    { transform: mobile ? 'translateY(24px)' : 'translateX(24px)', transformOrigin: '100% 50%', opacity: 0 },
    { transform: 'none', transformOrigin: '100% 50%', opacity: 1 },
  ], { duration: 400, easing: FLIP_EASE, fill: 'both' }))
  // mose 右栏内层：标题 400ms linear 0.25+blur(3px) 清晰，正文 300ms ease-out 0.25 淡入
  info.querySelector('h2')?.animate([{ opacity: .25, filter: 'blur(3px)' }, { opacity: 1, filter: 'blur(0px)' }], { duration: 400, easing: 'linear', fill: 'backwards' })
  info.querySelectorAll('.mose-dual-body,.mose-dual-foot').forEach(el => el.animate([{ opacity: .25 }, { opacity: 1 }], { duration: 300, easing: 'ease-out', fill: 'backwards' }))
  modalEntering.value = false
  // 动画结束后取消 fill 并释放合成层，避免图层按起始小尺寸光栅化后放大发糊（时序不变）
  void Promise.allSettled(anims.map(a => a.finished)).then(() => {
    if (modalClosing.value) return
    anims.forEach(a => a.cancel())
    modalSettled.value = true
  })
}
function openPeek(item: MoseItem, e?: Event) {
  captureOrigin(e)
  modalMode.value = 'peek'; modalTab.value = 'prompt'; randomItem.value = item; randomCopied.value = false; mcpConnectOpen.value = false; void loadTones(item)
  modalClosing.value = false; modalSettled.value = false; if (!randomOpen.value) { modalEntering.value = !reducedMotion(); randomOpen.value = true; document.body.style.overflow = 'hidden'; document.documentElement.style.overflow = 'hidden'; void flipIn() }
  void mountRandom()
}
function peekStep(dir: number) {
  const list = filtered.value.length ? filtered.value : items.value
  if (!randomItem.value || list.length < 2) return
  const idx = list.findIndex(i => i.slug === randomItem.value!.slug)
  randomItem.value = list[(idx + dir + list.length) % list.length]; randomCopied.value = false; mcpConnectOpen.value = false; void loadTones(randomItem.value); void mountRandom()
}
function randomPick(e?: Event) {
  if (!randomOpen.value) captureOrigin(e)
  modalMode.value = 'random'
  const pool = current.value ? items.value : (filtered.value.length ? filtered.value : items.value)
  const choices = pool.filter(i => i.slug !== lastPick)
  const item = (choices.length ? choices : pool)[Math.floor(Math.random() * (choices.length ? choices.length : pool.length))]
  if (!item) return
  lastPick = item.slug; modalTab.value = 'prompt'; randomItem.value = item; randomCopied.value = false; mcpConnectOpen.value = false; void loadTones(item)
  modalClosing.value = false; modalSettled.value = false; if (!randomOpen.value) { modalEntering.value = !reducedMotion(); randomOpen.value = true; document.body.style.overflow = 'hidden'; document.documentElement.style.overflow = 'hidden'; void flipIn() }
  void mountRandom()
}
function closeRandom(instant = false) {
  if (!randomOpen.value || modalClosing.value) return
  const finish = () => { mcpConnectOpen.value = false; randomOpen.value = false; randomLoading.value = false; modalFull.value = false; modalClosing.value = false; randomHost.value?.replaceChildren(); document.body.style.overflow = ''; document.documentElement.style.overflow = '' }
  if (instant || matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return }
  modalClosing.value = true
  const preview = previewEl.value, info = infoEl.value, backdrop = backdropEl.value
  const thumb = randomItem.value ? document.querySelector<HTMLElement>(`.mose-thumb[data-slug="${randomItem.value.slug}"]`) : null
  const cr = thumb?.getBoundingClientRect()
  const o = cr && cr.width ? { x: cr.left, y: cr.top, w: cr.width, h: cr.height } : modalOrigin.value
  if (preview && info) {
    const mobile = matchMedia('(max-width: 900px)').matches
    // 遮罩独立淡出，列表逐渐清晰
    backdrop?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: FLIP_EASE, fill: 'forwards' })
    preview.querySelectorAll('.mose-stage-tools,.mose-hint').forEach(el => el.animate(
      [{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: FLIP_EASE, fill: 'forwards' }))
    if (o) {
      // 左卡缩回原卡片缩略图位置/尺寸，组件本体反向缩放保持原尺寸
      const r = preview.getBoundingClientRect()
      const sx = Math.max(o.w / r.width, .04), sy = Math.max(o.h / r.height, .04)
      const endRadius = mobile ? 22 : 28
      preview.animate([
        { transform: 'none', transformOrigin: '0 0', opacity: 1, offset: 0 },
        { opacity: 1, offset: .82 },
        { transform: `translate(${o.x - r.left}px,${o.y - r.top}px) scale(${sx},${sy})`, transformOrigin: '0 0', opacity: 0, offset: 1 },
      ], { duration: 380, easing: FLIP_EASE, fill: 'forwards' })
      // 组件随预览框一起缩回卡片尺寸，不做反向缩放（见 flipIn 过冲修复）
    } else {
      preview.animate([
        { transform: 'none', opacity: 1 },
        { transform: 'translateY(24px) scale(.98)', opacity: 0 },
      ], { duration: 340, easing: FLIP_EASE, fill: 'forwards' })
    }
    // 右栏慢慢消失（9a120d3 定版，勿改回同速）：不跟左卡同速。左卡 380ms
    // 缩回原卡，右栏用 480ms 分段淡出（前段几乎不透明、后段才溶掉）
    // + 小幅右移 + 轻微失焦，中间帧右栏仍残留在右缘半透明。
    const slide = (px: number) => mobile ? `translateY(${px}px)` : `translateX(${px}px)`
    info.animate([
      { transform: 'none', transformOrigin: '100% 50%', opacity: 1, filter: 'blur(0px)', offset: 0 },
      { transform: slide(5), transformOrigin: '100% 50%', opacity: .88, filter: 'blur(0px)', offset: .35 },
      { transform: slide(13), transformOrigin: '100% 50%', opacity: .48, filter: 'blur(2px)', offset: .7 },
      { transform: slide(22), transformOrigin: '100% 50%', opacity: 0, filter: 'blur(5px)', offset: 1 },
    ], { duration: 480, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'forwards' })
    setTimeout(finish, 480)
  } else setTimeout(finish, 480)
}
async function copyRandomPrompt() {
  if (!randomItem.value) return
  const isMcp = modalTab.value === 'mcp'
  try { await navigator.clipboard.writeText(isMcp ? modalMcpConfig.value : promptOf(randomItem.value)); randomCopied.value = true; showToast(isMcp ? '已复制 MCP 指令' : '已复制 AI 提示词'); setTimeout(() => randomCopied.value = false, 1600) } catch { randomCopied.value = false }
}
function viewRandomDetail() {
  if (!randomItem.value) return
  const slug = randomItem.value.slug; closeRandom(true); void router.push('/interaction/' + slug)
}
const randomItem = ref<MoseItem>(); const randomOpen = ref(false); const randomLoading = ref(false); const randomHost = ref<HTMLElement>(); const randomCopied = ref(false)
const pupils = ref<SVGGElement>(); const sprite = ref<SVGSVGElement>()
function followEyes(e: PointerEvent) {
  if (!pupils.value || !sprite.value || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const b = sprite.value.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2
  const dist = Math.max(65, Math.hypot(x, y))
  pupils.value.style.transform = `translate(${x * 2.4 / dist}px,${y * 2.6 / dist}px)`
}
watch(current, i => { tab.value = 'prompt'; mode.value = 'html'; stageFull.value = false; stageSwap.value = false; if (i) document.title = i.zh + ' · 交互组件 · SUASM'; void mount(); if (i) void loadSource() })
watch([query, group], () => { visibleCount.value = 24 })
watch(sentinel, el => {
  sentinelObserver?.disconnect()
  if (!el) return
  sentinelObserver = new IntersectionObserver(entries => {
    // 提前 1200px、小批 12 个追加：把建卡/加载海报的活摊到滑到之前，
    // 避免滚到跟前才一次塞 24 张卡造成长任务卡顿
    if (entries.some(e => e.isIntersecting) && visibleCount.value < filtered.value.length) visibleCount.value += 12
  }, { rootMargin: '1200px' })
  sentinelObserver.observe(el)
})
onBeforeUnmount(() => { mountSeq++; randomSeq++; host.value?.replaceChildren(); randomHost.value?.replaceChildren(); sentinelObserver?.disconnect(); clearTimeout(toastTimer); document.body.style.overflow = ''; window.removeEventListener('keydown', onKeydown); window.removeEventListener('resize', onWindowResize); document.removeEventListener('pointerdown', closeMenus) })
onMounted(async () => {
  window.addEventListener('resize', onWindowResize, { passive: true })
  try {
    const res = await fetch('/mose/catalog.json?v=20261229a'); if (!res.ok) throw new Error(String(res.status))
    items.value = await res.json(); void mount()
    window.addEventListener('keydown', onKeydown); document.addEventListener('pointerdown', closeMenus)
    if (!current.value) { try { const raw = sessionStorage.getItem('suasm:mose-return'); sessionStorage.removeItem('suasm:mose-return'); const back = JSON.parse(raw || 'null'); if (back) requestAnimationFrame(() => scrollTo(0, back.y || 0)) } catch {} }
  } catch { loadError.value = '组件目录加载失败，请刷新重试。' }
})
</script>

<template>
  <div :class="[props.embedded ? 'mose-zone mose-embedded' : 'mose-zone mose-wide', { 'mose-listing': !current }]">
    <!-- 列表：嵌在本站框架内的组件专区 -->
    <template v-if="!current">
      <header v-if="!props.embedded" class="mose-page-head">
        <SectionTabs active="interaction" />
        <h1>交互组件</h1>
        <p>在这里体验液态玻璃交互，点开任意组件查看演示、AI 提示词与 MCP 用法。</p>
      </header>
      <div class="mose-tools mose-topbar" @pointermove="followEyes" @pointerleave="pupils && (pupils.style.transform = '')">
        <div class="mose-top-row">
          <div class="mose-category-tabs" role="tablist" aria-label="交互组件分类">
            <button v-for="g in groups" :key="g" role="tab" :aria-selected="group === g" :class="{ on: group === g }" @click="pickGroup(g, $event)">{{ g }}</button>
          </div>
          <GlassSearch v-model="query" :layers="searchLayers" label="按名称筛选组件" placeholder="按名称筛选" empty="没有找到匹配的组件" class="mose-catalog-search" :on-action="item => openBySlug(item.value)" />
        </div>
        <div class="mose-top-row mose-top-sub">
          <div class="mose-filter-wrap">
            <button class="mose-filter-btn" :class="{ on: likesOnly || !!origin }" :aria-expanded="filterOpen" @click="filterOpen = !filterOpen; sortOpen = false"><svg class="mose-filter-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/></svg> 筛选</button>
            <div v-if="filterOpen" class="mose-filter-pop">
              <label>灵感来源<select v-model="origin"><option value="">全部系列</option><option value="Mose">Mose</option><option v-for="o in origins" :key="o" :value="o">{{ o }}</option></select></label>
              <label class="mose-check"><input v-model="likesOnly" type="checkbox" /> 只看我喜欢的</label>
              <button @click="resetFilters">恢复默认</button>
            </div>
          </div>
          <div class="mose-sort-wrap">
            <button class="mose-sort-btn" :aria-expanded="sortOpen" aria-label="浏览顺序" @click="sortOpen = !sortOpen; filterOpen = false">{{ sortOptions.find(o => o.value === sort)?.label }}<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
            <div v-if="sortOpen" class="mose-sort-pop" role="menu">
              <button v-for="o in sortOptions" :key="o.value" :class="{ on: sort === o.value }" @click="sort = o.value; sortOpen = false">{{ o.label }}<Check v-if="sort === o.value" :size="14" /></button>
            </div>
          </div>
          <div class="mose-browse-actions">
            <button :class="{ on: savedOnly }" @click="savedOnly = !savedOnly; likesOnly = false"><Bookmark :size="15" /> 收藏夹<small v-if="saves.size">{{ saves.size }}</small></button>
            <button :class="{ on: likesOnly }" @click="likesOnly = !likesOnly; savedOnly = false"><Heart :size="15" /> 我的喜欢</button>
            <button :disabled="downloading" @click="downloadItems(items, 'Motion-Kit-Components.zip')"><Download :size="15" /> {{ downloading ? '打包中…' : '下载全部' }}</button>
          </div>
          <button class="mose-random mose-random-small" @click="randomPick">随机体验
          <svg ref="sprite" class="mose-sprite" viewBox="0 0 52 58" aria-hidden="true" fill="none" stroke="#141414" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <g><path d="M22 36q3 9-2 13m11-13q-1 9 5 12" /><path d="M20 47c-10-1-12 6-5 6h6zM35 47l-1 6h8c4-1 2-7-7-6Z" fill="#ffdc45" /></g>
            <path d="M10 28Q6 31 3 23M40 28q8 0 9-9" />
            <path d="M13 18C6 9 17 5 21 12c1-14 14-12 12 2 12-7 16 5 7 9 11 4 5 14-2 13-3 9-11 8-13 4-7 6-14 0-13-5-8-1-10-13 1-17Z" fill="#171718" />
            <g fill="white" stroke="none"><ellipse cx="21" cy="25" rx="6" ry="7.7" /><ellipse cx="32" cy="24" rx="5.8" ry="7.7" /></g>
            <g ref="pupils" class="mose-pupils" fill="#131314" stroke="none"><ellipse cx="20" cy="26" rx="2.5" ry="3.6" /><ellipse cx="31" cy="25" rx="2.5" ry="3.6" /></g>
            <path d="M24 35q3 2 6-1" stroke="white" stroke-width="1.6" />
          </svg>
          </button>
        </div>
      </div>
      <p v-if="loadError" role="status">{{ loadError }}</p>
      <div class="mose-grid">
        <!-- 不用 touchstart 预加载：手指落下开始滑动就解析组件 JS 会卡滚动，点开时再加载 -->
        <article v-for="i in visible" :key="i.slug" class="mose-card" @pointerenter="preload(i)" @focusin="preload(i)" @click="openCard(i, $event)">
          <div class="mose-thumb" :data-slug="i.slug">
            <a :href="'/interaction/' + i.slug" :aria-label="i.zh + ' · ' + i.title" @click.prevent="rememberCard(i); openPeek(i, $event)">
              <MoseLiveThumb :slug="i.slug" :example="exampleOf(i)" :alt="i.zh" />
              <span v-if="isFresh(i)" class="mose-fresh">新</span>
            </a>
            <button class="mose-expand" title="放大体验" :aria-label="'放大体验 ' + i.zh" @click="openPeek(i, $event)"><svg data-kubai="Expand" aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M10.5 10.5L4 4M4 9.657L4 4L9.657 4" data-part="a1"/><path d="M13.5 13.5L20 20M20 14.343L20 20L14.343 20" data-part="a2"/></svg></button>
          </div>
          <div class="mose-meta">
            <div><a :href="'/interaction/' + i.slug" @click.prevent="openPeek(i, $event)">{{ i.zh }}</a><small>{{ i.group }}</small></div>
            <button class="mose-like" :aria-label="'喜欢 ' + i.zh" :aria-pressed="likes.has(i.slug)" :title="likes.has(i.slug) ? '取消喜欢' : '喜欢'" :class="{ on: likes.has(i.slug) }" @click="toggleLike(i)"><Heart :size="18" :stroke-width="1.85" /></button>
            <button class="mose-bookmark" :aria-label="(saves.has(i.slug) ? '取消收藏 ' : '收藏 ') + i.zh" :aria-pressed="saves.has(i.slug)" :title="(saves.has(i.slug) ? '取消收藏 ' : '收藏 ') + i.zh" :class="{ on: saves.has(i.slug) }" @click="toggleSave(i)"><Bookmark :size="18" :stroke-width="1.85" /></button>
          </div>
        </article>
      </div>
      <div v-if="visibleCount < filtered.length" ref="sentinel" class="mose-sentinel" role="status">已显示 {{ visible.length }} / {{ filtered.length }}，继续下滑加载</div>
      <div v-if="items.length && !filtered.length" class="mose-empty" role="status"><LayoutGrid :size="28" /><p>{{ savedOnly && !saves.size ? '收藏组件后，就能在这里快速找到它们。' : '没有符合条件的组件。' }}</p><button @click="resetFilters">{{ savedOnly && !saves.size ? '浏览组件库' : '清空筛选' }}</button></div>
      <footer class="mose-endline"><span>交互组件 <b>·</b> {{ filtered.length }} 个组件</span><button @click="toTop">回到顶部 <ArrowUp :size="15" /></button></footer>
    </template>

    <!-- 详情：同一框架内左选右看 -->
    <template v-else>
      <div class="mose-detail" :class="{ collapsed }">
        <aside v-if="!collapsed" class="mose-side">
          <div class="mose-side-head"><strong>交互</strong><button title="折叠目录" aria-label="折叠目录" @click="collapsed = true"><PanelLeft :size="17" /></button></div>
          <label class="mose-search"><Search :size="16" /><input v-model="sideQuery" type="search" placeholder="搜索组件" aria-label="搜索组件" /></label>
          <nav>
            <template v-for="{ g, list } in sideGroups" :key="g">
              <h2><svg class="mose-cat-ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><component :is="tag" v-for="([tag, attrs], j) in categoryIconPaths[g]" :key="j" v-bind="attrs" /></svg>{{ g }}<span>{{ list.length }}</span></h2>
              <RouterLink v-for="i in list" :key="i.slug" :to="'/interaction/' + i.slug" :class="{ on: i.slug === current.slug }" :title="i.title" @pointerenter="preload(i)">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><component :is="tag" v-for="([tag, attrs], j) in iconOf(i)" :key="j" v-bind="attrs" /></svg>{{ i.zh }}
              </RouterLink>
            </template>
            <div v-if="!sideGroups.length" class="mose-side-empty">未找到匹配的组件<button @click="sideQuery = ''">清除搜索</button></div>
          </nav>
          <button class="mose-side-download" :disabled="downloading" @click="downloadItems(items, 'Motion-Kit-Components.zip')"><PackageOpen :size="17" /><span>下载全部组件</span><small>{{ items.length }}</small><ArrowDownToLine :size="15" /></button>
        </aside>
        <section class="mose-main">
          <button v-if="collapsed" class="mose-back" @click="collapsed = false"><PanelLeft :size="15" /> 展开组件列表</button>
          <div class="mose-intro">
            <div>
              <div class="mose-title-row">
                <h1>{{ current.zh }} <small class="mose-title-en">{{ current.title }}</small></h1>
                <button class="mose-bookmark mose-detail-mark" :aria-label="(saves.has(current.slug) ? '取消收藏 ' : '收藏 ') + current.zh" :aria-pressed="saves.has(current.slug)" :title="(saves.has(current.slug) ? '取消收藏 ' : '收藏 ') + current.zh" :class="{ on: saves.has(current.slug) }" @click="toggleSave(current)"><Bookmark :size="21" :stroke-width="1.85" /></button>
              </div>
              <p class="mose-desc">{{ current.desc }}</p>
            </div>
            <div class="mose-intro-actions" @pointermove="followEyes" @pointerleave="pupils && (pupils.style.transform = '')">
              <button class="mose-random mose-random-small" @click="randomPick">随机体验
            <svg ref="sprite" class="mose-sprite" viewBox="0 0 52 58" aria-hidden="true" fill="none" stroke="#141414" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <g><path d="M22 36q3 9-2 13m11-13q-1 9 5 12" /><path d="M20 47c-10-1-12 6-5 6h6zM35 47l-1 6h8c4-1 2-7-7-6Z" fill="#ffdc45" /></g>
              <path d="M10 28Q6 31 3 23M40 28q8 0 9-9" />
              <path d="M13 18C6 9 17 5 21 12c1-14 14-12 12 2 12-7 16 5 7 9 11 4 5 14-2 13-3 9-11 8-13 4-7 6-14 0-13-5-8-1-10-13 1-17Z" fill="#171718" />
              <g fill="white" stroke="none"><ellipse cx="21" cy="25" rx="6" ry="7.7" /><ellipse cx="32" cy="24" rx="5.8" ry="7.7" /></g>
              <g ref="pupils" class="mose-pupils" fill="#131314" stroke="none"><ellipse cx="20" cy="26" rx="2.5" ry="3.6" /><ellipse cx="31" cy="25" rx="2.5" ry="3.6" /></g>
              <path d="M24 35q3 2 6-1" stroke="white" stroke-width="1.6" />
            </svg>
          </button>
              <div class="mose-pages">
                <button title="上一个组件" aria-label="上一个组件" @click="stepDetail(-1)"><ChevronLeft :size="18" /></button>
                <button title="下一个组件" aria-label="下一个组件" @click="stepDetail(1)"><ChevronRight :size="18" /></button>
              </div>
              <div class="mose-pages">
                <button aria-label="回到交互组件网格" title="网格" @click="router.push('/interaction')"><LayoutGrid :size="17" /></button>
                <button :disabled="downloading" title="下载组件" aria-label="下载组件" @click="downloadItems([current], current.slug + '.zip')"><Download :size="17" /></button>
              </div>
            </div>
          </div>
          <div ref="stage" class="mose-stage" :class="{ swap: stageSwap, full: stageFull, ...stageClass(current) }" :data-widget="current.slug" tabindex="-1" aria-label="交互预览">
            <div class="mose-stage-tools">
              <button :class="{ custom: !!custom[current.slug] }" title="调整参数" aria-label="调整参数" @click="openParams()"><SlidersHorizontal :size="17" /></button>
              <button title="复位组件" aria-label="复位组件" @click="resetStage"><RotateCcw :size="17" /></button>
              <button title="切换预览背景" aria-label="切换预览背景" @click="stageSwap = !stageSwap"><Contrast :size="17" /></button>
              <button :title="stageFull ? '退出放大 (Esc)' : '放大预览'" :aria-label="stageFull ? '退出放大' : '放大预览'" @click="fullscreen"><Minimize v-if="stageFull" :size="17" /><Maximize v-else :size="17" /></button>
            </div>
            <div v-if="stageLoading" class="mose-skeleton" role="status" aria-label="组件加载中"><span /><p>组件加载中…</p></div>
            <div ref="host" class="mose-host" />
            <p class="mose-hint"><MousePointer2 :size="14" />{{ hintZh(current.hint).replace(/。$/, '') }}</p>
          </div>
          <div class="mose-panel">
            <div class="mose-tabs" role="tablist" aria-label="文档类型">
              <button :class="{ on: tab === 'usage' }" role="tab" :aria-selected="tab === 'usage'" @click="tab = 'usage'"><BookOpen :size="16" />用法</button>
              <button :class="{ on: tab === 'source' }" role="tab" :aria-selected="tab === 'source'" @click="tab = 'source'"><CodeXml :size="16" />源码</button>
              <button :class="{ on: tab === 'prompt' }" role="tab" :aria-selected="tab === 'prompt'" @click="tab = 'prompt'"><Sparkles :size="16" />AI 提示词</button>
              <button :class="{ on: tab === 'mcp' }" role="tab" :aria-selected="tab === 'mcp'" @click="tab = 'mcp'">MCP</button>
              <button :class="{ on: tab === 'api' }" role="tab" :aria-selected="tab === 'api'" @click="tab = 'api'"><Braces :size="16" />说明</button>
              <div v-if="tab === 'usage' || tab === 'source'" class="mose-langs">
                <button :class="{ on: mode === 'html' }" @click="mode = 'html'">{{ tab === 'source' ? 'JS' : 'HTML' }}</button>
                <button :class="{ on: mode === 'react' }" @click="mode = 'react'">React</button>
              </div>
              <button v-if="tab !== 'api'" class="mose-copy" :title="tab === 'prompt' ? '复制 AI 提示词' : '复制完整代码'" @click="copyText"><Check v-if="copied === tab" :size="15" /><Copy v-else :size="15" /> {{ copied === tab ? '已复制' : tab === 'prompt' ? '复制 AI 提示词' : '复制' }}</button>
            </div>
            <div v-if="tab === 'prompt'" class="mose-prompt"><p v-for="(line, j) in tabText.split('\n')" :key="j">{{ line }}</p></div>
            <pre v-else-if="tab !== 'api'" class="mose-code"><code v-html="highlighted" /></pre>
            <div v-else class="mose-api">
              <h3>属性</h3>
              <table><thead><tr><th>名称</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead>
              <tbody><tr v-for="r in current.props" :key="r[0]"><td v-for="(c, j) in r" :key="j">{{ j === 1 ? typeZh(c) : c }}</td></tr></tbody></table>
              <h3>事件</h3>
              <table><thead><tr><th>事件名</th><th>回调数据</th></tr></thead>
              <tbody><tr v-for="r in current.events" :key="r[0]"><td v-for="(c, j) in r" :key="j">{{ c }}</td></tr></tbody></table>
            </div>
            <p class="mose-note">{{ tabNote }}</p>
          </div>
        </section>
      </div>
    </template>
    <div v-if="paramsOpen && paramItem" class="mose-modal-overlay mose-params-overlay" role="dialog" aria-modal="true" :aria-label="paramItem.zh + ' 参数'" @click.self="paramsOpen = false">
      <form class="mose-params" @submit.prevent="applyParams">
        <header><h2>{{ paramItem.zh }} 参数</h2><button type="button" aria-label="关闭参数设置" @click="paramsOpen = false"><X :size="18" /></button></header>
        <div class="mose-fields">
          <label v-for="[k, type, initial, help] in paramItem.props" :key="k"><strong>{{ k }}</strong><small>{{ help }}</small>
            <select v-if="type === 'boolean' || initial === 'true' || initial === 'false'" v-model="paramValues[k]"><option value="true">true</option><option value="false">false</option></select>
            <textarea v-else-if="type === 'JSON'" v-model="paramValues[k]" rows="3" :placeholder="initial || 'JSON'" />
            <input v-else v-model="paramValues[k]" :type="type === 'number' ? 'number' : k === 'date' ? 'date' : 'text'" :placeholder="initial || '选填'" />
          </label>
        </div>
        <footer><button type="button" @click="restoreParams"><RotateCcw :size="15" />恢复示例值</button><button type="submit" class="mose-apply">应用参数</button></footer>
      </form>
    </div>
    <div v-if="randomOpen && randomItem" class="mose-modal-overlay mose-dual-overlay" :class="{ closing: modalClosing, entering: modalEntering, settled: modalSettled }" role="dialog" aria-modal="true" :aria-label="randomItem.zh + ' ' + randomItem.title" @click.self="closeRandom()">
      <div ref="backdropEl" class="mose-dual-backdrop" aria-hidden="true"></div>
      <div ref="dualEl" class="mose-dual" :class="{ full: modalFull }">
        <section ref="previewEl" class="mose-dual-preview" :class="{ full: modalFull }">
          <div :key="randomItem.slug" class="mose-modal-stage" :class="{ swap: modalSwap, ...stageClass(randomItem) }" :data-widget="randomItem.slug">
            <div class="mose-stage-tools">
              <button v-if="randomItem.props.length" :class="{ custom: !!custom[randomItem.slug] }" title="调整参数" aria-label="调整参数" @click="openParams(randomItem)"><SlidersHorizontal :size="19" /></button>
              <button title="复位组件" aria-label="复位组件" @click="resetModalStage"><RotateCcw :size="19" /></button>
              <button title="切换预览背景" aria-label="切换预览背景" @click="modalSwap = !modalSwap"><Contrast :size="19" /></button>
              <button :title="modalFull ? '退出放大 (Esc)' : '放大预览'" :aria-label="modalFull ? '退出放大' : '放大预览'" @click="modalFull = !modalFull"><Minimize v-if="modalFull" :size="19" /><Maximize v-else :size="19" /></button>
            </div>
            <div v-if="randomLoading" class="mose-skeleton" role="status" aria-label="组件加载中"><span /><p>组件加载中…</p></div>
            <div ref="randomHost" class="mose-host" />
            <p class="mose-hint"><MousePointer2 :size="14" />{{ hintZh(randomItem.hint).replace(/。$/, '') }}</p>
          </div>
        </section>
        <aside ref="infoEl" class="mose-dual-info">
          <div class="mose-dual-top">
            <div class="mose-dual-marks">
              <button class="mose-bookmark mose-detail-mark" :aria-label="(saves.has(randomItem.slug) ? '取消收藏 ' : '收藏 ') + randomItem.zh" :aria-pressed="saves.has(randomItem.slug)" :title="(saves.has(randomItem.slug) ? '取消收藏 ' : '收藏 ') + randomItem.zh" :class="{ on: saves.has(randomItem.slug) }" @click="toggleSave(randomItem)"><Bookmark :size="20" :stroke-width="1.85" /></button><span class="mose-dual-save-count">{{ saves.has(randomItem.slug) ? 1 : 0 }}</span>
            </div>
            <div class="mose-dual-nav">
              <button title="上一个组件" aria-label="上一个组件" @click="peekStep(-1)"><ChevronLeft :size="18" /></button>
              <button title="下一个组件" aria-label="下一个组件" @click="peekStep(1)"><ChevronRight :size="18" /></button>
              <button title="关闭" aria-label="关闭" @click="closeRandom()"><X :size="18" /></button>
            </div>
          </div>
          <span class="mose-dual-group">{{ randomItem.group }}</span>
          <h2>{{ randomItem.zh }} <small>{{ randomItem.title }}</small></h2>
          <div class="mose-dual-tabs" role="tablist" aria-label="交付方式">
            <span class="mose-dual-tab-indicator" aria-hidden="true" :style="{ transform: `translateX(calc(${modalTab === 'prompt' ? 0 : modalTab === 'mcp' ? 1 : 2} * (100% + 2px)))` }"></span>
            <button role="tab" :aria-selected="modalTab === 'prompt'" :class="{ on: modalTab === 'prompt' }" @click="modalTab = 'prompt'">AI 提示词</button>
            <button role="tab" :aria-selected="modalTab === 'mcp'" :class="{ on: modalTab === 'mcp' }" @click="modalTab = 'mcp'">MCP</button>
            <button role="tab" :aria-selected="modalTab === 'scene'" :class="{ on: modalTab === 'scene' }" @click="modalTab = 'scene'">使用场景</button>
          </div>
          <div class="mose-dual-body" :key="randomItem.slug + modalTab">
            <template v-if="modalTab === 'prompt'">
              <h3><span>01</span>设计目标</h3><p>{{ randomItem.desc }}</p>
              <h3><span>02</span>基础与布局</h3>
              <p>使用原生 HTML、CSS 和 JavaScript，注册 <code>motion-{{ randomItem.slug }}</code>，通过开放式 Shadow DOM 隔离局部样式。以宿主宽度控制布局，320px 宽屏幕也要保留完整操作区域。</p>
              <p>从以下色值提取局部 CSS 变量，区分背景、前景和强调色。</p>
              <pre class="mose-dual-code mose-tone-code">:host {
  --tone-1: {{ modalTones[0] }};
  --tone-2: {{ modalTones[1] }};
  --tone-3: {{ modalTones[2] }};
  --tone-4: {{ modalTones[3] }};
}</pre>
              <h3><span>03</span>交互与状态</h3><p>{{ hintZh(randomItem.hint) }}</p>
              <h3><span>04</span>动画与反馈</h3>
              <p v-for="(line, j) in promptOf(randomItem).split('\n\n')[0].split('\n').filter(Boolean)" :key="j">{{ line }}</p>
              <h3><span>05</span>可配置参数</h3>
              <template v-if="randomItem.props.length"><p v-for="pr in randomItem.props" :key="pr[0]"><code>{{ pr[0] }}</code> {{ pr[3] }}<template v-if="pr[2]">（默认 {{ pr[2] }}）</template></p></template>
              <p v-else>无可配置参数，放入页面即可使用。</p>
              <h3><span>06</span>事件与资源</h3>
              <template v-if="randomItem.events.length"><p v-for="ev in randomItem.events" :key="ev[0]"><code>{{ ev[0] }}</code> {{ ev[1] }}</p></template>
              <p v-else>不派发自定义事件，状态在组件内部完成。</p>
              <h3><span>07</span>集成与验收</h3>
              <pre class="mose-dual-code">{{ exampleOf(randomItem) }}</pre>
              <p v-for="(line, j) in promptOf(randomItem).split('\n\n').slice(1).filter(Boolean)" :key="'rest' + j">{{ line }}</p>
              <p>在窄屏、触屏、键盘与减少动态效果偏好下逐项验收，确认无横向溢出、焦点可见。</p>
            </template>
            <template v-else-if="modalTab === 'mcp'">
              <h3 class="mose-mcp-h">MCP 服务器</h3>
              <p>把这个组件作为远程 MCP 服务器接入你的 AI 工具，AI 可以读取它的实现提示词与使用说明。</p>
              <pre class="mose-dual-code mose-mcp-endpoint">{{ mcpEndpoint }}</pre>
              <button class="mose-mcp-connect" @click="openMcpConnect">连接 MCP</button>
              <h3 class="mose-mcp-h">它会提供什么</h3>
              <div class="mose-mcp-tools">
                <p><code>get_component</code><span>获取组件的完整实现提示词</span></p>
                <p><code>get_prompt</code><span>获取可直接粘贴的 AI 提示词</span></p>
                <p><code>get_usage</code><span>获取使用场景与集成说明</span></p>
              </div>
              <h3 class="mose-mcp-h">适合谁</h3>
              <p>在 Cursor、Claude Code 等 AI 工具里开发，想让 AI 直接按规范生成这个组件的人。</p>
            </template>
            <template v-else>
              <h3><span>01</span>产品界面</h3>
              <p>{{ randomItem.desc }}</p>
              <h3><span>02</span>怎么操作</h3>
              <p>{{ hintZh(randomItem.hint) }}</p>
              <h3><span>03</span>动效原型</h3>
              <p>{{ randomItem.group }}<template v-if="randomItem.props.length"> · 可调参数 {{ randomItem.props.length }} 个</template><template v-if="randomItem.events.length"> · 事件 {{ randomItem.events.map(e => e[0]).join('、') }}</template>。先复制 AI 提示词或连接 MCP，让 AI 按规范生成，再对照左侧预览验收。</p>
              <p class="mose-dual-note">提示词与 MCP 是交付方式；需要源码、用法与参数说明时，打开完整详情页查看。</p>
            </template>
          </div>
          <div class="mose-dual-foot">
            <button class="mose-dual-cta" @click="copyRandomPrompt"><Check v-if="randomCopied" :size="16" /><Copy v-else :size="16" /> {{ randomCopied ? '已复制' : modalTab === 'mcp' ? '复制 MCP 指令' : '复制 AI 提示词' }}</button>
            <div class="mose-dual-sub">
              <button v-if="modalMode === 'random'" @click="randomPick"><Shuffle :size="15" /> 换一个随机</button>
              <button @click="viewRandomDetail">查看完整详情</button>
            </div>
          </div>
        </aside>
      </div>
    </div>
    <div v-if="mcpConnectOpen && randomItem" class="mose-mcp-overlay" :class="{ closing: mcpClosing }" role="dialog" aria-modal="true" :aria-label="'连接 ' + randomItem.title + ' MCP'" @click.self="closeMcpConnect">
      <div class="mose-mcp-card">
        <button class="mose-mcp-close" title="关闭" aria-label="关闭" @click="closeMcpConnect"><X :size="17" /></button>
        <h2>连接 {{ randomItem.title }} MCP</h2>
        <p>在 AI 工具的 MCP 设置中添加远程服务器，选择 Streamable HTTP，填入下方地址。</p>
        <div class="mose-mcp-address">
          <span>{{ mcpEndpoint }}</span>
          <button @click="copyMcpAddress"><Check v-if="mcpAddrCopied" :size="14" />{{ mcpAddrCopied ? '已复制' : '复制地址' }}</button>
        </div>
        <h3>连接后就可以这样问</h3>
        <p>调用 get_component，将 {{ randomItem.title }} 加到我的页面。</p>
        <p class="mose-mcp-note">此地址仅可读取当前组件，无需登录。</p>
      </div>
    </div>
    <div class="mose-toast" :class="{ show: toastShow }" role="status" aria-live="polite">{{ toast }}</div>
    <p class="mose-credit">Mose 组件 © 2026 Motion Kit contributors，<a href="/mose/LICENSE-Mose.txt">MIT 许可证</a> · <a href="/mose/NOTICES.txt">素材说明</a></p>
  </div>
</template>

<style scoped>
.mose-zone{--glass:color-mix(in srgb,var(--panel) 58%,transparent);--glass-line:color-mix(in srgb,var(--ink) 14%,transparent);--glass-hi:inset 0 1px 0 rgb(255 255 255/.55),inset 0 -1px 0 rgb(255 255 255/.14),0 18px 44px rgb(30 50 90/.10)}
:root.dark .mose-zone{--glass:color-mix(in srgb,var(--panel) 52%,transparent);--glass-hi:inset 0 1px 0 rgb(255 255 255/.22),inset 0 -1px 0 rgb(255 255 255/.06),0 18px 44px rgb(0 0 0/.35)}
.mose-zone{padding:36px 0 56px}.mose-wide{width:min(1452px,93vw);margin-inline:auto}.mose-embedded{padding:6px 0 8px}
.mose-random{position:relative;flex:none;height:46px;padding:0 26px;border-radius:999px;border:1px solid var(--glass-line);background:linear-gradient(145deg,color-mix(in srgb,#fff 38%,transparent),transparent 45%),var(--glass);backdrop-filter:blur(18px) saturate(1.8);box-shadow:var(--glass-hi);color:var(--ink);font-size:15px;cursor:pointer;margin:0 14px 6px 0}
.mose-sprite{width:40px;height:45px;position:absolute;right:-12px;top:-32px;rotate:11deg;transform-origin:50% 90%;pointer-events:none;transition:rotate .4s}
.mose-pupils{transition:transform .16s linear}
.mose-random:hover .mose-sprite{rotate:-6deg;animation:mose-bounce .55s}
@keyframes mose-bounce{0%,100%{translate:0 0}40%{translate:0 -10px}75%{translate:0 2px}}
@media(prefers-reduced-motion:reduce){.mose-sprite,.mose-pupils{transition:none}.mose-random:hover .mose-sprite{animation:none;rotate:11deg}}
.mose-listing{padding-top:20px}
.mose-page-head{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px 16px;margin:0 0 16px;min-height:44px}
.mose-page-head h1{margin:0;font-size:30px;line-height:1.15;font-weight:760;letter-spacing:-.02em;color:var(--ink)}
.mose-page-head p{margin:0;font-size:14.5px;line-height:1.5;color:var(--quiet)}
.mose-topbar{margin:0 0 20px;display:grid;gap:12px}
.mose-top-row{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
.mose-category-tabs{display:flex;gap:8px;max-width:100%;overflow-x:auto;scrollbar-width:none;padding:2px}
.mose-category-tabs button{display:inline-flex;align-items:center;gap:7px;height:35px;padding:0 15px;border:1px solid var(--line-strong);border-radius:999px;background:transparent;color:var(--quiet);font-size:13.5px;font-weight:560;white-space:nowrap;cursor:pointer;transition:background-color .16s ease,color .16s ease,border-color .16s ease,transform .16s ease}
.mose-category-tabs button:hover{border-color:var(--ink);color:var(--ink)}
.mose-category-tabs button:active{transform:scale(.96)}
.mose-category-tabs button.on{background:var(--ink);border-color:var(--ink);color:var(--panel)}
@media(prefers-reduced-motion:reduce){.mose-category-tabs button{transition:none}.mose-category-tabs button:active{transform:none}}
.mose-side h2{display:flex;align-items:center;gap:8px}
.mose-category-tabs::-webkit-scrollbar{display:none}
.mose-catalog-search{width:240px;flex:none;margin-left:auto}
.mose-top-sub{justify-content:flex-start;padding-top:14px}
.mose-topbar .mose-browse-actions{margin-left:auto}
.mose-topbar .mose-random{margin:0 10px 0 0}
.mose-search{display:flex;align-items:center;gap:8px;height:38px;box-sizing:border-box;border:1px solid var(--glass-line);border-radius:30px;padding:0 14px;background:color-mix(in srgb,var(--panel) 82%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255/.5)}
.mose-search input{border:0;outline:0;background:transparent;color:var(--ink);font-size:16px;min-width:0;width:100%}
.mose-chips{display:flex;flex-wrap:wrap;gap:8px}
.mose-chips button,.mose-tabs button{border:1px solid var(--glass-line);background:color-mix(in srgb,var(--panel) 82%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255/.5);color:var(--ink);border-radius:999px;padding:8px 14px;cursor:pointer;transition:transform .25s,background .25s}
.mose-chips button{height:35px;padding:0 14px;font-size:13.5px;border-radius:22px}
.mose-chips button:hover,.mose-tabs button:hover{transform:translateY(-1px)}
.mose-chips button span{opacity:.55;margin-left:6px;font-size:12px}
.mose-chips button.on,.mose-tabs button.on{background:var(--ink);color:var(--page)}
.mose-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.mose-card{transition:transform .22s cubic-bezier(.32,.72,0,1);position:relative;border:1px solid var(--glass-line);border-radius:28px;padding:11px;background:linear-gradient(145deg,color-mix(in srgb,#fff 34%,transparent),transparent 42%),color-mix(in srgb,var(--panel) 86%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255/.55),0 8px 24px rgb(30 50 90/.08);cursor:pointer}
/* 不用 content-visibility:auto：离屏卡按 contain-intrinsic-size 355px 占位
   （实测占位高 377），滑入视口渲染后变真实高（桌面 379、手机 321），
   每张卡显示时高度跳一截、画面像缩放一下，还伴随渲染长任务卡顿。
   列表有分批追加兜底，全量布局 137 张简单卡片成本可控。 */
.mose-thumb{position:relative;display:block;aspect-ratio:449/304;border-radius:17px;overflow:hidden;contain:layout paint;background:#eef0f3;box-shadow:inset 0 0 0 1px rgb(255 255 255/.5),inset 0 1px 0 rgb(255 255 255/.7)}
.mose-thumb::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,rgb(255 255 255/.28),transparent 38%)}
.mose-thumb a{display:block;height:100%}
.mose-thumb img{width:100%;height:100%;object-fit:contain;display:block}
.mose-expand{position:absolute;top:10px;right:10px;z-index:3;width:29px;height:29px;border:0;border-radius:30px;background:rgba(255,255,255,.96);color:#19191b;box-shadow:0 1px 4px #12131717,0 0 0 1px #17171704;display:grid;place-items:center;cursor:pointer;transition:filter .18s,scale .16s}
.mose-expand:hover{filter:brightness(.955)}
.mose-expand:active{scale:.96}
.mose-expand svg{width:15px;height:15px;stroke-width:2.2;rotate:90deg}
.mose-expand svg path{transition:translate .28s cubic-bezier(.22,.73,.19,1)}
.mose-expand:hover svg path:first-child{translate:-2px -2px}
.mose-expand:hover svg path:last-child{translate:2px 2px}
@media(prefers-reduced-motion:reduce){.mose-expand svg path{transition:none}.mose-expand:hover svg path{translate:0 0}}
.mose-peek-detail{background:var(--ink)!important;color:var(--page)!important;border-color:transparent!important}
.mose-modal-stage{animation:mose-peek-in .26s ease-out}
@keyframes mose-peek-in{0%{opacity:.12;transform:translateY(10px) scale(.965)}60%{opacity:1;transform:translateY(-2px) scale(1.006)}100%{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.mose-modal-stage{animation:none}}
.mose-meta{display:flex;align-items:flex-start;gap:8px;padding:14px 8px 4px;min-height:76px;box-sizing:border-box}
.mose-meta div{flex:1;display:grid;gap:10px}.mose-meta a{color:var(--ink);font-size:16.5px;font-weight:510;line-height:1.25;text-decoration:none}
.mose-meta small{font-size:13px;line-height:20px;opacity:.62}
.mose-meta .mose-like{position:absolute;right:61px;bottom:16px}.mose-meta .mose-bookmark{position:absolute;right:20px;bottom:16px}
/* 点赞/收藏：原项目 tileActions 37x30 胶囊、未选中灰、喜欢红 #de4351 实心、收藏黄 oklch(.88 .18 95) 实心碳色描边 */
.mose-meta button{width:37px;height:30px;flex:none;border:1px solid #595e6733;border-radius:50px;background:transparent;color:oklch(.62 .01 260);cursor:pointer;display:grid;place-items:center;transition:color .18s,border-color .18s,background .18s,scale .2s}
:root.dark .mose-meta button{border-color:#c0c7d233;color:#898992}
.mose-meta button:hover{background:var(--page);color:var(--ink)}
.mose-meta button:active,.mose-detail-mark:active{scale:.96}
.mose-like.on{color:#de4351;border-color:transparent;background:var(--page)}
.mose-like.on svg{fill:currentColor;animation:mose-heartbeat .37s cubic-bezier(.22,.73,.19,1)}
.mose-bookmark.on{color:var(--ink);border-color:transparent;background:var(--page)}
.mose-bookmark.on svg{fill:oklch(.88 .18 95);color:oklch(.16 .01 260);animation:mose-ribbon .33s cubic-bezier(.22,.73,.19,1);transform-origin:center 15%}
@keyframes mose-heartbeat{0%,100%{scale:1}42%{scale:1.23}72%{scale:.96}}
@keyframes mose-ribbon{0%{scale:1 .7}60%{scale:1 1.12}100%{scale:1}}
@media(prefers-reduced-motion:reduce){.mose-like.on svg,.mose-bookmark.on svg{animation:none}.mose-meta button:active,.mose-detail-mark:active{scale:1}}
/* 详情/弹窗标题旁标记：原项目 #save 34x34 圆、图标 21、未选中灰 */
.mose-title-row{display:flex;align-items:center;gap:10px;margin:24px 0 6px}.mose-title-row h1{margin:0}
.mose-detail-mark{width:34px;height:34px;flex:none;border:0;border-radius:50%;background:transparent;color:oklch(.62 .01 260);cursor:pointer;display:grid;place-items:center;transition:color .18s,background .18s,scale .2s}
:root.dark .mose-detail-mark{color:#898992}
.mose-detail-mark:hover{color:var(--ink);background:var(--surface)}
.mose-detail-mark.mose-like.on,.mose-detail-mark.mose-bookmark.on{background:transparent}
.mose-modal-marks{display:flex;align-items:center;gap:6px;flex:none}
/* 交互提示框：原项目 #toast 底部居中、13px、内边距 10/20、圆角 12、上浮淡入 .2s；外层本站液态玻璃材质 */
.mose-toast{position:fixed;z-index:90;bottom:30px;left:50%;transform:translate(-50%,8px);color:var(--ink);background:linear-gradient(145deg,color-mix(in srgb,#fff 30%,transparent),transparent 45%),color-mix(in srgb,var(--panel) 86%,transparent);backdrop-filter:blur(14px) saturate(1.6);border:1px solid var(--glass-line);opacity:0;transition:opacity .2s,transform .2s;pointer-events:none;font-size:13px;white-space:nowrap;padding:10px 20px;border-radius:12px;box-shadow:inset 0 1px 0 rgb(255 255 255/.5),0 8px 30px rgb(0 0 0/.13)}
.mose-toast.show{opacity:1;transform:translate(-50%,0)}
@media(prefers-reduced-motion:reduce){.mose-toast{transition:opacity .2s}}
.mose-back{display:inline-flex;gap:6px;align-items:center;border:1px solid var(--glass-line);background:linear-gradient(145deg,color-mix(in srgb,#fff 34%,transparent),transparent 45%),var(--glass);backdrop-filter:blur(14px) saturate(1.6);box-shadow:var(--glass-hi);color:var(--ink);cursor:pointer;font-size:14px;padding:8px 16px;border-radius:999px;margin-bottom:14px}
.mose-toolbar{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;border:1px solid var(--glass-line);border-radius:999px;padding:8px 10px 8px 20px;margin-bottom:22px;background:linear-gradient(150deg,color-mix(in srgb,#fff 36%,transparent),transparent 45%),var(--glass);backdrop-filter:blur(16px) saturate(1.7);box-shadow:var(--glass-hi)}
.mose-breadcrumb{display:flex;align-items:center;gap:8px;font-size:15px;min-height:38px}.mose-breadcrumb a{color:var(--ink);opacity:.62;text-decoration:none}.mose-breadcrumb a:hover{opacity:1}.mose-breadcrumb span{opacity:.35}
.mose-toolbar-actions{display:flex;align-items:center;gap:10px}.mose-random-small{height:38px;padding:0 20px;font-size:14px;margin:0 12px 0 0}.mose-random-small .mose-sprite{width:32px;height:36px;top:-24px}
.mose-tool-capsule{display:flex;gap:4px;background:color-mix(in srgb,var(--panel) 72%,transparent);border:1px solid var(--glass-line);border-radius:999px;padding:4px;box-shadow:inset 0 1px 0 rgb(255 255 255/.55)}
.mose-tool-capsule button{border:0;background:transparent;width:34px;height:34px;border-radius:50%;cursor:pointer;display:grid;place-items:center;color:var(--ink)}.mose-tool-capsule button:hover{background:var(--surface)}
.mose-detail{display:grid;grid-template-columns:257px minmax(0,1124px);gap:22px;align-items:start;justify-content:center}
.mose-detail.collapsed{grid-template-columns:1fr}
.mose-side{border:1px solid var(--glass-line);border-radius:24px;padding:16px;background:linear-gradient(160deg,color-mix(in srgb,#fff 30%,transparent),transparent 40%),var(--glass);backdrop-filter:blur(14px) saturate(1.6);box-shadow:var(--glass-hi);position:sticky;top:86px;max-height:calc(100vh - 110px);overflow:auto}
.mose-side-head{display:flex;justify-content:space-between;align-items:center;min-height:38px;margin-bottom:12px}.mose-side-head strong{font-size:16px}
.mose-side-head button{border:0;background:none;color:var(--ink);opacity:.65;cursor:pointer}
.mose-side .mose-search{width:100%;box-sizing:border-box;margin-bottom:10px}.mose-side .mose-search input{width:100%}
.mose-side h2{font-size:13px;opacity:.6;display:flex;justify-content:space-between;margin:18px 4px 6px}
.mose-side nav a{display:block;padding:8px 10px;border-radius:10px;color:var(--ink);text-decoration:none}
.mose-side nav a:hover{background:var(--surface)}.mose-side nav a.on{background:var(--ink);color:var(--page);font-weight:650}
.mose-stage{position:relative;border:1px solid var(--glass-line);border-radius:19px;background:#f2f2f1;color:#19191b;padding:64px 16px 58px;min-height:clamp(460px,55vh,562px);display:flex;flex-direction:column;justify-content:center;align-items:center;overflow:clip;box-shadow:var(--glass-hi)}
.mose-stage.dark{background:#1e1f20;color:#f7f7fa}
.mose-stage:fullscreen{border-radius:0;align-content:center}
.mose-stage-tools{position:absolute;top:16px;right:16px;z-index:2;display:flex;gap:4px;background:rgb(255 255 255/.55);backdrop-filter:blur(16px) saturate(1.8);border:1px solid rgb(255 255 255/.65);border-radius:999px;padding:5px;box-shadow:inset 0 1px 0 rgb(255 255 255/.9),0 8px 24px rgb(30 50 90/.14)}
.mose-stage-tools button{border:0;background:transparent;width:34px;height:34px;border-radius:50%;cursor:pointer;display:grid;place-items:center;color:#222}
.mose-host{display:grid;align-items:center;justify-items:center;position:relative;width:100%;min-width:0;margin-inline:auto;font:14px/1.55 -apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif}.mose-host>*{max-width:100%;margin-inline:auto}
.mose-hint{position:absolute;left:12px;right:12px;bottom:17px;opacity:.65;margin:0;text-align:center;pointer-events:none;font-size:12.5px}
.mose-main h1{margin:24px 0 6px;font-size:clamp(29px,2.6vw,40px);font-weight:510;line-height:1.15}.mose-main h1 small{font-size:15px;opacity:.6;font-weight:500}
.mose-panel{border:1px solid var(--glass-line);border-radius:24px;margin-top:20px;background:linear-gradient(160deg,color-mix(in srgb,#fff 28%,transparent),transparent 38%),var(--glass);backdrop-filter:blur(14px) saturate(1.6);box-shadow:var(--glass-hi);overflow:hidden}
.mose-tabs{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:14px;border-bottom:1px solid var(--line)}
.mose-copy{margin-left:auto;display:inline-flex;gap:6px;align-items:center}
.mose-panel pre{white-space:pre-wrap;word-break:break-word;padding:20px;margin:0;font:14px/1.75 ui-monospace,monospace;max-height:520px;overflow:auto}
.mose-api{padding:6px 20px 20px;overflow:auto}.mose-api table{border-collapse:collapse;width:100%;margin-bottom:18px}
.mose-api th,.mose-api td{border-bottom:1px solid var(--line);text-align:left;padding:8px;font-size:14px}
.mose-modal-overlay{position:fixed;inset:0;z-index:80;display:grid;place-items:center;padding:0;background:rgb(0 0 0/.47);backdrop-filter:blur(4px);overflow:auto}
.mose-modal{width:min(940px,94vw);max-height:94svh;overflow:auto;border:1px solid var(--glass-line);border-radius:24px;padding:14px;background:var(--panel);box-shadow:0 20px 100px rgb(0 0 0/.13);color:var(--ink);animation:mose-appear .23s ease-out}
.mose-modal-head{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:4px 10px 16px 12px}.mose-modal-head h2{margin:4px 0 0;font-size:21px;font-weight:520;line-height:1.3}.mose-modal-head p{margin:0;font-size:12px;opacity:.6}
.mose-modal-close{flex:none;width:38px;height:38px;border-radius:50%;border:1px solid var(--glass-line);background:color-mix(in srgb,var(--panel) 78%,transparent);color:var(--ink);cursor:pointer;display:grid;place-items:center}
.mose-modal-stage{margin-top:0;border:0;border-radius:15px;background:#f1f1f0;color:#19191b;padding:28px 12px;min-height:clamp(280px,58dvh,620px);display:flex;flex-direction:column;justify-content:center;align-items:center;position:relative;overflow:clip}
.mose-modal-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:16px 10px 2px 12px}.mose-modal-hint{flex:1 1 220px;margin:0;font-size:13px;opacity:.65;line-height:1.55}.mose-modal-actions button{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--glass-line);background:color-mix(in srgb,var(--panel) 82%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255/.5);color:var(--ink);border-radius:999px;padding:9px 16px;cursor:pointer;font-size:14px}.mose-modal-actions button:hover{transform:translateY(-1px)}
.mose-credit{text-align:center;opacity:.6;font-size:13px;margin-top:36px}.mose-credit a{color:inherit}
.mose-sentinel{text-align:center;opacity:.6;padding:22px;font-size:13px}
.mose-skeleton{position:absolute;inset:0;z-index:3;display:grid;place-content:center;justify-items:center;gap:14px;padding:28px;color:inherit;opacity:.9;pointer-events:none}.mose-skeleton span{width:min(520px,80vw)}
.mose-skeleton span{width:100%;height:180px;border-radius:22px;background:linear-gradient(100deg,rgb(120 140 170/.16) 40%,rgb(255 255 255/.55) 50%,rgb(120 140 170/.16) 60%);background-size:200% 100%;animation:mose-shimmer 1.2s linear infinite}
.mose-skeleton p{margin:0;font-size:14px}
@keyframes mose-appear{from{opacity:0;transform:translateY(6px) scale(.99)}}
@keyframes mose-shimmer{to{background-position:-200% 0}}
@media(prefers-reduced-motion:reduce){.mose-skeleton span{animation:none}}

/* 演示尺寸统一：大图类与其它分类同演示区，组件 contain 居中不撑满、不放大（原默认上限 620，8/5 比例） */
.mose-stage.artwork,.mose-modal-stage.artwork{--motion-width:min(620px,100%,max(min(320px,100%),calc((100dvh - 240px)*1.6)));--motion-radius:22px}
.mose-stage.artwork .mose-host,.mose-modal-stage.artwork .mose-host{width:100%;justify-items:center}
.mose-stage.artwork .mose-host>*,.mose-modal-stage.artwork .mose-host>*{width:var(--motion-width);max-width:620px;margin-inline:auto}
.mose-stage.artwork[data-widget=scene-lens] .mose-host>*,.mose-modal-stage.artwork[data-widget=scene-lens] .mose-host>*{width:min(580px,var(--motion-width));max-width:580px}
.mose-stage.full.artwork{--motion-width:min(1100px,100%,max(min(320px,100%),calc((100dvh - 160px)*1.6)))}
.mose-stage.full.artwork .mose-host>*{width:var(--motion-width);max-width:1100px}
.mose-stage[data-widget=filter-chip]{min-height:515px}
.mose-modal-stage[data-widget=filter-chip]{min-height:510px}
.mose-stage[data-widget=action-cluster] .mose-host{padding:6px 0}
.mose-host[data-widget=file-pocket]>*{zoom:1}
.mose-stage.dark .mose-host,.mose-modal-stage .mose-host{--ink-stream-color:white}
.mose-stage[data-widget=ink-stream] .mose-host,.mose-modal-stage[data-widget=ink-stream] .mose-host{width:100%}


@media(max-height:820px) and (min-width:761px){.mose-stage{min-height:425px;padding:26px 16px 48px}.mose-stage:not(:fullscreen) .mose-host>motion-photo-deck{max-width:420px}}
@media(max-width:1180px){.mose-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:760px){.mose-grid{gap:14px}.mose-card{border-radius:24px;padding:10px}.mose-thumb{border-radius:15px}.mose-meta{min-height:68px;padding:12px 6px 4px}.mose-meta .mose-like{right:52px;bottom:12px}.mose-meta .mose-bookmark{right:14px;bottom:12px}.mose-meta button{width:34px;height:29px}}
@media(max-width:680px){.mose-grid{grid-template-columns:minmax(0,1fr)}.mose-stage{min-height:380px;padding:64px 12px}.mose-modal-stage{margin-top:0;border:0;border-radius:15px;background:#f1f1f0;color:#19191b;padding:28px 12px;min-height:clamp(280px,58dvh,620px);display:flex;flex-direction:column;justify-content:center;align-items:center;position:relative;overflow:clip}}
@media(max-width:820px){.mose-detail{grid-template-columns:1fr}.mose-side{position:static;max-height:320px}}

/* 全面对照原站补齐 */
.mose-browse-actions{display:flex;gap:8px;flex-wrap:wrap}
.mose-browse-actions button,.mose-filter-btn,.mose-sort-btn{height:35px;padding:0 14px;border:1px solid var(--glass-line);border-radius:22px;background:color-mix(in srgb,var(--panel) 82%,transparent);color:var(--ink);font-size:13.5px;cursor:pointer;display:inline-flex;align-items:center;gap:7px}
.mose-browse-actions button.on,.mose-filter-btn.on{background:var(--ink);color:var(--page)}
.mose-browse-actions small{opacity:.6}
.mose-search kbd{font-size:12px;border:1px solid var(--glass-line);border-radius:5px;padding:2px 6px;opacity:.6}
.mose-chips button b{font-weight:550;font-size:12px;opacity:.5}
.mose-chips button.on b{opacity:.72}
.mose-filter-wrap{position:relative}
.mose-filter-pop{position:absolute;z-index:20;top:calc(100% + 8px);left:0;width:min(230px,calc(100vw - 32px));box-sizing:border-box;display:grid;gap:12px;padding:16px;border:1px solid var(--line);border-radius:18px;background:color-mix(in srgb,var(--panel) 97%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:inset 0 1px 1px #ffffff45,0 12px 32px rgb(30 50 90/.12);font-size:13.5px}
.mose-filter-pop label{display:grid;gap:7px;min-width:0}.mose-filter-pop select{width:100%;min-width:0;box-sizing:border-box;height:36px;border:1px solid var(--line);border-radius:999px;background:var(--panel);color:var(--ink);padding:0 36px 0 14px;cursor:pointer;appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-position:calc(100% - 14px) 50%;background-size:12px;background-repeat:no-repeat}
.mose-filter-pop .mose-check{display:flex;align-items:center;gap:8px}
.mose-filter-pop>button{border:0;background:none;color:var(--ink);cursor:pointer;text-align:left;padding:0;opacity:.7}
.mose-filter-icon{flex:none}
.mose-sort-wrap{position:relative}
.mose-sort-pop{position:absolute;z-index:20;top:calc(100% + 8px);left:0;width:132px;box-sizing:border-box;display:grid;gap:2px;padding:6px;border:1px solid var(--line);border-radius:16px;background:color-mix(in srgb,var(--panel) 97%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:inset 0 1px 1px #ffffff45,0 12px 32px rgb(30 50 90/.12)}
.mose-sort-pop button{display:flex;align-items:center;justify-content:space-between;height:34px;padding:0 12px;border:0;border-radius:10px;background:none;color:var(--ink);font-size:13.5px;cursor:pointer;text-align:left}
.mose-sort-pop button:hover,.mose-sort-pop button.on{background:var(--surface)}
.mose-fresh{position:absolute;z-index:2;top:10px;left:10px;height:29px;padding:0 12px;border-radius:30px;color:#19191b;background:rgba(255,255,255,.96);box-shadow:0 1px 4px #12131717;display:grid;place-items:center;font-size:12px;font-weight:500}
.mose-thumb::after{background:none;box-shadow:inset 0 0 0 1px rgb(120 125 140/.14)}
.mose-mini{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1;animation:mose-frame-in .18s ease-out}
.mose-mini *{pointer-events:none}
.mose-centerpiece,.mose-piece{width:800px;height:500px;display:flex;align-items:center;justify-content:center}
.mose-centerpiece{position:absolute;left:50%;top:50%;transform-origin:50% 50%}
.mose-piece{--motion-radius:0px;flex-shrink:0}
@keyframes mose-frame-in{from{opacity:0}}
.mose-empty{display:grid;justify-items:center;gap:12px;padding:56px 20px;opacity:.85;text-align:center}
.mose-empty button{border:1px solid var(--glass-line);background:var(--panel);color:var(--ink);border-radius:999px;padding:9px 18px;cursor:pointer}
.mose-endline{display:flex;justify-content:space-between;align-items:center;margin-top:34px;padding-top:18px;border-top:1px solid var(--line);font-size:13.5px;opacity:.85}
.mose-endline button{border:0;background:none;color:var(--ink);cursor:pointer;display:inline-flex;gap:7px;align-items:center}
/* 左列表按原站：字母徽标、图标、浅色选中 */
.mose-side{background:color-mix(in srgb,var(--panel) 88%,transparent);backdrop-filter:blur(10px) saturate(1.4)}
.mose-side h2{font-size:12px;font-weight:500;opacity:1;color:color-mix(in srgb,var(--ink) 62%,transparent);align-items:center;gap:7px;margin:16px 12px 6px}
.mose-side h2 b{background:var(--surface);color:var(--ink);width:20px;height:20px;border-radius:6px;display:grid;place-items:center;font-size:12px;font-weight:550}
.mose-side h2>span:last-child{margin-left:auto;font-size:12px}
.mose-side nav a{display:flex;align-items:center;gap:12px;height:36px;padding:0 12px;margin:2px 0;border-radius:10px;font-size:14px;font-weight:425;color:color-mix(in srgb,var(--ink) 68%,transparent)}
.mose-side nav a svg{width:17px;height:17px;flex:none;stroke-width:1.7;transition:transform .28s}
.mose-side nav a:hover svg{transform:translateY(-1px) scale(1.07)}
.mose-side nav a.on{background:var(--surface);color:var(--ink);font-weight:550}
.mose-side-empty{text-align:center;margin-top:48px;opacity:.7;display:grid;gap:10px;justify-items:center}
.mose-side-empty button{border:0;background:none;color:var(--ink);cursor:pointer;text-decoration:underline}
.mose-side-download{width:100%;height:42px;margin-top:16px;display:flex;align-items:center;gap:10px;padding:0 12px;border:1px solid var(--glass-line);border-radius:24px;background:var(--panel);color:var(--ink);font-size:13px;cursor:pointer}
.mose-side-download span{flex:1;text-align:left}.mose-side-download small{font-size:11px;padding:0 6px;border-radius:5px;background:var(--surface)}
/* 详情标题在演示上方、上下项、演示工具在框内 */
.mose-intro{display:flex;justify-content:space-between;gap:12px;padding:6px 0 22px}
.mose-title-row{margin:0}.mose-main h1{margin:0;font-weight:590}
.mose-desc{font-size:14px;opacity:.68;margin:10px 0 0;line-height:1.6}
.mose-pages{display:flex;gap:8px;flex:none}
.mose-pages button{width:35px;height:35px;border:1px solid var(--glass-line);border-radius:22px;background:var(--panel);color:var(--ink);cursor:pointer;display:grid;place-items:center}
.mose-stage{background:#f2f2f1;border-color:transparent;box-shadow:none}
:root.dark .mose-stage{background:#1e1f20;color:#f7f7fa}
:root.dark .mose-stage.swap{background:#f2f2f1;color:#19191b}
.mose-stage.swap{background:#1e1f20;color:#f7f7fa}
.mose-stage.full{position:fixed;inset:0;z-index:70;border-radius:0;overflow:auto;min-height:0}
.mose-stage-tools{top:16px;right:16px;background:rgb(255 255 255/.87);border:1px solid rgb(0 0 0/.04);border-radius:22px;padding:2px;gap:2px;backdrop-filter:none;box-shadow:none}
:root.dark .mose-stage:not(.swap) .mose-stage-tools,.mose-stage.swap .mose-stage-tools{background:#26272a;border-color:rgb(255 255 255/.06)}
.mose-stage-tools button{width:33px;height:31px;border-radius:18px;color:inherit}
.mose-stage-tools button:hover{background:rgb(127 127 140/.16)}
.mose-stage-tools button.custom{color:#3e7215}
.mose-hint{display:flex;justify-content:center;align-items:center;gap:8px;opacity:.75}
.mose-dual-preview .mose-hint{bottom:22px;z-index:2}
.mose-download{width:auto!important;padding:0 14px!important;border-radius:999px!important;display:inline-flex;gap:7px;align-items:center;font-size:13px;font-weight:600}
/* 页签按原站下划线 */
.mose-panel{background:color-mix(in srgb,var(--panel) 90%,transparent);backdrop-filter:blur(10px) saturate(1.4);border-radius:16px}
.mose-tabs{padding:0 18px 0 24px;gap:clamp(14px,2vw,30px)}
.mose-tabs>button{border:0;background:none;box-shadow:none;border-radius:0;height:57px;padding:0;font-size:13.5px;position:relative;opacity:.68;display:inline-flex;align-items:center;gap:7px}
.mose-tabs>button:hover{transform:none;opacity:1}
.mose-tabs>button.on{background:none;color:var(--ink);opacity:1}
.mose-tabs>button.on::after{content:'';height:2px;background:var(--ink);position:absolute;bottom:-1px;left:0;right:0}
.mose-langs{display:flex;gap:2px;border:1px solid var(--glass-line);padding:4px;border-radius:12px;background:var(--page);margin-left:auto}
.mose-langs button{border:0;background:none;color:var(--ink);opacity:.65;font-size:12px;line-height:24px;border-radius:8px;padding:0 12px;cursor:pointer}
.mose-langs button.on{background:var(--surface);opacity:1}
.mose-copy{margin-left:0}
.mose-langs+.mose-copy{margin-left:0}
.mose-tabs:not(:has(.mose-langs)) .mose-copy{margin-left:auto}
.mose-code{white-space:pre;word-break:normal;padding:20px 24px;font:13.5px/1.88 ui-monospace,Menlo,monospace;max-height:min(630px,74vh)}
.mose-code :deep(div),.mose-code div{display:flex}
.mose-code .ln{width:27px;flex:none;opacity:.5;font-size:12px;text-align:right;user-select:none;margin-right:26px}
.mose-code .kw{color:#8b30c2}.mose-code .st{color:#42800b}.mose-code .num{color:#b35318}.mose-code .tg{color:#1261b9}.mose-code .cm{opacity:.55}
:root.dark .mose-code .kw{color:#eba9ff}:root.dark .mose-code .st{color:#b9e78d}:root.dark .mose-code .num{color:#f5bb79}:root.dark .mose-code .tg{color:#86c7ff}
.mose-prompt{padding:22px 26px 26px;line-height:2;font-size:14px;max-height:min(630px,74vh);overflow:auto}
.mose-prompt p{margin:0 0 8px}.mose-prompt p:last-child{margin:0}
.mose-note{padding:14px 24px;opacity:.68;font-size:12.5px;line-height:1.6;border-top:1px solid var(--line);margin:0}
/* 参数弹窗 */
.mose-params{width:min(438px,calc(100vw - 32px));max-width:calc(100vw - 32px);max-height:min(86svh,760px);overflow-y:auto;overflow-x:hidden;border-radius:20px;padding:0;background:var(--panel);color:var(--ink);border:1px solid var(--glass-line);box-shadow:0 20px 80px rgb(0 0 0/.16);animation:mose-appear .23s ease-out}
.mose-params header{display:flex;justify-content:space-between;align-items:center;gap:12px;min-width:0;height:64px;padding:0 20px;border-bottom:1px solid var(--glass-line)}
.mose-params h2{font-size:17px;line-height:1.35;margin:0;min-width:0;overflow-wrap:anywhere}
.mose-params header button{border:0;background:none;color:var(--ink);cursor:pointer;flex:none;display:grid;place-items:center;width:30px;height:30px;margin:-4px -6px -4px 0;border-radius:50%}
.mose-fields{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;margin:0;padding:16px 20px 18px;min-width:0}
.mose-fields label{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;min-width:0}.mose-fields strong{font-size:13px;line-height:1.35;overflow-wrap:anywhere}.mose-fields small{font-size:12.5px;line-height:1.5;opacity:.6;overflow-wrap:anywhere}
.mose-fields input,.mose-fields select,.mose-fields textarea{width:100%;min-width:0;max-width:100%;border:1px solid var(--glass-line);border-radius:10px;background:var(--page);color:var(--ink);padding:9px 12px;font:inherit;font-size:14px;line-height:1.4}
.mose-fields input,.mose-fields select{height:42px}
.mose-fields textarea{resize:vertical;min-height:42px;max-height:40svh}.mose-fields select{appearance:none;-webkit-appearance:none;cursor:pointer;padding-right:38px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-position:calc(100% - 14px) 50%;background-size:14px;background-repeat:no-repeat}
.mose-sort-btn svg{transition:transform .25s ease}.mose-sort-btn[aria-expanded="true"] svg{transform:rotate(180deg)}
.mose-params footer{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;height:72px;padding:0 20px;border-top:1px solid var(--glass-line)}
.mose-params footer button{border:0;background:none;color:var(--ink);border-radius:999px;height:42px;min-height:42px;padding:0 4px;cursor:pointer;display:inline-flex;gap:6px;align-items:center;font:inherit;font-size:14px}
.mose-params footer .mose-apply{background:#333;color:#fff;height:42px;padding:0 20px}
:root.dark .mose-params footer .mose-apply{background:#f5f5f7;color:#17181a}
@media(max-width:760px){.mose-params{width:calc(100vw - 28px);max-width:calc(100vw - 28px);max-height:88svh;border-radius:18px}.mose-params header{height:64px;padding:0 16px}.mose-fields{padding:14px 16px 16px;gap:12px}.mose-params footer{height:72px;padding:0 16px}}
@media(max-width:760px){.mose-catalog-search{width:min(320px,100%);margin-left:0}.mose-topbar .mose-browse-actions{margin-left:0}.mose-tabs{padding:0 12px;gap:16px;overflow:auto;flex-wrap:nowrap}.mose-tabs>button{white-space:nowrap}.mose-intro{padding-bottom:16px}}

.mose-intro-actions{display:flex;align-items:flex-start;gap:12px;flex:none}
.mose-title-en{font-size:17px;opacity:.5;font-weight:500;margin-left:8px;vertical-align:middle}
.mose-title-row{align-items:center}.mose-title-row h1{display:flex;align-items:center}.mose-detail-mark{display:grid;place-items:center;align-self:center}
.mose-pages button{border-radius:50%}
@media(max-width:760px){.mose-intro{flex-wrap:wrap}.mose-title-en{font-size:14px}}
.mose-cat-ico{flex:none;width:16px;height:16px;color:color-mix(in srgb,var(--ink) 58%,transparent)}
.mose-side h2{margin:10px 12px 3px;gap:8px;font-size:12.5px}
.mose-side nav a{height:34px;gap:10px;margin:1px 0}
.mose-side nav a svg{width:15px;height:15px;stroke-width:1.5}
.mose-stage .mose-host>motion-photo-deck,.mose-modal-stage .mose-host>motion-photo-deck{width:min(100%,420px) !important;max-width:420px !important;margin-inline:auto}
/* 左列表彻底隐藏滚动条，仍可滚动 */
.mose-side{scrollbar-width:none;-ms-overflow-style:none}
.mose-side::-webkit-scrollbar{display:none;width:0;height:0}
/* 手机端：顶部两行与详情主栏不得被内容 min-content 撑出视口 */
@media(max-width:760px){
.mose-topbar>*{min-width:0}
.mose-top-row{min-width:0}
.mose-category-tabs{flex:1 1 100%;min-width:0;box-sizing:border-box}
.mose-catalog-search{flex:1 1 100%;width:100%;box-sizing:border-box}
.mose-top-sub>*{min-width:0}
.mose-detail{grid-template-columns:minmax(0,1fr)}
.mose-detail>*{min-width:0}
.mose-main{min-width:0}
.mose-stage,.mose-panel{max-width:100%;box-sizing:border-box}
.mose-host{max-width:100%}
.mose-modal{box-sizing:border-box;max-width:calc(100vw - 16px)}
.mose-modal-stage{box-sizing:border-box;max-width:100%}
}

/* 双栏弹窗（照 Mose 新版实测）：左大预览内缩、右窄信息栏纯白，详情页保留 */
.mose-dual-overlay{padding:0;background:rgb(110 111 115/.48);backdrop-filter:blur(20px) saturate(1.15);-webkit-backdrop-filter:blur(18px) saturate(1.15)}
.mose-params-overlay{z-index:95}
/* 框架尺寸对齐 mose.lol 实测（1728×1000）：左框 1235×840 @29,80，右栏 390×941 @1294,29，间距 30 */
.mose-dual{display:grid;grid-template-columns:minmax(0,1040px) min(390px,23vw);grid-template-rows:minmax(0,1fr);gap:30px;justify-content:center;align-items:center;width:100%;height:100svh;padding:clamp(20px,1.7vw,34px);box-sizing:border-box;animation:mose-appear .23s ease-out}
.mose-dual-preview{min-width:0;width:min(1040px,100%);height:min(960px,calc(100svh - 160px));margin:auto;min-height:0;border-radius:28px;overflow:hidden;background:#f3f5f8;box-shadow:0 24px 80px rgb(0 0 0/.16)}
.mose-dual-preview .mose-modal-stage{height:100%;min-height:0;border-radius:28px;padding:64px 24px;background:#f3f5f8;animation:none}
/* scene-lens 按 mose 原件 1020×638 居中，舞台留边不满幅 */
.mose-dual-preview .mose-modal-stage[data-widget=scene-lens]{--motion-radius:28px;--motion-aspect:8/5}
.mose-dual-preview .mose-modal-stage.artwork[data-widget=scene-lens] .mose-host>*{width:100%;max-width:none;height:100%}
.mose-dual-preview .mose-stage-tools{top:24px;right:24px;padding:6px;gap:6px;background:#fff;border:0;border-radius:999px;box-shadow:0 2px 14px rgb(0 0 0/.06)}
.mose-dual-preview .mose-stage-tools button{width:40px;height:40px;border-radius:50%}
.mose-dual-preview .mose-modal-stage.swap{background:#1e1f20;color:#f7f7fa}
:root.dark .mose-dual-preview{background:#1e1f20}
:root.dark .mose-dual-preview .mose-modal-stage{background:#1e1f20;color:#f7f7fa}
:root.dark .mose-dual-preview .mose-modal-stage.swap{background:#f3f5f8;color:#19191b}
.mose-dual-preview.full{position:fixed;inset:0;width:100%;height:auto;margin:0;z-index:85;border-radius:0}
.mose-dual.full .mose-dual-info{display:none}
.mose-dual-preview.full .mose-modal-stage{border-radius:0}
.mose-dual-info{display:flex;flex-direction:column;height:100%;min-height:0;border:0;border-radius:28px;padding:26px 34px 24px;background:#fff;box-shadow:0 24px 80px rgb(0 0 0/.16);color:#17181a}
:root.dark .mose-dual-info{background:#1c1d1f;color:#f5f5f7}
.mose-dual-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:26px}
.mose-dual-marks,.mose-dual-nav{display:flex;align-items:center;gap:6px}
.mose-dual-save-count{font-size:14px;color:#8a8b90;margin-left:-2px}
.mose-dual-nav button{width:36px;height:36px;border:0;border-radius:50%;background:transparent;color:inherit;cursor:pointer;display:grid;place-items:center}
.mose-dual-nav button:hover{background:#f0f0f1}
:root.dark .mose-dual-nav button:hover{background:#2a2b2e}
.mose-dual-group{align-self:flex-start;font-size:13px;padding:7px 14px;border-radius:999px;background:#f0f0f1;color:#55565a}
:root.dark .mose-dual-group{background:#2a2b2e;color:#c9c9ce}
.mose-dual-info h2{margin:18px 0 0;font-size:28px;font-weight:650;line-height:1.2;letter-spacing:-.01em}
.mose-dual-info h2 small{font-size:15px;font-weight:500;color:#9a9ba0;margin-left:8px}
.mose-dual-tabs{position:relative;display:flex;gap:2px;height:40px;margin:24px 0 0;padding:3px;border-radius:999px;background:#f0f0f1}
:root.dark .mose-dual-tabs{background:#2a2b2e}
.mose-dual-tab-indicator{position:absolute;top:3px;left:3px;width:calc((100% - 10px)/3);height:34px;border-radius:999px;background:#fff;box-shadow:0 1px 6px rgb(0 0 0/.10);transition:transform .38s cubic-bezier(.32,.72,0,1);will-change:transform}
:root.dark .mose-dual-tab-indicator{background:#3a3b3f}
.mose-dual-tabs button{position:relative;z-index:1;flex:1;height:34px;border:0;border-radius:999px;background:transparent;color:#55565a;font-size:14px;font-weight:560;cursor:pointer;white-space:nowrap;transition:color .25s}
:root.dark .mose-dual-tabs button{color:#c9c9ce}
.mose-dual-tabs button.on{color:#17181a}
:root.dark .mose-dual-tabs button.on{color:#fff}
.mose-dual-body{flex:1;min-height:0;overflow:auto;padding:24px 0 20px;font-size:15px;line-height:1.78;color:#55565a;scrollbar-width:none}
.mose-dual-body::-webkit-scrollbar{display:none}
:root.dark .mose-dual-body{color:#b9b9bf}
.mose-dual-body p{margin:0 0 14px}
.mose-dual-body h3{margin:26px 0 10px;font-size:16px;font-weight:650;color:#17181a;display:flex;align-items:baseline;gap:10px}
:root.dark .mose-dual-body h3{color:#f5f5f7}
.mose-dual-body h3:first-child{margin-top:0}
.mose-dual-body h3 span{font-size:12.5px;font-weight:500;color:#a3a4a9;font-variant-numeric:tabular-nums}
.mose-dual-body code{font:13px ui-monospace,Menlo,monospace;background:#f0f0f1;color:#333;border-radius:7px;padding:2px 7px}
:root.dark .mose-dual-body code{background:#2a2b2e;color:#e8e8ea}
.mose-dual-code{white-space:pre-wrap;word-break:break-word;font:13px/1.75 ui-monospace,Menlo,monospace;background:#f4f4f5;color:#3c3d41;border-radius:16px;padding:16px 18px;margin:0 0 14px}
:root.dark .mose-dual-code{background:#26272a;color:#d8d8dc}
.mose-dual-note{color:#9a9ba0;font-size:13px}
.mose-dual-foot{display:grid;gap:8px;padding-top:14px}
.mose-dual-cta{height:43px;border:0;border-radius:999px;background:#333;color:#fff;font-size:15px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px}
:root.dark .mose-dual-cta{background:#f5f5f7;color:#17181a}
.mose-dual-cta:active{scale:.985}
.mose-dual-sub{display:flex;gap:8px}
.mose-dual-sub button{flex:1;height:40px;border:1px solid rgb(0 0 0/.10);border-radius:999px;background:#f0f0f1;color:#17181a;font-size:14.5px;font-weight:560;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:0 14px;transition:background .2s,transform .2s}
.mose-dual-sub button:hover{background:#e6e6e8;transform:translateY(-1px)}
.mose-dual-sub button:active{scale:.985}
:root.dark .mose-dual-sub button{border-color:rgb(255 255 255/.10);background:#2a2b2e;color:#f5f5f7}
:root.dark .mose-dual-sub button:hover{background:#343539}
/* MCP 页与连接弹窗（照 Mose 实测）：端点框、黑胶囊连接、三工具清单、居中小卡叠毛玻璃 */
.mose-dual-body h3.mose-mcp-h{margin:28px 0 12px}
.mose-dual-body h3.mose-mcp-h:first-child{margin-top:0}
.mose-mcp-endpoint{margin:0 0 14px}
.mose-mcp-connect{width:100%;height:43px;border:0;border-radius:999px;background:#333;color:#fff;font-size:15px;font-weight:600;cursor:pointer;transition:transform .2s}
.mose-mcp-connect:hover{transform:translateY(-1px)}
.mose-mcp-connect:active{scale:.985}
:root.dark .mose-mcp-connect{background:#f5f5f7;color:#17181a}
.mose-mcp-tools p{display:flex;flex-direction:column;gap:2px;margin:0 0 14px}
.mose-mcp-tools code{align-self:flex-start}
.mose-mcp-tools span{color:#8a8b90;font-size:14px}
:root.dark .mose-mcp-tools span{color:#9a9ba0}
.mose-mcp-overlay{position:fixed;inset:0;z-index:96;display:grid;place-items:center;padding:20px;background:rgb(110 111 115/.45);backdrop-filter:blur(18px) saturate(1.1);-webkit-backdrop-filter:blur(16px) saturate(1.1);animation:mose-dual-backdrop-in .32s cubic-bezier(.32,.72,0,1)}
.mose-mcp-overlay.closing{animation:mose-dual-backdrop-out .24s cubic-bezier(.32,.72,0,1) forwards;pointer-events:none}
.mose-mcp-card{position:relative;width:min(450px,100%);border-radius:28px;padding:34px;background:#fff;color:#17181a;box-shadow:0 24px 80px rgb(0 0 0/.20);animation:mose-dual-card-in .32s cubic-bezier(.32,.72,0,1)}
.mose-mcp-overlay.closing .mose-mcp-card{animation:mose-dual-card-out .24s cubic-bezier(.32,.72,0,1) forwards}
:root.dark .mose-mcp-card{background:#1c1d1f;color:#f5f5f7}
.mose-mcp-card h2{margin:0 44px 14px 0;font-size:24px;font-weight:650;line-height:1.3;letter-spacing:-.01em}
.mose-mcp-card p{margin:0 0 14px;font-size:15px;line-height:1.72;color:#55565a}
:root.dark .mose-mcp-card p{color:#b9b9bf}
.mose-mcp-card h3{margin:24px 0 10px;font-size:16px;font-weight:650}
.mose-mcp-close{position:absolute;top:20px;right:20px;width:36px;height:36px;border:0;border-radius:50%;background:#f0f0f1;color:#17181a;cursor:pointer;display:grid;place-items:center}
:root.dark .mose-mcp-close{background:#2a2b2e;color:#f5f5f7}
.mose-mcp-address{display:flex;align-items:center;gap:12px;border-radius:16px;background:#f4f4f5;padding:12px 8px 12px 18px}
:root.dark .mose-mcp-address{background:#26272a}
.mose-mcp-address span{flex:1;min-width:0;font:13.5px/1.6 ui-monospace,Menlo,monospace;word-break:break-all;color:#3c3d41}
:root.dark .mose-mcp-address span{color:#d8d8dc}
.mose-mcp-address button{flex:none;height:40px;padding:0 18px;border:0;border-radius:999px;background:#17181a;color:#fff;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px}
.mose-mcp-address button:active{scale:.97}
:root.dark .mose-mcp-address button{background:#f5f5f7;color:#17181a}
.mose-mcp-card p.mose-mcp-note{margin:18px 0 0;font-size:13px;color:#9a9ba0}
@media(max-width:900px){
.mose-mcp-card{padding:26px 22px;border-radius:24px}
.mose-mcp-address{flex-direction:column;align-items:stretch;padding:14px}
.mose-mcp-address button{justify-content:center}
}
@media(prefers-reduced-motion:reduce){.mose-mcp-overlay,.mose-mcp-card{animation:none}}
/* 苹果式开关：iOS 弹簧曲线，整卡从下方缩放浮起，关闭反向收回 */
@keyframes mose-dual-backdrop-in{from{opacity:0}}
@keyframes mose-dual-card-in{from{opacity:0;transform:translateY(12px) scale(.985)}to{opacity:1;transform:none}}
@keyframes mose-dual-info-in{from{opacity:0;transform:translateX(56px)}to{opacity:1;transform:none}}
@keyframes mose-dual-backdrop-out{to{opacity:0}}
@keyframes mose-dual-card-out{to{opacity:0;transform:translateY(12px) scale(.985)}}
@keyframes mose-dual-info-out{to{opacity:0;transform:translateX(56px)}}
@keyframes mose-dual-body-in{from{opacity:0;transform:translateY(6px)}}
.mose-dual-overlay{background:transparent;backdrop-filter:none;-webkit-backdrop-filter:none;overflow:hidden}
.mose-dual-backdrop{position:absolute;inset:0;background:rgb(110 111 115/.48);backdrop-filter:blur(20px) saturate(1.15);-webkit-backdrop-filter:blur(18px) saturate(1.15);pointer-events:none;will-change:opacity}
.mose-dual-overlay.entering .mose-dual-backdrop,.mose-dual-overlay.entering .mose-dual-preview,.mose-dual-overlay.entering .mose-dual-info{opacity:0}
.mose-dual{position:relative;z-index:1}
.mose-dual{animation:none}
.mose-dual{transform-origin:50% 50%;will-change:transform,opacity}
.mose-dual-preview{transform-origin:50% 50%;will-change:transform,opacity}
.mose-dual-info{will-change:transform,opacity}
.mose-dual-overlay.closing{pointer-events:none}
.mose-dual-overlay.settled .mose-dual-backdrop,.mose-dual-overlay.settled .mose-dual,.mose-dual-overlay.settled .mose-dual-preview,.mose-dual-overlay.settled .mose-dual-info,.mose-dual-overlay.settled .mose-dual-preview .mose-host{will-change:auto}
.mose-dual-overlay.closing .mose-dual-preview{animation:none}
.mose-dual-overlay.closing .mose-dual-info{animation:none}
.mose-dual-preview .mose-host{transform-origin:50% 50%;will-change:transform}
.mose-dual-body{animation:mose-dual-body-in .28s cubic-bezier(.32,.72,0,1)}
.mose-dual-preview.full{animation:mose-dual-backdrop-in .24s ease-out}
@media(prefers-reduced-motion:reduce){.mose-dual-overlay,.mose-dual-preview,.mose-dual-info,.mose-dual-body,.mose-dual-preview .mose-modal-stage{animation:none}.mose-dual-tab-indicator{transition:none}}
@media(max-width:900px){
.mose-dual-overlay{padding:10px}
.mose-dual{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(280px,40svh) minmax(0,1fr);gap:12px;height:calc(100svh - 20px);padding:0;align-items:stretch}
.mose-dual-preview{height:auto;border-radius:22px}
.mose-dual-preview .mose-modal-stage{border-radius:22px;padding:56px 12px 20px}
.mose-dual-preview .mose-hint{bottom:8px;left:50%;right:auto;transform:translateX(-50%);width:max-content;max-width:calc(100% - 24px);padding:5px 12px;border-radius:999px;background:rgb(243 245 248/.88);backdrop-filter:blur(10px);font-size:12px;line-height:1.45;text-align:center;z-index:3}
:root.dark .mose-dual-preview .mose-hint{background:rgb(30 31 32/.88)}
.mose-dual-preview .mose-modal-stage.swap .mose-hint{background:rgb(30 31 32/.88);color:#f7f7fa}
.mose-dual-preview .mose-host{transform:scale(.86)}
.mose-dual-preview .mose-stage-tools{top:14px;right:14px}
.mose-dual-info{border-radius:22px;padding:14px 20px 14px}
.mose-dual-top{margin-bottom:10px}
.mose-dual-info h2{margin-top:10px;font-size:23px}
.mose-dual-tabs{margin-top:12px}
.mose-dual-tabs button{height:34px;font-size:14px}
.mose-dual-body{padding:12px 0 10px;font-size:14px}
.mose-dual-foot{gap:8px;padding-top:10px}
.mose-dual-cta{height:43px}
.mose-dual-sub button{height:40px}
}
/* 按压缩放只给鼠标：触摸滑动时手指落下会触发 :active，整卡先缩一下再滚，
   看起来就是缩略图缩放跳动 */
@media(hover:hover) and (pointer:fine){.mose-card:active{transform:scale(.982)}}
@media(prefers-reduced-motion:reduce){.mose-card{transition:none}.mose-card:active{transform:none}}
/* 全局缩放/溢出修正：fitStageZoom 已按舞台可用区封顶 zoom，窄屏再叠
   transform:scale(.86) 会让 V2 组只剩 1.17 且放大预览不放大，去掉第二重缩小 */
@media(max-width:900px){.mose-dual-preview .mose-host{transform:none}}
.mose-dual-preview.full .mose-host{transform:none}
/* 标签栏窗口缩放重排：分类标签可收缩横滚、按钮不被压扁，搜索框可收缩，
   否则中间宽度整行 min-content 撑出视口、标签被裁 */
.mose-category-tabs{flex:1 1 auto;min-width:0}
.mose-category-tabs button{flex:none}
.mose-catalog-search{flex:0 1 240px;min-width:min(240px,100%)}
.mose-tabs{min-width:0;scrollbar-width:none}
.mose-tabs::-webkit-scrollbar{display:none}
.mose-tabs>button{flex:none;white-space:nowrap}
.mose-card,.mose-meta div{min-width:0}
.mose-meta a{overflow-wrap:anywhere}
.mose-host{min-width:0}
.mose-stage,.mose-modal-stage{box-sizing:border-box;max-width:100%}
.mose-hint{box-sizing:border-box;overflow-wrap:anywhere}
.mose-dual-tabs button{min-width:0;padding:0 4px;overflow:hidden;text-overflow:ellipsis}
@media(max-width:760px){
.mose-catalog-search{flex:1 1 100%;min-width:0}
.mose-tabs{flex-wrap:nowrap;overflow-x:auto}
.mose-stage{padding:56px 12px 52px}
.mose-dual-preview .mose-modal-stage{padding:56px 12px 20px}
}
</style>
