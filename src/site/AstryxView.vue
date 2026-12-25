<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpRight, Check, Copy, Heart, Search, Shuffle } from 'lucide-vue-next'
import AstryxCompare from './AstryxCompare.vue'
import { astryxCatalog, type AstryxEntry } from './astryx-catalog'
import { t } from './locale'

const categoryZh: Record<string, string> = {
  Action: '操作', Chat: '聊天', Container: '容器', Content: '内容',
  'Feedback & Status': '反馈与状态', 'Form Controls': '表单控件', Layout: '布局',
  Navigation: '导航', Overlay: '浮层', 'Table & List': '表格与列表', Utility: '工具',
}
const query = ref('')
const category = ref('全部')
const selected = ref<AstryxEntry>(astryxCatalog.find(i => i.name === 'Button') || astryxCatalog[0])
const copied = ref(false)
const likes = ref<Set<string>>(new Set(JSON.parse(localStorage.getItem('suasm:astryx-likes') || '[]')))
const categories = computed(() => ['全部', ...Object.keys(categoryZh).filter(c => astryxCatalog.some(i => i.category === c))])
const countOf = (c: string) => c === '全部' ? astryxCatalog.length : astryxCatalog.filter(i => i.category === c).length
const filtered = computed(() => astryxCatalog.filter(i =>
  (category.value === '全部' || i.category === category.value) &&
  [i.name, i.category, categoryZh[i.category], i.description].join(' ').toLowerCase().includes(query.value.trim().toLowerCase())))
const code = computed(() => `import { ${selected.value.name} } from '@astryxdesign/core/${selected.value.name}'`)
function pick(item: AstryxEntry) { selected.value = item; document.getElementById('astryx-detail')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }) }
function randomPick() { pick(filtered.value[Math.floor(Math.random() * filtered.value.length)] || astryxCatalog[0]) }
function toggleLike(item: AstryxEntry) {
  likes.value.has(item.name) ? likes.value.delete(item.name) : likes.value.add(item.name)
  localStorage.setItem('suasm:astryx-likes', JSON.stringify([...likes.value]))
}
async function copyCode() {
  try { await navigator.clipboard.writeText(code.value); copied.value = true; setTimeout(() => copied.value = false, 1600) } catch {}
}
</script>

