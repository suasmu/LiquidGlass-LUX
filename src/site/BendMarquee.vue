<script setup lang="ts">
import { defineAsyncComponent, nextTick, onBeforeUnmount, onMounted, ref, watch, type Component } from 'vue'

// CanvasUI Bend (David Haz, MIT + Commons Clause) used as part of this
// website's homepage only — not a catalog component, no source download.
// The vendor folder is gitignored so the component itself is not
// redistributed in the public repository. Rotation trick mirrors the
// CanvasUI community section: Bend is rotated -90deg to bend the
// left/right edges, content counter-rotated +90deg.
//
// import.meta.glob resolves to an empty map when the vendor folder is
// absent (e.g. CI / fresh clone), so the build still succeeds and the
// marquee falls back to a plain masked slot without the bend effect.
const vendorModules = import.meta.glob('./vendor-canvasui/Bend/Bend.vue')
const vendorLoader = Object.values(vendorModules)[0] as
  | (() => Promise<{ default: Component }>)
  | undefined
const Bend = vendorLoader ? defineAsyncComponent(vendorLoader) : null

const spacer = ref<HTMLElement>()
// Bend 是异步组件：spacer 在它加载完才存在，居中必须等 ref 出现后再跑，
// 否则旋转坐标系里内容横向偏移，左边缘整卡洗白、右边缘硬切。
function centerBend() {
  const parent = spacer.value?.parentElement
  if (parent && parent.scrollHeight > parent.clientHeight) {
    parent.scrollTop = (parent.scrollHeight - parent.clientHeight) / 2
  }
}
watch(spacer, async el => {
  if (!el) return
  await nextTick()
  requestAnimationFrame(centerBend)
  // Bend 内部画布就绪后尺寸可能再变，补两次居中（幂等）。
  setTimeout(centerBend, 300)
  setTimeout(centerBend, 1200)
})
// 手机窄屏禁用 Bend：128px 卷曲区占满屏宽会整排糊掉，改清晰滑动。
const isMobile = ref(false)
let mobileQuery: MediaQueryList | undefined
const syncMobile = () => { isMobile.value = !!mobileQuery?.matches }
onMounted(() => {
  mobileQuery = window.matchMedia('(max-width: 720px)')
  syncMobile()
  mobileQuery.addEventListener('change', syncMobile)
  requestAnimationFrame(centerBend)
})
onBeforeUnmount(() => mobileQuery?.removeEventListener('change', syncMobile))
</script>

<template>
  <div class="bend-shell">
    <component
      :is="Bend"
      v-if="Bend && !isMobile"
      class="bend-host"
      :zone="128"
      :angle="76"
      :rounding="108"
      :perspective="760"
      :blur="0.3"
      :fade="0.2"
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
    </component>
    <div v-else class="bend-fallback"><slot /></div>
  </div>
</template>

<style scoped>
.bend-shell {
  --bend-h: 432px;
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
  height: 368px;
  transform: translate(-50%, -50%) rotate(90deg);
}
.bend-fallback {
  height: 368px;
  margin-top: 32px;
  overflow: hidden;
  mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
  -webkit-mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
}
@media (max-width: 720px) {
  .bend-shell { --bend-h: 432px; }
  .bend-fallback {
    mask-image: linear-gradient(to right, transparent, black 6%, black 94%, transparent);
    -webkit-mask-image: linear-gradient(to right, transparent, black 6%, black 94%, transparent);
  }
}
</style>
