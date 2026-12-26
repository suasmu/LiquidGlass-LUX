(() => {
  const tag = 'motion-dusk-dunes-v2';
  if (customElements.get(tag)) return;
  const ITEMS = [
    { name: '首页', path: 'M4 11 12 4l8 7v9h-5v-6H9v6H4z' },
    { name: '探索', path: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm3.5 5.5-2 5-5 2 2-5z' },
    { name: '创作', path: 'M12 4v16M4 12h16' },
    { name: '消息', path: 'M4 5h16v11H9l-5 4z' },
    { name: '我的', path: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8c1-4 4-6 7-6s6 2 7 6z' }
  ];

  class DuskDunesV2 extends HTMLElement {
    static observedAttributes = ['label'];
    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `
        <style>
          :host{display:block;width:min(420px,100%);max-width:100%;font-family:system-ui,-apple-system,"PingFang SC",sans-serif}
          *{box-sizing:border-box}
          .wrap{border-radius:22px;padding:20px 18px 26px;background:linear-gradient(180deg,#f6d9b8,#e8a87c 45%,#b96a5e);position:relative;overflow:hidden}
          .wrap::before,.wrap::after{content:"";position:absolute;left:-20%;right:-20%;border-radius:50%;pointer-events:none}
          .wrap::before{bottom:-88px;height:150px;background:#8c4a52;opacity:.55}
          .wrap::after{bottom:-118px;height:160px;background:#5e2f42;opacity:.7}
          .cap{margin:0 2px 6px;color:#4a2430;font-size:13px;letter-spacing:.12em;display:flex;justify-content:space-between;position:relative;z-index:2}
          .cap b{font-size:15px;letter-spacing:.02em}
          .now{position:relative;z-index:2;text-align:center;color:#fff7ec;font-size:26px;font-weight:700;margin:16px 0 4px;text-shadow:0 2px 14px rgba(90,30,30,.45);min-height:34px}
          .sub{position:relative;z-index:2;text-align:center;color:#ffe9d2;font-size:12.5px;margin:0 0 26px}
          .dockzone{position:relative;z-index:3;display:flex;justify-content:center;padding:26px 0 4px}
          .dock{display:flex;align-items:center;gap:6px;background:rgba(12,10,14,.94);border:1px solid rgba(255,255,255,.14);border-radius:99px;padding:9px 12px;box-shadow:0 22px 44px rgba(40,10,20,.5),inset 0 1px 0 rgba(255,255,255,.16)}
          .item{position:relative;width:52px;height:52px;border:0;border-radius:50%;background:transparent;color:#cfc9d6;cursor:pointer;display:grid;place-items:center;transition:background .25s,color .25s;will-change:transform}
          .item svg{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round;pointer-events:none}
          .item .tip{position:absolute;bottom:calc(100% + 12px);left:50%;transform:translate(-50%,5px);background:#141118;color:#fff;font-size:12px;padding:5px 11px;border-radius:99px;white-space:nowrap;opacity:0;pointer-events:none;transition:all .22s cubic-bezier(.2,.9,.3,1.4);box-shadow:0 8px 18px rgba(0,0,0,.4)}
          .item:hover .tip,.item:focus-visible .tip{opacity:1;transform:translate(-50%,0)}
          .item.on{background:linear-gradient(145deg,#ffb35c,#e85d75);color:#fff;box-shadow:0 8px 20px rgba(232,93,117,.5)}
          .item:focus-visible{outline:2px solid #fff;outline-offset:2px}
        </style>
        <div class="wrap">
          <p class="cap"><b class="title">磁吸展开菜单</b><span>DUSK · DUNES</span></p>
          <div class="now">首页</div>
          <p class="sub">指针靠近，图标会被磁吸偏移 · 悬停显名称</p>
          <div class="dockzone"><div class="dock" role="tablist"></div></div>
        </div>`;
      this.title = root.querySelector('.title');
      this.now = root.querySelector('.now');
      this.dock = root.querySelector('.dock');
      this.zone = root.querySelector('.dockzone');
      this.selected = 0;
      this.btns = ITEMS.map((it, i) => {
        const b = document.createElement('button');
        b.className = 'item' + (i === 0 ? ' on' : '');
        b.type = 'button'; b.setAttribute('role', 'tab');
        b.setAttribute('aria-label', it.name);
        b.innerHTML = `<span class="tip">${it.name}</span><svg viewBox="0 0 24 24"><path d="${it.path}"/></svg>`;
        b.addEventListener('click', () => this.select(i));
        this.dock.appendChild(b);
        return b;
      });
      this.zone.addEventListener('pointermove', e => this.magnet(e));
      this.zone.addEventListener('pointerleave', () => {
        this.btns.forEach(b => b.style.transform = '');
      });
    }
    magnet(e) {
      this.btns.forEach(b => {
        const r = b.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const dx = e.clientX - cx, dy = e.clientY - cy;
        const d = Math.hypot(dx, dy), R = 130;
        if (d > R) { b.style.transform = ''; return; }
        const pull = (1 - d / R);
        const tx = dx * .28 * pull, ty = dy * .28 * pull - pull * 9;
        const scale = 1 + pull * .24;
        b.style.transform = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      });
    }
    select(i) {
      this.selected = i;
      this.btns.forEach((b, j) => b.classList.toggle('on', j === i));
      this.now.textContent = ITEMS[i].name;
      this.now.animate(
        [{ transform: 'translateY(8px)', opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: 320, easing: 'cubic-bezier(.2,.9,.3,1.2)' });
      this.dispatchEvent(new CustomEvent('motion-change', {
        bubbles: true, composed: true,
        detail: { index: i, name: ITEMS[i].name }
      }));
    }
    attributeChangedCallback(name, _o, v) { if (name === 'label' && v) this.title.textContent = v; }
  }
  customElements.define(tag, DuskDunesV2);
})();
