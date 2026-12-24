<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { catalog } from './catalog'
import { t } from './locale'

// Framed two-row gallery in the manner of canvasui.dev's landing
// marquee: small dense dashed-border cards (288px, 256px on narrow
// screens) holding pre-recorded landscape artwork videos, grayscale and
// paused at rest, in color and playing while hovered or focused, each
// row scrolling slowly in opposite directions with a duplicated track
// for a seamless loop inside the site frame. Written for this site;
// artwork is public-domain (see public/gallery/ATTRIBUTION.md) and the
// videos were rendered from it locally. Each card links to a component.
const base = import.meta.env.BASE_URL
const paintings = [
  'storm', 'great-wave', 'starry', 'sierra', 'wanderer', 'impression',
  'peak', 'hay-wain', 'andes', 'temeraire', 'waterlilies', 'wave',
]
const cards = paintings.map((painting, index) => ({
  painting,
  entry: catalog[Math.floor(index * catalog.length / paintings.length)],
}))
const rows = [cards.slice(0, 6), cards.slice(6)]

const root = ref<HTMLElement>()
let observer: IntersectionObserver | undefined

function videoOf(event: Event) {
  return (event.currentTarget as HTMLElement).querySelector('video')
}
function play(event: Event) {
  videoOf(event)?.play().catch(() => {})
}
function pause(event: Event) {
  videoOf(event)?.pause()
}

onMounted(() => {
  if (!root.value || typeof IntersectionObserver === 'undefined') return
  // Warm each video up shortly before it scrolls into view (play once,
  // rewind, pause) so hover starts on a decoded frame immediately.
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const video = entry.target as HTMLVideoElement
      observer?.unobserve(video)
      video.play()
        .then(() => { video.pause(); video.currentTime = 0 })
        .catch(() => {})
    }
  }, { rootMargin: '600px' })
  root.value.querySelectorAll('video').forEach(video => observer?.observe(video))
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div ref="root" class="home-marquee">
    <div v-for="(row, rowIndex) in rows" :key="rowIndex" class="home-marquee-row" :class="{ reverse: rowIndex === 1 }">
      <div class="home-marquee-track">
        <template v-for="copy in 2" :key="copy">
          <RouterLink
            v-for="card in row"
            :key="copy + card.painting"
            class="home-marquee-card"
            :to="'/components/' + card.entry.slug"
            :aria-hidden="copy === 2 || undefined"
            :tabindex="copy === 2 ? -1 : undefined"
            @pointerenter="play"
            @pointerleave="pause"
            @focus="play"
            @blur="pause"
          >
            <span class="home-marquee-frame">
              <video
                :src="`${base}gallery/${card.painting}.webm`"
                :poster="`${base}gallery/${card.painting}.jpg`"
                loop
                muted
                playsinline
                preload="none"
                aria-hidden="true"
              />
              <span class="home-marquee-caption">
                <strong>{{ t(card.entry.name, card.entry.englishName) }}</strong>
                <small>{{ t(card.entry.description, card.entry.descriptionEn) }}</small>
              </span>
            </span>
          </RouterLink>
        </template>
      </div>
    </div>
  </div>
</template>
