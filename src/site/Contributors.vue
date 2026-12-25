<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { t } from './locale'
import ownerAvatar from './contributors/TuDouPn.jpg'
import moseAvatar from './contributors/hemoouren.jpg'
import radioAvatar from './contributors/zhl2360074342.png'

// Keep the avatars available when visitors cannot reach GitHub.
const contributors = [
  { login: 'TuDouPn', name: 'TheGW', avatar: ownerAvatar, individual: false, title: () => t('项目贡献者', 'Contributors') },
  { login: 'hemoouren', name: 'hemoouren', avatar: moseAvatar, individual: false, title: () => t('Mose 作者', 'Mose author') },
  { login: 'zhl2360074342', name: '十万', avatar: radioAvatar, individual: true, title: () => t('个人贡献者', 'Individual contributors') },
]
</script>

<template>
  <section class="contributors">
    <a v-for="person in contributors" :key="person.login" class="card" :class="{ individual: person.individual }"
      :href="'https://github.com/' + person.login" target="_blank" rel="noopener noreferrer"
      :title="'GitHub · @' + person.login" :aria-label="person.name + ' · GitHub @' + person.login">
      <span class="head"><span>{{ person.title() }}</span><ArrowRight :size="14" aria-hidden="true" /></span>
      <span class="body">
        <span class="person">
          <img :src="person.avatar" alt="" width="28" height="28" />
          <strong :class="{ long: person.name.length > 6 }">{{ person.name }}</strong>
        </span>
      </span>
    </a>
  </section>
</template>

<style scoped>
/* Bilal sponsor-rail layout (h-8 head, h-14 logo row, h-9 backer row, rounded-xl, mt-3 gap);
   only the material is liquid glass. */
.contributors { display: grid; gap: 12px; align-content: start; }
.card { display: block; overflow: hidden; border-radius: 12px; color: var(--ink); text-decoration: none;
  background: linear-gradient(135deg, rgba(255,255,255,.38), rgba(255,255,255,.14));
  border: 1px solid rgba(0,0,0,.08);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.8);
  backdrop-filter: blur(18px) saturate(1.7); -webkit-backdrop-filter: blur(18px) saturate(1.7);
  transition: background-color .15s ease, color .15s ease; }
.card:hover, .card:focus-visible { background-color: rgba(255,255,255,.22); }
.head { display: flex; height: 32px; align-items: center; justify-content: space-between;
  padding: 0 10px 0 12px; font-size: 12px; line-height: 1.5; font-weight: 500; color: var(--quiet);
  border-bottom: 1px solid rgba(0,0,0,.08); }
.head svg { flex: none; opacity: .55; transition: transform .15s ease, opacity .15s ease; }
.card:hover .head svg { opacity: 1; transform: translateX(2px); }
.body { display: flex; height: 56px; align-items: center; justify-content: center; padding: 0 12px; }
.person { display: flex; align-items: center; justify-content: center; gap: 10px; }
img { flex: none; width: 28px; height: 28px; border-radius: 50%; object-fit: cover; }
strong { font-size: 17px; font-weight: 700; letter-spacing: -.01em; white-space: nowrap; }
strong.long { font-size: 14px; }
.individual .body { height: 56px; padding: 10px 8px; }
.individual .person { height: 36px; gap: 8px; padding: 0 8px; border-radius: 6px; color: var(--quiet); }
.individual img { width: 24px; height: 24px; }
.individual strong { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; font-weight: 400; }
@media (prefers-color-scheme: dark) {
  .card { background: linear-gradient(135deg, rgba(255,255,255,.16), rgba(255,255,255,.05)); border-color: rgba(255,255,255,.075); }
  .head { border-bottom-color: rgba(255,255,255,.075); }
}
@media (max-width: 1100px) {
  .contributors { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (max-width: 820px) {
  .contributors { grid-template-columns: minmax(0, 1fr); }
}
</style>
