(() => {
  const tag = 'motion-file-fan';
  if (customElements.get(tag)) return;
  const palettes = [
    ['#bef264', '#d9f99d', '#facc15', '#a3e635', '#84cc16'],
    ['#ec4899', '#a855f7', '#38bdf8', '#6366f1', '#f472b6'],
    ['#f97316', '#ef4444', '#facc15', '#fb7185', '#f59e0b'],
    ['#06b6d4', '#3b82f6', '#2dd4bf', '#a5f3fc', '#2563eb']
  ];
  class Blorbs extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); this.palette = 0; this.mix = 0; this.raf = 0; this.t0 = performance.now(); }
    connectedCallback() { this.render(); }
    disconnectedCallback() { cancelAnimationFrame(this.raf); }
    render() {
      const root = this.shadowRoot;
      root.innerHTML = `<style>
        :host{display:block;width:min(100%,324px);margin-inline:auto;-webkit-tap-highlight-color:transparent}
        *{box-sizing:border-box}
        button{position:relative;display:block;width:100%;aspect-ratio:1;border:0;padding:0;background:none;cursor:pointer;border-radius:50%}
        button:focus-visible{outline:2px solid #3869b8;outline-offset:4px}
        canvas{width:100%;height:100%;display:block;border-radius:50%;filter:saturate(1.12)}
        .rim{position:absolute;inset:0;border-radius:50%;pointer-events:none;
          box-shadow:inset 0 0 0 2px rgb(255 255 255/.55),inset 0 -26px 44px rgb(0 60 40/.16),inset 0 22px 36px rgb(255 255 255/.35),0 24px 48px rgb(30 60 50/.16);
          background:radial-gradient(circle at 30% 22%,rgb(255 255 255/.5),transparent 34%),radial-gradient(circle at 50% 118%,rgb(0 40 30/.22),transparent 52%)}
        button:active{transform:scale(.985)}
        button{transition:transform .7s cubic-bezier(.18,.87,.25,1)}
      </style>
      <button type="button" aria-label="切换流体色彩"><canvas width="648" height="648"></canvas><span class="rim"></span></button>`;
      this.canvas = root.querySelector('canvas');
      this.ctx = this.canvas.getContext('2d');
      root.querySelector('button').onclick = () => {
        this.from = this.palette;
        this.palette = (this.palette + 1) % palettes.length;
        this.mixStart = performance.now();
        this.dispatchEvent(new CustomEvent('blorb-change', { bubbles: true, composed: true, detail: { palette: this.palette } }));
        this.dispatchEvent(new CustomEvent('palette-change', { bubbles: true, composed: true, detail: { index: this.palette } }));
      };
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const frame = now => {
        this.draw(now);
        if (!reduced && this.isConnected) this.raf = requestAnimationFrame(frame);
      };
      this.raf = requestAnimationFrame(frame);
    }
    draw(now) {
      const { ctx } = this, S = 216, t = (now - this.t0) / 1000;
      // Backing store is 648 (2x the 324 CSS size); draw in 216 logical units.
      ctx.setTransform(3, 0, 0, 3, 0, 0);
      const mix = this.mixStart ? Math.min(1, (now - this.mixStart) / 700) : 1;
      const ease = mix * mix * (3 - 2 * mix);
      ctx.clearRect(0, 0, S, S);
      ctx.save();
      ctx.beginPath(); ctx.arc(S / 2, S / 2, S / 2, 0, Math.PI * 2); ctx.clip();
      const paint = (palette, alpha) => {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = palette[0];
        ctx.fillRect(0, 0, S, S);
        for (let i = 0; i < 7; i++) {
          const seed = i * 1.7;
          const x = S / 2 + Math.cos(t * 0.32 + seed) * S * (0.2 + 0.13 * Math.sin(seed * 3));
          const y = S / 2 + Math.sin(t * 0.27 + seed * 1.3) * S * (0.2 + 0.13 * Math.cos(seed * 2));
          const r = S * (0.36 + 0.1 * Math.sin(t * 0.4 + seed));
          const g = ctx.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, palette[i % palette.length]);
          g.addColorStop(1, 'transparent');
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        }
        for (const [ci, ph] of [[2, 0.6], [3, 3.4]]) {
          const x = S / 2 + Math.cos(t * 0.22 + ph) * S * 0.3;
          const y = S / 2 + Math.sin(t * 0.19 + ph) * S * 0.3;
          const r = S * 0.42;
          const g = ctx.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, palette[ci]); g.addColorStop(1, 'transparent');
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        }
        // flowing vein
        ctx.globalAlpha = alpha * 0.3;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let k = 0; k <= 40; k++) {
          const p = k / 40;
          const x = S * (0.24 + 0.52 * p) + Math.sin(p * 7 + t * 0.8) * 12;
          const y = S * (0.86 - 0.62 * p) + Math.cos(p * 5 + t * 0.6) * 10;
          k ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
      };
      if (mix < 1 && this.from !== undefined) paint(palettes[this.from], 1);
      paint(palettes[this.palette], mix < 1 ? ease : 1);
      ctx.restore();
    }
  }
  customElements.define(tag, Blorbs);
})();
