<script setup lang="ts">
// 全站飘雪漂浮层：固定层雪点 DOM，CSS transform/opacity 动画，不挡操作。
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps<{ enabled: boolean }>()

interface Flake { left: number; size: number; opacity: number; duration: number; delay: number; sway: number; swayDuration: number }
const flakes = ref<Flake[]>([])
const paused = ref(false)

function build() {
  const count = Math.max(28, Math.min(116, Math.round((window.innerWidth * window.innerHeight) / 22000)))
  flakes.value = Array.from({ length: count }, () => ({
    left: Math.random() * 100,
    size: 2 + Math.random() * 4,
    opacity: 0.35 + Math.random() * 0.55,
    duration: 9 + Math.random() * 14,
    delay: -Math.random() * 24,
    sway: 14 + Math.random() * 42,
    swayDuration: 2.6 + Math.random() * 3.4,
  }))
}
function onVisibility() { paused.value = document.hidden }
let resizeTimer = 0
function onResize() { window.clearTimeout(resizeTimer); resizeTimer = window.setTimeout(build, 300) }

onMounted(() => {
  build()
  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('resize', onResize)
})
onUnmounted(() => {
  document.removeEventListener('visibilitychange', onVisibility)
  window.removeEventListener('resize', onResize)
  window.clearTimeout(resizeTimer)
})
</script>

<template>
  <div v-if="props.enabled" class="snowfall" :class="{ 'snowfall-paused': paused }" aria-hidden="true">
    <span v-for="(f, i) in flakes" :key="i" class="snowflake-dot"
      :style="{
        left: f.left + '%',
        width: f.size + 'px',
        height: f.size + 'px',
        opacity: f.opacity,
        animationDuration: f.duration + 's',
        animationDelay: f.delay + 's',
        '--sway': f.sway + 'px',
        '--sway-duration': f.swayDuration + 's',
      }" />
  </div>
</template>

<style scoped>
.snowfall {
  position: fixed;
  inset: 0;
  z-index: 60;
  overflow: hidden;
  pointer-events: none;
}
.snowflake-dot {
  position: absolute;
  top: -2vh;
  border-radius: 50%;
  background: rgb(148 178 205 / 0.85);
  box-shadow: 0 0 6px rgb(148 178 205 / 0.35);
  animation-name: snow-fall;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  will-change: transform;
}
:root.dark .snowflake-dot {
  background: rgb(255 255 255 / 0.92);
  box-shadow: 0 0 7px rgb(255 255 255 / 0.4);
}
.snowfall-paused .snowflake-dot { animation-play-state: paused; }
@keyframes snow-fall {
  0% { transform: translate3d(0, 0, 0); }
  25% { transform: translate3d(var(--sway), 27vh, 0); }
  50% { transform: translate3d(calc(var(--sway) * -0.6), 54vh, 0); }
  75% { transform: translate3d(calc(var(--sway) * 0.8), 81vh, 0); }
  100% { transform: translate3d(0, 108vh, 0); }
}
</style>
