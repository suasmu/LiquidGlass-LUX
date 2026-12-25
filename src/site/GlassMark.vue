<script setup lang="ts">
import { onMounted, ref, useId } from 'vue'

const id = useId()
const root = ref<SVGSVGElement | null>(null)

// 尊重减动效偏好：停掉 SMIL 形变，CSS 动画由媒体查询关闭。
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) root.value?.pauseAnimations()
})
</script>

<template>
  <!-- SUASM 双生融合滴：两颗液态玻璃滴持续形变融合，色散折射边 + 流动焦散 + 游走高光，独立品牌标志。 -->
  <svg ref="root" class="glass-mark" aria-hidden="true" viewBox="34 14 282 222">
    <defs>
      <linearGradient :id="`${id}-body`" x1="0" y1="0" x2="1" y2="1">
        <animate attributeName="x1" values="0;.28;0" dur="9s" repeatCount="indefinite" />
        <animate attributeName="y2" values="1;.72;1" dur="9s" repeatCount="indefinite" />
        <stop stop-color="#6ff2dd" />
        <stop offset=".38" stop-color="#2fb9f5" />
        <stop offset=".74" stop-color="#6d7cf7" />
        <stop offset="1" stop-color="#b06ee8" />
      </linearGradient>
      <linearGradient :id="`${id}-warm`" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#ffe9a8" />
        <stop offset=".55" stop-color="#ffb37a" />
        <stop offset="1" stop-color="#fb7185" />
      </linearGradient>
      <!-- 边缘色散：青 → 白 → 紫 → 暖金，模拟玻璃折射分光 -->
      <linearGradient :id="`${id}-edge`" x1="0" y1="0" x2="1" y2="1">
        <animate attributeName="x2" values="1;.55;1" dur="7s" repeatCount="indefinite" />
        <stop stop-color="#a5f3fc" />
        <stop offset=".34" stop-color="#ffffff" />
        <stop offset=".68" stop-color="#c4b5fd" />
        <stop offset="1" stop-color="#fcd34d" />
      </linearGradient>
      <radialGradient :id="`${id}-highlight`" cx=".3" cy=".22" r=".9">
        <animate attributeName="cx" values=".3;.42;.3" dur="8s" repeatCount="indefinite" />
        <animate attributeName="cy" values=".22;.3;.22" dur="8s" repeatCount="indefinite" />
        <stop stop-color="#fff" stop-opacity=".95" />
        <stop offset=".42" stop-color="#fff" stop-opacity=".3" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${id}-depth`" cx=".72" cy=".86" r=".85">
        <stop stop-color="#4338ca" stop-opacity="0" />
        <stop offset=".72" stop-color="#4338ca" stop-opacity=".12" />
        <stop offset="1" stop-color="#312e81" stop-opacity=".34" />
      </radialGradient>
      <filter :id="`${id}-soft`" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="9" />
      </filter>
      <!-- 双生融合轮廓：三帧同构路径持续形变，左上小滴与右下大滴此消彼长 -->
      <path :id="`${id}-shape`"
        d="M88 62 C108 44 138 52 152 74 C186 54 238 72 250 116 C262 160 232 202 186 206 C146 222 98 204 86 164 C58 146 52 104 70 82 C74 74 80 66 88 62 Z">
        <animate attributeName="d" dur="7s" repeatCount="indefinite"
          calcMode="spline" keyTimes="0;.33;.66;1"
          keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1"
          values="M88 62 C108 44 138 52 152 74 C186 54 238 72 250 116 C262 160 232 202 186 206 C146 222 98 204 86 164 C58 146 52 104 70 82 C74 74 80 66 88 62 Z;
                  M84 57 C107 37 141 47 157 72 C193 47 245 67 255 114 C265 163 228 209 182 211 C139 229 93 207 81 166 C51 146 49 99 67 79 C71 69 76 61 84 57 Z;
                  M93 67 C113 51 137 57 150 79 C181 61 231 77 245 119 C255 159 229 198 188 201 C151 215 103 199 91 161 C63 143 57 105 73 84 C79 76 85 71 93 67 Z;
                  M88 62 C108 44 138 52 152 74 C186 54 238 72 250 116 C262 160 232 202 186 206 C146 222 98 204 86 164 C58 146 52 104 70 82 C74 74 80 66 88 62 Z" />
      </path>
      <clipPath :id="`${id}-clip`"><use :href="`#${id}-shape`" /></clipPath>
    </defs>

    <!-- 色散错位描边：青 / 品红微偏移，折射感 -->
    <use :href="`#${id}-shape`" fill="none" stroke="#22d3ee" stroke-width="3" stroke-opacity=".45" transform="translate(-2 1.6)" />
    <use :href="`#${id}-shape`" fill="none" stroke="#e879f9" stroke-width="3" stroke-opacity=".38" transform="translate(2 -1.6)" />
    <!-- 主体 -->
    <use :href="`#${id}-shape`" :fill="`url(#${id}-body)`" />
    <g :clip-path="`url(#${id}-clip)`">
      <!-- 流动焦散：模糊光斑在滴内缓慢游走 -->
      <ellipse class="caustic caustic-a" cx="118" cy="96" rx="58" ry="34" fill="#a5f3fc" opacity=".55" :filter="`url(#${id}-soft)`" />
      <ellipse class="caustic caustic-b" cx="206" cy="168" rx="64" ry="38" fill="#c4b5fd" opacity=".5" :filter="`url(#${id}-soft)`" />
      <ellipse class="caustic caustic-c" cx="196" cy="84" rx="40" ry="24" fill="#fde68a" opacity=".38" :filter="`url(#${id}-soft)`" />
      <use :href="`#${id}-shape`" :fill="`url(#${id}-depth)`" />
      <use :href="`#${id}-shape`" :fill="`url(#${id}-highlight)`" />
      <!-- 融合颈部内阴影，强调两滴相连 -->
      <path d="M146 66 C158 84 158 102 146 120" fill="none" stroke="#1e3a8a" stroke-width="10" stroke-linecap="round" opacity=".14" :filter="`url(#${id}-soft)`" />
    </g>
    <!-- 折射亮边 -->
    <use :href="`#${id}-shape`" fill="none" :stroke="`url(#${id}-edge)`" stroke-width="2.8" stroke-opacity=".95" />
    <!-- 游走高光弧：沿上缘流动 -->
    <path class="spec spec-top" d="M84 96 C96 66 130 54 164 62 C196 54 228 72 240 100"
      fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round" opacity=".92" />
    <path class="spec spec-bottom" d="M96 182 C128 206 184 208 220 178"
      fill="none" stroke="#fcd34d" stroke-width="4.5" stroke-linecap="round" opacity=".8" />
    <ellipse class="glint" cx="122" cy="104" rx="32" ry="15" fill="#fff" opacity=".55" transform="rotate(-24 122 104)" />

    <!-- 暖橙小滴：漂浮呼吸，与主滴呼应 -->
    <g class="drop drop-a">
      <circle cx="274" cy="70" r="18" :fill="`url(#${id}-warm)`" />
      <circle cx="274" cy="70" r="18" :fill="`url(#${id}-highlight)`" />
      <circle cx="274" cy="70" r="18" fill="none" stroke="#fff" stroke-width="1.8" stroke-opacity=".8" />
      <ellipse cx="267" cy="62" rx="6" ry="3.6" fill="#fff" opacity=".85" transform="rotate(-28 267 62)" />
    </g>
    <g class="drop drop-b">
      <circle cx="299" cy="40" r="7.5" :fill="`url(#${id}-warm)`" opacity=".92" />
      <circle cx="296.5" cy="37.5" r="2.4" fill="#fff" opacity=".9" />
    </g>
  </svg>
