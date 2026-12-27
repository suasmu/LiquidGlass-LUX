(() => {
  const tag = 'motion-task-card';
  if (customElements.get(tag)) return;
  const tasks = [
    { text: 'Go for a run 🏃', tag: 'flag' },
    { text: 'Book a dentist appointment' },
    { text: 'Call mom', tag: 'Today' },
    { text: 'Buy groceries' },
    { text: 'Renew passport', tag: 'Tomorrow' }
  ];
  const flag = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/></svg>';
  const clock = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';
  class TaskCard extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); this.done = new Set(); this.timer = null; }
    connectedCallback() { this.render(); }
    disconnectedCallback() { clearTimeout(this.timer); }
    emit(index, checked) {
      this.dispatchEvent(new CustomEvent('task-change', {
        bubbles: true, composed: true,
        detail: { index, checked, completed: [...this.done].sort((a, b) => a - b) }
      }));
    }
    render() {
      const root = this.shadowRoot;
      root.innerHTML = `<style>
        :host{display:block;width:min(100%,460px);margin-inline:auto;color:#f4f7f7;font:400 15px/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;-webkit-tap-highlight-color:transparent}
        *{box-sizing:border-box}button{font:inherit;border:0;cursor:pointer;padding:0;background:none;color:inherit}
        button:focus-visible{outline:2px solid #7dd3fc;outline-offset:2px}
        .panel{position:relative;overflow:hidden;border-radius:24px;padding:55px 40px 40px;
          background:
            linear-gradient(rgb(255 255 255/.05) 1px,transparent 1px),
            linear-gradient(90deg,rgb(255 255 255/.05) 1px,transparent 1px),
            linear-gradient(180deg,#0a2c3c 0%,#0d3d4a 42%,#2e6b74 62%,#c97a3d 80%,#f97316 92%,#fb923c 100%);
          background-size:46px 46px,46px 46px,100% 100%}
        .panel::after{content:"";position:absolute;left:-10%;right:-10%;bottom:-46px;height:96px;border-radius:50%;background:radial-gradient(ellipse at 50% 0%,#fdba74,#f97316 62%,#ea580c);opacity:.95}
        .card{position:relative;z-index:1;background:linear-gradient(180deg,rgba(7,24,32,.94),rgba(10,28,34,.9) 70%,rgba(38,26,18,.92));border:1px solid rgb(255 255 255/.09);border-radius:18px;padding:20px 24px 10px;box-shadow:0 24px 48px rgb(4 18 26/.35);backdrop-filter:blur(6px)}
        header{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
        h3{margin:0;font-size:16px;font-weight:650;letter-spacing:-.01em}
        .all{width:26px;height:26px;border-radius:50%;border:1.5px solid rgb(255 255 255/.4);display:grid;place-items:center;color:#dbeafe;transition:background .25s,transform .2s}
        .all:hover{background:rgb(255 255 255/.12)}.all:active{transform:scale(.9)}
        .all svg{width:14px;height:14px}
        .row{display:flex;align-items:center;gap:13px;width:100%;height:50px;text-align:left;border-top:1px solid rgb(255 255 255/.08);transition:background .2s}
        .row:first-of-type{border-top:0}
        .box{flex:none;width:19px;height:19px;border-radius:6px;border:1.4px solid rgb(255 255 255/.38);background:transparent;display:grid;place-items:center;color:#fff;transition:background .32s ease,border-color .32s ease,transform .36s cubic-bezier(.21,.83,.26,1.05)}
        .box svg{width:12px;height:12px;opacity:0;stroke-dasharray:24;stroke-dashoffset:24;transition:stroke-dashoffset 350ms ease 50ms,opacity 180ms ease}
        .label{position:relative;font-size:15px;color:#eef4f4;transition:color .36s ease;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .strike{position:absolute;left:0;top:54%;height:1.6px;width:0;background:#7dd3fc;transition:width 580ms cubic-bezier(.21,.83,.26,1.05)}
        .row.done .box{background:#2f7df6;border-color:#2f7df6;transform:scale(1.06)}
        .row.done .box svg{stroke-dashoffset:0;opacity:1}
        .row.done .label{color:#8fb8d8}
        .row.done .strike{width:100%}
        .tag{margin-left:auto;flex:none;display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:550;padding:3px 8px;border-radius:7px}
        .tag svg{width:12px;height:12px}
        .tag.flag{color:#fbbf24;background:rgb(251 191 36/.13);padding:4px 6px}
        .tag.Today{color:#7dd3fc;background:rgb(56 130 246/.22)}
        .tag.Tomorrow{color:#fdba74;background:rgb(249 115 22/.2)}
        @media(max-width:460px){.panel{padding:47px 18px 41px}.card{padding:18px 18px 8px}}
        @media(prefers-reduced-motion:reduce){.box,.box svg,.label,.strike{transition:none}}
      </style>
      <div class="panel"><div class="card">
        <header><h3>This week</h3>
          <button class="all" type="button" aria-label="依次完成所有任务"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5 9.5 17.5 19.5 6.5"/></svg></button>
        </header>
        ${tasks.map((t, i) => `<button class="row" type="button" data-i="${i}" aria-pressed="false" aria-label="${t.text}${t.tag && t.tag !== 'flag' ? ' ' + t.tag : ''}">
          <span class="box"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5 9.5 17.5 19.5 6.5"/></svg></span>
          <span class="label">${t.text}<i class="strike" aria-hidden="true"></i></span>
          ${t.tag === 'flag' ? `<span class="tag flag">${flag}</span>` : t.tag ? `<span class="tag ${t.tag}">${clock}${t.tag}</span>` : ''}
        </button>`).join('')}
      </div></div>`;
      this.rows = [...root.querySelectorAll('.row')];
      this.rows.forEach(r => r.onclick = () => this.toggle(Number(r.dataset.i)));
      root.querySelector('.all').onclick = () => this.completeAll();
    }
    toggle(i, force) {
      const checked = force !== undefined ? force : !this.done.has(i);
      if (checked === this.done.has(i)) return;
      checked ? this.done.add(i) : this.done.delete(i);
      const row = this.rows[i];
      row.classList.toggle('done', checked);
      row.setAttribute('aria-pressed', String(checked));
      this.emit(i, checked);
    }
    completeAll() {
      clearTimeout(this.timer);
      if (this.done.size === tasks.length) { tasks.forEach((_, i) => this.toggle(i, false)); return; }
      const pending = tasks.map((_, i) => i).filter(i => !this.done.has(i));
      const step = () => {
        const next = pending.shift();
        if (next === undefined) return;
        this.toggle(next, true);
        if (pending.length) this.timer = setTimeout(step, 430);
      };
      step();
    }
  }
  customElements.define(tag, TaskCard);
})();
