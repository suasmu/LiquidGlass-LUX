(() => {
  const tag = 'motion-track-lab-v2';
  if (customElements.get(tag)) return;

  const CARDS = [
    ['晨雾', 205], ['珊瑚', 12], ['青柠', 84], ['鸢尾', 262], ['琥珀', 38],
    ['海盐', 188], ['蔷薇', 336], ['苔原', 128], ['暮橙', 24], ['星尘', 232]
  ];

  class TrackLabV2 extends HTMLElement {
    static get observedAttributes() { return ['label', 'index']; }
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._pos = 0;       // continuous ring position
      this._index = 0;
      this._vel = 0;
      this._raf = 0;
    }
    connectedCallback() { this._render(); }
    disconnectedCallback() { cancelAnimationFrame(this._raf); }
    attributeChangedCallback(name, _o, val) {
      if (!this._stage) return;
      if (name === 'label') this._stage.setAttribute('aria-label', val || '图像转盘');
      if (name === 'index') {
        const i = parseInt(val, 10);
        if (Number.isFinite(i)) this._animateTo(i, false);
      }
    }
    _wrap(i) { const n = CARDS.length; return ((i % n) + n) % n; }
    _emit() {
      this.dispatchEvent(new CustomEvent('motion-change', {
        bubbles: true, composed: true,
        detail: { value: this._index, index: this._index, title: CARDS[this._index][0] }
      }));
    }
    _render() {
      const label = (this.getAttribute('label') || '惯性图像转盘，左右拖动或用方向键').replace(/"/g, '&quot;');
      const init = parseInt(this.getAttribute('index'), 10);
      if (Number.isFinite(init)) { this._index = this._wrap(init); this._pos = this._index; }
      this.shadowRoot.innerHTML = `
      <style>
        :host{display:block;width:min(420px,100%);font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;-webkit-tap-highlight-color:transparent}
        *{box-sizing:border-box}
        .stage{position:relative;height:300px;border-radius:30px;overflow:hidden;cursor:grab;touch-action:pan-y;user-select:none;
          background:radial-gradient(110% 100% at 50% 0%,#f4f1ea,#e3ddd0 70%,#d5cdbb);
          box-shadow:inset 0 1px 0 #fff,inset 0 -18px 30px #b8ab8f55,0 20px 40px #8a7c5c30}
        .stage:active{cursor:grabbing}
        .stage:focus-visible{outline:2px solid #8a6d3b;outline-offset:3px}
        .ring{position:absolute;inset:0;perspective:900px}
        .card{position:absolute;left:50%;top:50%;width:118px;height:196px;margin:-108px 0 0 -59px;border-radius:16px;overflow:hidden;
          box-shadow:0 18px 34px #4a3d2440,inset 0 0 0 1px #ffffff55;will-change:transform,opacity,filter}
        .card .art{position:absolute;inset:0}
        .card .orb{position:absolute;width:52px;height:52px;border-radius:50%;left:50%;top:30%;transform:translate(-50%,-50%);
          background:radial-gradient(circle at 34% 30%,#ffffffee,#ffffff44 62%,transparent);box-shadow:0 0 30px 8px #ffffff66}
        .card .no{position:absolute;left:12px;top:10px;font-size:12px;font-weight:800;letter-spacing:.2em;color:#ffffffd9}
        .card .name{position:absolute;left:12px;bottom:12px;font-size:17px;font-weight:800;letter-spacing:.24em;color:#fff;
          text-shadow:0 2px 12px #00000055}
        .floor{position:absolute;left:8%;right:8%;bottom:26px;height:16px;border-radius:50%;pointer-events:none;
          background:radial-gradient(50% 100% at 50% 50%,#6b5a3a55,transparent 70%)}
        .bar{display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding:0 4px}
        .now{font-size:14px;font-weight:700;letter-spacing:.12em;color:#4a3d24}
        .dots{display:flex;gap:5px}
        .dots i{width:6px;height:6px;border-radius:99px;background:#cfc6b0;transition:all .35s cubic-bezier(.2,1.4,.3,1)}
        .dots i.on{width:18px;background:#8a6d3b}
        .nav{display:flex;gap:8px}
        .nav button{width:36px;height:36px;border-radius:50%;border:1px solid #e0d7c2;background:#fffdf6;cursor:pointer;
          font-size:15px;color:#6b5a3a;box-shadow:0 4px 10px #8a7c5c22;transition:transform .15s}
        .nav button:active{transform:scale(.9)}
        .nav button:focus-visible{outline:2px solid #8a6d3b;outline-offset:2px}
        @media (prefers-reduced-motion:reduce){.dots i{transition:none}}
      </style>
      <div class="stage" tabindex="0" role="listbox" aria-label="${label}">
        <div class="ring"></div><div class="floor"></div>
      </div>
      <div class="bar">
        <div class="now"></div>
        <div class="dots">${CARDS.map(() => '<i></i>').join('')}</div>
        <div class="nav"><button type="button" data-d="-1" aria-label="上一张">←</button><button type="button" data-d="1" aria-label="下一张">→</button></div>
      </div>`;
      const root = this.shadowRoot;
      this._stage = root.querySelector('.stage');
      this._now = root.querySelector('.now');
      this._dots = [...root.querySelectorAll('.dots i')];
      const ring = root.querySelector('.ring');
      this._cards = CARDS.map(([name, hue], i) => {
        const el = document.createElement('div');
        el.className = 'card';
        el.setAttribute('role', 'option');
        el.innerHTML = `<div class="art" style="background:
            radial-gradient(90% 60% at 50% 18%,hsl(${hue} 85% 82%),transparent 70%),
            linear-gradient(168deg,hsl(${hue} 72% 62%),hsl(${(hue + 46) % 360} 68% 40%) 58%,hsl(${(hue + 90) % 360} 60% 26%))"></div>
          <div class="orb"></div><div class="no">${String(i + 1).padStart(2, '0')}</div><div class="name">${name}</div>`;
        el.addEventListener('click', () => { if (!this._moved) this._animateTo(i, true); });
        ring.append(el);
        return el;
      });
      root.querySelectorAll('.nav button').forEach(b =>
        b.addEventListener('click', () => this._animateTo(this._index + Number(b.dataset.d), true)));
      this._stage.addEventListener('keydown', (e) => {
        const map = { ArrowRight: 1, ArrowLeft: -1 };
        if (e.key in map) { e.preventDefault(); this._animateTo(this._index + map[e.key], true); }
        else if (e.key === 'Home') { e.preventDefault(); this._animateTo(0, true); }
        else if (e.key === 'End') { e.preventDefault(); this._animateTo(CARDS.length - 1, true); }
      });
      this._bindDrag();
      this._paint();
    }
    _bindDrag() {
      let pid = null, startX = 0, startPos = 0, lastX = 0, lastT = 0;
      const STEP = 92; // px per card
      this._stage.addEventListener('pointerdown', (e) => {
        if (!e.isPrimary || e.button !== 0) return;
        pid = e.pointerId; startX = lastX = e.clientX; startPos = this._pos;
        lastT = performance.now(); this._vel = 0; this._moved = false;
        cancelAnimationFrame(this._raf);
        this._stage.setPointerCapture(pid);
      });
      this._stage.addEventListener('pointermove', (e) => {
        if (e.pointerId !== pid) return;
        const now = performance.now();
        if (Math.abs(e.clientX - startX) > 4) this._moved = true;
        if (now > lastT) this._vel = -((e.clientX - lastX) / STEP) / ((now - lastT) / 1000); // cards/sec
        lastX = e.clientX; lastT = now;
        this._pos = startPos - (e.clientX - startX) / STEP;
        this._paint();
      });
      const end = (e) => {
        if (e.pointerId !== pid) return;
        pid = null;
        if (this._moved) this._inertia();
        setTimeout(() => { this._moved = false; }, 0);
      };
      this._stage.addEventListener('pointerup', end);
      this._stage.addEventListener('pointercancel', end);
    }
    _inertia() {
      // free spin with friction, then ease into the nearest card
      let last = performance.now();
      const step = (now) => {
        const dt = Math.min(.05, (now - last) / 1000);
        last = now;
        this._pos += this._vel * dt;
        this._vel *= Math.pow(.12, dt); // strong friction
        this._paint();
        if (Math.abs(this._vel) > .55) { this._raf = requestAnimationFrame(step); return; }
        this._animateTo(Math.round(this._pos + this._vel * .18), true);
      };
      this._raf = requestAnimationFrame(step);
    }
    _animateTo(target, notify) {
      const wrapped = this._wrap(target);
      let dest = target;
      while (dest - this._pos > CARDS.length / 2) dest -= CARDS.length;
      while (dest - this._pos < -CARDS.length / 2) dest += CARDS.length;
      const from = this._pos, t0 = performance.now(), DUR = 520;
      cancelAnimationFrame(this._raf);
      const step = (now) => {
        const t = Math.min(1, (now - t0) / DUR);
        const e = 1 - Math.pow(1 - t, 4);
        this._pos = from + (dest - from) * e;
        this._paint();
        if (t < 1) this._raf = requestAnimationFrame(step);
        else {
          this._pos = wrapped;
          const changed = wrapped !== this._index;
          this._index = wrapped;
          this._paint();
          if (notify && changed) this._emit();
        }
      };
      this._raf = requestAnimationFrame(step);
    }
    _paint() {
      const n = CARDS.length;
      this._cards.forEach((el, i) => {
        let off = i - this._pos;
        off = ((off % n) + n * 1.5) % n - n / 2;
        const a = Math.abs(off);
        const x = Math.sin(off / n * Math.PI * 2) * 168;         // around the horizontal ring
        const depth = Math.cos(off / n * Math.PI * 2);           // 1 = front, -1 = back
        const scale = .58 + .42 * ((depth + 1) / 2);
        el.style.transform =
          `translateX(${x.toFixed(1)}px) translateY(${((1 - depth) * 14).toFixed(1)}px) rotateY(${(-off * 24).toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = a > 4.6 ? '0' : String(.35 + .65 * ((depth + 1) / 2));
        el.style.filter = `saturate(${(0.55 + .45 * ((depth + 1) / 2)).toFixed(2)}) brightness(${(0.78 + .22 * ((depth + 1) / 2)).toFixed(2)})`;
        el.style.zIndex = String(20 + Math.round(depth * 10));
        el.setAttribute('aria-selected', String(this._wrap(Math.round(this._pos)) === i));
      });
      const cur = this._wrap(Math.round(this._pos));
      this._now.textContent = `${cur + 1} / ${n} · ${CARDS[cur][0]}`;
      this._dots.forEach((d, i) => d.classList.toggle('on', i === cur));
    }
  }
  customElements.define(tag, TrackLabV2);
})();
