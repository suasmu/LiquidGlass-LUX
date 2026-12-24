<script setup lang="ts">
import { computed, ref } from 'vue'
import { t } from '../locale'
import { GlassCarousel } from '../../components'

const page = ref(2)
const slides = computed(() => [
  { id: 'blue', label: t('潮汐蓝', 'Tidal blue'), color: '#092f52', light: '#45e6e2' },
  { id: 'violet', label: t('极光紫', 'Aurora violet'), color: '#231348', light: '#cda8ff' },
  { id: 'amber', label: t('落日橙', 'Sunset orange'), color: '#522333', light: '#ffc67c' },
  { id: 'green', label: t('森林绿', 'Forest green'), color: '#143b32', light: '#94dcb0' },
])
// Pointer-driven liquid refraction on the slide card only: tilt, light
// position and background drift follow the cursor, then settle back.
function liquidMove(event: PointerEvent) {
  const card = event.currentTarget as HTMLElement
  const rect = card.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width - 0.5
  const y = (event.clientY - rect.top) / rect.height - 0.5
  card.style.setProperty('--liquid-x', `${(x + 0.5) * 100}%`)
  card.style.setProperty('--liquid-y', `${(y + 0.5) * 100}%`)
  card.style.setProperty('--liquid-rx', `${(-y * 7).toFixed(2)}deg`)
  card.style.setProperty('--liquid-ry', `${(x * 9).toFixed(2)}deg`)
  card.style.setProperty('--liquid-dx', `${(x * -18).toFixed(1)}px`)
  card.style.setProperty('--liquid-dy', `${(y * -12).toFixed(1)}px`)
}
function liquidLeave(event: PointerEvent) {
  const card = event.currentTarget as HTMLElement
  for (const name of ['--liquid-x', '--liquid-y', '--liquid-rx', '--liquid-ry', '--liquid-dx', '--liquid-dy'])
    card.style.removeProperty(name)
}
const labels = computed(() => ({
  previous: t('上一张', 'Previous slide'),
  next: t('下一张', 'Next slide'),
  pages: t('选择幻灯片', 'Choose a slide'),
  page: t('幻灯片', 'Slide'),
  play: t('播放轮播', 'Play slideshow'),
  pause: t('暂停轮播', 'Pause slideshow'),
}))
</script>

<template>
  <div class="carousel-sample">
    <GlassCarousel v-model="page" :items="slides" :label="t('渐变色轮播', 'Gradient carousel')" :labels="labels" :interval="4200" bend loop>
      <template #default="{ item }">
        <div class="color-slide" :style="{ '--deep': item.color, '--bright': item.light }" @pointermove="liquidMove" @pointerleave="liquidLeave">
          <strong>{{ item.label }}</strong>
        </div>
      </template>
    </GlassCarousel>
  </div>
</template>

<style scoped>
.carousel-sample { width: min(100%, 590px); }
.color-slide {
  --liquid-x: 76%;
  --liquid-y: 9%;
  --liquid-rx: 0deg;
  --liquid-ry: 0deg;
  --liquid-dx: 0px;
  --liquid-dy: 0px;
  min-height: clamp(155px, 26vw, 246px);
  display: grid;
  align-items: end;
  padding: clamp(16px, 3vw, 28px);
  color: #fff;
  background:
    radial-gradient(ellipse 55% 45% at var(--liquid-x) var(--liquid-y), rgb(255 255 255 / 34%), transparent 65%),
    linear-gradient(0deg, rgb(0 0 0 / 58%), transparent 48%),
    radial-gradient(ellipse at 76% 9%, var(--bright), transparent 62%),
    repeating-linear-gradient(128deg, transparent 0 24px, rgb(255 255 255 / 16%) 25px 26px, transparent 27px 45px),
    var(--deep);
  background-position: var(--liquid-dx) var(--liquid-dy), 0 0, var(--liquid-dx) var(--liquid-dy), var(--liquid-dx) var(--liquid-dy), 0 0;
  transform: perspective(760px) rotateX(var(--liquid-rx)) rotateY(var(--liquid-ry)) scale(1.015);
  transition: transform .45s cubic-bezier(.2,.8,.25,1), background-position .45s cubic-bezier(.2,.8,.25,1);
  will-change: transform;
}
@media (prefers-reduced-motion: reduce) {
  .color-slide { transform: none; transition: none; }
}
.color-slide strong { font-size: clamp(21px, 4vw, 38px); line-height: 1.1; font-weight: 650; }
</style>
