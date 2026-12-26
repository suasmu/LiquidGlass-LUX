(() => {
  const tag = 'motion-print-raster-v2';
  if (customElements.get(tag)) return;
  const ALBUMS = [
    { name: '蓝调午夜', artist: 'The Velvet Line', bg: 'linear-gradient(150deg,#1d3a8f,#0c1c4e)', disc: '#101828', accent: '#7db4ff' },
    { name: '橘子汽水', artist: '夏日电台', bg: 'linear-gradient(150deg,#ffb35c,#f0643c)', disc: '#2a1408', accent: '#fff0d8' },
    { name: '森林来信', artist: 'Moss & Pine', bg: 'linear-gradient(150deg,#3f7d4e,#173d28)', disc: '#0d2016', accent: '#b8e6c4' },
    { name: '粉色噪声', artist: 'STATIC CLUB', bg: 'linear-gradient(150deg,#ff8fb8,#b83a72)', disc: '#2a0e1c', accent: '#ffe0ee' }
  ];

  class PrintRasterV2 extends HTMLElement {
    static observedAttributes = ['label'];
    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `
        <style>
          :host{display:block;width:min(420px,100%);max-width:100%;font-family:system-ui,-apple-system,"PingFang SC",sans-serif}
          *{box-sizing:border-box}
          .wrap{background:#17130f;border:1px solid #33291d;border-radius:22px;padding:16px;color:#f2e8da;overflow:hidden}
          .cap{margin:0 2px 12px;font-size:13px;letter-spacing:.12em;color:#a68f6d;display:flex;justify-content:space-between}
          .cap b{font-size:15px;color:#f7eedd;letter-spacing:.02em}
          .cols{position:relative;display:flex;gap:10px;height:236px}
          .col{display:flex;flex-direction:column;gap:10px;min-width:0}
          .col.left{flex:0 0 var(--split,52%)}
          .col.right{flex:1}
          .cover{position:relative;flex:1;border-radius:14px;overflow:hidden;cursor:grab;user-select:none;touch-action:none;
            box-shadow:0 14px 28px rgba(0,0,0,.5);transition:box-shadow .25s,opacity .25s;padding:12px}
          .cover:active{cursor:grabbing}
          .cover.drag{opacity:.55;box-shadow:0 0 0 2px #ffb35c}
          .cover.over{box-shadow:0 0 0 3px #ffd97e}
          .cover .disc{position:absolute;right:-26px;top:50%;width:86px;height:86px;margin-top:-43px;border-radius:50%;
            background:repeating-radial-gradient(circle,#222 0 2px,#111 2px 4px);box-shadow:inset 0 0 0 14px rgba(255,255,255,.06);
            transition:transform .5s cubic-bezier(.2,.9,.3,1.2)}
          .cover .disc::after{content:"";position:absolute;inset:34px;border-radius:50%;background:var(--accent)}
          .cover:hover .disc{transform:translateX(-14px) rotate(50deg)}
          .cover h5{margin:0;font-size:16px;position:relative;z-index:1;text-shadow:0 1px 8px rgba(0,0,0,.4)}
          .cover p{margin:3px 0 0;font-size:11.5px;opacity:.85;position:relative;z-index:1}
          .cover .no{position:absolute;left:12px;bottom:10px;font-size:10.5px;letter-spacing:.18em;opacity:.75;z-index:1}
          .divider{position:absolute;top:-4px;bottom:-4px;width:22px;margin-left:-11px;cursor:ew-resize;touch-action:none;z-index:5;display:grid;place-items:center}
          .divider::before{content:"";width:4px;height:100%;border-radius:99px;background:linear-gradient(180deg,transparent,#c9a86a 18%,#c9a86a 82%,transparent)}
          .divider .grip{position:absolute;width:26px;height:40px;border-radius:99px;background:#2b2115;border:1.5px solid #c9a86a;
            color:#e8cf9e;display:grid;place-items:center;font-size:12px;letter-spacing:1px;box-shadow:0 8px 18px rgba(0,0,0,.55)}
          .note{font-size:12px;color:#a68f6d;margin:12px 2px 0;display:flex;justify-content:space-between;gap:10px}
          .note output{color:#ffd97e;white-space:nowrap}
        </style>
        <div class="wrap">
          <p class="cap"><b class="title">唱片分栏</b><span>PRINT · RASTER</span></p>
          <div class="cols">
            <div class="col left"></div><div class="col right"></div>
            <div class="divider" role="slider" tabindex="0" aria-label="拖动调整分栏宽度" aria-valuemin="30" aria-valuemax="70" aria-valuenow="52"><span class="grip">⇔</span></div>
          </div>
          <p class="note"><span>拖封面互换位置 · 拖中间竖条调宽度</span><output>左栏 52%</output></p>
        </div>`;
      this.title = root.querySelector('.title');
      this.colsEl = root.querySelector('.cols');
      this.left = root.querySelector('.col.left');
      this.right = root.querySelector('.col.right');
      this.divider = root.querySelector('.divider');
      this.out = root.querySelector('output');
      this.order = [0, 1, 2, 3];
      this.split = 52;
      this.coverEls = ALBUMS.map((a, i) => {
        const el = document.createElement('div');
        el.className = 'cover'; el.style.background = a.bg;
        el.style.setProperty('--accent', a.accent);
        el.innerHTML = `<div class="disc"></div><h5>${a.name}</h5><p>${a.artist}</p><span class="no">SIDE A · 33⅓</span>`;
        el.dataset.album = i;
        this.makeDraggable(el);
        return el;
      });
      this.layout();
      this.placeDivider();
      // divider drag
      let divDrag = false;
      const moveSplit = e => {
        const r = this.colsEl.getBoundingClientRect();
        const pct = Math.max(30, Math.min(70, (e.clientX - r.left) / r.width * 100));
        this.split = Math.round(pct);
        this.placeDivider();
      };
      this.divider.addEventListener('pointerdown', e => {
        divDrag = true; this.divider.setPointerCapture(e.pointerId); moveSplit(e);
      });
      this.divider.addEventListener('pointermove', e => { if (divDrag) moveSplit(e); });
      this.divider.addEventListener('pointerup', () => { divDrag = false; this.emit(); });
      this.divider.addEventListener('keydown', e => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        this.split = Math.max(30, Math.min(70, this.split + (e.key === 'ArrowRight' ? 2 : -2)));
        this.placeDivider(); this.emit();
      });
    }
    placeDivider() {
      this.colsEl.style.setProperty('--split', `calc(${this.split}% - 5px)`);
      this.divider.style.left = this.split + '%';
      this.divider.setAttribute('aria-valuenow', this.split);
      this.out.textContent = `左栏 ${this.split}%`;
    }
    layout() {
      this.left.replaceChildren(this.coverEls[this.order[0]], this.coverEls[this.order[1]]);
      this.right.replaceChildren(this.coverEls[this.order[2]], this.coverEls[this.order[3]]);
    }
    makeDraggable(el) {
      let start = null;
      el.addEventListener('pointerdown', e => {
        start = { x: e.clientX, y: e.clientY };
        el.setPointerCapture(e.pointerId);
      });
      el.addEventListener('pointermove', e => {
        if (!start) return;
        const dx = e.clientX - start.x, dy = e.clientY - start.y;
        if (Math.hypot(dx, dy) > 6) el.classList.add('drag');
        el.style.transform = `translate(${dx}px,${dy}px) scale(1.03)`;
        el.style.zIndex = 9;
        const over = this.coverAt(e.clientX, e.clientY, el);
        this.coverEls.forEach(c => c.classList.toggle('over', c === over));
      });
      const end = e => {
        if (!start) return;
        const over = this.coverAt(e.clientX, e.clientY, el);
        el.classList.remove('drag'); el.style.transform = ''; el.style.zIndex = '';
        this.coverEls.forEach(c => c.classList.remove('over'));
        start = null;
        if (over) {
          const a = this.order.indexOf(+el.dataset.album);
          const b = this.order.indexOf(+over.dataset.album);
          [this.order[a], this.order[b]] = [this.order[b], this.order[a]];
          this.layout(); this.emit();
        }
      };
      el.addEventListener('pointerup', end);
      el.addEventListener('pointercancel', end);
    }
    coverAt(x, y, except) {
      return this.coverEls.find(c => {
        if (c === except) return false;
        const r = c.getBoundingClientRect();
        return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
      }) || null;
    }
    emit() {
      this.dispatchEvent(new CustomEvent('motion-change', {
        bubbles: true, composed: true,
        detail: { order: this.order.map(i => ALBUMS[i].name), split: this.split }
      }));
    }
    attributeChangedCallback(name, _o, v) { if (name === 'label' && v) this.title.textContent = v; }
  }
  customElements.define(tag, PrintRasterV2);
})();
