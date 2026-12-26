(() => {
  const tag = 'motion-aureole-v2';
  if (customElements.get(tag)) return;
  // Measured 2026-12-27 (visual-check-20261226/mose-aureole/measurements.md):
  // 430-wide design space, blue card half-exposed behind the reader;
  // click inserts it 73.1 units in 650ms with overshoot easing, four lines
  // light up one by one (360ms ease, delays 360/560/760/960), dot turns green.
  class El extends HTMLElement {
    static observedAttributes = ['label'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; }
    emit(d) { this.dispatchEvent(new CustomEvent('motion-change', { bubbles: true, composed: true, detail: d })); }
    mount() {
      const root = this.shadowRoot;
      root.innerHTML = `<style>
:host{display:block;width:min(430px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,sans-serif;-webkit-tap-highlight-color:transparent}
*{box-sizing:border-box}
.stage{--u:calc(100cqw/430);position:relative;width:100%;aspect-ratio:430/279.5;background:rgb(238,238,240);border-radius:calc(21.5*var(--u));overflow:hidden;user-select:none;-webkit-user-select:none;outline:none}
.stage:focus-visible{outline:2px solid #9aa3ad;outline-offset:2px}
.card{position:absolute;left:calc(109.6*var(--u));top:calc(21.5*var(--u));width:calc(210.7*var(--u));height:calc(129*var(--u));border-radius:calc(15.05*var(--u));background:linear-gradient(135deg,rgb(80,169,255),rgb(36,66,231));color:#fff;transition:transform 650ms cubic-bezier(.18,1.37,.31,1);will-change:transform}
.stage.in .card{transform:translateY(calc(73.1*var(--u)))}
.photo{position:absolute;left:calc(14.8*var(--u));top:calc(14.9*var(--u));width:calc(45.6*var(--u));height:calc(56.3*var(--u));border-radius:calc(6.88*var(--u));object-fit:cover;filter:grayscale(1)}
.ct{position:absolute;left:calc(71.6*var(--u));white-space:nowrap}
.ct1{top:calc(17.8*var(--u));font-size:calc(8.3*var(--u));font-weight:600;letter-spacing:.04em;text-transform:uppercase;opacity:.74}
.ct2{top:calc(31.2*var(--u));font-size:calc(15.26*var(--u));font-weight:650;letter-spacing:-.01em;line-height:1.15}
.ct3{top:calc(52.2*var(--u));font-size:calc(9.76*var(--u));font-family:ui-monospace,SFMono-Regular,Menlo,monospace;opacity:.76}
.reader{position:absolute;left:calc(88.1*var(--u));top:calc(107.5*var(--u));width:calc(253.7*var(--u));height:calc(141.9*var(--u));border-radius:calc(17.2*var(--u));background:linear-gradient(135deg,rgb(37,37,42),rgb(16,16,19));box-shadow:0 calc(13*var(--u)) calc(25*var(--u)) rgba(0,0,0,.2),inset 0 1px 0 rgba(255,255,255,.08);cursor:pointer;color:#f2f2f4}
.lines{position:absolute;left:calc(21.5*var(--u));top:calc(21.5*var(--u));width:calc(210.7*var(--u));font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:calc(12.9*var(--u));line-height:calc(24.7*var(--u))}
.line{opacity:.38;transition:opacity 360ms ease;white-space:nowrap}
.stage.in .line{opacity:1}
.stage.in .line:nth-child(1){transition-delay:360ms}
.stage.in .line:nth-child(2){transition-delay:560ms}
.stage.in .line:nth-child(3){transition-delay:760ms}
.stage.in .line:nth-child(4){transition-delay:960ms}
.dot{position:absolute;right:calc(17.2*var(--u));bottom:calc(17.3*var(--u));width:calc(8.6*var(--u));height:calc(8.6*var(--u));border-radius:50%;background:#fff}
.stage.in .dot{background:rgb(115,252,181);box-shadow:0 0 calc(8*var(--u)) rgb(91,255,141)}
@media(prefers-reduced-motion:reduce){.card,.line{transition-duration:.01ms!important;transition-delay:0ms!important}}
</style>
<div class="stage" tabindex="0" role="button" aria-pressed="false" aria-label="Aureole ID reader. Activate to insert or eject the card.">
  <div class="card">
    <img class="photo" src="/mose/media/mono.webp" alt="">
    <div class="ct ct1">Studio ID</div>
    <div class="ct ct2">Alex Chen</div>
    <div class="ct ct3">&#8470; 0103</div>
  </div>
  <div class="reader">
    <div class="lines">
      <div class="line">ACCESS / 01</div>
      <div class="line">Alex Chen</div>
      <div class="line">Studio member</div>
      <div class="line">Verified</div>
    </div>
    <div class="dot"></div>
  </div>
</div>`;
      const stage = root.querySelector('.stage');
      let inserted = false;
      const toggle = () => {
        inserted = !inserted;
        stage.classList.toggle('in', inserted);
        stage.setAttribute('aria-pressed', String(inserted));
        this.emit({ value: inserted ? 'inserted' : 'ejected', label: inserted ? 'Verified' : 'Ejected' });
      };
      const on = (ev, f) => { stage.addEventListener(ev, f); this._cl.push(() => stage.removeEventListener(ev, f)); };
      on('click', toggle);
      on('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
    }
  }
  customElements.define(tag, El);
})();
