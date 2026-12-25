<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

// 自研 Bend（参照 CanvasUI Bend 参数 zone/angle/perspective 的思路）：
// 支持 HTML-in-Canvas 的 Chrome 把真实 DOM 画进 canvas，WebGL 在左右
// 128px 折叠区做圆弧折叠卷曲——上下边外扩、渐进柔焦
// 淡出并带偏移双像，中间保持平整；不支持时逐卡 3D 变换做同样的卷曲。
const root = ref<HTMLElement>()
const source = ref<HTMLCanvasElement>()
const content = ref<HTMLElement>()
const output = ref<HTMLCanvasElement>()
const native = ref(false)
const height = ref<number>()

let raf = 0
let last = 0
let visible = true
let observer: IntersectionObserver | undefined
let resize: ResizeObserver | undefined
let gl: WebGLRenderingContext | null = null
let program: WebGLProgram | null = null
let texture: WebGLTexture | null = null

function supportsHtmlInCanvas() {
  try {
    const probe = document.createElement('canvas') as HTMLCanvasElement & { requestPaint?: () => void }
    const ctx = probe.getContext('2d') as (CanvasRenderingContext2D & { drawElementImage?: unknown }) | null
    return !!ctx && typeof ctx.drawElementImage === 'function' && typeof probe.requestPaint === 'function'
  } catch { return false }
}

const VERT = `attribute vec2 p; varying vec2 v; void main(){ v=p*0.5+0.5; gl_Position=vec4(p,0.,1.); }`
const FRAG = `
precision highp float; varying vec2 v; uniform sampler2D tex; uniform vec2 res; uniform float dpr;
// CanvasUI community 参数：zone 128 / angle 76 / rounding 108 / perspective 760 / direction in
// 自研折叠几何：折痕内侧平整，折叠区先沿圆弧（弧长 rounding、半径 rounding/angle）
// 圆滑转弯，再以最大折角直行；每点带深度 Z，透视投影到屏幕，横向压缩、纵向外扩。
vec4 tap(vec2 px){ return texture2D(tex, clamp(px / res, vec2(0.001), vec2(0.999))); }
void main(){
  vec2 px = v * res;
  float zone = 128.0 * dpr;
  float rounding = 108.0 * dpr;
  float theta = radians(76.0);
  float persp = 760.0 * dpr;
  float cx = res.x * 0.5;
  float cy = res.y * 0.5;
  float side = px.x < cx ? -1.0 : 1.0;
  float crease = side < 0.0 ? zone : res.x - zone;
  vec2 src = px;
  float depth = 0.0;   // 0 平整 -> 1 折到最大角
  float alpha = 1.0;
  if ((side < 0.0 && px.x < crease) || (side > 0.0 && px.x > crease)) {
    float r = rounding / theta;
    float yA = r * sin(theta);
    float zA = r * (1.0 - cos(theta));
    float prevScr = crease;
    float prevU = 0.0;
    float prevZ = 0.0;
    float foundU = -1.0;
    float foundZ = 0.0;
    float maxScr = crease;
    // 数值反解：沿弧长步进投影，找屏幕 x 落在哪一段
    for (int i = 1; i <= 48; i++) {
      float u = zone * float(i) / 48.0;
      float Y; float Zm;
      if (u <= rounding) {
        float a = u / r;
        Y = r * sin(a);
        Zm = r * (1.0 - cos(a));
      } else {
        Y = yA + (u - rounding) * cos(theta);
        Zm = zA + (u - rounding) * sin(theta);
      }
      float X = crease + side * Y;
      float Z = -Zm; // direction in：向观察者折，透视放大纵向
      float scr = cx + (X - cx) * persp / (persp + Z);
      if ((prevScr - px.x) * (scr - px.x) <= 0.0 && abs(scr - prevScr) > 1e-4) {
        float f = clamp((px.x - prevScr) / (scr - prevScr), 0.0, 1.0);
        foundU = mix(prevU, u, f);
        foundZ = mix(prevZ, Z, f);
        break;
      }
      maxScr = side < 0.0 ? min(maxScr, scr) : max(maxScr, scr);
      prevScr = scr; prevU = u; prevZ = Z;
    }
    if (foundU < 0.0) {
      // 超出折叠投影范围：淡出到背景
      float beyond = side < 0.0 ? (maxScr - px.x) : (px.x - maxScr);
      alpha = 1.0 - smoothstep(0.0, 24.0 * dpr, beyond);
      foundU = zone; foundZ = prevZ;
    }
    src.x = crease + side * foundU;
    src.y = cy + (px.y - cy) * (persp + foundZ) / persp;
    float ang = foundU <= rounding ? foundU / r : theta;
    depth = clamp(ang / theta, 0.0, 1.0);
  }
  // 深度柔焦：半径随折角渐进（blur 0.3 * 24px 上限）
  float blurR = 7.2 * dpr * pow(depth, 1.5);
  vec4 c = tap(src) * 0.30;
  c += (tap(src + vec2(blurR, 0.0)) + tap(src - vec2(blurR, 0.0))
      + tap(src + vec2(0.0, blurR)) + tap(src - vec2(0.0, blurR))) * 0.11;
  c += (tap(src + vec2(blurR, blurR)) + tap(src + vec2(-blurR, blurR))
      + tap(src + vec2(blurR, -blurR)) + tap(src - vec2(blurR, blurR))) * 0.065;
  // 偏移双像残影
  vec4 ghost = tap(src - vec2(side * depth * 10.0 * dpr, 0.0));
  c = c * (1.0 - depth * 0.20) + ghost * depth * 0.20;
  // 深度淡出（fade）+ 投影外淡出
  c.a *= alpha * (1.0 - 0.45 * depth * depth);
  gl_FragColor = c;
}`

