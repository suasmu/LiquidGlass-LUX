import { createApp, nextTick, watch } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import HomeView from './HomeView.vue'
import { catalog } from './catalog'
import { locale, t } from './locale'
import '../components/upstream-utilities.css'
import './site.css'

// Old links encode the path, query and any section anchor in the fragment.
if (['/', '/index.html'].includes(location.pathname) && location.hash.startsWith('#/')) {
  const legacy = new URL('.' + location.hash.slice(1), location.origin)
  const routeKeys = new Set(legacy.searchParams.keys())
  for (const [key, value] of new URLSearchParams(location.search)) {
    if (!routeKeys.has(key)) legacy.searchParams.append(key, value)
  }
  history.replaceState(history.state, '', legacy.href)
} else if (location.pathname === '/index.html') {
  history.replaceState(history.state, '', '/' + location.search + location.hash)
}

const router = createRouter({
  history: createWebHistory('/'),
  routes: [
    { path: '/', component: HomeView },
    { path: '/playground', component: () => import('./PlaygroundView.vue'), meta: { title: '玻璃实验室', titleEn: 'Glass Playground', section: 'playground' } },
    { path: '/components/agent-orb', redirect: '/components/thinking-orbs' },
    { path: '/components/live-tabs', redirect: '/components/tabs' },
    { path: '/components/mose', redirect: '/interaction' },
    { path: '/components/mose/:slug', redirect: to => '/interaction/' + String(to.params.slug) },
    { path: '/interaction', component: () => import('./MoseView.vue'), meta: { title: '交互组件', titleEn: 'Interactive Components', section: 'interaction' } },
    { path: '/interaction/:slug', component: () => import('./MoseView.vue'), meta: { title: '交互组件', titleEn: 'Interactive Components', section: 'interaction' } },
    { path: '/components/interaction/:slug', redirect: to => '/interaction/' + String(to.params.slug) },
    { path: '/jelly', component: () => import('./JellyView.vue'), meta: { title: 'Jelly React 组件', titleEn: 'Jelly React Components', section: 'jelly' } },
    { path: '/components', component: () => import('./ComponentsView.vue'), meta: { title: '组件', titleEn: 'Components', section: 'components' } },
    { path: '/perf', component: () => import('./PerfView.vue'), meta: { title: '测试', titleEn: 'Tests', section: 'perf' } },
    {
      path: '/guide',
      component: () => import('./DocsLayout.vue'),
      children: [
        { path: '', component: () => import('./GuideView.vue'), meta: { title: '安装与引入', titleEn: 'Installation', section: 'guide' } },
        { path: 'introduction', component: () => import('./IntroductionView.vue'), meta: { title: '简介', titleEn: 'Introduction', section: 'guide' } },
        { path: 'ai', component: () => import('./AgentGuideView.vue'), meta: { title: 'AI 接入', titleEn: 'For AI', section: 'guide' } },
        { path: 'changelog', component: () => import('./ChangelogView.vue'), meta: { title: '更新日志', titleEn: 'Changelog', section: 'guide' } },
        { path: '/components/:slug', component: () => import('./ComponentView.vue'), meta: { section: 'components' } },
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: '/components' },
  ],
  async scrollBehavior(to, from, saved) {
    await nextTick()
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 86 }
    if (to.path !== from.path || from.hash) return { top: 0 }
  },
})

watch([router.currentRoute, locale], ([route]) => {
  const entry = catalog.find(item => item.slug === route.params.slug)
  const title = entry ? t(entry.name, entry.englishName) : locale.value === 'en' ? route.meta.titleEn : route.meta.title
  document.title = title ? title + ' · SUASM' : t(
    'SUASM · LUX 3.7 液态玻璃组件库',
    'SUASM · LUX 3.7 liquid glass components',
  )
}, { immediate: true })

createApp(App).use(router).mount('#app')
