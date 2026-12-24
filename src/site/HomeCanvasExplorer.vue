<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowLeft, ArrowRight, Dices, Search } from 'lucide-vue-next'
import { canvasCode, canvasEffects, canvasPrompt } from './canvas-catalog'
import CodeBlock from './CodeBlock.vue'
import { locale, t } from './locale'

const base = import.meta.env.BASE_URL
const query = ref('')
const selectedSlug = ref(canvasEffects[0].slug)
const stage = ref<HTMLElement>()
const tilt = ref({ x: 50, y: 50, rx: 0, ry: 0 })

const selected = computed(() =>
  canvasEffects.find(effect => effect.slug === selectedSlug.value) ?? canvasEffects[0])
const index = computed(() => canvasEffects.indexOf(selected.value))
const visible = computed(() => {
  const term = query.value.trim().toLowerCase()
  if (!term) return canvasEffects
  return canvasEffects.filter(effect =>
    [effect.name, effect.englishName, effect.slug].some(value => value.toLowerCase().includes(term)))
})

function select(slug: string) {
  selectedSlug.value = slug
  tilt.value = { x: 50, y: 50, rx: 0, ry: 0 }
}
function step(delta: number) {
  select(canvasEffects[(index.value + delta + canvasEffects.length) % canvasEffects.length].slug)
}
function random() {
  let next = selected.value
  while (next === selected.value) next = canvasEffects[Math.floor(Math.random() * canvasEffects.length)]
  select(next.slug)
}
function onMove(event: PointerEvent) {
  const box = stage.value?.getBoundingClientRect()
  if (!box) return
  const x = (event.clientX - box.left) / box.width
  const y = (event.clientY - box.top) / box.height
  tilt.value = { x: x * 100, y: y * 100, rx: (0.5 - y) * 6, ry: (x - 0.5) * 8 }
}
function onLeave() { tilt.value = { x: 50, y: 50, rx: 0, ry: 0 } }
</script>

<template>
  <section class="home-section" aria-labelledby="home-canvas-title">
    <div class="page-wrap home-canvas">
      <div class="home-canvas-head">
        <h2 id="home-canvas-title">{{ t('每个组件，都在画布上鲜活。', 'Every component, alive on canvas.') }}</h2>
        <RouterLink to="/canvas">{{ t('浏览全部', 'Browse all') }} <ArrowRight :size="15" aria-hidden="true" /></RouterLink>
      </div>

      <div class="canvas-explorer">
        <aside class="canvas-side canvas-explorer-side">
          <h3>{{ t('全部模块', 'All modules') }} <span>{{ canvasEffects.length }}</span></h3>
          <label class="docs-filter">
            <Search :size="17" aria-hidden="true" />
            <input v-model="query" type="search" :placeholder="t('搜索模块', 'Search modules')"
              :aria-label="t('搜索模块', 'Search modules')" />
          </label>
          <nav class="canvas-list" :aria-label="t('模块选择列表', 'Module list')">
            <button v-for="effect in visible" :key="effect.slug" type="button"
              :aria-current="effect.slug === selected.slug ? 'true' : undefined"
              @click="select(effect.slug)">
              <img :src="`${base}gallery/effects/${effect.slug}.jpg`" alt="" loading="lazy" />
              <span>{{ t(effect.name, effect.englishName) }}</span>
            </button>
            <p v-if="!visible.length" role="status">{{ t('没有匹配的模块', 'No matching modules') }}</p>
          </nav>
        </aside>

        <div class="canvas-main canvas-explorer-main" aria-live="polite">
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

              <h3 class="canvas-explorer-h">{{ t('说明', 'About') }}</h3>
              <p class="canvas-about">{{ t(selected.description, selected.descriptionEn) }}
                {{ t('左边点任意模块，右边立刻展示它的详情；鼠标在演示区移动时画面倾斜、高光跟随。',
                  'Pick any module on the left and its detail shows here on the right; move the pointer over the stage and the picture tilts with a following highlight.') }}</p>

              <h3 class="canvas-explorer-h">{{ t('代码', 'Code') }}</h3>
              <CodeBlock :code="canvasCode(selected)" language="vue" :label="t(selected.name, selected.englishName)" />

              <h3 class="canvas-explorer-h">{{ t('提示词', 'Prompt') }}</h3>
              <CodeBlock :code="canvasPrompt(selected, locale === 'en')" language="text"
                :label="t('复制给 AI', 'Copy for AI')" />
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>
