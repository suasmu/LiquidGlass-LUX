<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { Check, Copy, Download, Search, X } from 'lucide-vue-next'
import ReactHost from './ReactHost.vue'
import { fetchJellySource, jellyRegistry } from './jelly-react'

// Jelly 独立页（2026-12-30 Jiang 点名）：排版参照 madeofjelly.com/components
// ——居中大标题、安装命令、分类筛选、三列大卡、卡下标题与源码按钮；
// 配色与圆角换成本站变量。组件是 madeofjelly 的 React 原件（MIT，作者
// Minwook Shin），本站以 React 运行时挂载进 Vue 页面，不改写。
// 首选 28 个 AI 类，与交互页重复的 36 个不收。
interface JellyItem { slug: string; zh: string; desc: string; cat: string }
const items: JellyItem[] = [
  { slug: 'jelly-agent-activity', zh: '智能体活动流', desc: '智能体执行步骤的实时活动流。', cat: '智能体' },
  { slug: 'jelly-agent-canvas', zh: '智能体画布', desc: '可拖动智能体光标的协作画布。', cat: '智能体' },
  { slug: 'jelly-agent-handoff', zh: '智能体交接', desc: '任务在两个智能体之间交接。', cat: '智能体' },
  { slug: 'jelly-agent-queue', zh: '智能体队列', desc: '智能体任务队列逐个执行。', cat: '智能体' },
  { slug: 'jelly-tool-call', zh: '工具调用卡', desc: '工具调用过程与结果卡。', cat: '智能体' },
  { slug: 'jelly-tool-approval', zh: '工具调用审批', desc: '智能体调用工具前等你批准。', cat: '智能体' },
  { slug: 'jelly-reasoning-tree', zh: '推理树', desc: '推理步骤树形展开收起。', cat: '智能体' },
  { slug: 'jelly-live-collaboration', zh: '实时协作光标', desc: '多人协作时的实时光标与头像。', cat: '智能体' },
  { slug: 'jelly-ai-rewrite-toolbar', zh: 'AI 改写工具条', desc: '选中文字后用 AI 改写语气与长度。', cat: '生成与工具' },
  { slug: 'jelly-streaming-response', zh: '流式回复', desc: 'AI 回复逐字流式输出。', cat: '生成与工具' },
  { slug: 'jelly-prompt-variables', zh: '提示词变量', desc: '提示词里的变量逐个填选。', cat: '生成与工具' },
  { slug: 'jelly-message-branch', zh: '消息分支', desc: '同一问题多个回答分支切换。', cat: '生成与工具' },
  { slug: 'jelly-model-comparison', zh: '模型对比', desc: '两个模型回答并排对比投票。', cat: '生成与工具' },
  { slug: 'jelly-generation-history', zh: '生成历史', desc: '历次生成记录列表与回选。', cat: '生成与工具' },
  { slug: 'jelly-artifact', zh: '产物卡', desc: 'AI 生成产物的预览与源码卡。', cat: '生成与工具' },
  { slug: 'jelly-web-preview', zh: '网页预览', desc: '生成网页的预览与源码切换。', cat: '生成与工具' },
  { slug: 'jelly-sandbox', zh: '代码沙盒运行', desc: '代码片段在沙盒里运行出结果。', cat: '生成与工具' },
  { slug: 'jelly-inline-diff', zh: '行内差异对比', desc: '改写前后文字的行内差异。', cat: '生成与工具' },
  { slug: 'jelly-inline-citation', zh: '行内引用', desc: '正文里的引用标记与来源卡。', cat: '生成与工具' },
  { slug: 'jelly-transcription', zh: '语音转文字', desc: '语音转写文字跟随播放高亮。', cat: '生成与工具' },
  { slug: 'jelly-context-meter', zh: '上下文用量表', desc: '上下文窗口用量与剩余空间。', cat: '状态与反馈' },
  { slug: 'jelly-usage-credits', zh: '用量额度', desc: '额度消耗与剩余用量。', cat: '状态与反馈' },
  { slug: 'jelly-deploy-status', zh: '部署状态', desc: '部署进度与状态反馈。', cat: '状态与反馈' },
  { slug: 'jelly-checkpoint', zh: '检查点恢复', desc: '恢复到之前保存的检查点。', cat: '状态与反馈' },
  { slug: 'jelly-memory-saved', zh: '记忆已保存', desc: 'AI 记住偏好时的保存反馈。', cat: '状态与反馈' },
  { slug: 'jelly-api-key-reveal', zh: '密钥显隐', desc: 'API 密钥默认隐藏，点击限时显示。', cat: '状态与反馈' },
  { slug: 'jelly-achievement-unlock', zh: '成就解锁', desc: '解锁成就时弹跳展开的徽章卡。', cat: '状态与反馈' },
  { slug: 'jelly-daily-streak', zh: '连续打卡', desc: '连续打卡天数与今日打卡。', cat: '状态与反馈' },
]
const cats = ['全部', '智能体', '生成与工具', '状态与反馈']
const cat = ref('全部')
const query = ref('')
const filtered = computed(() => items.filter(i =>
  (cat.value === '全部' || i.cat === cat.value) &&
  [i.zh, jellyRegistry[i.slug].name, i.desc].join(' ').toLowerCase().includes(query.value.trim().toLowerCase())))

