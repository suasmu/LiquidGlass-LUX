(() => {
  const tag = 'motion-tide-silk-v2';
  if (customElements.get(tag)) return;
  const APPS = [
    { name: '照片', glyph: '✿', bg: 'linear-gradient(145deg,#ffd97e,#ff8f5c)' },
    { name: '音乐', glyph: '♪', bg: 'linear-gradient(145deg,#ff5d8f,#c22a5c)' },
    { name: '地图', glyph: '◎', bg: 'linear-gradient(145deg,#5ee08a,#1f9d63)' },
    { name: '天气', glyph: '☀', bg: 'linear-gradient(145deg,#38c8ff,#2266dd)' },
    { name: '备忘', glyph: '✎', bg: 'linear-gradient(145deg,#ffe066,#e8a33c)' },
    { name: '时钟', glyph: '◷', bg: 'linear-gradient(145deg,#4a4a55,#16161c)' }
  ];

  class TideSilkV2 extends HTMLElement {
    static observedAttributes = ['label'];
    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `
        <style>
          :host{display:block;width:min(420px,100%);max-width:100%;font-family:system-ui,-apple-system,"PingFang SC",sans-serif}
          *{box-sizing:border-box}
          .wrap{background:linear-gradient(170deg,#eef4fb,#dcebf7);border:1px solid #c4d9ec;border-radius:22px;padding:16px;color:#24344a;overflow:hidden}
          .cap{margin:0 2px 4px;font-size:13px;letter-spacing:.12em;color:#7d97b5;display:flex;justify-content:space-between}
          .cap b{font-size:15px;color:#24344a;letter-spacing:.02em}
          .stage{position:relative;height:252px}
          .folder{position:absolute;left:6%;bottom:34px;width:196px;height:148px;cursor:pointer}
          .folder .back{position:absolute;inset:14px 0 0;background:linear-gradient(180deg,#6db3f2,#3d8be0);border-radius:6px 14px 14px 14px}
          .folder .back::before{content:"";position:absolute;left:0;top:-13px;width:44%;height:16px;background:#6db3f2;border-radius:9px 14px 0 0}
          .folder .front{position:absolute;left:0;right:0;bottom:0;height:104px;background:linear-gradient(180deg,#a8d4fb,#6db3f2);
            border-radius:12px;box-shadow:0 18px 32px rgba(40,100,170,.35),inset 0 1px 0 rgba(255,255,255,.7);
            transform-origin:bottom;transition:transform .45s cubic-bezier(.2,.9,.3,1.25);z-index:3}
          .folder:hover .front,.folder.open .front{transform:perspective(500px) rotateX(-24deg)}
          .folder .fname{position:absolute;left:0;right:0;bottom:-26px;text-align:center;font-size:13px;font-weight:600;color:#3d5a7a}
          .badge{position:absolute;left:31%;bottom:74px;width:52px;height:52px;margin-left:-26px;border-radius:14px;border:0;
            color:#fff;font-size:23px;display:grid;place-items:center;cursor:grab;touch-action:none;user-select:none;
            box-shadow:0 10px 20px rgba(30,60,110,.35),inset 0 1px 0 rgba(255,255,255,.45);
            transition:transform .5s cubic-bezier(.2,.9,.28,1.35),opacity .35s;z-index:2}
          .badge small{position:absolute;bottom:-17px;left:50%;transform:translateX(-50%);font-size:10.5px;color:#3d5a7a;white-space:nowrap;opacity:0;transition:opacity .3s}
          .folder:hover ~ .badge small,.stage.fan .badge small{opacity:1}
          .badge:active{cursor:grabbing}
          .badge.gone{opacity:0;pointer-events:none}
          .bin{position:absolute;right:7%;bottom:30px;width:86px;text-align:center}
          .bin .can{position:relative;height:104px;background:linear-gradient(180deg,#fdfdfe,#c9d4e2);border:2px solid #9fb4ca;
            border-radius:8px 8px 16px 16px;box-shadow:0 16px 28px rgba(60,90,130,.28);overflow:hidden;transition:all .25s}
          .bin .can::before{content:"";position:absolute;inset:8px 10px;background:repeating-linear-gradient(90deg,transparent 0 12px,rgba(120,150,185,.35) 12px 14px)}
          .bin .lid{height:12px;margin:0 -4px 4px;background:linear-gradient(180deg,#e8eff7,#aebfd4);border:2px solid #9fb4ca;border-radius:7px;transition:transform .3s;transform-origin:left bottom}
          .bin.hot .can{border-color:#ff5d5d;box-shadow:0 0 0 4px rgba(255,93,93,.25),0 16px 28px rgba(60,90,130,.28)}
          .bin.hot .lid{transform:rotate(-26deg)}
          .bin .count{position:absolute;right:-7px;top:-9px;min-width:24px;height:24px;padding:0 6px;border-radius:99px;background:#ff5d5d;color:#fff;
            font-size:12.5px;font-weight:700;display:grid;place-items:center;box-shadow:0 6px 14px rgba(255,93,93,.45);z-index:2}
          .bin p{margin:8px 0 0;font-size:13px;font-weight:600;color:#3d5a7a}
          .foot{display:flex;align-items:center;gap:12px;margin-top:16px}
          .foot button{border:0;cursor:pointer;font:inherit;font-size:13px;font-weight:600;color:#fff;
            background:linear-gradient(135deg,#3d8be0,#2266c9);padding:9px 18px;border-radius:99px;box-shadow:0 8px 18px rgba(34,102,201,.35)}
          .foot button:disabled{opacity:.4;cursor:default;box-shadow:none}
          .foot span{font-size:12.5px;color:#7d97b5}
        </style>
        <div class="wrap">
          <p class="cap"><b class="title">文件夹回收站</b><span>TIDE · SILK</span></p>
          <div class="stage">
            <div class="folder" role="button" tabindex="0" aria-label="文件夹，悬停或点击展开软件徽标">
              <div class="back"></div><div class="front"></div><div class="fname">常用软件</div>
            </div>
            <div class="bin"><div class="lid"></div><div class="can"></div><span class="count" hidden>0</span><p>回收站</p></div>
          </div>
          <div class="foot"><button type="button" disabled>全部还原</button><span>悬停文件夹扇形展开 · 拖徽标进回收站，或直接点它</span></div>
        </div>`;
      this.title = root.querySelector('.title');
      this.stage = root.querySelector('.stage');
      this.folder = root.querySelector('.folder');
      this.bin = root.querySelector('.bin');
      this.countEl = root.querySelector('.count');
      this.restoreBtn = root.querySelector('.foot button');
      this.trashed = new Set();
      this.badges = APPS.map((a, i) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'badge';
        b.style.background = a.bg;
        b.innerHTML = `${a.glyph}<small>${a.name}</small>`;
        b.setAttribute('aria-label', a.name + '，点击移入回收站，可拖动');
        this.stage.appendChild(b);
        this.makeDraggable(b, i);
        return b;
      });
      this.folder.addEventListener('click', () => {
        this.stage.classList.toggle('fan');
        this.folder.classList.toggle('open');
        this.fan();
      });
      this.folder.addEventListener('mouseenter', () => { this.stage.classList.add('fan'); this.fan(); });
      this.stage.addEventListener('mouseleave', () => {
        if (!this.folder.classList.contains('open')) { this.stage.classList.remove('fan'); this.fan(); }
      });
      this.restoreBtn.addEventListener('click', () => {
        this.trashed.clear();
        this.badges.forEach(b => b.classList.remove('gone'));
        this.sync(); this.fan(); this.emit('restore');
      });
      this.fan();
    }
    fan() {
      const open = this.stage.classList.contains('fan');
      const alive = APPS.map((_, i) => i).filter(i => !this.trashed.has(i));
      this.badges.forEach((b, i) => {
        if (this.trashed.has(i) || b.dataset.dragging) return;
        if (!open) {
          b.style.transform = `translate(${(i - 2.5) * 7}px,${Math.abs(i - 2.5) * 3}px) rotate(${(i - 2.5) * 4}deg) scale(.82)`;
          b.style.zIndex = 2;
        } else {
          const k = alive.indexOf(i), n = Math.max(1, alive.length - 1);
          const ang = (-52 + 104 * (n ? k / n : .5)) * Math.PI / 180;
          const x = Math.sin(ang) * 118 - 6, y = -Math.cos(ang) * 104 + 26;
          b.style.transform = `translate(${x}px,${y}px) rotate(${ang * 57.3 * .55}deg)`;
          b.style.zIndex = 4;
        }
      });
    }
    makeDraggable(b, i) {
      let start = null, moved = false;
      b.addEventListener('pointerdown', e => {
        start = { x: e.clientX, y: e.clientY }; moved = false;
        b.setPointerCapture(e.pointerId);
      });
      b.addEventListener('pointermove', e => {
        if (!start) return;
        const dx = e.clientX - start.x, dy = e.clientY - start.y;
        if (Math.hypot(dx, dy) > 7) {
          moved = true; b.dataset.dragging = '1';
          b.style.transition = 'none'; b.style.zIndex = 9;
        }
        if (moved) {
          const base = this.fanOffset(i);
          b.style.transform = `translate(${base.x + dx}px,${base.y + dy}px) scale(1.12)`;
          this.bin.classList.toggle('hot', this.overBin(e.clientX, e.clientY));
        }
      });
      const end = e => {
        if (!start) return;
        const wasDrag = moved;
        start = null; moved = false;
        delete b.dataset.dragging; b.style.transition = '';
        this.bin.classList.remove('hot');
        if (!wasDrag) return this.trash(i);            // plain click trashes it
        if (this.overBin(e.clientX, e.clientY)) this.trash(i);
        else this.fan();
      };
      b.addEventListener('pointerup', end);
      b.addEventListener('pointercancel', end);
    }
    fanOffset(i) {
      const m = /translate\((-?[\d.]+)px,(-?[\d.]+)px\)/.exec(this.badges[i].style.transform || '');
      return m ? { x: +m[1], y: +m[2] } : { x: 0, y: 0 };
    }
    overBin(x, y) {
      const r = this.bin.getBoundingClientRect();
      return x >= r.left - 14 && x <= r.right + 14 && y >= r.top - 20 && y <= r.bottom + 10;
    }
    trash(i) {
      this.trashed.add(i);
      const b = this.badges[i];
      const br = this.bin.getBoundingClientRect(), r = b.getBoundingClientRect();
      b.style.transform = `translate(${br.left + br.width / 2 - (r.left + r.width / 2)}px,${br.top + 30 - (r.top + r.height / 2)}px) scale(.25) rotate(40deg)`;
      b.classList.add('gone');
      this.bin.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.07)' }, { transform: 'scale(1)' }],
        { duration: 340, easing: 'ease-out' });
      this.sync();
      setTimeout(() => this.fan(), 60);
      this.emit('trash', APPS[i].name);
    }
    sync() {
      const n = this.trashed.size;
      this.countEl.hidden = n === 0;
      this.countEl.textContent = n;
      this.restoreBtn.disabled = n === 0;
    }
    emit(action, name) {
      this.dispatchEvent(new CustomEvent('motion-change', {
        bubbles: true, composed: true,
        detail: { action, name: name || null, trashed: [...this.trashed].map(i => APPS[i].name) }
      }));
    }
    attributeChangedCallback(name, _o, v) { if (name === 'label' && v) this.title.textContent = v; }
  }
  customElements.define(tag, TideSilkV2);
})();
