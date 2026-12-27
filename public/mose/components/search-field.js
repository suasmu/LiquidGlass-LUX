(() => {
  const tag = 'motion-search-field';
  if (customElements.get(tag)) return;
  // Black card, "What's on your mind?" and a search field whose border sags
  // under the weight of the typed text (spring), letters slide off on submit.
  class El extends HTMLElement {
    static observedAttributes = ['placeholder', 'value'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; cancelAnimationFrame(this._raf); }
    attributeChangedCallback(n, a, b) { if (this.isConnected && a !== b && this._ready) this.mount(); }
    emit(type, detail) { this.dispatchEvent(new CustomEvent(type, { bubbles: true, composed: true, detail })); }
    mount() {
      this._cl.forEach(f => f()); this._cl = [];
      this._ready = true;
      const root = this.shadowRoot;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const placeholder = this.getAttribute('placeholder') || 'Search';
      root.innerHTML = `<style>
:host{display:block;width:min(535px,100%);font:430 16px/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;color:#ececef;-webkit-tap-highlight-color:transparent}
*{box-sizing:border-box}button,input{font:inherit;color:inherit}
.card{background:#0b0b0c;border-radius:34px;padding:70px 44px 96px;box-shadow:0 30px 60px rgba(20,22,30,.28),inset 0 1px 0 rgba(255,255,255,.07)}
h2{margin:0;text-align:center;font-size:30px;font-weight:500;letter-spacing:-.01em;color:#d7d7db}
.field{position:relative;height:64px;margin-top:46px}
.field svg.frame{position:absolute;inset:-22px 0;width:100%;height:108px;overflow:visible;pointer-events:none}
.field svg.frame path{fill:#101012;stroke:#55565e;stroke-width:1.6;transition:stroke .2s}
.field:focus-within svg.frame path{stroke:#8b8c95}
.field input{position:absolute;inset:0;width:100%;border:0;outline:none;background:none;padding:0 148px 0 24px;font-size:23px;color:#f2f2f4;caret-color:#5b9bff}
.field input::placeholder{color:#83838b}
.clear{position:absolute;right:118px;top:50%;translate:0 -50%;width:36px;height:36px;display:grid;place-items:center;border:0;background:none;color:#c9c9cf;cursor:pointer;opacity:0;scale:.6;pointer-events:none;transition:opacity .18s,scale .22s cubic-bezier(.2,1.4,.35,1)}
.clear.show{opacity:1;scale:1;pointer-events:auto}
.clear svg{width:24px;height:24px}
.go{position:absolute;right:7px;top:50%;translate:0 -50%;height:50px;padding:0 26px;border:0;border-radius:15px;background:linear-gradient(180deg,#1b74f2,#0f5fe0);color:#fff;font-size:18px;font-weight:560;cursor:pointer;box-shadow:0 8px 18px rgba(20,100,230,.4),inset 0 1px 0 rgba(255,255,255,.35);transition:filter .15s}
.go:hover{filter:brightness(1.08)}.go:active{scale:.96}
.go:focus-visible,.clear:focus-visible{outline:2px solid #5b9bff;outline-offset:2px}
.fall{position:absolute;left:24px;top:50%;translate:0 -50%;font-size:23px;color:#f2f2f4;pointer-events:none;white-space:pre}
.fall span{display:inline-block}
@media(max-width:480px){.card{padding:48px 22px 64px;border-radius:26px}h2{font-size:24px}.field input{font-size:19px;padding-right:132px}.go{padding:0 18px;font-size:16px}.clear{right:104px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style>
<div class="card">
  <h2>What&rsquo;s on your mind?</h2>
  <form class="field">
    <svg class="frame" viewBox="0 0 447 108" preserveAspectRatio="none" aria-hidden="true"><path d=""/></svg>
    <input type="text" autocomplete="off" spellcheck="false" aria-label="Search">
    <button class="clear" type="button" aria-label="Clear search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
    <button class="go" type="submit">Search</button>
  </form>
</div>`;
      const $ = s => root.querySelector(s);
      const input = $('input'), path = $('path'), clear = $('.clear'), go = $('.go'), form = $('form');
      input.placeholder = placeholder;
      input.value = this.getAttribute('value') || '';
      // Sag spring: border bottom (and slightly the top) bows down with text weight.
      let sag = 0, vel = 0, target = 0;
      const W = 447, T = 22, B = 86, R = 17; // frame box inside the 108-tall svg
      const draw = () => {
        const s = sag, st = sag * .38;
        path.setAttribute('d',
          `M${R} ${T} Q ${W / 2} ${T + st * 2} ${W - R} ${T} Q ${W} ${T} ${W} ${T + R}` +
          ` L ${W} ${B - R} Q ${W} ${B} ${W - R} ${B} Q ${W / 2} ${B + s * 2} ${R} ${B}` +
          ` Q 0 ${B} 0 ${B - R} L 0 ${T + R} Q 0 ${T} ${R} ${T} Z`);
        go.style.rotate = (s * .22) + 'deg';
        input.style.transform = `translateY(${s * .34}px)`;
      };
      const tick = () => {
        const k = reduced ? 1 : .085, damp = reduced ? 0 : .82;
        vel = (vel + (target - sag) * k) * damp;
        sag += vel;
        if (Math.abs(target - sag) > .02 || Math.abs(vel) > .02) { draw(); this._raf = requestAnimationFrame(tick); }
        else { sag = target; draw(); }
      };
      const kick = impulse => { vel += impulse; cancelAnimationFrame(this._raf); this._raf = requestAnimationFrame(tick); };
      const sync = () => {
        target = Math.min(17, input.value.length * 1.7);
        clear.classList.toggle('show', !!input.value);
      };
      const on = (el, ev, f) => { el.addEventListener(ev, f); this._cl.push(() => el.removeEventListener(ev, f)); };
      on(input, 'input', () => { sync(); kick(1.1); this.emit('query-change', { query: input.value }); });
      on(clear, 'click', () => { input.value = ''; sync(); kick(-1.6); input.focus(); this.emit('query-change', { query: '' }); });
      on(input, 'keydown', e => {
        if (e.key === 'Escape' && input.value) { e.preventDefault(); clear.click(); }
      });
      on(form, 'submit', e => {
        e.preventDefault();
        const query = input.value.trim();
        this.emit('query-submit', { query });
        if (!query || reduced) { if (query) { input.value = ''; sync(); kick(-2); } return; }
        // Letters slide down off the sagging field, then the border springs back.
        const fall = document.createElement('div');
        fall.className = 'fall';
        [...input.value].forEach((ch, i) => {
          const s = document.createElement('span');
          s.textContent = ch === ' ' ? '\u00a0' : ch;
          fall.append(s);
          s.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${34 + i * 3}px) rotate(${(i % 2 ? -1 : 1) * (6 + i * 2)}deg)`, opacity: 0 }
          ], { duration: 520, delay: i * 26, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' });
        });
        form.append(fall);
        input.value = ''; sync(); kick(-2.4);
        setTimeout(() => fall.remove(), 520 + input.value.length * 26 + 400);
      });
      sync(); sag = target; draw();
    }
  }
  customElements.define(tag, El);
})();
