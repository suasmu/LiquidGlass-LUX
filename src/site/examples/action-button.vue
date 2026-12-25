<script setup lang="ts">
import { ref } from 'vue'
import { RotateCcw } from 'lucide-vue-next'
import { t } from '../locale'
import { GlassActionButton } from '../../components'

// The wave in blue: deep, vivid, light and pale, as `colors` reads them.
const BLUE = ['#0b3fb8', '#0a6cff', '#5aa9ff', '#d6e9ff']
const run = ref(0)
const deploy = () => new Promise<void>(resolve => setTimeout(resolve, 1400))
</script>

<template>
  <div class="flex flex-col items-center gap-6">
    <GlassActionButton :reset-key="run" size="lg" material="tinted" class="deploy-btn bg-[#0a6cff] text-white"
      :label="t('部署到生产', 'Deploy to production')" :action="deploy"
      :pending-label="t('部署中', 'Deploying')" :success-label="t('已部署', 'Deployed')"
      :sweep="{ from: 'center', colors: BLUE }" />
    <button type="button" class="flex cursor-pointer items-center gap-1.5 text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white" @click="run++">
      <RotateCcw :size="14" aria-hidden="true" />{{ t('重来', 'Start over') }}
    </button>
  </div>
</template>

<style scoped>
.deploy-btn{box-shadow:0 10px 28px rgb(10 108 255/.28),inset 0 1px 0 rgb(255 255 255/.45);transition:transform .35s cubic-bezier(.2,.9,.25,1.4),box-shadow .45s ease,filter .45s ease}
.deploy-btn:hover{transform:translateY(-1px);box-shadow:0 14px 34px rgb(10 108 255/.34),inset 0 1px 0 rgb(255 255 255/.5)}
.deploy-btn:active{transform:scale(.98)}
.deploy-btn[data-state="idle"]{animation:deploy-breathe 3.2s ease-in-out infinite}
.deploy-btn[data-state="pending"]{filter:saturate(1.15) brightness(1.04);box-shadow:0 10px 30px rgb(10 108 255/.38),0 0 0 6px rgb(90 169 255/.14)}
.deploy-btn[data-state="success"]{box-shadow:0 12px 36px rgb(10 108 255/.32),0 0 0 8px rgb(90 169 255/.16),inset 0 1px 0 rgb(255 255 255/.55)}
@keyframes deploy-breathe{0%,100%{box-shadow:0 10px 28px rgb(10 108 255/.24),inset 0 1px 0 rgb(255 255 255/.45)}50%{box-shadow:0 12px 32px rgb(10 108 255/.34),inset 0 1px 0 rgb(255 255 255/.5)}}
@media (prefers-reduced-motion:reduce){.deploy-btn{animation:none;transition:none}}
</style>
