<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'
import { t } from '../locale'
import { GlassButtonGroup } from '../../components'
import { nextTick, onMounted, ref } from 'vue'
const actions = [
  { value: t('归档', 'Archive'), label: t('归档', 'Archive') },
  { value: t('举报', 'Report'), label: t('举报', 'Report') },
  { value: t('稍后提醒', 'Remind me later'), label: t('稍后提醒', 'Remind me later'), separator: true },
]
const selected = ref('')
const wrap = ref<HTMLElement>()
const hl = ref({ left: 0, width: 0, on: false })
function pick(value: string) {
  selected.value = value
  nextTick(() => {
    const root = wrap.value
    if (!root) return
    const toolbars = root.querySelectorAll<HTMLElement>('[role="toolbar"]')
    const btns = toolbars[1]?.querySelectorAll<HTMLElement>('button')
    const i = actions.findIndex(a => a.value === value)
    const btn = btns?.[i]
    if (!btn) { hl.value.on = false; return }
    const r = btn.getBoundingClientRect(), w = root.getBoundingClientRect()
    hl.value = { left: r.left - w.left, width: r.width, on: true }
  })
}
onMounted(() => nextTick(() => pick(actions[0].value)))
</script>

<template>
  <div class="bg-orig grid justify-items-center gap-3">
    <div ref="wrap" class="relative flex flex-wrap items-center justify-center gap-2">
      <span class="bg-hl" :class="{ on: hl.on }" :style="{ left: hl.left + 'px', width: hl.width + 'px' }" aria-hidden="true" />
      <GlassButtonGroup
        :label="t('导航', 'Navigation')"
        :options="[{ value: t('返回', 'Back'), label: t('返回', 'Back'), reveal: t('返回', 'Back') }]"
        class="bg-[#8fd0b2] text-[#0b3d2c]"
        @select="selected = $event; hl.on = false"
      >
        <template #icon><ArrowLeft aria-hidden="true" /></template>
      </GlassButtonGroup>
      <GlassButtonGroup :label="t('邮件操作', 'Email actions')" :options="actions" @select="pick" />
    </div>
    <p v-if="selected" :key="selected" class="bg-hint" role="status">{{ t('已选择', 'Selected') }} {{ selected }}</p>
  </div>
</template>

<style scoped>
.bg-hl {
  position: absolute; top: 4px; bottom: 4px; border-radius: 999px; pointer-events: none; z-index: 1;
  background: rgba(10, 132, 255, .14); border: 1px solid rgba(255,255,255,.7);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.9);
  opacity: 0; transition: left .45s cubic-bezier(.22,1.36,.36,1), width .45s cubic-bezier(.22,1.36,.36,1), opacity .25s;
}
.bg-hl.on { opacity: 1; }
.bg-orig :deep(button) { transition: transform .22s cubic-bezier(.34,1.8,.64,1), color .2s; }
.bg-orig :deep(button:active) { transform: scale(.93); }
.bg-hint { animation: bg-fade .35s cubic-bezier(.34,1.4,.64,1); }
@keyframes bg-fade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .bg-hl, .bg-orig :deep(button), .bg-hint { transition: none; animation: none; } }
</style>