function compile(type: number, text: string) {
  const shader = gl!.createShader(type)!
  gl!.shaderSource(shader, text); gl!.compileShader(shader)
  return shader
}

function setupGl() {
  gl = output.value?.getContext('webgl', { alpha: true, premultipliedAlpha: false }) ?? null
  if (!gl) return false
  program = gl.createProgram()!
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT))
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false
  gl.useProgram(program)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
  texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
  return true
}

function frame(now = 0) {
  raf = requestAnimationFrame(frame)
  if (now - last < 33) return
  last = now
  if (!visible || !gl || !program || !source.value || !content.value || !output.value || !root.value) return
  const rect = root.value.getBoundingClientRect()
  if (!rect.width || !rect.height) return
  const dpr = Math.min(window.devicePixelRatio || 1, 1.25)
  const w = Math.round(rect.width * dpr), h = Math.round(rect.height * dpr)
  if (source.value.width !== w || source.value.height !== h) {
    source.value.width = w; source.value.height = h
    output.value.width = w; output.value.height = h
  }
  const paintable = source.value as HTMLCanvasElement & { requestPaint?: () => void }
  paintable.requestPaint?.()
  const ctx = source.value.getContext('2d') as (CanvasRenderingContext2D & { drawElementImage?: (el: Element, x: number, y: number) => void }) | null
  if (!ctx?.drawElementImage) return
  ctx.clearRect(0, 0, w, h)
  ctx.save(); ctx.scale(dpr, dpr)
  try { ctx.drawElementImage(content.value, 0, 0) } catch { ctx.restore(); return }
  ctx.restore()
  gl.viewport(0, 0, w, h)
  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source.value)
  gl.uniform2f(gl.getUniformLocation(program, 'res'), w, h)
  gl.uniform1f(gl.getUniformLocation(program, 'dpr'), dpr)
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
}

