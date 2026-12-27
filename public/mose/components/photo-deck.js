(() => {
  const tag = 'motion-photo-deck';
  if (customElements.get(tag)) return;
  const defaults = [
    ['Monochrome', 'Oct 14, 2026', '/mose/media/mono.webp'],
    ['Sage', 'Oct 15, 2026', '/mose/media/sage.webp'],
    ['Amber', 'Oct 16, 2026', '/mose/media/amber.webp'],
    ['Alpine', 'Sep 17, 2026', '/mose/media/alpine.webp'],
    ['Sardinia', 'Oct 18, 2026', '/mose/media/coast.webp'],
    ['Cover', 'Aug 21, 2026', '/mose/media/cover.webp']
  ];
  class PhotoDeck extends HTMLElement {
    static get observedAttributes() { return ['index', 'album', 'images']; }
    constructor() { super(); this.attachShadow({ mode: 'open' }); this.index = 0; this.items = defaults; }
    connectedCallback() { this.render(); }
    attributeChangedCallback(name, _o, value) {
      if (!this.shadowRoot.firstChild) return;
      if (name === 'index') this.go(Number(value) || 0, false);
      if (name === 'images') { this.readImages(); this.render(); }
    }
    readImages() {
      try {
        const list = JSON.parse(this.getAttribute('images') || 'null');
        if (Array.isArray(list) && list.length >= 2) this.items = list.slice(0, 6).map((v, i) => [v.title || defaults[i]?.[0] || 'Photo', v.date || defaults[i]?.[1] || '', v.src]);
      } catch {}
    }
    render() {
      this.readImages();
      const attr = this.getAttribute('index');
      this.index = Math.min(Math.max(attr === null ? 1 : Number(attr) || 0, 0), this.items.length - 1);
      const root = this.shadowRoot;
      root.innerHTML = `<style>
        :host{display:block;width:min(100%,410px);margin-inline:auto;color:#19191b;font:400 15px/1.35 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;-webkit-tap-highlight-color:transparent}
        *{box-sizing:border-box}button{font:inherit;border:0;background:none;cursor:pointer;padding:0}
        button:focus-visible{outline:2px solid #3869b8;outline-offset:2px}
        .card{background:#fbfaf7;border-radius:24px;padding:16px 16px 10px;box-shadow:0 18px 50px rgb(30 35 50/.08)}
        .stage{position:relative;overflow:hidden;border-radius:18px;aspect-ratio:377/213;touch-action:pan-y;cursor:grab;user-select:none;background:#e8e8e6}
        .stage:active{cursor:grabbing}
        .track{display:flex;height:100%;transition:transform 440ms cubic-bezier(.18,.84,.22,1)}
        :host(.drag) .track{transition:none}
        figure{margin:0;flex:0 0 100%;height:100%}
        figure img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}
        .settle img{animation:clear 260ms ease}
        @keyframes clear{from{filter:blur(8px);transform:scale(1.015)}to{filter:blur(0);transform:scale(1)}}
        .meta{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:12px 5px 0;transition:opacity 300ms ease,transform 350ms cubic-bezier(.2,.78,.26,1)}
        .meta b{font-size:17px;font-weight:650;letter-spacing:-.01em}
        .meta span{color:#7a7a76;font-size:14px;white-space:nowrap}
        .thumbs{display:flex;justify-content:center;align-items:center;gap:11px;padding:12px 0 0;transition:opacity 300ms ease,transform 350ms cubic-bezier(.2,.78,.26,1)}
        .thumbs button{width:41px;height:41px;border-radius:50%;overflow:hidden;opacity:.55;transition:all 440ms cubic-bezier(.18,1.37,.31,1);flex:none}
        .thumbs button img{width:100%;height:100%;object-fit:cover;display:block}
        .thumbs button.on{width:46px;height:46px;border-radius:13px;opacity:1;box-shadow:0 0 0 2px #fbfaf7,0 6px 18px rgb(0 0 0/.16)}
        :host(.fading) .meta,:host(.fading) .thumbs{opacity:0;transform:translateY(6px)}
        @media(max-width:420px){.card{padding:14px 14px 17px;border-radius:22px}.meta b{font-size:18px}.meta span{font-size:13px}.thumbs{gap:8px}.thumbs button{width:34px;height:34px}.thumbs button.on{width:45px;height:45px}}
        @media(prefers-reduced-motion:reduce){.track,.meta,.thumbs,.thumbs button{transition:none}.settle img{animation:none}}
      </style>
      <div class="card">
        <div class="stage" tabindex="0" role="group" aria-label="相册，拖动或按左右键翻图">
          <div class="track">${this.items.map(([t, , src]) => `<figure><img src="${src}" alt="${t}" draggable="false"></figure>`).join('')}</div>
        </div>
        <div class="meta"><b></b><span></span></div>
        <div class="thumbs">${this.items.map(([t, , src], i) => `<button type="button" data-i="${i}" aria-label="查看 ${t}"><img src="${src}" alt=""></button>`).join('')}</div>
      </div>`;
      this.items.forEach(([, , src]) => { const im = new Image(); im.src = src; im.decode?.().catch(() => {}); });
      this.stage = root.querySelector('.stage');
      this.track = root.querySelector('.track');
      this.titleEl = root.querySelector('.meta b');
      this.dateEl = root.querySelector('.meta span');
      this.thumbBtns = [...root.querySelectorAll('.thumbs button')];
      this.thumbBtns.forEach(b => b.onclick = () => this.go(Number(b.dataset.i)));
      this.stage.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') { e.preventDefault(); this.go(this.index - 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); this.go(this.index + 1); }
      });
      let startX = null, dx = 0;
      this.stage.addEventListener('pointerdown', e => { startX = e.clientX; dx = 0; this.stage.setPointerCapture(e.pointerId); this.classList.add('drag'); });
      this.stage.addEventListener('pointermove', e => {
        if (startX === null) return;
        dx = e.clientX - startX;
        this.track.style.transform = `translateX(calc(${-this.index * 100}% + ${dx}px))`;
        this.classList.toggle('fading', Math.abs(dx) > 24);
      });
      const end = () => {
        if (startX === null) return;
        const w = this.stage.clientWidth || 1;
        const next = Math.abs(dx) > w * 0.16 ? this.index + (dx < 0 ? 1 : -1) : this.index;
        startX = null; this.classList.remove('drag', 'fading');
        this.go(next);
      };
      this.stage.addEventListener('pointerup', end);
      this.stage.addEventListener('pointercancel', end);
      this.paint(false);
    }
    go(i, animate = true) {
      const next = Math.min(Math.max(i, 0), this.items.length - 1);
      const changed = next !== this.index;
      this.index = next;
      this.paint(animate && changed);
      if (changed) this.dispatchEvent(new CustomEvent('photo-change', { bubbles: true, composed: true, detail: { index: next, title: this.items[next][0] } }));
    }
    paint(settle) {
      if (!this.track) return;
      this.track.style.transform = `translateX(${-this.index * 100}%)`;
      const [title, date] = this.items[this.index];
      this.titleEl.textContent = title;
      this.dateEl.textContent = date;
      this.thumbBtns.forEach((b, i) => b.classList.toggle('on', i === this.index));
      const fig = this.track.children[this.index];
      fig.classList.remove('settle');
      if (settle) { void fig.offsetWidth; fig.classList.add('settle'); }
    }
  }
  customElements.define(tag, PhotoDeck);
})();