const managers = [
  { id: 'npm', cmd: 'npm install madeofjelly' },
  { id: 'pnpm', cmd: 'pnpm add madeofjelly' },
  { id: 'Yarn', cmd: 'yarn add madeofjelly' },
  { id: 'Bun', cmd: 'bun add madeofjelly' },
  { id: 'Deno', cmd: 'deno add npm:madeofjelly' },
]
const manager = ref(managers[0])
const copied = ref('')
async function copy(text: string, key: string) {
  try { await navigator.clipboard.writeText(text); copied.value = key; setTimeout(() => copied.value = '', 1600) } catch { copied.value = '' }
}
const importOf = (i: JellyItem) => `import { ${jellyRegistry[i.slug].name} } from 'madeofjelly/ui/${jellyRegistry[i.slug].name}'`

// 卡片接近视口才挂 React 组件（28 个根节点分批挂，避免进页扎堆）
const shown = ref<Set<string>>(new Set())
let observer: IntersectionObserver | undefined
function observeCards() {
  observer?.disconnect()
  observer = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) {
      shown.value = new Set(shown.value).add((e.target as HTMLElement).dataset.slug!)
      observer?.unobserve(e.target)
    }
  }, { rootMargin: '600px' })
  document.querySelectorAll<HTMLElement>('.jelly-card').forEach(el => observer?.observe(el))
}
onMounted(observeCards)
onBeforeUnmount(() => observer?.disconnect())

// 源码弹窗（参照原站 source dialog）
const sourceItem = ref<JellyItem>()
const sourceText = ref('')
async function openSource(i: JellyItem) {
  sourceItem.value = i; sourceText.value = '源码加载中…'
  document.body.style.overflow = 'hidden'
  try { sourceText.value = await fetchJellySource(i.slug) } catch { sourceText.value = '源码加载失败，请刷新重试。' }
}
function closeSource() { sourceItem.value = undefined; document.body.style.overflow = '' }
function onKey(e: KeyboardEvent) { if (e.key === 'Escape') closeSource() }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' })
void nextTick
</script>

