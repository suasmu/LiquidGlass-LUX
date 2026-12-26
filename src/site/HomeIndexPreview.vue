<script setup lang="ts">
// 首页「组件一览」真实缩略：卡内直接渲染真实组件并缩放，静态完整预览，
// 不自动播放。首次接近视口才挂载真实组件，避免 36 张卡（两排 × 复制一份）
// 同时渲染玻璃层；CSS 动画全部冻结在完整状态。
// 浮层类组件（菜单/选择器/抽屉等）只展示真实触发器，不自动打开浮层，
// 避免抢焦点或把浮层污染到页面上；对话框用 inline 模式在卡内开关。
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  Archive, ArrowLeft, Bookmark, Clock, Compass, Ellipsis, Folder, Heart, House,
  Flag, LayoutGrid, Library, Mail, Pause, Play, Search, Sparkles, UserRound,
} from 'lucide-vue-next'
import { t } from './locale'
import type { Category, ComponentSlug } from './catalog'
import {
  GlassAccordion, GlassActionButton, GlassBadge, GlassButton, GlassButtonGroup, GlassButtonGroupItem,
  GlassCard, GlassCarousel, GlassCheckbox, GlassCounter, GlassDataTable,
  GlassDateReel, GlassDayPicker, GlassDialog, GlassDropdownMenu, GlassDropzone,
  GlassFloatingTip, GlassInput, GlassMenu, GlassMenuContent, GlassMenuItem,
  GlassMenuTrigger, GlassNumberFlow, GlassOtpInput, GlassPopover, GlassRadioGroup,
  GlassSearch, GlassSelect, GlassSlideToConfirm, GlassSlider, GlassSonner,
  GlassSortableList, GlassSwipeList, GlassSwitch, GlassTabBar, GlassTabs,
  GlassThinkingOrbs,
} from '../components'
import { GlassSearch as GlassSearchV09, GlassTabBar as GlassTabBarV09, GlassTabs as GlassTabsV09 } from '../components-v09'

const props = defineProps<{ slug: ComponentSlug; category: Category }>()

const stage = ref<HTMLElement>()
const near = ref(false)
const visible = ref(false)
const pageHidden = ref(false)
const reduced = ref(false)
// 静态完整预览：固定在完整状态（对话框打开、验证码填满、通知已显示），不自动播放。
const tick = ref(2)
const playing = computed(() => false)

let observer: IntersectionObserver | undefined
let motionQuery: MediaQueryList | undefined
const onVisibility = () => { pageHidden.value = document.hidden }
const onMotion = () => { reduced.value = !!motionQuery?.matches }

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  reduced.value = motionQuery.matches
  motionQuery.addEventListener('change', onMotion)
  pageHidden.value = document.hidden
  document.addEventListener('visibilitychange', onVisibility)
  if (!stage.value || typeof IntersectionObserver === 'undefined') {
    near.value = true
    visible.value = true
    return
  }
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) near.value = true
      visible.value = entry.isIntersecting && entry.intersectionRatio > 0.3
    }
  }, { rootMargin: '80px 0px', threshold: [0, 0.3, 0.6] })
  observer.observe(stage.value)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  document.removeEventListener('visibilitychange', onVisibility)
  motionQuery?.removeEventListener('change', onMotion)
})

const bool = computed(() => tick.value % 2 === 0)
const idx3 = computed(() => tick.value % 3)
const idx4 = computed(() => tick.value % 4)
const idx5 = computed(() => tick.value % 5)

