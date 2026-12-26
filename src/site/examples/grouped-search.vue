<script setup lang="ts">
import { ref } from 'vue'
import { Folder, LayoutGrid } from 'lucide-vue-next'
import { GlassSearch } from '../../components-v09'
import { t } from '../locale'
const selection = ref('')
const layers = [
  { value: 'apps', label: t('应用', 'Apps'), icon: LayoutGrid, items: [
    { value: 'calendar', label: t('日历', 'Calendar') },
    { value: 'notes', label: t('备忘录', 'Notes') },
  ] },
  { value: 'files', label: t('文件', 'Files'), icon: Folder, items: [
    { value: 'brief', label: t('设计方案', 'Design proposal') },
    { value: 'memo', label: t('会议备忘', 'Meeting memo') },
  ] },
]
</script>
<template>
  <div class="grid w-full max-w-sm gap-3 mx-auto justify-items-center">
    <GlassSearch surface="hybrid" :label="t('分组搜索', 'Grouped search')" :placeholder="t('试试输入「会议」', 'Try “meeting”')" :layers="layers" :empty="t('没有找到匹配项', 'No matches found')" :on-action="item => selection = item.label" />
    <p v-if="selection" role="status">{{ t('已选择', 'Selected') }} {{ selection }}</p>
  </div>
</template>
