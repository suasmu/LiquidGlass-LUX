(() => {
  const tag = 'motion-color-pour';
  if (customElements.get(tag)) return;
  // Desk light card: colour-temperature gradient slider + brightness slider,
  // each with a white pill thumb carrying its value. Sun toggles the lamp.
  class El extends HTMLElement {
    static observedAttributes = ['ratio', 'kelvin'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; }
    attributeChangedCallback(n, a, b) { if (this.isConnected && a !== b && this._ready) this.mount(); }
    emit(d) {
      this.dispatchEvent(new CustomEvent('color-change', { bubbles: true, composed: true, detail: d }));
      this.dispatchEvent(new CustomEvent('motion-change', { bubbles: true, composed: true, detail: d }));
    }
    mount() {
      this._cl.forEach(f => f()); this._cl = [];
      this._ready = true;
      const root = this.shadowRoot;
      root.innerHTML = `<style>
:host{display:block;width:min(262px,100%);font:500 15px/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
*{box-sizing:border-box}button{font:inherit}
.card{background:#1d1e20;border-radius:21px;padding:12px 14px 13px;box-shadow:0 24px 48px rgba(24,26,34,.35),inset 0 1px 0 rgba(255,255,255,.09);transition:box-shadow .35s}
.head{display:flex;align-items:center;justify-content:space-between;margin:0 2px 9px;color:#f4f4f5;font-size:15.5px;font-weight:560}
.sun{width:30px;height:30px;border:0;border-radius:50%;background:none;color:#b7e26b;display:grid;place-items:center;cursor:pointer;transition:color .25s,scale .18s}
.sun svg{width:19px;height:19px}
.sun:hover{scale:1.12}.sun:active{scale:.92}
.sun:focus-visible{outline:2px solid #b7e26b;outline-offset:2px}
.off .sun{color:#6d6f74}
.slider{position:relative;height:37px;border-radius:99px;touch-action:none;cursor:pointer;outline:none;transition:opacity .3s,filter .3s}
.slider + .slider{margin-top:9px}
.slider:focus-visible{box-shadow:0 0 0 2px #1d1e20,0 0 0 4px #8fb7ff}
.temp{background:linear-gradient(90deg,#7aa5ff 0%,#c9d8ff 30%,#fff3e0 55%,#ffc98a 78%,#ff9a3d 100%)}
.bright{background:#3a3b3e;overflow:hidden}
.bright .fill{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#8f9094,#c9c9cc);border-radius:99px}
.thumb{position:absolute;top:50%;translate:-50% -50%;min-width:60px;height:27px;padding:0 12px;border-radius:99px;background:#fff;color:#26272a;display:grid;place-items:center;font-size:13px;font-weight:560;font-variant-numeric:tabular-nums;box-shadow:0 4px 12px rgba(0,0,0,.35);pointer-events:none;white-space:nowrap;transition:scale .18s}
.slider:active .thumb{scale:1.07}
.off .slider{opacity:.38;filter:grayscale(.7)}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style>
<div class="card">
  <div class="head"><span>Desk light</span>
    <button class="sun" type="button" aria-label="Toggle desk light" aria-pressed="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>
  </div>
  <div class="slider temp" role="slider" tabindex="0" aria-label="Colour temperature" aria-valuemin="2200" aria-valuemax="6500"><div class="thumb"></div></div>
  <div class="slider bright" role="slider" tabindex="0" aria-label="Brightness" aria-valuemin="0" aria-valuemax="100"><div class="fill"></div><div class="thumb"></div></div>
</div>`;
      const $ = s => root.querySelector(s);
      const card = $('.card'), sun = $('.sun');
      let kelvin = Math.min(6500, Math.max(2200, Number(this.getAttribute('kelvin')) || 3710));
      let bright = 75; // current design always opens at 75% (ratio is emitted, not initial)
      let onLamp = true;
      const tempEl = $('.temp'), brightEl = $('.bright');
      const glow = () => {
        // Warm/cool tint cast by the lamp, scaled by brightness.
        const t = (kelvin - 2200) / 4300;
        const r = Math.round(255 - t * 90), g = Math.round(170 + t * 40), b = Math.round(80 + t * 175);
        const a = onLamp ? (bright / 100) * .5 : 0;
        card.style.boxShadow = `0 24px 54px rgba(${r},${g},${b},${a}),0 18px 40px rgba(24,26,34,.35),inset 0 1px 0 rgba(255,255,255,.09)`;
      };
      const render = () => {
        const tp = (kelvin - 2200) / 4300;
        const tt = tempEl.querySelector('.thumb');
        tt.style.left = `calc(${tp * 100}% + ${(0.5 - tp) * 62}px)`;
        tt.textContent = Math.round(kelvin / 10) * 10 + ' K';
        tempEl.setAttribute('aria-valuenow', String(Math.round(kelvin)));
        tempEl.setAttribute('aria-valuetext', Math.round(kelvin) + ' kelvin');
        const bt = brightEl.querySelector('.thumb');
        bt.style.left = `calc(${bright}% + ${(0.5 - bright / 100) * 52}px)`;
        bt.textContent = Math.round(bright) + '%';
        brightEl.querySelector('.fill').style.width = bright + '%';
        brightEl.setAttribute('aria-valuenow', String(Math.round(bright)));
        glow();
      };
      const fire = () => this.emit({ kelvin: Math.round(kelvin), brightness: Math.round(bright), ratio: Math.round(bright), on: onLamp });
      const bind = (el, set, step) => {
        const fromEvent = e => {
          const r = el.getBoundingClientRect();
          return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        };
        let dragging = false;
        const down = e => { dragging = true; el.setPointerCapture(e.pointerId); set(fromEvent(e)); render(); fire(); };
        const move = e => { if (dragging) { set(fromEvent(e)); render(); fire(); } };
        const up = () => { dragging = false; };
        const key = e => {
          const d = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step }[e.key];
          if (!d) return;
          e.preventDefault(); set(null, d); render(); fire();
        };
        el.addEventListener('pointerdown', down);
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerup', up);
        el.addEventListener('pointercancel', up);
        el.addEventListener('keydown', key);
        this._cl.push(() => {
          el.removeEventListener('pointerdown', down);
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerup', up);
          el.removeEventListener('pointercancel', up);
          el.removeEventListener('keydown', key);
        });
      };
      bind(tempEl, (p, d) => { kelvin = p === null ? Math.min(6500, Math.max(2200, kelvin + d)) : 2200 + p * 4300; }, 100);
      bind(brightEl, (p, d) => { bright = p === null ? Math.min(100, Math.max(0, bright + d)) : p * 100; }, 5);
      const toggle = () => {
        onLamp = !onLamp;
        card.classList.toggle('off', !onLamp);
        sun.setAttribute('aria-pressed', String(onLamp));
        render(); fire();
      };
      sun.addEventListener('click', toggle);
      this._cl.push(() => sun.removeEventListener('click', toggle));
      render();
    }
  }
  customElements.define(tag, El);
})();
