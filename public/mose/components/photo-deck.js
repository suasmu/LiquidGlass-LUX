(() => {
  const tag = 'motion-photo-deck';
  if (customElements.get(tag)) return;
  const defaults = [
    ['Monochrome', 'Oct 14, 2026', '/mose/media/mono.webp'],
    ['Off duty', 'Oct 9, 2026', '/mose/media/sage.webp'],
    ['Vermilion', 'Sep 28, 2026', '/mose/media/amber.webp'],
    ['Alpine', 'Sep 17, 2026', '/mose/media/alpine.webp'],
    ['Coastline', 'Sep 2, 2026', '/mose/media/coast.webp'],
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
      this.index = Math.min(Math.max(Number(this.getAttribute('index')) || 0, 0), this.items.length - 1);
      const root = this.shadowRoot;
      root.innerHTML = `<style>
        :host{display:block;width:min(100%,540px);margin-inline:auto;color:#19191b;font:400 15px/1.35 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;-webkit-tap-highlight-color:transparent}
        *{box-sizing:border-box}button{font:inherit;border:0;background:none;cursor:pointer;padding:0}
        button:focus-visible{outline:2px solid #3869b8;outline-offset:2px}
        .card{background:#fbfaf7;border-radius:30px;padding:20px 20px 24px;box-shadow:0 18px 50px rgb(30 35 50/.08)}
        .stage{position:relative;overflow:hidden;border-radius:22px;aspect-ratio:1.62;touch-action:pan-y;cursor:grab;user-select:none;background:#e8e8e6}
        .stage:active{cursor:grabbing}
        .track{display:flex;height:100%;transition:transform .55s cubic-bezier(.22,.87,.21,1)}
        :host(.drag) .track{transition:none}
        figure{margin:0;flex:0 0 100%;height:100%}
        figure img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}
        .settle img{animation:clear .6s ease-out}
        @keyframes clear{from{filter:blur(14px);transform:scale(1.04)}to{filter:blur(0);transform:scale(1)}}
        .meta{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:22px 6px 0;transition:opacity .25s,transform .35s}
        .meta b{font-size:24px;font-weight:650;letter-spacing:-.01em}
        .meta span{color:#7a7a76;font-size:17px;white-space:nowrap}
        .thumbs{display:flex;justify-content:center;align-items:center;gap:14px;padding:24px 0 2px;transition:opacity .25s,transform .35s}
        .thumbs button{width:48px;height:48px;border-radius:18px;overflow:hidden;opacity:.55;transition:all .35s cubic-bezier(.22,.87,.21,1);flex:none}
        .thumbs button img{width:100%;height:100%;object-fit:cover;display:block}
        .thumbs button.on{width:64px;height:64px;border-radius:50%;opacity:1;box-shadow:0 0 0 3px #fbfaf7,0 6px 18px rgb(0 0 0/.16)}
        :host(.fading) .meta,:host(.fading) .thumbs{opacity:0;transform:translateY(6px)}
        @media(max-width:560px){.card{padding:16px 16px 20px;border-radius:26px}.meta b{font-size:21px}.meta span{font-size:14px}.thumbs{gap:9px}.thumbs button{width:42px;height:42px}.thumbs button.on{width:56px;height:56px}}
        @media(prefers-reduced-motion:reduce){.track,.meta,.thumbs,.thumbs button{transition:none}.settle img{animation:none}}
      </style>
      <div class="card">
        <div class="stage" tabindex="0" role="group" aria-label="相册，拖动或按左右键翻图">
          <div class="track">${this.items.map(([t, , src]) => `<figure><img src="${src}" alt="${t}" draggable="false"></figure>`).join('')}</div>
        </div>
        <div class="meta"><b></b><span></span></div>
        <div class="thumbs">${this.items.map(([t, , src], i) => `<button type="button" data-i="${i}" aria-label="查看 ${t}"><img src="${src}" alt=""></button>`).join('')}</div>
      </div>`;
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
