<script setup lang="ts">
import { ref } from 'vue'
import { GlassButton, GlassCounter } from '../../components'
import { t } from '../locale'

const focusMinutes = ref(128)
const steps = ref(8432)
const completion = ref(46)

function advanceDay() {
  focusMinutes.value += 25
  steps.value += 1260
  completion.value = Math.min(100, completion.value + 9)
}

function resetWeek() {
  focusMinutes.value = 128
  steps.value = 8432
  completion.value = 46
}
</script>

<template>
  <div class="grid justify-items-center gap-5">
    <div class="grid grid-cols-3 gap-4 text-center" aria-live="polite">
      <div>
        <strong class="text-2xl"><GlassCounter :value="focusMinutes" follow /></strong>
        <p class="mt-1 text-xs opacity-70">{{ t('专注分钟', 'Focus minutes') }}</p>
      </div>
      <div>
        <strong class="text-2xl"><GlassCounter :value="steps" follow /></strong>
        <p class="mt-1 text-xs opacity-70">{{ t('今日步数', 'Steps today') }}</p>
      </div>
      <div>
        <strong class="text-2xl"><GlassCounter :value="completion" follow />%</strong>
        <p class="mt-1 text-xs opacity-70">{{ t('本周完成率', 'Week complete') }}</p>
      </div>
    </div>
    <div class="flex flex-wrap justify-center gap-2">
      <GlassButton @click="advanceDay">{{ t('推进一天', 'Advance a day') }}</GlassButton>
      <GlassButton @click="resetWeek">{{ t('重置一周', 'Reset the week') }}</GlassButton>
    </div>
  </div>
</template>