</template>

<style scoped>
.glass-mark {
  overflow: visible;
  filter: drop-shadow(0 10px 22px rgb(56 130 246 / .28));
}
.caustic { transform-box: fill-box; transform-origin: center; }
.caustic-a { animation: caustic-a 8s ease-in-out infinite alternate; }
.caustic-b { animation: caustic-b 10s ease-in-out infinite alternate; }
.caustic-c { animation: caustic-c 7s ease-in-out infinite alternate; }
@keyframes caustic-a { from { transform: translate(-8px, -4px) scale(1); } to { transform: translate(16px, 12px) scale(1.18); } }
@keyframes caustic-b { from { transform: translate(10px, 6px) scale(1.12); } to { transform: translate(-16px, -10px) scale(.94); } }
@keyframes caustic-c { from { transform: translate(6px, -6px); opacity: .3; } to { transform: translate(-12px, 8px); opacity: .5; } }

.spec { stroke-dasharray: 120 340; }
.spec-top { animation: spec-flow 6s ease-in-out infinite alternate; }
.spec-bottom { stroke-dasharray: 84 300; animation: spec-flow 7.5s ease-in-out infinite alternate-reverse; }
@keyframes spec-flow { from { stroke-dashoffset: 60; } to { stroke-dashoffset: -190; } }

.glint { transform-box: fill-box; transform-origin: center; animation: glint 8s ease-in-out infinite alternate; }
@keyframes glint { from { transform: rotate(-24deg) translate(-4px, -3px); opacity: .42; } to { transform: rotate(-18deg) translate(10px, 6px); opacity: .62; } }

.drop { transform-box: fill-box; transform-origin: center; }
.drop-a { animation: drop-float 5.5s ease-in-out infinite alternate; }
.drop-b { animation: drop-float 4.2s ease-in-out infinite alternate-reverse; }
@keyframes drop-float { from { transform: translateY(2px) scale(.97); } to { transform: translateY(-5px) scale(1.05); } }

@media (prefers-reduced-motion: reduce) {
  .caustic, .spec, .glint, .drop { animation: none; }
}
</style>
