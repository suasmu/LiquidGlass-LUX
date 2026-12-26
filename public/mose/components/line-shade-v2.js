(() => {
  const tag = 'motion-line-shade-v2';
  if (customElements.get(tag)) return;

  const STEPS = [
    { name: '已下单', note: '订单确认中', glyph: ['01110', '10001', '10101', '10001', '01110'] },
    { name: '打包中', note: '正在装箱', glyph: ['11111', '10001', '11111', '10001', '11111'] },
    { name: '已发货', note: '包裹出库', glyph: ['00100', '01110', '10101', '00100', '01110'] },
    { name: '运输中', note: '干线转运', glyph: ['11110', '00010', '01110', '10000', '11111'] },
    { name: '派送中', note: '骑手取件', glyph: ['01110', '10001', '01110', '00100', '01110'] },
    { name: '已签收', note: '投递完成', glyph: ['00001', '00010', '10100', '01000', '00100'] }
  ];

  class LineShadeV2 extends HTMLElement {
    static get observedAttributes() { return ['label', 'step']; }
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._step = 1;
    }
    connectedCallback() { this._render(); }
    attributeChangedCallback(name, _o, val) {
      if (!this._capsule) return;
      if (name === 'label') this._capsule.setAttribute('aria-label', val || '进度');
      if (name === 'step') {
        const s = parseInt(val, 10);
        if (Number.isFinite(s)) this._go(Math.min(STEPS.length - 1, Math.max(0, s)), false);
      }
    }
    _emit() {
      this.dispatchEvent(new CustomEvent('motion-change', {
        bubbles: true, composed: true,
        detail: { value: this._step, step: this._step, name: STEPS[this._step].name, total: STEPS.length }
      }));
    }
    _render() {
      const label = (this.getAttribute('label') || '配送进度，点击推进').replace(/"/g, '&quot;');
      const init = parseInt(this.getAttribute('step'), 10);
      if (Number.isFinite(init)) this._step = Math.min(STEPS.length - 1, Math.max(0, init));
      this.shadowRoot.innerHTML = `
      <style>
        :host{display:block;width:min(420px,100%);font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;-webkit-tap-highlight-color:transparent}
        *{box-sizing:border-box}
        .capsule{position:relative;border:0;width:100%;cursor:pointer;text-align:left;color:#f5f5f2;
          padding:20px 22px 18px;border-radius:34px;font:inherit;
          background:linear-gradient(155deg,#26262b,#0c0c0e 58%,#17171b);
          box-shadow:0 22px 42px #0c0c0e45,inset 0 1px 0 #ffffff2b,inset 0 -12px 24px #00000090;
          transition:transform .16s}
        .capsule:active{transform:scale(.985)}
        .capsule:focus-visible{outline:2px solid #a3e635;outline-offset:3px}
        .row{display:flex;align-items:center;gap:16px}
        .badge{flex:none;width:64px;height:64px;border-radius:18px;display:grid;place-items:center;
          background:radial-gradient(circle at 32% 26%,#3a3a41,#17171b 72%);
          box-shadow:inset 0 1px 0 #ffffff2e,inset 0 -6px 12px #000c,0 8px 16px #0008}
        .grid{position:relative;width:40px;height:40px}
        .px{position:absolute;width:7px;height:7px;border-radius:2px;background:#a3e635;
          box-shadow:0 0 7px #a3e63599;transition:transform .55s cubic-bezier(.2,1.45,.3,1),opacity .3s,background .3s}
        .px.off{opacity:.13;background:#8b8b93;box-shadow:none}
        .mid{flex:1;min-width:0}
        .prev,.next{font-size:12px;letter-spacing:.14em;color:#7d7d86;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
          transition:opacity .3s,transform .45s cubic-bezier(.2,1.3,.3,1)}
        .now{font-size:24px;font-weight:800;letter-spacing:.06em;line-height:1.25;margin:2px 0}
        .now small{font-size:13px;font-weight:600;color:#b9e986;margin-left:8px;letter-spacing:.1em}
        .pct{flex:none;font-size:15px;font-weight:800;color:#a3e635;font-variant-numeric:tabular-nums}
        .segs{display:flex;gap:6px;margin-top:16px}
        .segs i{flex:1;height:6px;border-radius:99px;background:#ffffff1c;overflow:hidden;position:relative}
        .segs i::after{content:"";position:absolute;inset:0;border-radius:99px;background:linear-gradient(90deg,#65a30d,#a3e635);
          transform:scaleX(0);transform-origin:left;transition:transform .5s cubic-bezier(.2,1.2,.3,1)}
        .segs i.done::after{transform:scaleX(1)}
        .segs i.cur::after{transform:scaleX(.55);animation:pulse 1.4s ease-in-out infinite}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.45}}
        .foot{display:flex;justify-content:space-between;margin-top:12px;font-size:12px;color:#7d7d86;letter-spacing:.1em}
        .foot b{color:#d6d6dc}
        @media (prefers-reduced-motion:reduce){.px,.segs i::after,.prev,.next{transition:none}.segs i.cur::after{animation:none}}
      </style>
      <button type="button" class="capsule" aria-label="${label}">
        <span class="row">
          <span class="badge"><span class="grid"></span></span>
          <span class="mid">
            <span class="prev"></span>
            <span class="now"></span>
            <span class="next"></span>
          </span>
          <span class="pct"></span>
        </span>
        <span class="segs">${STEPS.map(() => '<i></i>').join('')}</span>
        <span class="foot"><span>点击胶囊推进 · ← 回退</span><b></b></span>
      </button>`;
      const root = this.shadowRoot;
      this._capsule = root.querySelector('.capsule');
      this._prev = root.querySelector('.prev');
      this._now = root.querySelector('.now');
      this._next = root.querySelector('.next');
      this._pct = root.querySelector('.pct');
      this._count = root.querySelector('.foot b');
      this._segs = [...root.querySelectorAll('.segs i')];
      const grid = root.querySelector('.grid');
      this._pixels = [];
      for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
        const px = document.createElement('i');
        px.className = 'px';
        px.style.left = (c * 8.25) + 'px';
        px.style.top = (r * 8.25) + 'px';
        px.style.transitionDelay = ((r + c) * 28) + 'ms';
        grid.append(px);
        this._pixels.push(px);
      }
      this._capsule.addEventListener('click', () => {
        this._go(this._step >= STEPS.length - 1 ? 0 : this._step + 1, true);
      });
      this._capsule.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); this._go(Math.min(STEPS.length - 1, this._step + 1), true); }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); this._go(Math.max(0, this._step - 1), true); }
      });
      this._paint();
    }
    _go(step, notify) {
      const changed = step !== this._step;
      this._step = step;
      this._paint();
      if (notify && changed) this._emit();
    }
    _paint() {
      const s = this._step, cur = STEPS[s];
      this._prev.textContent = s > 0 ? '↑ ' + STEPS[s - 1].name : '↑ 起点';
      this._prev.style.opacity = s > 0 ? '.85' : '.4';
      this._now.innerHTML = '';
      this._now.append(document.createTextNode(cur.name));
      const small = document.createElement('small');
      small.textContent = cur.note;
      this._now.append(small);
      this._next.textContent = s < STEPS.length - 1 ? '↓ ' + STEPS[s + 1].name : '↓ 已完成，点击重开';
      this._next.style.opacity = s < STEPS.length - 1 ? '.85' : '.55';
      this._pct.textContent = Math.round((s + 1) / STEPS.length * 100) + '%';
      this._count.textContent = `${s + 1} / ${STEPS.length}`;
      this._segs.forEach((seg, i) => {
        seg.className = i < s ? 'done' : (i === s ? (s === STEPS.length - 1 ? 'done' : 'cur') : '');
      });
      // pixel badge rearranges: lit cells fly in from a scattered offset
      const glyph = cur.glyph.join('');
      this._pixels.forEach((px, i) => {
        const on = glyph[i] === '1';
        px.classList.toggle('off', !on);
        const dx = ((i * 37) % 5 - 2) * 7, dy = ((i * 53) % 5 - 2) * 7;
        px.style.transform = 'translate(0,0) scale(1)';
        if (on) {
          px.animate(
            [{ transform: `translate(${dx}px,${dy}px) scale(.3) rotate(45deg)` },
             { transform: 'translate(0,0) scale(1.25) rotate(0deg)', offset: .7 },
             { transform: 'translate(0,0) scale(1)' }],
            { duration: 560, delay: (i % 5 + Math.floor(i / 5)) * 26, easing: 'cubic-bezier(.2,1.4,.3,1)' }
          );
        }
      });
      this._capsule.setAttribute('aria-valuetext', `${cur.name}，第 ${s + 1} 步，共 ${STEPS.length} 步`);
    }
  }
  customElements.define(tag, LineShadeV2);
})();
