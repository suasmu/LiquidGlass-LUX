// React 嵌入支持（2026-12-30 Jiang 点名）：本站是 Vue，madeofjelly 的
// 102 个组件只有 React 版。做法是真跑 React：react/react-dom 随交互页
// 懒加载分包，Vue 侧只给一个宿主元素，createRoot 把 React 组件挂进去，
// 卸载时 root.unmount()。组件原样使用 madeofjelly（MIT，作者 Minwook
// Shin），不改写、不冒充；首选 28 个 AI 类进交互页，重复 36 个跳过。
import * as React from 'react'
import type { ComponentType, ReactNode } from 'react'

export interface JellyEntry {
  name: string
  load: () => Promise<ComponentType<Record<string, unknown>>>
  props?: () => Record<string, unknown>
  children?: () => ReactNode
}

const wait = (ms: number) => new Promise<void>(r => setTimeout(r, ms))

// slug 与 public/mose/catalog.json 里 origin='Jelly' 的条目一一对应
export const jellyRegistry: Record<string, JellyEntry> = {
  'jelly-ai-rewrite-toolbar': { name: 'AIRewriteToolbar', load: async () => (await import('madeofjelly/ui/AIRewriteToolbar')).AIRewriteToolbar as never },
  'jelly-achievement-unlock': { name: 'AchievementUnlock', load: async () => (await import('madeofjelly/ui/AchievementUnlock')).AchievementUnlock as never },
  'jelly-agent-activity': { name: 'AgentActivity', load: async () => (await import('madeofjelly/ui/AgentActivity')).AgentActivity as never },
  'jelly-agent-canvas': { name: 'AgentCanvas', load: async () => (await import('madeofjelly/ui/AgentCanvas')).AgentCanvas as never },
  'jelly-agent-handoff': { name: 'AgentHandoff', load: async () => (await import('madeofjelly/ui/AgentHandoff')).AgentHandoff as never },
  'jelly-agent-queue': {
    name: 'AgentQueue',
    load: async () => (await import('madeofjelly/ui/AgentQueue')).AgentQueue as never,
    props: () => ({ steps: ['Read the brief', 'Draft the page', 'Run checks'], onRun: () => wait(900) }),
  },
  'jelly-api-key-reveal': {
    name: 'ApiKeyReveal',
    load: async () => (await import('madeofjelly/ui/ApiKeyReveal')).ApiKeyReveal as never,
    props: () => ({ value: 'jelly-demo-key-2026' }),
  },
  'jelly-artifact': {
    name: 'Artifact',
    load: async () => (await import('madeofjelly/ui/Artifact')).Artifact as never,
    props: () => ({ name: 'landing.html', source: '<main>\n  <h1>Hello</h1>\n</main>' }),
  },
  'jelly-checkpoint': {
    name: 'Checkpoint',
    load: async () => (await import('madeofjelly/ui/Checkpoint')).Checkpoint as never,
    props: () => ({ label: 'Before redesign', onRestore: () => wait(700) }),
  },
  'jelly-context-meter': {
    name: 'ContextMeter',
    load: async () => (await import('madeofjelly/ui/ContextMeter')).ContextMeter as never,
    props: () => ({ used: 128000, limit: 200000 }),
  },
  'jelly-daily-streak': { name: 'DailyStreak', load: async () => (await import('madeofjelly/ui/DailyStreak')).DailyStreak as never },
  'jelly-deploy-status': {
    name: 'DeployStatus',
    load: async () => (await import('madeofjelly/ui/DeployStatus')).DeployStatus as never,
  },
  'jelly-generation-history': { name: 'GenerationHistory', load: async () => (await import('madeofjelly/ui/GenerationHistory')).GenerationHistory as never },
  'jelly-inline-citation': {
    name: 'InlineCitation',
    load: async () => (await import('madeofjelly/ui/InlineCitation')).InlineCitation as never,
    props: () => ({ title: 'Jelly components', quote: 'Animated icons and UI components for the web.', url: 'https://madeofjelly.com', index: 1 }),
    children: () => 'Jelly ships animated components',
  },
  'jelly-inline-diff': {
    name: 'InlineDiff',
    load: async () => (await import('madeofjelly/ui/InlineDiff')).InlineDiff as never,
    props: () => ({ before: 'We are ready to launch soon.', after: 'We are ready to launch today.' }),
  },
  'jelly-live-collaboration': { name: 'LiveCollaboration', load: async () => (await import('madeofjelly/ui/LiveCollaboration')).LiveCollaboration as never },
  'jelly-memory-saved': { name: 'MemorySaved', load: async () => (await import('madeofjelly/ui/MemorySaved')).MemorySaved as never },
  'jelly-message-branch': {
    name: 'MessageBranch',
    load: async () => (await import('madeofjelly/ui/MessageBranch')).MessageBranch as never,
    props: () => ({ messages: ['Ship it today.', 'Ship it after one more check.', 'Ready when you are.'] }),
  },
  'jelly-model-comparison': { name: 'ModelComparison', load: async () => (await import('madeofjelly/ui/ModelComparison')).ModelComparison as never },
  'jelly-prompt-variables': { name: 'PromptVariables', load: async () => (await import('madeofjelly/ui/PromptVariables')).PromptVariables as never },
  'jelly-reasoning-tree': { name: 'ReasoningTree', load: async () => (await import('madeofjelly/ui/ReasoningTree')).ReasoningTree as never },
  'jelly-sandbox': {
    name: 'Sandbox',
    load: async () => (await import('madeofjelly/ui/Sandbox')).Sandbox as never,
    props: () => ({
      filename: 'hello.js',
      code: "console.log('hello jelly')",
      onRun: async () => { await wait(600); return 'hello jelly' },
    }),
  },
  'jelly-streaming-response': { name: 'StreamingResponse', load: async () => (await import('madeofjelly/ui/StreamingResponse')).StreamingResponse as never },
  'jelly-tool-approval': {
    name: 'ToolApproval',
    load: async () => (await import('madeofjelly/ui/ToolApproval')).ToolApproval as never,
    props: () => ({ action: 'Send the summary email', onDecision: () => wait(500) }),
  },
  'jelly-tool-call': {
    name: 'ToolCall',
    load: async () => (await import('madeofjelly/ui/ToolCall')).ToolCall as never,
    props: () => ({ name: 'search_web', run: async () => { await wait(800); return '3 results found' } }),
  },
  'jelly-transcription': {
    name: 'Transcription',
    // 受控组件：演示包装给它真状态，播放时 time 推进、点词 seek
    load: async () => {
      const { Transcription } = await import('madeofjelly/ui/Transcription')
      const words = 'Jelly components bounce a little when you touch them'.split(' ')
        .map((text, i) => ({ text, start: i * 0.55 }))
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
        return React.createElement(Transcription as never, {
          words, time, playing,
          onSeek: (sec: number) => setTime(sec),
          onToggle: () => setPlaying(v => !v),
        })
      }
      return Demo as never
    },
  },
  'jelly-usage-credits': { name: 'UsageCredits', load: async () => (await import('madeofjelly/ui/UsageCredits')).UsageCredits as never },
  'jelly-web-preview': {
    name: 'WebPreview',
    load: async () => (await import('madeofjelly/ui/WebPreview')).WebPreview as never,
    props: () => ({ title: 'suasm.com', code: '<h1>LUX 3.7</h1>' }),
    children: () => 'LUX 3.7 liquid glass',
  },
}

