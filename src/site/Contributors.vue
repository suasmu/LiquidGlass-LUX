<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { t } from './locale'
import ownerAvatar from './contributors/TuDouPn.jpg'
import radioAvatar from './contributors/zhl2360074342.png'

// Keep the avatars available when visitors cannot reach GitHub.
const contributors = [
  { login: 'TuDouPn', name: 'TheGW', avatar: ownerAvatar },
  { login: 'zhl2360074342', name: '十万', avatar: radioAvatar },
]
</script>

<template>
  <section class="contributors">
    <h2>{{ t('项目贡献者', 'Contributors') }}</h2>
    <a v-for="person in contributors" :key="person.login" :href="'https://github.com/' + person.login"
      target="_blank" rel="noopener noreferrer" :title="'GitHub · @' + person.login"
      :aria-label="person.name + ' · GitHub @' + person.login">
      <img :src="person.avatar" alt="" width="40" height="40" />
      <span class="who"><strong>{{ person.name }}</strong></span>
      <ArrowUpRight :size="14" aria-hidden="true" />
    </a>
  </section>
</template>

<style scoped>
.contributors { display: grid; gap: 10px; align-content: start; color: var(--quiet); }
h2 { font-size: 15px; font-weight: 640; margin: 0 0 4px; }
a { box-sizing: border-box; max-width: 100%; display: flex; gap: 9px; align-items: center; min-height: 50px; padding: 6px 12px 6px 6px; border-radius: 999px;
  background: linear-gradient(135deg, rgba(255,255,255,.72), rgba(255,255,255,.28));
  border: 1px solid rgba(255,255,255,.75);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 10px 28px rgba(60,90,140,.12);
  backdrop-filter: blur(14px) saturate(1.4); -webkit-backdrop-filter: blur(14px) saturate(1.4);
  color: var(--ink); text-decoration: none; transition: transform .25s ease, box-shadow .25s ease; }
a:hover, a:focus-visible { transform: translateY(-2px); box-shadow: inset 0 1px 0 rgba(255,255,255,.95), 0 16px 34px rgba(60,90,140,.18); color: var(--accent); }
img { flex: none; width: 36px; height: 36px; border-radius: 50%; object-fit: cover; box-shadow: 0 0 0 2px rgba(255,255,255,.9), 0 4px 12px rgba(0,0,0,.14); }
.who { min-width: 0; display: grid; gap: 1px; line-height: 1.15; flex: 1; }
strong { font-size: 14px; font-weight: 650; }
small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; color: var(--quiet); }
svg { color: var(--quiet); flex: none; }
@media (prefers-color-scheme: dark) {
  a { background: linear-gradient(135deg, rgba(255,255,255,.16), rgba(255,255,255,.05)); border-color: rgba(255,255,255,.22); }
}
@media (max-width: 1100px) {
  .contributors { display: flex; flex-wrap: wrap; column-gap: 14px; }
  h2 { width: 100%; }
}
</style>
