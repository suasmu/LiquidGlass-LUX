<script setup lang="ts">
import { useId } from 'vue'
const id = useId()
</script>

<template>
  <!-- LUX 棱镜：独立品牌标志。玻璃三角棱镜，白光入射、彩光折射而出，与水滴形变标志完全不同。 -->
  <svg aria-hidden="true" viewBox="0 0 260 220">
    <defs>
      <linearGradient :id="`${id}-left`" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#7ee7ff"/><stop offset=".55" stop-color="#3d9bff"/><stop offset="1" stop-color="#2b5cff"/>
      </linearGradient>
      <linearGradient :id="`${id}-right`" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#b18cff"/><stop offset=".55" stop-color="#7a4dff"/><stop offset="1" stop-color="#4a2bd6"/>
      </linearGradient>
      <linearGradient :id="`${id}-base`" x1="0" x2="1">
        <stop stop-color="#35d6ff"/><stop offset=".5" stop-color="#6a7cff"/><stop offset="1" stop-color="#a55cff"/>
      </linearGradient>
    </defs>
    <!-- 入射白光 -->
    <path d="M6 122 L88 132" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity=".95"/>
    <path d="M6 122 L88 132" stroke="#ffe9a8" stroke-width="2.5" stroke-linecap="round"/>
    <!-- 折射彩光 -->
    <path d="M158 126 L252 88" stroke="#ff5f6d" stroke-width="10" stroke-linecap="round"/>
    <path d="M160 134 L254 122" stroke="#ffb84d" stroke-width="10" stroke-linecap="round"/>
    <path d="M158 142 L250 158" stroke="#3ddc84" stroke-width="10" stroke-linecap="round"/>
    <path d="M152 150 L238 190" stroke="#4da3ff" stroke-width="10" stroke-linecap="round"/>
    <!-- 棱镜本体 -->
    <path d="M130 14 L218 192 L130 192 Z"  :fill="`url(#${id}-right)`" stroke="rgba(255,255,255,.85)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M130 14 L42 192 L130 192 Z"  :fill="`url(#${id}-left)`" stroke="rgba(255,255,255,.85)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M42 192 L218 192 L206 210 L54 210 Z"  :fill="`url(#${id}-base)`" opacity=".9"/>
    <!-- 玻璃高光 -->
    <path d="M130 40 L86 168" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/>
    <path d="M130 40 L168 150" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/>
    <circle cx="130" cy="14" r="5" fill="#fff"/>
  </svg>
</template>
