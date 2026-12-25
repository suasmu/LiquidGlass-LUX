<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { GlassTabs } from '../../components-v09'
import { t } from '../locale'
const scenes = [
  { value: 'valley', label: t('云谷', 'Valley'), src: '/scenes/valley.webp' },
  { value: 'dunes', label: t('沙丘', 'Dunes'), src: '/scenes/dunes.webp' },
  { value: 'aurora', label: t('极光', 'Aurora'), src: '/scenes/aurora.webp' },
  { value: 'lake', label: t('山湖', 'Lake'), src: '/scenes/lake.webp' },
  { value: 'coast', label: t('海岸', 'Coast'), src: '/scenes/coast.webp' },
]
const scene = ref('valley')
let timer: number | undefined
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = window.setInterval(() => {
    const i = scenes.findIndex(s => s.value === scene.value)
    scene.value = scenes[(i + 1) % scenes.length].value
  }, 4500)
})
onUnmounted(() => clearInterval(timer))
</script>
<template>
  <div class="hero-scene">
    <img v-for="s in scenes" :key="s.value" :src="s.src" alt="" :class="{ active: s.value === scene }" />
    <GlassTabs surface="hybrid" live v-model="scene" :options="scenes.map(({ value, label }) => ({ value, label }))" :label="t('旋转风景', 'Rotating landscapes')" />
  </div>
</template>
<style scoped>
.hero-scene{position:relative;width:min(560px,100%);height:300px;border-radius:28px;overflow:hidden;display:grid;place-items:end center;padding-bottom:22px}
.hero-scene img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 1s}
.hero-scene img.active{opacity:1}
</style>
