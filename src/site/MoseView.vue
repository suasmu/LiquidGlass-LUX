<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowUpRight, Bookmark, Check, ChevronLeft, ChevronRight, Copy, Heart, LayoutGrid, Maximize, Moon, RotateCcw, Search, Shuffle, Sun, X } from 'lucide-vue-next'

interface MoseItem {
  slug: string; title: string; zh: string; desc: string; hint: string; prompt: string
  props: string[][]; events: string[][]; example: string; group: string; origin?: string
}
const route = useRoute(); const router = useRouter()
const props = defineProps<{ embedded?: boolean }>()
const items = ref<MoseItem[]>([]); const loadError = ref('')
const query = ref(''); const group = ref('全部'); const sideQuery = ref('')
const collapsed = ref(false); const stageDark = ref(false); const tab = ref<'prompt' | 'mcp' | 'code' | 'api'>('prompt')
const copied = ref(''); const stage = ref<HTMLElement>(); const host = ref<HTMLElement>(); const stageLoading = ref(false); const pending = ref<MoseItem>()
const visibleCount = ref(24); const sentinel = ref<HTMLElement>(); let sentinelObserver: IntersectionObserver | undefined
const likes = ref<Set<string>>(new Set(JSON.parse(localStorage.getItem('suasm:mose-likes') || '[]')))
const saves = ref<Set<string>>(new Set(JSON.parse(localStorage.getItem('suasm:mose-saves') || '[]')))
const groups = computed(() => ['全部', ...new Set(items.value.map(i => i.group))])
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
const filtered = computed(() => items.value.filter(i => (group.value === '全部' || i.group === group.value) && match(i, query.value)))
const sideGroups = computed(() => [...new Set(items.value.map(i => i.group))].map(g => ({ g, list: items.value.filter(i => i.group === g && match(i, sideQuery.value)) })).filter(x => x.list.length))
const current = computed(() => items.value.find(i => i.slug === route.params.slug) || (pending.value?.slug === route.params.slug ? pending.value : undefined))
const visible = computed(() => filtered.value.slice(0, visibleCount.value))
const codeText = computed(() => current.value ? `<script src="/mose/components/${current.value.slug}.js"><\/script>\n${current.value.example}` + (current.value.events[0] ? `\n\n<script>\n  document.querySelector("motion-${current.value.slug}")\n    .addEventListener("${current.value.events[0][0]}", (event) => {\n      console.log(event.detail);\n    });\n<\/script>` : '') : '')
const mcpText = computed(() => current.value ? JSON.stringify({ component: current.value.zh, slug: current.value.slug, tag: 'motion-' + current.value.slug, group: current.value.group, description: current.value.desc, example: current.value.example, props: current.value.props, events: current.value.events, prompt: current.value.prompt }, null, 2) : '')
const isArtwork = (i?: MoseItem) => !!i && (i.slug === 'scene-lens' || ['Grainient', 'Horizon X', 'Unslop'].includes(i.origin || ''))
const isScalable = (i?: MoseItem) => !!i && !isArtwork(i) && !['卡片与媒体', '工具与面板'].includes(i.group) && !['card-mockup', 'cart-burst', 'split-bill', 'studio-booking', 'plan-meter', 'origin-picker', 'tide-slider', 'month-ribbon', 'spectrum-drop', 'color-pour'].includes(i.slug)
const stageClass = (i?: MoseItem) => ({ artwork: isArtwork(i), scalable: isScalable(i) })
const tabText = computed(() => tab.value === 'prompt' ? current.value?.prompt || '' : tab.value === 'mcp' ? mcpText.value : codeText.value)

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
  try { await navigator.clipboard.writeText(tabText.value); copied.value = tab.value; showToast(tab.value === 'prompt' ? '已复制 AI 提示词' : '已复制完整代码'); setTimeout(() => copied.value = '', 1600) } catch { copied.value = '' }
}
const loaded = new Map<string, Promise<void>>()
function loadComponent(slug: string) {
  if (customElements.get('motion-' + slug)) return Promise.resolve()
  if (!loaded.has(slug)) loaded.set(slug, new Promise((resolve, reject) => {
    const s = document.createElement('script'); s.src = `/mose/components/${slug}.js`
    s.onload = () => resolve(); s.onerror = () => reject(new Error(slug)); document.head.append(s)
  }))
  return loaded.get(slug)!
}
async function mount() {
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
    if (current.value?.slug !== slug || !host.value) return
    const tpl = document.createElement('template'); tpl.innerHTML = current.value.example
    const el = tpl.content.firstElementChild
    if (el && el.localName === 'motion-' + current.value.slug) host.value.append(el)
  } catch { if (host.value) host.value.textContent = '组件加载失败，请刷新重试。' } finally { if (current.value?.slug === slug) stageLoading.value = false }
}
function preload(item: MoseItem) { pending.value = item; void loadComponent(item.slug).catch(() => {}) }
function fullscreen() { stage.value?.requestFullscreen?.() }
let lastPick = ''
async function mountRandom() {
  if (!randomItem.value) return
  randomLoading.value = true
  await nextTick()
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
  if (!randomOpen.value || !randomHost.value || !randomItem.value) { randomLoading.value = false; return }
  const slug = randomItem.value.slug
  randomHost.value.replaceChildren()
  try {
    await loadComponent(slug)
    if (!randomOpen.value || randomItem.value?.slug !== slug || !randomHost.value) return
    const tpl = document.createElement('template'); tpl.innerHTML = randomItem.value.example
    const el = tpl.content.firstElementChild
    if (el && el.localName === 'motion-' + slug) randomHost.value.append(el)
  } catch { if (randomHost.value) randomHost.value.textContent = '组件加载失败，请换一个试试。' }
  finally { if (randomItem.value?.slug === slug) randomLoading.value = false }
}
const modalMode = ref<'random' | 'peek'>('random')
function openPeek(item: MoseItem) {
  modalMode.value = 'peek'; randomItem.value = item; randomCopied.value = false
  if (!randomOpen.value) { randomOpen.value = true; document.body.style.overflow = 'hidden' }
  void mountRandom()
}
function peekStep(dir: number) {
  const list = filtered.value.length ? filtered.value : items.value
  if (!randomItem.value || list.length < 2) return
  const idx = list.findIndex(i => i.slug === randomItem.value!.slug)
  openPeek(list[(idx + dir + list.length) % list.length])
}
function randomPick() {
  modalMode.value = 'random'
  const pool = current.value ? items.value : (filtered.value.length ? filtered.value : items.value)
  const choices = pool.filter(i => i.slug !== lastPick)
  const item = (choices.length ? choices : pool)[Math.floor(Math.random() * (choices.length ? choices.length : pool.length))]
  if (!item) return
  lastPick = item.slug; randomItem.value = item; randomCopied.value = false
  if (!randomOpen.value) { randomOpen.value = true; document.body.style.overflow = 'hidden' }
  void mountRandom()
}
function closeRandom() {
  randomOpen.value = false; randomLoading.value = false
  randomHost.value?.replaceChildren(); document.body.style.overflow = ''
}
async function copyRandomPrompt() {
  if (!randomItem.value) return
  try { await navigator.clipboard.writeText(randomItem.value.prompt); randomCopied.value = true; showToast('已复制 AI 提示词'); setTimeout(() => randomCopied.value = false, 1600) } catch { randomCopied.value = false }
}
function viewRandomDetail() {
  if (!randomItem.value) return
  const slug = randomItem.value.slug; closeRandom(); void router.push('/interaction/' + slug)
}
const randomItem = ref<MoseItem>(); const randomOpen = ref(false); const randomLoading = ref(false); const randomHost = ref<HTMLElement>(); const randomCopied = ref(false)
const pupils = ref<SVGGElement>(); const sprite = ref<SVGSVGElement>()
function followEyes(e: PointerEvent) {
  if (!pupils.value || !sprite.value || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const b = sprite.value.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2
  const dist = Math.max(65, Math.hypot(x, y))
  pupils.value.style.transform = `translate(${x * 2.4 / dist}px,${y * 2.6 / dist}px)`
}
watch(current, () => { tab.value = 'prompt'; void mount() })
watch([query, group], () => { visibleCount.value = 24 })
watch(sentinel, el => {
  sentinelObserver?.disconnect()
  if (!el) return
  sentinelObserver = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting) && visibleCount.value < filtered.value.length) visibleCount.value += 24
  }, { rootMargin: '600px' })
  sentinelObserver.observe(el)
})
onBeforeUnmount(() => { sentinelObserver?.disconnect(); clearTimeout(toastTimer); document.body.style.overflow = '' })
onMounted(async () => {
  try {
    const res = await fetch('/mose/catalog.json'); if (!res.ok) throw new Error(String(res.status))
    items.value = await res.json(); void mount()
  } catch { loadError.value = '组件目录加载失败，请刷新重试。' }
})
</script>

