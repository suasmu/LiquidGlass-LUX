<script setup lang="ts">
import { onMounted, ref } from 'vue'
import Bend from './vendor-canvasui/Bend/Bend.vue'

// CanvasUI Bend (David Haz, MIT + Commons Clause) used as part of this
// website's homepage only — not a catalog component, no source download.
// The vendor folder is gitignored so the component itself is not
// redistributed in the public repository. Rotation trick mirrors the
// CanvasUI community section: Bend is rotated -90deg to bend the
// left/right edges, content counter-rotated +90deg.
const spacer = ref<HTMLElement>()
onMounted(() => {
  requestAnimationFrame(() => {
    const parent = spacer.value?.parentElement
    if (parent) parent.scrollTop = (parent.scrollHeight - parent.clientHeight) / 2
  })
})
</script>

<template>
  <div class="bend-shell">
    <Bend
      class="bend-host"
      :zone="200"
      :angle="76"
      :rounding="108"
      :perspective="760"
      :blur="0.5"
      :fade="0.9"
      direction="in"
      :ease="1"
      :smoothing="0.18"
      top
      bottom
      :tumble="0"
      :tilt="0"
      :interaction-rotation="-90"
    >
      <div ref="spacer" class="bend-spacer">
        <div class="bend-content"><slot /></div>
      </div>
    </Bend>
  </div>
</template>

<style scoped>
.bend-shell {
  --bend-h: 412px;
  position: relative;
  container-type: inline-size;
  height: var(--bend-h);
  overflow: hidden;
}
.bend-host {
  position: absolute !important;
  top: 50%;
  left: 50%;
  width: var(--bend-h);
  height: 100cqw;
  transform: translate(-50%, -50%) rotate(-90deg);
}
.bend-host :deep(canvas[layoutsubtree]) {
  opacity: 0;
}
.bend-host :deep(> div),
.bend-host :deep([data-canvasui-content]) {
  overflow: hidden !important;
  scrollbar-width: none;
}
.bend-spacer {
  position: relative;
  width: 100%;
  height: calc(100% + 200px);
}
.bend-content {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100cqw;
  height: var(--bend-h);
  transform: translate(-50%, -50%) rotate(90deg);
}
@media (max-width: 720px) {
  .bend-shell { --bend-h: 412px; }
}
</style>
