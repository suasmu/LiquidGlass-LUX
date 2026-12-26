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
      <GlassTabBarV09
        v-else-if="slug === 'elastic-tab-bar'"
        inline
        surface="hybrid"
        :collapse-on-scroll="false"
        :model-value="elasticValue"
        :items="elasticItems"
        :label="t('弹性底部导航', 'Elastic tab bar')"
        class="real-wide"
      >
        <template #icon="{ index }"><component :is="elasticIcons[index]" aria-hidden="true" /></template>
      </GlassTabBarV09>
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
      <span v-else-if="slug === 'dropdown-menu'" class="real-pop">
        <GlassDropdownMenu
          :label="t('更多操作', 'More actions')"
          over="center"
          :items="[
            { value: 'rename', label: t('重命名', 'Rename') },
            { value: 'duplicate', label: t('复制副本', 'Duplicate') },
            { value: 'archive', label: t('归档', 'Archive') },
          ]"
        />
        <GlassCard class="real-pop-panel">
          <span>{{ t('重命名', 'Rename') }}</span><span>{{ t('复制副本', 'Duplicate') }}</span><span>{{ t('归档', 'Archive') }}</span>
        </GlassCard>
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
      <GlassSortableList
        v-else-if="slug === 'sortable-list'"
        :model-value="sortableItems"
        :label="t('拖拽排序', 'Drag to sort')"
        class="real-sortable"
      />

      <!-- 展示 -->
      <span v-else-if="slug === 'badge'" class="real-badge-wrap">
        <GlassCard class="relative rounded-2xl px-5 pb-4 pt-6">
          <GlassBadge :text="t('新功能', 'New')" style="width:96px" class="absolute -top-3 right-3 z-10 bg-[#1d6dcd]" />
          <strong>{{ t('十二月更新', 'December update') }}</strong>
          <p>{{ t('滑杆、开关和复选框已加入组件库。', 'Sliders, switches, and checkboxes have joined.') }}</p>
        </GlassCard>
      </span>
      <GlassCard v-else-if="slug === 'card'" class="real-card" live>
        <strong>{{ t('香港', 'Hong Kong') }}</strong>
        <span class="real-temp"><GlassCounter :value="bool ? 21 : 24" follow />°</span>
        <p>{{ bool ? t('晴间多云', 'Partly cloudy') : t('微风，适合出门', 'Breezy and bright') }}</p>
      </GlassCard>
      <span v-else-if="slug === 'carousel'" class="real-carousel">
        <GlassCarousel
          :model-value="carouselPage"
          :items="carouselSlides"
          :label="t('风景照片轮播', 'Landscape photo carousel')"
          :labels="carouselLabels"
          :interval="2400"
          :autoplay="false"
          loop
        >
          <template #default="{ item, index }">
            <figure class="real-slide" :class="{ 'is-active': index === carouselPage - 1 }">
              <img :src="item.image" alt="" width="1200" height="675" loading="lazy" decoding="async" draggable="false">
              <figcaption>{{ item.label }}</figcaption>
            </figure>
          </template>
        </GlassCarousel>
      </span>
      <GlassAccordion
        v-else-if="slug === 'accordion'"
        variant="tiles"
        :model-value="accordionOpen"
        :items="accordionItems"
        class="real-accordion"
      />
      <strong v-else-if="slug === 'counter'" class="real-number">
        <GlassCounter :value="counterValue" :format="{ minimumFractionDigits: 1, maximumFractionDigits: 1 }" follow /> km
      </strong>
      <strong v-else-if="slug === 'number-flow'" class="real-number">
        <GlassNumberFlow :value="numberValue" />
      </strong>
      <span v-else-if="slug === 'glass-surface'" class="real-material">
        <img src="/carousel/alpine-lake.webp" alt="" loading="lazy" decoding="async">
        <span class="real-material-panel" :style="materialPanel">
          <GlassTabBarV09
            inline
            mode="text"
            :collapse-on-scroll="false"
            :surface="material"
            :items="materialItems"
            :model-value="material"
            :label="t('玻璃材质', 'Glass material')"
          />
        </span>
      </span>
      <span v-else-if="slug === 'hero-scene'" class="real-scene">
        <img v-for="item in sceneItems" :key="item.value" :src="item.src" alt="" loading="lazy" decoding="async" :class="{ active: item.value === scene.value }">
        <GlassTabsV09
          surface="hybrid"
          live
          :model-value="scene.value"
          :options="sceneItems.map(({ value, label }) => ({ value, label }))"
          :label="t('旋转风景', 'Rotating landscapes')"
          size="sm"
        />
      </span>
      <span v-else-if="slug === 'data-table'" class="real-table">
        <GlassDataTable :columns="tableColumns" :rows="tableRows" :search-label="t('搜索表格', 'Search table')" />
      </span>
      <span v-else-if="slug === 'floating-ui'" class="real-pop">
        <GlassCard class="real-tip">{{ t('浮层会自动贴合触发按钮。', 'The tip stays attached to its trigger.') }}</GlassCard>
        <GlassFloatingTip
          :label="t('悬停查看提示', 'Hover for tip')"
          :text="t('浮层会自动贴合触发按钮。', 'The tip stays attached to its trigger.')"
        />
      </span>
      <span v-else-if="slug === 'popover'" class="real-pop">
        <GlassPopover
          :model-value="false"
          :label="t('设置提醒', 'Set reminder')"
          :trigger="t('提醒我', 'Remind me')"
        >
          <GlassButton size="sm">{{ t('一小时后', 'In one hour') }}</GlassButton>
        </GlassPopover>
        <GlassCard class="real-pop-panel">
          <span>{{ t('一小时后', 'In one hour') }}</span><span>{{ t('明天上午', 'Tomorrow morning') }}</span>
        </GlassCard>
      </span>

      <!-- 表单 -->
      <span v-else-if="slug === 'slider'" class="real-slider">
        <GlassSlider :model-value="sliderValue" :label="t('亮度', 'Brightness')" roll-value />
      </span>
      <GlassSwitch
        v-else-if="slug === 'switch'"
        :model-value="bool"
        :label="t('通知', 'Notifications')"
        :description="t('显示横幅并播放声音', 'Show a banner and play a sound')"
      />
      <GlassCheckbox
        v-else-if="slug === 'checkbox'"
        :model-value="bool"
        name="remember-thumb"
        :label="t('记住此设备', 'Remember this device')"
      />
      <GlassRadioGroup
        v-else-if="slug === 'radio'"
        :model-value="radioValue"
        name="quality-thumb"
        orientation="horizontal"
        class="real-radio"
        :label="t('播放音质', 'Audio quality')"
        :options="radioOptions"
      />
      <span v-else-if="slug === 'select'" class="real-field">
        <GlassSelect
          :model-value="selectValue"
          :label="t('配送方式', 'Delivery method')"
          :placeholder="t('选择配送速度', 'Choose delivery speed')"
          name="delivery-thumb"
          :options="selectOptions"
        />
      </span>
      <span v-else-if="slug === 'search'" class="real-field">
        <GlassSearch
          :label="t('搜索应用和文件', 'Search apps and files')"
          :placeholder="bool ? t('搜索日历、备忘录或会议', 'Search calendar or notes') : t('试试输入「玻璃」', 'Try “glass”')"
          :layers="searchLayers"
          :empty="t('没有找到匹配项', 'No matches found')"
        />
      </span>
      <span v-else-if="slug === 'grouped-search'" class="real-field">
        <GlassSearchV09
          surface="hybrid"
          :label="t('分组搜索', 'Grouped search')"
          :placeholder="bool ? t('试试输入「会议」', 'Try “meeting”') : t('按应用和文件分组', 'Grouped by apps and files')"
          :layers="searchLayers"
          :empty="t('没有找到匹配项', 'No matches found')"
        />
      </span>
      <span v-else-if="slug === 'input'" class="real-field">
        <GlassInput
          :clear-label="t('清空', 'Clear')"
          :model-value="inputValue"
          class="w-full"
          size="lg"
          :label="t('电子邮箱', 'Email')"
          type="email"
          placeholder="you@example.com"
        >
          <template #start><Mail aria-hidden="true" /></template>
        </GlassInput>
      </span>
      <span v-else-if="slug === 'date-reel'" class="real-date">
        <GlassDateReel
          :model-value="dateValue"
          :label="t('定时发送', 'Schedule send')"
          mode="datetime"
          :locale="t('zh-CN', 'en-US')"
          :hour-cycle="24"
          :minute-step="5"
          :intro="false"
        />
      </span>
      <GlassOtpInput
        v-else-if="slug === 'input-otp'"
        :model-value="otpValue"
        :label="t('验证码', 'Verification code')"
      />
      <span v-else-if="slug === 'day-picker'" class="real-day">
        <GlassDayPicker :model-value="dayValue" :locale="t('zh-CN', 'en-US')" />
      </span>
      <span v-else-if="slug === 'dropzone'" class="real-dropzone">
        <GlassDropzone
          :label="bool ? t('把文件拖到这里', 'Drop files here') : t('松开即可导入', 'Release to import')"
          :hint="t('或点击选择文件', 'or click to choose files')"
        />
      </span>

      <!-- 反馈 -->
      <GlassThinkingOrbs
        v-else-if="slug === 'thinking-orbs'"
        :state="orbState"
        :paused="!playing"
        :size="54"
        :label="t('正在思考…', 'Thinking…')"
      />
      <span v-else-if="slug === 'sheet'" class="real-sheet">
        <GlassButton size="lg">{{ t('打开抽屉', 'Open sheet') }}</GlassButton>
        <GlassCard class="real-sheet-panel" :class="{ raised: bool }">
          <i aria-hidden="true"></i>
          <strong>{{ t('正在播放', 'Now playing') }}</strong>
          <p>Blue Hour · {{ bool ? '0:42' : '1:18' }}</p>
        </GlassCard>
      </span>
      <span v-else-if="slug === 'dialog'" class="real-dialog">
        <GlassDialog
          :model-value="bool"
          inline
          :modal="false"
          :title="t('春季发布', 'Spring release')"
          :description="t('新版本预览即将开始。', 'The preview starts soon.')"
          :confirm-label="t('知道了', 'Got it')"
        />
      </span>
      <span v-else-if="slug === 'toast'" class="real-toast">
        <GlassCard class="real-toast-card" :class="{ shown: bool }">
          <i aria-hidden="true"></i>
          <span><strong>{{ t('已归档', 'Archived') }}</strong><small>{{ t('消息已移到归档。', 'Moved to archive.') }}</small></span>
        </GlassCard>
        <GlassButton size="lg">{{ t('显示通知', 'Show notification') }}</GlassButton>
      </span>
      <span v-else-if="slug === 'sonner'" class="real-sonner">
        <GlassSonner
          ref="sonner"
          :label="t('显示消息', 'Show message')"
          :messages="[t('已保存', 'Saved'), t('已同步', 'Synced'), t('已归档', 'Archived')]"
        />
        <GlassCard class="real-sonner-card">
          <i aria-hidden="true"></i>
          <span><strong>{{ t('已保存', 'Saved') }}</strong><small>{{ t('更改已同步到所有设备。', 'Synced across your devices.') }}</small></span>
        </GlassCard>
      </span>
      <span v-else-if="slug === 'sweep'" class="real-sweep" :class="{ alt: bool }">
        <GlassButton size="lg" material="tinted" class="bg-blue-700 text-white">
          <Sparkles aria-hidden="true" />{{ bool ? t('场景一 · 夜色', 'Scene 1 · Night') : t('场景二 · 晨光', 'Scene 2 · Dawn') }}
        </GlassButton>
        <i aria-hidden="true"></i>
      </span>
      <span v-else class="real-row">
        <Archive aria-hidden="true" />
        <GlassButton size="lg">{{ t('查看组件', 'View component') }}</GlassButton>
        <Search aria-hidden="true" />
      </span>
    </span>
  </span>