export const isJellySlug = (slug: string) => slug in jellyRegistry

const loadCache = new Map<string, Promise<ComponentType<Record<string, unknown>>>>()
export function preloadJelly(slug: string) {
  const entry = jellyRegistry[slug]
  if (!entry) return Promise.reject(new Error(slug))
  if (!loadCache.has(slug)) loadCache.set(slug, entry.load())
  return loadCache.get(slug)!
}

// 把 React 组件挂进 Vue 给的宿主元素；返回卸载函数。
// react-dom/client 与组件都动态 import，首页/组件页不背 React 包。
export async function mountJelly(host: HTMLElement, slug: string): Promise<() => void> {
  const entry = jellyRegistry[slug]
  if (!entry) throw new Error(slug)
  const [React, { createRoot }, Comp] = await Promise.all([
    import('react'),
    import('react-dom/client'),
    preloadJelly(slug),
  ])
  const inner = document.createElement('div')
  inner.className = 'jelly-react-root'
  inner.style.display = 'inline-block'
  inner.style.maxWidth = '100%'
  host.replaceChildren(inner)
  const root = createRoot(inner)
  const props = entry.name === 'DeployStatus'
    ? { onDeploy: async (report: (m: string) => void) => { report('Building'); await wait(700); report('Uploading'); await wait(700) } }
    : entry.props?.() ?? {}
  root.render(React.createElement(Comp, props, entry.children?.()))
  let gone = false
  return () => {
    if (gone) return
    gone = true
    // 延后一帧卸载，避免在 Vue/React 渲染中途同步 unmount 报警
    queueMicrotask(() => { try { root.unmount() } catch { /* 已卸载 */ } })
  }
}

export async function fetchJellySource(slug: string): Promise<string> {
  const entry = jellyRegistry[slug]
  if (!entry) throw new Error(slug)
  const res = await fetch('/jelly-src/' + entry.name + '.tsx?v=20261230a', { cache: 'force-cache' })
  if (!res.ok) throw new Error(slug + ' ' + res.status)
  return res.text()
}