<template>
  <section class="page-wrap astryx-page">
    <header class="head">
      <p class="eyebrow">Meta Astryx · MIT · LUX Glass</p>
      <h1>Astryx</h1>
      <p>{{ t(`照交互页的排法：左列表、右详情、搜索、分类、随机、喜欢。官方介绍 150+ 个 UI 组件，本站按 0.7.35 包内文档收录 ${astryxCatalog.length} 个条目，全部玻璃化展示；结构、间距、交互保留 Astryx，只换 LUX 液态玻璃材质。`, `Like the Interaction page: list, detail, search, categories, random and likes. ${astryxCatalog.length} documented entries from Astryx 0.7.35, glassified with LUX material.`) }}</p>
      <a href="https://github.com/meta/astryx" target="_blank" rel="noreferrer">meta/astryx <ArrowUpRight :size="15" /></a>
    </header>

    <div class="toolbar glass">
      <label class="search"><Search :size="17" /><input v-model="query" type="search" :placeholder="t('搜索组件，例如 Button、聊天、表格…', 'Search components…')" /></label>
      <button type="button" class="tool" @click="randomPick"><Shuffle :size="16" />{{ t('随机一个', 'Random') }}</button>
    </div>
    <nav class="cats" :aria-label="t('分类', 'Categories')">
      <button v-for="c in categories" :key="c" type="button" :aria-pressed="category === c" @click="category = c">
        {{ c === '全部' ? t('全部', 'All') : t(categoryZh[c], c) }} <span>{{ countOf(c) }}</span>
      </button>
    </nav>

    <div class="layout">
      <aside class="list glass" :aria-label="t('组件列表', 'Component list')">
        <button v-for="item in filtered" :key="item.name" type="button" :aria-current="selected.name === item.name" @click="pick(item)">
          <span>{{ item.name }}</span><small>{{ t(categoryZh[item.category], item.category) }}</small>
        </button>
        <p v-if="!filtered.length" class="empty">{{ t('没有找到，换个关键词。', 'Nothing found.') }}</p>
      </aside>

      <article id="astryx-detail" class="detail glass">
        <div class="detail-head">
          <div><small>{{ t(categoryZh[selected.category], selected.category) }} · {{ selected.category }}</small><h2>{{ selected.name }}</h2></div>
          <button type="button" class="like" :aria-pressed="likes.has(selected.name)" @click="toggleLike(selected)">
            <Heart :size="18" :fill="likes.has(selected.name) ? '#de4351' : 'none'" :color="likes.has(selected.name) ? '#de4351' : 'currentColor'" />
          </button>
        </div>
        <p class="desc">{{ selected.description || t('Astryx 组件条目，玻璃化演示见下方真实组件区。', 'Astryx component entry; see the live glass demo below.') }}</p>
        <div class="mini-stage" aria-hidden="true">
          <span class="mini-pill">{{ selected.name }}</span><span class="mini-dot" /><span class="mini-bar" />
        </div>
        <div class="code-row"><code>{{ code }}</code>
          <button type="button" @click="copyCode"><Check v-if="copied" :size="16" /><Copy v-else :size="16" />{{ copied ? t('已复制', 'Copied') : t('复制', 'Copy') }}</button>
        </div>
        <p class="note">{{ t('下方是真实 Astryx 组件的玻璃化演示（可点、可输入），不是图片。聊天、抽屉、命令面板等全屏件也已收录在目录中。', 'Below are real, clickable Astryx components in LUX glass — not images.') }}</p>
      </article>
    </div>

    <AstryxCompare />
  </section>
</template>

