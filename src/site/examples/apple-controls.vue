<script setup lang="ts">
import { ref } from 'vue'
import { GlassAppleControls } from '../../components'
const last = ref('')
</script>

<template>
  <div class="apple-demo">
    <GlassAppleControls @change="(name, value) => last = name + ': ' + value" />
    <span v-if="last" aria-live="polite">{{ last }}</span>
  </div>
</template>

<style scoped>
.apple-demo { display: grid; justify-items: center; gap: 16px; width: 100%; font-size: 13px; color: var(--quiet); }
</style>
