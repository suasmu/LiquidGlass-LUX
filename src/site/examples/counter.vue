<script setup lang="ts">
import { computed, ref } from 'vue'
import { GlassCounter, GlassTabs } from '../../components'
import { t } from '../locale'

const ranges = [
  { value: 'day', label: t('今天', 'Day'), distance: 7.4, caption: t('今日距离', 'Distance today') },
  { value: 'week', label: t('本周', 'Week'), distance: 52.1, caption: t('本周距离', 'Distance this week') },
  { value: 'month', label: t('本月', 'Month'), distance: 218.3, caption: t('本月距离', 'Distance this month') },
  { value: 'year', label: t('今年', 'Year'), distance: 2480, caption: t('今年距离', 'Distance this year') },
]
const view = ref<string | null>('year')
const current = computed(() => ranges.find(item => item.value === view.value) ?? ranges[3])
const format = { maximumFractionDigits: 1 }
</script>

<template>
  <div class="grid justify-items-center gap-2.5">
    <strong class="text-[44px] leading-none font-bold tracking-tight" aria-live="polite" aria-atomic="true">
      <GlassCounter :value="current.distance" :format="format" follow />
      <span class="ml-1.5 text-xl font-medium text-neutral-500 dark:text-neutral-400">km</span>
    </strong>
    <p class="text-sm text-neutral-500 dark:text-neutral-400">{{ current.caption }}</p>
    <GlassTabs v-model="view" size="lg" :options="ranges" :label="t('距离统计周期', 'Distance period')" />
  </div>
</template>
