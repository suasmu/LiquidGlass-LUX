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
.pill{position:absolute;left:50%;top:56%;translate:-50% -50%;width:44%;aspect-ratio:225/122;border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.34),rgba(255,255,255,.13));box-shadow:inset 0 2px 3px rgba(255,255,255,.75),inset 0 -14px 24px rgba(30,110,230,.28),0 18px 34px rgba(10,70,170,.35);backdrop-filter:blur(3px)}
.avatar{position:absolute;left:50%;top:56%;translate:-50% -50%;width:24%;aspect-ratio:1;border-radius:50%;border:4px solid #fff;padding:0;overflow:hidden;cursor:pointer;background:#cfd6dd;box-shadow:0 14px 30px rgba(10,60,140,.4);transition:scale .2s cubic-bezier(.2,1.3,.35,1);z-index:3}
.avatar:hover{scale:1.035}.avatar:active{scale:.96}
.avatar:focus-visible{outline:3px solid #fff;outline-offset:3px}
.avatar img{width:100%;height:100%;object-fit:cover;display:block;filter:grayscale(1)}
.ball{position:absolute;left:50%;top:56%;width:9.6%;aspect-ratio:1;border-radius:50%;border:0;background:radial-gradient(circle at 32% 26%,#fff,#eef1f5 72%);box-shadow:0 14px 26px rgba(10,60,140,.38),inset 0 -4px 8px rgba(120,140,170,.25);display:grid;place-items:center;cursor:pointer;opacity:0;pointer-events:none;z-index:2;color:#14161a}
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
      // Rest spots (px offsets from card centre at 490 design width, scaled by cqw via %):
      const spots = [
        { x: -7, y: -13.5, name: 'x' },      // X above
        { x: -16.5, y: 5, name: 'xiaohongshu' }, // left, resting on pill base line
        { x: 16.5, y: 5, name: 'github' }     // right
      ];
      let open = false, anims = [];
      const release = () => {
        anims.forEach(a => a.cancel()); anims = [];
        open = true;
        avatar.setAttribute('aria-expanded', 'true');
        balls.forEach((ball, i) => {
          const s = spots[i];
          ball.style.opacity = '1';
          ball.style.pointerEvents = 'auto';
          ball.style.translate = `calc(-50% + ${s.x}cqw) calc(-50% + ${s.y}cqw)`;
          if (reduced) return;
          const dur = 880 / speed;
          // Arc out from behind the avatar, overshoot, land with a small roll.
          const a = ball.animate([
            { translate: '-50% -50%', scale: .3, rotate: '0deg', opacity: 0, offset: 0 },
            { translate: `calc(-50% + ${s.x * .55}cqw) calc(-50% + ${(s.y - 16)}cqw)`, scale: 1.06, rotate: `${s.x * 4}deg`, opacity: 1, offset: .42 },
            { translate: `calc(-50% + ${s.x * 1.06}cqw) calc(-50% + ${s.y}cqw)`, scale: .94, rotate: `${s.x * 7}deg`, offset: .68 },
            { translate: `calc(-50% + ${s.x * .97}cqw) calc(-50% + ${s.y - 1.6}cqw)`, scale: 1.02, rotate: `${s.x * 5.4}deg`, offset: .85 },
            { translate: `calc(-50% + ${s.x}cqw) calc(-50% + ${s.y}cqw)`, scale: 1, rotate: `${s.x * 6}deg`, offset: 1 }
          ], { duration: dur, delay: i * 90 / speed, easing: 'cubic-bezier(.22,.9,.3,1)', fill: 'backwards' });
          anims.push(a);
        });
        this.emit({ open: true });
      };
      const close = () => {
        if (!open) return;
        open = false;
        avatar.setAttribute('aria-expanded', 'false');
        anims.forEach(a => a.cancel()); anims = [];
        balls.forEach((ball, i) => {
          ball.style.pointerEvents = 'none';
          if (reduced) { ball.style.opacity = '0'; ball.style.translate = '-50% -50%'; return; }
          const s = spots[i];
          const a = ball.animate([
            { translate: `calc(-50% + ${s.x}cqw) calc(-50% + ${s.y}cqw)`, scale: 1, opacity: 1 },
            { translate: '-50% -50%', scale: .3, opacity: 0 }
          ], { duration: 320 / speed, delay: i * 45 / speed, easing: 'cubic-bezier(.4,0,.7,.4)', fill: 'backwards' });
          a.onfinish = () => { if (!open) { ball.style.opacity = '0'; ball.style.translate = '-50% -50%'; } };
          anims.push(a);
        });
        this.emit({ open: false });
      };
      const on = (el, ev, f) => { el.addEventListener(ev, f); this._cl.push(() => el.removeEventListener(ev, f)); };
      on(avatar, 'click', () => open ? close() : release());
      balls.forEach((ball, i) => on(ball, 'click', () => {
        if (!reduced) ball.animate([{ scale: 1 }, { scale: 1.14 }, { scale: 1 }], { duration: 340, easing: 'ease-out' });
        this.emit({ open, social: spots[i].name });
      }));
      on(root.querySelector('.card'), 'keydown', e => {
        if (e.key === 'Escape') close();
      });
      // 初始就展开三颗社交球，缩略图/首屏不只剩头像；点头像可收起再放出
      requestAnimationFrame(() => { if (this.isConnected && !open) release(); });
    }
  }
  customElements.define(tag, El);
})();
