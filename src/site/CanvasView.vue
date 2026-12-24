<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, ArrowRight, Dices, Search } from 'lucide-vue-next'
import { canvasCode, canvasEffects, canvasPrompt } from './canvas-catalog'
import CodeBlock from './CodeBlock.vue'
import { locale, t } from './locale'

const base = import.meta.env.BASE_URL
const route = useRoute()
const router = useRouter()
const query = ref('')
const stage = ref<HTMLElement>()
const tilt = ref({ x: 50, y: 50, rx: 0, ry: 0 })

const selected = computed(() =>
  canvasEffects.find(effect => effect.slug === route.params.slug) ?? canvasEffects[0])
const index = computed(() => canvasEffects.indexOf(selected.value))
const visible = computed(() => {
  const term = query.value.trim().toLowerCase()
  if (!term) return canvasEffects
  return canvasEffects.filter(effect =>
    [effect.name, effect.englishName, effect.slug].some(value => value.toLowerCase().includes(term)))
})

function go(slug: string) { void router.push('/canvas/' + slug) }
function step(delta: number) {
  go(canvasEffects[(index.value + delta + canvasEffects.length) % canvasEffects.length].slug)
}
function random() {
  let next = selected.value
  while (next === selected.value) next = canvasEffects[Math.floor(Math.random() * canvasEffects.length)]
  go(next.slug)
}
function onMove(event: PointerEvent) {
  const box = stage.value?.getBoundingClientRect()
  if (!box) return
  const x = (event.clientX - box.left) / box.width
  const y = (event.clientY - box.top) / box.height
  tilt.value = { x: x * 100, y: y * 100, rx: (0.5 - y) * 6, ry: (x - 0.5) * 8 }
}
function onLeave() { tilt.value = { x: 50, y: 50, rx: 0, ry: 0 } }

watch(selected, () => { tilt.value = { x: 50, y: 50, rx: 0, ry: 0 } })
</script>

<template>
  <div class="page-wrap canvas-layout">
    <aside class="canvas-side">
      <h1>{{ t('画布效果', 'Canvas effects') }} <span>{{ canvasEffects.length }}</span></h1>
      <label class="docs-filter">
        <Search :size="17" aria-hidden="true" />
        <input v-model="query" type="search" :placeholder="t('搜索效果', 'Search effects')"
          :aria-label="t('搜索效果', 'Search effects')" />
      </label>
      <nav class="canvas-list" :aria-label="t('画布效果列表', 'Canvas effect list')">
        <RouterLink v-for="effect in visible" :key="effect.slug" :to="'/canvas/' + effect.slug"
          :aria-current="effect.slug === selected.slug ? 'page' : undefined">
          <img :src="`${base}gallery/effects/${effect.slug}.jpg`" alt="" loading="lazy" />
          <span>{{ t(effect.name, effect.englishName) }}</span>
        </RouterLink>
        <p v-if="!visible.length" role="status">{{ t('没有匹配的效果', 'No matching effects') }}</p>
      </nav>
    </aside>

    <section class="canvas-main" aria-live="polite">
      <Transition name="canvas-swap" mode="out-in">
        <div :key="selected.slug">
          <div ref="stage" class="canvas-stage" @pointermove="onMove" @pointerleave="onLeave"
            :style="{ '--mx': tilt.x + '%', '--my': tilt.y + '%', '--rx': tilt.rx + 'deg', '--ry': tilt.ry + 'deg' }">
            <video :src="`${base}gallery/effects/${selected.slug}.webm`"
              :poster="`${base}gallery/effects/${selected.slug}.jpg`"
              autoplay loop muted playsinline :aria-label="t(selected.name, selected.englishName)" />
            <span class="canvas-glow" aria-hidden="true" />
            <div class="canvas-caption">
              <strong>{{ t(selected.name, selected.englishName) }}</strong>
              <p>{{ t(selected.description, selected.descriptionEn) }}</p>
            </div>
          </div>

          <div class="canvas-bar">
            <button type="button" @click="step(-1)"><ArrowLeft :size="16" />{{ t('上一个', 'Previous') }}</button>
            <span>{{ index + 1 }} / {{ canvasEffects.length }}</span>
            <button type="button" @click="random"><Dices :size="16" />{{ t('随机一个', 'Random') }}</button>
            <button type="button" @click="step(1)">{{ t('下一个', 'Next') }}<ArrowRight :size="16" /></button>
          </div>

          <h2>{{ t('说明', 'About') }}</h2>
          <p class="canvas-about">{{ t(selected.description, selected.descriptionEn) }}
            {{ t('鼠标在演示区移动时画面随之倾斜、高光跟随；左侧切换任意效果，右侧即时更换演示。',
              'Move the pointer over the stage and the picture tilts with a following highlight; pick any effect on the left and the stage swaps instantly.') }}</p>

          <h2>{{ t('代码', 'Code') }}</h2>
          <CodeBlock :code="canvasCode(selected)" language="vue" :label="t(selected.name, selected.englishName)" />

          <h2>{{ t('提示词', 'Prompt') }}</h2>
          <CodeBlock :code="canvasPrompt(selected, locale === 'en')" language="text"
            :label="t('复制给 AI', 'Copy for AI')" />
        </div>
      </Transition>
    </section>
  </div>
</template>