<style scoped>
.astryx-page { padding-block: clamp(32px, 5vw, 64px) 80px; }
.head { max-width: 820px; }
.eyebrow { color: var(--accent); font-size: 13px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
h1 { font-size: clamp(40px, 6vw, 72px); letter-spacing: -.05em; line-height: 1.05; margin-block: 8px 14px; }
.head p { color: var(--quiet); font-size: 17px; line-height: 1.7; }
.head a { display: inline-flex; gap: 4px; align-items: center; margin-top: 14px; color: var(--accent); font-weight: 650; text-decoration: none; }
.glass { background: linear-gradient(145deg, rgb(255 255 255 / .55), rgb(255 255 255 / .28)); border: 1px solid rgb(255 255 255 / .6); box-shadow: inset 0 1px 0 rgb(255 255 255 / .75), 0 18px 40px rgb(30 41 82 / .12); backdrop-filter: blur(20px) saturate(1.6); -webkit-backdrop-filter: blur(20px) saturate(1.6); }
:global(.dark) .glass { background: linear-gradient(145deg, rgb(255 255 255 / .13), rgb(255 255 255 / .05)); border-color: rgb(255 255 255 / .16); box-shadow: inset 0 1px 0 rgb(255 255 255 / .2), 0 18px 40px rgb(0 0 0 / .3); }
.toolbar { display: flex; gap: 12px; align-items: center; margin-top: 30px; padding: 12px; border-radius: 999px; }
.search { flex: 1; display: flex; align-items: center; gap: 9px; min-width: 0; padding-inline: 14px; color: var(--quiet); }
.search input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; color: inherit; font-size: 16px; }
.tool, .cats button, .code-row button { border: 0; cursor: pointer; color: inherit; font: inherit; }
.tool { display: inline-flex; gap: 7px; align-items: center; padding: 10px 16px; border-radius: 999px; background: rgb(255 255 255 / .55); font-weight: 650; white-space: nowrap; }
.cats { display: flex; gap: 8px; overflow-x: auto; padding-block: 16px; scrollbar-width: none; }
.cats::-webkit-scrollbar { display: none; }
.cats button { flex: none; padding: 9px 15px; border-radius: 999px; background: rgb(127 140 170 / .12); font-weight: 620; }
.cats button[aria-pressed='true'] { background: var(--ink); color: var(--page); }
.cats span { opacity: .65; font-size: 12px; }
.layout { display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 18px; align-items: start; }
.list { max-height: 640px; overflow-y: auto; border-radius: 24px; padding: 10px; scrollbar-width: none; }
.list::-webkit-scrollbar { display: none; }
.list button { width: 100%; display: flex; justify-content: space-between; gap: 10px; align-items: center; padding: 11px 13px; border: 0; border-radius: 14px; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.list button:hover, .list button[aria-current='true'] { background: rgb(255 255 255 / .6); }
:global(.dark) .list button:hover, :global(.dark) .list button[aria-current='true'] { background: rgb(255 255 255 / .12); }
.list small { color: var(--quiet); white-space: nowrap; }
.empty { padding: 18px; color: var(--quiet); }
.detail { border-radius: 28px; padding: clamp(20px, 3vw, 34px); position: sticky; top: 92px; }
.detail-head { display: flex; justify-content: space-between; gap: 16px; align-items: start; }
.detail-head small { color: var(--accent); font-weight: 700; }
.detail h2 { font-size: clamp(30px, 4vw, 48px); letter-spacing: -.04em; overflow-wrap: anywhere; }
.like { width: 44px; height: 44px; flex: none; display: grid; place-items: center; border: 0; border-radius: 999px; background: rgb(255 255 255 / .55); color: inherit; cursor: pointer; }
.desc { margin-top: 14px; color: var(--quiet); line-height: 1.7; }
.mini-stage { margin-top: 22px; min-height: 150px; border-radius: 22px; display: flex; align-items: center; justify-content: center; gap: 14px; padding: 20px; background: radial-gradient(420px 220px at 15% 0%, rgb(96 165 250 / .55), transparent 65%), radial-gradient(420px 220px at 90% 100%, rgb(244 114 182 / .45), transparent 65%), linear-gradient(150deg, rgb(219 234 254 / .85), rgb(252 231 243 / .75)); }
.mini-pill { padding: 13px 22px; border-radius: 999px; background: rgb(255 255 255 / .55); border: 1px solid rgb(255 255 255 / .7); box-shadow: inset 0 1px 0 #fff, 0 12px 28px rgb(30 41 82 / .16); backdrop-filter: blur(16px) saturate(1.6); font-weight: 700; overflow-wrap: anywhere; text-align: center; }
.mini-dot { width: 34px; height: 34px; flex: none; border-radius: 999px; background: rgb(255 255 255 / .5); border: 1px solid rgb(255 255 255 / .7); backdrop-filter: blur(12px); }
.mini-bar { width: 86px; height: 12px; flex: none; border-radius: 999px; background: rgb(255 255 255 / .55); }
.code-row { display: flex; gap: 10px; align-items: center; margin-top: 20px; padding: 12px 14px; border-radius: 16px; background: rgb(17 24 39 / .88); color: #e5e7eb; }
.code-row code { flex: 1; min-width: 0; overflow-x: auto; white-space: nowrap; font-size: 13px; }
.code-row button { display: inline-flex; gap: 6px; align-items: center; padding: 8px 12px; border-radius: 999px; background: rgb(255 255 255 / .14); color: #fff; white-space: nowrap; }
.note { margin-top: 16px; color: var(--quiet); font-size: 14px; line-height: 1.65; }
@media (max-width: 860px) {
  .layout { grid-template-columns: minmax(0, 1fr); }
  .detail { position: static; order: -1; }
  .list { max-height: 420px; }
  .toolbar { border-radius: 24px; }
  .mini-bar { display: none; }
}
</style>
