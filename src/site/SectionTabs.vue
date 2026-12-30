<script setup lang="ts">
// 组件 / 交互 / Jelly 并排页签：点一下切换切面（Jiang 2026-12-30 点名，
// Jelly 不是独立部署页面，而是与组件、交互并排的第三个切面）。
defineProps<{ active: 'components' | 'interaction' | 'jelly' }>()
const tabs = [
  { id: 'components', to: '/components', label: '组件' },
  { id: 'interaction', to: '/interaction', label: '交互' },
  { id: 'jelly', to: '/jelly', label: 'Jelly' },
] as const
</script>
<template>
  <nav class="section-tabs" role="tablist" aria-label="组件、交互与 Jelly 切换">
    <RouterLink v-for="tab in tabs" :key="tab.id" :to="tab.to" role="tab"
      :aria-selected="active === tab.id" :class="{ on: active === tab.id }">{{ tab.label }}</RouterLink>
  </nav>
</template>
<style scoped>
.section-tabs{display:inline-flex;gap:4px;padding:4px;border-radius:999px;background:var(--surface);border:1px solid var(--line)}
.section-tabs a{padding:8px 26px;border-radius:999px;font-size:15px;font-weight:560;color:var(--quiet);text-decoration:none;transition:background .2s,color .2s}
.section-tabs a.on{background:var(--panel);color:var(--ink);box-shadow:0 2px 10px rgb(20 20 30/.10)}
@media(max-width:640px){.section-tabs a{padding:7px 18px}}
</style>
