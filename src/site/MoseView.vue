<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, Bookmark, Check, Copy, Expand, Heart, Maximize, Moon, RotateCcw, Search, Sun } from 'lucide-vue-next'

interface MoseItem {
  slug: string; title: string; zh: string; desc: string; hint: string; prompt: string
  props: string[][]; events: string[][]; example: string; group: string; origin?: string
}
const route = useRoute(); const router = useRouter()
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
const filtered = computed(() => items.value.filter(i => (group.value === '全部' || i.group === group.value) && match(i, query.value)))
const sideGroups = computed(() => [...new Set(items.value.map(i => i.group))].map(g => ({ g, list: items.value.filter(i => i.group === g && match(i, sideQuery.value)) })).filter(x => x.list.length))
const current = computed(() => items.value.find(i => i.slug === route.params.slug) || (pending.value?.slug === route.params.slug ? pending.value : undefined))
const visible = computed(() => filtered.value.slice(0, visibleCount.value))
const codeText = computed(() => current.value ? `<script src="/mose/components/${current.value.slug}.js"><\/script>\n${current.value.example}` + (current.value.events[0] ? `\n\n<script>\n  document.querySelector("motion-${current.value.slug}")\n    .addEventListener("${current.value.events[0][0]}", (event) => {\n      console.log(event.detail);\n    });\n<\/script>` : '') : '')
const mcpText = computed(() => current.value ? JSON.stringify({ component: current.value.title, slug: current.value.slug, tag: 'motion-' + current.value.slug, group: current.value.group, description: current.value.desc, example: current.value.example, props: current.value.props, events: current.value.events, prompt: current.value.prompt }, null, 2) : '')
const tabText = computed(() => tab.value === 'prompt' ? current.value?.prompt || '' : tab.value === 'mcp' ? mcpText.value : codeText.value)

