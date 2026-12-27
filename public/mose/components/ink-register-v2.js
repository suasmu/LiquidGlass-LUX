(() => {
  const tag = 'motion-ink-register-v2';
  if (customElements.get(tag)) return;
  // Measured 2026-12-27 (visual-check-20261226/mose-ink-register/notes.md):
  // 9 photos on a horizontal-axis drum, step 44.118deg, perspective 820px,
  // elliptical cylinder translateY=167.2sin, translateZ=-152(1-cos) at 517px host,
  // opacity=clamp(1-|deg|/110.29), drag 100px = 1 step, lerp 0.17/frame.
  const STEP = 44.118, N = 9;
  const photos = ['pink', 'amber', 'alpine', 'pocket-lake', 'pocket-peak',
    'pocket-shore', 'sage', 'pearl', 'flower'];
  class El extends HTMLElement {
    static observedAttributes = ['label'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() {
      this._cl.forEach(f => f()); this._cl = [];
      cancelAnimationFrame(this._raf); this._raf = 0;
    }
    emit(d) { this.dispatchEvent(new CustomEvent('motion-change', { bubbles: true, composed: true, detail: d })); }
    mount() {
      const root = this.shadowRoot;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      root.innerHTML = `<style>
:host{display:block;width:min(517px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,sans-serif;-webkit-tap-highlight-color:transparent}
*{box-sizing:border-box}
.stage{position:relative;width:100%;aspect-ratio:517/475;perspective:820px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;outline:none}
.stage:focus-visible{outline:2px solid #9aa3ad;outline-offset:2px}
.card{position:absolute;left:21%;top:30.42%;width:58%;height:39.16%;padding:0;border:0;background:none;cursor:pointer;will-change:transform,opacity}
.card img{width:100%;height:100%;display:block;object-fit:cover;border-radius:1.55cqw;pointer-events:none;box-shadow:0 1.2cqw 3cqw rgba(30,35,45,.14)}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style>
<div class="stage" tabindex="0" role="group" aria-label="Ink Register photo drum. Scroll, drag vertically, or use arrow keys to browse.">
${photos.map((p, i) => `<button class="card" data-i="${i}" aria-label="Photo ${i + 1}"><img src="/mose/media/${p}.webp" alt="" draggable="false"></button>`).join('')}
</div>`;
      const stage = root.querySelector('.stage');
      const cards = [...root.querySelectorAll('.card')];
      let p = 0, target = 0, raf = 0, lastEmit = -1;
      const wrap = d => ((d % N) + N * 1.5) % N - N / 2;
      const render = () => {
        for (let i = 0; i < N; i++) {
          const d = wrap(i - p), deg = d * STEP, rad = deg * Math.PI / 180;
          const ty = 32.34 * Math.sin(rad), tz = -29.4 * (1 - Math.cos(rad));
          const el = cards[i];
          el.style.transform = `translateY(${ty}cqw) translateZ(${tz}cqw) rotateX(${-deg}deg)`;
          el.style.opacity = Math.max(0, Math.min(1, 1 - Math.abs(deg) / 110.29)).toFixed(3);
          el.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
          el.style.pointerEvents = Math.abs(deg) < 100 ? 'auto' : 'none';
        }
      };
      const tick = () => {
        raf = 0;
        p += (target - p) * (reduced ? 1 : 0.17);
        if (Math.abs(target - p) < 0.0005) p = target;
        render();
        if (p !== target) { raf = requestAnimationFrame(tick); this._raf = raf; }
        else {
          const idx = ((Math.round(p) % N) + N) % N;
          if (idx !== lastEmit) { lastEmit = idx; this.emit({ value: idx, label: `Photo ${idx + 1}` }); }
        }
      };
      const kick = () => { if (!raf) { raf = requestAnimationFrame(tick); this._raf = raf; } };
      this._raf = 0;
      const on = (el, ev, f, opt) => { el.addEventListener(ev, f, opt); this._cl.push(() => el.removeEventListener(ev, f, opt)); };
      // Tap upper/lower strip: one step toward it; centre does nothing.
      // Handled on pointerup, not click: setPointerCapture on the stage
      // retargets the click to the stage, so card click handlers never
      // fired for mouse/touch (no switch, no event). Card click is kept
      // for keyboard activation only (detail === 0).
      let drag = null, suppressClick = false;
      const stepToward = i => {
        const d = wrap(i - Math.round(target));
        if (Math.abs(d) > 0.5) { target += Math.sign(d); kick(); return true; }
        return false;
      };
      cards.forEach((el, i) => on(el, 'click', e => {
        if (e.detail !== 0 || suppressClick) return;
        stepToward(i);
      }));
      on(stage, 'pointerdown', e => {
        if (!e.isPrimary || e.button !== 0) return;
        drag = { y: e.clientY, t: target, moved: false };
        stage.setPointerCapture(e.pointerId);
      });
      on(stage, 'pointermove', e => {
        if (!drag || !e.isPrimary) return;
        const dy = e.clientY - drag.y;
        if (Math.abs(dy) > 5) drag.moved = true;
        target = drag.t - dy / 100; // 100px = 1 step, vertical only
        kick();
      });
      const endDrag = e => {
        if (!drag) return;
        const wasDrag = drag.moved;
        drag = null;
        suppressClick = true;
        if (wasDrag) target = Math.round(target); // snap to nearest
        else if (e && e.type === 'pointerup') {
          // Tap: hit-test the strip actually under the pointer, with a
          // top/bottom zone fallback for the 3D-projected edges.
          const hit = root.elementFromPoint(e.clientX, e.clientY);
          const card = hit && hit.closest ? hit.closest('.card') : null;
          if (!card || !stepToward(+card.dataset.i)) {
            const r = stage.getBoundingClientRect();
            const dy = e.clientY - (r.top + r.height / 2);
            if (Math.abs(dy) > r.height * 0.2) { target += Math.sign(dy); kick(); }
          }
        }
        kick();
        setTimeout(() => { suppressClick = false; }, 80);
      };
      on(stage, 'pointerup', endDrag);
      on(stage, 'pointercancel', endDrag);
      // Wheel: one step per gesture, locked while the drum settles.
      let wheelLockUntil = 0;
      on(stage, 'wheel', e => {
        e.preventDefault();
        const now = performance.now();
        if (now < wheelLockUntil || !e.deltaY) return;
        wheelLockUntil = now + 450;
        target += Math.sign(e.deltaY); kick();
      }, { passive: false });
      on(stage, 'keydown', e => {
        if (e.key === 'ArrowDown') { e.preventDefault(); target += 1; kick(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); target -= 1; kick(); }
      });
      render();
      lastEmit = 0;
    }
  }
  customElements.define(tag, El);
})();
