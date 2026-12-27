(() => {
  const tag = 'motion-time-roller';
  if (customElements.get(tag)) return;
  // Mose current design (audit batch5, 2026-12-27): a black capsule stepper
  // "− 09:30 +" — each tap moves five minutes, holding repeats, dragging the
  // readout or scrolling over it steps too. Digits roll in the step
  // direction (430ms; step buttons transition 420ms). Horizontal drag is
  // guarded against accidental chained steps. Natural size 342x78.
  class El extends HTMLElement {
    static observedAttributes = ['hour', 'minute'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; }
    emit(d) { this.dispatchEvent(new CustomEvent('time-change', { bubbles: true, composed: true, detail: d })); }
    mount() {
      const root = this.shadowRoot;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const hour = Math.min(23, Math.max(0, parseInt(this.getAttribute('hour')) || 9));
      const minute = Math.floor(Math.min(59, Math.max(0, parseInt(this.getAttribute('minute')) || 30)) / 5) * 5;
      let total = hour * 60 + minute;
      root.innerHTML = `<style>
:host{display:block;width:min(342px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,sans-serif;color:#fff;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/342)}
*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
.capsule{width:calc(342*var(--u));height:calc(78*var(--u));border-radius:99px;background:linear-gradient(180deg,#26272c,#141518);display:flex;align-items:center;justify-content:space-between;padding:calc(9*var(--u));box-shadow:0 calc(18*var(--u)) calc(38*var(--u)) rgba(18,19,28,.35),inset 0 1px 0 rgba(255,255,255,.14)}
.step{width:calc(60*var(--u));height:calc(60*var(--u));border-radius:50%;background:radial-gradient(circle at 38% 30%,#3a3b42,#1d1e23 72%);display:grid;place-items:center;color:#e8e9ed;box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 calc(4*var(--u)) calc(12*var(--u)) rgba(0,0,0,.4);transition:transform 420ms cubic-bezier(.25,1.35,.35,1),background .2s;touch-action:none;user-select:none}
.step:hover{transform:scale(1.06)}
.step:active{transform:scale(.92)}
.step svg{width:calc(22*var(--u));height:calc(22*var(--u))}
.readout{flex:1;text-align:center;font-size:calc(34*var(--u));font-weight:600;letter-spacing:.01em;font-variant-numeric:tabular-nums;overflow:hidden;cursor:ew-resize;touch-action:none;user-select:none;-webkit-user-select:none;border-radius:99px}
.readout .digits{display:inline-block}
.step:focus,.readout:focus{outline:none}
.step:focus-visible,.readout:focus-visible{outline:2px solid #7aa7ff;outline-offset:3px}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01ms!important}}
</style>
<div class="capsule">
  <button class="step minus" aria-label="Five minutes earlier">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>
  </button>
  <div class="readout" tabindex="0" role="spinbutton" aria-label="Time" aria-valuetext="09:30"><span class="digits">09:30</span></div>
  <button class="step plus" aria-label="Five minutes later">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
  </button>
</div>`;
      const $ = s => root.querySelector(s);
      const readout = $('.readout'), digits = $('.digits');
      const fmt = t => `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
      const render = dir => {
        digits.textContent = fmt(total);
        readout.setAttribute('aria-valuetext', fmt(total));
        if (dir && !reduced) digits.animate([
          { transform: `translateY(${dir > 0 ? 14 : -14}px)`, opacity: 0 },
          { transform: 'none', opacity: 1 }
        ], { duration: 430, easing: 'cubic-bezier(.2,1.15,.3,1)' });
      };
      const step = dir => {
        total = ((total + dir * 5) % 1440 + 1440) % 1440;
        render(dir);
        this.emit({ time: fmt(total), hour: Math.floor(total / 60), minute: total % 60 });
      };
      // tap = one step; hold = repeat after a short delay, accelerating
      const bindStep = (el, dir) => {
        let timer = 0, delay = 0, held = false;
        const clear = () => { clearTimeout(delay); clearInterval(timer); timer = delay = 0; };
        const down = e => {
          if (e.button !== undefined && e.button !== 0) return;
          held = false;
          el.setPointerCapture(e.pointerId);
          delay = setTimeout(() => {
            held = true; step(dir);
            timer = setInterval(() => step(dir), 110);
          }, 420);
        };
        const up = () => { clear(); if (!held) step(dir); held = false; };
        const cancel = () => { clear(); held = false; };
        el.addEventListener('pointerdown', down);
        el.addEventListener('pointerup', up);
        el.addEventListener('pointercancel', cancel);
        this._cl.push(() => {
          clear();
          el.removeEventListener('pointerdown', down);
          el.removeEventListener('pointerup', up);
          el.removeEventListener('pointercancel', cancel);
        });
      };
      bindStep($('.minus'), -1);
      bindStep($('.plus'), 1);
      // drag / wheel / keys on the readout
      let drag = null;
      const down = e => {
        if (e.button !== undefined && e.button !== 0) return;
        drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, acc: 0, lastStep: 0 };
        readout.setPointerCapture(e.pointerId);
      };
      const move = e => {
        if (!drag) return;
        // Vertical-dominant movement is a scroll/mis-touch, not a time drag.
        if (Math.abs(e.clientY - drag.sy) > Math.abs(e.clientX - drag.sx) + 12) { drag = null; return; }
        drag.acc += e.clientX - drag.x; drag.x = e.clientX;
        // One step per move at most, 30px dead-zone, and a cooldown between
        // drag steps: a fast flick cannot chain through many steps at once.
        const now = performance.now();
        if (Math.abs(drag.acc) >= 30 && now - drag.lastStep >= 160) {
          step(Math.sign(drag.acc));
          drag.acc = 0; drag.lastStep = now;
        } else if (Math.abs(drag.acc) > 30) drag.acc = Math.sign(drag.acc) * 30;
      };
      const up = () => { drag = null; };
      const wheel = e => { e.preventDefault(); step(e.deltaY + e.deltaX > 0 ? 1 : -1); };
      const key = e => {
        const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
        if (d) { e.preventDefault(); step(d); }
      };
      readout.addEventListener('pointerdown', down);
      readout.addEventListener('pointermove', move);
      readout.addEventListener('pointerup', up);
      readout.addEventListener('pointercancel', up);
      readout.addEventListener('wheel', wheel, { passive: false });
      readout.addEventListener('keydown', key);
      this._cl.push(() => {
        readout.removeEventListener('pointerdown', down);
        readout.removeEventListener('pointermove', move);
        readout.removeEventListener('pointerup', up);
        readout.removeEventListener('pointercancel', up);
        readout.removeEventListener('wheel', wheel);
        readout.removeEventListener('keydown', key);
      });
      render(0);
    }
  }
  customElements.define(tag, El);
})();