const tabItems = computed(() => [
  { value: 'home', label: t('首页', 'Home') },
  { value: 'compass', label: t('发现', 'Explore') },
  { value: 'bookmark', label: t('收藏', 'Saved') },
  { value: 'user', label: t('我的', 'Profile') },
])
const tabIcons = [House, Compass, Bookmark, UserRound]
const tabValue = computed(() => tabItems.value[idx4.value].value)
const elasticItems = computed(() => [
  { value: 'library', label: t('资料库', 'Library') },
  { value: 'recent', label: t('最近', 'Recent') },
  { value: 'saved', label: t('喜欢', 'Liked') },
])
const elasticIcons = [Library, Clock, Heart]
const elasticValue = computed(() => elasticItems.value[idx3.value].value)
const tabOptions = computed(() => [
  { value: 'day', label: t('日', 'Day') },
  { value: 'week', label: t('周', 'Week') },
  { value: 'month', label: t('月', 'Month') },
])
const tabsValue = computed(() => tabOptions.value[idx3.value].value)
const sliderValue = computed(() => [26, 54, 80, 48][idx4.value])
const radioOptions = computed(() => [
  { value: 'standard', label: t('标准', 'Standard') },
  { value: 'high', label: t('高品质', 'High') },
  { value: 'lossless', label: t('无损', 'Lossless') },
])
const radioValue = computed(() => radioOptions.value[idx3.value].value)
const selectOptions = computed(() => [
  { value: 'standard', label: t('标准配送', 'Standard') },
  { value: 'express', label: t('次日达', 'Next-day') },
  { value: 'pickup', label: t('门店自取', 'Pickup') },
])
const selectValue = computed(() => selectOptions.value[idx3.value].value)
const accordionItems = computed(() => [
  { value: 'delivery', title: t('配送需要多久？', 'How long is shipping?'), content: t('标准配送三到五个工作日。', 'Three to five business days.') },
  { value: 'return', title: t('可以退换货吗？', 'Can I return it?'), content: t('收货后可提交退换申请。', 'Request a return after delivery.') },
])
const accordionOpen = computed(() => [accordionItems.value[tick.value % 2].value])
const carouselSlides = computed(() => [
  { id: 'alpine-lake', label: t('雪山湖泊', 'Alpine Lake'), image: '/carousel/alpine-lake.webp' },
  { id: 'desert-sunset', label: t('沙漠落日', 'Desert Sunset'), image: '/carousel/desert-sunset.webp' },
  { id: 'forest-mist', label: t('森林晨雾', 'Forest Mist'), image: '/carousel/forest-mist.webp' },
  { id: 'coastal-rocks', label: t('海岸礁石', 'Coastal Rocks'), image: '/carousel/coastal-rocks.webp' },
  { id: 'city-night', label: t('城市夜幕', 'City Night'), image: '/carousel/city-night.webp' },
])
const carouselPage = computed(() => idx5.value + 1)
const carouselLabels = computed(() => ({
  previous: t('上一张', 'Previous'), next: t('下一张', 'Next'),
  pages: t('选择幻灯片', 'Choose slide'), page: t('幻灯片', 'Slide'),
  play: t('播放轮播', 'Play'), pause: t('暂停轮播', 'Pause'),
}))
const swipeItems = computed(() => [
  { id: 'parcel', title: t('包裹已送达', 'Package delivered'), description: t('可前往楼下自提柜取件。', 'Pick it up downstairs.') },
  { id: 'invite', title: t('新的活动邀请', 'New invitation'), description: t('周六上午一起去看展。', 'Gallery on Saturday.') },
])
const swipeActions = computed(() => [
  { id: 'archive', label: t('归档', 'Archive'), tint: 0.18, radius: 22 },
  { id: 'clear', label: t('清除', 'Clear'), material: 'clear' as const, color: '#ee9aa8', tint: 0.22, radius: 14 },
])
const searchLayers = computed(() => [
  { value: 'apps', label: t('应用', 'Apps'), icon: LayoutGrid, items: [
    { value: 'calendar', label: t('日历', 'Calendar') },
    { value: 'notes', label: t('备忘录', 'Notes') },
  ] },
  { value: 'files', label: t('文件', 'Files'), icon: Folder, items: [
    { value: 'brief', label: t('设计方案', 'Design proposal') },
    { value: 'memo', label: t('会议备忘', 'Meeting memo') },
  ] },
])
const sortableItems = computed(() => {
  const base = [t('设计', 'Design'), t('开发', 'Build'), t('评审', 'Review')]
  const shift = idx3.value
  return [...base.slice(shift), ...base.slice(0, shift)]
})
const tableColumns = computed(() => [
  { key: 'name', label: t('名称', 'Name') },
  { key: 'status', label: t('状态', 'Status') },
  { key: 'value', label: t('数值', 'Value') },
])
const tableRows = computed(() => {
  const rows = [
    { name: 'Alpha', status: 'Live', value: 128 },
    { name: 'Beta', status: 'Draft', value: 64 },
    { name: 'Gamma', status: 'Live', value: 256 },
  ]
  return bool.value ? rows : [...rows].sort((a, b) => b.value - a.value)
})
const sceneItems = computed(() => [
  { value: 'valley', label: t('云谷', 'Valley'), src: '/scenes/valley.webp' },
  { value: 'dunes', label: t('沙丘', 'Dunes'), src: '/scenes/dunes.webp' },
  { value: 'aurora', label: t('极光', 'Aurora'), src: '/scenes/aurora.webp' },
  { value: 'lake', label: t('山湖', 'Lake'), src: '/scenes/lake.webp' },
  { value: 'coast', label: t('海岸', 'Coast'), src: '/scenes/coast.webp' },
])
const scene = computed(() => sceneItems.value[idx5.value])
const materialItems = computed(() => [
  { value: 'frosted' as const, label: t('磨砂', 'Frosted') },
  { value: 'liquid' as const, label: t('液态', 'Liquid') },
  { value: 'hybrid' as const, label: t('混合', 'Hybrid') },
])
const material = computed(() => materialItems.value[idx3.value].value)
const materialPanel = computed(() => ({
  background: `rgb(255 255 255 / ${[0.72, 0.34, 0.52][idx3.value]})`,
  backdropFilter: `blur(${[18, 3, 10][idx3.value]}px) saturate(1.5)`,
  WebkitBackdropFilter: `blur(${[18, 3, 10][idx3.value]}px) saturate(1.5)`,
}))
const counterValue = computed(() => [52.1, 128.4, 248.0, 86.6][idx4.value])
const numberValue = computed(() => [1280, 2560, 960, 4096][idx4.value])
const otpValue = computed(() => ['12', '1234', '123456', '123'][idx4.value])
const dayValue = computed(() => ['2026-12-18', '2026-12-25', '2026-12-09'][idx3.value])
const dateValue = computed(() => ['2026-12-25T09:30', '2026-12-26T14:05', '2026-12-27T20:45'][idx3.value])
const inputValue = computed(() => ['name@example.com', 'hello@suasm.com', 'lux@suasm.com'][idx3.value])
const orbStates = ['thinking', 'searching', 'working', 'writing'] as const
const orbState = computed(() => orbStates[idx4.value])
const actionReset = computed(() => Math.floor(tick.value / 2))
const sonner = ref<{ push: () => void }>()
const actionButton = ref<HTMLElement>()

