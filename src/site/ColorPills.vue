<script setup lang="ts">
// Colour rows from the Card demo in bilalgursen/liquid-glass (MIT):
// two rows of solid pills slide behind the glass, the second row shifted
// by three colours and running in reverse, fading out at both edges.
const colours = ['#0a84ff', '#ff6b3d', '#30d158', '#ff375f', '#ffd60a', '#bf5af2']
const rows = [0, 3].map(shift =>
  [...colours, ...colours].map((_, i) => colours[(i + shift) % colours.length]),
)
</script>

<template>
  <div class="color-pills" aria-hidden="true">
    <div v-for="(row, index) in rows" :key="index" class="color-pills-row">
      <div v-for="half in 2" :key="half" class="color-pills-half">
        <span v-for="(colour, i) in row" :key="i" :style="{ background: colour }" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.color-pills {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;
  overflow: hidden;
  pointer-events: none;
  /* Edge fade: clear at the sides, solid from 10% in (the demo's SVG ramp). */
  --fade: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 1' preserveAspectRatio='none'%3E%3ClinearGradient id='f'%3E%3Cstop offset='0' stop-opacity='0'/%3E%3Cstop offset='.1'/%3E%3Cstop offset='.9'/%3E%3Cstop offset='1' stop-opacity='0'/%3E%3C/linearGradient%3E%3Crect width='100' height='1' fill='url(%23f)'/%3E%3C/svg%3E");
  mask-image: var(--fade);
  -webkit-mask-image: var(--fade);
  mask-size: 100% 100%;
  -webkit-mask-size: 100% 100%;
  mask-repeat: no-repeat;
  -webkit-mask-repeat: no-repeat;
}
.color-pills-row { display: flex; width: max-content; }
.color-pills-half { display: flex; gap: 12px; padding-right: 12px; }
.color-pills-half span { flex: none; width: 96px; height: 48px; border-radius: 999px; }
@media (prefers-reduced-motion: no-preference) {
  .color-pills-row { animation: color-pills-flow 40s linear infinite; }
  .color-pills-row + .color-pills-row { animation-duration: 48s; animation-direction: reverse; }
}
@keyframes color-pills-flow { to { transform: translateX(-50%); } }
</style>
