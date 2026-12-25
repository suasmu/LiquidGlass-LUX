<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { t } from './locale'
import ownerAvatar from './contributors/TuDouPn.jpg'
import radioAvatar from './contributors/zhl2360074342.png'

// Keep the avatars available when visitors cannot reach GitHub.
const contributors = [
  { login: 'TuDouPn', name: 'TheGW', avatar: ownerAvatar, title: () => t('项目贡献者', 'Contributors') },
  { login: 'zhl2360074342', name: '十万', avatar: radioAvatar, title: () => t('个人贡献者', 'Individual contributors') },
]
</script>

<template>
  <section class="contributors">
    <a v-for="person in contributors" :key="person.login" class="card" :href="'https://github.com/' + person.login"
      target="_blank" rel="noopener noreferrer" :title="'GitHub · @' + person.login"
      :aria-label="person.name + ' · GitHub @' + person.login">
      <span class="head"><span>{{ person.title() }}</span><ArrowRight :size="16" aria-hidden="true" /></span>
      <span class="body">
        <img :src="person.avatar" alt="" width="44" height="44" />
        <strong>{{ person.name }}</strong>
      </span>
    </a>
  </section>
</template>

<style scoped>
.contributors { display: grid; gap: 14px; align-content: start; }
.card { display: block; overflow: hidden; border-radius: 18px; color: var(--ink); text-decoration: none;
  background: linear-gradient(135deg, rgba(255,255,255,.55), rgba(255,255,255,.22));
  border: 1px solid rgba(255,255,255,.8);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.95), 0 12px 32px rgba(60,90,140,.12);
  backdrop-filter: blur(18px) saturate(1.7); -webkit-backdrop-filter: blur(18px) saturate(1.7);
  transition: transform .25s ease, box-shadow .25s ease; }
.card:hover, .card:focus-visible { transform: translateY(-2px);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.95), 0 18px 38px rgba(60,90,140,.18); }
.head { display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 13px 18px; font-size: 14px; color: var(--quiet);
  border-bottom: 1px solid rgba(255,255,255,.55); }
.body { display: flex; align-items: center; justify-content: center; gap: 12px; padding: 22px 18px; }
img { flex: none; width: 44px; height: 44px; border-radius: 50%; object-fit: cover;
  box-shadow: 0 0 0 2px rgba(255,255,255,.9), 0 4px 12px rgba(0,0,0,.14); }
strong { font-size: 20px; font-weight: 750; letter-spacing: -.01em; }
@media (prefers-color-scheme: dark) {
  .card { background: linear-gradient(135deg, rgba(255,255,255,.16), rgba(255,255,255,.05)); border-color: rgba(255,255,255,.22); }
  .head { border-bottom-color: rgba(255,255,255,.14); }
}
@media (max-width: 1100px) {
  .contributors { grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
}
</style>
