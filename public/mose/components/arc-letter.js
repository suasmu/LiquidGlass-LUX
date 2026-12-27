(() => {
  const tag = 'motion-arc-letter';
  if (customElements.get(tag)) return;
  // Blue gradient card, glass pill + portrait. Each avatar tap re-releases
  // three social balls that arc out, land and roll along the pill's base.
  class El extends HTMLElement {
    static observedAttributes = ['label', 'speed'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; }
    attributeChangedCallback(n, a, b) { if (this.isConnected && a !== b && this._ready) this.mount(); }
    emit(d) { this.dispatchEvent(new CustomEvent('motion-change', { bubbles: true, composed: true, detail: d })); }
    mount() {
      this._cl.forEach(f => f()); this._cl = [];
      this._ready = true;
      const root = this.shadowRoot;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const speed = Math.min(2.5, Math.max(.4, Number(this.getAttribute('speed')) || 1));
      const label = this.getAttribute('label') || 'Profile';
      root.innerHTML = `<style>
:host{display:block;width:min(490px,100%);font:500 15px/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
*{box-sizing:border-box}button{font:inherit}
.card{position:relative;aspect-ratio:490/338;border-radius:32px;overflow:hidden;background:linear-gradient(128deg,#0872f4 0%,#2f93ff 34%,#55abff 62%,#bfdcff 100%);box-shadow:0 30px 60px rgba(20,70,160,.32),inset 0 1px 0 rgba(255,255,255,.5)}
.card::after{content:"";position:absolute;inset:0;background:radial-gradient(70% 55% at 78% 88%,rgba(255,255,255,.5),transparent 65%),radial-gradient(55% 45% at 12% 8%,rgba(255,255,255,.28),transparent 60%);pointer-events:none}
.pill{position:absolute;left:50%;top:50%;translate:-50% -50%;width:44%;aspect-ratio:215/132;border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.34),rgba(255,255,255,.13));box-shadow:inset 0 2px 3px rgba(255,255,255,.75),inset 0 -14px 24px rgba(30,110,230,.28),0 18px 34px rgba(10,70,170,.35);backdrop-filter:blur(3px)}
.avatar{position:absolute;left:50%;top:50%;translate:-50% -50%;width:23%;aspect-ratio:1;border-radius:50%;border:4px solid #fff;padding:0;overflow:hidden;cursor:pointer;background:#cfd6dd;box-shadow:0 14px 30px rgba(10,60,140,.4);transition:scale .2s cubic-bezier(.2,1.3,.35,1);z-index:3}
.avatar:hover{scale:1.035}.avatar:active{scale:.96}
.avatar:focus-visible{outline:3px solid #fff;outline-offset:3px}
.avatar img{width:100%;height:100%;object-fit:cover;display:block;filter:grayscale(1)}
.ball{position:absolute;left:50%;top:50%;width:12.2%;aspect-ratio:1;border-radius:50%;border:0;background:radial-gradient(circle at 32% 26%,#fff,#eef1f5 72%);box-shadow:0 14px 26px rgba(10,60,140,.38),inset 0 -4px 8px rgba(120,140,170,.25);display:grid;place-items:center;cursor:pointer;opacity:0;pointer-events:none;z-index:2;color:#14161a}
.ball svg{width:52%;height:52%}
.ball .red{color:#ff2442;font-weight:800;font-size:clamp(10px,2.9cqw,15px);letter-spacing:.02em}
.card{container-type:inline-size}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style>
<div class="card">
  <div class="pill"></div>
  <button class="ball" type="button" aria-label="X"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 3l16 18M20 3L4 21"/></svg></button>
  <button class="ball" type="button" aria-label="小红书"><span class="red">小红书</span></button>
  <button class="ball" type="button" aria-label="GitHub"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34a2.65 2.65 0 0 0-1.11-1.46c-.91-.62.07-.61.07-.61a2.1 2.1 0 0 1 1.53 1.05 2.13 2.13 0 0 0 2.91.83 2.14 2.14 0 0 1 .63-1.33c-2.22-.25-4.55-1.11-4.55-4.94a3.85 3.85 0 0 1 1.02-2.67 3.6 3.6 0 0 1 .1-2.63s.83-.27 2.72 1a9.4 9.4 0 0 1 4.96 0c1.89-1.28 2.72-1 2.72-1a3.6 3.6 0 0 1 .1 2.63 3.85 3.85 0 0 1 1.02 2.67c0 3.84-2.34 4.68-4.57 4.93a2.4 2.4 0 0 1 .68 1.86V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg></button>
  <button class="avatar" type="button" aria-expanded="false"><img src="/mose/media/mono.webp" alt="" draggable="false"></button>
</div>`;
      const $ = s => root.querySelector(s);
      const avatar = $('.avatar'), balls = [...root.querySelectorAll('.ball')];
      avatar.setAttribute('aria-label', label + ' — social links');
      // Mose 逐帧实测轨迹（490×338 设计坐标）：三球头像中心弹出，X 冲顶后
      // 沿右侧下落，红球左滚、GitHub 右滚，最后沿底边滚动停住，约 5 秒。
      const names = ['x', 'xiaohongshu', 'github'];
      const tracks = [
        [[0,245,169],[.1,227,150],[.2,215,134],[.3,208,119],[.4,207,107],[.5,209,96],[.6,213,88],[.7,226,78],[.8,244,74],[.9,254,74],[1.1,262,72],[1.2,267,66],[1.4,271,62],[1.5,281,57],[1.7,289,62],[1.8,298,72],[1.9,303,81],[2.1,308,88],[2.2,313,98],[2.3,318,106],[2.4,323,117],[2.5,328,132],[2.6,334,151],[2.7,339,171],[2.8,344,195],[2.9,346,217],[3,352,242],[3.1,354,258],[3.2,346,269],[3.3,335,278],[3.4,323,288],[3.5,305,298],[3.6,291,296],[3.7,278,287],[3.9,269,275],[4,277,281],[4.1,282,290],[4.2,287,298],[4.3,292,305],[4.5,297,302],[4.7,301,302],[5,304,305]],
        [[0,245,169],[.1,234,187],[.2,221,203],[.3,207,214],[.4,193,221],[.5,180,225],[.6,168,226],[.7,141,214],[.8,128,203],[.9,125,197],[1.1,119,190],[1.2,106,182],[1.4,93,177],[1.5,66,172],[1.7,46,173],[1.8,38,181],[1.9,48,189],[2.1,57,197],[2.2,67,208],[2.3,76,221],[2.4,86,236],[2.5,95,253],[2.6,109,281],[2.7,118,302],[2.8,128,297],[2.9,137,288],[3,146,281],[3.1,155,276],[3.2,165,272],[3.3,174,271],[3.4,183,271],[3.5,195,278],[3.6,181,288],[3.7,171,296],[3.9,162,305],[4,153,300],[4.1,143,298],[4.2,134,297],[4.3,125,298],[4.4,116,301],[4.5,107,305],[4.6,98,304],[4.7,75,305],[4.8,67,305],[5,58,305]],
        [[0,245,169],[.1,275,164],[.2,300,165],[.3,320,169],[.4,335,174],[.5,346,181],[.6,361,188],[.7,362,195],[.8,358,208],[.9,354,215],[1.1,353,217],[1.2,364,211],[1.4,375,207],[1.5,397,204],[1.7,413,207],[1.8,435,217],[1.9,446,225],[2.1,457,235],[2.2,453,247],[2.3,445,261],[2.4,437,276],[2.5,429,295],[2.6,418,298],[2.7,410,291],[2.8,402,285],[2.9,397,283],[3,408,292],[3.1,419,303],[3.2,430,301],[3.3,440,297],[3.4,451,296],[3.5,449,298],[3.6,438,304],[3.7,431,304],[3.9,424,305],[4,417,305],[4.1,409,305],[4.2,401,305],[4.3,394,305],[4.4,387,305],[4.5,381,305],[4.7,384,305],[5,387,305]]
      ];
      const spins = [280, -640, 560];
      let open = false, anims = [];
      const place = (el, x, y, r) => { el.style.left = (x / 490 * 100) + '%'; el.style.top = (y / 338 * 100) + '%'; el.style.translate = '-50% -50%'; el.style.rotate = r + 'deg'; };
      const release = () => {
        anims.forEach(a => a.cancel()); anims = []; open = true;
        avatar.setAttribute('aria-expanded', 'true');
        balls.forEach((el, i) => {
          el.style.opacity = '1'; el.style.pointerEvents = 'auto';
          const tr = tracks[i], end = tr[tr.length - 1];
          place(el, end[1], end[2], spins[i]);
          if (reduced) return;
          const frames = tr.map(([t, x, y]) => ({ offset: t / 5, left: (x / 490 * 100) + '%', top: (y / 338 * 100) + '%', translate: '-50% -50%', rotate: (spins[i] * t / 5) + 'deg' }));
          anims.push(el.animate(frames, { duration: 5000 / speed, easing: 'linear', fill: 'backwards' }));
        });
        this.emit({ open: true });
      };
      const close = () => { release(); };
      const on = (el, ev, f) => { el.addEventListener(ev, f); this._cl.push(() => el.removeEventListener(ev, f)); };
      on(avatar, 'click', release);
      balls.forEach((ball, i) => on(ball, 'click', () => {
        if (!reduced) ball.animate([{ scale: 1 }, { scale: 1.14 }, { scale: 1 }], { duration: 340, easing: 'ease-out' });
        this.emit({ open, social: names[i] });
      }));
      on(root.querySelector('.card'), 'keydown', e => {
        if (e.key === 'Escape') close();
      });
      // mose 初始收起：只露头像胶囊，点头像三颗社交球才飞出
    }
  }
  customElements.define(tag, El);
})();
