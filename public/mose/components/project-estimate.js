(() => {
  const tag = 'motion-project-estimate';
  if (customElements.get(tag)) return;
  // Mose current design (audit batch5, 2026-12-27): a frosted glass card
  // over a golden mountain photo — "Project estimate", a big percent, a
  // check ring, "8 days · $3,600" and a slider. Dragging the slider changes
  // days/budget/percent; the check ring toggles the confirmed state.
  // Natural size 445x289.
  class El extends HTMLElement {
    static observedAttributes = ['daily'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; this._raf = 0; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; cancelAnimationFrame(this._raf); }
    emit(d) { this.dispatchEvent(new CustomEvent('estimate-change', { bubbles: true, composed: true, detail: d })); }
    mount() {
      const root = this.shadowRoot;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const daily = Math.min(9999, Math.max(1, parseFloat(this.getAttribute('daily')) || 450));
      const MIN = 2, MAX = 20;
      let days = 8, confirmed = true, shownPct = 100;
      root.innerHTML = `<style>
:host{display:block;width:min(445px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,sans-serif;color:#fff;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/445)}
*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
.surface{position:relative;width:calc(445*var(--u));height:calc(289*var(--u));border-radius:calc(24*var(--u));overflow:hidden;background:#7a6a55}
.surface>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:sepia(.62) saturate(1.38) brightness(1.07) contrast(.95)}
.surface::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(90,70,40,.06),rgba(60,45,30,.18))}
.glass{position:absolute;z-index:1;left:calc(52*var(--u));top:calc(36*var(--u));width:calc(308*var(--u));padding:calc(22*var(--u)) calc(24*var(--u)) calc(20*var(--u));border-radius:calc(20*var(--u));
 background:linear-gradient(150deg,rgba(255,255,255,.34),rgba(255,255,255,.14));backdrop-filter:blur(calc(14*var(--u))) saturate(1.2);
 box-shadow:inset 0 0 0 1px rgba(255,255,255,.4),0 calc(18*var(--u)) calc(40*var(--u)) rgba(50,38,20,.28)}
.label{font-size:calc(13.5*var(--u));font-weight:560;opacity:.92}
.mid{display:flex;align-items:center;justify-content:space-between;margin-top:calc(10*var(--u))}
.pct{font-size:calc(37*var(--u));font-weight:680;letter-spacing:-.02em;line-height:1;font-variant-numeric:tabular-nums;text-shadow:0 1px 10px rgba(60,45,25,.25)}
.pct small{font-size:calc(19*var(--u));font-weight:600;opacity:.85}
.check{width:calc(56*var(--u));height:calc(56*var(--u));border-radius:50%;display:grid;place-items:center;color:#fff;border:calc(2.4*var(--u)) solid rgba(255,255,255,.92);transition:background .35s,color .35s,transform 300ms cubic-bezier(.25,1.35,.35,1)}
.check:hover{transform:scale(1.07)}.check:active{transform:scale(.93)}
.check.on{background:#fff;color:#5c7a3a}
.check svg{width:calc(26*var(--u));height:calc(26*var(--u))}
.check path{stroke-dasharray:30;stroke-dashoffset:0;transition:stroke-dashoffset .45s ease .05s}
.check:not(.on) path{stroke-dashoffset:30}
.meta{margin-top:calc(16*var(--u));font-size:calc(14.5*var(--u));font-weight:560;font-variant-numeric:tabular-nums;text-shadow:0 1px 8px rgba(60,45,25,.3)}
.slider{position:relative;margin-top:calc(12*var(--u));height:calc(26*var(--u));touch-action:none;cursor:pointer}
.track{position:absolute;left:0;right:0;top:50%;height:calc(3.5*var(--u));transform:translateY(-50%);border-radius:99px;background:rgba(255,255,255,.38)}
.fill{position:absolute;left:0;top:50%;height:calc(3.5*var(--u));transform:translateY(-50%);border-radius:99px;background:#fff}
.knob{position:absolute;top:50%;width:calc(17*var(--u));height:calc(17*var(--u));border-radius:50%;background:#fff;transform:translate(-50%,-50%);box-shadow:0 calc(3*var(--u)) calc(10*var(--u)) rgba(50,38,20,.4);transition:transform 220ms cubic-bezier(.25,1.35,.35,1)}
.slider:hover .knob,.slider.drag .knob{transform:translate(-50%,-50%) scale(1.22)}
.slider:focus{outline:none}.slider:focus-visible{outline:2px solid #fff;outline-offset:4px;border-radius:99px}
.check:focus{outline:none}.check:focus-visible{outline:2px solid #fff;outline-offset:3px}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01ms!important}}
</style>
<div class="surface">
  <img src="/mose/media/alpine.webp" alt="">
  <div class="glass">
    <div class="label">Project estimate</div>
    <div class="mid">
      <div class="pct"><span class="pct-num">100</span><small>%</small></div>
      <button class="check on" aria-pressed="true" aria-label="Confirm estimate">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4.5 12.5 5 5L19.5 6.5"/></svg>
      </button>
    </div>
    <div class="meta"></div>
    <div class="slider" role="slider" tabindex="0" aria-label="Project days" aria-valuemin="${MIN}" aria-valuemax="${MAX}" aria-valuenow="${days}">
      <div class="track"></div><div class="fill"></div><div class="knob"></div>
    </div>
  </div>
</div>`;
      const $ = s => root.querySelector(s);
      const pctNum = $('.pct-num'), meta = $('.meta'), slider = $('.slider'),
        fill = $('.fill'), knob = $('.knob'), check = $('.check');
      const pctOf = d => Math.min(100, Math.round(d / 8 * 100));
      const render = (animatePct = true) => {
        const p = (days - MIN) / (MAX - MIN);
        fill.style.width = `${p * 100}%`;
        knob.style.left = `${p * 100}%`;
        slider.setAttribute('aria-valuenow', String(days));
        meta.textContent = `${days} days · $${(days * daily).toLocaleString('en-US')}`;
        const target = pctOf(days);
        cancelAnimationFrame(this._raf);
        if (!animatePct || reduced) { shownPct = target; pctNum.textContent = target; return; }
        const from = shownPct, t0 = performance.now();
        const tick = now => {
          const k = Math.min(1, (now - t0) / 380), e = 1 - Math.pow(1 - k, 3);
          shownPct = Math.round(from + (target - from) * e);
          pctNum.textContent = shownPct;
          if (k < 1) this._raf = requestAnimationFrame(tick);
        };
        this._raf = requestAnimationFrame(tick);
      };
      const setDays = (d, emitIt = true) => {
        d = Math.min(MAX, Math.max(MIN, Math.round(d)));
        if (d === days) { render(false); return; }
        days = d; render();
        if (emitIt) this.emit({ services: [], days, budget: days * daily, percent: pctOf(days), confirmed });
      };
      let drag = false;
      const fromEvent = e => {
        const r = slider.getBoundingClientRect();
        setDays(MIN + (e.clientX - r.left) / r.width * (MAX - MIN));
      };
      const down = e => {
        if (e.button !== undefined && e.button !== 0) return;
        drag = true; slider.classList.add('drag');
        slider.setPointerCapture(e.pointerId); fromEvent(e);
      };
      const move = e => { if (drag) fromEvent(e); };
      const up = () => { drag = false; slider.classList.remove('drag'); };
      const key = e => {
        const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
        if (d) { e.preventDefault(); setDays(days + d); }
      };
      slider.addEventListener('pointerdown', down);
      slider.addEventListener('pointermove', move);
      slider.addEventListener('pointerup', up);
      slider.addEventListener('pointercancel', up);
      slider.addEventListener('keydown', key);
      const toggle = () => {
        confirmed = !confirmed;
        check.classList.toggle('on', confirmed);
        check.setAttribute('aria-pressed', String(confirmed));
        this.emit({ services: [], days, budget: days * daily, percent: pctOf(days), confirmed });
      };
      check.addEventListener('click', toggle);
      this._cl.push(() => {
        slider.removeEventListener('pointerdown', down);
        slider.removeEventListener('pointermove', move);
        slider.removeEventListener('pointerup', up);
        slider.removeEventListener('pointercancel', up);
        slider.removeEventListener('keydown', key);
        check.removeEventListener('click', toggle);
      });
      render(false);
    }
  }
  customElements.define(tag, El);
})();
