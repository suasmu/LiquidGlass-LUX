(() => {
  const tag = 'motion-recipe-scale';
  if (customElements.get(tag)) return;
  const emojis = '😍🥑😎😇😋🥨🤓🥰😂🌈🤗🤠🛸😜🙈🤩🍊🤭🤤😄🐱🥳🌻🥞👽🫠🤖🐯😮🥵😏🐥🍓🫢😼🥐🥺🤫🙃😊🍩😆🦄🐣🤯🤔🐷😅😝😘😶🍒🦋🍭🥲🤪🍋🐰😈😱🍕🐞🌸😁'.match(/\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic})*/gu);
  const COLS = 7, ROWS = 5;
  class EmojiGlobe extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); this.offset = 0; this.vel = 0; this.raf = 0; }
    connectedCallback() { this.render(); }
    disconnectedCallback() { cancelAnimationFrame(this.raf); }
    render() {
      const root = this.shadowRoot;
      root.innerHTML = `<style>
        :host{display:block;width:min(100%,424px);margin-inline:auto;font:400 14px/1.35 "Inter Tight",-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;-webkit-tap-highlight-color:transparent}
        *{box-sizing:border-box}button{font:inherit;border:0;cursor:pointer;padding:0;background:none}
        button:focus-visible{outline:2px solid #3869b8;outline-offset:2px;border-radius:12px}
        .panel{border-radius:28px;padding:51px 21px;background:linear-gradient(180deg,#f6c9b8 0%,#eec3cf 22%,#c9b8dd 48%,#6d5a86 76%,#2c2138 100%);box-shadow:0 24px 52px rgb(60 40 80/.22)}
        .globe{position:relative;height:314px;border-radius:20px;overflow:hidden;cursor:grab;touch-action:pan-y;user-select:none;
          background:linear-gradient(180deg,#fffaf0 0%,#fdf3e0 38%,#f8e9d2 72%,#f1dec2 100%);
          box-shadow:inset 0 1px 0 rgb(255 255 255/.85),inset 0 -30px 48px rgb(176 132 84/.22),0 18px 38px rgb(50 32 66/.24)}
        .globe:active{cursor:grabbing}
        .globe::after{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;
          background:radial-gradient(ellipse 72% 62% at 50% 46%,transparent 58%,rgb(150 108 66/.18) 100%),radial-gradient(circle at 28% 16%,rgb(255 255 255/.55),transparent 42%)}
        .cell{position:absolute;left:0;top:0;width:54px;height:55px;display:grid;place-items:center;font-size:34px;line-height:1;will-change:transform,opacity}
        .cell span{display:block;transition:transform .46s cubic-bezier(.18,1.4,.25,1);pointer-events:none}
        .cell:hover span{transform:scale(1.22) rotate(-6deg)}
        @media(max-width:409px){.panel{padding:38px 14px}.globe{height:265px}}
        @media(prefers-reduced-motion:reduce){.cell span{transition:none}}
      </style>
      <div class="panel"><div class="globe" role="group" aria-label="表情滚筒" tabindex="0"></div></div>`;
      this.globe = root.querySelector('.globe');
      this.cells = [];
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        const b = document.createElement('button');
        b.className = 'cell';
        b.type = 'button';
        b.innerHTML = '<span></span>';
        b.onclick = e => {
          if (e.detail && this.moved > 6) return;
          this.dispatchEvent(new CustomEvent('emoji-change', { bubbles: true, composed: true, detail: { emoji: b.dataset.emoji } }));
          b.animate([{ transform: b.style.transform }, { transform: b.style.transform + ' scale(1.3)' }, { transform: b.style.transform }], { duration: 340, easing: 'cubic-bezier(.18,1.4,.25,1)' });
        };
        this.globe.appendChild(b);
        this.cells.push({ el: b, row: r, col: c });
      }
      this.paint();
      let startX = null, startOffset = 0, lastX = 0, lastT = 0;
      this.moved = 0;
      this.globe.addEventListener('pointerdown', e => {
        startX = lastX = e.clientX; startOffset = this.offset; this.moved = 0; this.vel = 0; lastT = performance.now();
        cancelAnimationFrame(this.raf);
        // Capture only once this is a drag: capturing on pointerdown retargets
        // the click to the globe, so a tap on an emoji never reaches its button.
      });
      this.globe.addEventListener('pointermove', e => {
        if (startX === null) return;
        const dx = e.clientX - startX;
        this.moved = Math.max(this.moved, Math.abs(dx));
        if (this.moved > 6 && !this.globe.hasPointerCapture(e.pointerId)) {
          try { this.globe.setPointerCapture(e.pointerId); } catch {}
        }
        const now = performance.now();
        if (now > lastT) this.vel = (e.clientX - lastX) / (now - lastT);
        lastX = e.clientX; lastT = now;
        this.offset = startOffset - dx / 52;
        this.paint();
      });
      const end = () => {
        if (startX === null) return;
        startX = null;
        let v = -this.vel / 52 * 16;
        const glide = () => {
          if (Math.abs(v) < 0.0006) return;
          this.offset += v;
          v *= 0.94;
          this.paint();
          this.raf = requestAnimationFrame(glide);
        };
        glide();
        this.dispatchEvent(new CustomEvent('globe-rotate', { bubbles: true, composed: true, detail: { offset: Math.round(this.offset) } }));
      };
      this.globe.addEventListener('pointerup', end);
      this.globe.addEventListener('pointercancel', end);
      this.globe.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          this.offset += e.key === 'ArrowRight' ? 1 : -1;
          this.paint();
        }
      });
    }
    paint() {
      const W = this.globe.clientWidth || 382, H = this.globe.clientHeight || 314;
      const frac = ((this.offset % 1) + 1) % 1;
      const base = Math.floor(this.offset);
      for (const { el, row, col } of this.cells) {
        const u = (col - frac) / (COLS - 1) * 2 - 1; // -1..1 across
        const v = row / (ROWS - 1) * 2 - 1;
        const sphere = Math.sqrt(Math.max(0, 1 - u * u * 0.82 - v * v * 0.55));
        const x = W / 2 + Math.sin(u * 1.18) * W * 0.44;
        const y = H / 2 + v * H * 0.37 + Math.abs(u) * 10;
        const scale = 0.52 + sphere * 0.62;
        const idx = ((base + col + row * COLS) % emojis.length + emojis.length) % emojis.length;
        const emoji = emojis[idx];
        if (el.dataset.emoji !== emoji) {
          el.dataset.emoji = emoji;
          el.setAttribute('aria-label', emoji);
          el.firstChild.textContent = emoji;
        }
        el.style.transform = `translate(${x - 27}px,${y - 27}px) scale(${scale})`;
        el.style.opacity = String(0.35 + sphere * 0.65);
        el.style.zIndex = String(Math.round(sphere * 10));
      }
    }
  }
  customElements.define(tag, EmojiGlobe);
})();
