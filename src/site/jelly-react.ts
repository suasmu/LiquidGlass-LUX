// React 嵌入支持：本站是 Vue，madeofjelly 102 个组件只有 React 版，
// 真跑 React 原样挂载（MIT，作者 Minwook Shin），不改写。
import * as React from 'react'
import type { ComponentType, ReactNode } from 'react'

export interface JellyEntry {
  name: string
  load: () => Promise<ComponentType<Record<string, unknown>>>
  props?: () => Record<string, unknown>
  children?: () => ReactNode
}
const wait = (ms: number) => new Promise<void>(r => setTimeout(r, ms))

async function loadTranscription() {
  const { Transcription } = await import('madeofjelly/ui/Transcription')
  const words = 'Jelly components bounce a little when you touch them'.split(' ').map((text, i) => ({ text, start: i * 0.55 }))
  const Demo = () => {
    const [time, setTime] = React.useState(0)
    const [playing, setPlaying] = React.useState(false)
    React.useEffect(() => {
      if (!playing) return
      const t = setInterval(() => setTime(v => {
        const next = v + 0.1
        if (next > words.length * 0.55) { setPlaying(false); return 0 }
        return next
      }), 100)
      return () => clearInterval(t)
    }, [playing])
    return React.createElement(Transcription as never, { words, time, playing, onSeek: (sec: number) => setTime(sec), onToggle: () => setPlaying(v => !v) })
  }
  return Demo as never
}
async function loadToast() {
  const { Toast } = await import('madeofjelly/ui/Toast')
  const Demo = () => {
    const [open, setOpen] = React.useState(true)
    return React.createElement('div', { style: { display: 'grid', gap: 10, justifyItems: 'center' } },
      React.createElement('button', { onClick: () => setOpen(true), style: { border: 0, borderRadius: 999, padding: '9px 18px', background: 'var(--panel,#fff)', color: 'inherit', cursor: 'pointer', fontWeight: 560 } }, 'Show toast'),
      React.createElement(Toast as never, { open, message: 'Saved to library', onClose: () => setOpen(false), onUndo: () => setOpen(false) }))
  }
  return Demo as never
}