<template>
  <div :class="props.embedded ? 'mose-zone mose-embedded' : 'mose-zone mose-wide'">
    <!-- 列表：嵌在本站框架内的组件专区 -->
    <template v-if="!current">
      <header class="mose-head" @pointermove="followEyes" @pointerleave="pupils && (pupils.style.transform = '')">
        <div>
          <template v-if="!props.embedded">
            <p class="mose-kicker">SUASM 组件库 · 交互</p>
            <h1>交互组件</h1>
          </template>
          <p>{{ items.length || 102 }} 个交互组件全部在本站内运行，点任意卡片在本站内查看演示、代码与 AI 提示词。</p>
        </div>
        <button class="mose-random" @click="randomPick">随机体验
          <svg ref="sprite" class="mose-sprite" viewBox="0 0 52 58" aria-hidden="true" fill="none" stroke="#141414" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <g><path d="M22 36q3 9-2 13m11-13q-1 9 5 12" /><path d="M20 47c-10-1-12 6-5 6h6zM35 47l-1 6h8c4-1 2-7-7-6Z" fill="#ffdc45" /></g>
            <path d="M10 28Q6 31 3 23M40 28q8 0 9-9" />
            <path d="M13 18C6 9 17 5 21 12c1-14 14-12 12 2 12-7 16 5 7 9 11 4 5 14-2 13-3 9-11 8-13 4-7 6-14 0-13-5-8-1-10-13 1-17Z" fill="#171718" />
            <g fill="white" stroke="none"><ellipse cx="21" cy="25" rx="6" ry="7.7" /><ellipse cx="32" cy="24" rx="5.8" ry="7.7" /></g>
            <g ref="pupils" class="mose-pupils" fill="#131314" stroke="none"><ellipse cx="20" cy="26" rx="2.5" ry="3.6" /><ellipse cx="31" cy="25" rx="2.5" ry="3.6" /></g>
            <path d="M24 35q3 2 6-1" stroke="white" stroke-width="1.6" />
          </svg>
        </button>
      </header>
      <div class="mose-tools">
        <label class="mose-search"><Search :size="17" /><input v-model="query" type="search" placeholder="搜索组件" aria-label="搜索组件" /></label>
        <div class="mose-chips">
          <button v-for="g in groups" :key="g" :class="{ on: group === g }" @click="group = g">{{ g }}<span>{{ countOf(g) }}</span></button>
        </div>
      </div>
      <p v-if="loadError" role="status">{{ loadError }}</p>
      <div class="mose-grid">
        <article v-for="i in visible" :key="i.slug" class="mose-card" @pointerenter="preload(i)" @touchstart.passive="preload(i)" @focusin="preload(i)">
          <div class="mose-thumb">
            <RouterLink :to="'/interaction/' + i.slug" :aria-label="i.zh">
              <img :src="'/mose/thumbs/' + i.slug + '.webp'" :alt="i.zh" loading="lazy" decoding="async" fetchpriority="low" />
            </RouterLink>
            <button class="mose-expand" title="放大体验" :aria-label="'放大体验 ' + i.zh" @click="openPeek(i)"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="m15 15 6 6"/><path d="m15 9 6-6"/><path d="M21 16v5h-5"/><path d="M21 8V3h-5"/><path d="M3 16v5h5"/><path d="m3 21 6-6"/><path d="M3 8V3h5"/><path d="M9 9 3 3"/></svg></button>
          </div>
          <div class="mose-meta">
            <div><RouterLink :to="'/interaction/' + i.slug">{{ i.zh }}</RouterLink><small>{{ i.group }}</small></div>
            <button class="mose-like" :aria-label="'喜欢 ' + i.zh" :aria-pressed="likes.has(i.slug)" :title="likes.has(i.slug) ? '取消喜欢' : '喜欢'" :class="{ on: likes.has(i.slug) }" @click="toggleLike(i)"><Heart :size="18" :stroke-width="1.85" /></button>
            <button class="mose-bookmark" :aria-label="(saves.has(i.slug) ? '取消收藏 ' : '收藏 ') + i.zh" :aria-pressed="saves.has(i.slug)" :title="(saves.has(i.slug) ? '取消收藏 ' : '收藏 ') + i.zh" :class="{ on: saves.has(i.slug) }" @click="toggleSave(i)"><Bookmark :size="18" :stroke-width="1.85" /></button>
          </div>
        </article>
      </div>
      <div v-if="visibleCount < filtered.length" ref="sentinel" class="mose-sentinel" role="status">已显示 {{ visible.length }} / {{ filtered.length }}，继续下滑加载</div>
      <p v-if="items.length && !filtered.length" role="status">没有找到匹配的组件。</p>
    </template>

    <!-- 详情：同一框架内左选右看 -->
    <template v-else>
      <div class="mose-toolbar" @pointermove="followEyes" @pointerleave="pupils && (pupils.style.transform = '')">
        <nav class="mose-breadcrumb" aria-label="面包屑">
          <RouterLink to="/interaction">交互</RouterLink><span aria-hidden="true">/</span>
          <strong aria-current="page">{{ current.zh }}</strong>
        </nav>
        <div class="mose-toolbar-actions">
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
          <div class="mose-tool-capsule">
            <button aria-label="回到交互组件网格" title="网格" @click="router.push('/interaction')"><LayoutGrid :size="16" /></button>
            <button aria-label="重置演示" title="重置" @click="mount"><RotateCcw :size="16" /></button>
            <button aria-label="切换演示深浅色" title="深浅色" @click="stageDark = !stageDark"><Sun v-if="stageDark" :size="16" /><Moon v-else :size="16" /></button>
            <button aria-label="全屏演示" title="全屏" @click="fullscreen"><Maximize :size="16" /></button>
          </div>
        </div>
      </div>
      <div class="mose-detail" :class="{ collapsed }">
        <aside v-if="!collapsed" class="mose-side">
          <div class="mose-side-head"><strong>交互</strong><button @click="collapsed = true">收起</button></div>
          <label class="mose-search"><Search :size="16" /><input v-model="sideQuery" type="search" placeholder="搜索组件" aria-label="搜索组件" /></label>
          <nav>
            <template v-for="{ g, list } in sideGroups" :key="g">
              <h2>{{ g }}<span>{{ countOf(g) }}</span></h2>
              <RouterLink v-for="i in list" :key="i.slug" :to="'/interaction/' + i.slug" :class="{ on: i.slug === current.slug }">{{ i.zh }}</RouterLink>
            </template>
          </nav>
        </aside>
        <section class="mose-main">
          <button v-if="collapsed" class="mose-back" @click="collapsed = false">展开组件列表</button>
          <div ref="stage" class="mose-stage" :class="{ dark: stageDark, ...stageClass(current) }" :data-widget="current.slug">
            <div v-if="stageLoading" class="mose-skeleton" role="status" aria-label="组件加载中"><span /><p>组件加载中…</p></div>
            <div ref="host" class="mose-host" />
            <p class="mose-hint">{{ hintZh(current.hint) }}</p>
          </div>
          <div class="mose-title-row">
            <h1>{{ current.zh }} <small>{{ current.group }}</small></h1>
            <button class="mose-like mose-detail-mark" :aria-label="'喜欢 ' + current.zh" :aria-pressed="likes.has(current.slug)" :title="likes.has(current.slug) ? '取消喜欢' : '喜欢'" :class="{ on: likes.has(current.slug) }" @click="toggleLike(current)"><Heart :size="21" :stroke-width="1.85" /></button>
            <button class="mose-bookmark mose-detail-mark" :aria-label="(saves.has(current.slug) ? '取消收藏 ' : '收藏 ') + current.zh" :aria-pressed="saves.has(current.slug)" :title="(saves.has(current.slug) ? '取消收藏 ' : '收藏 ') + current.zh" :class="{ on: saves.has(current.slug) }" @click="toggleSave(current)"><Bookmark :size="21" :stroke-width="1.85" /></button>
          </div>
          <p>{{ current.desc }}</p>
          <div class="mose-panel">
            <div class="mose-tabs" role="tablist">
              <button :class="{ on: tab === 'prompt' }" @click="tab = 'prompt'">AI 提示词</button>
              <button :class="{ on: tab === 'mcp' }" @click="tab = 'mcp'">MCP</button>
              <button :class="{ on: tab === 'code' }" @click="tab = 'code'">代码</button>
              <button :class="{ on: tab === 'api' }" @click="tab = 'api'">说明</button>
              <button v-if="tab !== 'api'" class="mose-copy" @click="copyText"><Check v-if="copied === tab" :size="15" /><Copy v-else :size="15" /> {{ copied === tab ? '已复制' : tab === 'prompt' ? '复制 AI 提示词' : '复制' }}</button>
            </div>
            <pre v-if="tab !== 'api'">{{ tabText }}</pre>
            <div v-else class="mose-api">
              <h3>属性</h3>
              <table><thead><tr><th>名称</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead>
              <tbody><tr v-for="r in current.props" :key="r[0]"><td v-for="(c, j) in r" :key="j">{{ j === 1 ? typeZh(c) : c }}</td></tr></tbody></table>
              <h3>事件</h3>
              <table><thead><tr><th>事件名</th><th>回调数据</th></tr></thead>
              <tbody><tr v-for="r in current.events" :key="r[0]"><td v-for="(c, j) in r" :key="j">{{ c }}</td></tr></tbody></table>
            </div>
          </div>
        </section>
      </div>
    </template>
    <div v-if="randomOpen && randomItem" class="mose-modal-overlay" role="dialog" aria-modal="true" :aria-label="'随机体验 ' + randomItem.zh" @click.self="closeRandom" @keydown.esc="closeRandom">
      <div class="mose-modal" :class="{ artwork: isArtwork(randomItem) }">
        <header class="mose-modal-head">
          <div><h2>{{ randomItem.zh }}</h2><p>{{ randomItem.group }}</p></div>
          <div class="mose-modal-marks">
            <template v-if="modalMode === 'peek'">
              <button class="mose-modal-close" title="上一项" aria-label="上一项" @click="peekStep(-1)"><ChevronLeft :size="18" /></button>
              <button class="mose-modal-close" title="下一项" aria-label="下一项" @click="peekStep(1)"><ChevronRight :size="18" /></button>
            </template>
            <button class="mose-like mose-detail-mark" :aria-label="'喜欢 ' + randomItem.zh" :aria-pressed="likes.has(randomItem.slug)" :title="likes.has(randomItem.slug) ? '取消喜欢' : '喜欢'" :class="{ on: likes.has(randomItem.slug) }" @click="toggleLike(randomItem)"><Heart :size="21" :stroke-width="1.85" /></button>
            <button class="mose-bookmark mose-detail-mark" :aria-label="(saves.has(randomItem.slug) ? '取消收藏 ' : '收藏 ') + randomItem.zh" :aria-pressed="saves.has(randomItem.slug)" :title="(saves.has(randomItem.slug) ? '取消收藏 ' : '收藏 ') + randomItem.zh" :class="{ on: saves.has(randomItem.slug) }" @click="toggleSave(randomItem)"><Bookmark :size="21" :stroke-width="1.85" /></button>
            <button class="mose-modal-close" aria-label="关闭" title="关闭" @click="closeRandom"><X :size="18" /></button>
          </div>
        </header>
        <div :key="randomItem.slug" class="mose-modal-stage" :class="stageClass(randomItem)" :data-widget="randomItem.slug">
          <div v-if="randomLoading" class="mose-skeleton" role="status" aria-label="组件加载中"><span /><p>组件加载中…</p></div>
          <div ref="randomHost" class="mose-host" />
        </div>
        <footer class="mose-modal-actions"><p class="mose-modal-hint">{{ hintZh(randomItem.hint) }}</p>
          <template v-if="modalMode === 'peek'">
            <button class="mose-peek-detail" @click="viewRandomDetail">查看详情 <ArrowUpRight :size="15" /></button>
          </template>
          <template v-else>
            <button @click="randomPick"><Shuffle :size="15" /> 换一个随机</button>
            <button @click="viewRandomDetail">查看详情</button>
            <button @click="copyRandomPrompt"><Check v-if="randomCopied" :size="15" /><Copy v-else :size="15" /> {{ randomCopied ? '已复制' : '复制 AI 提示词' }}</button>
            <button @click="closeRandom">关闭</button>
          </template>
        </footer>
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
.mose-head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px}
.mose-head h1{font-size:clamp(30px,4vw,44px);margin:6px 0}
.mose-random{position:relative;flex:none;height:46px;padding:0 26px;border-radius:999px;border:1px solid var(--glass-line);background:linear-gradient(145deg,color-mix(in srgb,#fff 38%,transparent),transparent 45%),var(--glass);backdrop-filter:blur(18px) saturate(1.8);box-shadow:var(--glass-hi);color:var(--ink);font-size:15px;cursor:pointer;margin:0 14px 6px 0}
.mose-sprite{width:40px;height:45px;position:absolute;right:-12px;top:-32px;rotate:11deg;transform-origin:50% 90%;pointer-events:none;transition:rotate .4s}
.mose-pupils{transition:transform .16s linear}
.mose-random:hover .mose-sprite{rotate:-6deg;animation:mose-bounce .55s}
@keyframes mose-bounce{0%,100%{translate:0 0}40%{translate:0 -10px}75%{translate:0 2px}}
@media(prefers-reduced-motion:reduce){.mose-sprite,.mose-pupils{transition:none}.mose-random:hover .mose-sprite{animation:none;rotate:11deg}}
.mose-kicker{opacity:.6;font-size:13px;letter-spacing:.08em}
.mose-tools{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:22px 0}
.mose-search{display:flex;align-items:center;gap:8px;height:38px;box-sizing:border-box;border:1px solid var(--glass-line);border-radius:30px;padding:0 14px;background:color-mix(in srgb,var(--panel) 82%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255/.5)}
.mose-search input{border:0;outline:0;background:transparent;color:var(--ink);font-size:15px}
.mose-chips{display:flex;flex-wrap:wrap;gap:8px}
.mose-chips button,.mose-tabs button{border:1px solid var(--glass-line);background:color-mix(in srgb,var(--panel) 82%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255/.5);color:var(--ink);border-radius:999px;padding:8px 14px;cursor:pointer;transition:transform .25s,background .25s}
.mose-chips button{height:35px;padding:0 14px;font-size:13.5px;border-radius:22px}
.mose-chips button:hover,.mose-tabs button:hover{transform:translateY(-1px)}
.mose-chips button span{opacity:.55;margin-left:6px;font-size:12px}
.mose-chips button.on,.mose-tabs button.on{background:var(--ink);color:var(--page)}
.mose-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.mose-card{position:relative;border:1px solid var(--glass-line);border-radius:28px;padding:12px;background:linear-gradient(145deg,color-mix(in srgb,#fff 34%,transparent),transparent 42%),color-mix(in srgb,var(--panel) 86%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255/.55),0 8px 24px rgb(30 50 90/.08);transition:transform .3s;content-visibility:auto;contain-intrinsic-size:auto 355px}
.mose-card:hover{transform:translateY(-3px)}
.mose-thumb{position:relative;display:block;aspect-ratio:8/5;border-radius:17px;overflow:hidden;background:#eef0f3;box-shadow:inset 0 0 0 1px rgb(255 255 255/.5),inset 0 1px 0 rgb(255 255 255/.7)}
.mose-thumb::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,rgb(255 255 255/.28),transparent 38%)}
.mose-thumb a{display:block;height:100%}
.mose-thumb img{width:100%;height:100%;aspect-ratio:8/5;object-fit:cover;display:block}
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
@keyframes mose-peek-in{from{opacity:.12;transform:translateY(5px)}}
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

/* 原站尺寸规则：artwork 满宽、scalable 按视口 zoom、特殊组件单独规则 */
.mose-stage.artwork,.mose-modal-stage.artwork{--motion-width:100%;--motion-radius:0px;min-height:0;padding:0}
.mose-stage.artwork .mose-host,.mose-modal-stage.artwork .mose-host{width:100%}
.mose-modal.artwork{width:min(1150px,94vw,max(330px,calc((94dvh - 165px)*1.6 + 28px)))}
.mose-stage[data-widget=filter-chip]{min-height:515px}
.mose-modal-stage[data-widget=filter-chip]{min-height:510px}
.mose-stage[data-widget=action-cluster] .mose-host{padding:6px 0}
.mose-host[data-widget=file-pocket]>*{zoom:1}
.mose-stage.dark .mose-host,.mose-modal-stage .mose-host{--ink-stream-color:white}
.mose-stage[data-widget=ink-stream] .mose-host,.mose-modal-stage[data-widget=ink-stream] .mose-host{width:100%}


@media(max-height:820px) and (min-width:761px){.mose-stage{min-height:425px;padding:26px 16px 48px}.mose-stage:not(:fullscreen) .mose-host>motion-photo-deck{max-width:635px}}
@media(max-width:1180px){.mose-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:760px){.mose-grid{gap:14px}.mose-card{border-radius:24px;padding:10px}.mose-thumb{border-radius:15px}.mose-meta{min-height:68px;padding:12px 6px 4px}.mose-meta .mose-like{right:52px;bottom:12px}.mose-meta .mose-bookmark{right:14px;bottom:12px}.mose-meta button{width:34px;height:29px}}
@media(max-width:680px){.mose-grid{grid-template-columns:minmax(0,1fr)}.mose-stage{min-height:380px;padding:64px 12px}.mose-modal-stage{margin-top:0;border:0;border-radius:15px;background:#f1f1f0;color:#19191b;padding:28px 12px;min-height:clamp(280px,58dvh,620px);display:flex;flex-direction:column;justify-content:center;align-items:center;position:relative;overflow:clip}}
@media(max-width:820px){.mose-detail{grid-template-columns:1fr}.mose-side{position:static;max-height:320px}}
</style>
