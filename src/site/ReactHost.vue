<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { mountJelly } from './jelly-react'

// Vue 包装组件：给 React 组件一个宿主元素，挂载/卸载跟随 Vue 生命周期。
// 列表活演示用它；展开弹窗与详情页走同一 mountJelly 桥接。
const props = defineProps<{ slug: string }>()
const host = ref<HTMLElement>()
let unmount: (() => void) | undefined
let seq = 0

async function mount() {
  const my = ++seq
  unmount?.(); unmount = undefined
  if (!host.value) return
  try {
    const off = await mountJelly(host.value, props.slug)
    if (my !== seq) { off(); return }
    unmount = off
  } catch { /* 加载失败留空，海报打底 */ }
}
onMounted(mount)
watch(() => props.slug, mount)
onBeforeUnmount(() => { seq++; unmount?.() })
</script>

<template>
  <span ref="host" class="jelly-vue-host" />
</template>

<style scoped>
.jelly-vue-host{display:inline-block;max-width:100%}
</style>
