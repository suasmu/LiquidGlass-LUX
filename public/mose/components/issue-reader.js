(() => {
  const tag = 'motion-issue-reader';
  if (customElements.get(tag)) return;
  // Full-bleed photo that folds at the centre crease as you drag:
  // left-drag folds the right half away to the next photo, right-drag back.
  class El extends HTMLElement {
    static observedAttributes = ['issue'];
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
      const photos = ['alpine', 'coast', 'pocket-shore', 'flower', 'pocket-peak', 'amber'];
      const N = photos.length;
      root.innerHTML = `<style>
:host{display:block;width:min(420px,100%);font:500 14px/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
*{box-sizing:border-box}button{font:inherit}
.card{position:relative;aspect-ratio:420/290;border-radius:22px;overflow:hidden;perspective:1100px;box-shadow:0 26px 52px rgba(28,34,48,.3);touch-action:none;cursor:grab;background:#dfe5ea}
.card:active{cursor:grabbing}
.layer{position:absolute;inset:0;background-size:cover;background-position:center;will-change:transform}
.halfL{clip-path:inset(0 50% 0 0);transform-origin:50% 50%}
.halfR{clip-path:inset(0 0 0 50%);transform-origin:50% 50%}
.shade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,transparent 46%,rgba(10,14,22,.34) 50%,rgba(255,255,255,.22) 53%,transparent 60%);opacity:0}
.count{position:absolute;right:14px;bottom:12px;padding:5px 11px;border-radius:99px;background:rgba(16,20,28,.42);color:#fff;font-size:12.5px;font-variant-numeric:tabular-nums;backdrop-filter:blur(8px);opacity:0;transition:opacity .25s;pointer-events:none}
.card:hover .count,.card.dragging .count,.card:focus-within .count{opacity:1}
.arrow{position:absolute;top:50%;translate:0 -50%;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.86);color:#22262e;display:grid;place-items:center;cursor:pointer;opacity:.95;transition:opacity .22s,scale .18s;box-shadow:0 6px 16px rgba(20,26,38,.25);z-index:5}
.arrow svg{width:18px;height:18px}
.arrow.prev{left:12px}.arrow.next{right:12px}
.card:hover .arrow{opacity:1}.arrow:focus-visible{opacity:1;outline:2px solid #3869b8;outline-offset:2px}
.arrow:hover{scale:1.08}.arrow:active{scale:.94}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style>
<div class="card" tabindex="0" role="group" aria-label="Photo reader">
  <div class="layer under"></div>
  <div class="layer halfL"></div>
  <div class="layer halfR"></div>
  <div class="shade"></div>
  <button class="arrow prev" type="button" aria-label="Previous photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
  <button class="arrow next" type="button" aria-label="Next photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>
  <div class="count" aria-live="polite"></div>
</div>`;
      const $ = s => root.querySelector(s);
      const card = $('.card'), under = $('.under'), halfL = $('.halfL'), halfR = $('.halfR'),
        shade = $('.shade'), count = $('.count');
      const url = i => `url("/mose/media/${photos[((i % N) + N) % N]}.webp")`;
      let index = 0, progress = 0, dir = 1, anim = null;
      const paint = () => {
        const cur = url(index);
        halfL.style.backgroundImage = cur;
        halfR.style.backgroundImage = cur;
        under.style.backgroundImage = url(index + dir);
        count.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(N).padStart(2, '0');
      };
      const fold = p => {
        // p: 0 flat, 1 fully folded toward dir.
        const ang = p * 82;
        if (dir > 0) {
          halfR.style.transform = `rotateY(${-ang}deg)`;
          halfR.style.filter = `brightness(${1 - p * .38})`;
          halfL.style.transform = ''; halfL.style.filter = '';
        } else {
          halfL.style.transform = `rotateY(${ang}deg)`;
          halfL.style.filter = `brightness(${1 - p * .38})`;
          halfR.style.transform = ''; halfR.style.filter = '';
        }
        shade.style.opacity = String(Math.min(1, p * 1.6));
      };
      const animateTo = (to, done) => {
        if (anim) cancelAnimationFrame(anim);
        if (reduced) { progress = to; fold(to); done && done(); return; }
        const from = progress, t0 = performance.now(), dur = 380 * Math.abs(to - from) + 60;
        const step = now => {
          const t = Math.min(1, (now - t0) / dur);
          const e = 1 - Math.pow(1 - t, 3);
          progress = from + (to - from) * e;
          fold(progress);
          if (t < 1) anim = requestAnimationFrame(step);
          else { anim = null; done && done(); }
        };
        anim = requestAnimationFrame(step);
      };
      const turn = d => {
        dir = d; paint();
        animateTo(1, () => {
          index = ((index + d) % N + N) % N;
          progress = 0; fold(0); paint();
          this.emit({ index, total: N });
        });
      };
      const on = (el, ev, f) => { el.addEventListener(ev, f); this._cl.push(() => el.removeEventListener(ev, f)); };
      let startX = null;
      on(card, 'pointerdown', e => {
        if (e.target.closest('.arrow')) return;
        startX = e.clientX;
        card.setPointerCapture(e.pointerId);
        card.classList.add('dragging');
      });
      on(card, 'pointermove', e => {
        if (startX === null) return;
        const dx = e.clientX - startX;
        const d = dx < 0 ? 1 : -1;
        if (d !== dir) { dir = d; paint(); }
        progress = Math.min(1, Math.abs(dx) / 230);
        fold(progress);
      });
      const end = () => {
        if (startX === null) return;
        startX = null;
        card.classList.remove('dragging');
        if (progress > .34) {
          const d = dir;
          animateTo(1, () => {
            index = ((index + d) % N + N) % N;
            progress = 0; fold(0); paint();
            this.emit({ index, total: N });
          });
        } else animateTo(0);
      };
      on(card, 'pointerup', end);
      on(card, 'pointercancel', end);
      on($('.next'), 'click', () => turn(1));
      on($('.prev'), 'click', () => turn(-1));
      on(card, 'keydown', e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); turn(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); turn(-1); }
      });
      paint(); fold(0);
    }
  }
  customElements.define(tag, El);
})();