export const jellyRegistry: Record<string, JellyEntry> = {
  'jelly-magnetic-dock': { name: 'MagneticDock', load: async () => (await import('madeofjelly/ui/MagneticDock')).MagneticDock as never },
  'jelly-liquid-tabs': { name: 'LiquidTabs', load: async () => (await import('madeofjelly/ui/LiquidTabs')).LiquidTabs as never },
  'jelly-swipe-to-delete': { name: 'SwipeToDelete', load: async () => (await import('madeofjelly/ui/SwipeToDelete')).SwipeToDelete as never },
  'jelly-floating-toolbar': { name: 'FloatingToolbar', load: async () => (await import('madeofjelly/ui/FloatingToolbar')).FloatingToolbar as never },
  'jelly-elastic-popover': { name: 'ElasticPopover', load: async () => (await import('madeofjelly/ui/ElasticPopover')).ElasticPopover as never },
  'jelly-stacked-notifications': { name: 'StackedNotifications', load: async () => (await import('madeofjelly/ui/StackedNotifications')).StackedNotifications as never },
  'jelly-color-picker': { name: 'ColorPicker', load: async () => (await import('madeofjelly/ui/ColorPicker')).ColorPicker as never },
  'jelly-undo-toast': { name: 'UndoToast', load: async () => (await import('madeofjelly/ui/UndoToast')).UndoToast as never },
  'jelly-follow-up-composer': { name: 'FollowUpComposer', load: async () => (await import('madeofjelly/ui/FollowUpComposer')).FollowUpComposer as never },
  'jelly-voice-orb': { name: 'VoiceOrb', load: async () => (await import('madeofjelly/ui/VoiceOrb')).VoiceOrb as never },
  'jelly-prompt-variables': { name: 'PromptVariables', load: async () => (await import('madeofjelly/ui/PromptVariables')).PromptVariables as never },
  'jelly-agent-canvas': { name: 'AgentCanvas', load: async () => (await import('madeofjelly/ui/AgentCanvas')).AgentCanvas as never },
  'jelly-model-comparison': { name: 'ModelComparison', load: async () => (await import('madeofjelly/ui/ModelComparison')).ModelComparison as never },
  'jelly-memory-saved': { name: 'MemorySaved', load: async () => (await import('madeofjelly/ui/MemorySaved')).MemorySaved as never },
  'jelly-ai-rewrite-toolbar': { name: 'AIRewriteToolbar', load: async () => (await import('madeofjelly/ui/AIRewriteToolbar')).AIRewriteToolbar as never },
  'jelly-generation-history': { name: 'GenerationHistory', load: async () => (await import('madeofjelly/ui/GenerationHistory')).GenerationHistory as never },
  'jelly-kanban-card': { name: 'KanbanCard', load: async () => (await import('madeofjelly/ui/KanbanCard')).KanbanCard as never },
  'jelly-multi-select': { name: 'MultiSelect', load: async () => (await import('madeofjelly/ui/MultiSelect')).MultiSelect as never },
  'jelly-tag-input': { name: 'TagInput', load: async () => (await import('madeofjelly/ui/TagInput')).TagInput as never },
  'jelly-time-picker': { name: 'TimePicker', load: async () => (await import('madeofjelly/ui/TimePicker')).TimePicker as never },
  'jelly-pricing-toggle': { name: 'PricingToggle', load: async () => (await import('madeofjelly/ui/PricingToggle')).PricingToggle as never },
  'jelly-team-switcher': { name: 'TeamSwitcher', load: async () => (await import('madeofjelly/ui/TeamSwitcher')).TeamSwitcher as never },
  'jelly-notification-inbox': { name: 'NotificationInbox', load: async () => (await import('madeofjelly/ui/NotificationInbox')).NotificationInbox as never },
  'jelly-data-table': { name: 'DataTable', load: async () => (await import('madeofjelly/ui/DataTable')).DataTable as never },
  'jelly-expandable-sidebar': { name: 'ExpandableSidebar', load: async () => (await import('madeofjelly/ui/ExpandableSidebar')).ExpandableSidebar as never },
  'jelly-avatar-stack': { name: 'AvatarStack', load: async () => (await import('madeofjelly/ui/AvatarStack')).AvatarStack as never },
  'jelly-onboarding-checklist': { name: 'OnboardingChecklist', load: async () => (await import('madeofjelly/ui/OnboardingChecklist')).OnboardingChecklist as never },
  'jelly-file-dropzone': { name: 'FileDropzone', load: async () => (await import('madeofjelly/ui/FileDropzone')).FileDropzone as never },
  'jelly-agent-activity': { name: 'AgentActivity', load: async () => (await import('madeofjelly/ui/AgentActivity')).AgentActivity as never },
  'jelly-thinking-indicator': { name: 'ThinkingIndicator', load: async () => (await import('madeofjelly/ui/ThinkingIndicator')).ThinkingIndicator as never },
  'jelly-streaming-response': { name: 'StreamingResponse', load: async () => (await import('madeofjelly/ui/StreamingResponse')).StreamingResponse as never },
  'jelly-reasoning-tree': { name: 'ReasoningTree', load: async () => (await import('madeofjelly/ui/ReasoningTree')).ReasoningTree as never },
  'jelly-agent-handoff': { name: 'AgentHandoff', load: async () => (await import('madeofjelly/ui/AgentHandoff')).AgentHandoff as never },
  'jelly-context-attachment': { name: 'ContextAttachment', load: async () => (await import('madeofjelly/ui/ContextAttachment')).ContextAttachment as never },
  'jelly-usage-credits': { name: 'UsageCredits', load: async () => (await import('madeofjelly/ui/UsageCredits')).UsageCredits as never },
  'jelly-deploy-status': { name: 'DeployStatus', load: async () => (await import('madeofjelly/ui/DeployStatus')).DeployStatus as never, props: () => ({ onDeploy: async (report:(m:string)=>void) => { report('Building'); await wait(600); report('Uploading'); await wait(600) } }) },
  'jelly-integration-card': { name: 'IntegrationCard', load: async () => (await import('madeofjelly/ui/IntegrationCard')).IntegrationCard as never, props: () => ({ service: 'GitHub', onConnect: () => wait(600) }) },
  'jelly-api-key-reveal': { name: 'ApiKeyReveal', load: async () => (await import('madeofjelly/ui/ApiKeyReveal')).ApiKeyReveal as never, props: () => ({ value: 'jelly-demo-key-2026' }) },
  'jelly-command-search': { name: 'CommandSearch', load: async () => (await import('madeofjelly/ui/CommandSearch')).CommandSearch as never },
  'jelly-live-collaboration': { name: 'LiveCollaboration', load: async () => (await import('madeofjelly/ui/LiveCollaboration')).LiveCollaboration as never },
  'jelly-daily-streak': { name: 'DailyStreak', load: async () => (await import('madeofjelly/ui/DailyStreak')).DailyStreak as never },
  'jelly-progress-ring': { name: 'ProgressRing', load: async () => (await import('madeofjelly/ui/ProgressRing')).ProgressRing as never },
  'jelly-achievement-unlock': { name: 'AchievementUnlock', load: async () => (await import('madeofjelly/ui/AchievementUnlock')).AchievementUnlock as never },
  'jelly-daily-goal': { name: 'DailyGoal', load: async () => (await import('madeofjelly/ui/DailyGoal')).DailyGoal as never },
  'jelly-reward-button': { name: 'RewardButton', load: async () => (await import('madeofjelly/ui/RewardButton')).RewardButton as never },
  'jelly-animated-counter': { name: 'AnimatedCounter', load: async () => (await import('madeofjelly/ui/AnimatedCounter')).AnimatedCounter as never },
  'jelly-pull-to-refresh': { name: 'PullToRefresh', load: async () => (await import('madeofjelly/ui/PullToRefresh')).PullToRefresh as never, props: () => ({ onRefresh: () => wait(800) }) },
  'jelly-hold-to-confirm': { name: 'HoldToConfirm', load: async () => (await import('madeofjelly/ui/HoldToConfirm')).HoldToConfirm as never, props: () => ({ onConfirm: () => {} }) },
  'jelly-git-hub-star': { name: 'GitHubStar', load: async () => (await import('madeofjelly/ui/GitHubStar')).GitHubStar as never, props: () => ({ repo: 'minwookshin/madeofjelly', stars: 128 }) },
  'jelly-copy-button': { name: 'CopyButton', load: async () => (await import('madeofjelly/ui/CopyButton')).CopyButton as never, props: () => ({ text: 'https://suasm.com' }) },
  'jelly-subscribe': { name: 'Subscribe', load: async () => (await import('madeofjelly/ui/Subscribe')).Subscribe as never, props: () => ({ onSubscribe: () => wait(700) }) },
  'jelly-notification-toggle': { name: 'NotificationToggle', load: async () => (await import('madeofjelly/ui/NotificationToggle')).NotificationToggle as never },
  'jelly-download-button': { name: 'DownloadButton', load: async () => (await import('madeofjelly/ui/DownloadButton')).DownloadButton as never, props: () => ({ filename: 'jelly.csv', load: async (p:(v:number)=>void) => { for (const v of [25,55,85,100]) { p(v); await wait(220) } return new Blob(['name,value\njelly,1'],{type:'text/csv'}) } }) },
  'jelly-reaction-bar': { name: 'ReactionBar', load: async () => (await import('madeofjelly/ui/ReactionBar')).ReactionBar as never },
  'jelly-segmented-control': { name: 'SegmentedControl', load: async () => (await import('madeofjelly/ui/SegmentedControl')).SegmentedControl as never, props: () => ({ options: ['Icons','Components','Sounds'] }) },
  'jelly-password-input': { name: 'PasswordInput', load: async () => (await import('madeofjelly/ui/PasswordInput')).PasswordInput as never },
  'jelly-toast': { name: 'Toast', load: loadToast },
  'jelly-prompt-input': { name: 'PromptInput', load: async () => (await import('madeofjelly/ui/PromptInput')).PromptInput as never, props: () => ({ onSend: () => wait(900) }) },
  'jelly-status-picker': { name: 'StatusPicker', load: async () => (await import('madeofjelly/ui/StatusPicker')).StatusPicker as never, props: () => ({ options: ['Todo','Doing','Done'] }) },
  'jelly-assignee-picker': { name: 'AssigneePicker', load: async () => (await import('madeofjelly/ui/AssigneePicker')).AssigneePicker as never, props: () => ({ options: ['Ava','Ben','Cleo','Dan'] }) },
  'jelly-sort-select': { name: 'SortSelect', load: async () => (await import('madeofjelly/ui/SortSelect')).SortSelect as never, props: () => ({ options: ['Newest','Oldest','Name'] }) },
  'jelly-filter-chips': { name: 'FilterChips', load: async () => (await import('madeofjelly/ui/FilterChips')).FilterChips as never, props: () => ({ options: ['AI','Controls','Workspace','Everyday'] }) },
  'jelly-view-switcher': { name: 'ViewSwitcher', load: async () => (await import('madeofjelly/ui/ViewSwitcher')).ViewSwitcher as never },
  'jelly-pagination': { name: 'Pagination', load: async () => (await import('madeofjelly/ui/Pagination')).Pagination as never, props: () => ({ pages: 8 }) },
  'jelly-seat-stepper': { name: 'SeatStepper', load: async () => (await import('madeofjelly/ui/SeatStepper')).SeatStepper as never },
  'jelly-inline-edit': { name: 'InlineEdit', load: async () => (await import('madeofjelly/ui/InlineEdit')).InlineEdit as never, props: () => ({ initial: 'Jelly page', onSave: () => wait(400) }) },
  'jelly-bulk-actions': { name: 'BulkActions', load: async () => (await import('madeofjelly/ui/BulkActions')).BulkActions as never, props: () => ({ count: 3, onClear: () => {}, onArchive: () => wait(600) }) },
  'jelly-invite-member': { name: 'InviteMember', load: async () => (await import('madeofjelly/ui/InviteMember')).InviteMember as never, props: () => ({ onInvite: () => wait(600) }) },
  'jelly-confirm-delete': { name: 'ConfirmDelete', load: async () => (await import('madeofjelly/ui/ConfirmDelete')).ConfirmDelete as never, props: () => ({ item: 'draft.md', onConfirm: () => wait(600) }) },
  'jelly-command-menu': { name: 'CommandMenu', load: async () => (await import('madeofjelly/ui/CommandMenu')).CommandMenu as never, props: () => ({ actions: ['New chat','Search','Settings','Share'], onSelect: () => {} }) },
  'jelly-date-range': { name: 'DateRange', load: async () => (await import('madeofjelly/ui/DateRange')).DateRange as never, props: () => ({ onApply: () => {} }) },
  'jelly-file-upload': { name: 'FileUpload', load: async () => (await import('madeofjelly/ui/FileUpload')).FileUpload as never, props: () => ({ onUpload: () => wait(700) }) },
  'jelly-model-selector': { name: 'ModelSelector', load: async () => (await import('madeofjelly/ui/ModelSelector')).ModelSelector as never, props: () => ({ models: ['Jelly-1','Jelly-1 Mini','Jelly-1 Pro'] }) },
  'jelly-agent-queue': { name: 'AgentQueue', load: async () => (await import('madeofjelly/ui/AgentQueue')).AgentQueue as never, props: () => ({ steps: ['Read the brief','Draft the page','Run checks'], onRun: () => wait(700) }) },
  'jelly-tool-approval': { name: 'ToolApproval', load: async () => (await import('madeofjelly/ui/ToolApproval')).ToolApproval as never, props: () => ({ action: 'Send the summary email', onDecision: () => wait(500) }) },
  'jelly-source-stack': { name: 'SourceStack', load: async () => (await import('madeofjelly/ui/SourceStack')).SourceStack as never, props: () => ({ sources: [{title:'madeofjelly.com',url:'https://madeofjelly.com'},{title:'GitHub',url:'https://github.com/minwookshin/madeofjelly'}] }) },
  'jelly-context-meter': { name: 'ContextMeter', load: async () => (await import('madeofjelly/ui/ContextMeter')).ContextMeter as never, props: () => ({ used: 128000, limit: 200000 }) },
  'jelly-inline-citation': { name: 'InlineCitation', load: async () => (await import('madeofjelly/ui/InlineCitation')).InlineCitation as never, props: () => ({ title: 'Jelly components', quote: 'Animated icons and UI components for the web.', url: 'https://madeofjelly.com', index: 1 }), children: () => 'Jelly ships animated components' },
  'jelly-speech-input': { name: 'SpeechInput', load: async () => (await import('madeofjelly/ui/SpeechInput')).SpeechInput as never, props: () => ({ listen: async () => { await wait(900); return 'Hello jelly' }, onText: () => {} }) },
  'jelly-attachments': { name: 'Attachments', load: async () => (await import('madeofjelly/ui/Attachments')).Attachments as never, props: () => ({ onChange: () => {} }) },
  'jelly-checkpoint': { name: 'Checkpoint', load: async () => (await import('madeofjelly/ui/Checkpoint')).Checkpoint as never, props: () => ({ label: 'Before redesign', onRestore: () => wait(600) }) },
  'jelly-question': { name: 'Question', load: async () => (await import('madeofjelly/ui/Question')).Question as never, props: () => ({ title: 'Which style do you prefer?', choices: ['Glass','Jelly','Flat'], onAnswer: () => {} }) },
  'jelly-suggestion': { name: 'Suggestion', load: async () => (await import('madeofjelly/ui/Suggestion')).Suggestion as never, props: () => ({ suggestions: ['Make it bouncier','Add icons','Try sounds'], onSend: () => wait(600) }) },
  'jelly-tool-call': { name: 'ToolCall', load: async () => (await import('madeofjelly/ui/ToolCall')).ToolCall as never, props: () => ({ name: 'search_web', run: async () => { await wait(700); return '3 results found' } }) },
  'jelly-hover-card': { name: 'HoverCard', load: async () => (await import('madeofjelly/ui/HoverCard')).HoverCard as never, props: () => ({ name: 'Minwook Shin', handle: '@madeofjelly', bio: 'Animated icons and UI components.', url: 'https://madeofjelly.com' }) },
  'jelly-otp-input': { name: 'OtpInput', load: async () => (await import('madeofjelly/ui/OtpInput')).OtpInput as never, props: () => ({ onVerify: async (code:string) => code === '123456' }) },
  'jelly-jelly-slider': { name: 'JellySlider', load: async () => (await import('madeofjelly/ui/JellySlider')).JellySlider as never },
  'jelly-resizable': { name: 'Resizable', load: async () => (await import('madeofjelly/ui/Resizable')).Resizable as never, props: () => ({ left: 'Left panel', right: 'Right panel' }) },
  'jelly-message-branch': { name: 'MessageBranch', load: async () => (await import('madeofjelly/ui/MessageBranch')).MessageBranch as never, props: () => ({ messages: ['Ship it today.','Ship it after one more check.','Ready when you are.'] }) },
  'jelly-artifact': { name: 'Artifact', load: async () => (await import('madeofjelly/ui/Artifact')).Artifact as never, props: () => ({ name: 'landing.html', source: '<main><h1>Hello</h1></main>' }), children: () => 'LUX 3.7' },
  'jelly-file-tree': { name: 'FileTree', load: async () => (await import('madeofjelly/ui/FileTree')).FileTree as never, props: () => ({ folder: 'suasm', files: ['index.html','app.js','style.css','README.md'] }) },
  'jelly-commit': { name: 'Commit', load: async () => (await import('madeofjelly/ui/Commit')).Commit as never, props: () => ({ hash: 'a1b2c3d', title: 'Add Jelly tab', changes: [{file:'JellyView.vue',added:42,removed:8},{file:'jelly-react.ts',added:18,removed:2}] }) },
  'jelly-transcription': { name: 'Transcription', load: loadTranscription },
  'jelly-breadcrumb': { name: 'Breadcrumb', load: async () => (await import('madeofjelly/ui/Breadcrumb')).Breadcrumb as never, props: () => ({ items: ['Home','Library','Jelly'], onNavigate: () => {} }) },
  'jelly-inline-diff': { name: 'InlineDiff', load: async () => (await import('madeofjelly/ui/InlineDiff')).InlineDiff as never, props: () => ({ before: 'We are ready to launch soon.', after: 'We are ready to launch today.', onChange: () => {} }) },
  'jelly-mention-input': { name: 'MentionInput', load: async () => (await import('madeofjelly/ui/MentionInput')).MentionInput as never, props: () => ({ people: [{id:'ava',name:'Ava'},{id:'ben',name:'Ben'},{id:'cleo',name:'Cleo'}], onChange: () => {} }) },
  'jelly-reorder-list': { name: 'ReorderList', load: async () => (await import('madeofjelly/ui/ReorderList')).ReorderList as never, props: () => ({ initial: [{id:'a',label:'Hero',icon:'image'},{id:'b',label:'Notes',icon:'file'},{id:'c',label:'Code',icon:'code'}], onChange: () => {} }) },
  'jelly-share-access': { name: 'ShareAccess', load: async () => (await import('madeofjelly/ui/ShareAccess')).ShareAccess as never, props: () => ({ url: 'https://suasm.com/jelly', onSave: () => wait(500) }) },
  'jelly-plan': { name: 'Plan', load: async () => (await import('madeofjelly/ui/Plan')).Plan as never, props: () => ({ title: 'Launch plan', steps: ['Draft','Review','Ship'], onStep: () => wait(500) }) },
  'jelly-sandbox': { name: 'Sandbox', load: async () => (await import('madeofjelly/ui/Sandbox')).Sandbox as never, props: () => ({ filename: 'hello.js', code: "console.log('hello jelly')", onRun: async () => { await wait(600); return 'hello jelly' } }) },
  'jelly-web-preview': { name: 'WebPreview', load: async () => (await import('madeofjelly/ui/WebPreview')).WebPreview as never, props: () => ({ title: 'suasm.com', code: '<h1>LUX 3.7</h1>' }), children: () => 'LUX 3.7 liquid glass' },
  'jelly-test-results': { name: 'TestResults', load: async () => (await import('madeofjelly/ui/TestResults')).TestResults as never, props: () => ({ title: 'Checks', tests: [{name:'Build',passed:true},{name:'Types',passed:true},{name:'Visual',passed:false,detail:'1 diff'}] }) },
}
export const jellySlugOf = (name: string) => Object.keys(jellyRegistry).find(k => jellyRegistry[k].name === name)!
export const isJellySlug = (slug: string) => slug in jellyRegistry
const loadCache = new Map<string, Promise<ComponentType<Record<string, unknown>>>>()
export function preloadJelly(slug: string) {
  const entry = jellyRegistry[slug]
  if (!entry) return Promise.reject(new Error(slug))
  if (!loadCache.has(slug)) loadCache.set(slug, entry.load())
  return loadCache.get(slug)!
}
export async function mountJelly(host: HTMLElement, slug: string): Promise<() => void> {
  const entry = jellyRegistry[slug]
  if (!entry) throw new Error(slug)
  const [ReactMod, { createRoot }, Comp] = await Promise.all([import('react'), import('react-dom/client'), preloadJelly(slug)])
  const inner = document.createElement('div')
  inner.className = 'jelly-react-root'
  inner.style.display = 'inline-block'
  inner.style.maxWidth = '100%'
  host.replaceChildren(inner)
  const root = createRoot(inner)
  root.render(ReactMod.createElement(Comp, entry.props?.() ?? {}, entry.children?.()))
  let gone = false
  return () => { if (gone) return; gone = true; queueMicrotask(() => { try { root.unmount() } catch {} }) }
}
export async function fetchJellySource(path: string): Promise<string> {
  const res = await fetch(path + '?v=20261230b', { cache: 'force-cache' })
  if (!res.ok) throw new Error(path + ' ' + res.status)
  return res.text()
}
