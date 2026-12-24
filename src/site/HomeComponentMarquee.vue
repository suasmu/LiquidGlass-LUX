<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { t } from './locale'

// Framed two-row gallery in the manner of canvasui.dev's landing
// marquee, carrying all forty canvas-effect cards from its components
// page: small dense dashed-border cards (288px, 256px on narrow
// screens), each holding a pre-recorded preview video of its own
// effect with a name and description caption, grayscale and paused at
// rest, in color and playing while hovered or focused, each row
// scrolling slowly in opposite directions with a duplicated track for
// a seamless loop inside the site frame. Written for this site; the
// previews were rendered locally from public-domain landscape
// artwork (see public/gallery/ATTRIBUTION.md), and each card links to
// the component's page on canvasui.dev.
const base = import.meta.env.BASE_URL
const effects: Array<[slug: string, name: string, englishName: string, description: string, descriptionEn: string]> = [
  ['heatmap-reveal', '热力显影', 'Heatmap Reveal', '加载时布局发热，热力烧开后露出内容。', 'The layout glows like heat while loading, then burns away.'],
  ['particle-select', '粒子选择', 'Particle Select', '菜单由像素拼成，选完再倒回数值里。', 'A menu built from pixels that pours back into the value.'],
  ['chrome-object', '液态铬', 'Chrome Object', '形体铸成液态铬，影棚反射在表面流动。', 'Cast in liquid chrome with rippling studio reflections.'],
  ['topographic-object', '等高线形体', 'Topographic Object', '按等高步进画成测绘地图一样的轮廓线。', 'Contour lines at even height steps, like a survey map.'],
  ['wireframe-object', '线框形体', 'Wireframe Object', '只留干净边线，隐藏线去掉，节点发光。', 'Clean edge lines with hidden lines removed and glowing nodes.'],
  ['ascii-sweep', 'ASCII 扫光', 'ASCII Sweep', '发光字符带扫过文字，换上下一面板。', 'A glowing band of characters sweeps in the next panel.'],
  ['ink-object', '水墨形体', 'Ink Object', '粗糙墨笔触包裹形体，可拖动环绕。', 'Rough ink strokes wrap the form; drag to orbit.'],
  ['ascii-object', 'ASCII 形体', 'ASCII Object', '字符沿边缘拼出形体，可拖动环绕。', 'Characters follow the edges; drag to orbit.'],
  ['canvas', '画布纹理', 'Canvas', '织物、亚麻或纸面质感，带一圈光标柔光。', 'Woven canvas or paper texture with a soft cursor light.'],
  ['decrypt-reveal', '解密显影', 'Decrypt Reveal', '页面先是密文，在光标周围解码成真界面。', 'Cipher text decodes into the real UI around the cursor.'],
  ['displacement', '位移扭曲', 'Displacement', '网格把页面推离光标，弯折处带色边与颗粒。', 'A grid warps the page from the cursor with color fringing.'],
  ['flame-wrap', '火焰描边', 'Flame Wrap', '火边包裹元素，熔边、火花与热浪一起动。', 'A border of fire with molten edges and flying sparks.'],
  ['force-field', '力场护盾', 'Force Field', '能量格栅框住页面，点击荡开冲击波。', 'An energy lattice frames the page; clicks send shockwaves.'],
  ['glyph-rain', '字形雨', 'Glyph Rain', '字符流落过页面并照亮它，光标下更汹涌。', 'Streams of glyphs fall and light the page as they pass.'],
  ['liquid-object', '液体形体', 'Liquid Object', '形体沉在液体后，光标下旋动并分光。', 'Behind liquid that swirls under the cursor and splits light.'],
  ['frost', '冰霜', 'Frost', '冰面盖住页面，光标融开一片又慢慢冻回。', 'Ice covers the page; the cursor melts a patch that refreezes.'],
  ['glitch', '故障', 'Glitch', '撕裂、色偏、像素拉伸一阵阵袭来又平息。', 'Tears, color splits and pixel stretch in bursts.'],
  ['hex-float', '六边浮砖', 'Hex Float', '页面铺在光泽六边砖上，向光标倾斜抬起。', 'Glossy hex tiles lean back and lift toward the cursor.'],
  ['ripple', '涟漪', 'Ripple', '点击荡开水波，像池面一样折射页面。', 'Clicks send water ripples that refract the page.'],
  ['asciify', 'ASCII 拖尾', 'Asciify', '彩色字符尾迹跟随光标，点击向外荡开。', 'A gradient glyph trail follows the cursor and ripples on click.'],
  ['bend', '折弯', 'Bend', '滚动时页面上下像立方体的面一样折走。', 'Top and bottom fold away over hard edges as you scroll.'],
  ['blaze', '烈焰', 'Blaze', '火光、烟雾与余烬从页面底部升起。', 'Firelight, lit smoke and embers rise from below.'],
  ['bubble', '气泡', 'Bubble', '玻璃水滴拖着光标，融成团并折射下方。', 'A glassy droplet trails the cursor and refracts beneath it.'],
  ['cloth', '布料', 'Cloth', '页面挂在织物上，抓起来折叠甩动再落回。', 'The page hangs on fabric; grab, fold and fling it.'],
  ['clouds', '云雾', 'Clouds', '雾气漂移并柔化遮住处，光标移动时拨开。', 'Mist drifts and blurs; moving the cursor parts it.'],
  ['dithered-object', '抖动形体', 'Dithered Object', '用 1-bit 抖动图案渲染形体，可拖动环绕。', 'Rendered through a 1-bit dither pattern; drag to orbit.'],
  ['droplets', '雨滴', 'Droplets', '雨滴滑落屏幕折射页面，光标把它们抹开。', 'Raindrops run down and refract; the cursor wipes them aside.'],
  ['glass', '玻璃透镜', 'Glass', '玻璃透镜跟随光标，折射页面并放大目标。', 'A glass lens follows the cursor, refracting and zooming.'],
  ['glass-object', '玻璃形体', 'Glass Object', '形体变成实体玻璃，弯折并分开光线。', 'Turned into solid glass that bends and splits the light.'],
  ['grid', '网格波浪', 'Grid', '页面切成 3D 砖块，绕光标层层波动。', '3D tiles ripple in staggered waves around the cursor.'],
  ['laser', '激光', 'Laser', '激光线藏起下方内容，滚动时把内容打印出来。', 'A laser beam prints content in as you scroll.'],
  ['liquid', '流体', 'Liquid', '流体模拟拖着光标，在页面里旋动色彩。', 'A fluid simulation trails the cursor, swirling color.'],
  ['magnify', '放大镜', 'Magnify', '扫描透镜在 HUD 准星里放大页面，点击荡波。', 'A scanner lens magnifies inside a HUD reticle.'],
  ['particle-object', '粒子形体', 'Particle Object', '粒子拼成形体，被光标冲散再弹回。', 'Particles scatter from the cursor and spring back.'],
  ['particle-reveal', '粒子显影', 'Particle Reveal', '页面碎成细粒子，在光标周围重组回真界面。', 'Fine particles merge back into the UI around the cursor.'],
  ['particle-scroll', '粒子滚动', 'Particle Scroll', '线下内容碎成细沙，滚动时重新拼好。', 'Content below a line breaks into sand and reassembles.'],
  ['peel', '揭页', 'Peel', '靠近边缘把页面揭起，露出第二层。', 'Hover near an edge to peel the page back.'],
  ['retro-dither', '复古抖动', 'Retro Dither', '透镜跟随光标，把下方像素化成复古抖动。', 'A lens pixelates what is beneath into retro dither.'],
  ['shatter', '碎裂', 'Shatter', '页面碎成 3D 玻璃片，抬起倾斜并折射。', '3D glass shards lift, tilt and refract around the cursor.'],
  ['vhs', '录像带', 'VHS', '旧录像带回放：抖动、磁头噪点与色渗。', 'Worn tape playback with wobble, noise and color bleed.'],
]
const cards = effects.map(([slug, name, englishName, description, descriptionEn]) => ({
  slug, name, englishName, description, descriptionEn,
}))
const rows = [cards.slice(0, 20), cards.slice(20)]

