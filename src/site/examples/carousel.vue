<script setup lang="ts">
import { computed, ref } from 'vue'
import { t } from '../locale'
import { GlassCarousel } from '../../components'

const page = ref(2)
const base = import.meta.env.BASE_URL
// Public-domain landscape paintings, matching the monochrome artwork
// presentation style: Renoir, Van Gogh and Bierstadt via Wikimedia Commons.
const slides = computed(() => [
  { id: 'wave', label: t('海浪', 'The Wave'), image: `${base}carousel/wave.jpg` },
  { id: 'starry', label: t('星夜', 'The Starry Night'), image: `${base}carousel/starry.jpg` },
  { id: 'storm', label: t('落基山风暴', 'Storm in the Rockies'), image: `${base}carousel/storm.jpg` },
  { id: 'peak', label: t('雪峰', 'Long’s Peak'), image: `${base}carousel/peak.jpg` },
])
// Pointer-driven liquid refraction on the slide card only: tilt, light
// position and image drift follow the cursor, then settle back.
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
    <GlassCarousel v-model="page" :items="slides" :label="t('风景轮播', 'Landscape carousel')" :labels="labels" :interval="4200" bend loop>
      <template #default="{ item }">
        <div class="landscape-slide" @pointermove="liquidMove" @pointerleave="liquidLeave">
          <img :src="item.image" :alt="item.label" draggable="false">
          <strong>{{ item.label }}</strong>
        </div>
      </template>
    </GlassCarousel>
  </div>
</template>

<style scoped>
.carousel-sample { width: min(100%, 590px); }
.landscape-slide {
  --liquid-x: 76%;
  --liquid-y: 9%;
  --liquid-rx: 0deg;
  --liquid-ry: 0deg;
  --liquid-dx: 0px;
  --liquid-dy: 0px;
  position: relative;
  min-height: clamp(155px, 26vw, 246px);
  display: grid;
  align-items: end;
  padding: clamp(16px, 3vw, 28px);
  overflow: hidden;
  isolation: isolate;
  color: #fff;
  transform: perspective(760px) rotateX(var(--liquid-rx)) rotateY(var(--liquid-ry)) scale(1.015);
  transition: transform .45s cubic-bezier(.2,.8,.25,1);
  will-change: transform;
}
.landscape-slide img {
  position: absolute;
  inset: -6%;
  z-index: -2;
  width: 112%;
  height: 112%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.05);
  transform: translate(var(--liquid-dx), var(--liquid-dy)) scale(1.04);
  transition: transform .45s cubic-bezier(.2,.8,.25,1), filter .45s ease;
  pointer-events: none;
  user-select: none;
}
.landscape-slide::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(ellipse 55% 45% at var(--liquid-x) var(--liquid-y), rgb(255 255 255 / 34%), transparent 65%),
    linear-gradient(0deg, rgb(0 0 0 / 58%), transparent 48%);
  transition: background-position .45s cubic-bezier(.2,.8,.25,1);
}
.landscape-slide:hover img { filter: grayscale(0) contrast(1.03); }
@media (prefers-reduced-motion: reduce) {
  .landscape-slide, .landscape-slide img { transform: none; transition: none; }
}
.landscape-slide strong { font-size: clamp(21px, 4vw, 38px); line-height: 1.1; font-weight: 650; text-shadow: 0 2px 14px rgb(0 0 0 / 45%); }
</style>
