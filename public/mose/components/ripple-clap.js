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
        .hand{transition:transform .28s,background .24s;position:absolute;left:50%;top:35%;width:40cqw;translate:-50%;transform-origin:50% 78%;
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
              <stop offset="0" stop-color="#f4f4f4"/><stop offset=".4" stop-color="#d6d6d6"/>
              <stop offset=".75" stop-color="#a8a8a8"/><stop offset="1" stop-color="#7c7c7c"/>
            </linearGradient>
            <linearGradient id="finger" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stop-color="#e8e8e8"/><stop offset=".5" stop-color="#c9c9c9"/><stop offset="1" stop-color="#8e8e8e"/>
            </linearGradient>
            <filter id="sticker" x="-20%" y="-20%" width="140%" height="140%">
              <feMorphology in="SourceAlpha" operator="dilate" radius="4.5" result="d"/>
              <feFlood flood-color="#ffffff"/><feComposite in2="d" operator="in" result="o"/>
              <feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <g filter="url(#sticker)">
            <g fill="url(#finger)" stroke="#6f6f6f" stroke-width="1.4">
              <path d="M64 150 L40 116 Q28 100 38 90 Q49 80 62 94 L84 122 Q92 132 86 146 Q78 158 64 150Z"/>
              <path d="M76 118 L70 52 Q69 34 81 33 Q93 32 94 50 L97 116 Q86 124 76 118Z"/>
              <path d="M98 114 L99 34 Q100 15 112 15 Q124 15 124 34 L124 114 Q111 120 98 114Z"/>
              <path d="M126 116 L131 46 Q133 28 145 30 Q157 32 154 50 L147 118 Q136 123 126 116Z"/>
              <path d="M148 124 L160 76 Q164 60 175 64 Q186 68 181 84 L166 132 Q156 134 148 124Z"/>
            </g>
            <path d="M72 262 L76 168 Q74 124 98 110 Q122 100 146 112 Q166 126 162 170 L148 262 Z" fill="url(#skin)"/>
            <path d="M76 168 Q100 148 128 152 Q152 156 162 170 L148 262 L92 262 Q78 214 76 168Z" fill="#8a8a8a" opacity=".38"/>
            <path d="M92 112 Q84 180 92 262 L112 262 Q104 180 108 116Z" fill="#ffffff" opacity=".2"/>
            <g stroke="#5a5a5a" fill="none" stroke-linecap="round">
              <path d="M82 132 Q104 150 134 148 Q152 147 162 136" stroke-width="2.4" opacity=".55"/>
              <path d="M86 168 Q110 154 140 162" stroke-width="2.2" opacity=".45"/>
              <path d="M94 196 Q116 186 140 192" stroke-width="2" opacity=".4"/>
              <path d="M72 78 Q82 74 92 78 M100 60 Q112 56 123 60 M133 72 Q144 68 153 72 M160 100 Q170 97 179 101" stroke-width="1.8" opacity=".4"/>
            </g>
            <g fill="#efefef" opacity=".9">
              <ellipse cx="82" cy="43" rx="6.5" ry="9"/><ellipse cx="112" cy="26" rx="6.5" ry="9.5"/>
              <ellipse cx="143" cy="41" rx="6" ry="8.5"/><ellipse cx="171" cy="74" rx="5" ry="7.5"/>
              <ellipse cx="45" cy="97" rx="7" ry="5" transform="rotate(-42 45 97)"/>
            </g>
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
      ctx.fillStyle = '#dfe5ee';
      const cols = 6 * 6 - 1, rows = 7;
      const dot = Math.min(w * .82 / cols, h * .62 / rows);
      const x0 = (w - cols * dot) / 2, y0 = (h - rows * dot) / 2;
      [...text].forEach((ch, di) => {
        DIGITS[ch].forEach((row, ry) => [...row].forEach((bit, rx) => {
          if (bit !== '1') return;
          ctx.beginPath();
          ctx.arc(x0 + (di * 6 + rx + .5) * dot, y0 + (ry + .5) * dot, dot * .34, 0, 7);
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