const root = ref<HTMLElement>()
let observer: IntersectionObserver | undefined

function videoOf(event: Event) {
  return (event.currentTarget as HTMLElement).querySelector('video')
}
function play(event: Event) {
  videoOf(event)?.play().catch(() => {})
}
function pause(event: Event) {
  videoOf(event)?.pause()
}

onMounted(() => {
  if (!root.value || typeof IntersectionObserver === 'undefined') return
  // Warm each video up shortly before it scrolls into view (play once,
  // rewind, pause) so hover starts on a decoded frame immediately.
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const video = entry.target as HTMLVideoElement
      observer?.unobserve(video)
      video.play()
        .then(() => { video.pause(); video.currentTime = 0 })
        .catch(() => {})
    }
  }, { rootMargin: '600px' })
  root.value.querySelectorAll('video').forEach(video => observer?.observe(video))
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div ref="root" class="home-marquee">
    <div v-for="(row, rowIndex) in rows" :key="rowIndex" class="home-marquee-row" :class="{ reverse: rowIndex === 1 }">
      <div class="home-marquee-track">
        <template v-for="copy in 2" :key="copy">
          <a
            v-for="card in row"
            :key="copy + card.slug"
            class="home-marquee-card"
            :href="'https://canvasui.dev/docs/components/' + card.slug"
            target="_blank"
            rel="noreferrer"
            :aria-hidden="copy === 2 || undefined"
            :tabindex="copy === 2 ? -1 : undefined"
            @pointerenter="play"
            @pointerleave="pause"
            @focus="play"
            @blur="pause"
          >
            <span class="home-marquee-frame">
              <video
                :src="`${base}gallery/effects/${card.slug}.webm`"
                :poster="`${base}gallery/effects/${card.slug}.jpg`"
                loop
                muted
                playsinline
                preload="none"
                aria-hidden="true"
              />
              <span class="home-marquee-caption">
                <strong>{{ t(card.name, card.englishName) }}</strong>
                <small>{{ t(card.description, card.descriptionEn) }}</small>
              </span>
            </span>
          </a>
        </template>
      </div>
    </div>
  </div>
</template>
