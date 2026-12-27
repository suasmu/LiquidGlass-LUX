(() => {
  const tag = 'motion-mose-footer';
  if (customElements.get(tag)) return;
  // Mose current design (audit batch4, 2026-12-27): a full-bleed blue footer.
  // The handwritten wordmark letters bounce in one by one, eight glossy
  // gummies ring it (drag one and it springs back with decay; click to
  // squash-bounce), and three link columns sit at the bottom.
  const GUMMIES = [
    // kind, label, left%, top%, size(design px), colors [light, main, deep], rotate
    ['donut', 'Ring', 19, 6, 74, ['#7dffd8', '#00c896', '#00795e'], -8],
    ['star', 'Star', 43, 5, 84, ['#ffd76a', '#ff9d00', '#c96a00'], 12],
    ['clover', 'Clover', 60, 10, 88, ['#b6ff7a', '#4ecb1f', '#2b8a08'], 8],
    ['flower', 'Flower', 4, 24, 104, ['#ff8a9a', '#e8002d', '#9c0020'], -6],
    ['heart', 'Heart', 66, 44, 104, ['#ff9ecf', '#ff2e88', '#c4005c'], 10],
    ['butterfly', 'Butterfly', 5, 56, 96, ['#f59aff', '#c400e8', '#7d009c'], -12],
    ['grapes', 'Grapes', 21, 62, 72, ['#8ad4ff', '#0090e8', '#005c9c'], 0],
    ['moon', 'Moon', 52, 57, 82, ['#ffe98a', '#ffc400', '#c98f00'], -14]
  ];
  const shape = (kind, uid) => {
    const p = {
      donut: '<circle cx="50" cy="50" r="38"/><circle cx="50" cy="50" r="15" fill="var(--bg)"/>',
      star: '<path d="M50 4 L62 36 L96 38 L69 59 L78 93 L50 73 L22 93 L31 59 L4 38 L38 36 Z"/>',
      clover: '<circle cx="35" cy="34" r="21"/><circle cx="65" cy="34" r="21"/><circle cx="35" cy="64" r="21"/><circle cx="65" cy="64" r="21"/><path d="M52 66 Q60 86 74 94 L66 99 Q52 88 47 70Z"/>',
      flower: '<circle cx="50" cy="26" r="20"/><circle cx="73" cy="43" r="20"/><circle cx="64" cy="70" r="20"/><circle cx="36" cy="70" r="20"/><circle cx="27" cy="43" r="20"/><circle cx="50" cy="49" r="15"/>',
      heart: '<path d="M50 88 C18 62 8 44 8 29 C8 14 19 6 31 6 C41 6 48 12 50 19 C52 12 59 6 69 6 C81 6 92 14 92 29 C92 44 82 62 50 88Z"/>',
      butterfly: '<ellipse cx="28" cy="34" rx="24" ry="19" transform="rotate(-28 28 34)"/><ellipse cx="72" cy="34" rx="24" ry="19" transform="rotate(28 72 34)"/><ellipse cx="30" cy="68" rx="20" ry="16" transform="rotate(24 30 68)"/><ellipse cx="70" cy="68" rx="20" ry="16" transform="rotate(-24 70 68)"/><rect x="46" y="24" width="8" height="52" rx="4"/>',
      grapes: '<circle cx="38" cy="30" r="15"/><circle cx="62" cy="30" r="15"/><circle cx="26" cy="52" r="15"/><circle cx="50" cy="52" r="15"/><circle cx="74" cy="52" r="15"/><circle cx="38" cy="74" r="15"/><circle cx="62" cy="74" r="15"/><circle cx="50" cy="92" r="13"/>',
      moon: '<path d="M66 6 A44 44 0 1 0 94 66 A35 35 0 1 1 66 6Z"/>'
    }[kind];
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="g${uid}" cx="35%" cy="28%" r="85%"><stop offset="0%" stop-color="var(--l)"/><stop offset="55%" stop-color="var(--m)"/><stop offset="100%" stop-color="var(--d)"/></radialGradient></defs><g fill="url(#g${uid})">${p}</g><ellipse cx="34" cy="26" rx="17" ry="9" fill="#fff" opacity=".55" transform="rotate(-24 34 26)"/></svg>`;
  };
  class El extends HTMLElement {
    static observedAttributes = ['value'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; this._raf = 0; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; cancelAnimationFrame(this._raf); }
    emit(d) { this.dispatchEvent(new CustomEvent('mose-footer-change', { bubbles: true, composed: true, detail: d })); }
    mount() {
      const root = this.shadowRoot;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      root.innerHTML = `<style>
:host{display:block;width:min(760px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,sans-serif;color:#fff;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/760);--bg:#5269ef}
*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
.surface{position:relative;width:calc(760*var(--u));height:calc(626*var(--u));overflow:hidden;background:linear-gradient(165deg,#5d74f2,#4a5fe8 60%,#4256dd)}
.word{position:absolute;left:0;right:0;top:calc(150*var(--u));text-align:center;font-family:"Brush Script MT","Snell Roundhand","Apple Chancery","Segoe Script",cursive;font-style:italic;font-weight:700;font-size:calc(252*var(--u));line-height:1;letter-spacing:.01em;text-shadow:0 calc(10*var(--u)) calc(30*var(--u)) rgba(20,30,110,.28);user-select:none}
.word span{display:inline-block}
.gummy{position:absolute;padding:0;touch-action:none;user-select:none;-webkit-user-select:none;filter:drop-shadow(0 calc(10*var(--u)) calc(14*var(--u)) rgba(20,30,110,.3));will-change:transform}
.gummy svg{display:block;width:100%;height:100%}
.gummy:focus{outline:none}.gummy:focus-visible{outline:2px solid #fff;outline-offset:3px;border-radius:50%}
.cols{position:absolute;left:0;right:0;bottom:calc(34*var(--u));display:grid;grid-template-columns:1fr 1fr 1fr;text-align:center}
.col h4{margin:0 auto calc(14*var(--u));display:inline-block;font-size:calc(14*var(--u));font-weight:560;padding:calc(7*var(--u)) calc(18*var(--u));border:1.5px solid rgba(255,255,255,.75);border-radius:99px}
.col button{display:block;margin:calc(9*var(--u)) auto 0;font-size:calc(16*var(--u));font-weight:480;opacity:.95;padding:calc(2*var(--u)) calc(8*var(--u));border-radius:8px;transition:opacity .2s,transform .2s}
.col button:hover{opacity:1;transform:translateY(-1px)}
.col button:focus{outline:none}.col button:focus-visible{outline:2px solid #fff}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01ms!important}}
</style>
<div class="surface">
  <div class="word" aria-label="Mose">${'Mose'.split('').map(c => `<span aria-hidden="true">${c}</span>`).join('')}</div>
  ${GUMMIES.map(([kind, label, x, y, s, [l, m, d], r], i) =>
    `<button class="gummy" data-i="${i}" aria-label="${label} gummy" style="left:${x}%;top:${y}%;width:calc(${s}*var(--u));height:calc(${s}*var(--u));--l:${l};--m:${m};--d:${d};transform:rotate(${r}deg)">${shape(kind, i)}</button>`).join('')}
  <div class="cols">
    <div class="col"><h4>Explore</h4><button data-link="components">组件库</button><button data-link="favorites">收藏夹</button></div>
    <div class="col"><h4>Community</h4><button data-link="github">GitHub ↗</button><button data-link="request">请求组件</button></div>
    <div class="col"><h4>About</h4><button data-link="privacy">隐私政策</button><button data-link="top">回到顶部 ↑</button></div>
  </div>
</div>`;
      const $$ = s => [...root.querySelectorAll(s)];
      const letters = $$('.word span');
      const bounceIn = () => {
        if (reduced) return;
        letters.forEach((el, i) => el.animate([
          { transform: 'translateY(-46px) scale(.7)', opacity: 0 },
          { transform: 'translateY(10px) scale(1.04)', opacity: 1, offset: .62 },
          { transform: 'translateY(-4px) scale(.99)', offset: .82 },
          { transform: 'none', opacity: 1 }
        ], { duration: 680, delay: i * 110, easing: 'cubic-bezier(.25,.9,.3,1)', fill: 'backwards' }));
        $$('.gummy').forEach((el, i) => {
          const base = el.style.transform;
          el.animate([
            { transform: `${base} scale(0)`, opacity: 0 },
            { transform: `${base} scale(1.18)`, opacity: 1, offset: .6 },
            { transform: `${base} scale(.94)`, offset: .8 },
            { transform: base, opacity: 1 }
          ], { duration: 620, delay: 260 + i * 70, easing: 'cubic-bezier(.25,.9,.3,1)', fill: 'backwards' });
        });
      };
      bounceIn();
      // Drag a gummy; on release it springs back with decaying oscillation.
      $$('.gummy').forEach(el => {
        const base = el.style.transform;
        let drag = null;
        const down = e => {
          if (e.button !== undefined && e.button !== 0) return;
          drag = { x: e.clientX, y: e.clientY, moved: false };
          el.setPointerCapture(e.pointerId);
          el.getAnimations().forEach(a => a.cancel());
        };
        const move = e => {
          if (!drag) return;
          const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
          if (Math.hypot(dx, dy) > 4) drag.moved = true;
          el.style.transform = `translate(${dx}px,${dy}px) ${base} scale(1.06)`;
        };
        const up = e => {
          if (!drag) return;
          const dx = e.clientX - drag.x, dy = e.clientY - drag.y, moved = drag.moved;
          drag = null;
          el.style.transform = base;
          if (reduced) return;
          if (!moved) { // click: squash bounce
            el.animate([
              { transform: `${base} scale(1,1)` },
              { transform: `${base} scale(1.22,.74)`, offset: .3 },
              { transform: `${base} scale(.88,1.16)`, offset: .55 },
              { transform: `${base} scale(1.05,.96)`, offset: .78 },
              { transform: base }
            ], { duration: 680, easing: 'cubic-bezier(.25,.9,.3,1)' });
          } else { // spring home
            const frames = [];
            for (let i = 0; i <= 10; i++) {
              const t = i / 10, k = Math.exp(-4.2 * t) * Math.cos(t * Math.PI * 3.2);
              frames.push({ transform: `translate(${dx * k}px,${dy * k}px) ${base}`, offset: t });
            }
            el.animate(frames, { duration: 760, easing: 'linear' });
          }
          const i = +el.dataset.i;
          this.emit({ value: i, index: i, label: GUMMIES[i][1] });
        };
        el.addEventListener('pointerdown', down);
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerup', up);
        el.addEventListener('pointercancel', up);
        this._cl.push(() => {
          el.removeEventListener('pointerdown', down);
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerup', up);
          el.removeEventListener('pointercancel', up);
        });
      });
      $$('.col button').forEach(b => {
        const on = () => {
          if (b.dataset.link === 'top') { bounceIn(); this.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); }
          this.emit({ value: b.dataset.link, label: b.textContent.trim() });
        };
        b.addEventListener('click', on);
        this._cl.push(() => b.removeEventListener('click', on));
      });
    }
  }
  customElements.define(tag, El);
})();
