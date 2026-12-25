<script setup lang="ts">
import { ref } from 'vue'
import { Clock3, Heart, Library } from 'lucide-vue-next'
import { GlassTabBar } from '../../components-v09'
import { t } from '../locale'
const selected = ref('library')
const items = [
  { value: 'library', label: t('资料库', 'Library'), icon: Library },
  { value: 'recent', label: t('最近', 'Recent'), icon: Clock3 },
  { value: 'saved', label: t('喜欢', 'Liked'), icon: Heart },
]
</script>
<template>
  <GlassTabBar inline surface="hybrid" v-model="selected" :items="items" :label="t('弹性底部导航', 'Elastic tab bar')" />
</template>
