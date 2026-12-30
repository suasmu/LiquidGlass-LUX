<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Check, CodeXml, Copy, Download, Search, X } from 'lucide-vue-next'
import ReactHost from './ReactHost.vue'
import SectionTabs from './SectionTabs.vue'
import { jellyIconNames, jellySounds, jellyUiNames } from './jelly-catalog'
import { fetchJellySource, jellySlugOf } from './jelly-react'

// Jelly 切面（与组件/交互并排页签）：按 madeofjelly 原站三页签
// Icons / Components / Sounds，分类 All/AI/Controls/Workspace/Everyday，
// 三列大灰卡、卡内左下名称、右下浮动圆按钮（</> 源码、小果冻复制引入）。
// 图标 293（Vue 版原样）、组件 102（React 原件挂载）、声音 24，MIT 署名保留。
type Tab = 'icons' | 'components' | 'sounds'
const tab = ref<Tab>('icons')
const cats = ['All', 'AI', 'Controls', 'Workspace', 'Everyday'] as const
const cat = ref<(typeof cats)[number]>('All')
const query = ref('')

const AI = new Set('Agent Sparkles Model Sources Context Connect Workflow Approval Knowledge Memory Reasoning Plan Queue RunLog Checkpoint Restore Diff Prompt Voice ThumbsUp ThumbsDown NewChat Thread Typing Summarize Rewrite ReadAloud DeepResearch Quote Handoff Guardrails TokenUsage TemporaryChat PromptLibrary Brain BotTeam CodeReview Sandbox ToolCall StructuredOutput Variable Trigger Parallel Evaluation Trace Temperature Vector Stream Citation Incognito ImageGenerate Canvas Transcribe ScanText Translate Wand AIRewriteToolbar AgentActivity AgentCanvas AgentHandoff AgentQueue ContextAttachment ContextMeter GenerationHistory InlineCitation LiveCollaboration MemorySaved MessageBranch ModelComparison ModelSelector PromptInput PromptVariables ReasoningTree SpeechInput StreamingResponse Suggestion ThinkingIndicator ToolApproval ToolCall Transcription UsageCredits VoiceOrb Artifact WebPreview Question'.split(' '))
const CONTROLS = new Set('Reply Repost Like Views Bookmark Share Bell Lock Timer Download Trash Star Play Volume Mic Attach Send Stop Retry Copy Edit Check Undo Plus More Filter Sort Pin Close Chevron ExternalLink Upload Export Warning Key Eye Expand ArrowRight Pause Enter Cursor Sliders List Grid Checklist Menu Minus Redo Command DragHandle Help Info MarkRead Toggle Radio Crop Rotate Flip Bold Italic Underline Strikethrough Heading AlignCenter Indent Scissors Pipette Frame PenTool Ruler Mute NextTrack Shuffle Playlist Captions PictureInPicture Record Timeline ChevronsUpDown Clock CircleX CircleAlert Hash Type Keyboard FolderOpen Swap CalendarClock FolderPlus Verified Loader ZoomIn ZoomOut Minimize AnimatedCounter ColorPicker CommandMenu CommandSearch ConfirmDelete CopyButton DownloadButton ElasticPopover FileDropzone FileUpload FilterChips FloatingToolbar HoldToConfirm JellySlider LiquidTabs MagneticDock NotificationToggle OtpInput Pagination PasswordInput PricingToggle ProgressRing PullToRefresh ReactionBar Resizable SeatStepper SegmentedControl SortSelect StackedNotifications StatusPicker SwipeToDelete TagInput TimePicker Toast UndoToast ViewSwitcher Breadcrumb MultiSelect'.split(' '))
const WORK = new Set('Camera Mail Folder Calendar Location Cart Wallet Gift File Image Globe Code Terminal Tools Branch User Inbox Users History Table Board Columns Group Tag Priority Status Assign Invite Mention Archive Link Database Sidebar Activity Billing Workspace Monitor Smartphone Emoji Subtask Briefcase Contact Ticket Form Report Calculator CreditCard Bank Coupon Import Zip Spreadsheet Presentation HardDrive Commit Repository Bug Server Network Puzzle Fingerprint Password RemoveUser SwitchAccount ShieldAlert Phone Bluetooth Battery Watch Laptop Compass Navigation Barcode Alarm Headphones Gallery SwitchCamera Devices Forward Snooze Sticker ScheduleSend Map Train Coffee Cookie Accessibility HeartPulse AssigneePicker Attachments AvatarStack BulkActions CommitCard ContextAttachment DataTable DateRange ExpandableSidebar FileTree GitHubStar HoverCard InlineEdit IntegrationCard InviteMember KanbanCard MentionInput NotificationInbox OnboardingChecklist Plan ReorderList ShareAccess SourceStack Subscribe TeamSwitcher TestResults ApiKeyReveal Checkpoint2 DailyGoal DailyStreak DeployStatus FollowUpComposer'.split(' '))
const catOf = (name: string) => AI.has(name) ? 'AI' : CONTROLS.has(name) ? 'Controls' : WORK.has(name) ? 'Workspace' : 'Everyday'
const spaced = (n: string) => n.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/\bAI\b/g, 'AI').replace('Otp', 'OTP')