const publish = () => new Promise(resolve => window.setTimeout(resolve, 900))
</script>

<template>
  <span
    ref="stage"
    class="home-index-stage"
    :class="{ 'is-playing': playing }"
    :data-slug="slug"
    :data-cat="category"
    :data-playing="playing || undefined"
    :data-mounted="near || undefined"
    :data-tick="tick"
    aria-hidden="true"
  >
    <span v-if="near" class="home-index-real" inert>
      <!-- 操作 -->
      <GlassButton v-if="slug === 'button'" size="lg" icon-position="start" :aria-pressed="bool">
        <template #icon><component :is="bool ? Pause : Play" aria-hidden="true" /></template>
        {{ bool ? t('暂停', 'Pause') : t('播放', 'Play') }}
      </GlassButton>
      <span v-else-if="slug === 'action-button'" ref="actionButton">
        <GlassActionButton
          size="lg"
          :label="t('发布更新', 'Publish update')"
          :pending-label="t('正在发布', 'Publishing')"
          :success-label="t('已发布', 'Published')"
          :action="publish"
          :reset-after="1400"
          :reset-key="actionReset"
        />
      </span>
      <GlassTabBar
        v-else-if="slug === 'tab-bar'"
        inline
        :collapse-on-scroll="false"
        :model-value="tabValue"
        :items="tabItems"
        :label="t('主导航', 'Main navigation')"
        class="real-wide"
      >
        <template #icon="{ index }"><component :is="tabIcons[index]" aria-hidden="true" /></template>
      </GlassTabBar>
      <GlassTabs
        v-else-if="slug === 'tabs'"
        :model-value="tabsValue"
        :options="tabOptions"
        :label="t('距离统计周期', 'Distance period')"
      />
      <GlassSlideToConfirm
        v-else-if="slug === 'slide-to-confirm'"
        class="real-wide"
        :label="bool ? t('滑动解锁', 'Slide to unlock') : t('滑动确认', 'Slide to confirm')"
        :pending-label="t('正在打开', 'Opening')"
        :success-label="t('正在打开', 'Opening')"
        :fill="bool"
        :hint="false"
        :shimmer="playing"
        size="lg"
      />
      <span v-else-if="slug === 'swipe-list'" class="real-list" :class="{ shifted: bool }">
        <GlassSwipeList
          :items="swipeItems"
          :actions="swipeActions"
          :gap="10"
          :radius="20"
          :tint="0.2"
          :blur="0.45"
          :aria-label="t('通知列表', 'Notifications')"
          :open-label="t('展开操作', 'Show actions')"
          :close-label="t('收起操作', 'Hide actions')"
        />
      </span>
      <span v-else-if="slug === 'button-group'" class="real-row">
        <GlassButtonGroup :label="t('导航', 'Navigation')" material="tinted" class="bg-[#8fd0b2] text-[#0b3d2c]"
          :options="[{ value: 'back', label: t('返回', 'Back'), reveal: t('返回', 'Back') }]">
          <template #icon><ArrowLeft :stroke-width="1.5" aria-hidden="true" /></template>
        </GlassButtonGroup>
        <GlassButtonGroup :label="t('邮件操作', 'Message actions')" material="clear">
          <GlassButtonGroupItem><Archive :stroke-width="1.5" class="text-[#0a6cff]" aria-hidden="true" /> {{ t('归档', 'Archive') }}</GlassButtonGroupItem>
          <GlassButtonGroupItem><Flag :stroke-width="1.5" class="text-[#e5484d]" aria-hidden="true" /> {{ t('举报', 'Report') }}</GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup :label="t('提醒', 'Reminder')" material="clear"
          :options="[{ value: 'remind', label: t('提醒', 'Remind'), reveal: t('提醒', 'Remind') }]">
          <template #icon><Clock :stroke-width="1.5" class="text-[#d97706]" aria-hidden="true" /></template>
        </GlassButtonGroup>
      </span>
      <span v-else-if="slug === 'menu'" class="real-pop">
        <GlassMenu>
          <GlassMenuTrigger :aria-label="t('更多操作', 'More actions')" class="w-12 px-0">
            <Ellipsis aria-hidden="true" />
          </GlassMenuTrigger>
          <GlassMenuContent align="center">
            <GlassMenuItem>{{ t('保存到资料库', 'Save to library') }}</GlassMenuItem>
            <GlassMenuItem>{{ t('分享', 'Share') }}</GlassMenuItem>
          </GlassMenuContent>
        </GlassMenu>
        <GlassCard class="real-pop-panel">
          <span>{{ t('保存到资料库', 'Save to library') }}</span><span>{{ t('分享', 'Share') }}</span>
        </GlassCard>
      </span>