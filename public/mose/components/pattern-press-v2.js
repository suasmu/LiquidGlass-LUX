(() => {
  const tag = 'motion-pattern-press-v2';
  if (customElements.get(tag)) return;
  const PHOTOS = [
    { name: '晨雾山谷', bg: 'linear-gradient(180deg,#cfe8ff,#8fc3e8 45%,#4a7fa5)', sun: '#fff6d8', hill: '#2e5d7c' },
    { name: '落日海滩', bg: 'linear-gradient(180deg,#ffd9a0,#ff9e7d 48%,#c95d7b)', sun: '#fff1c9', hill: '#7c3a5d' },
    { name: '夜樱小径', bg: 'linear-gradient(180deg,#2c2350,#5d3a72 55%,#96608a)', sun: '#ffe9f4', hill: '#241a3e' },
    { name: '青柠市集', bg: 'linear-gradient(180deg,#eaf7c8,#a8dd8a 50%,#5da85e)', sun: '#fffbe0', hill: '#33663a' },
    { name: '雪原极光', bg: 'linear-gradient(180deg,#0d2b3e,#175263 55%,#7fb8a4)', sun: '#d8fff0', hill: '#e8f4f6' }
  ];

  class PatternPressV2 extends HTMLElement {
    static observedAttributes = ['label'];
    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `
        <style>
          :host{display:block;width:min(420px,100%);max-width:100%;font-family:system-ui,-apple-system,"PingFang SC",sans-serif}
          *{box-sizing:border-box}
          .wrap{background:linear-gradient(170deg,#fdf6ec,#f3e6d4);border:1px solid #e8d9c2;border-radius:22px;padding:16px 16px 8px;color:#4a3826;overflow:hidden}
          .cap{margin:0 2px 4px;font-size:13px;letter-spacing:.12em;color:#a98a64;display:flex;justify-content:space-between}
          .cap b{font-size:15px;color:#4a3826;letter-spacing:.02em}
          .stack{position:relative;height:252px;margin-top:8px}
          .card{position:absolute;left:50%;top:8px;width:74%;aspect-ratio:4/3;border-radius:18px;overflow:hidden;
            box-shadow:0 24px 44px rgba(120,80,30,.32),0 0 0 6px rgba(255,255,255,.75),0 0 42px rgba(255,205,130,.5);
            transition:transform .65s cubic-bezier(.25,.9,.25,1.08),opacity .5s;cursor:pointer}
          .card .sun{position:absolute;right:16%;top:16%;width:44px;height:44px;border-radius:50%;box-shadow:0 0 34px 10px rgba(255,240,200,.75)}
          .card .hill{position:absolute;left:-12%;right:-12%;bottom:-26%;height:58%;border-radius:50% 50% 0 0;opacity:.9}
          .card .hill2{position:absolute;left:22%;right:-30%;bottom:-34%;height:56%;border-radius:50%;opacity:.55;background:#000}
          .card .tag{position:absolute;left:14px;bottom:12px;background:rgba(255,255,255,.82);backdrop-filter:blur(4px);
            padding:5px 12px;border-radius:99px;font-size:12.5px;font-weight:600;color:#4a3826}
          .arc{position:relative;height:92px;margin-top:2px}
          .arc svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
          .tab{position:absolute;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;border:3px solid #fff;
            cursor:pointer;padding:0;box-shadow:0 8px 18px rgba(120,80,30,.3);transition:transform .3s cubic-bezier(.2,.9,.3,1.5),box-shadow .3s}
          .tab:hover{transform:scale(1.14)}
          .tab.on{transform:scale(1.28);box-shadow:0 12px 26px rgba(120,80,30,.42),0 0 0 3px #e8a34c}
          .tab:focus-visible{outline:2px solid #c97b2d;outline-offset:3px}
          .now{text-align:center;font-size:13px;color:#8a6d48;margin:0 0 8px}
          .now b{color:#4a3826}
        </style>
        <div class="wrap">
          <p class="cap"><b class="title">弧形分页</b><span>PATTERN · PRESS</span></p>
          <div class="stack"></div>
          <div class="arc">
            <svg viewBox="0 0 388 92" preserveAspectRatio="none" aria-hidden="true">
              <path d="M 34 78 Q 194 -34 354 78" fill="none" stroke="#d9c39c" stroke-width="2" stroke-dasharray="3 6" stroke-linecap="round"/>
            </svg>
          </div>
          <p class="now"></p>
        </div>`;
      this.title = root.querySelector('.title');
      this.now = root.querySelector('.now');
      this.idx = 0;
      const stack = root.querySelector('.stack');
      this.cards = PHOTOS.map((p, i) => {
        const c = document.createElement('div');
        c.className = 'card'; c.style.background = p.bg;
        c.innerHTML = `<div class="sun" style="background:${p.sun}"></div>
          <div class="hill" style="background:${p.hill}"></div><div class="hill2"></div>
          <span class="tag">${p.name}</span>`;
        c.addEventListener('click', () => this.select((this.idx + 1) % PHOTOS.length));
        stack.appendChild(c); return c;
      });
      const arc = root.querySelector('.arc');
      this.tabs = PHOTOS.map((p, i) => {
        const u = i / (PHOTOS.length - 1);
        // point on quadratic arc (34,78)-(194,-34)-(354,78), in % of 388x92
        const x = (1-u)*(1-u)*34 + 2*(1-u)*u*194 + u*u*354;
        const y = (1-u)*(1-u)*78 + 2*(1-u)*u*(-34) + u*u*78;
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'tab'; b.style.background = p.bg;
        b.style.left = (x / 388 * 100) + '%'; b.style.top = (y / 92 * 100) + '%';
        b.setAttribute('aria-label', p.name);
        b.addEventListener('click', () => this.select(i));
        arc.appendChild(b); return b;
      });
      this.render(false);
    }
    render(emit = true) {
      const n = PHOTOS.length;
      this.cards.forEach((c, i) => {
        const off = (i - this.idx + n) % n; // 0 = front
        const depth = Math.min(off, 3);
        const rot = off === 0 ? 0 : (off % 2 ? 1 : -1) * (3 + depth * 2.4);
        c.style.transform = `translateX(-50%) translateY(${depth * 13}px) rotate(${rot}deg) scale(${1 - depth * .055})`;
        c.style.zIndex = String(20 - off);
        c.style.opacity = off > 3 ? '0' : '1';
        c.style.pointerEvents = off === 0 ? 'auto' : 'none';
      });
      this.tabs.forEach((t, i) => t.classList.toggle('on', i === this.idx));
      this.now.innerHTML = `<b>${PHOTOS[this.idx].name}</b> · ${this.idx + 1} / ${n}，点卡片翻下一张`;
      if (emit) this.dispatchEvent(new CustomEvent('motion-change', {
        bubbles: true, composed: true,
        detail: { index: this.idx, name: PHOTOS[this.idx].name }
      }));
    }
    select(i) { this.idx = i; this.render(true); }
    attributeChangedCallback(name, _o, v) { if (name === 'label' && v) this.title.textContent = v; }
  }
  customElements.define(tag, PatternPressV2);
})();