</template>

<style scoped>
/* 真实组件按 360×140 画布排版，再整体缩放进 336×148 舞台；
   卡片外框与 Bend 参数不变。不可见时冻结 CSS 动画，状态循环也已暂停。 */
.home-index-real {
  position: relative;
  flex: none;
  width: 340px;
  height: 148px;
  display: grid;
  place-items: center;
  transform: scale(.92);
  pointer-events: none;
  color: var(--ink);
}
.home-index-stage:not(.is-playing) .home-index-real :deep(*) {
  animation-play-state: paused !important;
}
/* 预览里关掉毛玻璃模糊：舞台渐变就是背景，模糊只烧 GPU 还让跑马灯掉帧。 */
.home-index-real :deep(*) {
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
.real-wide { width: 330px; }
.real-row { display: flex; align-items: center; gap: 12px; }
.real-field { width: 320px; }
.real-radio { transform: scale(1.02); }
.real-slider { width: 300px; }
.real-list { width: 310px; transition: transform .7s cubic-bezier(.22,.85,.29,1); }
.real-list.shifted { transform: translateX(-5px); }
.real-accordion { width: 312px; transform: scale(.95); }
.real-sortable { width: 330px; transform: translateY(-4px) scale(.86); }
.real-sortable :deep(li) { padding: 9px 14px; }
.real-number { font-size: 44px; line-height: 1; letter-spacing: -.02em; }
.real-badge-wrap { width: 280px; transform: translateY(4px); }
.real-badge-wrap :deep(.absolute) { justify-content: center; white-space: nowrap; }
.real-badge-wrap p { margin-top: 6px; font-size: 13px; color: var(--quiet); }
.real-card { width: 320px; margin-inline: auto; padding: 18px 22px; border-radius: 24px; display: grid; gap: 2px; }
.real-card .real-temp { font-size: 38px; font-weight: 650; line-height: 1.1; }
.real-card p { color: var(--quiet); font-size: 13px; }
.real-carousel { width: 330px; transform: translateY(-4px) scale(.9); }
.real-slide { position: relative; height: 122px; margin: 0; overflow: hidden; color: #fff; background: #dfe7ec; }
.real-slide img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transform: scale(1.07); transition: transform 900ms cubic-bezier(.22,.85,.29,1); }
.real-slide.is-active img { transform: scale(1.02); }
.real-slide figcaption {
  position: absolute; left: 14px; bottom: 10px; z-index: 1;
  font-size: 17px; font-weight: 650; text-shadow: 0 2px 12px rgb(0 0 0 / 45%);
}
.real-material, .real-scene { position: relative; width: 340px; height: 128px; border-radius: 20px; overflow: hidden; display: grid; place-items: center; }
.real-material > img, .real-scene > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.real-scene > img { opacity: 0; transition: opacity .9s ease; }
.real-scene > img.active { opacity: 1; }
.real-scene { place-items: end center; padding-bottom: 12px; }
.real-material-panel { position: relative; width: 280px; padding: 12px; border-radius: 20px; border: 1px solid rgb(255 255 255 / .6); transition: background .5s ease; }
.real-material-panel :deep(nav) { width: 100%; }
.real-table { width: 340px; transform: translateY(-16px) scale(.8); }
.real-table :deep(.search) { height: 34px; font-size: 13px; }
.real-table :deep(th), .real-table :deep(td) { padding: 6px 10px; font-size: 12px; }
.real-date { transform: translateY(-34px) scale(.66); padding: 10px 18px; border-radius: 20px; background: rgb(255 255 255 / .72); box-shadow: 0 10px 30px rgb(30 50 90 / .12); }
.dark .real-date { background: rgb(20 26 38 / .8); }
.real-day { transform: translateY(-54px) scale(.64); }
.real-dropzone { width: 320px; }
.real-sheet, .real-dialog, .real-toast, .real-sweep { position: relative; width: 340px; height: 132px; display: grid; place-items: center; }
.real-sheet { transform: none; }
.real-dialog { transform: scale(.78); }
.real-sheet-panel {
  position: absolute; left: 30px; right: 30px; bottom: 2px;
  padding: 10px 18px 14px; border-radius: 22px; display: grid; justify-items: center; gap: 2px;
  transition: transform .7s cubic-bezier(.22,.85,.29,1);
}
.real-sheet-panel.raised { transform: none; }
.real-sheet > :deep(button) { margin-bottom: 92px; }
.real-sonner { position: relative; width: 340px; height: 132px; display: grid; justify-items: center; align-content: center; gap: 14px; }
/* 组件自带消息堆叠与静态卡重复且溢出舞台，只留按钮 + 静态完整卡。 */
.real-sonner :deep(.stack) { display: none; }
.real-sonner-card { width: 260px; padding: 12px 16px; border-radius: 18px; display: flex; align-items: center; gap: 10px; }
.real-sonner-card i { flex: none; width: 10px; height: 10px; border-radius: 50%; background: #30d158; }
.real-sonner-card span { display: grid; text-align: left; }
.real-sonner-card small { color: var(--quiet); }
.real-sheet-panel i { width: 36px; height: 5px; border-radius: 99px; background: #c3ccd9; margin-bottom: 6px; }
.real-sheet-panel p { color: var(--quiet); font-size: 12px; }
.real-toast-card {
  position: absolute; top: 2px; left: 40px; right: 40px;
  padding: 12px 16px; border-radius: 18px; display: flex; align-items: center; gap: 10px;
  opacity: 0; transform: translateY(-14px) scale(.96);
  transition: opacity .5s ease, transform .5s cubic-bezier(.22,.85,.29,1);
}
.real-toast-card.shown { opacity: 1; transform: none; }
.real-toast-card i { flex: none; width: 10px; height: 10px; border-radius: 50%; background: #30d158; }
.real-toast-card span { display: grid; text-align: left; }
.real-toast-card small { color: var(--quiet); }
.real-toast > :deep(button) { margin-top: 56px; }
.real-sweep i {
  position: absolute; inset: 18px -10px;
  background: linear-gradient(100deg, transparent, rgb(10 132 255 / .4) 38%, rgb(191 90 242 / .4) 62%, transparent);
  transform: skewX(-14deg) translateX(-130%);
  transition: transform 1.1s cubic-bezier(.22,.85,.29,1);
  pointer-events: none;
}
.real-sweep.alt i { transform: skewX(-14deg) translateX(130%); }
/* 按钮组两侧图标组在预览里塌成小点，撑回圆钮尺寸。 */
.home-index-stage[data-slug="button-group"] .real-row > :first-child,
.home-index-stage[data-slug="button-group"] .real-row > :last-child {
  width: 42px; height: 42px; justify-content: center;
}
.home-index-stage[data-slug="button-group"] :deep(svg) { width: 20px; height: 20px; }
/* 动作按钮给足宽度，标签与箭头连成一颗胶囊。 */
.home-index-stage[data-slug="action-button"] .home-index-real > span { width: 230px; }
.home-index-stage[data-slug="action-button"] :deep(button) { width: 100%; justify-content: center; }
.home-index-stage[data-slug="checkbox"] .home-index-real > * { transform: translateX(34px); }
.home-index-stage[data-slug="switch"] .home-index-real > * { transform: translateX(12px); }
.home-index-stage[data-slug="tabs"] .home-index-real > * { transform: scale(1.18); }
.real-pop { position: relative; width: 340px; height: 140px; display: grid; justify-items: center; align-content: start; padding-top: 6px; }
.real-pop-panel { margin-top: 8px; width: 190px; padding: 6px; border-radius: 16px; display: grid; gap: 1px; text-align: left; font-size: 13.5px; }
.real-pop-panel span { padding: 5px 10px; border-radius: 10px; }
.real-pop-panel span:first-child { background: rgb(10 132 255 / .12); }
.real-tip { margin-bottom: 12px; padding: 9px 14px; border-radius: 12px; font-size: 13px; }
@media (max-width: 700px) {
  .home-index-real { transform: scale(.8); }
}
@media (max-width: 480px) {
  .home-index-real { transform: scale(.71); }
}
</style>
