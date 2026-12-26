(() => {
  const tag = 'motion-ink-register-v2';
  if (customElements.get(tag)) return;

  const PHOTOS = [
    { title: '雾岭清晨', scene: 'linear-gradient(180deg,#cfdde8 0%,#8fb0c4 42%,#4c6b7d 43%,#33505f 100%)', sun: '#fff6dd', sunPos: '72% 24%' },
    { title: '落日海湾', scene: 'linear-gradient(180deg,#ffd9a0 0%,#ff9e7a 46%,#e86a6a 47%,#8e4a63 100%)', sun: '#fff1c9', sunPos: '50% 40%' },
    { title: '竹林雨后', scene: 'linear-gradient(180deg,#dcead2 0%,#8fbc8a 45%,#4e7d55 46%,#2f5238 100%)', sun: '#f4ffe0', sunPos: '26% 20%' },
    { title: '雪原星夜', scene: 'linear-gradient(180deg,#1d2a4a 0%,#3a4f7d 48%,#c9d6ea 49%,#eef3fb 100%)', sun: '#ffffff', sunPos: '78% 18%' },
    { title: '花田午后', scene: 'linear-gradient(180deg,#bfe3f5 0%,#f7d9e8 44%,#f2a7c3 45%,#c96f9b 100%)', sun: '#fffbe8', sunPos: '20% 16%' },
    { title: '峡谷余晖', scene: 'linear-gradient(180deg,#f6c177 0%,#d97b54 44%,#9c4a3c 45%,#5e2b28 100%)', sun: '#ffe9bd', sunPos: '62% 30%' }
  ];

  class InkRegisterV2 extends HTMLElement {
    static get observedAttributes() { return ['label', 'index']; }
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._pos = 0;      // continuous position, in photo units
      this._index = 0;
      this._raf = 0;
    }
    connectedCallback() { this._render(); }
    disconnectedCallback() { cancelAnimationFrame(this._raf); }
    attributeChangedCallback(name, _o, val) {
      if (!this._stage) return;
      if (name === 'label') this._stage.setAttribute('aria-label', val || '镜头相册');
      if (name === 'index') {
        const i = parseInt(val, 10);
        if (Number.isFinite(i)) this._goTo(this._wrap(i), false);
      }
    }
    _wrap(i) { return ((i % PHOTOS.length) + PHOTOS.length) % PHOTOS.length; }
    _emit() {
      this.dispatchEvent(new CustomEvent('motion-change', {
        bubbles: true, composed: true,
        detail: { value: this._index, index: this._index, title: PHOTOS[this._index].title }
      }));
    }
    _render() {
      const label = (this.getAttribute('label') || '镜头相册，上下拖动切换照片').replace(/"/g, '&quot;');
      const init = parseInt(this.getAttribute('index'), 10);
      if (Number.isFinite(init)) { this._index = this._wrap(init); this._pos = this._index; }
      this.shadowRoot.innerHTML = `
      <style>
        :host{display:block;width:min(420px,100%);font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;-webkit-tap-highlight-color:transparent}
        *{box-sizing:border-box}
        .lens{position:relative;height:340px;border-radius:30px;overflow:hidden;cursor:grab;touch-action:none;user-select:none;
          background:radial-gradient(120% 90% at 50% 50%,#2e3138,#14161a 78%);
          box-shadow:0 22px 44px #14161a40,inset 0 1px 0 #ffffff26,inset 0 0 0 1px #ffffff14}
        .lens:active{cursor:grabbing}
        .lens:focus-visible{outline:2px solid #6ea8fe;outline-offset:3px}
        .drum{position:absolute;inset:0;perspective:720px}
        .photo{position:absolute;left:50%;top:50%;width:64%;height:196px;margin:-98px 0 0 -32%;border-radius:18px;overflow:hidden;
          box-shadow:0 16px 34px #00000066,inset 0 0 0 1px #ffffff33;will-change:transform,opacity,filter}
        .photo .sky{position:absolute;inset:0}
        .photo .sun{position:absolute;width:44px;height:44px;border-radius:50%;transform:translate(-50%,-50%);
          box-shadow:0 0 34px 12px #ffffff55}
        .photo .ridge{position:absolute;left:-10%;right:-10%;bottom:34%;height:64px;opacity:.5;
          background:linear-gradient(160deg,transparent 49%,#00000055 50%);clip-path:polygon(0 100%,18% 38%,38% 74%,55% 22%,74% 66%,100% 30%,100% 100%)}
        .photo .cap{position:absolute;left:14px;bottom:12px;color:#fff;font-size:14px;font-weight:700;letter-spacing:.18em;
          text-shadow:0 2px 10px #0009}
        .shade{position:absolute;left:0;right:0;height:96px;pointer-events:none;z-index:5}
        .shade.top{top:0;background:linear-gradient(180deg,#0c0e11e6,transparent)}
        .shade.bot{bottom:0;background:linear-gradient(0deg,#0c0e11e6,transparent)}
        .frame{position:absolute;left:16%;right:16%;top:50%;height:212px;transform:translateY(-50%);z-index:6;pointer-events:none;
          border:1.5px solid #ffffff2e;border-radius:22px}
        .frame::before,.frame::after{content:"";position:absolute;left:50%;width:34px;height:3px;border-radius:3px;background:#ffffff59;transform:translateX(-50%)}
        .frame::before{top:-9px}.frame::after{bottom:-9px}
        .bar{display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding:0 4px}
        .now{font-size:14px;font-weight:700;color:#2b2e35;letter-spacing:.1em}
        .dots{display:flex;gap:6px}
        .dots i{width:7px;height:7px;border-radius:99px;background:#c9ccd4;transition:all .35s cubic-bezier(.2,1.4,.3,1)}
        .dots i.on{width:22px;background:#2b2e35}
        .nav{display:flex;gap:8px}
        .nav button{width:36px;height:36px;border-radius:50%;border:1px solid #e2e4ea;background:#fff;cursor:pointer;
          font-size:15px;color:#2b2e35;box-shadow:0 4px 10px #14161a14;transition:transform .15s}
        .nav button:active{transform:scale(.9)}
        .nav button:focus-visible{outline:2px solid #6ea8fe;outline-offset:2px}
        @media (prefers-reduced-motion:reduce){.dots i{transition:none}}
      </style>
      <div class="lens" tabindex="0" role="listbox" aria-label="${label}">
        <div class="drum"></div>
        <div class="shade top"></div><div class="shade bot"></div><div class="frame"></div>
      </div>
      <div class="bar">
        <div class="now"></div>
        <div class="dots">${PHOTOS.map(() => '<i></i>').join('')}</div>
        <div class="nav"><button type="button" data-d="-1" aria-label="上一张">↑</button><button type="button" data-d="1" aria-label="下一张">↓</button></div>
      </div>`;
      const root = this.shadowRoot;
      this._stage = root.querySelector('.lens');
      this._now = root.querySelector('.now');
      this._dots = [...root.querySelectorAll('.dots i')];
      const drum = root.querySelector('.drum');
      this._cards = PHOTOS.map((p) => {
        const el = document.createElement('div');
        el.className = 'photo';
        el.setAttribute('role', 'option');
        el.innerHTML = `<div class="sky" style="background:${p.scene}"></div>
          <div class="sun" style="background:${p.sun};left:${p.sunPos.split(' ')[0]};top:${p.sunPos.split(' ')[1]}"></div>
          <div class="ridge"></div><div class="cap">${p.title}</div>`;
        drum.append(el);
        return el;
      });
      root.querySelectorAll('.nav button').forEach(b =>
        b.addEventListener('click', () => this._goTo(this._index + Number(b.dataset.d), true)));
      this._stage.addEventListener('keydown', (e) => {
        const map = { ArrowDown: 1, ArrowUp: -1, PageDown: 1, PageUp: -1 };
        if (e.key in map) { e.preventDefault(); this._goTo(this._index + map[e.key], true); }
        else if (e.key === 'Home') { e.preventDefault(); this._goTo(0, true); }
        else if (e.key === 'End') { e.preventDefault(); this._goTo(PHOTOS.length - 1, true); }
      });
      this._stage.addEventListener('wheel', (e) => {
        e.preventDefault();
        this._pos += Math.sign(e.deltaY) * Math.min(1, Math.abs(e.deltaY) / 90);
        this._paint();
        clearTimeout(this._wheelT);
        this._wheelT = setTimeout(() => this._snap(), 130);
      }, { passive: false });
      this._bindDrag();
      this._paint();
    }
    _bindDrag() {
      let pid = null, startY = 0, startPos = 0, lastY = 0, lastT = 0, vel = 0;
      const STEP = 118; // px of drag per photo
      this._stage.addEventListener('pointerdown', (e) => {
        if (!e.isPrimary || e.button !== 0) return;
        pid = e.pointerId; startY = lastY = e.clientY; startPos = this._pos;
        lastT = performance.now(); vel = 0;
        cancelAnimationFrame(this._raf);
        this._stage.setPointerCapture(pid);
      });
      this._stage.addEventListener('pointermove', (e) => {
        if (e.pointerId !== pid) return;
        const now = performance.now();
        if (now > lastT) vel = (e.clientY - lastY) / (now - lastT);
        lastY = e.clientY; lastT = now;
        this._pos = startPos - (e.clientY - startY) / STEP;
        this._paint();
      });
      const end = (e) => {
        if (e.pointerId !== pid) return;
        pid = null;
        this._pos -= vel * 160 / STEP; // flick momentum
        this._snap();
      };
      this._stage.addEventListener('pointerup', end);
      this._stage.addEventListener('pointercancel', end);
    }
    _snap() { this._goTo(Math.round(this._pos), true); }
    _goTo(target, notify) {
      const wrapped = this._wrap(target);
      // animate along the shortest circular path from current position
      let dest = target;
      while (dest - this._pos > PHOTOS.length / 2) dest -= PHOTOS.length;
      while (dest - this._pos < -PHOTOS.length / 2) dest += PHOTOS.length;
      const from = this._pos, t0 = performance.now(), DUR = 460;
      cancelAnimationFrame(this._raf);
      const step = (now) => {
        const t = Math.min(1, (now - t0) / DUR);
        const e = 1 - Math.pow(1 - t, 3);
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
      const n = PHOTOS.length;
      this._cards.forEach((el, i) => {
        let off = i - this._pos;
        off = ((off % n) + n * 1.5) % n - n / 2; // signed circular offset
        const a = Math.abs(off);
        const y = off * 118;
        const squash = Math.max(.34, 1 - a * .34);        // edges shorten vertically
        const scale = Math.max(.68, 1 - a * .13);
        el.style.transform =
          `translateY(${y.toFixed(1)}px) rotateX(${(-off * 26).toFixed(1)}deg) scale(${scale.toFixed(3)},${(scale * squash).toFixed(3)})`;
        el.style.opacity = a > 2.4 ? '0' : String(Math.max(.12, 1 - a * .42));
        el.style.filter = `blur(${(a * 2.6).toFixed(1)}px) saturate(${(1 - a * .28).toFixed(2)}) brightness(${(1 - a * .16).toFixed(2)})`;
        el.style.zIndex = String(10 - Math.round(a * 2));
        el.setAttribute('aria-selected', String(Math.round(this._pos) % n === i || this._wrap(Math.round(this._pos)) === i));
      });
      const cur = this._wrap(Math.round(this._pos));
      this._now.textContent = `${cur + 1} / ${n} · ${PHOTOS[cur].title}`;
      this._dots.forEach((d, i) => d.classList.toggle('on', i === cur));
    }
  }
  customElements.define(tag, InkRegisterV2);
})();
