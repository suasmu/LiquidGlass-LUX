(() => {
  const tag = 'motion-glyph-wheel-v2';
  if (customElements.get(tag)) return;

  class GlyphWheelV2 extends HTMLElement {
    static get observedAttributes() { return ['label', 'days']; }
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._days = 6;
      this._checkedToday = false;
      this._raf = 0;
    }
    connectedCallback() { this._render(); }
    disconnectedCallback() { cancelAnimationFrame(this._raf); }
    attributeChangedCallback(name, _o, val) {
      if (!this._numCol) return;
      if (name === 'label') this._btn.setAttribute('aria-label', val || '今日打卡');
      if (name === 'days') {
        const d = parseInt(val, 10);
        if (Number.isFinite(d) && d >= 0) { this._days = d; this._paint(false); }
      }
    }
    _emit() {
      this.dispatchEvent(new CustomEvent('motion-change', {
        bubbles: true, composed: true,
        detail: { value: this._days, days: this._days, checkedToday: this._checkedToday }
      }));
    }
    _render() {
      const label = (this.getAttribute('label') || '今日打卡').replace(/"/g, '&quot;');
      const d = parseInt(this.getAttribute('days'), 10);
      if (Number.isFinite(d) && d >= 0) this._days = d;
      this.shadowRoot.innerHTML = `
      <style>
        :host{display:block;width:min(420px,100%);font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;-webkit-tap-highlight-color:transparent}
        *{box-sizing:border-box}
        .card{position:relative;padding:22px 22px 18px;border-radius:28px;overflow:hidden;color:#fff7ed;
          background:radial-gradient(120% 140% at 18% 0%,#5b2a12,#2a1408 55%,#1a0d05);
          box-shadow:0 20px 40px #3a1c0838,inset 0 1px 0 #ffb37a33}
        .top{display:flex;align-items:center;gap:18px}
        .flameBox{position:relative;flex:none;width:96px;height:96px;display:grid;place-items:center}
        canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
        .flame{width:58px;height:72px;filter:drop-shadow(0 6px 16px #ff7a1a88);transform-origin:50% 88%;
          animation:flick 1.6s ease-in-out infinite}
        @keyframes flick{0%,100%{transform:scale(1,1) rotate(-1.6deg)}50%{transform:scale(.96,1.06) rotate(1.8deg)}}
        .flame.out{opacity:.28;filter:grayscale(.7)}
        .meta{flex:1;min-width:0}
        .title{font-size:13px;font-weight:700;letter-spacing:.22em;color:#ffb37a}
        .count{display:flex;align-items:baseline;gap:8px;margin-top:2px}
        .numWin{height:56px;overflow:hidden}
        .numCol{display:flex;flex-direction:column;transition:transform .7s cubic-bezier(.2,1.25,.3,1)}
        .numCol span{height:56px;line-height:56px;font-size:52px;font-weight:800;font-variant-numeric:tabular-nums;
          background:linear-gradient(180deg,#fff3d6,#ffb703);-webkit-background-clip:text;background-clip:text;color:transparent}
        .unit{font-size:16px;font-weight:700;color:#ffd9b0}
        .sub{font-size:12.5px;color:#e8b98d;margin-top:2px}
        button{flex:none;border:0;cursor:pointer;padding:13px 20px;border-radius:999px;font:inherit;font-size:15px;font-weight:800;
          color:#3a1700;background:linear-gradient(160deg,#ffd166,#ff8500);
          box-shadow:0 10px 20px #ff850055,inset 0 1px 0 #fffb;transition:transform .15s,opacity .2s}
        button:active{transform:scale(.93)}
        button:focus-visible{outline:2px solid #ffd166;outline-offset:3px}
        button[disabled]{opacity:.55;cursor:default}
        .week{margin-top:18px}
        .track{position:relative;height:8px;border-radius:99px;background:#ffffff1f;overflow:hidden}
        .fill{position:absolute;inset:0;width:0;border-radius:99px;
          background:linear-gradient(90deg,#ff8500,#ffd166);transition:width .7s cubic-bezier(.2,1.2,.3,1)}
        .ticks{display:flex;justify-content:space-between;margin-top:10px}
        .tick{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:11px;color:#c98d5f;
          transition:transform .5s cubic-bezier(.2,1.5,.3,1),color .3s}
        .tick i{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12px;
          background:#ffffff14;border:1px solid #ffffff26;transition:background .3s,transform .5s cubic-bezier(.2,1.6,.3,1)}
        .tick.done{color:#ffd9b0}
        .tick.done i{background:linear-gradient(160deg,#ffb703,#ff6d00);color:#fff;border-color:transparent}
        .tick.today{transform:translateY(-4px) scale(1.12);color:#fff}
        .tick.today i{box-shadow:0 0 0 2px #ffd166,0 8px 16px #ff850066}
        @media (prefers-reduced-motion:reduce){.flame{animation:none}.numCol,.fill,.tick,.tick i{transition:none}}
      </style>
      <div class="card">
        <div class="top">
          <div class="flameBox">
            <canvas width="192" height="192"></canvas>
            <svg class="flame" viewBox="0 0 60 76" aria-hidden="true">
              <defs><linearGradient id="fg" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stop-color="#ff5e00"/><stop offset=".55" stop-color="#ff9500"/><stop offset="1" stop-color="#ffd60a"/>
              </linearGradient></defs>
              <path fill="url(#fg)" d="M30 2c3 14 20 20 20 40a20 22 0 1 1-40 0C10 30 18 24 21 15c2 6 5 9 8 10C27 17 28 9 30 2z"/>
              <path fill="#fff3c4" d="M30 40c5 5 9 9 9 15a9 10 0 1 1-18 0c0-6 4-10 9-15z"/>
            </svg>
          </div>
          <div class="meta">
            <div class="title">连续打卡</div>
            <div class="count"><div class="numWin"><div class="numCol"></div></div><span class="unit">天</span></div>
            <div class="sub"></div>
          </div>
          <button type="button" aria-label="${label}">打卡</button>
        </div>
        <div class="week">
          <div class="track"><div class="fill"></div></div>
          <div class="ticks">${['一', '二', '三', '四', '五', '六', '日'].map(d =>
            `<div class="tick"><i>·</i><span>周${d}</span></div>`).join('')}</div>
        </div>
      </div>`;
      const root = this.shadowRoot;
      this._btn = root.querySelector('button');
      this._flame = root.querySelector('.flame');
      this._canvas = root.querySelector('canvas');
      this._numCol = root.querySelector('.numCol');
      this._sub = root.querySelector('.sub');
      this._fill = root.querySelector('.fill');
      this._ticks = [...root.querySelectorAll('.tick')];
      this._btn.addEventListener('click', () => this._checkIn());
      this._paint(false);
    }
    _paint(animate) {
      const days = this._days;
      const from = animate ? days - 1 : days;
      this._numCol.replaceChildren(...[from, days].map(n => {
        const s = document.createElement('span'); s.textContent = n; return s;
      }));
      this._numCol.style.transition = 'none';
      this._numCol.style.transform = 'translateY(0)';
      if (animate) {
        requestAnimationFrame(() => requestAnimationFrame(() => {
          this._numCol.style.transition = '';
          this._numCol.style.transform = 'translateY(-56px)';
        }));
      } else {
        this._numCol.replaceChildren(Object.assign(document.createElement('span'), { textContent: days }));
      }
      const inWeek = ((days - 1) % 7 + 7) % 7; // 0-based position inside current week
      const doneCount = days === 0 ? 0 : inWeek + 1;
      this._ticks.forEach((t, i) => {
        t.classList.toggle('done', i < doneCount);
        t.classList.toggle('today', this._checkedToday && i === inWeek && days > 0);
        t.querySelector('i').textContent = i < doneCount ? '✓' : '·';
      });
      this._fill.style.width = (doneCount / 7 * 100) + '%';
      this._sub.textContent = this._checkedToday
        ? '今日已打卡，火苗正旺'
        : (days > 0 ? '点「打卡」，让火苗继续烧' : '点「打卡」，点燃第一天');
      this._btn.disabled = this._checkedToday;
      this._btn.textContent = this._checkedToday ? '已打卡' : '打卡';
      this._flame.classList.toggle('out', days === 0 && !this._checkedToday);
    }
    _checkIn() {
      if (this._checkedToday) return;
      this._checkedToday = true;
      this._days += 1;
      this._burst();
      this._paint(true);
      this._emit();
    }
    _burst() {
      const ctx = this._canvas.getContext('2d');
      const cx = 96, cy = 104;
      const parts = Array.from({ length: 46 }, (_, i) => {
        const a = (i / 46) * Math.PI * 2 + Math.random() * .4;
        return {
          a, r: 8 + Math.random() * 14, vr: 1.6 + Math.random() * 2.6,
          size: 2 + Math.random() * 4.5, hue: 18 + Math.random() * 34, spin: (Math.random() - .5) * .12
        };
      });
      const t0 = performance.now(), DUR = 1150;
      const frame = (now) => {
        const t = Math.min(1, (now - t0) / DUR);
        ctx.clearRect(0, 0, 192, 192);
        // phase 1 (0-.45): embers scatter out; phase 2 (.45-1): spiral back and re-form
        const out = t < .45 ? (t / .45) : 1 - ((t - .45) / .55);
        const ease = out * out * (3 - 2 * out);
        this._flame.style.opacity = String(.15 + .85 * (t < .45 ? 1 - ease * .85 : ease));
        for (const p of parts) {
          const ang = p.a + p.spin * t * 22;
          const rad = p.r + ease * (46 + p.vr * 12);
          const x = cx + Math.cos(ang) * rad;
          const y = cy + Math.sin(ang) * rad * .92 - ease * 16;
          const s = p.size * (1 - t * .35);
          ctx.beginPath();
          ctx.fillStyle = `hsla(${p.hue},100%,${58 + ease * 14}%,${.95 - t * .25})`;
          ctx.shadowColor = '#ff8500'; ctx.shadowBlur = 10;
          ctx.arc(x, y, Math.max(.6, s), 0, Math.PI * 2);
          ctx.fill();
        }
        if (t < 1) this._raf = requestAnimationFrame(frame);
        else { ctx.clearRect(0, 0, 192, 192); this._flame.style.opacity = ''; }
      };
      cancelAnimationFrame(this._raf);
      this._raf = requestAnimationFrame(frame);
    }
  }
  customElements.define(tag, GlyphWheelV2);
})();
