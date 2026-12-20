import { computed } from 'vue'
import { t } from './locale'
import { name as packageName, version } from '../../package.json'

export { packageName }
export const archiveName = `${packageName.replace(/^@/, '').replace('/', '-')}-${version}.tgz`

export const installCommands = {
  pnpm: 'pnpm add github:suasmu/LiquidGlass-SUASM',
  npm: 'npm install github:suasmu/LiquidGlass-SUASM',
  yarn: 'yarn add github:suasmu/LiquidGlass-SUASM',
  bun: 'bun add github:suasmu/LiquidGlass-SUASM',
}

export const toolbarExample = computed(() => `<script setup lang="ts">
import { ref } from 'vue'
import { GlassButton, GlassTabs } from '${packageName}'
import '${packageName}/style.css'

const view = ref('week')
const savedView = ref('')
const options = [
  { value: 'week', label: '${t('周', 'Week')}' },
  { value: 'month', label: '${t('月', 'Month')}' },
]
</script>

<template>
  <GlassTabs v-model="view" :options="options" label="${t('时间范围', 'Time range')}" />
  <GlassButton @click="savedView = view">
    {{ savedView === view ? '${t('已保存', 'Saved')}' : '${t('保存', 'Save')}' }}
  </GlassButton>
</template>`)
