<script setup lang="ts">
// 首页交互组件展开：与交互页双栏弹窗一致（左真实组件可玩、右 AI 提示词/MCP/使用场景）。
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { Check, Contrast, Copy, RotateCcw, SlidersHorizontal } from 'lucide-vue-next'
import ExpandModal, { type ExpandOrigin } from './ExpandModal.vue'

export interface MoseExpandItem {
  slug: string; title: string; zh: string; desc: string; hint: string; prompt: string
  props: string[][]; events: string[][]; example: string; group: string
}

const props = defineProps<{ item: MoseExpandItem; items: MoseExpandItem[]; origin?: ExpandOrigin | null; returnSelector?: string }>()
const emit = defineEmits<{ close: [] }>()
const router = useRouter()
const current = ref(props.item)
const host = ref<HTMLElement>()
const loading = ref(true)
const copied = ref(false)
const swap = ref(false)
const showParams = ref(false)
function applyProp(name: string, value: string) {
  const el = host.value?.firstElementChild as HTMLElement | null
  if (el) el.setAttribute(name, value)
}
const modal = ref<InstanceType<typeof ExpandModal>>()
const endpoint = computed(() => `https://suasm.com/api/mcp/${current.value.slug}`)
const mcpConfig = computed(() => JSON.stringify({ mcpServers: { ['suasm-' + current.value.slug]: { url: endpoint.value } } }, null, 2))

const loaded = new Map<string, Promise<void>>()
function loadComponent(slug: string) {
  if (customElements.get('motion-' + slug)) return Promise.resolve()
  if (!loaded.has(slug)) loaded.set(slug, new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = `/mose/components/${slug}.js?v=20261225e`
    s.onload = () => resolve()
    s.onerror = () => reject(new Error(slug))
    document.head.append(s)
  }))
  return loaded.get(slug)!
}
let seq = 0
async function mount() {
  const id = ++seq
  loading.value = true
  await nextTick()
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
  if (!host.value) { loading.value = false; return }
  const slug = current.value.slug
  host.value.replaceChildren()
  try {
    await loadComponent(slug)
    if (id !== seq || current.value.slug !== slug || !host.value) return
    const tpl = document.createElement('template')
    tpl.innerHTML = current.value.example
    const el = tpl.content.firstElementChild
    if (el && el.localName === 'motion-' + slug) {
      host.value.replaceChildren(el)
      requestAnimationFrame(() => requestAnimationFrame(fitZoom))
    }
  } catch {
    if (host.value) host.value.textContent = '组件加载失败，请换一个试试。'
  } finally {
    if (current.value.slug === slug) loading.value = false
  }
}
// 展开里组件按 lol 比例放大（小组件放大至 1.5 倍封顶），大组件按 stage 适配不溢出；zoom 布局级放大不糊
function fitZoom() {
  const stage = host.value?.closest('.expand-stage') as HTMLElement | null
  const el = host.value?.firstElementChild as HTMLElement | null
  if (!host.value || !stage || !el) return
  host.value.style.zoom = '1'
  host.value.style.width = ''
  const r = el.getBoundingClientRect()
  if (!r.width || !r.height) return
  const availW = Math.max(200, Math.min(stage.clientWidth - 48, stage.clientWidth * .634))
  const availH = Math.max(160, Math.min(stage.clientHeight - 128, stage.clientHeight * .70))
  const z = Math.max(.35, Math.min(1.5, availW / r.width, availH / r.height))
  host.value.style.width = Math.ceil(r.width) + 'px'
  host.value.style.zoom = String(+z.toFixed(3))
}
onMounted(() => {
  mount()
  // 放大/退出放大时舞台尺寸变化，重新适配组件缩放
  const ro = new ResizeObserver(() => requestAnimationFrame(fitZoom))
  const stage = host.value?.closest('.expand-stage')
  if (stage) ro.observe(stage)
})
watch(current, mount)

function step(dir: number) {
  const list = props.items.length ? props.items : [current.value]
  const i = list.findIndex(x => x.slug === current.value.slug)
  current.value = list[(i + dir + list.length) % list.length]
  copied.value = false
}
async function copy() {
  try {
    await navigator.clipboard.writeText((modal.value?.tab ?? 0) === 1 ? mcpConfig.value : current.value.prompt)
    copied.value = true
    setTimeout(() => copied.value = false, 1600)
  } catch { copied.value = false }
}
function detail() {
  emit('close')
  void router.push('/interaction/' + current.value.slug)
}
</script>

