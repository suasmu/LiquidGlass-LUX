(() => {
  const tag = 'motion-prism-curtain-v2';
  if (customElements.get(tag)) return;
  const STAGES = [
    { id: 'visit', name: '访客', pct: 100, count: 130, color: '#38c8ff', note: '12,480 人进入' },
    { id: 'signup', name: '注册', pct: 46, count: 74, color: '#5ee08a', note: '5,741 人完成注册' },
    { id: 'trial', name: '试用', pct: 23, count: 44, color: '#ffb35c', note: '2,870 人开启试用' },
    { id: 'paid', name: '付费', pct: 9, count: 22, color: '#ff5d8f', note: '1,123 人付费转化' }
  ];

  class PrismCurtainV2 extends HTMLElement {
    static observedAttributes = ['label'];
    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `
        <style>
          :host{display:block;width:min(420px,100%);max-width:100%;font-family:system-ui,-apple-system,"PingFang SC",sans-serif}
          *{box-sizing:border-box}
          .wrap{background:radial-gradient(120% 90% at 50% 0%,#1a1430,#08060f 68%);border:1px solid #2c2350;border-radius:22px;padding:16px;color:#ece7ff;overflow:hidden}
          .cap{margin:0 2px 8px;font-size:13px;letter-spacing:.12em;color:#9a8cc9;display:flex;justify-content:space-between}
          .cap b{font-size:15px;color:#f2eeff;letter-spacing:.02em}
          canvas{display:block;width:100%;aspect-ratio:4/3}
          .big{display:flex;align-items:baseline;gap:10px;margin:2px 2px 12px}
          .big .pct{font-size:40px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1;transition:color .4s}
          .big .note{font-size:13px;color:#b3a8dd}
          .stages{display:flex;gap:7px}
          .stages button{flex:1;border:1px solid #372c63;background:#120e24;color:#b3a8dd;font:inherit;font-size:13px;
            padding:9px 0 7px;border-radius:13px;cursor:pointer;transition:all .25s;line-height:1.35}
          .stages button small{display:block;font-size:11px;opacity:.75;font-variant-numeric:tabular-nums}
          .stages button.on{color:#fff;border-color:transparent;box-shadow:0 8px 20px rgba(0,0,0,.45)}
        </style>
        <div class="wrap">
          <p class="cap"><b class="title">流量漏斗</b><span>PRISM · CURTAIN</span></p>
          <canvas width="560" height="420" aria-label="彩色粒子沿漏斗收拢的动画"></canvas>
          <div class="big"><span class="pct">100%</span><span class="note">12,480 人进入</span></div>
          <div class="stages" role="tablist"></div>
        </div>`;
      this.title = root.querySelector('.title');
      this.pctEl = root.querySelector('.pct');
      this.noteEl = root.querySelector('.note');
      this.g = root.querySelector('canvas').getContext('2d');
      this.stage = 0; this.displayPct = 100;
      this.particles = Array.from({ length: 140 }, () => this.spawn(true));
      const box = root.querySelector('.stages');
      this.btns = STAGES.map((s, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.innerHTML = `${s.name}<small>${s.pct}%</small>`;
        b.addEventListener('click', () => this.setStage(i));
        box.appendChild(b); return b;
      });
      this.paintBtns();
      this.loop = this.loop.bind(this);
      this.raf = requestAnimationFrame(this.loop);
    }
    spawn(anywhere) {
      return {
        u: Math.random() * 2 - 1,               // lateral offset -1..1
        y: anywhere ? Math.random() : -Math.random() * .12,
        speed: .0016 + Math.random() * .0026,
        size: 2 + Math.random() * 3.4,
        wob: Math.random() * Math.PI * 2
      };
    }
    setStage(i) {
      this.stage = i; this.paintBtns();
      const s = STAGES[i];
      this.noteEl.textContent = s.note;
      this.pctEl.style.color = s.color;
      this.dispatchEvent(new CustomEvent('motion-change', {
        bubbles: true, composed: true,
        detail: { stage: s.id, name: s.name, pct: s.pct }
      }));
    }
    paintBtns() {
      this.btns.forEach((b, i) => {
        const on = i === this.stage;
        b.classList.toggle('on', on);
        b.style.background = on ? `linear-gradient(150deg,${STAGES[i].color},#372c63)` : '';
      });
      this.pctEl.style.color = STAGES[this.stage].color;
    }
    loop(now) {
      this.raf = requestAnimationFrame(this.loop);
      const g = this.g, W = 560, H = 420, t = now / 1000;
      const s = STAGES[this.stage];
      this.displayPct += (s.pct - this.displayPct) * .08;
      this.pctEl.textContent = Math.round(this.displayPct) + '%';
      g.clearRect(0, 0, W, H);
      // funnel walls: wide mouth -> narrow neck -> spout, neck width follows pct
      const mouth = 452, neck = 44 + s.pct * 1.15, cx = W / 2;
      const topY = 26, neckY = 288, botY = 392;
      const wall = side => {
        g.beginPath();
        g.moveTo(cx + side * mouth / 2, topY);
        g.bezierCurveTo(cx + side * mouth * .34, 150, cx + side * neck / 2, 210, cx + side * neck / 2, neckY);
        g.lineTo(cx + side * neck / 2, botY);
        g.stroke();
      };
      g.strokeStyle = 'rgba(170,150,255,.5)'; g.lineWidth = 2.4; g.lineCap = 'round';
      wall(-1); wall(1);
      // stage rings
      STAGES.forEach((st, i) => {
        const y = 70 + i * 74;
        const half = (mouth / 2) * (1 - i * .21) * .92;
        g.strokeStyle = i === this.stage ? st.color : 'rgba(150,135,220,.22)';
        g.lineWidth = i === this.stage ? 2.4 : 1.2;
        g.beginPath(); g.ellipse(cx, y, half, 13, 0, 0, 7); g.stroke();
      });
      // particles: only first `count` are active, colour blends to stage colour
      this.particles.forEach((p, i) => {
        p.y += p.speed * (0.7 + p.y * 1.5);
        if (p.y > 1.04) Object.assign(p, this.spawn(false));
        if (i >= s.count) return;
        const yy = topY + p.y * (botY - topY);
        const squeeze = Math.pow(Math.min(1, p.y * 1.25), 1.7);
        const halfW = (mouth / 2 - 14) * (1 - squeeze) + (neck / 2 - 8) * squeeze;
        const x = cx + p.u * halfW + Math.sin(t * 2.2 + p.wob) * 4 * (1 - squeeze);
        const fade = p.y < .06 ? p.y / .06 : p.y > .94 ? (1.04 - p.y) / .1 : 1;
        g.globalAlpha = Math.max(0, Math.min(1, fade)) * .92;
        g.fillStyle = s.color;
        g.shadowColor = s.color; g.shadowBlur = 9;
        g.beginPath(); g.arc(x, yy, p.size * (1 - squeeze * .3), 0, 7); g.fill();
      });
      g.globalAlpha = 1; g.shadowBlur = 0;
    }
    attributeChangedCallback(name, _o, v) { if (name === 'label' && v) this.title.textContent = v; }
    disconnectedCallback() { cancelAnimationFrame(this.raf); }
  }
  customElements.define(tag, PrismCurtainV2);
})();