<template>
  <div class="jelly-page">
    <section class="jelly-hero">
      <h1>UI with a little <span class="jelly-bounce" aria-label="bounce"><i>b</i><i>o</i><i>u</i><i>n</i><i>c</i><i>e</i></span></h1>
      <p>免费的 React 动画组件，点开就能玩，源码按 MIT 许可证下载。组件来自 madeofjelly，本站以 React 运行时原样挂载。</p>
      <div class="jelly-managers" role="tablist" aria-label="包管理器">
        <button v-for="m in managers" :key="m.id" role="tab" :aria-selected="manager.id === m.id" :class="{ on: manager.id === m.id }" @click="manager = m">{{ m.id }}</button>
      </div>
      <div class="jelly-install">
        <code>{{ manager.cmd }}</code>
        <button :aria-label="'复制安装命令'" @click="copy(manager.cmd, 'install')"><Check v-if="copied === 'install'" :size="16" /><Copy v-else :size="16" /></button>
      </div>
      <div class="jelly-seg" aria-label="Jelly 内容">
        <a href="https://madeofjelly.com" target="_blank" rel="noreferrer">图标</a>
        <span class="on">组件</span>
        <a href="https://madeofjelly.com" target="_blank" rel="noreferrer">声音</a>
      </div>
      <div class="jelly-filters">
        <div class="jelly-cats" role="tablist" aria-label="组件分类">
          <button v-for="c in cats" :key="c" role="tab" :aria-selected="cat === c" :class="{ on: cat === c }" @click="cat = c; nextTick(observeCards)">{{ c }}</button>
        </div>
        <label class="jelly-search"><Search :size="15" /><input v-model="query" type="search" placeholder="按名称筛选" aria-label="按名称筛选组件" @input="nextTick(observeCards)" /></label>
      </div>
    </section>

    <section class="jelly-grid" aria-label="Jelly React 组件">
      <article v-for="i in filtered" :key="i.slug" class="jelly-card" :data-slug="i.slug">
        <div class="jelly-stage">
          <ReactHost v-if="shown.has(i.slug)" :slug="i.slug" />
          <span v-else class="jelly-wait" aria-hidden="true" />
        </div>
        <div class="jelly-caption">
          <strong>{{ i.zh }}<small>{{ jellyRegistry[i.slug].name }}</small></strong>
          <span class="jelly-actions">
            <button @click="copy(importOf(i), i.slug)"><Check v-if="copied === i.slug" :size="14" /><Copy v-else :size="14" />{{ copied === i.slug ? '已复制' : '引入' }}</button>
            <button @click="openSource(i)">源码</button>
          </span>
        </div>
      </article>
      <p v-if="!filtered.length" class="jelly-empty">没有符合条件的组件。<button @click="cat = '全部'; query = ''; nextTick(observeCards)">清空筛选</button></p>
    </section>

    <p class="jelly-credit">Jelly 组件 © 2026 Minwook Shin（madeofjelly），<a href="/jelly-src/LICENSE-madeofjelly.txt">MIT 许可证</a> · 共 {{ items.length }} 个 React 组件，与本站交互页重复的未收录</p>

    <div v-if="sourceItem" class="jelly-overlay" role="dialog" aria-modal="true" :aria-label="sourceItem.zh + ' 源码'" @click.self="closeSource">
      <div class="jelly-dialog">
        <button class="jelly-x" aria-label="关闭" @click="closeSource"><X :size="17" /></button>
        <h2>{{ sourceItem.zh }} <small>{{ jellyRegistry[sourceItem.slug].name }}</small></h2>
        <p>{{ sourceItem.desc }}React 组件，来自 madeofjelly（MIT 许可证，作者 Minwook Shin）。</p>
        <div class="jelly-install jelly-dialog-install">
          <code>{{ importOf(sourceItem) }}</code>
          <button aria-label="复制引入代码" @click="copy(importOf(sourceItem), 'dialog')"><Check v-if="copied === 'dialog'" :size="16" /><Copy v-else :size="16" /></button>
        </div>
        <pre class="jelly-source">{{ sourceText }}</pre>
        <div class="jelly-dialog-foot">
          <a :href="'/jelly-src/' + jellyRegistry[sourceItem.slug].name + '.tsx'" :download="jellyRegistry[sourceItem.slug].name + '.tsx'"><Download :size="15" />下载源码</a>
          <button @click="copy(sourceText, 'source')"><Check v-if="copied === 'source'" :size="15" /><Copy v-else :size="15" />{{ copied === 'source' ? '已复制' : '复制源码' }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.jelly-page{width:min(1452px,93vw);margin-inline:auto;padding:28px 0 56px}
.jelly-hero{display:grid;justify-items:center;text-align:center;padding:54px 0 30px}
.jelly-hero h1{font-size:clamp(42px,6vw,86px);line-height:1.05;font-weight:640;letter-spacing:-.035em;color:var(--ink)}
.jelly-bounce{white-space:nowrap}.jelly-bounce i{font-style:normal;display:inline-block}
.jelly-bounce i:nth-child(1){color:#3d9bff}.jelly-bounce i:nth-child(2){color:#f2496b}
.jelly-bounce i:nth-child(3){color:#ffb02e}.jelly-bounce i:nth-child(4){color:#20c47c}
.jelly-bounce i:nth-child(5){color:#9b6bff}.jelly-bounce i:nth-child(6){color:#ff6a3d}
.jelly-hero p{margin-top:18px;max-width:620px;font-size:15.5px;line-height:1.65;color:var(--quiet)}
.jelly-managers{display:flex;gap:6px;margin-top:34px;flex-wrap:wrap;justify-content:center}
.jelly-managers button{border:0;background:transparent;color:var(--quiet);font-size:14px;font-weight:560;padding:7px 15px;border-radius:999px;cursor:pointer}
.jelly-managers button.on{background:var(--surface);color:var(--ink)}
.jelly-install{display:flex;align-items:center;gap:14px;margin-top:10px;background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:8px 10px 8px 22px;max-width:94vw}
.jelly-install code{font:14px var(--mono);color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.jelly-install button{flex:none;width:34px;height:34px;border:0;border-radius:50%;background:var(--panel);color:var(--ink);display:grid;place-items:center;cursor:pointer;box-shadow:0 1px 4px rgb(20 20 30/.08)}
.jelly-seg{display:flex;gap:4px;margin-top:44px;background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:4px}
.jelly-seg a,.jelly-seg span{padding:9px 26px;border-radius:999px;font-size:15px;font-weight:560;color:var(--quiet)}
.jelly-seg .on{background:var(--panel);color:var(--ink);box-shadow:0 2px 10px rgb(20 20 30/.10)}
.jelly-filters{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:center;margin-top:22px}
.jelly-cats{display:flex;gap:4px;flex-wrap:wrap;justify-content:center}
.jelly-cats button{border:0;background:transparent;color:var(--quiet);font-size:14.5px;font-weight:560;padding:8px 16px;border-radius:999px;cursor:pointer}
.jelly-cats button.on{background:color-mix(in srgb,#f2496b 13%,var(--panel));color:#d92c52}
:root.dark .jelly-cats button.on{color:#ff8fab}
.jelly-search{display:flex;align-items:center;gap:7px;height:38px;padding:0 15px;border:1px solid var(--line);border-radius:999px;background:var(--panel);color:var(--quiet)}
.jelly-search input{border:0;outline:0;background:transparent;color:var(--ink);font-size:14.5px;width:150px}
.jelly-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:14px}
.jelly-stage{display:grid;place-items:center;height:clamp(252px,21vw,362px);padding:12px;border-radius:28px;background:var(--stage);--jelly-fill:var(--panel);--jelly-ink:var(--ink);overflow:hidden}
.jelly-stage>*{max-width:100%}
.jelly-wait{width:120px;height:44px;border-radius:999px;background:color-mix(in srgb,var(--ink) 7%,transparent)}
.jelly-caption{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 9px 4px}
.jelly-caption strong{font-size:16px;font-weight:580;letter-spacing:-.02em;color:var(--ink);display:flex;align-items:baseline;gap:8px;min-width:0}
.jelly-caption small{font-size:12.5px;font-weight:500;color:var(--quiet);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.jelly-actions{display:flex;gap:4px;flex:none}
.jelly-actions button{display:inline-flex;align-items:center;gap:5px;border:0;background:transparent;color:var(--quiet);font-size:14px;font-weight:560;padding:7px 11px;border-radius:999px;cursor:pointer}
.jelly-actions button:hover{background:var(--surface);color:var(--ink)}
.jelly-empty{grid-column:1/-1;text-align:center;color:var(--quiet);padding:50px 0;font-size:15px}
.jelly-empty button{border:0;background:none;color:var(--accent);cursor:pointer;font-size:15px}
.jelly-credit{text-align:center;opacity:.6;font-size:13px;margin-top:40px;color:var(--ink)}
.jelly-credit a{color:inherit;text-decoration:underline}
.jelly-overlay{position:fixed;inset:0;z-index:80;display:grid;place-items:center;padding:16px;background:rgb(20 20 30/.38);backdrop-filter:blur(6px)}
.jelly-dialog{position:relative;width:min(640px,94vw);max-height:92svh;overflow:auto;border-radius:28px;background:var(--panel);color:var(--ink);padding:26px;box-shadow:0 24px 80px rgb(0 0 0/.22)}
.jelly-dialog h2{font-size:24px;font-weight:640;letter-spacing:-.03em}
.jelly-dialog h2 small{font-size:14px;font-weight:520;color:var(--quiet)}
.jelly-dialog>p{margin-top:10px;font-size:15px;line-height:1.6;color:var(--quiet)}
.jelly-x{position:absolute;top:16px;right:16px;width:34px;height:34px;border:0;border-radius:50%;background:var(--surface);color:var(--ink);display:grid;place-items:center;cursor:pointer}
.jelly-dialog-install{margin-top:18px;border-radius:17px}
.jelly-source{margin-top:14px;padding:16px;background:var(--surface);border-radius:17px;font:12.5px/1.6 var(--mono);max-height:42svh;overflow:auto;white-space:pre-wrap;word-break:break-word}
.jelly-dialog-foot{display:flex;gap:8px;margin-top:16px}
.jelly-dialog-foot a,.jelly-dialog-foot button{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font-size:14px;font-weight:560;padding:9px 16px;border-radius:999px;cursor:pointer}
@media(max-width:900px){.jelly-hero h1{font-size:clamp(34px,10.5vw,52px)}.jelly-grid{grid-template-columns:1fr}.jelly-hero{padding-top:30px}.jelly-seg a,.jelly-seg span{padding:8px 18px}}
</style>
