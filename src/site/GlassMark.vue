<script setup lang="ts">
import { useId } from 'vue'
const id = useId()
</script>

<template>
  <!-- SUASM 双生融合滴：两颗液态玻璃滴融合，暖橙小滴呼应，独立品牌标志。 -->
  <svg aria-hidden="true" viewBox="42 22 270 210">
    <defs>
      <linearGradient :id="`${id}-body`" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#5eead4"/><stop offset=".42" stop-color="#38bdf8"/>
        <stop offset=".78" stop-color="#818cf8"/><stop offset="1" stop-color="#c084fc"/>
      </linearGradient>
      <linearGradient :id="`${id}-warm`" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#fde68a"/><stop offset="1" stop-color="#fb7185"/>
      </linearGradient>
      <radialGradient :id="`${id}-highlight`" cx=".32" cy=".24" r=".85">
        <stop stop-color="#fff" stop-opacity=".95"/>
        <stop offset=".45" stop-color="#fff" stop-opacity=".28"/>
        <stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </radialGradient>
      <path :id="`${id}-shape`" d="M88 62 C108 44 138 52 152 74 C186 54 238 72 250 116 C262 160 232 202 186 206 C146 222 98 204 86 164 C58 146 52 104 70 82 C74 74 80 66 88 62 Z"/>
    </defs>
    <use :href="`#${id}-shape`" :fill="`url(#${id}-body)`"/>
    <use :href="`#${id}-shape`" :fill="`url(#${id}-highlight)`"/>
    <use :href="`#${id}-shape`" fill="none" stroke="#fff" stroke-width="2.6" stroke-opacity=".85"/>
    <circle cx="272" cy="66" r="19" :fill="`url(#${id}-warm)`"/>
    <circle cx="272" cy="66" r="19" :fill="`url(#${id}-highlight)`"/>
    <circle cx="296" cy="38" r="8" :fill="`url(#${id}-warm)`" opacity=".9"/>
    <path d="M96 92 C112 70 142 62 168 70" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".9"/>
    <path d="M104 188 C138 204 186 202 216 180" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round" opacity=".75"/>
    <ellipse cx="126" cy="112" rx="34" ry="17" fill="#fff" opacity=".5" transform="rotate(-24 126 112)"/>
  </svg>
</template>
