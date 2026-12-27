(() => {
  const tag = 'motion-flare-mesh-v2';
  if (customElements.get(tag)) return;
  // Measured 2026-12-27 (visual-check-20261226/mose-flare-mesh/REPORT.md):
  // 444-wide design, canvas route = Catmull-Rom over 13 control points,
  // Route/Detail/Globe buttons, dragging in Route switches to Detail,
  // dotted globe with city labels. Mode mixes approach targets per frame
  // with coefficient 1-exp(-dt*8).
  const PTS = [[-68,109],[-21,84],[-10,53],[20,48],[24,20],[82,-6],[87,-56],
    [46,-68],[26,-34],[-10,-39],[-24,-4],[-68,-13],[-78,-83]];
  const CITIES = [['Tokyo',139,36],['Paris',2,49],['Cairo',31,30],['Nairobi',37,-1],
    ['Singapore',104,1],['Perth',116,-32],['New York',-74,41],['Lima',-77,-12],
    ['Seoul',127,38],['Mexico',-99,19]];
  // Coarse continent outlines (lon/lat) for the dotted globe, sampled on a grid.
  const LAND = [
    [[-168,66],[-140,70],[-125,72],[-110,68],[-95,69],[-85,66],[-80,62],[-78,58],[-65,50],[-55,47],[-65,44],[-70,42],[-74,39],[-76,35],[-80,32],[-81,26],[-84,30],[-89,30],[-94,29],[-97,26],[-97,22],[-94,18],[-90,15],[-83,9],[-79,9],[-83,15],[-87,21],[-90,21],[-97,16],[-105,20],[-110,24],[-114,30],[-117,33],[-122,37],[-124,46],[-130,54],[-145,60],[-160,58]],
    [[-79,9],[-72,12],[-64,10],[-52,5],[-44,-3],[-35,-8],[-39,-15],[-40,-22],[-48,-26],[-52,-33],[-58,-39],[-65,-41],[-65,-45],[-68,-50],[-68,-55],[-71,-54],[-73,-46],[-73,-37],[-71,-30],[-70,-20],[-70,-18],[-75,-15],[-79,-8],[-80,-4],[-77,4]],
    [[-17,15],[-10,31],[0,36],[10,37],[20,32],[30,31],[35,28],[38,22],[40,15],[43,12],[48,11],[51,12],[48,5],[42,-2],[40,-10],[38,-18],[35,-24],[32,-29],[26,-34],[19,-35],[16,-29],[14,-22],[12,-15],[13,-8],[9,-1],[9,4],[4,6],[-3,5],[-8,5],[-13,8],[-17,12]],
    [[-9,43],[-2,44],[0,46],[-5,48],[0,50],[5,53],[8,55],[8,57],[12,56],[18,56],[21,60],[25,60],[30,60],[28,66],[32,70],[45,68],[60,69],[75,72],[90,75],[105,77],[120,73],[135,72],[150,70],[165,69],[178,66],[170,60],[160,55],[156,51],[142,50],[141,45],[135,35],[129,33],[122,31],[120,25],[110,20],[108,12],[104,8],[100,6],[98,10],[94,17],[92,21],[88,22],[80,15],[77,8],[72,20],[66,25],[61,25],[57,27],[52,26],[48,30],[44,29],[43,12],[40,15],[38,22],[35,28],[34,31],[36,36],[30,36],[27,37],[22,37],[19,40],[15,38],[16,40],[12,44],[7,44],[3,43],[-2,37],[-6,36],[-9,37]],
    [[113,-22],[114,-28],[115,-34],[118,-35],[124,-33],[130,-32],[134,-33],[136,-35],[140,-38],[145,-38],[150,-37],[153,-30],[153,-25],[151,-20],[149,-15],[146,-12],[142,-11],[142,-14],[141,-17],[140,-18],[136,-15],[135,-12],[132,-11],[129,-14],[126,-14],[122,-17],[118,-20]],
    [[130,31],[133,34],[137,35],[140,36],[141,40],[142,44],[140,42],[139,38],[136,35],[132,33]]
  ];
  const inPoly = (x, y, poly) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  };
  const DOTS = [];
  for (let lat = -58; lat <= 78; lat += 2.1)
    for (let lon = -180; lon < 180; lon += 2.1 / Math.max(.35, Math.cos(lat * Math.PI / 180)))
      if (LAND.some(p => inPoly(lon, lat, p))) DOTS.push([lon, lat]);
  // Catmull-Rom, 14 subdivisions per segment.
  const route = [];
  for (let s = 0; s < PTS.length - 1; s++) {
    const p0 = PTS[Math.max(0, s - 1)], p1 = PTS[s], p2 = PTS[s + 1], p3 = PTS[Math.min(PTS.length - 1, s + 2)];
    for (let k = 0; k < 14; k++) {
      const t = k / 14, t2 = t * t, t3 = t2 * t;
      route.push([0, 1].map(a => .5 * ((2 * p1[a]) + (-p0[a] + p2[a]) * t +
        (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t2 +
        (-p0[a] + 3 * p1[a] - 3 * p2[a] + p3[a]) * t3)));
    }
  }
  route.push(PTS[PTS.length - 1].slice());
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  class El extends HTMLElement {
    static observedAttributes = ['view', 'label'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() {
      this._cl.forEach(f => f()); this._cl = [];
      cancelAnimationFrame(this._raf); this._io?.disconnect();
    }
    emit(d) {
      this.dispatchEvent(new CustomEvent('change', { bubbles: true, composed: true, detail: d }));
      this.dispatchEvent(new CustomEvent('motion-change', { bubbles: true, composed: true, detail: d }));
    }
    mount() {
      const root = this.shadowRoot;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      root.innerHTML = `<style>
:host{display:block;width:min(444px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,sans-serif;-webkit-tap-highlight-color:transparent}
*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0}
.main{--u:calc(100cqw/444);border-radius:calc(32*var(--u));background:radial-gradient(circle at 50% 37%,#1e1e21,#0e0e10 77%);box-shadow:0 calc(19*var(--u)) calc(32*var(--u)) calc(-18*var(--u)) rgba(17,17,17,.4);padding:calc(10*var(--u)) 0 calc(18*var(--u))}
canvas{display:block;width:100%;aspect-ratio:444/310;cursor:grab;touch-action:none;outline:none}
canvas:active{cursor:grabbing}
canvas:focus-visible{outline:2px solid #fff;outline-offset:-2px}
nav{display:flex;justify-content:center;gap:calc(6*var(--u))}
nav button{min-width:calc(76*var(--u));padding:calc(10*var(--u)) calc(16*var(--u));font-size:calc(13*var(--u));font-weight:500;border-radius:calc(24*var(--u));background:#242428;color:#c6c6c8;transition:color .32s,background .32s,transform .22s}
nav button[aria-pressed="true"]{background:#f6f6f5;color:#111}
nav button:active{transform:scale(.96)}
nav button:focus-visible{outline:2px solid #5883ff;outline-offset:3px}
@media(prefers-reduced-motion:reduce){nav button{transition:none}}
</style>
<div class="main">
  <canvas tabindex="0" aria-label="Drag or use arrow keys to rotate the view"></canvas>
  <nav>${['Route', 'Detail', 'Globe'].map((n, i) =>
    `<button data-i="${i}" aria-pressed="${i === 0}">${n}</button>`).join('')}</nav>
</div>`;
      const canvas = root.querySelector('canvas'), ctx = canvas.getContext('2d');
      const btns = [...root.querySelectorAll('nav button')];
      const names = ['Route', 'Detail', 'Globe'];
      let mode = clamp(parseInt(this.getAttribute('view')) || 0, 0, 2);
      let b = mode === 1 ? 1 : 0, M = mode === 2 ? 1 : 0;      // detail / globe mixes
      let q = 0, S = .28, gYaw = 0, vel = 0, raf = 0, last = 0, visible = true, labelFade = 1;
      const targets = () => [mode === 1 ? 1 : 0, mode === 2 ? 1 : 0];

      const project = (lon, lat, yaw) => {
        const lo = (lon * Math.PI / 180) + yaw, la = lat * Math.PI / 180;
        let x = Math.cos(la) * Math.sin(lo), y = Math.sin(la), z = Math.cos(la) * Math.cos(lo);
        const cp = Math.cos(S * .7), sp = Math.sin(S * .7);
        const y2 = y * cp - z * sp, z2 = y * sp + z * cp;
        return [222 + x * 127, 155 - y2 * 127, z2];
      };
      const draw = () => {
        const w = canvas.clientWidth || 444;
        const scale = Math.min(2, window.devicePixelRatio || 1) * w / 444;
        const bw = Math.round(444 * scale), bh = Math.round(310 * scale);
        if (canvas.width !== bw || canvas.height !== bh) { canvas.width = bw; canvas.height = bh; }
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        ctx.clearRect(0, 0, 444, 310);
        // --- route layer (alpha 1-M) ---
        if (M < 1) {
          ctx.save(); ctx.globalAlpha = 1 - M;
          const cy = 144 + b * 27, yComp = 1 - b * (.69 - S * .32);
          const cosQ = Math.cos(q * b), sinQ = Math.sin(q * b);
          const pts = route.map(([x, y], i) => {
            const s = i / 14;
            const a = 20 + Math.sin(s * .67 - 1.6) * 20 + 41 * Math.exp(-((s - 7) ** 2) / 3);
            const depth = x * sinQ;
            return [222 + x * cosQ, cy + (y - b * a) * yComp + depth * S * b * .4];
          });
          if (b > 0) { // elevation curtain, 68px down, white .31b fading over 66px
            for (let i = 0; i < pts.length - 1; i++) {
              const g = ctx.createLinearGradient(0, pts[i][1], 0, pts[i][1] + 66);
              g.addColorStop(0, `rgba(255,255,255,${.31 * b})`);
              g.addColorStop(1, 'rgba(255,255,255,0)');
              ctx.fillStyle = g; ctx.beginPath();
              ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[i + 1][0], pts[i + 1][1]);
              ctx.lineTo(pts[i + 1][0], pts[i + 1][1] + 68); ctx.lineTo(pts[i][0], pts[i][1] + 68);
              ctx.closePath(); ctx.fill();
            }
          }
          ctx.strokeStyle = '#eee'; ctx.lineWidth = 2.3; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
          ctx.beginPath();
          pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
          ctx.stroke();
          const dot = ([x, y], r, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };
          dot(pts[0], 5, '#ff961e');
          dot(pts[pts.length - 1], 3.75, '#fff');
          if (mode === 1 && b > .5) {
            ctx.globalAlpha = (1 - M) * (b - .5) * 2 * labelFade;
            ctx.fillStyle = '#eee'; ctx.font = '500 12px system-ui,sans-serif'; ctx.textAlign = 'center';
            ctx.fillText('\u25BC112 ft', pts[0][0], pts[0][1] - 14);
            ctx.fillText('\u25B2476 ft', pts[98][0], pts[98][1] - 14);
          }
          ctx.restore();
        }
        // --- globe layer (alpha M) ---
        if (M > 0) {
          ctx.save(); ctx.globalAlpha = M;
          const g = ctx.createRadialGradient(170, 74, 20, 235, 166, 142);
          g.addColorStop(0, '#3b4147'); g.addColorStop(.82, '#14171b'); g.addColorStop(1, '#434652');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(222, 155, 128, 0, 7); ctx.fill();
          const yaw = q - 1.03 + gYaw;
          ctx.fillStyle = '#ced6e2';
          for (const [lon, lat] of DOTS) {
            const [x, y, z] = project(lon, lat, yaw);
            if (z <= 0) continue;
            ctx.globalAlpha = M * (.35 + .65 * z);
            ctx.beginPath(); ctx.arc(x, y, 1.15, 0, 7); ctx.fill();
          }
          ctx.globalAlpha = M;
          const shown = [];
          for (const [name, lon, lat] of CITIES) {
            const [x, y, z] = project(lon, lat, yaw);
            if (z <= 0) continue;
            ctx.fillStyle = '#ffa535'; ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill();
            if (mode === 2 && M > .72 && z > .24 && !shown.some(([sx, sy]) => Math.abs(sx - x) < 71 && Math.abs(sy - y) < 22)) {
              ctx.globalAlpha = M * labelFade;
              shown.push([x, y]);
              ctx.fillStyle = 'rgba(9,10,16,.8)';
              ctx.beginPath(); ctx.roundRect(x - 34, y - 32, 68, 20, 9); ctx.fill();
              ctx.fillStyle = '#fff'; ctx.font = '500 11px system-ui,sans-serif';
              ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
              ctx.fillText(name, x, y - 21.5);
            }
          }
          ctx.restore();
        }
      };
      const frame = now => {
        raf = 0;
        const rawDt = last ? (now - last) / 1000 : 0; last = now;
        const dt = clamp(rawDt, 0, .04); // motion integration stays capped
        const [tb, tM] = targets();
        if (reduced) { b = tb; M = tM; labelFade = 1; }
        else {
          // Mix uses real elapsed time: capping it at .04 stretched the
          // crossfade to seconds at low fps, so labels lingered as ghosts.
          const k = 1 - Math.exp(-clamp(rawDt, 0, .25) * 11);
          b += (tb - b) * k; M += (tM - M) * k;
          if (Math.abs(tb - b) < .005) b = tb;
          if (Math.abs(tM - M) < .005) M = tM;
          labelFade = Math.min(1, labelFade + clamp(rawDt, 0, .25) / .18);
        }
        if (!reduced && mode === 2) gYaw += .09 * dt;
        if (vel) {
          q += vel * dt;
          if (mode !== 2 && (q < -.6 || q > .6)) { q = clamp(q, -.6, .6); vel = 0; }
          vel *= Math.exp(-3.5 * dt);
          if (Math.abs(vel) < .005) vel = 0;
        }
        draw();
        const busy = b !== tb || M !== tM || vel !== 0 || labelFade < 1 || (mode === 2 && !reduced);
        if (busy && visible && !document.hidden) raf = requestAnimationFrame(frame);
        else last = 0;
        this._raf = raf;
      };
      const kick = () => { if (!raf && visible) raf = requestAnimationFrame(frame); };
      const setMode = (m, emitIt = true) => {
        if (m !== mode) labelFade = 0; // outgoing labels cut at once, no ghost
        mode = m;
        btns.forEach((el, i) => el.setAttribute('aria-pressed', String(i === mode)));
        if (emitIt) this.emit({ value: mode, label: names[mode] });
        kick();
      };
      const on = (el, ev, f, opt) => { el.addEventListener(ev, f, opt); this._cl.push(() => el.removeEventListener(ev, f, opt)); };
      btns.forEach(el => on(el, 'click', () => setMode(+el.dataset.i)));
      let drag = null;
      on(canvas, 'pointerdown', e => {
        if (!e.isPrimary || e.button !== 0) return;
        if (mode === 0) setMode(1); // dragging the flat route lifts it into Detail
        drag = { x: e.clientX, y: e.clientY, t: performance.now(), v: 0 };
        vel = 0;
        canvas.setPointerCapture(e.pointerId);
      });
      on(canvas, 'pointermove', e => {
        if (!drag || !e.isPrimary) return;
        const w = canvas.clientWidth || 444, now = performance.now();
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        // Gentle gain + hard bounds: the old 5/w gain let a normal drag
        // rotate the route edge-on into a vertical strip; mose stays mild
        // (batch5). Globe keeps free yaw, Route/Detail clamp to +-0.6 rad.
        const dq = dx * 1.05 / w;
        q += dq;
        if (mode !== 2) q = clamp(q, -.6, .6);
        S = clamp(S + dy * 1.5 / w, -.3, .8);
        const dt = Math.max(1, now - drag.t) / 1000;
        drag.v = clamp(dq / dt, -2.2, 2.2);
        drag.x = e.clientX; drag.y = e.clientY; drag.t = now;
        kick();
      });
      const endDrag = () => {
        if (!drag) return;
        vel = (!reduced && performance.now() - drag.t <= 90) ? drag.v : 0;
        drag = null; kick();
      };
      on(canvas, 'pointerup', endDrag);
      on(canvas, 'pointercancel', endDrag);
      on(canvas, 'keydown', e => {
        const d = { ArrowLeft: [-.13, 0], ArrowRight: [.13, 0], ArrowUp: [0, -.09], ArrowDown: [0, .09] }[e.key];
        if (!d) return;
        e.preventDefault();
        if (mode === 0) setMode(1);
        q += d[0]; if (mode !== 2) q = clamp(q, -.6, .6);
        S = clamp(S + d[1], -.3, .8); kick();
      });
      this._io = new IntersectionObserver(es => {
        visible = es[es.length - 1].isIntersecting;
        if (visible) kick(); else { cancelAnimationFrame(raf); raf = 0; last = 0; }
      });
      this._io.observe(this);
      setMode(mode, false);
      draw();
    }
  }
  customElements.define(tag, El);
})();
