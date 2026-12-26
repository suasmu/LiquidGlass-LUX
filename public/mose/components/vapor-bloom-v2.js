(() => {
  const tag = 'motion-vapor-bloom-v2';
  if (customElements.get(tag)) return;
  const CATS = [
    { name: '照片', gb: 86, bg: 'linear-gradient(150deg,#ffb35c,#ff5d8f)' },
    { name: '应用', gb: 64, bg: 'linear-gradient(150deg,#38c8ff,#2266dd)' },
    { name: '视频', gb: 52, bg: 'linear-gradient(150deg,#c86bff,#6a3df0)' },
    { name: '系统', gb: 38, bg: 'linear-gradient(150deg,#5ee08a,#1f9d63)' },
    { name: '其他', gb: 16, bg: 'linear-gradient(150deg,#ffd97e,#e8a33c)' }
  ];
  const TOTAL = 256, COLS = 14, ROWS = 7;
  const CELL_COLORS = ['#ffb35c', '#38c8ff', '#c86bff', '#5ee08a', '#ffd97e', '#ff5d8f'];

  class VaporBloomV2 extends HTMLElement {
    static observedAttributes = ['label'];
    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `
        <style>
          :host{display:block;width:min(420px,100%);max-width:100%;font-family:system-ui,-apple-system,"PingFang SC",sans-serif}
          *{box-sizing:border-box}
          .wrap{background:linear-gradient(165deg,#f4f1fb,#e6def6);border:1px solid #d5c9ee;border-radius:22px;padding:16px;color:#33254f;overflow:hidden}
          .cap{margin:0 2px 4px;font-size:13px;letter-spacing:.12em;color:#8d7cb5;display:flex;justify-content:space-between}
          .cap b{font-size:15px;color:#33254f;letter-spacing:.02em}
          .fan{position:relative;height:196px;margin-top:6px}
          .scard{position:absolute;left:50%;bottom:8px;width:150px;height:168px;margin-left:-75px;border-radius:18px;color:#fff;
            padding:14px;cursor:pointer;transform-origin:50% 108%;
            box-shadow:0 20px 36px rgba(70,40,140,.32),inset 0 1px 0 rgba(255,255,255,.45);
            transition:transform .7s cubic-bezier(.22,.9,.28,1.18)}
          .scard h5{margin:0;font-size:15px}
          .scard .gb{font-size:25px;font-weight:800;margin-top:5px;font-variant-numeric:tabular-nums}
          .scard .gb small{font-size:12px;font-weight:600;opacity:.85}
          .scard .mini{position:absolute;left:14px;right:14px;bottom:13px;height:6px;border-radius:99px;background:rgba(255,255,255,.32);overflow:hidden}
          .scard .mini i{display:block;height:100%;background:#fff;border-radius:99px}
          .scan{background:rgba(255,255,255,.66);border:1px solid #ddd2f2;border-radius:16px;padding:12px 13px;margin-top:10px}
          .scan .head{display:flex;justify-content:space-between;font-size:12.5px;color:#6d5a96;margin-bottom:9px}
          .scan .head output{font-weight:700;color:#33254f;font-variant-numeric:tabular-nums}
          .grid{display:grid;grid-template-columns:repeat(${COLS},1fr);gap:4px}
          .cell{aspect-ratio:1;border-radius:4px;background:#e2d9f4;transition:background .18s,transform .18s,box-shadow .18s}
          .cell.lit{transform:scale(1.12);box-shadow:0 0 8px currentColor}
          .foot{display:flex;align-items:center;gap:12px;margin-top:14px}
          .foot button{border:0;cursor:pointer;font:inherit;font-size:13.5px;font-weight:700;color:#fff;
            background:linear-gradient(135deg,#8a5cff,#5a2fd6);padding:10px 20px;border-radius:99px;box-shadow:0 9px 20px rgba(90,47,214,.38)}
          .foot button:disabled{opacity:.45;cursor:default}
          .foot span{font-size:12.5px;color:#8d7cb5}
        </style>
        <div class="wrap">
          <p class="cap"><b class="title">存储折叠卡</b><span>VAPOR · BLOOM</span></p>
          <div class="fan"></div>
          <div class="scan">
            <div class="head"><span class="scan-label">点「展开扫描」，彩块逐列亮起</span><output>已用 0 / ${TOTAL} GB</output></div>
            <div class="grid"></div>
          </div>
          <div class="foot"><button type="button">展开扫描</button><span class="status">256 GB 总容量</span></div>
        </div>`;
      this.title = root.querySelector('.title');
      this.out = root.querySelector('output');
      this.scanLabel = root.querySelector('.scan-label');
      this.status = root.querySelector('.status');
      this.btn = root.querySelector('.foot button');
      this.state = 'folded'; this.timers = [];
      const fan = root.querySelector('.fan');
      this.cards = CATS.map((c, i) => {
        const el = document.createElement('div');
        el.className = 'scard'; el.style.background = c.bg;
        el.innerHTML = `<h5>${c.name}</h5><div class="gb">${c.gb}<small> GB</small></div>
          <div class="mini"><i style="width:${Math.round(c.gb / TOTAL * 100)}%"></i></div>`;
        el.addEventListener('click', () => this.toggle());
        fan.appendChild(el); return el;
      });
      const grid = root.querySelector('.grid');
      this.cells = [];
      for (let r = 0; r < ROWS; r++) for (let col = 0; col < COLS; col++) {
        const d = document.createElement('div');
        d.className = 'cell'; d.dataset.col = col;
        grid.appendChild(d); this.cells.push(d);
      }
      this.btn.addEventListener('click', () => this.toggle());
      this.fold(false);
    }
    spread(open) {
      this.cards.forEach((el, i) => {
        const k = i - (CATS.length - 1) / 2;
        el.style.transform = open
          ? `rotate(${k * 15}deg) translateY(${-Math.abs(k) * 4}px)`
          : `rotate(${k * 2.2}deg) translateY(${Math.abs(k) * 3}px)`;
        el.style.zIndex = String(10 - Math.abs(k));
      });
    }
    toggle() {
      if (this.state === 'scanning') return;
      this.state === 'folded' ? this.expandAndScan() : this.fold(true);
    }
    expandAndScan() {
      this.state = 'scanning';
      this.btn.disabled = true; this.btn.textContent = '扫描中…';
      this.spread(true);
      this.scanLabel.textContent = '正在逐列扫描存储块…';
      const usedCells = Math.round(CATS.reduce((a, c) => a + c.gb, 0) / TOTAL * COLS * ROWS);
      let lit = 0;
      for (let col = 0; col < COLS; col++) {
        this.timers.push(setTimeout(() => {
          this.cells.filter(c => +c.dataset.col === col).forEach(cell => {
            const idx = this.cells.indexOf(cell);
            if (idx < usedCells) {
              const color = CELL_COLORS[(col + idx) % CELL_COLORS.length];
              cell.style.background = color; cell.style.color = color;
              cell.classList.add('lit'); lit++;
            }
          });
          const gb = Math.round(lit / (COLS * ROWS) * TOTAL);
          this.out.textContent = `已用 ${gb} / ${TOTAL} GB`;
          if (col === COLS - 1) this.finishScan(gb);
        }, 480 + col * 150));
      }
    }
    finishScan(gb) {
      this.state = 'open';
      this.btn.disabled = false; this.btn.textContent = '折叠收起';
      this.scanLabel.textContent = '扫描完成 · 五类占用一目了然';
      this.status.textContent = `剩余 ${TOTAL - gb} GB 可用`;
      this.emit(true, gb);
      // gentle auto-fold hint: cards settle slightly
      this.timers.push(setTimeout(() => { if (this.state === 'open') this.spread(true); }, 400));
    }
    fold(emit) {
      this.timers.forEach(clearTimeout); this.timers = [];
      this.state = 'folded';
      this.spread(false);
      this.cells.forEach(c => { c.classList.remove('lit'); c.style.background = ''; c.style.color = ''; });
      this.out.textContent = `已用 0 / ${TOTAL} GB`;
      this.scanLabel.textContent = '点「展开扫描」，彩块逐列亮起';
      this.status.textContent = '256 GB 总容量';
      this.btn.disabled = false; this.btn.textContent = '展开扫描';
      if (emit) this.emit(false, 0);
    }
    emit(open, usedGb) {
      this.dispatchEvent(new CustomEvent('motion-change', {
        bubbles: true, composed: true,
        detail: { open, usedGb, totalGb: TOTAL, categories: CATS.map(c => ({ name: c.name, gb: c.gb })) }
      }));
    }
    attributeChangedCallback(name, _o, v) { if (name === 'label' && v) this.title.textContent = v; }
    disconnectedCallback() { this.timers.forEach(clearTimeout); }
  }
  customElements.define(tag, VaporBloomV2);
})();
