export interface CanvasEffect { slug: string; name: string; englishName: string; description: string; descriptionEn: string }
// All forty Canvas UI modules, listed on the standalone /canvas page.
// Each one renders live on a canvas (CanvasEffectStage.vue) and reacts
// to the pointer. Module names/descriptions written for this site.
export const canvasEffects: CanvasEffect[] = [
  { slug: "heatmap-reveal", name: "热力显影", englishName: "Heatmap Reveal", description: "加载时布局发热，热力烧开后露出内容。", descriptionEn: "The layout glows like heat while loading, then burns away." },
  { slug: "particle-select", name: "粒子选择", englishName: "Particle Select", description: "菜单由像素拼成，选完再倒回数值里。", descriptionEn: "A menu built from pixels that pours back into the value." },
  { slug: "chrome-object", name: "液态铬", englishName: "Chrome Object", description: "形体铸成液态铬，影棚反射在表面流动。", descriptionEn: "Cast in liquid chrome with rippling studio reflections." },
  { slug: "topographic-object", name: "等高线形体", englishName: "Topographic Object", description: "按等高步进画成测绘地图一样的轮廓线。", descriptionEn: "Contour lines at even height steps, like a survey map." },
  { slug: "wireframe-object", name: "线框形体", englishName: "Wireframe Object", description: "只留干净边线，隐藏线去掉，节点发光。", descriptionEn: "Clean edge lines with hidden lines removed and glowing nodes." },
  { slug: "ascii-sweep", name: "ASCII 扫光", englishName: "ASCII Sweep", description: "发光字符带扫过文字，换上下一面板。", descriptionEn: "A glowing band of characters sweeps in the next panel." },
  { slug: "ink-object", name: "水墨形体", englishName: "Ink Object", description: "粗糙墨笔触包裹形体，可拖动环绕。", descriptionEn: "Rough ink strokes wrap the form; drag to orbit." },
  { slug: "ascii-object", name: "ASCII 形体", englishName: "ASCII Object", description: "字符沿边缘拼出形体，可拖动环绕。", descriptionEn: "Characters follow the edges; drag to orbit." },
  { slug: "canvas", name: "画布纹理", englishName: "Canvas", description: "织物、亚麻或纸面质感，带一圈光标柔光。", descriptionEn: "Woven canvas or paper texture with a soft cursor light." },
  { slug: "decrypt-reveal", name: "解密显影", englishName: "Decrypt Reveal", description: "页面先是密文，在光标周围解码成真界面。", descriptionEn: "Cipher text decodes into the real UI around the cursor." },
  { slug: "displacement", name: "位移扭曲", englishName: "Displacement", description: "网格把页面推离光标，弯折处带色边与颗粒。", descriptionEn: "A grid warps the page from the cursor with color fringing." },
  { slug: "flame-wrap", name: "火焰描边", englishName: "Flame Wrap", description: "火边包裹元素，熔边、火花与热浪一起动。", descriptionEn: "A border of fire with molten edges and flying sparks." },
  { slug: "force-field", name: "力场护盾", englishName: "Force Field", description: "能量格栅框住页面，点击荡开冲击波。", descriptionEn: "An energy lattice frames the page; clicks send shockwaves." },
  { slug: "glyph-rain", name: "字形雨", englishName: "Glyph Rain", description: "字符流落过页面并照亮它，光标下更汹涌。", descriptionEn: "Streams of glyphs fall and light the page as they pass." },
  { slug: "liquid-object", name: "液体形体", englishName: "Liquid Object", description: "形体沉在液体后，光标下旋动并分光。", descriptionEn: "Behind liquid that swirls under the cursor and splits light." },
  { slug: "frost", name: "冰霜", englishName: "Frost", description: "冰面盖住页面，光标融开一片又慢慢冻回。", descriptionEn: "Ice covers the page; the cursor melts a patch that refreezes." },
  { slug: "glitch", name: "故障", englishName: "Glitch", description: "撕裂、色偏、像素拉伸一阵阵袭来又平息。", descriptionEn: "Tears, color splits and pixel stretch in bursts." },
  { slug: "hex-float", name: "六边浮砖", englishName: "Hex Float", description: "页面铺在光泽六边砖上，向光标倾斜抬起。", descriptionEn: "Glossy hex tiles lean back and lift toward the cursor." },
  { slug: "ripple", name: "涟漪", englishName: "Ripple", description: "点击荡开水波，像池面一样折射页面。", descriptionEn: "Clicks send water ripples that refract the page." },
  { slug: "asciify", name: "ASCII 拖尾", englishName: "Asciify", description: "彩色字符尾迹跟随光标，点击向外荡开。", descriptionEn: "A gradient glyph trail follows the cursor and ripples on click." },
  { slug: "bend", name: "折弯", englishName: "Bend", description: "滚动时页面上下像立方体的面一样折走。", descriptionEn: "Top and bottom fold away over hard edges as you scroll." },
  { slug: "blaze", name: "烈焰", englishName: "Blaze", description: "火光、烟雾与余烬从页面底部升起。", descriptionEn: "Firelight, lit smoke and embers rise from below." },
  { slug: "bubble", name: "气泡", englishName: "Bubble", description: "玻璃水滴拖着光标，融成团并折射下方。", descriptionEn: "A glassy droplet trails the cursor and refracts beneath it." },
  { slug: "cloth", name: "布料", englishName: "Cloth", description: "页面挂在织物上，抓起来折叠甩动再落回。", descriptionEn: "The page hangs on fabric; grab, fold and fling it." },
  { slug: "clouds", name: "云雾", englishName: "Clouds", description: "雾气漂移并柔化遮住处，光标移动时拨开。", descriptionEn: "Mist drifts and blurs; moving the cursor parts it." },
  { slug: "dithered-object", name: "抖动形体", englishName: "Dithered Object", description: "用 1-bit 抖动图案渲染形体，可拖动环绕。", descriptionEn: "Rendered through a 1-bit dither pattern; drag to orbit." },
  { slug: "droplets", name: "雨滴", englishName: "Droplets", description: "雨滴滑落屏幕折射页面，光标把它们抹开。", descriptionEn: "Raindrops run down and refract; the cursor wipes them aside." },
  { slug: "glass", name: "玻璃透镜", englishName: "Glass", description: "玻璃透镜跟随光标，折射页面并放大目标。", descriptionEn: "A glass lens follows the cursor, refracting and zooming." },
  { slug: "glass-object", name: "玻璃形体", englishName: "Glass Object", description: "形体变成实体玻璃，弯折并分开光线。", descriptionEn: "Turned into solid glass that bends and splits the light." },
  { slug: "grid", name: "网格波浪", englishName: "Grid", description: "页面切成 3D 砖块，绕光标层层波动。", descriptionEn: "3D tiles ripple in staggered waves around the cursor." },
  { slug: "laser", name: "激光", englishName: "Laser", description: "激光线藏起下方内容，滚动时把内容打印出来。", descriptionEn: "A laser beam prints content in as you scroll." },
  { slug: "liquid", name: "流体", englishName: "Liquid", description: "流体模拟拖着光标，在页面里旋动色彩。", descriptionEn: "A fluid simulation trails the cursor, swirling color." },
  { slug: "magnify", name: "放大镜", englishName: "Magnify", description: "扫描透镜在 HUD 准星里放大页面，点击荡波。", descriptionEn: "A scanner lens magnifies inside a HUD reticle." },
  { slug: "particle-object", name: "粒子形体", englishName: "Particle Object", description: "粒子拼成形体，被光标冲散再弹回。", descriptionEn: "Particles scatter from the cursor and spring back." },
  { slug: "particle-reveal", name: "粒子显影", englishName: "Particle Reveal", description: "页面碎成细粒子，在光标周围重组回真界面。", descriptionEn: "Fine particles merge back into the UI around the cursor." },
  { slug: "particle-scroll", name: "粒子滚动", englishName: "Particle Scroll", description: "线下内容碎成细沙，滚动时重新拼好。", descriptionEn: "Content below a line breaks into sand and reassembles." },
  { slug: "peel", name: "揭页", englishName: "Peel", description: "靠近边缘把页面揭起，露出第二层。", descriptionEn: "Hover near an edge to peel the page back." },
  { slug: "retro-dither", name: "复古抖动", englishName: "Retro Dither", description: "透镜跟随光标，把下方像素化成复古抖动。", descriptionEn: "A lens pixelates what is beneath into retro dither." },
  { slug: "shatter", name: "碎裂", englishName: "Shatter", description: "页面碎成 3D 玻璃片，抬起倾斜并折射。", descriptionEn: "3D glass shards lift, tilt and refract around the cursor." },
  { slug: "vhs", name: "录像带", englishName: "VHS", description: "旧录像带回放：抖动、磁头噪点与色渗。", descriptionEn: "Worn tape playback with wobble, noise and color bleed." },
]

export function canvasCode(effect: CanvasEffect) {
  return `<script setup lang="ts">
import CanvasEffectStage from './CanvasEffectStage.vue'
<\/script>

<template>
  <CanvasEffectStage slug="${effect.slug}" label="${effect.name}">
    <!-- 你的内容 -->
  </CanvasEffectStage>
</template>`
}

export function canvasPrompt(effect: CanvasEffect, english: boolean) {
  return english
    ? `Build a canvas effect called "${effect.englishName}": ${effect.descriptionEn} It should react to the pointer, run at 60fps, pause off-screen, and respect prefers-reduced-motion.`
    : `做一个名为「${effect.name}」的画布效果：${effect.description}要求跟随指针交互、60fps 流畅、离开视口暂停、尊重 prefers-reduced-motion。`
}

