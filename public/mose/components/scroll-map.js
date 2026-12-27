(() => {
  const tag = 'motion-scroll-map';
  if (customElements.get(tag)) return;
  // Mose current design (audit batch5, 2026-12-27): the reading minimap is
  // gone — this slug is now a heart-rate card. Glossy pink heart, big bpm
  // readout, Resting/Active/Peak pill, and a kinked slider line (54-154)
  // whose pink fill climbs to the knob. Dragging updates bpm, state and the
  // heart's pulse rate. Host 442x327, inner card ~392x210 centred in it.
  // Peak starts at 111 bpm.
  const MIN = 54, MAX = 154;
  class El extends HTMLElement {
    static observedAttributes = ['title'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; }
    emit(d) { this.dispatchEvent(new CustomEvent('reading-progress', { bubbles: true, composed: true, detail: d })); }
    mount() {
      const root = this.shadowRoot;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let bpm = 78;
      root.innerHTML = `<style>
:host{display:grid;place-items:center;width:min(442px,100%);aspect-ratio:442/327;container-type:inline-size;font-family:Inter,system-ui,-apple-system,sans-serif;color:#fff;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/442)}
*{box-sizing:border-box}
.card{position:relative;width:calc(392*var(--u));height:calc(210*var(--u));border-radius:calc(24*var(--u));overflow:hidden;background:radial-gradient(70% 90% at 16% 18%,#4a1226 0%,#1a0d14 52%,#0c0c10 100%);box-shadow:0 calc(22*var(--u)) calc(46*var(--u)) rgba(25,10,20,.35);padding:calc(20*var(--u)) calc(24*var(--u));display:flex;flex-direction:column}
.top{display:flex;align-items:center;gap:calc(14*var(--u))}
.heart{width:calc(64*var(--u));height:calc(64*var(--u));flex:none;filter:drop-shadow(0 calc(6*var(--u)) calc(14*var(--u)) rgba(255,60,120,.5));transform-origin:50% 55%}
.readout{display:flex;align-items:baseline;gap:calc(7*var(--u))}
.bpm{font-size:calc(38*var(--u));font-weight:700;letter-spacing:-.02em;line-height:1;font-variant-numeric:tabular-nums}
.unit{font-size:calc(15*var(--u));color:#c9a7b4;font-weight:540}
.state{margin-left:auto;font-size:calc(12.5*var(--u));font-weight:600;color:#ffb3c8;background:rgba(255,60,120,.16);border:1px solid rgba(255,110,160,.35);padding:calc(5*var(--u)) calc(12*var(--u));border-radius:99px;transition:background .3s,color .3s}
.slider{position:relative;margin-top:auto;height:calc(34*var(--u));touch-action:none;cursor:pointer}
.slider svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.knob{position:absolute;top:50%;width:calc(16*var(--u));height:calc(16*var(--u));border-radius:50%;background:#ff4d7e;border:calc(2.5*var(--u)) solid #ffd3e0;transform:translate(-50%,-50%);box-shadow:0 0 calc(14*var(--u)) rgba(255,77,126,.75);transition:transform 200ms cubic-bezier(.25,1.35,.35,1)}
.slider:hover .knob,.slider.drag .knob{transform:translate(-50%,-50%) scale(1.25)}
.ends{display:flex;justify-content:space-between;margin-top:calc(2*var(--u));font-size:calc(12.5*var(--u));color:#9c8a92;font-variant-numeric:tabular-nums}
.slider:focus{outline:none}.slider:focus-visible{outline:2px solid #ff4d7e;outline-offset:4px;border-radius:99px}
</style>
<div class="card">
  <div class="top">
    <svg class="heart" viewBox="0 0 24 24" aria-hidden="true">
      <defs><radialGradient id="hg" cx="35%" cy="28%" r="90%">
        <stop offset="0%" stop-color="#ffe3ee"/><stop offset="45%" stop-color="#ff7aa8"/>
        <stop offset="100%" stop-color="#e81e63"/>
      </radialGradient></defs>
      <path d="M12 21C5.5 16.6 2.8 13 2.8 9.4 2.8 6.2 5.2 4 8 4c1.7 0 3.2.9 4 2.4C12.8 4.9 14.3 4 16 4c2.8 0 5.2 2.2 5.2 5.4 0 3.6-2.7 7.2-9.2 11.6Z" fill="url(#hg)"/>
      <ellipse cx="8.2" cy="8" rx="2.6" ry="1.5" fill="#fff" opacity=".65" transform="rotate(-24 8.2 8)"/>
    </svg>
    <div class="readout"><span class="bpm">78</span><span class="unit">bpm</span></div>
    <span class="state">Resting</span>
  </div>
  <div class="slider" role="slider" tabindex="0" aria-label="Heart rate" aria-valuemin="${MIN}" aria-valuemax="${MAX}" aria-valuenow="${bpm}">
    <svg viewBox="0 0 390 34" preserveAspectRatio="none" aria-hidden="true">
      <path class="line-bg" d="" stroke="rgba(255,255,255,.28)" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path class="line-fg" d="" stroke="#ff4d7e" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    </svg>
    <div class="knob"></div>
  </div>
  <div class="ends"><span>${MIN}</span><span>${MAX}</span></div>
</div>`;
      const $ = s => root.querySelector(s);
      const bpmEl = $('.bpm'), stateEl = $('.state'), slider = $('.slider'),
        knob = $('.knob'), heart = $('.heart'), fg = $('.line-fg'), bg = $('.line-bg');
      const stateOf = b => b < 85 ? 'Resting' : b < 111 ? 'Active' : 'Peak';
      let pulse = null;
      const setPulse = () => {
        if (reduced) return;
        pulse?.cancel();
        const dur = 60000 / bpm;
        pulse = heart.animate([
          { transform: 'scale(1)' }, { transform: 'scale(1.16)', offset: .18 },
          { transform: 'scale(1.02)', offset: .34 }, { transform: 'scale(1.1)', offset: .5 },
          { transform: 'scale(1)' }
        ], { duration: dur, iterations: Infinity, easing: 'ease-out' });
      };
      const render = () => {
        const p = (bpm - MIN) / (MAX - MIN);
        bpmEl.textContent = bpm;
        stateEl.textContent = stateOf(bpm);
        slider.setAttribute('aria-valuenow', String(bpm));
        knob.style.left = `${p * 100}%`;
        // kinked line: flat at the left, climbs to the knob, settles right
        const kx = p * 390, ky = 17 - p * 9;
        bg.setAttribute('d', `M0 20 L${kx} ${ky} L390 14`);
        fg.setAttribute('d', `M0 20 L${kx} ${ky}`);
        setPulse();
      };
      const setBpm = (b, emitIt = true) => {
        b = Math.min(MAX, Math.max(MIN, Math.round(b)));
        if (b === bpm) { render(); return; }
        bpm = b; render();
        if (emitIt) this.emit({
          progress: Math.round((bpm - MIN) / (MAX - MIN) * 100),
          bpm, state: stateOf(bpm)
        });
      };
      let drag = false;
      const fromEvent = e => {
        const r = slider.getBoundingClientRect();
        setBpm(MIN + (e.clientX - r.left) / r.width * (MAX - MIN));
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
        if (d) { e.preventDefault(); setBpm(bpm + d * (e.shiftKey ? 5 : 1)); }
      };
      slider.addEventListener('pointerdown', down);
      slider.addEventListener('pointermove', move);
      slider.addEventListener('pointerup', up);
      slider.addEventListener('pointercancel', up);
      slider.addEventListener('keydown', key);
      this._cl.push(() => {
        slider.removeEventListener('pointerdown', down);
        slider.removeEventListener('pointermove', move);
        slider.removeEventListener('pointerup', up);
        slider.removeEventListener('pointercancel', up);
        slider.removeEventListener('keydown', key);
        pulse?.cancel();
      });
      render();
    }
  }
  customElements.define(tag, El);
})();
