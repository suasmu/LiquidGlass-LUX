<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

// Self-written WebGL liquid-lens image: the picture is drawn as a texture and
// a fragment shader refracts it around the pointer (lens displacement +
// chromatic aberration + specular rim), while colour fades in from grayscale
// on hover. Falls back to the plain <img> when WebGL is unavailable.
const props = defineProps<{ src: string, alt?: string, effect?: 'bend' | 'bubble' | 'glyph' | 'frost' }>()

const root = ref<HTMLElement>()
const canvas = ref<HTMLCanvasElement>()
const ready = ref(false)

const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`

const FRAG = `
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_tex;
uniform vec2 u_res;
uniform vec2 u_img;
uniform vec2 u_mouse;
uniform float u_hover;
uniform float u_time;
uniform float u_motion;
uniform float u_effect;
uniform float u_strength;

vec2 coverUv(vec2 uv) {
  float canvasAspect = u_res.x / u_res.y;
  float imgAspect = u_img.x / u_img.y;
  vec2 scale = vec2(1.0);
  if (canvasAspect > imgAspect) scale.y = imgAspect / canvasAspect;
  else scale.x = canvasAspect / imgAspect;
  return (uv - 0.5) * scale * 0.94 + 0.5;
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / u_res.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec2 m = vec2(u_mouse.x * aspect, u_mouse.y);
  vec2 delta = p - m;
  float dist = length(delta);
  vec2 dir = dist > 0.0001 ? delta / dist : vec2(0.0);

  // Liquid lens: pull texels toward the pointer inside a soft radius,
  // with a travelling ripple so the surface feels like moving glass.
  float radius = 0.42;
  float lens = exp(-dist * dist / (radius * radius));
  float ripple = sin(dist * 34.0 - u_time * 4.2) * exp(-dist * 3.4);
  float strength = u_strength * u_motion;
  vec2 offset = dir * (lens * 0.055 + ripple * 0.006) * strength;
  offset.x /= aspect;
  float caAmt = lens * 0.012;
  float extraLight = 0.0;
  if (u_effect > 0.5 && u_effect < 1.5) {
    // Bend: the whole picture bows in horizontal waves around the pointer.
    float wave = sin(uv.y * 22.0 - u_time * 3.0 + sin(uv.x * 6.0) * 1.4);
    float fall = exp(-abs(uv.y - u_mouse.y) * 3.2);
    offset = vec2(wave * 0.028 * fall, sin(uv.x * 14.0 + u_time * 2.2) * 0.006 * fall) * strength;
    offset.x /= aspect;
    caAmt = fall * 0.010;
  } else if (u_effect > 1.5 && u_effect < 2.5) {
    // Bubble: a glassy droplet trails the pointer, zooming and refracting.
    float drop = smoothstep(0.34, 0.10, dist);
    offset = (uv - u_mouse) * drop * 0.42 * strength;
    offset += dir * ripple * 0.004 * strength;
    caAmt = drop * 0.020;
    extraLight = smoothstep(0.34, 0.30, dist) * (1.0 - smoothstep(0.30, 0.16, dist)) * 0.22;
  } else if (u_effect > 2.5 && u_effect < 3.5) {
    // Glyph rain: vertical streams smear and light the picture as they fall.
    float colId = floor(uv.x * 90.0);
    float speed = 0.55 + fract(sin(colId * 12.9898) * 43758.5453) * 0.9;
    float fallPos = fract(uv.y + u_time * speed * 0.22 + fract(sin(colId * 78.233) * 12543.2));
    float stream = smoothstep(0.92, 1.0, fallPos) * exp(-dist * 1.6);
    offset = vec2(sin(uv.y * 60.0 + colId) * 0.002, stream * 0.05) * strength;
    caAmt = stream * 0.014;
    extraLight = stream * 0.35;
  } else if (u_effect > 3.5) {
    // Frost: crystals quantise the picture near the pointer and sparkle.
    vec2 cell = floor(uv * vec2(90.0 * aspect, 90.0)) / vec2(90.0 * aspect, 90.0);
    float frostAmt = lens * strength;
    offset += (cell - uv) * frostAmt * 0.85;
    float sparkle = step(0.992, fract(sin(dot(floor(uv * vec2(180.0 * aspect, 180.0)), vec2(12.9898, 78.233))) * 43758.5453 + u_time * 0.7));
    extraLight = sparkle * lens * 0.5 + lens * 0.08;
    caAmt = lens * 0.006;
  }

  vec2 base = coverUv(uv - offset);
  // Chromatic aberration along the refraction direction.
  vec2 ca = dir * caAmt * strength;
  ca.x /= aspect;
  vec3 col;
  col.r = texture2D(u_tex, base + ca).r;
  col.g = texture2D(u_tex, base).g;
  col.b = texture2D(u_tex, base - ca).b;

  // Grayscale at rest, colour blooms from the pointer on hover.
  float gray = dot(col, vec3(0.299, 0.587, 0.114));
  float bloom = smoothstep(0.85, 0.05, dist);
  float colour = clamp(u_hover * (0.45 + 0.75 * bloom), 0.0, 1.0);
  col = mix(vec3(gray * 1.04), col * 1.03, colour);

  // Specular rim where the lens bends hardest.
  float rim = smoothstep(0.30, 0.42, dist) * (1.0 - smoothstep(0.42, 0.58, dist));
  col += rim * lens * 0.16 * strength;
  // Soft light following the pointer.
  col += exp(-dist * dist / 0.08) * 0.10 * u_hover;
  col += extraLight * strength;

  gl_FragColor = vec4(col, 1.0);
}`

let gl: WebGLRenderingContext | null = null
let program: WebGLProgram | null = null
let raf = 0
let observer: ResizeObserver | undefined
let imgW = 1
let imgH = 1
let mouse = { x: 0.76, y: 0.91 }
let targetMouse = { x: 0.76, y: 0.91 }
let hover = 0
let hoverTarget = 0
let start = performance.now()
const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

function compile(type: number, source: string) {
  const shader = gl!.createShader(type)!
  gl!.shaderSource(shader, source)
  gl!.compileShader(shader)
  if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) return null
  return shader
}

function resize() {
  const el = root.value
  const cv = canvas.value
  if (!el || !cv || !gl) return
  const rect = el.getBoundingClientRect()
  if (rect.width < 2 || rect.height < 2) return
  const dpr = Math.min(devicePixelRatio || 1, 2)
  cv.width = Math.round(rect.width * dpr)
  cv.height = Math.round(rect.height * dpr)
  gl.viewport(0, 0, cv.width, cv.height)
  draw()
}

function draw() {
  if (!gl || !program || !canvas.value) return
  const u = (name: string) => gl!.getUniformLocation(program!, name)
  gl.uniform2f(u('u_res'), canvas.value.width, canvas.value.height)
  gl.uniform2f(u('u_img'), imgW, imgH)
  gl.uniform2f(u('u_mouse'), mouse.x, mouse.y)
  gl.uniform1f(u('u_hover'), hover)
  gl.uniform1f(u('u_time'), (performance.now() - start) / 1000)
  gl.uniform1f(u('u_motion'), reduced ? 0 : 1)
  const effectId = { bend: 1, bubble: 2, glyph: 3, frost: 4 }[props.effect ?? 'bubble'] ?? 2
  gl.uniform1f(u('u_effect'), props.effect ? effectId : 0)
  gl.uniform1f(u('u_strength'), props.effect ? Math.max(hover, 0.5) : hover)
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
}

let visible = true
function tick() {
  raf = 0
  if (props.effect && hoverTarget === 0 && !reduced) {
    const t = (performance.now() - start) / 1000
    targetMouse = { x: 0.5 + Math.sin(t * 0.45) * 0.28, y: 0.55 + Math.cos(t * 0.6) * 0.22 }
  }
  const ease = reduced ? 1 : 0.12
  hover += (hoverTarget - hover) * ease
  mouse.x += (targetMouse.x - mouse.x) * 0.18
  mouse.y += (targetMouse.y - mouse.y) * 0.18
  if (Math.abs(hoverTarget - hover) < 0.002) hover = hoverTarget
  draw()
  if (hover > 0.001 || hoverTarget > 0 || (props.effect && visible && !reduced))
    raf = requestAnimationFrame(tick)
}

function kick() {
  if (!raf) raf = requestAnimationFrame(tick)
}

function onMove(event: PointerEvent) {
  const rect = root.value!.getBoundingClientRect()
  targetMouse = {
    x: (event.clientX - rect.left) / rect.width,
    y: 1 - (event.clientY - rect.top) / rect.height,
  }
  hoverTarget = 1
  kick()
}
function onLeave() {
  hoverTarget = 0
  kick()
}

onMounted(() => {
  const cv = canvas.value!
  gl = cv.getContext('webgl', { antialias: false, alpha: false }) as WebGLRenderingContext | null
  if (!gl) return
  const vs = compile(gl.VERTEX_SHADER, VERT)
  const fs = compile(gl.FRAGMENT_SHADER, FRAG)
  if (!vs || !fs) return
  program = gl.createProgram()!
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
  gl.useProgram(program)

  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(program, 'a_pos')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

  const image = new Image()
  image.onload = () => {
    if (!gl) return
    imgW = image.naturalWidth
    imgH = image.naturalHeight
    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
    ready.value = true
    resize()
  }
  image.src = props.src

  observer = new ResizeObserver(resize)
  observer.observe(root.value!)
  if (props.effect) {
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true
      if (visible) kick()
    }, { rootMargin: '200px' })
    io.observe(root.value!)
    onUnmounted(() => io.disconnect())
    kick()
  }
})

onUnmounted(() => {
  if (raf) cancelAnimationFrame(raf)
  observer?.disconnect()
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
})
</script>

<template>
  <span ref="root" class="liquid-canvas-image" @pointermove="onMove" @pointerdown="onMove" @pointerleave="onLeave">
    <img :src="src" :alt="alt ?? ''" draggable="false">
    <canvas ref="canvas" :class="{ ready }" aria-hidden="true" />
  </span>
</template>

<style scoped>
.liquid-canvas-image {
  position: absolute;
  inset: 0;
  display: block;
  overflow: hidden;
}
.liquid-canvas-image img,
.liquid-canvas-image canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}
.liquid-canvas-image img {
  object-fit: cover;
  filter: grayscale(1) contrast(1.05);
  transition: filter .45s ease;
  pointer-events: none;
  user-select: none;
}
.liquid-canvas-image:hover img { filter: grayscale(0) contrast(1.03); }
.liquid-canvas-image canvas {
  opacity: 0;
  transition: opacity .3s ease;
  pointer-events: none;
}
.liquid-canvas-image canvas.ready { opacity: 1; }
</style>
