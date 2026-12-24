<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { catalog } from './catalog'
import { t } from './locale'

// Component index as a two-row marquee of pre-recorded previews: still and
// grayscale at rest, color and playing while hovered or focused. Each row's
// track is duplicated once for a seamless loop; the copy is hidden from
// assistive tech and keyboard focus.
const base = import.meta.env.BASE_URL
const half = Math.ceil(catalog.length / 2)
const rows = [catalog.slice(0, half), catalog.slice(half)]
const root = ref<HTMLElement>()
let observer: IntersectionObserver | undefined

function videoOf(event: Event) {
  return (event.currentTarget as HTMLElement).querySelector('video')
}
function play(event: Event) {
  const video = videoOf(event)
  if (video) void video.play().catch(() => {})
}
function pause(event: Event) {
  videoOf(event)?.pause()
}

onMounted(() => {
  // Warm up previews near the viewport so hover starts on a decoded frame:
  // play each once, then rewind and pause.
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      observer?.unobserve(entry.target)
      const video = entry.target as HTMLVideoElement
      video.preload = 'auto'
      void video.play().then(() => {
        if (!video.matches(':hover')) {
          video.pause()
          video.currentTime = 0
        }
      }).catch(() => {})
    }
  }, { rootMargin: '600px 0px' })
  for (const video of root.value?.querySelectorAll('video') ?? []) observer.observe(video)
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div ref="root" class="home-marquee">
    <div v-for="(row, rowIndex) in rows" :key="rowIndex" class="home-marquee-row" :class="{ reverse: rowIndex === 1 }">
      <div class="home-marquee-track">
        <template v-for="copy in 2" :key="copy">
          <RouterLink
            v-for="entry in row"
            :key="copy + entry.slug"
            class="home-marquee-card"
            :to="'/components/' + entry.slug"
            :aria-hidden="copy === 2 || undefined"
            :tabindex="copy === 2 ? -1 : undefined"
            @pointerenter="play"
            @pointerleave="pause"
            @focus="play"
            @blur="pause"
          >
            <video
              :src="`${base}previews/${entry.slug}.webm`"
              :poster="`${base}previews/${entry.slug}.jpg`"
              muted
              loop
              playsinline
              preload="none"
              aria-hidden="true"
            />
            <span class="home-marquee-caption">
              <strong>{{ t(entry.name, entry.englishName) }}</strong>
              <small>{{ entry.component }}</small>
            </span>
          </RouterLink>
        </template>
      </div>
    </div>
  </div>
</template>
