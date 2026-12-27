(() => {
  const tag = 'motion-vapor-bloom-v2';
  if (customElements.get(tag)) return;
  // Measured on mose.lol Vapor Bloom (2026-12-27): 470x305 design, rotating
  // gradient backdrop (17s), two fan cards (-7/+7deg rest, -17/+17 hover),
  // 22x6 dot matrix recoloring column by column (55ms stagger) on scan.
  const COLS = 22, ROWS = 6;
  // Segment colors per column band, before / after a scan clears 26.4 GB.
  const bands = [
    { n: 4, before: '#8b5cf6', after: '#f0a6e8' },
    { n: 5, before: '#2dd4bf', after: '#7ef0e6' },
    { n: 4, before: '#4f83e3', after: '#7ef0e6' },
    { n: 4, before: '#e58aa5', after: '#a5f3fc' },
    { n: 2, before: '#e0653a', after: '#ffffff' },
    { n: 3, before: '#e0653a', after: '#ffffff' }
  ];
  const colColor = [];
  bands.forEach(b => { for (let i = 0; i < b.n; i++) colColor.push(b); });
  class El extends HTMLElement {
    static observedAttributes = ['label'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; this._state = 'idle'; this._raf = 0; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; cancelAnimationFrame(this._raf); }
    emit(d) { this.dispatchEvent(new CustomEvent('motion-change', { bubbles: true, composed: true, detail: d })); }
    mount() {
      const root = this.shadowRoot;
      const dots = Array.from({ length: COLS }, (_, c) =>
        `<div class="col" style="--d:${c * 55}ms">${'<i></i>'.repeat(ROWS)}</div>`).join('');
      root.innerHTML = `<style>
:host{display:block;width:min(470px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,sans-serif;color:#fff;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/470)}
*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0}
.surface{position:relative;width:calc(470*var(--u));height:calc(305*var(--u));border-radius:calc(26*var(--u));overflow:hidden;background:#8b93f8}
.surface::before{content:"";position:absolute;left:50%;top:50%;width:calc(760*var(--u));height:calc(760*var(--u));
 transform:translate(-50%,-50%);border-radius:50%;filter:blur(calc(46*var(--u))) saturate(1.15);
 background:conic-gradient(from 210deg,#a5f3fc,#f0abfc 22%,#818cf8 45%,#4f46e5 62%,#7dd3fc 82%,#a5f3fc);
 animation:spin 17s linear infinite}
@keyframes spin{to{transform:translate(-50%,-50%) rotate(360deg)}}
.art{position:absolute;left:50%;top:50%;width:calc(300*var(--u));height:calc(202*var(--u));border-radius:calc(20*var(--u));
 transition:transform 620ms cubic-bezier(0.18,1.28,0.31,1)}
.art.a{background:linear-gradient(150deg,#ffffff,#e8eaf6);transform:translate(-50%,-50%) rotate(-7deg)}
.art.b{background:linear-gradient(150deg,#b9c6f5,#93a5ec);transform:translate(-50%,-50%) rotate(7deg)}
.surface:hover .art.a,.surface:focus-within .art.a{transform:translate(-50%,-50%) rotate(-17deg)}
.surface:hover .art.b,.surface:focus-within .art.b{transform:translate(-50%,-50%) rotate(17deg)}
.card{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(300*var(--u));height:calc(202*var(--u));
 border-radius:calc(20*var(--u));background:#17181d;color:#fff;text-align:left;
 padding:calc(26*var(--u)) calc(24*var(--u));display:flex;flex-direction:column;
 box-shadow:0 calc(24*var(--u)) calc(48*var(--u)) rgba(30,27,90,.35);
 transition:scale 280ms cubic-bezier(0.18,1.37,0.31,1)}
.card:active{scale:.955}
.num{font-size:calc(27*var(--u));font-weight:650;letter-spacing:-.02em;line-height:1.15;font-variant-numeric:tabular-nums}
.dots{margin-top:auto;display:flex;gap:calc(3.4*var(--u))}
.col{display:flex;flex-direction:column;gap:calc(3.6*var(--u));flex:1}
.col i{display:block;height:calc(3.6*var(--u));border-radius:99px;background:var(--c);opacity:.8;
 transition:background 420ms ease var(--d),opacity 420ms ease var(--d)}
.surface.done .col i{opacity:1}
.sub{margin-top:calc(14*var(--u));font-size:calc(13.5*var(--u));font-weight:480;opacity:.62;transition:opacity 300ms ease}
.surface.busy .num{opacity:.55;filter:blur(calc(5*var(--u)))}
.surface.busy .sub{opacity:.55;filter:blur(calc(3.5*var(--u)))}
.num,.sub{transition:opacity 420ms ease,filter 420ms ease}
button:focus{outline:none}button:focus-visible{outline:2px solid #fff;outline-offset:3px}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01ms!important;animation-duration:.01ms!important}}
</style>
<div class="surface">
  <div class="art a"></div><div class="art b"></div>
  <button class="card" aria-label="Scan storage">
    <div class="num">357.8 GB</div>
    <div class="dots">${dots}</div>
    <div class="sub">Scan storage &#8599;</div>
  </button>
</div>`;
      const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
      const surface = $('.surface'), card = $('.card'), num = $('.num'), sub = $('.sub'), cols = $$('.col');
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const paint = after => cols.forEach((col, c) =>
        col.style.setProperty('--c', after ? colColor[c].after : colColor[c].before));
      paint(false);
      const FROM = 357.8, TO = 331.4, DUR = 2600; // long enough that the blurred Scanning mid-state is actually seen (batch5)
      const scan = () => {
        if (this._state === 'scanning') return;
        if (this._state === 'done') { // reset
          this._state = 'idle';
          surface.classList.remove('done');
          paint(false);
          num.textContent = `${FROM.toFixed(1)} GB`;
          sub.innerHTML = 'Scan storage &#8599;';
          card.setAttribute('aria-label', 'Scan storage');
          this.emit({ value: 'idle', label: 'Scan storage', gb: FROM });
          return;
        }
        this._state = 'scanning';
        surface.classList.add('busy');
        sub.textContent = 'Scanning…';
        // Dots recolor column by column (55ms stagger via --d); number counts down with them.
        surface.classList.add('done');
        paint(true);
        const t0 = performance.now();
        const tick = now => {
          const p = reduced ? 1 : Math.min(1, (now - t0) / DUR);
          // Mose mid-state: number still reads 357.8 GB, blurred, while the
          // dots recolor; the countdown runs in the back half of the scan.
          const cp = Math.min(1, Math.max(0, (p - .42) / .58));
          const eased = 1 - Math.pow(1 - cp, 3);
          num.textContent = `${(FROM + (TO - FROM) * eased).toFixed(1)} GB`;
          if (p < 1) { this._raf = requestAnimationFrame(tick); return; }
          this._state = 'done';
          surface.classList.remove('busy');
          num.textContent = `${TO.toFixed(1)} GB`;
          sub.textContent = '26.4 GB cleared · Reset';
          card.setAttribute('aria-label', 'Reset storage scan');
          this.emit({ value: 'done', label: '26.4 GB cleared', gb: TO, cleared: 26.4 });
        };
        this._raf = requestAnimationFrame(tick);
      };
      card.addEventListener('click', scan);
      this._cl.push(() => card.removeEventListener('click', scan));
    }
  }
  customElements.define(tag, El);
})();
