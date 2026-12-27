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
        .counter{position:absolute;left:50%;top:4cqw;translate:-50%;width:59.6cqw;height:15.7cqw;border-radius:4.6cqw;
          background:linear-gradient(180deg,#24252a,#141418 55%,#0b0b0e);box-shadow:inset 0 1px 0 #ffffff26,0 2.5cqw 5cqw #14161c2e}
        .counter canvas{display:block;width:100%;height:100%}
        .hand{position:absolute;left:50%;top:34%;width:43cqw;translate:-50%;transform-origin:50% 78%;
          filter:drop-shadow(0 2.2cqw 2.4cqw #1c1e2638);will-change:transform}
        .hand svg{display:block;width:100%;height:auto;overflow:visible}
        .ring{position:absolute;left:50%;top:63%;width:10cqw;aspect-ratio:1;border:.55cqw solid #8a8f95;border-radius:50%;
          translate:-50% -50%;opacity:0;pointer-events:none}
        @media(prefers-reduced-motion:reduce){.ring{display:none}}
      </style>
      <button type="button" aria-label="点击手掌击掌计数">
        <span class="counter"><canvas aria-hidden="true"></canvas></span>
        <span class="hand" aria-hidden="true"><svg viewBox="0 0 200 262">
          <defs>
            <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#f2f2f2"/><stop offset=".45" stop-color="#cfcfcf"/>
              <stop offset=".78" stop-color="#a3a3a3"/><stop offset="1" stop-color="#7e7e7e"/>
            </linearGradient>
            <filter id="sticker" x="-20%" y="-20%" width="140%" height="140%">
              <feMorphology in="SourceAlpha" operator="dilate" radius="4.5" result="d"/>
              <feFlood flood-color="#ffffff"/><feComposite in2="d" operator="in" result="o"/>
              <feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <g filter="url(#sticker)">
            <g fill="url(#skin)">
              <path d="M82 262 L80 182 Q78 154 58 140 L24 114 Q10 103 20 90 Q29 79 44 88 L70 104 Q64 78 68 46 Q69 30 81 30 Q93 30 94 46 L95 96 L97 30 Q98 14 110 14 Q122 14 122 31 L122 94 L124 40 Q125 25 137 26 Q149 27 148 43 L145 98 L150 68 Q152 54 163 57 Q174 60 170 75 L160 120 Q168 154 156 188 L140 262 Z"/>
            </g>
            <path d="M84 176 Q104 162 128 168 Q148 172 156 184 L140 262 L86 262 Z" fill="#8f8f8f" opacity=".45"/>
            <path d="M95 52 L96 140 M122 48 L122 138 M145 56 L142 140" stroke="#5c5c5c" stroke-width="2.6" fill="none" opacity=".6" stroke-linecap="round"/>
            <path d="M70 104 Q86 124 108 128 L104 262 L86 262 L82 170 Q76 132 70 104Z" fill="#ffffff" opacity=".22"/>
            <path d="M78 108 Q96 128 122 130 Q144 131 160 118" stroke="#5f5f5f" stroke-width="2.6" fill="none" opacity=".5" stroke-linecap="round"/>
            <path d="M86 168 Q108 156 132 164 M92 192 Q112 184 134 190" stroke="#666" stroke-width="2.2" fill="none" opacity=".42" stroke-linecap="round"/>
            <g fill="#e9e9e9" opacity=".85">
              <ellipse cx="81" cy="42" rx="7" ry="9.5"/><ellipse cx="110" cy="27" rx="7" ry="10"/>
              <ellipse cx="136" cy="39" rx="6.5" ry="9"/><ellipse cx="160" cy="68" rx="5.5" ry="8"/>
              <ellipse cx="30" cy="99" rx="7.5" ry="5.5" transform="rotate(-38 30 99)"/>
            </g>
            <path d="M76 44 Q80 92 84 150 L86 262 L98 262 L96 120 Q94 70 92 34 Q82 28 76 44Z" fill="#ffffff" opacity=".28"/>
          </g>
        </svg></span>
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
      const cell = Math.min(w / 42, h / 11.5), dot = cell * .34;
      const totalW = cell * (6 * 6 - 1), x0 = (w - totalW) / 2, y0 = (h - cell * 7) / 2;
      [...text].forEach((ch, i) => {
        DIGITS[ch].forEach((row, y) => [...row].forEach((bit, x) => {
          ctx.beginPath();
          ctx.arc(x0 + (i * 6 + x) * cell + cell / 2, y0 + y * cell + cell / 2, dot, 0, Math.PI * 2);
          ctx.fillStyle = bit === '1' ? '#c3cad4' : '#ffffff14';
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
