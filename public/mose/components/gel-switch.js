(() => {
  const tag = 'motion-gel-switch';
  if (customElements.get(tag)) return;
  // Refraction-ripple card with a mono "Light mode / Night mode" capsule.
  // Only the central capsule is clickable; its label switches directly.
  class El extends HTMLElement {
    static observedAttributes = ['night'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; }
    attributeChangedCallback(n, a, b) { if (this.isConnected && a !== b && this._ready) this.mount(); }
    emit(d) {
      this.dispatchEvent(new CustomEvent('sky-change', { bubbles: true, composed: true, detail: d }));
      this.dispatchEvent(new CustomEvent('motion-change', { bubbles: true, composed: true, detail: d }));
    }
    mount() {
      this._cl.forEach(f => f()); this._cl = [];
      this._ready = true;
      const root = this.shadowRoot;
      let night = this.getAttribute('night') === 'true';
      root.innerHTML = `<style>
:host{display:block;width:min(345px,100%);font:500 15px/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
*{box-sizing:border-box}button{font:inherit}
.card{position:relative;width:100%;aspect-ratio:345/194;border:0;border-radius:24px;overflow:hidden;padding:0;display:grid;place-items:center;box-shadow:0 26px 52px rgba(40,60,90,.26),inset 0 1px 0 rgba(255,255,255,.65)}
.ripples{position:absolute;inset:-18%;pointer-events:none;filter:blur(2.6px);transition:opacity .6s ease,transform .6s cubic-bezier(.25,.8,.3,1)}
.ripples.light{background:
  repeating-radial-gradient(circle at 22% 108%,rgba(120,205,215,.2) 0 13px,rgba(210,245,240,.08) 13px 30px),
  repeating-radial-gradient(circle at 88% -12%,rgba(255,205,225,.18) 0 12px,rgba(255,240,246,.07) 12px 28px),
  linear-gradient(118deg,#f4f7cf 0%,#cdeeda 30%,#bfe6ee 58%,#d9e4f7 82%,#f6dcee 100%)}
.ripples.dark{background:
  repeating-radial-gradient(circle at 22% 108%,rgba(70,130,175,.22) 0 13px,rgba(16,34,58,.08) 13px 30px),
  repeating-radial-gradient(circle at 88% -12%,rgba(90,120,190,.16) 0 12px,rgba(10,20,44,.07) 12px 28px),
  linear-gradient(118deg,#0d2138 0%,#12314d 38%,#0c2742 68%,#081a30 100%);
  opacity:0;transform:scale(1.12) rotate(2deg)}
.card.night .ripples.dark{opacity:1;transform:none}
.card.night .ripples.light{opacity:0;transform:scale(1.1) rotate(-2deg)}
.capsule{position:relative;z-index:1;border:0;cursor:pointer;background:linear-gradient(180deg,#232428,#101114);color:#f2f2f3;border-radius:99px;padding:13px 32px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:15px;font-weight:600;letter-spacing:.01em;box-shadow:0 14px 28px rgba(10,16,28,.4),inset 0 1px 0 rgba(255,255,255,.28);min-width:148px;text-align:center;transition:background .28s,color .28s}
.capsule:active{scale:.97}
.capsule:focus-visible{outline:2px solid #3869b8;outline-offset:3px}
.card.night .capsule{background:linear-gradient(180deg,rgba(38,52,74,.92),rgba(16,28,46,.94));color:#dce9f7}
:host([compact]){width:100%;height:100%}
:host([compact]) .card{height:100%;aspect-ratio:auto;border-radius:20px;box-shadow:none}
:host([compact]) .capsule{min-width:0;padding:5px 13px;font-size:11px}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style>
<div class="card">
  <span class="ripples light"></span><span class="ripples dark"></span>
  <button class="capsule" type="button" role="switch" aria-label="Night mode"></button>
</div>`;
      const card = root.querySelector('.card');
      const capsule = root.querySelector('.capsule');
      const label = () => (night ? 'Night mode' : 'Light mode');
      const paint = () => {
        card.classList.toggle('night', night);
        capsule.setAttribute('aria-checked', String(night));
        capsule.textContent = label();
      };
      const toggle = () => {
        night = !night;
        paint();
        this.emit({ night });
      };
      capsule.addEventListener('click', toggle);
      this._cl.push(() => capsule.removeEventListener('click', toggle));
      paint();
    }
  }
  customElements.define(tag, El);
})();
