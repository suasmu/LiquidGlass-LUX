<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

// Live canvas stage: every module renders in real time on a <canvas>
// and reacts to the pointer. Written for this site; no gallery media.
const props = defineProps<{ slug: string; label: string }>()
const canvas = ref<HTMLCanvasElement>()
let raf = 0
let pointer = { x: 0.5, y: 0.5, down: false }
let ripples: { x: number; y: number; r: number }[] = []

const GLYPHS = 'SUASM01<>/\\|#*+=abcdef'
function hash(s: string) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h }

function draw(now: number) {
  const el = canvas.value; if (!el) return
  const ctx = el.getContext('2d'); if (!ctx) return
  const w = el.width, h = el.height, t = now / 1000
  const slug = props.slug, seed = hash(slug)
  const px = pointer.x * w, py = pointer.y * h
  const hue = seed % 360

  // Scene: gradient + glass shapes + wordmark, shared by all modules.
  const bg = ctx.createLinearGradient(0, 0, w, h)
  bg.addColorStop(0, `hsl(${hue} 70% 18%)`); bg.addColorStop(1, `hsl(${(hue + 90) % 360} 75% 32%)`)
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h)
  for (let i = 0; i < 5; i++) {
    const x = w * (0.15 + 0.18 * i) + Math.sin(t * 0.7 + i) * 18
    const y = h * 0.42 + Math.cos(t * 0.9 + i * 1.7) * 26
    const r = 46 + (seed >> i) % 40
    const g = ctx.createRadialGradient(x - r / 3, y - r / 3, 4, x, y, r)
    g.addColorStop(0, 'rgb(255 255 255 / .85)'); g.addColorStop(1, `hsl(${(hue + i * 40) % 360} 85% 60% / .25)`)
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill()
  }
  ctx.fillStyle = 'rgb(255 255 255 / .92)'
  ctx.font = `700 ${Math.round(h * 0.16)}px system-ui, sans-serif`
  ctx.textAlign = 'center'; ctx.fillText('SUASM', w / 2, h * 0.52)
  ctx.font = `500 ${Math.round(h * 0.045)}px system-ui, sans-serif`
  ctx.fillStyle = 'rgb(255 255 255 / .75)'; ctx.fillText(props.label, w / 2, h * 0.62)

  const mode = slug
  ctx.save()
  if (/glyph|ascii|decrypt|asciify/.test(mode)) {
    ctx.font = '16px monospace'; ctx.textAlign = 'left'
    for (let col = 0; col < w / 18; col++) for (let row = 0; row < 14; row++) {
      const y = ((row * 34 + t * (60 + (col % 5) * 22)) % (h + 40)) - 20
      const near = Math.hypot(col * 18 - px, y - py) < 130
      ctx.fillStyle = near ? '#fff' : `hsl(${hue} 90% 75% / .55)`
      ctx.fillText(GLYPHS[(seed + col * 7 + row + Math.floor(t * 3)) % GLYPHS.length], col * 18, y)
    }
  } else if (/particle/.test(mode)) {
    for (let i = 0; i < 260; i++) {
      const a = (i / 260) * Math.PI * 2 + t * 0.25
      const rr = Math.min(w, h) * (0.16 + 0.14 * Math.sin(i * 1.3 + t))
      let x = w / 2 + Math.cos(a) * rr * 1.5, y = h / 2 + Math.sin(a) * rr
      const d = Math.hypot(x - px, y - py)
      if (d < 120) { x += (x - px) / d * (120 - d) * 0.7; y += (y - py) / d * (120 - d) * 0.7 }
      ctx.fillStyle = `hsl(${(hue + i) % 360} 90% 78%)`
      ctx.beginPath(); ctx.arc(x, y, 2.4, 0, 7); ctx.fill()
    }
  } else if (/flame|blaze|heatmap/.test(mode)) {
    for (let i = 0; i < 90; i++) {
      const x = (i / 90) * w + Math.sin(t * 3 + i) * 10
      const fh = h * (0.25 + 0.3 * Math.abs(Math.sin(t * 2.2 + i * 0.7))) * (mode === 'heatmap-reveal' ? 0.6 : 1)
      const g = ctx.createLinearGradient(0, h, 0, h - fh)
      g.addColorStop(0, 'rgb(255 90 0 / .85)'); g.addColorStop(1, 'rgb(255 200 0 / 0)')
      ctx.fillStyle = g; ctx.beginPath()
      ctx.moveTo(x - 12, h); ctx.quadraticCurveTo(x, h - fh, x + 12, h); ctx.fill()
    }
  } else if (/glitch|vhs|dither/.test(mode)) {
    for (let i = 0; i < 26; i++) {
      const y = ((seed + i * 53 + Math.floor(t * 8) * 29) % h)
      ctx.fillStyle = `hsl(${(hue + i * 60) % 360} 95% 65% / .35)`
      ctx.fillRect((Math.sin(t * 9 + i) * 26), y, w, 3 + (i % 4) * 3)
    }
    ctx.fillStyle = 'rgb(0 0 0 / .18)'
    for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1)
  } else if (/grid|hex|shatter|force-field|laser|bend|peel|cloth|displacement/.test(mode)) {
    const cell = mode === 'hex-float' ? 54 : 44
    ctx.lineWidth = 1.4
    for (let gx = 0; gx < w / cell; gx++) for (let gy = 0; gy < h / cell; gy++) {
      const cx = gx * cell + cell / 2, cy = gy * cell + cell / 2
      const d = Math.hypot(cx - px, cy - py)
      const lift = Math.max(0, 1 - d / 240) * 16 + Math.sin(t * 2 + gx + gy) * 3
      ctx.strokeStyle = `hsl(${hue} 85% ${68 + lift}% / .8)`
      ctx.strokeRect(gx * cell + 3, gy * cell + 3 - lift, cell - 6, cell - 6)
    }
    if (mode === 'laser') { ctx.fillStyle = '#ff3355'; ctx.fillRect(0, (t * 90) % h, w, 3) }
  } else if (/chrome|topographic|wireframe|ink|object/.test(mode)) {
    const cx = w / 2 + (pointer.x - 0.5) * 60, cy = h / 2 + (pointer.y - 0.5) * 40
    for (let ring = 9; ring > 0; ring--) {
      ctx.beginPath()
      for (let i = 0; i <= 60; i++) {
        const a = (i / 60) * Math.PI * 2
        const r = ring * Math.min(w, h) * 0.038 * (1 + 0.18 * Math.sin(a * 3 + t + ring))
        const x = cx + Math.cos(a) * r * 1.4, y = cy + Math.sin(a) * r
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)
      }
      ctx.closePath()
      ctx.strokeStyle = mode === 'ink-object' ? 'rgb(20 20 30 / .8)' : `hsl(${(hue + ring * 24) % 360} 85% 76%)`
      ctx.lineWidth = mode === 'wireframe-object' ? 1 : 2.4; ctx.stroke()
    }
  } else {
    // Liquid / glass / bubble / ripple / droplets / frost / clouds / magnify / canvas texture
    for (let i = 0; i < 26; i++) {
      const x = ((seed + i * 137) % w) + Math.sin(t + i) * 22
      const y = ((seed + i * 89) % h) + Math.cos(t * 0.8 + i * 2) * 18
      const r = 14 + (i % 6) * 11
      const g = ctx.createRadialGradient(x - r / 3, y - r / 3, 2, x, y, r)
      g.addColorStop(0, 'rgb(255 255 255 / .9)'); g.addColorStop(1, 'rgb(255 255 255 / .06)')
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill()
      ctx.strokeStyle = 'rgb(255 255 255 / .5)'; ctx.stroke()
    }
    const lensR = mode === 'magnify' || mode === 'glass' ? 92 : 62
    const lg = ctx.createRadialGradient(px - 20, py - 20, 4, px, py, lensR)
    lg.addColorStop(0, 'rgb(255 255 255 / .55)'); lg.addColorStop(1, 'rgb(255 255 255 / .05)')
    ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(px, py, lensR, 0, 7); ctx.fill()
    ctx.strokeStyle = 'rgb(255 255 255 / .85)'; ctx.lineWidth = 2; ctx.stroke()
  }
  // Click ripples on every module.
  ripples = ripples.filter(r => r.r < Math.max(w, h))
  for (const r of ripples) {
    r.r += 6
    ctx.strokeStyle = `rgb(255 255 255 / ${Math.max(0, 0.7 - r.r / 600)})`
    ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, 7); ctx.stroke()
  }
  ctx.restore()
  raf = requestAnimationFrame(draw)
}

function resize() {
  const el = canvas.value; if (!el) return
  const box = el.getBoundingClientRect()
  el.width = Math.max(320, Math.round(box.width)); el.height = Math.max(180, Math.round(box.height))
}
function onMove(e: PointerEvent) {
  const box = canvas.value?.getBoundingClientRect(); if (!box) return
  pointer = { ...pointer, x: (e.clientX - box.left) / box.width, y: (e.clientY - box.top) / box.height }
}
function onDown(e: PointerEvent) {
  onMove(e)
  const el = canvas.value; if (!el) return
  ripples.push({ x: pointer.x * el.width, y: pointer.y * el.height, r: 4 })
}
onMounted(() => { resize(); window.addEventListener('resize', resize); raf = requestAnimationFrame(draw) })
onBeforeUnmount(() => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) })
watch(() => props.slug, () => { ripples = [] })
</script>

<template>
  <canvas ref="canvas" class="canvas-live" role="img" :aria-label="label"
    @pointermove="onMove" @pointerdown="onDown" />
</template>