interface Card { key: string; name: string; label: string; cat: string; importCode: string; sourcePath?: string; sourceName?: string }
const iconCards = computed<Card[]>(() => jellyIconNames.map(name => ({
  key: 'icon-' + name, name, label: spaced(name), cat: catOf(name),
  importCode: `import { Jelly${name} } from 'madeofjelly/vue'`,
  sourcePath: `/jelly-src/icons/Jelly${name}.jsx`, sourceName: `Jelly${name}.jsx`,
})))
const uiCards = computed<Card[]>(() => jellyUiNames.map(name => ({
  key: 'ui-' + name, name, label: spaced(name), cat: catOf(name),
  importCode: `import { ${name} } from 'madeofjelly/ui/${name}'`,
  sourcePath: `/jelly-src/ui/${name}.tsx`, sourceName: `${name}.tsx`,
})))
const soundCards = computed<Card[]>(() => jellySounds.map(s => ({
  key: 'sound-' + s.path, name: s.fn, label: s.label, cat: 'Controls',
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

const sourceCard = ref<Card>()
const sourceText = ref('')
async function openSource(card: Card) {
  sourceCard.value = card
  document.body.style.overflow = 'hidden'
  if (!card.sourcePath) {
    sourceText.value = card.importCode + `\n\n// 在用户手势里调用：\n${card.name}({ volume: 0.5 })\n\n// Jelly sounds © 2026 Minwook Shin，MIT 许可证`
    return
  }
  sourceText.value = '源码加载中…'
  try { sourceText.value = await fetchJellySource(card.sourcePath) } catch { sourceText.value = '源码加载失败，请刷新重试。' }
}
function closeSource() { sourceCard.value = undefined; document.body.style.overflow = '' }
function onKey(e: KeyboardEvent) { if (e.key === 'Escape') closeSource() }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' })
</script>

<template>
  <div class="jelly-page">
    <div class="jelly-switch"><SectionTabs active="jelly" /></div>
    <section class="jelly-hero">
      <h1>{{ tab === 'icons' ? 'Icons' : tab === 'components' ? 'UI' : 'Sounds' }} with a little
        <span class="jelly-bounce" aria-label="bounce"><i>b</i><i>o</i><i>u</i><i>n</i><i>c</i><i>e</i></span></h1>
      <p v-if="tab === 'icons'">293 个动画图标，悬停或点击就会弹跳，源码按 MIT 许可证下载。</p>
      <p v-else-if="tab === 'components'">102 个免费 React 动画组件，点开就能玩，源码按 MIT 许可证下载。</p>
      <p v-else>24 个交互声音，点卡片试听，引入后在用户手势里调用。</p>
      <div class="jelly-managers" role="tablist" aria-label="包管理器">
        <button v-for="m in managers" :key="m.id" role="tab" :aria-selected="manager.id === m.id" :class="{ on: manager.id === m.id }" @click="manager = m">{{ m.id }}</button>
      </div>
      <div class="jelly-install">
        <code>{{ manager.cmd }}</code>
        <button aria-label="复制安装命令" @click="copy(manager.cmd, 'install')"><Check v-if="copied === 'install'" :size="16" /><Copy v-else :size="16" /></button>
      </div>
      <div class="jelly-seg" role="tablist" aria-label="Jelly 内容">
        <button role="tab" :aria-selected="tab === 'icons'" :class="{ on: tab === 'icons' }" @click="tab = 'icons'"><span class="jelly-dot" aria-hidden="true" />Icons</button>
        <button role="tab" :aria-selected="tab === 'components'" :class="{ on: tab === 'components' }" @click="tab = 'components'">Components</button>
        <button role="tab" :aria-selected="tab === 'sounds'" :class="{ on: tab === 'sounds' }" @click="tab = 'sounds'">Sounds</button>
      </div>
      <div class="jelly-filters">
        <div class="jelly-cats" role="tablist" aria-label="分类">
          <button v-for="c in cats" :key="c" role="tab" :aria-selected="cat === c" :class="{ on: cat === c }" @click="cat = c">{{ c }}</button>
        </div>
        <label class="jelly-search"><Search :size="15" /><input v-model="query" type="search" placeholder="按名称筛选" aria-label="按名称筛选" /></label>
      </div>
    </section>

    <section class="jelly-grid" :aria-label="tab === 'icons' ? 'Jelly 图标' : tab === 'components' ? 'Jelly 组件' : 'Jelly 声音'">
      <article v-for="card in filtered" :key="card.key" class="jelly-card" :data-key="card.key">
        <div class="jelly-stage" :class="{ 'is-sound': tab === 'sounds' }" @click="tab === 'sounds' ? playSound(card) : undefined">
          <template v-if="shown.has(card.key)">
            <component :is="iconComp(card.name)" v-if="tab === 'icons'" :size="76" trigger="hover" />
            <ReactHost v-else-if="tab === 'components'" :slug="jellySlugOf(card.name)" />
            <span v-else class="jelly-wave" aria-hidden="true"><i v-for="n in 18" :key="n" :style="{ height: (10 + ((n * 37) % 34)) + 'px' }" /></span>
          </template>
          <span v-else class="jelly-wait" aria-hidden="true" />
          <span class="jelly-card-name">{{ card.label }}</span>
          <span class="jelly-float">
            <button class="jelly-float-btn is-code" :title="'查看 ' + card.label + ' 源码'" :aria-label="'查看 ' + card.label + ' 源码'" @click.stop="openSource(card)"><CodeXml :size="17" /></button>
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

    <div v-if="sourceCard" class="jelly-overlay" role="dialog" aria-modal="true" :aria-label="sourceCard.label + ' 源码'" @click.self="closeSource">
      <div class="jelly-dialog">
        <button class="jelly-x" aria-label="关闭" @click="closeSource"><X :size="17" /></button>
        <h2>{{ sourceCard.label }} <small>{{ sourceCard.name }}</small></h2>
        <p>来自 madeofjelly（MIT 许可证，作者 Minwook Shin）。</p>
        <div class="jelly-install jelly-dialog-install">
          <code>{{ sourceCard.importCode }}</code>
          <button aria-label="复制引入代码" @click="copy(sourceCard.importCode, 'dialog')"><Check v-if="copied === 'dialog'" :size="16" /><Copy v-else :size="16" /></button>
        </div>
        <pre class="jelly-source">{{ sourceText }}</pre>
        <div class="jelly-dialog-foot">
          <a v-if="sourceCard.sourcePath" :href="sourceCard.sourcePath" :download="sourceCard.sourceName"><Download :size="15" />下载源码</a>
          <button @click="copy(sourceText, 'source')"><Check v-if="copied === 'source'" :size="15" /><Copy v-else :size="15" />{{ copied === 'source' ? '已复制' : '复制源码' }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.jelly-page{width:min(1452px,93vw);margin-inline:auto;padding:28px 0 56px}
.jelly-switch{display:flex;justify-content:center}
.jelly-hero{display:grid;justify-items:center;text-align:center;padding:44px 0 30px}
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
.jelly-seg button{display:inline-flex;align-items:center;gap:7px;border:0;background:transparent;padding:9px 26px;border-radius:999px;font-size:15px;font-weight:560;color:var(--quiet);cursor:pointer}
.jelly-seg button.on{background:var(--panel);color:var(--ink);box-shadow:0 2px 10px rgb(20 20 30/.10)}
.jelly-dot{width:15px;height:15px;border-radius:46% 54% 52% 48%/58% 58% 42% 42%;background:#f2496b;display:inline-block}
.jelly-filters{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:center;margin-top:22px}
.jelly-cats{display:flex;gap:4px;flex-wrap:wrap;justify-content:center}
.jelly-cats button{border:0;background:transparent;color:var(--quiet);font-size:14.5px;font-weight:560;padding:8px 16px;border-radius:999px;cursor:pointer}
.jelly-cats button.on{background:color-mix(in srgb,#f2496b 13%,var(--panel));color:#d92c52}
:root.dark .jelly-cats button.on{color:#ff8fab}
.jelly-search{display:flex;align-items:center;gap:7px;height:38px;padding:0 15px;border:1px solid var(--line);border-radius:999px;background:var(--panel);color:var(--quiet)}
.jelly-search input{border:0;outline:0;background:transparent;color:var(--ink);font-size:14.5px;width:150px}
.jelly-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:14px}
.jelly-stage{position:relative;display:grid;place-items:center;height:clamp(252px,21vw,362px);padding:12px;border-radius:28px;background:var(--stage);--jelly-fill:var(--panel);--jelly-ink:var(--ink);overflow:hidden}
.jelly-stage>*{max-width:100%}
.jelly-stage.is-sound{cursor:pointer}
.jelly-wait{width:76px;height:76px;border-radius:24px;background:color-mix(in srgb,var(--ink) 7%,transparent)}
.jelly-card-name{position:absolute;left:20px;bottom:16px;font-size:14px;font-weight:540;color:var(--quiet);pointer-events:none}
.jelly-float{position:absolute;right:14px;bottom:12px;display:flex;gap:8px;opacity:0;transform:translateY(4px);transition:opacity .18s ease,transform .18s ease}
.jelly-card:hover .jelly-float,.jelly-card:focus-within .jelly-float{opacity:1;transform:none}
@media(hover:none){.jelly-float{opacity:1;transform:none}}
.jelly-float-btn{width:38px;height:38px;border:0;border-radius:50%;background:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:0 2px 10px rgb(20 20 30/.14);transition:transform .15s ease}
.jelly-float-btn:hover{transform:scale(1.08)}
.jelly-float-btn.is-code{color:#9b6bff}
.jelly-float-btn.is-jelly{color:#f2496b}
.jelly-wave{display:flex;align-items:center;gap:4px;height:56px}
.jelly-wave i{width:5px;border-radius:99px;background:linear-gradient(180deg,#f2496b,#ffb02e);display:block}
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
@media(max-width:900px){.jelly-hero h1{font-size:clamp(34px,10.5vw,52px)}.jelly-grid{grid-template-columns:1fr}.jelly-hero{padding-top:30px}.jelly-seg button{padding:8px 18px}}
</style>
