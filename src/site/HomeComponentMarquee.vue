<script setup lang="ts">
import { catalog } from './catalog'
import { t } from './locale'

// Full-bleed two-row gallery in the manner of canvasui.dev's landing
// marquee: large dashed-border cards holding landscape artwork, grayscale
// at rest and in color while hovered or focused, each row scrolling
// slowly in opposite directions with a duplicated track for a seamless
// loop. Written for this site; artwork is public-domain (see
// public/gallery/ATTRIBUTION.md). Each card links to a component page.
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
</script>

<template>
  <div class="home-marquee">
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
          >
            <span class="home-marquee-frame">
              <img :src="`${base}gallery/${card.painting}.jpg`" alt="" loading="lazy" draggable="false">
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
