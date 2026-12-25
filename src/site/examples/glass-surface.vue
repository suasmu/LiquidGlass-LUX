<script setup lang="ts">
import { computed, ref } from 'vue'
import { Layers, Droplet } from 'lucide-vue-next'
import GlassTabBar from '../../components-v09/GlassTabBar.vue'
import { t } from '../locale'

type Material = 'frosted' | 'liquid' | 'hybrid'
const material = ref<Material>('hybrid')
const opacity = ref(44)
const items = computed(() => [
  { value: 'frosted', label: t('磨砂', 'Frosted') },
  { value: 'liquid', label: t('液态', 'Liquid') },
  { value: 'hybrid', label: t('混合', 'Hybrid') },
])
const blur = computed(() => ({ frosted: 22, liquid: 3, hybrid: 12 })[material.value])
const panelStyle = computed(() => ({
  background: `rgb(255 255 255 / ${opacity.value / 100})`,
  backdropFilter: `blur(${blur.value}px) saturate(1.5)`,
  WebkitBackdropFilter: `blur(${blur.value}px) saturate(1.5)`,
}))
</script>
<template>
  <div class="material-stage">
    <img src="/carousel/alpine-lake.webp" alt="" />
    <div class="material-panel" :style="panelStyle" data-material-panel>
      <div class="material-title"><Layers :size="19" /><span>{{ t('玻璃材质', 'Glass material') }}</span></div>
      <GlassTabBar class="material-tabs" inline mode="text" :collapse-on-scroll="false"
        :surface="material" :items="items" :model-value="material"
        :label="t('玻璃材质', 'Glass material')"
        @update:model-value="material = $event as Material" />
      <label class="material-slider">
        <span class="slider-label"><Droplet :size="17" />{{ t('透明度', 'Opacity') }}</span>
        <strong>{{ opacity }}%</strong>
        <input v-model.number="opacity" type="range" min="10" max="90" step="1"
          :style="{ '--fill': ((opacity - 10) / 80 * 100) + '%' }"
          :aria-label="t('玻璃透明度', 'Glass opacity')" />
      </label>
    </div>
  </div>
</template>
<style scoped>
.material-stage{position:relative;width:min(560px,100%);min-height:300px;border-radius:24px;overflow:hidden;display:grid;place-items:center;padding:22px;isolation:isolate}
.material-stage>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-1}
.material-panel{width:min(430px,100%);border-radius:28px;padding:22px 24px 20px;display:grid;gap:18px;color:#14202f;border:1px solid rgb(255 255 255/.6);box-shadow:inset 0 1px 1px rgb(255 255 255/.75),0 18px 44px rgb(20 40 70/.22);transition:background .18s ease}
.material-title{display:flex;align-items:center;gap:9px;font-size:17px;font-weight:650}
.material-tabs{width:100%}
.material-slider{display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px 14px;font-size:15px}
.slider-label{display:flex;align-items:center;gap:8px}
.material-slider strong{font-variant-numeric:tabular-nums;font-weight:560}
.material-slider input{grid-column:1/-1;width:100%;height:28px;appearance:none;background:transparent;cursor:pointer;touch-action:pan-y}
.material-slider input::-webkit-slider-runnable-track{height:6px;border-radius:99px;background:linear-gradient(to right,#0a84ff var(--fill),rgb(255 255 255/.75) var(--fill))}
.material-slider input::-webkit-slider-thumb{appearance:none;width:38px;height:22px;margin-top:-8px;border-radius:99px;background:#fff;border:0;box-shadow:0 2px 8px rgb(0 0 0/.25)}
.material-slider input::-moz-range-track{height:6px;border-radius:99px;background:rgb(255 255 255/.75)}
.material-slider input::-moz-range-progress{height:6px;border-radius:99px;background:#0a84ff}
.material-slider input::-moz-range-thumb{width:38px;height:22px;border-radius:99px;background:#fff;border:0;box-shadow:0 2px 8px rgb(0 0 0/.25)}
@media(max-width:640px){.material-stage{min-height:270px;padding:14px}.material-panel{padding:18px}}
</style>
