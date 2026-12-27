(() => {
  const tag = 'motion-comet-rating';
  if (customElements.get(tag)) return;
  // Five star discs on an arc — big centre, medium flanks, small raised
  // shoulders — with an "n / 5" readout beneath. No card.
  class El extends HTMLElement {
    static observedAttributes = ['rating'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; }
    attributeChangedCallback(n, a, b) { if (this.isConnected && a !== b && this._ready) this.mount(); }
    emit(d) {
      this.dispatchEvent(new CustomEvent('rating-change', { bubbles: true, composed: true, detail: d }));
      this.dispatchEvent(new CustomEvent('motion-change', { bubbles: true, composed: true, detail: d }));
    }
    mount() {
      this._cl.forEach(f => f()); this._cl = [];
      this._ready = true;
      const root = this.shadowRoot;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const star = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.45l-5.8 3.05 1.1-6.47L2.6 9.45l6.5-.95Z"/></svg>';
      root.innerHTML = `<style>
:host{display:block;width:min(340px,100%);font:500 16px/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;color:#26272a;-webkit-tap-highlight-color:transparent}
*{box-sizing:border-box}button{font:inherit}
.arc{position:relative;height:158.5px;transform-origin:50% 90%}
.disc{position:absolute;translate:-50% -50%;border-radius:50%;border:3px solid #fff;padding:0;display:grid;place-items:center;cursor:pointer;color:#fff;background:radial-gradient(circle at 34% 28%,#e3e3df,#c9c9c4 78%);box-shadow:0 12px 24px rgba(90,70,30,.18),inset 0 -5px 10px rgba(0,0,0,.08);transition:background .4s,scale .4s cubic-bezier(.2,1.4,.35,1)}
.disc svg{width:56%;height:56%;filter:drop-shadow(0 2px 3px rgba(120,70,0,.25))}
.disc.lit{background:radial-gradient(circle at 34% 28%,#ffc65c,#ff9d1c 62%,#f58a00)}
.disc:hover{scale:1.09}
.disc:active{scale:.93}
.disc:focus-visible{outline:2px solid #f58a00;outline-offset:3px}
.read{text-align:center;font-size:16.5px;font-weight:560;font-variant-numeric:tabular-nums;margin-top:2px}
.read span{transition:filter .6s,opacity .6s}
.read.blur span{filter:blur(5px);opacity:.45}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style>
<div class="arc" role="radiogroup" aria-label="Rating">
${[1, 2, 3, 4, 5].map(i => `<button class="disc" type="button" role="radio" aria-label="${i} star${i > 1 ? 's' : ''}">${star}</button>`).join('')}
</div>
<div class="read" aria-live="polite"><span></span></div>`;
      const arc = root.querySelector('.arc');
      const discs = [...root.querySelectorAll('.disc')];
      const read = root.querySelector('.read');
      const readText = read.querySelector('span');
      // Arc geometry (left %, top px, diameter px) at 340 design width.
      const spots = [
        { x: 13, y: 92, d: 62 },
        { x: 31.5, y: 58, d: 42 },
        { x: 50, y: 104, d: 80 },
        { x: 68.5, y: 58, d: 42 },
        { x: 87, y: 92, d: 62 }
      ];
      discs.forEach((disc, i) => {
        disc.style.left = spots[i].x + '%';
        disc.style.top = spots[i].y + 'px';
        disc.style.width = spots[i].d + 'px';
        disc.style.height = spots[i].d + 'px';
        disc.style.zIndex = String(spots[i].d);
      });
      let rating = Math.min(5, Math.max(0, Number(this.getAttribute('rating')) || 4));
      let preview = 0;
      const render = () => {
        const shown = preview || rating;
        discs.forEach((disc, i) => {
          disc.classList.toggle('lit', i < shown);
          disc.setAttribute('aria-checked', String(i + 1 === rating));
          disc.tabIndex = i + 1 === Math.max(1, rating) ? 0 : -1;
        });
        readText.textContent = rating + ' / 5';
      };
      const choose = value => {
        if (value === rating) return;
        rating = value;
        render();
        if (!reduced) {
          discs.forEach((disc, i) => {
            if (i < rating) disc.animate(
              [{ scale: 1 }, { scale: 1.22 }, { scale: .96 }, { scale: 1 }],
              { duration: 460, delay: i * 55, easing: 'cubic-bezier(.2,1.2,.35,1)' });
          });
          arc.animate(
            [{ rotate: '0deg' }, { rotate: '-2.4deg' }, { rotate: '1.2deg' }, { rotate: '0deg' }],
            { duration: 620, easing: 'cubic-bezier(.25,.9,.3,1)' });
          read.classList.add('blur');
          setTimeout(() => read.classList.remove('blur'), 320);
        }
        this.emit({ rating });
      };
      const on = (el, ev, f) => { el.addEventListener(ev, f); this._cl.push(() => el.removeEventListener(ev, f)); };
      discs.forEach((disc, i) => {
        on(disc, 'click', () => choose(i + 1));
        on(disc, 'pointerenter', () => { preview = i + 1; render(); });
        on(disc, 'keydown', e => {
          const map = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 };
          if (!(e.key in map)) return;
          e.preventDefault();
          const next = Math.min(5, Math.max(1, rating + map[e.key]));
          choose(next);
          discs[next - 1].focus();
        });
      });
      on(arc, 'pointerleave', () => { preview = 0; render(); });
      render();
    }
  }
  customElements.define(tag, El);
})();
