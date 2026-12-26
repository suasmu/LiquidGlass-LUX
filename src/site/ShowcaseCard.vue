<script lang="ts">
const firstPreviews = new Set(['button', 'action-button', 'tab-bar', 'tabs', 'badge', 'thinking-orbs', 'slide-to-confirm', 'swipe-list', 'carousel', 'glass-surface'])
const asyncPreviews = new Set(['tab-bar', 'carousel', 'swipe-list', 'card'])
</script>

<script setup lang="ts">
import type { catalog } from './catalog'
import CatalogDemoPreview from './CatalogDemoPreview.vue'
import ComponentDemo from './ComponentDemo.vue'
import ColorPills from './ColorPills.vue'
import { locale, t } from './locale'

defineProps<{ entry: (typeof catalog)[number]; featured?: boolean; showDemo: boolean; showAllPreviews?: boolean }>()
const emit = defineEmits<{ expand: [slug: string, event: Event] }>()
</script>

<template>
  <article class="showcase-card" :class="{ 'showcase-featured': featured }" data-glass-snapshot-root>
    <div class="showcase-caption">
      <code v-if="featured" class="showcase-identifier">{{ entry.component }}</code>
      <h2>
        <span>{{ t(entry.name, entry.englishName) }}</span>
      </h2>
      <p v-if="featured">{{ t(entry.description, entry.descriptionEn) }}</p>
      <code v-else class="showcase-identifier">{{ entry.component }}</code>
      <button type="button" class="showcase-expand-top" :title="t('放大体验', 'Expand')" :aria-label="t('放大体验 ' + entry.name, 'Expand ' + entry.englishName)" @click.stop="emit('expand', entry.slug, $event)"><svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M10.5 10.5L4 4M4 9.657L4 4L9.657 4"/><path d="M13.5 13.5L20 20M20 14.343L20 20L14.343 20"/></svg></button>
    </div>
    <div class="demo-stage" :data-stage="entry.slug"
      :data-deferred-preview="!showDemo && !showAllPreviews && !firstPreviews.has(entry.slug) || undefined">
      <div class="demo-backdrop" aria-hidden="true"><ColorPills v-if="entry.slug === 'card'" /></div>
      <CatalogDemoPreview v-if="showDemo ? asyncPreviews.has(entry.slug) : showAllPreviews || firstPreviews.has(entry.slug)" :slug="entry.slug" />
      <ComponentDemo v-if="showDemo && entry.slug !== 'carousel'" :key="locale" :slug="entry.slug" />
    </div>
  </article>
</template>
