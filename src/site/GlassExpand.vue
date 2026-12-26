<script setup lang="ts">
// 玻璃组件展开：与交互组件双栏弹窗一致（左真实演示可操作、右信息栏三页签）。
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Check, Copy } from 'lucide-vue-next'
import { catalog, categoryLabel } from './catalog'
import { locale, t } from './locale'
import ComponentDemo from './ComponentDemo.vue'
import ExpandModal, { type ExpandOrigin } from './ExpandModal.vue'

const props = defineProps<{ slug: string; origin?: ExpandOrigin | null; returnSelector?: string }>()
const emit = defineEmits<{ close: [] }>()
const router = useRouter()
const currentSlug = ref(props.slug)
const entry = computed(() => catalog.find(e => e.slug === currentSlug.value) ?? catalog[0])
const copied = ref(false)
const modal = ref<InstanceType<typeof ExpandModal>>()

const usage = computed(() => entry.value.component === 'sweepPage'
  ? `import { sweepPage } from '@thegw/liquidglass-vue'\n\nsweepPage({ /* 页面过渡 */ })`
  : `import { ${entry.value.component} } from '@thegw/liquidglass-vue'\n\n<${entry.value.component} />`)
const prompt = computed(() => [
  `在 LUX 3.6 项目中使用 ${entry.value.component}（${entry.value.name}）。`,
  t(entry.value.description, entry.value.descriptionEn),
  `从 '@thegw/liquidglass-vue' 引入，保持液态玻璃材质与弹性动效，窄屏与减少动态效果偏好下也要可用。`,
].join('\n'))

function step(dir: number) {
  const i = catalog.findIndex(e => e.slug === currentSlug.value)
  currentSlug.value = catalog[(i + dir + catalog.length) % catalog.length].slug
  copied.value = false
}
async function copy() {
  const tab = modal.value?.tab ?? 0
  try {
    await navigator.clipboard.writeText(tab === 1 ? prompt.value : usage.value)
    copied.value = true
    setTimeout(() => copied.value = false, 1600)
  } catch { copied.value = false }
}
const ZOOM: Record<string, number> = { carousel: 0.9, 'glass-surface': 1.7, 'hero-scene': 1.7, 'data-table': 1.3, 'day-picker': 1.3, 'sortable-list': 1.3, 'date-reel': 1.6, sheet: 1.45, dialog: 1.45 }
const zoom = computed(() => ZOOM[currentSlug.value] ?? 1.45)
function detail() {
  emit('close')
  void router.push('/components/' + entry.value.slug)
}
</script>

<template>
  <ExpandModal ref="modal"
    :title="t(entry.name, entry.englishName)" :subtitle="t(entry.englishName, entry.name)"
    :group="categoryLabel(entry.category, locale === 'en')"
    :tabs="[t('用法', 'Usage'), t('AI 提示词', 'AI prompt'), t('使用场景', 'Scenes')]"
    :cta-label="t('复制用法', 'Copy usage')" :detail-label="t('查看完整详情', 'View full details')"
    :hint="t('左侧是真实组件，可以直接操作', 'The live component is interactive')"
    :origin="origin" :return-selector="returnSelector"
    @close="emit('close')" @prev="step(-1)" @next="step(1)" @cta="copy" @detail="detail">
    <template #preview>
      <div class="glass-expand-demo" :key="entry.slug" :style="{ zoom, '--demo-zoom': zoom }"><ComponentDemo :slug="entry.slug" /></div>
    </template>
    <template #body="{ tab }">
      <template v-if="tab === 0">
        <h3><span>01</span>{{ t('组件说明', 'About') }}</h3>
        <p>{{ t(entry.description, entry.descriptionEn) }}</p>
        <h3><span>02</span>{{ t('引入与用法', 'Import and usage') }}</h3>
        <pre>{{ usage }}</pre>
        <p>{{ t('完整属性、事件与示例在详情页，点下方「查看完整详情」。', 'Full props, events and examples are on the detail page.') }}</p>
      </template>
      <template v-else-if="tab === 1">
        <h3><span>01</span>{{ t('设计目标', 'Goal') }}</h3>
        <p>{{ t(entry.description, entry.descriptionEn) }}</p>
        <h3><span>02</span>{{ t('提示词', 'Prompt') }}</h3>
        <pre>{{ prompt }}</pre>
        <p>{{ t('复制后粘贴给 AI 工具，即可按本站规范生成。', 'Copy and paste into your AI tool to generate it to spec.') }}</p>
      </template>
      <template v-else>
        <h3><span>01</span>{{ t('产品界面', 'In product UI') }}</h3>
        <p>{{ t(entry.description, entry.descriptionEn) }}</p>
        <h3><span>02</span>{{ t('分类', 'Category') }}</h3>
        <p>{{ categoryLabel(entry.category, locale === 'en') }} · <code>{{ entry.component }}</code></p>
        <h3><span>03</span>{{ t('验收', 'Check') }}</h3>
        <p>{{ t('在窄屏、触屏、键盘与减少动态效果偏好下逐项验收，确认无横向溢出、焦点可见。', 'Check narrow screens, touch, keyboard and reduced motion; no horizontal overflow, visible focus.') }}</p>
      </template>
    </template>
    <template #cta>
      <Check v-if="copied" :size="16" /><Copy v-else :size="16" />
      {{ copied ? t('已复制', 'Copied') : (modal?.tab === 1 ? t('复制 AI 提示词', 'Copy AI prompt') : t('复制用法', 'Copy usage')) }}
    </template>
  </ExpandModal>
</template>

<style scoped>
.glass-expand-demo{display:grid;place-items:center;max-width:min(640px,100%);width:100%}
.glass-expand-demo :deep(> *){max-width:100%}
.glass-expand-demo :deep(.demo-content){justify-items:center}
.glass-expand-demo :deep(.demo-content > *){margin-inline:auto;max-width:100%;justify-self:center}
</style>
