<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

// 自研 Bend：支持 HTML-in-Canvas 的 Chrome 把真实 DOM 画进 canvas，
// WebGL 在左右约 190px 区域做整列几何卷曲（横向压缩、纵向外扩）、
// 渐进拖影与淡出，中间保持平整；不支持时用逐卡 3D 变换做同样的卷曲。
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
void main(){
  vec2 px = v * res;
  float zone = 190.0 * dpr;
  float edge = min(px.x, res.x - px.x);
  float t = clamp(1.0 - edge / zone, 0.0, 1.0);
  float bend = t * t * (3.0 - 2.0 * t);
  float side = px.x < res.x * 0.5 ? -1.0 : 1.0;
  vec2 src = px;
  // 横向压缩：边缘整列向内收，卡片像纸一样卷起
  src.x += side * bend * zone * 0.34;
  // 纵向外扩：以所在行中心为轴放大，上下各外扩约 6-7px
  float rowH = res.y * 0.5;
  float rc = (floor(px.y / rowH) + 0.5) * rowH;
  src.y = rc + (px.y - rc) / (1.0 + bend * 0.085);
  // 单向渐进拖影：只沿横向少量采样，不叠双重残影
  float blur = bend * 1.7 * dpr;
  vec4 c = texture2D(tex, src / res) * 0.55;
  c += texture2D(tex, (src + vec2(blur, 0.0)) / res) * 0.225;
  c += texture2D(tex, (src - vec2(blur, 0.0)) / res) * 0.225;
  c.a *= 1.0 - bend * 0.52;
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
  // CSS 兜底：逐卡按距边缘距离做整卡 3D 卷曲，与真 Bend 同几何
  const zone = 190
  const step = () => {
    curlRaf = requestAnimationFrame(step)
    if (!root.value || native.value) return
    const box = root.value.getBoundingClientRect()
    if (box.bottom < 0 || box.top > innerHeight) return
    root.value.querySelectorAll<HTMLElement>('.home-index-marquee li').forEach(li => {
      const r = li.getBoundingClientRect()
      const center = r.left + r.width / 2
      const dist = Math.min(center - box.left, box.right - center)
      const t = Math.max(0, Math.min(1, 1 - dist / zone))
      if (t <= 0.001) {
        if (li.style.transform) { li.style.transform = ''; li.style.filter = ''; li.style.opacity = '' }
        return
      }
      const bend = t * t * (3 - 2 * t)
      const side = center < box.left + box.width / 2 ? 1 : -1
      li.style.transform = `perspective(760px) rotateY(${side * bend * 40}deg) scaleX(${1 - bend * 0.16}) scaleY(${1 + bend * 0.075})`
      li.style.filter = `blur(${(bend * 3.2).toFixed(2)}px)`
      li.style.opacity = String(1 - bend * 0.52)
    })
  }
  curlRaf = requestAnimationFrame(step)
}

onMounted(() => {
  if (!root.value) return
  if (!supportsHtmlInCanvas() || matchMedia('(prefers-reduced-motion: reduce)').matches) { fallbackCurl(); return }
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
