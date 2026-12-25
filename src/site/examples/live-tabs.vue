<script setup lang="ts">
import { ref } from 'vue'
import { GlassTabs } from '../../components-v09'
import { t } from '../locale'
const view = ref('day')
const options = [
  { value: 'day', label: t('日', 'Day') },
  { value: 'week', label: t('周', 'Week') },
  { value: 'month', label: t('月', 'Month') },
]
</script>
<template>
  <div class="live-tabs">
    <img src="/scenes/lake.webp" alt="" />
    <GlassTabs surface="hybrid" live v-model="view" :options="options" :label="t('实时采样分段控件', 'Live tabs')" />
  </div>
</template>
<style scoped>
.live-tabs{position:relative;width:min(420px,100%);height:220px;border-radius:24px;overflow:hidden;display:grid;place-items:center}
.live-tabs img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
</style>