let curlRaf = 0
function fallbackCurl() {
  // CSS 兜底：按同一圆弧折叠模型逐卡变换——卡中心弧长 u 决定折角与深度，
  // rotateY 折向观察者、scaleY 透视外扩、柔焦淡出，尽量接近真 Bend。
  const zone = 280, rounding = 190, theta = 76 * Math.PI / 180, persp = 620
  const r = rounding / theta
  const step = () => {
    curlRaf = requestAnimationFrame(step)
    if (!root.value || native.value) return
    const box = root.value.getBoundingClientRect()
    if (box.bottom < 0 || box.top > innerHeight) return
    root.value.querySelectorAll<HTMLElement>('.home-index-marquee li').forEach(li => {
      const rect = li.getBoundingClientRect()
      const center = rect.left + rect.width / 2
      const dist = Math.min(center - box.left, box.right - center)
      const u = Math.max(0, Math.min(zone, zone - dist + rect.width / 4))
      if (dist > zone + rect.width / 4) {
        if (li.style.transform) { li.style.transform = ''; li.style.filter = ''; li.style.opacity = '' }
        return
      }
      const ang = u <= rounding ? u / r : theta
      const zm = u <= rounding ? r * (1 - Math.cos(ang)) : r * (1 - Math.cos(theta)) + (u - rounding) * Math.sin(theta)
      const depth = ang / theta
      const side = center < box.left + box.width / 2 ? 1 : -1
      const scaleY = persp / (persp - zm)
      li.style.transformOrigin = side > 0 ? 'right center' : 'left center'
      li.style.transform = `perspective(${persp}px) rotateY(${side * ang * 180 / Math.PI * 0.78}deg) scaleY(${(1 + (scaleY - 1) * 1.7).toFixed(3)})`
      li.style.filter = `blur(${(depth * depth * 7).toFixed(2)}px) drop-shadow(${(-side * depth * 14).toFixed(1)}px 0 ${(depth * 7).toFixed(1)}px rgba(60,70,90,${(depth * 0.22).toFixed(3)}))`
      li.style.opacity = String(1 - 0.62 * depth * depth)
    })
  }
  curlRaf = requestAnimationFrame(step)
}

onMounted(() => {
  if (!root.value) return
  // 原生 HTML-in-Canvas 在真实 Chrome 强刷后无可见变化（drawElementImage
  // 绘制时机/可见性不可靠），统一走逐卡 3D 卷曲，保证所有浏览器一致可见。
  const useNative = false
  if (!useNative || !supportsHtmlInCanvas() || matchMedia('(prefers-reduced-motion: reduce)').matches) { fallbackCurl(); return }
  height.value = root.value.getBoundingClientRect().height
  native.value = true
  requestAnimationFrame(() => {
    if (!setupGl()) { native.value = false; height.value = undefined; fallbackCurl(); return }
    observer = new IntersectionObserver(entries => { visible = entries[0]?.isIntersecting ?? true })
    if (root.value) observer.observe(root.value)
    resize = new ResizeObserver(() => {
      const inner = content.value?.firstElementChild as HTMLElement | undefined
      if (inner) height.value = inner.getBoundingClientRect().height
    })
    if (content.value) resize.observe(content.value)
    raf = requestAnimationFrame(frame)
  })
})
onUnmounted(() => { cancelAnimationFrame(raf); cancelAnimationFrame(curlRaf); observer?.disconnect(); resize?.disconnect() })
</script>

<template>
  <div ref="root" class="bend-marquee" :class="{ 'bend-native': native }" :style="height ? { height: height + 'px' } : undefined">
    <canvas v-if="native" ref="source" layoutsubtree="true" content="drawable" class="bend-source">
      <div ref="content" drawable class="bend-content"><slot /></div>
    </canvas>
    <div v-else ref="content"><slot /></div>
    <canvas v-if="native" ref="output" class="bend-output" aria-hidden="true" />
  </div>
</template>

<style scoped>
.bend-marquee { position: relative; }
.bend-source { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; }
.bend-content { position: relative; width: 100%; height: 100%; overflow: hidden; }
.bend-output { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
</style>
