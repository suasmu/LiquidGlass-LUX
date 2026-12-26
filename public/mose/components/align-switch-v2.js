(() => {
  const tag = 'motion-align-switch-v2';
  if (customElements.get(tag)) return;

  class AlignSwitchV2 extends HTMLElement {
    static get observedAttributes() { return ['label', 'value']; }
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._value = 'center';
    }
    connectedCallback() { this._render(); }
    attributeChangedCallback(name, _old, val) {
      if (!this.shadowRoot.firstChild) return;
      if (name === 'label') this._group?.setAttribute('aria-label', val || '对齐方式');
      if (name === 'value' && ['left', 'center', 'right'].includes(val)) this._select(val, false);
    }
    _emit() {
      this.dispatchEvent(new CustomEvent('motion-change', {
        bubbles: true, composed: true, detail: { value: this._value }
      }));
    }
    _render() {
      const label = this.getAttribute('label') || '对齐方式';
      const init = this.getAttribute('value');
      if (['left', 'center', 'right'].includes(init)) this._value = init;
      const icon = (rows) => `<svg viewBox="0 0 24 24" aria-hidden="true">${rows.map(([x, y, w]) =>
        `<rect x="${x}" y="${y}" width="${w}" height="2.4" rx="1.2" fill="currentColor"/>`).join('')}</svg>`;
      const icons = {
        left: icon([[3, 4, 18], [3, 9, 11], [3, 14, 15], [3, 19, 8]]),
        center: icon([[3, 4, 18], [6.5, 9, 11], [4.5, 14, 15], [8, 19, 8]]),
        right: icon([[3, 4, 18], [10, 9, 11], [6, 14, 15], [13, 19, 8]])
      };
      const names = { left: '左对齐', center: '居中对齐', right: '右对齐' };
      this.shadowRoot.innerHTML = `
      <style>
        :host{display:block;width:min(420px,100%);font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;-webkit-tap-highlight-color:transparent}
        *{box-sizing:border-box}
        .base{position:relative;display:flex;padding:8px;border-radius:26px;overflow:hidden;isolation:isolate;
          background:linear-gradient(115deg,#ff8fb8,#ffb3d1 38%,#ff7aa8 62%,#ffc2da);
          box-shadow:inset 0 1px 0 #ffffffaa,inset 0 -8px 18px #e14f8a55,0 14px 30px #e14f8a33;touch-action:pan-y;user-select:none}
        .flow{position:absolute;inset:-60% -20%;z-index:0;pointer-events:none;opacity:.75;
          background:radial-gradient(38% 55% at 22% 30%,#ffffffcc,transparent 70%),
                     radial-gradient(34% 50% at 78% 72%,#ff5f9e88,transparent 70%),
                     radial-gradient(26% 40% at 55% 18%,#ffd9e9aa,transparent 70%);
          animation:drift 7s ease-in-out infinite alternate}
        @keyframes drift{from{transform:translateX(-4%) rotate(-2deg)}to{transform:translateX(4%) rotate(2deg)}}
        .slider{position:absolute;z-index:1;top:8px;bottom:8px;left:8px;width:calc((100% - 16px)/3);border-radius:19px;
          background:linear-gradient(160deg,#ffffffd9,#ffffff66 55%,#ffffff99);
          border:1px solid #ffffffee;backdrop-filter:blur(6px);
          box-shadow:0 8px 18px #c93d7755,inset 0 1px 0 #fff,inset 0 -6px 12px #ffffff55;
          transition:transform .52s cubic-bezier(.2,1.45,.3,1);transform-origin:center}
        .slider.jelly{animation:jelly .55s cubic-bezier(.2,1.4,.3,1)}
        @keyframes jelly{0%{scale:1 1}30%{scale:1.16 .82}55%{scale:.92 1.1}78%{scale:1.05 .96}100%{scale:1 1}}
        .dragging .slider{transition:none}
        button{position:relative;z-index:2;flex:1;height:58px;border:0;background:none;cursor:pointer;border-radius:19px;
          display:grid;place-items:center;color:#9c2b5c;transition:color .25s,transform .15s}
        button svg{width:26px;height:26px;pointer-events:none;transition:transform .3s cubic-bezier(.2,1.5,.3,1)}
        button[aria-checked="true"]{color:#5c1030;cursor:grab}
        button[aria-checked="true"] svg{transform:scale(1.14)}
        button:active{transform:scale(.94)}
        button:focus-visible{outline:2px solid #fff;outline-offset:-4px}
        .caption{margin-top:10px;text-align:center;font-size:13px;font-weight:600;letter-spacing:.14em;color:#b23a6e}
        @media (prefers-reduced-motion:reduce){.flow,.slider.jelly{animation:none}.slider{transition:none}}
      </style>
      <div class="base" role="radiogroup" aria-label="${label.replace(/"/g, '&quot;')}">
        <div class="flow"></div><div class="slider"></div>
        ${['left', 'center', 'right'].map(v =>
          `<button role="radio" data-v="${v}" aria-label="${names[v]}" aria-checked="false">${icons[v]}</button>`).join('')}
      </div>
      <div class="caption"></div>`;
      const root = this.shadowRoot;
      this._group = root.querySelector('.base');
      this._slider = root.querySelector('.slider');
      this._caption = root.querySelector('.caption');
      this._buttons = [...root.querySelectorAll('button')];
      this._names = names;
      this._buttons.forEach((b, i) => {
        b.addEventListener('click', () => { if (!this._moved) this._select(b.dataset.v, true); });
        b.addEventListener('keydown', (e) => {
          const map = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: 2 };
          if (!(e.key in map)) return;
          e.preventDefault();
          const n = Math.min(2, Math.max(0, map[e.key]));
          this._select(this._buttons[n].dataset.v, true);
          this._buttons[n].focus();
        });
      });
      this._bindDrag();
      this._select(this._value, false);
    }
    _bindDrag() {
      const base = this._group;
      let pid = null, startX = 0;
      const posOf = (x) => {
        const r = base.getBoundingClientRect();
        return Math.min(2, Math.max(0, (x - r.left - 8) / ((r.width - 16) / 3) - .5));
      };
      base.addEventListener('pointerdown', (e) => {
        if (!e.isPrimary || e.button !== 0) return;
        pid = e.pointerId; startX = e.clientX; this._moved = false;
        base.setPointerCapture(pid);
      });
      base.addEventListener('pointermove', (e) => {
        if (e.pointerId !== pid) return;
        if (Math.abs(e.clientX - startX) > 5) this._moved = true;
        if (!this._moved) return;
        base.classList.add('dragging');
        const p = posOf(e.clientX);
        const stretch = 1 + Math.min(.22, Math.abs(e.movementX || 0) * .012);
        this._slider.style.transform = `translateX(${p * 100}%) scaleX(${stretch}) scaleY(${2 - stretch > .86 ? 2 - stretch : .86})`;
      });
      const end = (e) => {
        if (e.pointerId !== pid) return;
        pid = null;
        base.classList.remove('dragging');
        if (this._moved) {
          const idx = Math.round(posOf(e.clientX));
          this._select(this._buttons[idx].dataset.v, true);
          setTimeout(() => { this._moved = false; }, 0);
        }
      };
      base.addEventListener('pointerup', end);
      base.addEventListener('pointercancel', end);
    }
    _select(value, notify) {
      const changed = value !== this._value;
      this._value = value;
      const idx = ['left', 'center', 'right'].indexOf(value);
      this._slider.style.transform = `translateX(${idx * 100}%)`;
      this._slider.classList.remove('jelly');
      void this._slider.offsetWidth;
      this._slider.classList.add('jelly');
      this._buttons.forEach((b, i) => {
        b.setAttribute('aria-checked', String(i === idx));
        b.tabIndex = i === idx ? 0 : -1;
      });
      this._caption.textContent = this._names[value];
      if (notify && changed) this._emit();
      else if (notify && !changed) this._emit();
    }
  }
  customElements.define(tag, AlignSwitchV2);
})();