function toggle(set: Set<string>, key: string, slug: string) {
  set.has(slug) ? set.delete(slug) : set.add(slug)
  localStorage.setItem(key, JSON.stringify([...set]))
}
async function copyText() {
  try { await navigator.clipboard.writeText(tabText.value); copied.value = tab.value; setTimeout(() => copied.value = '', 1600) } catch { copied.value = '' }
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
function randomPick() {
  const pool = filtered.value.length ? filtered.value : items.value
  const choices = pool.filter(i => i.slug !== lastPick)
  const item = (choices.length ? choices : pool)[Math.floor(Math.random() * (choices.length ? choices.length : pool.length))]
  if (item) { lastPick = item.slug; void router.push('/components/mose/' + item.slug) }
}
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
onBeforeUnmount(() => sentinelObserver?.disconnect())
onMounted(async () => {
  try {
    const res = await fetch('/mose/catalog.json'); if (!res.ok) throw new Error(String(res.status))
    items.value = await res.json(); void mount()
  } catch { loadError.value = '组件目录加载失败，请刷新重试。' }
})
</script>

<template>
  <div class="page-wrap mose-zone">
    <!-- 列表：嵌在本站框架内的组件专区 -->
    <template v-if="!current">
      <header class="mose-head" @pointermove="followEyes" @pointerleave="pupils && (pupils.style.transform = '')">
        <div>
          <p class="mose-kicker">SUASM 组件库 · Mose 专区</p>
          <h1>Mose 交互组件</h1>
          <p>{{ items.length || 102 }} 个组件全部在本站内运行，点任意卡片在本站内查看演示、代码与 AI 提示词。</p>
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
          <RouterLink :to="'/components/mose/' + i.slug" class="mose-thumb" :aria-label="i.title">
            <img :src="'/mose/thumbs/' + i.slug + '.webp'" :alt="i.title" loading="lazy" decoding="async" fetchpriority="low" width="800" height="500" />
            <span class="mose-expand"><Expand :size="15" /></span>
          </RouterLink>
          <div class="mose-meta">
            <div><RouterLink :to="'/components/mose/' + i.slug">{{ i.title }}</RouterLink><small>{{ i.group }} · {{ i.zh }}</small></div>
            <button :aria-label="'喜欢 ' + i.title" :class="{ on: likes.has(i.slug) }" @click="toggle(likes, 'suasm:mose-likes', i.slug)"><Heart :size="17" /></button>
            <button :aria-label="'收藏 ' + i.title" :class="{ on: saves.has(i.slug) }" @click="toggle(saves, 'suasm:mose-saves', i.slug)"><Bookmark :size="17" /></button>
          </div>
        </article>
      </div>
      <div v-if="visibleCount < filtered.length" ref="sentinel" class="mose-sentinel" role="status">已显示 {{ visible.length }} / {{ filtered.length }}，继续下滑加载</div>
      <p v-if="items.length && !filtered.length" role="status">没有找到匹配的组件。</p>
    </template>

    <!-- 详情：同一框架内左选右看 -->
    <template v-else>
      <button class="mose-back" @click="router.push('/components/mose')"><ArrowLeft :size="16" /> 返回 Mose 专区</button>
      <div class="mose-detail" :class="{ collapsed }">
        <aside v-if="!collapsed" class="mose-side">
          <div class="mose-side-head"><strong>Mose</strong><button @click="collapsed = true">收起</button></div>
          <label class="mose-search"><Search :size="16" /><input v-model="sideQuery" type="search" placeholder="搜索组件" aria-label="搜索组件" /></label>
          <nav>
            <template v-for="{ g, list } in sideGroups" :key="g">
              <h2>{{ g }}<span>{{ countOf(g) }}</span></h2>
              <RouterLink v-for="i in list" :key="i.slug" :to="'/components/mose/' + i.slug" :class="{ on: i.slug === current.slug }">{{ i.title }}</RouterLink>
            </template>
          </nav>
        </aside>
        <section class="mose-main">
          <button v-if="collapsed" class="mose-back" @click="collapsed = false">展开组件列表</button>
          <div ref="stage" class="mose-stage" :class="{ dark: stageDark }">
            <div class="mose-stage-tools">
              <button aria-label="重置演示" title="重置" @click="mount"><RotateCcw :size="16" /></button>
              <button aria-label="切换演示深浅色" title="深浅色" @click="stageDark = !stageDark"><Sun v-if="stageDark" :size="16" /><Moon v-else :size="16" /></button>
              <button aria-label="全屏演示" title="全屏" @click="fullscreen"><Maximize :size="16" /></button>
            </div>
            <div v-if="stageLoading" class="mose-skeleton" role="status" aria-label="组件加载中"><span /><p>组件加载中…</p></div>
            <div v-show="!stageLoading" ref="host" class="mose-host" />
            <p class="mose-hint">{{ current.hint }}</p>
          </div>
          <h1>{{ current.title }} <small>{{ current.zh }} · {{ current.group }}</small></h1>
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
              <tbody><tr v-for="r in current.props" :key="r[0]"><td v-for="(c, j) in r" :key="j">{{ c }}</td></tr></tbody></table>
              <h3>事件</h3>
              <table><thead><tr><th>事件名</th><th>回调数据</th></tr></thead>
              <tbody><tr v-for="r in current.events" :key="r[0]"><td v-for="(c, j) in r" :key="j">{{ c }}</td></tr></tbody></table>
            </div>
          </div>
        </section>
      </div>
    </template>
    <p class="mose-credit">Mose 组件 © 2026 Motion Kit contributors，<a href="/mose/LICENSE-Mose.txt">MIT License</a> · <a href="/mose/NOTICES.txt">素材说明</a></p>
  </div>
</template>

<style scoped>
.mose-zone{--glass:color-mix(in srgb,var(--panel) 58%,transparent);--glass-line:color-mix(in srgb,var(--ink) 14%,transparent);--glass-hi:inset 0 1px 0 rgb(255 255 255/.55),inset 0 -1px 0 rgb(255 255 255/.14),0 18px 44px rgb(30 50 90/.10)}
:root.dark .mose-zone{--glass:color-mix(in srgb,var(--panel) 52%,transparent);--glass-hi:inset 0 1px 0 rgb(255 255 255/.22),inset 0 -1px 0 rgb(255 255 255/.06),0 18px 44px rgb(0 0 0/.35)}
.mose-zone{padding:36px 0 56px}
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
.mose-search{display:flex;align-items:center;gap:8px;border:1px solid var(--glass-line);border-radius:999px;padding:9px 14px;background:color-mix(in srgb,var(--panel) 82%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255/.5)}
.mose-search input{border:0;outline:0;background:transparent;color:var(--ink);font-size:15px}
.mose-chips{display:flex;flex-wrap:wrap;gap:8px}
.mose-chips button,.mose-tabs button{border:1px solid var(--glass-line);background:color-mix(in srgb,var(--panel) 82%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255/.5);color:var(--ink);border-radius:999px;padding:8px 14px;cursor:pointer;transition:transform .25s,background .25s}
.mose-chips button:hover,.mose-tabs button:hover{transform:translateY(-1px)}
.mose-chips button span{opacity:.55;margin-left:6px;font-size:12px}
.mose-chips button.on,.mose-tabs button.on{background:var(--ink);color:var(--page)}
.mose-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px}
.mose-card{border:1px solid var(--glass-line);border-radius:26px;padding:14px;background:linear-gradient(145deg,color-mix(in srgb,#fff 34%,transparent),transparent 42%),color-mix(in srgb,var(--panel) 86%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255/.55),0 8px 24px rgb(30 50 90/.08);transition:transform .3s;content-visibility:auto;contain-intrinsic-size:auto 340px}
.mose-card:hover{transform:translateY(-3px)}
.mose-thumb{position:relative;display:block;border-radius:18px;overflow:hidden;background:#eef0f3;box-shadow:inset 0 0 0 1px rgb(255 255 255/.5),inset 0 1px 0 rgb(255 255 255/.7)}
.mose-thumb::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,rgb(255 255 255/.28),transparent 38%)}
.mose-thumb img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}
.mose-expand{position:absolute;top:10px;right:10px;width:32px;height:32px;border-radius:50%;background:#fff;color:#222;display:grid;place-items:center}
.mose-meta{display:flex;align-items:center;gap:8px;padding:14px 4px 4px}
.mose-meta div{flex:1;display:grid}.mose-meta a{color:var(--ink);font-weight:650;text-decoration:none}
.mose-meta small{opacity:.6}.mose-meta button{border:1px solid var(--line);background:transparent;color:var(--ink);width:36px;height:36px;border-radius:50%;cursor:pointer;display:grid;place-items:center}
.mose-meta button.on{background:var(--ink);color:var(--page)}
.mose-back{display:inline-flex;gap:6px;align-items:center;border:0;background:none;color:var(--ink);cursor:pointer;font-size:15px;padding:6px 0;margin-bottom:14px}
.mose-detail{display:grid;grid-template-columns:260px 1fr;gap:22px;align-items:start}
.mose-detail.collapsed{grid-template-columns:1fr}
.mose-side{border:1px solid var(--glass-line);border-radius:24px;padding:16px;background:linear-gradient(160deg,color-mix(in srgb,#fff 30%,transparent),transparent 40%),var(--glass);backdrop-filter:blur(14px) saturate(1.6);box-shadow:var(--glass-hi);position:sticky;top:86px;max-height:calc(100vh - 110px);overflow:auto}
.mose-side-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.mose-side-head button{border:0;background:none;color:var(--ink);opacity:.65;cursor:pointer}
.mose-side .mose-search{width:100%;box-sizing:border-box;margin-bottom:10px}.mose-side .mose-search input{width:100%}
.mose-side h2{font-size:13px;opacity:.6;display:flex;justify-content:space-between;margin:18px 4px 6px}
.mose-side nav a{display:block;padding:8px 10px;border-radius:10px;color:var(--ink);text-decoration:none}
.mose-side nav a:hover{background:var(--surface)}.mose-side nav a.on{background:var(--ink);color:var(--page);font-weight:650}
.mose-stage{position:relative;border:1px solid var(--glass-line);border-radius:30px;background:linear-gradient(150deg,rgb(255 255 255/.55),transparent 42%),#e9edf3;color:#222;padding:56px 28px 22px;display:grid;justify-items:center;gap:18px;overflow:hidden;box-shadow:var(--glass-hi)}
.mose-stage::before{content:'';position:absolute;inset:0;pointer-events:none;border-radius:inherit;background:linear-gradient(115deg,rgb(255 255 255/.35),transparent 34%,transparent 72%,rgb(160 200 255/.16));box-shadow:inset 0 1px 0 rgb(255 255 255/.8),inset 0 0 0 1px rgb(255 255 255/.35)}
.mose-stage.dark{background:#151517;color:#f1f1f3}
.mose-stage:fullscreen{border-radius:0;align-content:center}
.mose-stage-tools{position:absolute;top:16px;right:16px;z-index:2;display:flex;gap:4px;background:rgb(255 255 255/.55);backdrop-filter:blur(16px) saturate(1.8);border:1px solid rgb(255 255 255/.65);border-radius:999px;padding:5px;box-shadow:inset 0 1px 0 rgb(255 255 255/.9),0 8px 24px rgb(30 50 90/.14)}
.mose-stage-tools button{border:0;background:transparent;width:34px;height:34px;border-radius:50%;cursor:pointer;display:grid;place-items:center;color:#222}
.mose-host{display:grid;justify-items:center;width:100%}.mose-host>*{max-width:100%}
.mose-hint{opacity:.65;margin:0;text-align:center}
.mose-main h1{margin:24px 0 6px}.mose-main h1 small{font-size:15px;opacity:.6;font-weight:500}
.mose-panel{border:1px solid var(--glass-line);border-radius:24px;margin-top:20px;background:linear-gradient(160deg,color-mix(in srgb,#fff 28%,transparent),transparent 38%),var(--glass);backdrop-filter:blur(14px) saturate(1.6);box-shadow:var(--glass-hi);overflow:hidden}
.mose-tabs{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:14px;border-bottom:1px solid var(--line)}
.mose-copy{margin-left:auto;display:inline-flex;gap:6px;align-items:center}
.mose-panel pre{white-space:pre-wrap;word-break:break-word;padding:20px;margin:0;font:14px/1.75 ui-monospace,monospace;max-height:520px;overflow:auto}
.mose-api{padding:6px 20px 20px;overflow:auto}.mose-api table{border-collapse:collapse;width:100%;margin-bottom:18px}
.mose-api th,.mose-api td{border-bottom:1px solid var(--line);text-align:left;padding:8px;font-size:14px}
.mose-credit{text-align:center;opacity:.6;font-size:13px;margin-top:36px}.mose-credit a{color:inherit}
.mose-sentinel{text-align:center;opacity:.6;padding:22px;font-size:13px}
.mose-skeleton{display:grid;justify-items:center;gap:14px;width:min(520px,100%);padding:28px 0;color:inherit;opacity:.75}
.mose-skeleton span{width:100%;height:180px;border-radius:22px;background:linear-gradient(100deg,rgb(120 140 170/.16) 40%,rgb(255 255 255/.55) 50%,rgb(120 140 170/.16) 60%);background-size:200% 100%;animation:mose-shimmer 1.2s linear infinite}
.mose-skeleton p{margin:0;font-size:14px}
@keyframes mose-shimmer{to{background-position:-200% 0}}
@media(prefers-reduced-motion:reduce){.mose-skeleton span{animation:none}}
@media(max-width:820px){.mose-detail{grid-template-columns:1fr}.mose-side{position:static;max-height:320px}}
</style>
