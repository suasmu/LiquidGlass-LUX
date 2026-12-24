<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { canvasEffects } from './canvas-catalog'
import { t } from './locale'

const base = import.meta.env.BASE_URL
const router = useRouter()
const current = ref(canvasEffects[Math.floor(Math.random() * canvasEffects.length)])
let timer: ReturnType<typeof setInterval> | undefined

function shuffle() {
  let next = current.value
  while (next === current.value) next = canvasEffects[Math.floor(Math.random() * canvasEffects.length)]
  current.value = next
}
onMounted(() => { timer = setInterval(shuffle, 3500) })
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <button class="header-button random-canvas" type="button"
    :title="t('随机效果：', 'Random effect: ') + t(current.name, current.englishName)"
    :aria-label="t('随机画布效果', 'Random canvas effect')"
    @pointerenter="shuffle" @click="router.push('/canvas/' + current.slug)">
    <Transition name="random-swap" mode="out-in">
      <img :key="current.slug" :src="`${base}gallery/effects/${current.slug}.jpg`" alt="" />
    </Transition>
    <span class="random-canvas-dot" aria-hidden="true" />
  </button>
</template>
