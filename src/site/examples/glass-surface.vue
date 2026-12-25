<script setup lang="ts">
import { GlassCard } from '../../components-v09'
import { t } from '../locale'
const surfaces = [
  { value: 'liquid', label: t('液态', 'Liquid') },
  { value: 'frosted', label: t('磨砂', 'Frosted') },
  { value: 'hybrid', label: t('混合', 'Hybrid') },
] as const
</script>
<template>
  <div class="surface-row">
    <GlassCard v-for="s in surfaces" :key="s.value" :surface="s.value" live class="surface-card">
      <strong>{{ s.label }}</strong>
      <span>{{ t('玻璃表面', 'Glass surface') }}</span>
    </GlassCard>
  </div>
</template>
<style scoped>
.surface-row{display:flex;gap:16px;flex-wrap:wrap;justify-content:center}
.surface-card{width:150px;height:110px;display:grid;place-content:center;gap:4px;text-align:center}
.surface-card span{font-size:12px;opacity:.65}
</style>
