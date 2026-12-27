(() => {
  const tag = 'motion-toast-stack';
  if (customElements.get(tag)) return;
  const items = [
    { title: 'Session finished', sub: 'Auth refactor <b class="up">+142</b> <b class="down">−38</b>', kind: 'grid' },
    { title: 'Build 40% faster', sub: '52s, usually 1m 26s', kind: 'bolt' },
    { title: 'Deploy failed', sub: 'Migrate timed out', kind: 'alert' },
    { title: 'Tests passed', sub: '52 in 1m 12s', kind: 'check' }
  ];
  const icons = {
    grid: `<span class="grid">${Array.from({ length: 24 }, (_, i) => `<i class="${[2, 3, 9, 15].includes(i) ? 'r' : i % 3 === 2 ? 'g' : 'on'}"></i>`).join('')}</span>`,
    bolt: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5Z"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 4 2.8 20h18.4Z" stroke-linejoin="round"/><path d="M12 10v4.5M12 17.4v.1"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5 9.5 17.5 19.5 6.5"/></svg>'
  };
  class ToastStack extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); this.expanded = false; this.alive = items.map((_, i) => i); }
    connectedCallback() { this.render(); }
    render() {
      const root = this.shadowRoot;
      root.innerHTML = `<style>
        :host{display:block;width:min(100%,395px);user-select:none;-webkit-user-select:none;margin-inline:auto;color:#1b1d21;font:400 14px/1.35 "Inter Tight",-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;-webkit-tap-highlight-color:transparent}
        *{box-sizing:border-box}button{font:inherit;border:0;cursor:pointer;padding:0;background:none;color:inherit}
        button:focus-visible{outline:2px solid #3869b8;outline-offset:2px}
        .stage{position:relative;height:359px;user-select:none;-webkit-user-select:none}
        .stack{position:absolute;left:12px;right:12px;top:171px;height:66px;transition:top .49s cubic-bezier(.16,.84,.22,1)}
        :host([data-expanded=true]) .stack{top:14px}
        .toast{position:absolute;left:0;right:0;top:0;height:66px;display:flex;align-items:center;gap:13px;padding:0 14px 0 16px;background:#fff;border:1px solid rgb(119 127 140/.16);border-radius:16px;box-shadow:0 14px 36px rgb(30 35 50/.1);text-align:left;user-select:none;-webkit-user-select:none;cursor:pointer;transition:transform .49s cubic-bezier(.16,.84,.22,1),opacity .32s ease;will-change:transform}
        .toast .icon{flex:none;width:44px;display:grid;place-items:center}
        .toast .icon svg{width:24px;height:24px}
        .kind-bolt .icon{color:#f59e0b}.kind-alert .icon{color:#ef4444}.kind-check .icon{color:#22c55e}
        .grid{display:grid;grid-template-columns:repeat(8,4.5px);gap:2.5px}
        .grid i{width:4.5px;height:4.5px;border-radius:1.2px;background:#d4d8dc}
        .grid i.on{background:#22c55e}.grid i.r{background:#f43f5e}
        .body{min-width:0;flex:1}
        .body>b{display:block;font-size:15px;font-weight:600;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .body>span{display:block;color:#7c828a;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .body .up{color:#16a34a;font-weight:600}.body .down{color:#e11d48;font-weight:600}
        .retry{flex:none;font-size:12.5px;font-weight:550;color:#5b6470;background:#f1f3f5;border-radius:99px;padding:5px 10px;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .2s,visibility .2s}
        :host([data-expanded=true]) .retry{opacity:1;visibility:visible;pointer-events:auto}
        .x{flex:none;width:27px;height:27px;border-radius:50%;display:grid;place-items:center;color:#9aa1a9;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .2s,background .2s,visibility .2s}
        .x:hover{background:#f1f3f5;color:#333}
        :host([data-expanded=true]) .x{opacity:1;visibility:visible;pointer-events:auto}
        .x svg{width:13px;height:13px}
        .replay{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);width:27px;height:27px;border-radius:50%;display:grid;place-items:center;color:#6b7280;background:#fff;border:1px solid rgb(119 127 140/.18);box-shadow:0 6px 18px rgb(30 35 50/.1);transition:transform .2s}
        .replay:hover{color:#111}.replay:active{transform:translateX(-50%) scale(.9)}
        .replay svg{width:15px;height:15px;transition:transform .49s cubic-bezier(.16,.84,.22,1)}
        .replay.spin svg{transform:rotate(360deg)}
        @keyframes pop{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1}}
        .toast.enter{animation:pop .4s cubic-bezier(.16,.84,.22,1) both}
        @media(prefers-reduced-motion:reduce){.toast,.stack{transition:none}.toast.enter{animation:none}}
      </style>
      <div class="stage">
        <div class="stack"></div>
        <button class="replay" type="button" aria-label="Replay notifications">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 3v5h-5"/></svg>
        </button>
      </div>`;
      this.stack = root.querySelector('.stack');
      this.paint(false);
      root.querySelector('.replay').onclick = e => {
        const btn = e.currentTarget;
        btn.classList.remove('spin'); void btn.offsetWidth; btn.classList.add('spin');
        this.alive = items.map((_, i) => i);
        this.expanded = false;
        this.dataset.expanded = 'false';
        this.paint(true);
        this.dispatchEvent(new CustomEvent('toast-replay', { bubbles: true, composed: true, detail: { count: items.length } }));
      };
    }
    paint(enter) {
      this.stack.innerHTML = '';
      this.alive.forEach((itemIndex, depth) => {
        const it = items[itemIndex];
        const el = document.createElement('div');
        el.className = `toast kind-${it.kind}` + (enter ? ' enter' : '');
        if (enter) el.style.animationDelay = `${depth * 70}ms`;
        el.innerHTML = `<span class="icon">${icons[it.kind]}</span>
          <span class="body"><b>${it.title}</b><span>${it.sub}</span></span>
          <button class="retry" type="button">Retry</button>
          <button class="x" type="button" aria-label="Dismiss ${it.title}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg></button>`;
        el.setAttribute('role', 'button');
        el.setAttribute('aria-label', depth === 0 && !this.expanded ? 'Expand notifications' : it.title);
        el.style.zIndex = String(10 - depth);
        el.onclick = e => {
          if (e.target.closest('.x,.retry')) return;
          if (!this.expanded) { this.expanded = true; this.dataset.expanded = 'true'; this.layout(); }
        };
        el.querySelector('.x').onclick = () => {
          if (!this.expanded) { this.expanded = true; this.dataset.expanded = 'true'; this.layout(); return; }
          this.alive = this.alive.filter(i => i !== itemIndex);
          el.style.opacity = '0';
          el.style.transform += ' translateX(46px)';
          setTimeout(() => this.paint(false), 260);
          this.dispatchEvent(new CustomEvent('toast-dismiss', { bubbles: true, composed: true, detail: { title: it.title, remaining: this.alive.length } }));
        };
        el.querySelector('.retry').onclick = () => {
          if (!this.expanded) { this.expanded = true; this.dataset.expanded = 'true'; this.layout(); return; }
          this.dispatchEvent(new CustomEvent('toast-retry', { bubbles: true, composed: true, detail: { title: it.title } }));
        };
        this.stack.appendChild(el);
      });
      this.layout();
    }
    layout() {
      this.dataset.expanded = String(this.expanded);
      [...this.stack.children].forEach((el, depth) => {
        for (const btn of el.querySelectorAll('.retry,.x')) btn.tabIndex = this.expanded ? 0 : -1;
        if (this.expanded) {
          el.style.transform = `translateY(${depth * 76}px) scale(1)`;
          el.style.opacity = '1';
          el.style.pointerEvents = 'auto';
        } else {
          el.style.transform = `translateY(${-depth * 9}px) scale(${1 - depth * 0.035})`;
          el.style.opacity = depth > 2 ? '0' : '1';
          el.style.pointerEvents = depth === 0 ? 'auto' : 'none';
        }
      });
    }
  }
  customElements.define(tag, ToastStack);
})();
