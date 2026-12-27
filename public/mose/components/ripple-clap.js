(() => {
  const tag = 'motion-ripple-clap';
  if (customElements.get(tag)) return;
  // Mose 现版：黑白摄影剪纸手掌按下时弹起并发出涟漪，上方六位点阵屏记录次数。
  // 自然尺寸即展开尺寸 394×370，内部用 cqw 随宿主宽度缩放，不硬缩放。
  const DIGITS = {
    '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
    '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
    '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
    '3': ['11111', '00010', '00100', '00010', '00001', '10001', '01110'],
    '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
    '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
    '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
    '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
    '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
    '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100']
  };
  class RippleClap extends HTMLElement {
    static observedAttributes = ['count'];
    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => this.setAttribute('data-mk-pointer', ''), true);
      this.addEventListener('keydown', e => { if (/^(Tab|Arrow|Home|End|Page)/.test(e.key)) keyboard(); }, true);
      this.addEventListener('blur', keyboard);
      root.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(100%,394px);container-type:inline-size;color:#191a1e;color-scheme:light;
          font:500 15px/1.32 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",sans-serif;letter-spacing:0}
        *{box-sizing:border-box}
        button{position:relative;display:block;width:100%;aspect-ratio:394/370;border:0;padding:0;background:none;cursor:pointer;
          touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:focus-visible{outline:2px solid #3869b8;outline-offset:4px;border-radius:6cqw}
        .counter{position:absolute;left:50%;top:4cqw;translate:-50%;width:59.6cqw;height:19.8cqw;border-radius:5cqw;
          background:linear-gradient(180deg,#24252a,#141418 55%,#0b0b0e);box-shadow:inset 0 1px 0 #ffffff26,0 2.5cqw 5cqw #14161c2e}
        .counter canvas{display:block;width:100%;height:100%}
        .hand{transition:transform .28s,background .24s;position:absolute;left:50%;top:34%;width:38cqw;translate:-50%;transform-origin:50% 78%;
          filter:drop-shadow(0 2.2cqw 2.4cqw #1c1e2638);will-change:transform}
        .hand img{display:block;width:100%;height:auto;pointer-events:none}
        .ring{position:absolute;left:50%;top:63%;width:10cqw;aspect-ratio:1;border:.55cqw solid #8a8f95;border-radius:50%;
          translate:-50% -50%;opacity:0;pointer-events:none}
        @media(prefers-reduced-motion:reduce){.ring{display:none}}
      </style>
      <button type="button" aria-label="点击手掌击掌计数">
        <span class="counter"><canvas aria-hidden="true"></canvas></span>
        <span class="hand" aria-hidden="true"><img src="/mose/media/clap-hand.webp" alt="" draggable="false"></span>
      </button>`;
      this.button = root.querySelector('button');
      this.counter = root.querySelector('.counter');
      this.canvas = root.querySelector('canvas');
      this.hand = root.querySelector('.hand');
      this.reduced = matchMedia('(prefers-reduced-motion: reduce)');
      this.count = Math.max(0, parseInt(this.getAttribute('count'), 10) || 18);
      this.button.addEventListener('click', () => this.clap());
      this.ro = new ResizeObserver(() => this.draw());
    }
    connectedCallback() { this.ro.observe(this.counter); this.draw(); }
    disconnectedCallback() { this.ro.disconnect(); }
    attributeChangedCallback(name, oldValue, next) {
      if (name === 'count' && next !== oldValue && this.isConnected) {
        this.count = Math.max(0, parseInt(next, 10) || 0); this.draw();
      }
    }
    draw() {
      const w = this.counter.clientWidth, h = this.counter.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(2, devicePixelRatio || 1);
      this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(h * dpr);
      const ctx = this.canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      const text = String(this.count).padStart(6, '0').slice(-6);
      ctx.fillStyle = '#dfe5ee';
      const cols = 6 * 6 - 1, rows = 7;
      const dot = Math.min(w * .86 / cols, h * .68 / rows);
      const x0 = (w - cols * dot) / 2, y0 = (h - rows * dot) / 2;
      [...text].forEach((ch, di) => {
        DIGITS[ch].forEach((row, ry) => [...row].forEach((bit, rx) => {
          if (bit !== '1') return;
          ctx.beginPath();
          ctx.arc(x0 + (di * 6 + rx + .5) * dot, y0 + (ry + .5) * dot, dot * .27, 0, 7);
          ctx.fill();
        }));
      });
      this.button.setAttribute('aria-label', `点击手掌击掌计数，当前 ${this.count} 次`);
    }
    clap() {
      this.count += 1; this.draw();
      if (!this.reduced.matches) {
        this.hand.animate([
          { transform: 'scale(1) rotate(0deg)' },
          { transform: 'scale(.9) rotate(-4deg)', offset: .3 },
          { transform: 'scale(1.06) rotate(2deg)', offset: .62 },
          { transform: 'scale(1) rotate(0deg)' }
        ], { duration: 460, easing: 'cubic-bezier(.22,.89,.28,1.25)' });
        this.counter.animate(
          [{ scale: '1' }, { scale: '1.045', offset: .35 }, { scale: '1' }],
          { duration: 340, easing: 'cubic-bezier(.3,.8,.3,1.2)' });
        for (let i = 0; i < 3; i++) {
          const ring = document.createElement('span');
          ring.className = 'ring';
          this.button.append(ring);
          ring.animate([
            { transform: 'scale(.4)', opacity: .75 },
            { transform: `scale(${3.4 + i * 1.5})`, opacity: 0 }
          ], { duration: 720 + i * 140, delay: i * 90, easing: 'cubic-bezier(.16,.7,.3,1)' })
            .onfinish = () => ring.remove();
        }
      }
      this.dispatchEvent(new CustomEvent('clap', { bubbles: true, composed: true, detail: { count: this.count } }));
    }
  }
  customElements.define(tag, RippleClap);
})();
