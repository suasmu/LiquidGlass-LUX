(() => {
  const tag = 'motion-ink-register';
  if (customElements.get(tag)) return;
  // Lens photo stack: centre photo flat, neighbours fold away top/bottom
  // like frames on a cylinder. Drag / wheel / arrows roll the stack.
  class El extends HTMLElement {
    static observedAttributes = ['label', 'speed'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; }
    attributeChangedCallback(n, a, b) { if (this.isConnected && a !== b && this._ready) this.mount(); }
    emit(d) { this.dispatchEvent(new CustomEvent('motion-change', { bubbles: true, composed: true, detail: d })); }
    mount() {
      this._cl.forEach(f => f()); this._cl = [];
      this._ready = true;
      const root = this.shadowRoot;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const photos = ['pocket-lake', 'amber', 'pocket-peak', 'coast', 'flower', 'alpine'];
      root.innerHTML = `<style>
:host{display:block;width:min(380px,100%);font:500 15px/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
*{box-sizing:border-box}
.stage{position:relative;height:349px;perspective:760px;touch-action:none;cursor:grab;outline:none;border-radius:18px}
.stage:active{cursor:grabbing}
.stage:focus-visible{outline:2px solid #3869b8;outline-offset:3px}
.frame{position:absolute;left:50%;top:50%;width:300px;height:196px;margin:-98px 0 0 -150px;border-radius:14px;overflow:hidden;box-shadow:0 22px 44px rgba(30,34,44,.28);will-change:transform,opacity;backface-visibility:hidden}
.frame img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}
.frame::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,.78),rgba(255,255,255,.25) 55%,rgba(20,24,34,.12));opacity:var(--sheen,0);pointer-events:none}
@media(max-width:420px){.frame{width:78vw;height:51vw;margin:-25.5vw 0 0 -39vw}.stage{height:92vw}}
</style>
<div class="stage" tabindex="0" role="listbox" aria-label="Photo stack">
${photos.map(p => `<div class="frame" role="option"><img src="/mose/media/${p}.webp" alt="" draggable="false"></div>`).join('')}
</div>`;
      const stage = root.querySelector('.stage');
      const frames = [...root.querySelectorAll('.frame')];
      const N = photos.length;
      let pos = 1, shown = 1, raf = 0; // amber centred first, like the reference
      const wrap = d => ((d % N) + N * 1.5) % N - N / 2;
      const render = () => {
        frames.forEach((f, i) => {
          const d = wrap(i - shown);
          const ad = Math.abs(d);
          const y = d * 128;
          const rot = Math.max(-58, Math.min(58, d * -48));
          const scale = 1 - Math.min(ad, 2) * .045;
          f.style.transform = `translateY(${y}px) rotateX(${rot}deg) scale(${scale})`;
          f.style.opacity = ad > 1.55 ? '0' : String(1 - Math.max(0, ad - .55) * .55);
          f.style.setProperty('--sheen', String(Math.min(.9, ad * .8)));
          f.style.zIndex = String(10 - Math.round(ad * 2));
          f.setAttribute('aria-selected', String(Math.round(shown) % N === i));
        });
      };
      const settle = () => {
        cancelAnimationFrame(raf);
        const step = () => {
          shown += (pos - shown) * (reduced ? 1 : .14);
          if (Math.abs(pos - shown) > .001) { render(); raf = requestAnimationFrame(step); }
          else { shown = pos; render(); }
        };
        raf = requestAnimationFrame(step);
      };
      const go = next => {
        pos = next;
        settle();
        this.emit({ index: ((Math.round(pos) % N) + N) % N });
      };
      const on = (el, ev, f, opt) => { el.addEventListener(ev, f, opt); this._cl.push(() => el.removeEventListener(ev, f, opt)); };
      let dragY = null, dragPos = 0, moved = false;
      on(stage, 'pointerdown', e => {
        dragY = e.clientY; dragPos = pos; moved = false;
        stage.setPointerCapture(e.pointerId);
      });
      on(stage, 'pointermove', e => {
        if (dragY === null) return;
        const dy = e.clientY - dragY;
        if (Math.abs(dy) > 4) moved = true;
        pos = dragPos - dy / 128;
        shown = pos; render();
      });
      const end = e => {
        if (dragY === null) return;
        if (!moved) {
          // Tap upper / lower frame to roll toward it.
          const r = stage.getBoundingClientRect();
          const rel = (e.clientY - r.top) / r.height;
          if (rel < .36) go(Math.round(pos) - 1);
          else if (rel > .64) go(Math.round(pos) + 1);
        } else go(Math.round(pos));
        dragY = null;
      };
      on(stage, 'pointerup', end);
      on(stage, 'pointercancel', () => { dragY = null; go(Math.round(pos)); });
      let wheelLock = 0;
      on(stage, 'wheel', e => {
        e.preventDefault();
        const now = performance.now();
        if (now - wheelLock < 240 || Math.abs(e.deltaY) < 4) return;
        wheelLock = now;
        go(Math.round(pos) + (e.deltaY > 0 ? 1 : -1));
      }, { passive: false });
      on(stage, 'keydown', e => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); go(Math.round(pos) + 1); }
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); go(Math.round(pos) - 1); }
      });
      render();
    }
  }
  customElements.define(tag, El);
})();
