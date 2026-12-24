<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import { canvasEffects } from './canvas-catalog'
import { t } from './locale'

const base = import.meta.env.BASE_URL
const rows = [canvasEffects.slice(0, 20), canvasEffects.slice(20)]
const root = ref<HTMLElement>()
let observer: IntersectionObserver | undefined

function videoOf(event: Event) {
  return (event.currentTarget as HTMLElement).querySelector('video')
}
function play(event: Event) { videoOf(event)?.play().catch(() => {}) }
function pause(event: Event) { videoOf(event)?.pause() }

onMounted(() => {
  if (!root.value || typeof IntersectionObserver === 'undefined') return
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const video = entry.target as HTMLVideoElement
      observer?.unobserve(video)
      video.play().then(() => { video.pause(); video.currentTime = 0 }).catch(() => {})
    }
  }, { rootMargin: '600px' })
  root.value.querySelectorAll('video').forEach(video => observer?.observe(video))
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <section class="home-section" aria-labelledby="home-canvas-title">
    <div class="page-wrap home-canvas">
      <div class="home-canvas-head">
        <h2 id="home-canvas-title">{{ t('每个组件，都在画布上鲜活。', 'Every component, alive on canvas.') }}</h2>
        <RouterLink to="/canvas">{{ t('浏览全部', 'Browse all') }} <ArrowRight :size="15" aria-hidden="true" /></RouterLink>
      </div>
      <div ref="root" class="home-marquee">
        <div v-for="(row, rowIndex) in rows" :key="rowIndex" class="home-marquee-row" :class="{ reverse: rowIndex === 1 }">
          <div class="home-marquee-track">
            <template v-for="copy in 2" :key="copy">
              <RouterLink v-for="card in row" :key="copy + card.slug" class="home-marquee-card"
                :to="'/canvas/' + card.slug"
                :aria-hidden="copy === 2 || undefined" :tabindex="copy === 2 ? -1 : undefined"
                @pointerenter="play" @pointerleave="pause" @focus="play" @blur="pause">
                <span class="home-marquee-frame">
                  <video :src="`${base}gallery/effects/${card.slug}.webm`"
                    :poster="`${base}gallery/effects/${card.slug}.jpg`"
                    loop muted playsinline preload="none" aria-hidden="true" />
                  <span class="home-marquee-caption">
                    <strong>{{ t(card.name, card.englishName) }}</strong>
                    <small>{{ t(card.description, card.descriptionEn) }}</small>
                  </span>
                </span>
              </RouterLink>
            </template>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
