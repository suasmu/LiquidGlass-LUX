<script setup lang="ts">
import { computed, ref } from 'vue'
import { t } from '../locale'
import { GlassCarousel } from '../../components'
import LiquidCanvasImage from '../LiquidCanvasImage.vue'

const page = ref(2)
const base = import.meta.env.BASE_URL
// Public-domain landscape paintings, matching the monochrome artwork
// presentation style: Renoir, Van Gogh and Bierstadt via Wikimedia Commons.
const slides = computed(() => [
  { id: 'wave', label: t('海浪', 'The Wave'), image: `${base}carousel/wave.jpg`, effect: 'bend' as const, effectLabel: t('弯折 Bend', 'Bend') },
  { id: 'starry', label: t('星夜', 'The Starry Night'), image: `${base}carousel/starry.jpg`, effect: 'bubble' as const, effectLabel: t('气泡 Bubble', 'Bubble') },
  { id: 'storm', label: t('落基山风暴', 'Storm in the Rockies'), image: `${base}carousel/storm.jpg`, effect: 'glyph' as const, effectLabel: t('字形雨 Glyph Rain', 'Glyph Rain') },
  { id: 'peak', label: t('雪峰', 'Long’s Peak'), image: `${base}carousel/peak.jpg`, effect: 'frost' as const, effectLabel: t('霜冻 Frost', 'Frost') },
])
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
        <div class="landscape-slide">
          <LiquidCanvasImage :src="item.image" :alt="item.label" :effect="item.effect" />
          <span class="slide-caption"><strong>{{ item.label }}</strong><small>{{ item.effectLabel }}</small></span>
        </div>
      </template>
    </GlassCarousel>
  </div>
</template>

<style scoped>
.carousel-sample { width: min(100%, 590px); }
.landscape-slide {
  position: relative;
  min-height: clamp(155px, 26vw, 246px);
  display: grid;
  align-items: end;
  padding: clamp(16px, 3vw, 28px);
  overflow: hidden;
  isolation: isolate;
  color: #fff;
}
.landscape-slide::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background:
    linear-gradient(0deg, rgb(0 0 0 / 58%), transparent 48%);
}
.slide-caption { position: relative; z-index: 1; display: grid; gap: 4px; }
.landscape-slide strong { font-size: clamp(21px, 4vw, 38px); line-height: 1.1; font-weight: 650; text-shadow: 0 2px 14px rgb(0 0 0 / 45%); }
.landscape-slide small { font-size: 12px; letter-spacing: .04em; opacity: .85; text-shadow: 0 1px 8px rgb(0 0 0 / 55%); }
</style>
