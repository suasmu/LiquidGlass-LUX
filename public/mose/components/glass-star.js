(() => {
  const tag = 'motion-glass-star';
  if (customElements.get(tag)) return;
  // Mose 现版：等距视角牛皮纸盒，三段可撕的纸质封口带细碎毛边和橙色拉片；
  // 内有不同颜色的圆形和圆角方块角色，每个身体只有两只眼睛。
  // 自然尺寸即展开尺寸 860×632，SVG 随宿主宽度缩放，不硬缩放。
  const F = [430, 366], A = [-247, -141], B = [243, -141]; // 顶面：前角 + 两条边向量
  const pt = (u, v) => [F[0] + A[0] * u + B[0] * v, F[1] + A[1] * u + B[1] * v];
  const poly = pts => pts.map(p => p.map(n => Math.round(n * 10) / 10).join(',')).join(' ');
  const stripPoly = v0 => poly([pt(0, v0), pt(1, v0), pt(1, v0 + 1 / 3), pt(0, v0 + 1 / 3)]);
  const CHARACTERS = [
    { shape: 'circle', fill: '#5883ff', land: [305, 318] },
    { shape: 'square', fill: '#f3532d', land: [430, 292] },
    { shape: 'circle', fill: '#6654ec', land: [555, 318] }
  ];
  const character = (c, i) => `
    <g class="char" data-i="${i}" opacity="0">
      ${c.shape === 'circle'
        ? `<circle cx="0" cy="0" r="44" fill="${c.fill}"/>`
        : `<rect x="-43" y="-43" width="86" height="86" rx="25" fill="${c.fill}" transform="rotate(-6)"/>`}
      <ellipse cx="-16" cy="-24" rx="17" ry="10" fill="#ffffff" opacity=".32" transform="rotate(-24 -16 -24)"/>
      <ellipse cx="-14" cy="2" rx="5.5" ry="9" fill="#18191e"/>
      <ellipse cx="14" cy="2" rx="5.5" ry="9" fill="#18191e"/>
    </g>`;

  class GlassStar extends HTMLElement {
    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => this.setAttribute('data-mk-pointer', ''), true);
      this.addEventListener('keydown', e => { if (/^(Tab|Arrow|Home|End|Page)/.test(e.key)) keyboard(); }, true);
      this.addEventListener('blur', keyboard);
      const top = poly([pt(0, 0), pt(1, 0), pt(1, 1), pt(0, 1)]);
      const leftFace = poly([pt(1, 0), pt(0, 0), [430, 489], [183, 348]]);
      const rightFace = poly([pt(0, 0), pt(0, 1), [673, 348], [430, 489]]);
      root.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(100%,860px);container-type:inline-size;color:#18191e;color-scheme:light;
          font:500 14px/1.35 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",sans-serif;letter-spacing:0}
        *{box-sizing:border-box}
        .stage{position:relative;width:100%;aspect-ratio:860/632;cursor:grab;touch-action:none;user-select:none;-webkit-tap-highlight-color:transparent}
        .stage:active{cursor:grabbing}
        .stage:focus-visible{outline:2px solid #5883ff;outline-offset:4px;border-radius:4cqw}
        svg{display:block;width:100%;height:100%;overflow:visible}
        .strip,.tab,.char{will-change:transform,opacity}
        .char{transform-box:fill-box;transform-origin:50% 50%}
      </style>
      <div class="stage" role="button" tabindex="0"
        aria-label="从顶部拉片向左上拖动。短拖回弹，拉开后角色依抛物线跳出并落地回弹。每次也可点击撕开一条，全部打开后点击重置。">
        <svg viewBox="0 0 860 632" aria-hidden="true">
          <defs>
            <linearGradient id="top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#d8ae77"/><stop offset="1" stop-color="#c69a61"/>
            </linearGradient>
            <linearGradient id="left" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#c99f68"/><stop offset="1" stop-color="#b08654"/>
            </linearGradient>
            <linearGradient id="right" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#ab8250"/><stop offset="1" stop-color="#8d683f"/>
            </linearGradient>
            <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="n"/>
              <feColorMatrix in="n" type="matrix" values="0 0 0 0 .32  0 0 0 0 .22  0 0 0 0 .1  0 0 0 .5 0"/>
              <feComposite operator="in" in2="SourceGraphic"/></filter>
            <filter id="soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="16"/></filter>
            <clipPath id="boxclip">
              <polygon points="${top}"/><polygon points="${leftFace}"/><polygon points="${rightFace}"/>
            </clipPath>
          </defs>
          <ellipse cx="430" cy="494" rx="254" ry="27" fill="#3a2c1c" opacity=".11" filter="url(#soft)"/>
          <polygon points="${leftFace}" fill="url(#left)"/>
          <polygon points="${rightFace}" fill="url(#right)"/>
          <polygon points="${top}" fill="#86643c"/>
          <polygon class="slot" points="${top}" fill="#4a3319" opacity="0"/>
          ${[0, 1, 2].map(i => `<polygon class="strip" data-i="${i}" points="${stripPoly(i / 3)}" fill="url(#top)"/>`).join('')}
          ${[1 / 3, 2 / 3].map(v => {
            const [x1, y1] = pt(0, v), [x2, y2] = pt(1, v);
            return `<line class="tearline" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8a653c" stroke-width="2.4" stroke-dasharray="7 6" opacity=".75"/>`;
          }).join('')}
          <g clip-path="url(#boxclip)" opacity=".32"><rect x="160" y="70" width="540" height="440" filter="url(#grain)"/></g>
          <polyline points="${poly([pt(1, 0), pt(0, 0), pt(0, 1)])}" fill="none" stroke="#7d5a34" stroke-width="2" opacity=".45"/>
          ${CHARACTERS.map(character).join('')}
          <g class="tab">
            <rect x="-75" y="-42" width="150" height="84" fill="transparent"/>
            <rect x="-34" y="-17" width="68" height="34" rx="5" fill="#f97316"/>
          </g>
          <polygon class="hit" points="${poly([pt(1, 1), pt(0, 1), [673, 295], [430, 436], [183, 295], pt(1, 0)])}" fill="transparent"/>
        </svg>
      </div>`;
      this.stage = root.querySelector('.stage');
      this.strips = [...root.querySelectorAll('.strip')];
      this.tearlines = [...root.querySelectorAll('.tearline')];
      this.chars = [...root.querySelectorAll('.char')];
      this.tab = root.querySelector('.tab');
      this.slotEl = root.querySelector('.slot');
      this.reduced = matchMedia('(prefers-reduced-motion: reduce)');
      this.opened = 0; this.busy = false; this.drag = null;
      this.placeTab(0);
      this.stage.addEventListener('pointerdown', e => {
        if (!e.isPrimary || e.button !== 0 || this.busy) return;
        this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, progress: 0 };
        try { this.stage.setPointerCapture(e.pointerId); } catch {}
      });
      this.stage.addEventListener('pointermove', e => {
        const d = this.drag;
        if (!d || e.pointerId !== d.id || this.opened >= 3) return;
        const scale = 860 / (this.stage.clientWidth || 860);
        const dx = (e.clientX - d.x) * scale, dy = (e.clientY - d.y) * scale;
        // 沿封口向左上拉：投影到拉片方向
        d.progress = Math.max(0, Math.min(1, (-dx * .87 - dy * .5) / 250));
        this.applyPull(d.progress);
      });
      const release = e => {
        const d = this.drag;
        if (!d || e.pointerId !== d.id) return;
        this.drag = null;
        const moved = Math.hypot(e.clientX - d.x, e.clientY - d.y);
        if (this.opened >= 3) { if (moved < 8) this.reset(); return; }
        if (d.progress >= .42) this.tear();
        else if (moved < 8 && e.timeStamp - d.t < 500) this.tear(); // 点击撕开一条
        else this.rebound(d.progress);
      };
      this.stage.addEventListener('pointerup', release);
      this.stage.addEventListener('pointercancel', release);
      this.stage.addEventListener('keydown', e => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        if (this.busy) return;
        if (this.opened >= 3) this.reset(); else this.tear();
      });
    }
    tabPoint(i) { return pt(0, i / 3 + 1 / 6); }
    placeTab(i, progress = 0) {
      if (i >= 3) { this.tab.setAttribute('opacity', '0'); return; }
      const [x, y] = this.tabPoint(i);
      const pullX = A[0] * .55 * progress, pullY = A[1] * .55 * progress;
      this.tab.setAttribute('opacity', '1');
      this.tab.setAttribute('transform', `translate(${x + pullX} ${y + pullY + 8}) rotate(-30)`);
    }
    applyPull(progress) {
      const i = this.opened;
      if (i >= 3) return;
      const strip = this.strips[i];
      strip.style.transform = `translate(${A[0] * .55 * progress}px,${A[1] * .55 * progress}px) rotate(${-3 * progress}deg)`;
      strip.style.opacity = String(1 - progress * .25);
      this.slotEl.setAttribute('opacity', String(progress * .9));
      const c = CHARACTERS[i], [sx, sy] = pt(.5, i / 3 + 1 / 6);
      const char = this.chars[i];
      char.setAttribute('opacity', progress > .12 ? '1' : '0');
      char.setAttribute('transform', `translate(${sx} ${sy - progress * 46}) scale(${.35 + progress * .5})`);
      this.placeTab(i, progress);
    }
    rebound(from) {
      const strip = this.strips[this.opened];
      if (this.reduced.matches || from <= 0) { this.applyPull(0); this.chars[this.opened]?.setAttribute('opacity', '0'); return; }
      const start = performance.now();
      const step = now => {
        const t = Math.min(1, (now - start) / 380);
        const ease = 1 - Math.pow(1 - t, 3) + Math.sin(t * Math.PI) * .06 * (1 - t);
        this.applyPull(from * (1 - ease));
        if (t < 1) requestAnimationFrame(step);
        else { this.applyPull(0); this.chars[this.opened]?.setAttribute('opacity', '0'); strip.style.opacity = '1'; }
      };
      requestAnimationFrame(step);
    }
    tear() {
      const i = this.opened;
      if (i >= 3 || this.busy) return;
      this.busy = true;
      const strip = this.strips[i], char = this.chars[i], c = CHARACTERS[i];
      const [sx, sy] = pt(.5, i / 3 + 1 / 6);
      let finished = false;
      const done = () => { if (finished) return; finished = true; this.tab.getAnimations().forEach(a => a.cancel()); finish(); };
      const finish = () => {
        strip.style.opacity = '0'; strip.style.transform = '';
        char.setAttribute('opacity', '1');
        char.setAttribute('transform', `translate(${c.land[0]} ${c.land[1]})`);
        this.opened += 1; this.busy = false;
        this.slotEl.setAttribute('opacity', String(this.opened / 3 * .38));
        this.tearlines.forEach((line, j) => line.setAttribute('opacity', j < this.opened ? '0' : '.75'));
        this.placeTab(this.opened);
        this.stage.setAttribute('aria-label', this.opened >= 3
          ? '全部打开，点击重置。'
          : `已撕开 ${this.opened} 条，继续向左上拖动拉片，或点击撕开下一条。`);
        this.dispatchEvent(new CustomEvent('tear-change', {
          bubbles: true, composed: true, detail: { opened: this.opened, total: 3 }
        }));
      };
      if (this.reduced.matches) { finish(); return; }
      strip.animate([
        { transform: strip.style.transform || 'none', opacity: 1 },
        { transform: `translate(${A[0] * .95}px,${A[1] * .95 - 60}px) rotate(-14deg)`, opacity: 0 }
      ], { duration: 520, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'forwards' });
      this.tab.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, fill: 'forwards' });
      char.setAttribute('opacity', '1');
      char.setAttribute('transform', `translate(${sx} ${sy})`);
      const apexX = (sx + c.land[0]) / 2, apexY = Math.min(sy, c.land[1]) - 95;
      char.animate([
        { transform: `translate(${sx}px,${sy}px) scale(.45)`, offset: 0 },
        { transform: `translate(${apexX}px,${apexY}px) scale(1.04) rotate(${i % 2 ? 9 : -9}deg)`, offset: .52 },
        { transform: `translate(${c.land[0]}px,${c.land[1]}px) scale(1.14,.8)`, offset: .8 },
        { transform: `translate(${c.land[0]}px,${c.land[1] - 26}px) scale(.96,1.06)`, offset: .91 },
        { transform: `translate(${c.land[0]}px,${c.land[1]}px) scale(1)`, offset: 1 }
      ], { duration: 780, easing: 'cubic-bezier(.28,.72,.32,1)' }).onfinish = done;
      setTimeout(done, 950); // 动画帧被节流时兜底落位
    }
    reset() {
      if (this.busy) return;
      this.opened = 0;
      this.strips.forEach(s => { s.getAnimations().forEach(a => a.cancel()); s.style.opacity = '1'; s.style.transform = ''; });
      this.chars.forEach(c => c.setAttribute('opacity', '0'));
      this.tearlines.forEach(line => line.setAttribute('opacity', '.75'));
      this.slotEl.setAttribute('opacity', '0');
      this.placeTab(0);
      this.stage.setAttribute('aria-label',
        '从顶部拉片向左上拖动。短拖回弹，拉开后角色依抛物线跳出并落地回弹。每次也可点击撕开一条，全部打开后点击重置。');
      this.dispatchEvent(new CustomEvent('tear-change', {
        bubbles: true, composed: true, detail: { opened: 0, total: 3 }
      }));
    }
  }
  customElements.define(tag, GlassStar);
})();