<template>
  <ExpandModal ref="modal" frame="mose" fullscreenable
    :title="current.zh" :subtitle="current.title" :group="current.group"
    :tabs="['AI 提示词', 'MCP', '使用场景']"
    cta-label="复制 AI 提示词" detail-label="查看完整详情"
    :hint="current.hint.replace(/。$/, '')"
    :origin="origin" :return-selector="returnSelector"
    @close="emit('close')" @prev="step(-1)" @next="step(1)" @cta="copy" @detail="detail">
    <template #tools>
      <button v-if="current.props.length" title="调整参数" aria-label="调整参数" @click="showParams = !showParams"><SlidersHorizontal :size="19" /></button>
      <button title="复位组件" aria-label="复位组件" @click="mount"><RotateCcw :size="19" /></button>
      <button title="切换预览背景" aria-label="切换预览背景" @click="swap = !swap"><Contrast :size="19" /></button>
    </template>
    <template #preview>
      <div class="mose-expand-wrap" :class="{ dark: swap }">
        <div v-if="showParams && current.props.length" class="mose-expand-params">
          <label v-for="pr in current.props" :key="pr[0]"><span>{{ pr[0] }}</span><input :value="pr[2]" @change="applyProp(pr[0], ($event.target as HTMLInputElement).value)"></label>
        </div>
        <p v-if="loading" class="mose-expand-loading" role="status">组件加载中…</p>
        <div ref="host" class="mose-expand-host" :key="current.slug" />
      </div>
    </template>
    <template #body="{ tab }">
      <template v-if="tab === 0">
        <h3><span>01</span>设计目标</h3><p>{{ current.desc }}</p>
        <h3><span>02</span>基础与布局</h3>
        <p>使用原生 HTML、CSS 和 JavaScript，注册 <code>motion-{{ current.slug }}</code>，通过开放式 Shadow DOM 隔离局部样式。以宿主宽度控制布局，320px 宽屏幕也要保留完整操作区域。</p>
        <h3><span>03</span>交互与状态</h3><p>{{ current.hint }}</p>
        <h3><span>04</span>可配置参数</h3>
        <template v-if="current.props.length">
          <p v-for="pr in current.props" :key="pr[0]"><code>{{ pr[0] }}</code> {{ pr[3] }}<template v-if="pr[2]">（默认 {{ pr[2] }}）</template></p>
        </template>
        <p v-else>无可配置参数，放入页面即可使用。</p>
        <h3><span>05</span>事件与资源</h3>
        <template v-if="current.events.length">
          <p v-for="ev in current.events" :key="ev[0]"><code>{{ ev[0] }}</code> {{ ev[1] }}</p>
        </template>
        <p v-else>不派发自定义事件，状态在组件内部完成。</p>
        <h3><span>06</span>集成与验收</h3>
        <pre>{{ current.example }}</pre>
        <p>在窄屏、触屏、键盘与减少动态效果偏好下逐项验收，确认无横向溢出、焦点可见。</p>
      </template>
      <template v-else-if="tab === 1">
        <h3><span>01</span>MCP 服务器</h3>
        <p>把这个组件作为远程 MCP 服务器接入你的 AI 工具，AI 可以读取它的实现提示词与使用说明。</p>
        <pre>{{ endpoint }}</pre>
        <h3><span>02</span>它会提供什么</h3>
        <p><code>get_component</code> 获取组件的完整实现提示词</p>
        <p><code>get_prompt</code> 获取可直接粘贴的 AI 提示词</p>
        <p><code>get_usage</code> 获取使用场景与集成说明</p>
        <h3><span>03</span>适合谁</h3>
        <p>在 Cursor、Claude Code 等 AI 工具里开发，想让 AI 直接按规范生成这个组件的人。此地址仅可读取当前组件，无需登录。</p>
      </template>
      <template v-else>
        <h3><span>01</span>产品界面</h3><p>{{ current.desc }}</p>
        <h3><span>02</span>怎么操作</h3><p>{{ current.hint }}</p>
        <h3><span>03</span>动效原型</h3>
        <p>{{ current.group }}<template v-if="current.props.length"> · 可调参数 {{ current.props.length }} 个</template><template v-if="current.events.length"> · 事件 {{ current.events.map(e => e[0]).join('、') }}</template>。先复制 AI 提示词或连接 MCP，让 AI 按规范生成，再对照左侧预览验收。</p>
      </template>
    </template>
    <template #cta>
      <Check v-if="copied" :size="16" /><Copy v-else :size="16" />
      {{ copied ? '已复制' : (modal?.tab === 1 ? '复制 MCP 指令' : '复制 AI 提示词') }}
    </template>
  </ExpandModal>
</template>

<style scoped>
/* 舞台是居中网格，宿主默认靠内容撑宽：百分比宽组件会量成 0 被压成竖条。
   给宿主定宽、组件按自然宽（与交互页弹窗一致），再由 fitZoom 放大适配。 */
:global(.expand-host:has(.mose-expand-wrap)){width:100%}
.mose-expand-wrap{position:relative;display:grid;place-items:center;width:100%}
.mose-expand-host{display:grid;place-items:center;width:100%}
.mose-expand-host :deep(> *){max-width:100%;margin-inline:auto}
.mose-expand-loading{margin:0;color:#8a8b90;font-size:14px}
.mose-expand-wrap.dark{background:#1e1f20;border-radius:20px;padding:32px}
.mose-expand-params{position:absolute;top:-8px;right:0;z-index:4;display:grid;gap:8px;padding:14px;border-radius:16px;background:#fff;box-shadow:0 12px 40px rgb(0 0 0/.16);font-size:13px}
.mose-expand-params label{display:flex;align-items:center;gap:10px;justify-content:space-between}
.mose-expand-params input{width:110px;padding:6px 9px;border:1px solid rgb(0 0 0/.12);border-radius:8px;font:inherit}
</style>
