(() => {
  const tag = 'motion-aureole-v2';
  if (customElements.get(tag)) return;

  class AureoleV2 extends HTMLElement {
    static observedAttributes = ['label'];
    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `
        <style>
          :host{display:block;width:min(420px,100%);max-width:100%;font-family:system-ui,-apple-system,"PingFang SC",sans-serif;color:#e8eef7}
          *{box-sizing:border-box}
          .wrap{background:linear-gradient(160deg,#141a26,#0b0f18 70%);border:1px solid #26314a;border-radius:22px;padding:18px;overflow:hidden}
          .cap{font-size:13px;letter-spacing:.14em;color:#8fa3c4;margin:0 0 14px;display:flex;justify-content:space-between;align-items:center}
          .cap b{color:#dbe7ff;font-size:15px;letter-spacing:.02em}
          .stage{position:relative;height:238px}
          .reader{position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:88%;height:128px;background:linear-gradient(180deg,#232c40,#121826);border:1px solid #33415f;border-radius:18px;box-shadow:0 24px 40px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.08);z-index:3;padding:34px 18px 14px}
          .slot{position:absolute;top:14px;left:8%;right:8%;height:9px;border-radius:99px;background:#05070c;box-shadow:inset 0 2px 5px #000,0 1px 0 rgba(255,255,255,.09)}
          .slot::after{content:"";position:absolute;inset:2px 6px;border-radius:99px;background:linear-gradient(90deg,transparent,#3d9bff66,transparent);opacity:0;transition:opacity .3s}
          .wrap.reading .slot::after,.wrap.done .slot::after{opacity:1}
          .rows{display:grid;gap:7px}
          .row{display:flex;justify-content:space-between;font-size:12.5px;color:#5f708e;opacity:.35;transform:translateX(-6px);transition:all .45s cubic-bezier(.2,.9,.25,1)}
          .row .v{color:#eaf2ff;font-variant-numeric:tabular-nums}
          .row.on{opacity:1;transform:none;color:#9db4d8}
          .row.on .tick{color:#37e08b}
          .tick{width:16px;text-align:right;color:#43536e;transition:color .3s}
          .card{position:absolute;left:50%;top:2px;width:66%;aspect-ratio:1.58;transform:translate(-50%,0) rotate(-2deg);background:linear-gradient(135deg,#2f7bff,#1746c8 55%,#0d2f8f);border-radius:14px;z-index:2;box-shadow:0 18px 34px rgba(10,40,120,.55),inset 0 1px 0 rgba(255,255,255,.35);transition:transform 1s cubic-bezier(.65,0,.2,1);padding:14px 16px;cursor:pointer;overflow:hidden}
          .card::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 85% 15%,rgba(255,255,255,.35),transparent 42%),repeating-linear-gradient(115deg,transparent 0 14px,rgba(255,255,255,.05) 14px 15px)}
          .card .chip{width:34px;height:25px;border-radius:5px;background:linear-gradient(135deg,#ffe9a8,#d9a93c);position:relative;margin-bottom:12px}
          .card .name{position:relative;font-size:17px;font-weight:700;letter-spacing:.28em}
          .card .no{position:relative;font-size:11.5px;letter-spacing:.18em;opacity:.85;margin-top:6px;font-variant-numeric:tabular-nums}
          .card .holo{position:absolute;right:14px;bottom:12px;width:30px;height:30px;border-radius:50%;background:conic-gradient(#7ee7ff,#c39bff,#ffd97e,#7ee7ff);opacity:.85}
          .wrap.in .card{transform:translate(-50%,104px) rotate(0deg)}
          .bar{height:5px;border-radius:99px;background:#1c2537;margin-top:14px;overflow:hidden}
          .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#3d9bff,#37e08b);border-radius:99px;transition:width .5s ease}
          .foot{display:flex;align-items:center;gap:12px;margin-top:14px}
          button{border:0;cursor:pointer;font:inherit;font-size:13.5px;font-weight:600;color:#fff;background:linear-gradient(135deg,#2f7bff,#1746c8);padding:10px 20px;border-radius:99px;box-shadow:0 8px 18px rgba(23,70,200,.4);transition:transform .15s}
          button:active{transform:scale(.96)}
          .status{font-size:12.5px;color:#8fa3c4}
          .status.ok{color:#37e08b}
        </style>
        <div class="wrap">
          <p class="cap"><b class="title">证件读卡器</b><span>RFID · NFC</span></p>
          <div class="stage">
            <div class="card" role="button" tabindex="0" aria-label="点击插入或退出证件">
              <div class="chip"></div><div class="name">林 小 满</div>
              <div class="no">1101 05 •••• •••• 2846</div><div class="holo"></div>
            </div>
            <div class="reader"><div class="slot"></div>
              <div class="rows">
                <div class="row"><span>姓名</span><span class="v">林小满</span><span class="tick">✓</span></div>
                <div class="row"><span>证件号码</span><span class="v">110105••••2846</span><span class="tick">✓</span></div>
                <div class="row"><span>有效期限</span><span class="v">2024.03 – 2044.03</span><span class="tick">✓</span></div>
                <div class="row"><span>核验状态</span><span class="v">人证一致</span><span class="tick">✓</span></div>
              </div>
            </div>
          </div>
          <div class="bar"><i></i></div>
          <div class="foot"><button type="button">插入证件</button><span class="status">等待插卡…</span></div>
        </div>`;
      this.wrap = root.querySelector('.wrap');
      this.title = root.querySelector('.title');
      this.rows = [...root.querySelectorAll('.row')];
      this.bar = root.querySelector('.bar i');
      this.btn = root.querySelector('button');
      this.status = root.querySelector('.status');
      this.state = 'out'; this.timers = [];
      const toggle = () => this.state === 'out' ? this.insert() : this.eject();
      this.btn.addEventListener('click', toggle);
      const card = root.querySelector('.card');
      card.addEventListener('click', toggle);
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    }
    emit(detail) { this.dispatchEvent(new CustomEvent('motion-change', { bubbles: true, composed: true, detail })); }
    insert() {
      this.state = 'reading';
      this.wrap.classList.add('in', 'reading');
      this.btn.textContent = '退出证件';
      this.status.textContent = '读取中，逐行点亮…'; this.status.classList.remove('ok');
      this.rows.forEach((r, i) => {
        this.timers.push(setTimeout(() => {
          r.classList.add('on');
          this.bar.style.width = ((i + 1) / this.rows.length * 100) + '%';
          this.emit({ inserted: true, verifiedRows: i + 1, done: i === this.rows.length - 1 });
          if (i === this.rows.length - 1) {
            this.state = 'done'; this.wrap.classList.add('done');
            this.status.textContent = '核验通过 ✓'; this.status.classList.add('ok');
          }
        }, 750 + i * 520));
      });
    }
    eject() {
      this.timers.forEach(clearTimeout); this.timers = [];
      this.state = 'out';
      this.wrap.classList.remove('in', 'reading', 'done');
      this.rows.forEach(r => r.classList.remove('on'));
      this.bar.style.width = '0';
      this.btn.textContent = '插入证件';
      this.status.textContent = '等待插卡…'; this.status.classList.remove('ok');
      this.emit({ inserted: false, verifiedRows: 0, done: false });
    }
    attributeChangedCallback(name, _o, v) { if (name === 'label' && v) this.title.textContent = v; }
    disconnectedCallback() { this.timers.forEach(clearTimeout); }
  }
  customElements.define(tag, AureoleV2);
})();
