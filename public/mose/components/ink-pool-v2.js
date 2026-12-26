(() => {
  const tag = 'motion-ink-pool-v2';
  if (customElements.get(tag)) return;
  const STATES = [
    { id: 'idle', name: '待机', desc: '轻点语音球开始说话', amp: .14, speed: .8 },
    { id: 'listening', name: '聆听中', desc: '正在听你说话…', amp: 1, speed: 2.6 },
    { id: 'thinking', name: '思考中', desc: '理解意图，组织回复…', amp: .42, speed: 1.5 },
    { id: 'speaking', name: '回复中', desc: '好的，已为你安排好了。', amp: .78, speed: 2.1 }
  ];
  const BANDS = ['#ff5d8f', '#ffb35c', '#ffe066', '#5ee08a', '#38c8ff', '#7b7bff', '#c86bff'];

  class InkPoolV2 extends HTMLElement {
    static observedAttributes = ['label'];
    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `
        <style>
          :host{display:block;width:min(420px,100%);max-width:100%;font-family:system-ui,-apple-system,"PingFang SC",sans-serif}
          *{box-sizing:border-box}
          .wrap{background:linear-gradient(155deg,#101623,#070a12 70%);border:1px solid #1f2a42;border-radius:22px;padding:16px;color:#e6edfa;overflow:hidden}
          .cap{margin:0 2px 6px;font-size:13px;letter-spacing:.12em;color:#7d90b5;display:flex;justify-content:space-between}
          .cap b{font-size:15px;color:#eef3ff;letter-spacing:.02em}
          .main{display:flex;gap:14px;align-items:stretch}
          .left{flex:1.15;display:flex;flex-direction:column;align-items:center;padding:10px 0 4px}
          .orb{position:relative;width:128px;height:128px;border-radius:50%;border:0;cursor:pointer;padding:0;
            background:radial-gradient(circle at 32% 28%,#4a5f8f,#16203a 52%,#05080f 78%);
            box-shadow:0 22px 42px rgba(0,0,0,.6),inset 0 2px 10px rgba(255,255,255,.22),inset 0 -14px 26px rgba(0,0,0,.7);
            transition:transform .3s cubic-bezier(.2,.9,.3,1.4)}
          .orb:active{transform:scale(.95)}
          .orb::before{content:"";position:absolute;inset:-13px;border-radius:50%;
            border:1.5px solid rgba(120,170,255,.35);opacity:0;transform:scale(.9);transition:all .4s}
          .orb::after{content:"";position:absolute;left:20%;top:12%;width:34%;height:20%;border-radius:50%;
            background:radial-gradient(ellipse,rgba(255,255,255,.75),transparent 70%);transform:rotate(-24deg)}
          .wrap[data-state="listening"] .orb::before{opacity:1;transform:scale(1);animation:ring 1.5s ease-out infinite}
          .wrap[data-state="thinking"] .orb{animation:spinGlow 2.6s linear infinite}
          @keyframes ring{0%{box-shadow:0 0 0 0 rgba(90,170,255,.45)}100%{box-shadow:0 0 0 26px rgba(90,170,255,0)}}
          @keyframes spinGlow{0%{filter:hue-rotate(0)}100%{filter:hue-rotate(70deg)}}
          .orb canvas{position:absolute;inset:0;width:100%;height:100%;border-radius:50%}
          .state{font-size:16px;font-weight:700;margin:14px 0 2px}
          .desc{font-size:12.5px;color:#8fa3c4;margin:0;text-align:center;min-height:18px}
          .right{flex:1;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.07);border-radius:16px;padding:13px 12px;display:flex;flex-direction:column}
          .right h4{margin:0 0 10px;font-size:11.5px;letter-spacing:.16em;color:#7d90b5;font-weight:600}
          .bands{flex:1;display:flex;align-items:center;gap:5px;min-height:104px}
          .band{flex:1;border-radius:99px;min-height:8px;transition:height .12s linear;box-shadow:0 0 12px currentColor}
          .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}
          .chips button{border:1px solid #2a3a5c;background:#0d1524;color:#a9bedd;font:inherit;font-size:12.5px;padding:7px 13px;border-radius:99px;cursor:pointer;transition:all .22s}
          .chips button.on{background:linear-gradient(135deg,#3d9bff,#6a5cff);border-color:transparent;color:#fff;box-shadow:0 6px 16px rgba(70,100,255,.4)}
        </style>
        <div class="wrap" data-state="idle">
          <p class="cap"><b class="title">双声场</b><span>INK · POOL</span></p>
          <div class="main">
            <div class="left">
              <button class="orb" type="button" aria-label="语音球，点击切换状态"><canvas width="256" height="256"></canvas></button>
              <div class="state">待机</div><p class="desc">轻点语音球开始说话</p>
            </div>
            <div class="right"><h4>声场频谱</h4><div class="bands"></div></div>
          </div>
          <div class="chips"></div>
        </div>`;
      this.wrap = root.querySelector('.wrap');
      this.title = root.querySelector('.title');
      this.stateEl = root.querySelector('.state');
      this.descEl = root.querySelector('.desc');
      this.g = root.querySelector('canvas').getContext('2d');
      this.idx = 0; this.amp = STATES[0].amp; this.t0 = performance.now();
      const bandsBox = root.querySelector('.bands');
      this.bands = BANDS.map(c => {
        const d = document.createElement('div');
        d.className = 'band'; d.style.background = c; d.style.color = c;
        bandsBox.appendChild(d); return d;
      });
      const chips = root.querySelector('.chips');
      this.chips = STATES.map((s, i) => {
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = s.name;
        b.className = i === 0 ? 'on' : '';
        b.addEventListener('click', () => this.setState(i));
        chips.appendChild(b); return b;
      });
      root.querySelector('.orb').addEventListener('click', () =>
        this.setState((this.idx + 1) % STATES.length));
      this.loop = this.loop.bind(this);
      this.raf = requestAnimationFrame(this.loop);
    }
    setState(i) {
      this.idx = i;
      const s = STATES[i];
      this.wrap.dataset.state = s.id;
      this.stateEl.textContent = s.name;
      this.descEl.textContent = s.desc;
      this.chips.forEach((c, j) => c.classList.toggle('on', j === i));
      this.dispatchEvent(new CustomEvent('motion-change', {
        bubbles: true, composed: true, detail: { state: s.id, name: s.name }
      }));
    }
    loop(now) {
      this.raf = requestAnimationFrame(this.loop);
      const t = (now - this.t0) / 1000, s = STATES[this.idx];
      this.amp += (s.amp - this.amp) * .06;
      // orb waveform
      const g = this.g, W = 256, cy = 128;
      g.clearRect(0, 0, W, W);
      for (let layer = 0; layer < 3; layer++) {
        g.beginPath();
        for (let x = 18; x <= W - 18; x += 4) {
          const u = (x - 18) / (W - 36);
          const env = Math.sin(u * Math.PI);
          const y = cy + Math.sin(u * 12 + t * 5 * s.speed + layer * 1.7) *
            34 * this.amp * env * (1 - layer * .26);
          x === 18 ? g.moveTo(x, y) : g.lineTo(x, y);
        }
        g.strokeStyle = ['rgba(150,210,255,.95)', 'rgba(140,140,255,.55)', 'rgba(255,140,200,.4)'][layer];
        g.lineWidth = 3.4 - layer; g.lineCap = 'round'; g.stroke();
      }
      // side light bands
      this.bands.forEach((b, i) => {
        const v = .14 + this.amp * (.55 + .45 * Math.sin(t * 6 * s.speed + i * 1.35)) *
          (0.55 + 0.45 * Math.sin(i * 2.2 + t * 2.3));
        b.style.height = Math.max(8, v * 104) + 'px';
        b.style.opacity = .45 + .55 * Math.min(1, v + .25);
      });
    }
    attributeChangedCallback(name, _o, v) { if (name === 'label' && v) this.title.textContent = v; }
    disconnectedCallback() { cancelAnimationFrame(this.raf); }
  }
  customElements.define(tag, InkPoolV2);
})();
