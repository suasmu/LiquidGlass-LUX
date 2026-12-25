<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { t } from '../locale'
import { GlassCarousel } from '../../components'

// Landscape photos from Pexels (free to use and modify; see public/carousel/SOURCES.md).
const page = ref(1)
const slides = computed(() => [
  { id: 'alpine-lake', label: t('雪山湖泊', 'Alpine Lake'), caption: 'Alpine Lake', image: '/carousel/alpine-lake.webp' },
  { id: 'desert-sunset', label: t('沙漠落日', 'Desert Sunset'), caption: 'Desert Sunset', image: '/carousel/desert-sunset.webp' },
  { id: 'forest-mist', label: t('森林晨雾', 'Forest Mist'), caption: 'Forest Mist', image: '/carousel/forest-mist.webp' },
  { id: 'coastal-rocks', label: t('海岸礁石', 'Coastal Rocks'), caption: 'Coastal Rocks', image: '/carousel/coastal-rocks.webp' },
  { id: 'city-night', label: t('城市夜幕', 'City Night'), caption: 'City Night', image: '/carousel/city-night.webp' },
])
const labels = computed(() => ({
  previous: t('上一张', 'Previous slide'),
  next: t('下一张', 'Next slide'),
  pages: t('选择幻灯片', 'Choose a slide'),
  page: t('幻灯片', 'Slide'),
  play: t('播放轮播', 'Play slideshow'),
  pause: t('暂停轮播', 'Pause slideshow'),
}))

let pointerStartX: number | undefined

function rememberPointer(event: PointerEvent) {
  pointerStartX = event.clientX
}

function selectSide(index: number, event: MouseEvent) {
  if (index === page.value - 1) return
  if (pointerStartX !== undefined && Math.abs(event.clientX - pointerStartX) > 6) return
  page.value = index + 1
}


onMounted(() => {
  for (const slide of slides.value) {
    const image = new Image()
    image.src = slide.image
  }
})
</script>

<template>
  <div class="carousel-sample" @pointerdown="rememberPointer">
    <GlassCarousel v-model="page" :items="slides" :label="t('风景照片轮播', 'Landscape photo carousel')" :labels="labels" :interval="4500" :autoplay="true" bend loop>
      <template #default="{ item, index }">
        <figure class="photo-slide" :class="{ 'is-active': index === page - 1 }" @click="selectSide(index, $event)">
          <img :src="item.image" :alt="item.label" width="1200" height="675" decoding="async" draggable="false">
          <figcaption>
            <strong>{{ item.label }}</strong>
            <span>{{ item.caption }}</span>
          </figcaption>
        </figure>
      </template>
    </GlassCarousel>
  </div>
</template>

<style scoped>
.carousel-sample { width: min(100%, 590px); }
.photo-slide {
  position: relative;
  min-height: clamp(155px, 26vw, 246px);
  margin: 0;
  overflow: hidden;
  color: #fff;
  background: #dfe7ec;
  cursor: grab;
}
.photo-slide:active { cursor: grabbing; }
.photo-slide img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  user-select: none;
  transform: scale(1.07);
  transition: transform 900ms cubic-bezier(.22,.85,.29,1);
}
.photo-slide.is-active img { transform: scale(1.02); }
.photo-slide::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgb(0 0 0 / 52%), transparent 46%);
  pointer-events: none;
}
.photo-slide figcaption {
  position: absolute;
  z-index: 1;
  left: clamp(16px, 3vw, 28px);
  bottom: clamp(14px, 2.6vw, 24px);
  display: grid;
  gap: 2px;
  text-shadow: 0 2px 14px rgb(0 0 0 / 45%);
  pointer-events: none;
}
.photo-slide strong { font-size: clamp(21px, 4vw, 38px); line-height: 1.1; font-weight: 650; }
.photo-slide span { font-size: 12px; font-weight: 550; letter-spacing: .04em; opacity: .88; }
@media (prefers-reduced-motion: reduce) {
  .photo-slide img { transition: none; }
}
</style>
