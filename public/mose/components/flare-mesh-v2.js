(() => {
  const tag = 'motion-flare-mesh-v2';
  if (customElements.get(tag)) return;
  const MODES = [
    { id: 'flat', name: '平面路线' },
    { id: 'elev', name: '高程' },
    { id: 'globe', name: '点阵地球' }
  ];
  const CITIES = [
    { n: '香港', x: .72, y: .42, h: .9 }, { n: '新加坡', x: .63, y: .66, h: .55 },
    { n: '东京', x: .85, y: .3, h: .75 }, { n: '悉尼', x: .88, y: .82, h: .4 },
    { n: '迪拜', x: .38, y: .4, h: .62 }, { n: '伦敦', x: .14, y: .24, h: .8 },
    { n: '纽约', x: .06, y: .62, h: .68 }
  ];
  const LINKS = [[0,1],[0,2],[0,3],[0,4],[4,5],[5,6],[1,3],[2,3]];

  class FlareMeshV2 extends HTMLElement {
    static observedAttributes = ['label'];
    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `
        <style>
          :host{display:block;width:min(420px,100%);max-width:100%;font-family:system-ui,-apple-system,"PingFang SC",sans-serif}
          *{box-sizing:border-box}
          .wrap{background:radial-gradient(120% 100% at 70% 0%,#16263f,#070d18 65%);border:1px solid #1e3350;border-radius:22px;padding:16px 16px 14px;color:#dbe9ff;overflow:hidden}
          .cap{margin:0 2px 12px;font-size:13px;letter-spacing:.12em;color:#7d9cc4;display:flex;justify-content:space-between}
          .cap b{font-size:15px;color:#eaf3ff;letter-spacing:.02em}
          canvas{display:block;width:100%;aspect-ratio:4/3;border-radius:14px;touch-action:none;cursor:grab}
          canvas:active{cursor:grabbing}
          .seg{display:flex;gap:4px;background:#0c1626;border:1px solid #1e3350;border-radius:99px;padding:4px;margin-top:13px}
          .seg button{flex:1;border:0;background:transparent;color:#8fb0d8;font:inherit;font-size:13px;padding:8px 0;border-radius:99px;cursor:pointer;transition:all .25s}
          .seg button.on{background:linear-gradient(135deg,#2f9bff,#175fd0);color:#fff;box-shadow:0 6px 16px rgba(23,95,208,.45)}
          .note{font-size:12px;color:#7d9cc4;margin:10px 2px 0;display:flex;justify-content:space-between}
          .note output{color:#ffd97e}
        </style>
        <div class="wrap">
          <p class="cap"><b class="title">立体路线与地球</b><span>FLARE · MESH</span></p>
          <canvas width="560" height="420" aria-label="深色路线图，可切换平面、高程与点阵地球，地球可拖动旋转"></canvas>
          <div class="seg" role="tablist"></div>
          <p class="note"><span class="hint">航线流动中 · 点击城市看航程</span><output>香港 → 东京</output></p>
        </div>`;
      this.title = root.querySelector('.title');
      this.cv = root.querySelector('canvas');
      this.g = this.cv.getContext('2d');
      this.out = root.querySelector('output');
      this.hint = root.querySelector('.hint');
      this.mode = 'flat'; this.blend = 0; this.rot = .6; this.tilt = .32;
      this.picked = 2; this.t0 = performance.now();
      const seg = root.querySelector('.seg');
      this.btns = MODES.map((m, i) => {
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = m.name;
        b.className = i === 0 ? 'on' : '';
        b.addEventListener('click', () => this.setMode(m.id));
        seg.appendChild(b); return b;
      });
      let drag = null;
      this.cv.addEventListener('pointerdown', e => {
        drag = { x: e.clientX, y: e.clientY, moved: false };
        this.cv.setPointerCapture(e.pointerId);
      });
      this.cv.addEventListener('pointermove', e => {
        if (!drag) return;
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
        if (this.mode === 'globe') {
          this.rot += dx * .008;
          this.tilt = Math.max(-.9, Math.min(.9, this.tilt + dy * .005));
        }
        drag.x = e.clientX; drag.y = e.clientY;
      });
      this.cv.addEventListener('pointerup', e => {
        if (drag && !drag.moved && this.mode !== 'globe') this.pick(e);
        drag = null;
      });
      this.loop = this.loop.bind(this);
      this.raf = requestAnimationFrame(this.loop);
    }
    setMode(id) {
      this.mode = id; this.blend = 0;
      this.btns.forEach((b, i) => b.classList.toggle('on', MODES[i].id === id));
      this.hint.textContent = id === 'globe' ? '拖动旋转地球' :
        id === 'elev' ? '柱高 = 航线热度 · 点击城市' : '航线流动中 · 点击城市看航程';
      this.dispatchEvent(new CustomEvent('motion-change', {
        bubbles: true, composed: true, detail: { mode: id }
      }));
    }
    pick(e) {
      const r = this.cv.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      let best = -1, bd = .09;
      CITIES.forEach((c, i) => {
        const d = Math.hypot(c.x - x, c.y - y);
        if (d < bd) { bd = d; best = i; }
      });
      if (best >= 0 && best !== 0) {
        this.picked = best;
        const km = Math.round(Math.hypot(CITIES[best].x - CITIES[0].x, CITIES[best].y - CITIES[0].y) * 14000);
        this.out.textContent = `香港 → ${CITIES[best].n} · 约 ${km.toLocaleString()} km`;
        this.dispatchEvent(new CustomEvent('motion-change', {
          bubbles: true, composed: true,
          detail: { mode: this.mode, from: '香港', to: CITIES[best].n, km }
        }));
      }
    }
    loop(now) {
      this.raf = requestAnimationFrame(this.loop);
      const t = (now - this.t0) / 1000;
      this.blend = Math.min(1, this.blend + .045);
      if (this.mode === 'globe') this.rot += .0016;
      this.draw(t);
    }
    draw(t) {
      const g = this.g, W = 560, H = 420, ease = 1 - Math.pow(1 - this.blend, 3);
      g.clearRect(0, 0, W, H);
      // graticule
      g.strokeStyle = 'rgba(90,140,210,.13)'; g.lineWidth = 1;
      for (let i = 1; i < 8; i++) { g.beginPath(); g.moveTo(W * i / 8, 0); g.lineTo(W * i / 8, H); g.stroke(); }
      for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(0, H * i / 6); g.lineTo(W, H * i / 6); g.stroke(); }
      if (this.mode === 'globe') return this.drawGlobe(t, ease);
      const elev = this.mode === 'elev' ? ease : 0;
      const P = CITIES.map(c => ({ x: c.x * W, y: c.y * H - c.h * 92 * elev, gy: c.y * H, ...c }));
      // ground shadows + pillars
      if (elev > .02) P.forEach(p => {
        const grad = g.createLinearGradient(0, p.y, 0, p.gy);
        grad.addColorStop(0, 'rgba(80,190,255,.85)'); grad.addColorStop(1, 'rgba(30,80,180,.12)');
        g.fillStyle = grad;
        g.fillRect(p.x - 3.5, p.y, 7, p.gy - p.y);
        g.fillStyle = 'rgba(0,0,0,.35)';
        g.beginPath(); g.ellipse(p.x, p.gy + 4, 16, 5, 0, 0, 7); g.fill();
      });
      // routes
      LINKS.forEach(([a, b], li) => {
        const A = P[a], B = P[b];
        const mx = (A.x + B.x) / 2, my = Math.min(A.y, B.y) - 46 - Math.abs(A.x - B.x) * .12;
        const hot = (a === 0 && b === this.picked) || (b === 0 && a === this.picked);
        g.strokeStyle = hot ? 'rgba(255,190,90,.95)' : 'rgba(90,180,255,.5)';
        g.lineWidth = hot ? 2.6 : 1.5;
        g.setLineDash([7, 7]); g.lineDashOffset = -t * 42;
        g.beginPath(); g.moveTo(A.x, A.y); g.quadraticCurveTo(mx, my, B.x, B.y); g.stroke();
        g.setLineDash([]);
        // travelling pulse
        const u = (t * .22 + li * .17) % 1;
        const px = (1-u)*(1-u)*A.x + 2*(1-u)*u*mx + u*u*B.x;
        const py = (1-u)*(1-u)*A.y + 2*(1-u)*u*my + u*u*B.y;
        g.fillStyle = hot ? '#ffd97e' : '#bfe2ff';
        g.beginPath(); g.arc(px, py, hot ? 4 : 3, 0, 7); g.fill();
      });
      // cities
      P.forEach((p, i) => {
        const pulse = 5 + Math.sin(t * 2.4 + i) * 1.6;
        g.fillStyle = 'rgba(90,190,255,.22)';
        g.beginPath(); g.arc(p.x, p.y, pulse + 6, 0, 7); g.fill();
        g.fillStyle = i === 0 ? '#ffd97e' : i === this.picked ? '#ffb35c' : '#eaf3ff';
        g.beginPath(); g.arc(p.x, p.y, i === 0 ? 6 : 4.6, 0, 7); g.fill();
        g.fillStyle = 'rgba(219,233,255,.92)';
        g.font = '600 17px system-ui,sans-serif'; g.textAlign = 'center';
        g.fillText(p.n, p.x, p.y - 15);
      });
    }
    drawGlobe(t, ease) {
      const g = this.g, cx = 280, cy = 210, R = 148 * (.72 + .28 * ease);
      const glow = g.createRadialGradient(cx, cy, R * .4, cx, cy, R * 1.35);
      glow.addColorStop(0, 'rgba(50,130,255,.28)'); glow.addColorStop(1, 'rgba(50,130,255,0)');
      g.fillStyle = glow; g.beginPath(); g.arc(cx, cy, R * 1.35, 0, 7); g.fill();
      // dotted sphere: lat/long lattice, pseudo-continents via noise mask
      for (let lat = -72; lat <= 72; lat += 6) {
        const phi = lat * Math.PI / 180;
        const ring = Math.cos(phi), count = Math.max(6, Math.round(44 * ring));
        for (let i = 0; i < count; i++) {
          const lam = i / count * Math.PI * 2 + this.rot;
          const land = Math.sin(lam * 2.1 + phi * 3.4) + Math.sin(lam * 3.7 - phi * 5.2) + Math.cos(phi * 6.1 + lam);
          const x3 = ring * Math.sin(lam), y3 = Math.sin(phi), z3 = ring * Math.cos(lam);
          const y2 = y3 * Math.cos(this.tilt) - z3 * Math.sin(this.tilt);
          const z2 = y3 * Math.sin(this.tilt) + z3 * Math.cos(this.tilt);
          if (z2 < -.12) continue;
          const a = .14 + .86 * Math.max(0, (z2 + .12) / 1.12);
          g.fillStyle = land > .55
            ? `rgba(110,220,255,${a})` : `rgba(70,110,180,${a * .38})`;
          g.beginPath();
          g.arc(cx + x3 * R, cy - y2 * R, land > .55 ? 2.5 : 1.7, 0, 7);
          g.fill();
        }
      }
      // orbit arc + satellite
      g.strokeStyle = 'rgba(255,200,110,.55)'; g.lineWidth = 1.6; g.setLineDash([5, 6]);
      g.lineDashOffset = -t * 30;
      g.beginPath(); g.ellipse(cx, cy, R * 1.22, R * .42, -.42, 0, 7); g.stroke();
      g.setLineDash([]);
      const sa = t * .7;
      const sx = cx + Math.cos(sa) * R * 1.22 * Math.cos(-.42) - Math.sin(sa) * R * .42 * Math.sin(-.42);
      const sy = cy + Math.cos(sa) * R * 1.22 * Math.sin(-.42) + Math.sin(sa) * R * .42 * Math.cos(-.42);
      g.fillStyle = '#ffd97e'; g.beginPath(); g.arc(sx, sy, 4.4, 0, 7); g.fill();
      g.strokeStyle = 'rgba(140,200,255,.35)';
      g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
    }
    attributeChangedCallback(name, _o, v) { if (name === 'label' && v) this.title.textContent = v; }
    disconnectedCallback() { cancelAnimationFrame(this.raf); }
  }
  customElements.define(tag, FlareMeshV2);
})();
