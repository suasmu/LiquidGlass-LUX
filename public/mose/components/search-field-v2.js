(() => {
  const tag = 'motion-search-field-v2';
  if (customElements.get(tag)) return;

  class SearchFieldV2 extends HTMLElement {
    static get observedAttributes() { return ['label', 'placeholder', 'value']; }
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._spin = 0;
    }
    connectedCallback() { this._render(); }
    attributeChangedCallback(name, _o, val) {
      if (!this._input) return;
      if (name === 'label') this._input.setAttribute('aria-label', val || '搜索');
      if (name === 'placeholder') this._input.placeholder = val || '';
      if (name === 'value' && this._input.value !== (val || '')) { this._input.value = val || ''; this._sync(false); }
    }
    _emit(value) {
      this.dispatchEvent(new CustomEvent('motion-change', {
        bubbles: true, composed: true, detail: { value }
      }));
    }
    _render() {
      const label = (this.getAttribute('label') || '搜索').replace(/"/g, '&quot;');
      const ph = (this.getAttribute('placeholder') || '输入关键词…').replace(/"/g, '&quot;');
      this.shadowRoot.innerHTML = `
      <style>
        :host{display:block;width:min(420px,100%);font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;-webkit-tap-highlight-color:transparent}
        *{box-sizing:border-box}
        .bend{transition:transform .38s cubic-bezier(.2,1.35,.3,1);transform-origin:18% 60%;will-change:transform}
        .field{position:relative;display:flex;align-items:center;gap:6px;height:64px;padding:0 8px 0 22px;
          background:linear-gradient(150deg,#2b2b30,#101013 60%,#1c1c20);color:#fff;
          box-shadow:0 18px 34px #10101340,inset 0 1px 0 #ffffff2e,inset 0 -10px 20px #00000088;
          transition:border-radius .38s cubic-bezier(.2,1.35,.3,1)}
        .field:focus-within{box-shadow:0 18px 34px #10101340,0 0 0 2px #ffd166,inset 0 1px 0 #ffffff2e}
        .wrap{position:relative;flex:1;height:100%;overflow:hidden}
        input{position:absolute;inset:0;width:100%;border:0;outline:0;background:transparent;
          font:600 19px/64px inherit;letter-spacing:.02em;color:transparent;caret-color:#ffd166;padding:0}
        input::placeholder{color:#8b8b93;font-weight:500}
        input::selection{background:#ffd166;color:#111}
        .mirror{position:absolute;inset:0;display:flex;align-items:center;white-space:pre;pointer-events:none;
          font:600 19px/1 inherit;letter-spacing:.02em;overflow:hidden}
        .mirror span{display:inline-block;transition:transform .3s cubic-bezier(.2,1.6,.3,1);transform-origin:50% 85%}
        .mirror span.pop{animation:pop .34s cubic-bezier(.2,1.7,.3,1)}
        @keyframes pop{0%{transform:translateY(9px) rotate(var(--r)) scale(.6)}100%{transform:translateY(var(--y)) rotate(var(--r))}}
        button{flex:none;width:48px;height:48px;border:0;border-radius:50%;cursor:pointer;display:grid;place-items:center;
          background:radial-gradient(circle at 32% 28%,#ffe29a,#ffb703 62%,#f08c00);color:#231600;
          box-shadow:0 6px 14px #f08c0055,inset 0 1px 0 #fff9,inset 0 -4px 8px #b96a0066;transition:transform .15s}
        button:active{transform:scale(.9)}
        button:focus-visible{outline:2px solid #fff;outline-offset:2px}
        button svg{width:22px;height:22px;transition:transform .45s cubic-bezier(.2,1.4,.3,1)}
        .hint{margin-top:10px;font-size:12.5px;color:#8a8a90;letter-spacing:.06em;min-height:16px}
        .hint b{color:#3d3d42}
        @media (prefers-reduced-motion:reduce){.bend,.field,button svg,.mirror span{transition:none}.mirror span.pop{animation:none}}
      </style>
      <form class="bend" novalidate>
        <div class="field">
          <div class="wrap">
            <div class="mirror" aria-hidden="true"></div>
            <input type="search" aria-label="${label}" placeholder="${ph}" autocomplete="off" enterkeyhint="search">
          </div>
          <button type="submit" aria-label="搜索">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round">
              <circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>
            </svg>
          </button>
        </div>
      </form>
      <div class="hint"></div>`;
      const root = this.shadowRoot;
      this._form = root.querySelector('form');
      this._field = root.querySelector('.field');
      this._input = root.querySelector('input');
      this._mirror = root.querySelector('.mirror');
      this._icon = root.querySelector('button svg');
      this._hint = root.querySelector('.hint');
      const init = this.getAttribute('value');
      if (init) this._input.value = init;
      this._input.addEventListener('input', () => this._sync(true));
      this._input.addEventListener('scroll', () => { this._mirror.scrollLeft = this._input.scrollLeft; });
      this._form.addEventListener('submit', (e) => {
        e.preventDefault();
        this._spin += 360;
        this._applySpin();
        const v = this._input.value.trim();
        this._hint.innerHTML = v ? `正在搜索 <b></b>` : '先输入点什么吧';
        if (v) this._hint.querySelector('b').textContent = '“' + v + '”';
        this._emit(v);
      });
      this._sync(false);
    }
    _applySpin() {
      const len = [...this._input.value].length;
      this._icon.style.transform = `rotate(${this._spin + len * 24}deg)`;
    }
    _sync(animateLast) {
      const chars = [...this._input.value];
      const n = chars.length;
      const bend = Math.min(1, n / 14);
      this._form.style.transform =
        `rotate(${(-2.6 * bend).toFixed(2)}deg) skewX(${(-4.5 * bend).toFixed(2)}deg) scaleY(${(1 - .07 * bend).toFixed(3)})`;
      this._field.style.borderRadius =
        `${32 + 26 * bend}px ${32 - 14 * bend}px ${32 + 30 * bend}px ${32 - 10 * bend}px / ` +
        `${32 - 12 * bend}px ${32 + 18 * bend}px ${32 - 16 * bend}px ${32 + 22 * bend}px`;
      this._mirror.replaceChildren(...chars.map((ch, i) => {
        const s = document.createElement('span');
        const wave = Math.sin(i * 1.15) * (3 + 9 * bend);
        const y = Math.sin(i * .9) * 4 * bend;
        s.textContent = ch === ' ' ? '\u00a0' : ch;
        s.style.setProperty('--r', wave.toFixed(1) + 'deg');
        s.style.setProperty('--y', y.toFixed(1) + 'px');
        s.style.transform = `translateY(${y.toFixed(1)}px) rotate(${wave.toFixed(1)}deg)`;
        if (animateLast && i === n - 1) s.className = 'pop';
        return s;
      }));
      this._applySpin();
      if (n === 0) this._hint.textContent = '';
    }
  }
  customElements.define(tag, SearchFieldV2);
})();
