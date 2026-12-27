(() => {
  const tag = 'motion-file-fan';
  if (customElements.get(tag)) return;
  // RGB triplets so each blob can be painted translucent over the stage.
  const palettes = [
    [[250, 204, 21], [163, 230, 53], [20, 184, 166], [74, 222, 128], [45, 212, 191]],
    [[236, 72, 153], [168, 85, 247], [56, 189, 248], [99, 102, 241], [244, 114, 182]],
    [[249, 115, 22], [239, 68, 68], [250, 204, 21], [251, 113, 133], [245, 158, 11]],
    [[6, 182, 212], [59, 130, 246], [45, 212, 191], [167, 139, 250], [37, 99, 235]]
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
        canvas{width:100%;height:100%;display:block;border-radius:50%}
        .rim{position:absolute;inset:0;border-radius:50%;pointer-events:none;
          box-shadow:inset 0 0 0 2px rgb(255 255 255/.7),inset 0 -18px 34px rgb(255 255 255/.28),inset 0 18px 30px rgb(255 255 255/.45),0 24px 48px rgb(30 60 50/.12);
          background:radial-gradient(circle at 30% 22%,rgb(255 255 255/.55),transparent 36%),radial-gradient(circle at 50% 118%,rgb(255 255 255/.3),transparent 54%)}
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
        ctx.fillStyle = 'rgba(' + palette[4] + ',.14)';
        ctx.fillRect(0, 0, S, S);
        for (let i = 0; i < 7; i++) {
          const seed = i * 1.7;
          const x = S / 2 + Math.cos(t * 0.32 + seed) * S * (0.2 + 0.13 * Math.sin(seed * 3));
          const y = S / 2 + Math.sin(t * 0.27 + seed * 1.3) * S * (0.2 + 0.13 * Math.cos(seed * 2));
          const r = S * (0.36 + 0.1 * Math.sin(t * 0.4 + seed));
          const g = ctx.createRadialGradient(x, y, 0, x, y, r);
          const c = palette[i % palette.length];
          g.addColorStop(0, 'rgba(' + c + ',.72)');
          g.addColorStop(.55, 'rgba(' + c + ',.36)');
          g.addColorStop(1, 'rgba(' + c + ',0)');
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        }
        for (const [ci, ph] of [[2, 0.6], [3, 3.4]]) {
          const x = S / 2 + Math.cos(t * 0.22 + ph) * S * 0.3;
          const y = S / 2 + Math.sin(t * 0.19 + ph) * S * 0.3;
          const r = S * 0.42;
          const g = ctx.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, 'rgba(' + palette[ci] + ',.6)');
          g.addColorStop(.6, 'rgba(' + palette[ci] + ',.28)');
          g.addColorStop(1, 'rgba(' + palette[ci] + ',0)');
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        }
        // flowing veins
        ctx.strokeStyle = '#ffffff';
        for (const [phase, sway, width] of [[0, 12, 2.2], [2.4, 16, 1.6]]) {
          ctx.globalAlpha = alpha * 0.45;
          ctx.lineWidth = width;
          ctx.beginPath();
          for (let k = 0; k <= 40; k++) {
            const p = k / 40;
            const x = S * (0.24 + 0.52 * p) + Math.sin(p * 7 + t * 0.8 + phase) * sway;
            const y = S * (0.86 - 0.62 * p) + Math.cos(p * 5 + t * 0.6 + phase) * 10;
            k ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
          }
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      };
      if (mix < 1 && this.from !== undefined) paint(palettes[this.from], 1);
      paint(palettes[this.palette], mix < 1 ? ease : 1);
      ctx.restore();
    }
  }
  customElements.define(tag, Blorbs);
})();
