<script setup lang="ts">
import { computed } from 'vue'
import GlassTabBar from '../components-v09/GlassTabBar.vue'
import { labMaterial, labOpacity, type LabMaterial } from './material-lab'
import { t } from './locale'

const items = computed(() => [
  { value: 'frosted', label: t('磨砂', 'Frosted') },
  { value: 'liquid', label: t('液态', 'Liquid') },
  { value: 'hybrid', label: t('混合', 'Hybrid') },
])
function setMaterial(value: string) {
  labMaterial.value = value as LabMaterial
}
</script>

<template>
  <section class="material-lab page-wrap" aria-labelledby="material-lab-title">
    <div class="lab-stage">
      <img src="/carousel/alpine-lake.webp" alt="" />
      <div class="lab-panel">
        <div class="lab-copy">
          <h2 id="material-lab-title">{{ t('玻璃材质实验室', 'Glass material lab') }}</h2>
          <p>{{ t('拖动切换材质、拉动透明度，顶部导航和下方卡片会一起变。', 'Drag to switch material and slide opacity — the nav and cards below follow.') }}</p>
        </div>
        <div class="lab-controls">
          <GlassTabBar class="lab-tabs" inline mode="text" :collapse-on-scroll="false"
            :surface="labMaterial" :items="items" :model-value="labMaterial"
            :label="t('玻璃材质', 'Glass material')" @update:model-value="setMaterial" />
          <label class="lab-slider">
            <span>{{ t('透明度', 'Opacity') }}</span>
            <input v-model.number="labOpacity" type="range" min="10" max="90" step="1"
              :aria-label="t('玻璃透明度', 'Glass opacity')" />
            <strong>{{ labOpacity }}%</strong>
          </label>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.material-lab { padding-top: clamp(28px, 5vw, 56px); }
.lab-stage { position: relative; border-radius: 28px; overflow: hidden; min-height: 300px; display: grid; place-items: center; padding: clamp(18px, 4vw, 44px); isolation: isolate; }
.lab-stage > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -1; }
.lab-panel {
  width: min(880px, 100%); border-radius: 24px; padding: clamp(20px, 3.5vw, 36px);
  display: grid; gap: 22px; color: #14202f;
  background: rgb(255 255 255 / var(--lab-panel-alpha, .44));
  -webkit-backdrop-filter: blur(var(--lab-panel-blur, 22px)) saturate(1.5);
  backdrop-filter: blur(var(--lab-panel-blur, 22px)) saturate(1.5);
  border: 1px solid rgb(255 255 255 / .55);
  box-shadow: inset 0 1px 1px rgb(255 255 255 / .7), 0 18px 44px rgb(20 40 70 / .22);
}
.lab-copy h2 { font-size: clamp(24px, 3.4vw, 38px); letter-spacing: -.04em; margin: 0 0 6px; }
.lab-copy p { margin: 0; color: rgb(20 32 47 / .72); font-size: 15px; }
.lab-controls { display: grid; gap: 18px; justify-items: center; }
.lab-tabs { width: min(420px, 100%); }
.lab-slider { display: flex; align-items: center; gap: 14px; width: min(520px, 100%); font-size: 14px; font-weight: 560; }
.lab-slider strong { min-width: 44px; text-align: right; font-variant-numeric: tabular-nums; }
.lab-slider input { flex: 1; accent-color: #1d6dcd; height: 28px; cursor: pointer; touch-action: pan-y; }
@media (max-width: 640px) {
  .lab-stage { min-height: 0; }
  .lab-slider { flex-wrap: wrap; }
}
</style>
