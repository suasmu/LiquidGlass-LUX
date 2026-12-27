(() => {
  const tag = 'motion-signal-orb';
  if (customElements.get(tag)) return;
  // Mose 现版：深色空间里的柔白球体，眼睛带惯性跟随指针，点击眨眼。
  // 自然尺寸即展开尺寸 571×371，内部全部用 cqw 随宿主宽度缩放，不硬缩放。
  class SignalOrb extends HTMLElement {
    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => this.setAttribute('data-mk-pointer', ''), true);
      this.addEventListener('keydown', e => { if (/^(Tab|Arrow|Home|End|Page)/.test(e.key)) keyboard(); }, true);
      this.addEventListener('blur', keyboard);
      root.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(100%,571px);container-type:inline-size;color:#191a1e;color-scheme:light;
          font:500 15px/1.32 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",sans-serif;letter-spacing:0}
        *{box-sizing:border-box}
        button{position:relative;display:block;width:100%;aspect-ratio:571/371;overflow:hidden;border:0;padding:0;cursor:pointer;
          border-radius:4.9cqw;background:radial-gradient(120% 130% at 50% 115%,#282931 0%,#191a1e 46%,#030305 100%);
          box-shadow:inset 0 1px 0 #ffffff14,0 18px 44px #0c0d1430;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
        button:focus-visible{outline:2px solid #77b0ff;outline-offset:4px}
        .orb{position:absolute;left:50%;top:50%;width:38.2cqw;aspect-ratio:1;border-radius:50%;translate:-50% -50%;
          background:radial-gradient(circle at 34% 26%,#ffffff 0%,#f4f4f6 34%,#d9d9de 62%,#a9aab2 86%,#83848d 100%);
          box-shadow:inset -2.6cqw -3.4cqw 6cqw #55565f59,inset 1.4cqw 2cqw 3.4cqw #ffffff,inset 0 -.7cqw 1.2cqw #ffffffb8,0 3.2cqw 6cqw #000000a6;
          animation:enter .62s cubic-bezier(.18,.89,.28,1.25) both;will-change:transform}
        .orb:before{content:"";position:absolute;inset:3% 8% auto;height:42%;border-radius:50%;
          background:radial-gradient(ellipse at 50% 0%,#ffffffd9,transparent 70%)}
        .eyes{position:absolute;left:50%;top:53%;display:flex;gap:5.4cqw;translate:-50% -50%;will-change:transform}
        .eye{width:2.3cqw;height:4.2cqw;border-radius:999px;background:#141418;transform-origin:50% 50%}
        @keyframes enter{from{transform:translateY(-40cqw) scale(1.75)}55%{transform:translateY(1.6cqw) scale(.94)}78%{transform:translateY(-.7cqw) scale(1.03)}to{transform:none}}
        @media(prefers-reduced-motion:reduce){.orb{animation:none}}
      </style>
      <button type="button" aria-label="移动鼠标吸引视线，点球眨眼">
        <span class="orb"><span class="eyes"><span class="eye"></span><span class="eye"></span></span></span>
      </button>`;
      this.panel = root.querySelector('button');
      this.orb = root.querySelector('.orb');
      this.eyes = root.querySelector('.eyes');
      this.eyeEls = [...root.querySelectorAll('.eye')];
      this.reduced = matchMedia('(prefers-reduced-motion: reduce)');
      this.gx = 0; this.gy = 0; this.tx = 0; this.ty = 0; this.frame = 0; this.blinking = false;
      const follow = e => {
        const r = this.panel.getBoundingClientRect();
        if (!r.width) return;
        this.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2));
        this.ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - .5) * 2));
        this.tick();
      };
      this.panel.addEventListener('pointermove', follow);
      this.panel.addEventListener('pointerdown', follow);
      this.panel.addEventListener('pointerleave', () => { this.tx = 0; this.ty = 0; this.tick(); });
      this.panel.addEventListener('click', () => this.blink());
    }
    tick() {
      if (this.frame) return;
      const step = () => {
        this.frame = 0;
        const k = this.reduced.matches ? 1 : .085; // 惯性跟随
        this.gx += (this.tx - this.gx) * k;
        this.gy += (this.ty - this.gy) * k;
        const w = this.panel.clientWidth || 571;
        this.eyes.style.transform = `translate(${this.gx * w * .045}px,${this.gy * w * .028}px)`;
        this.orb.style.transform = `translate(${this.gx * w * .012}px,${this.gy * w * .008}px)`;
        if (Math.abs(this.tx - this.gx) + Math.abs(this.ty - this.gy) > .002) this.frame = requestAnimationFrame(step);
      };
      this.frame = requestAnimationFrame(step);
    }
    blink() {
      if (this.blinking) return;
      this.blinking = true;
      const done = () => { this.blinking = false; };
      if (this.reduced.matches) done();
      else {
        this.eyeEls.forEach(eye => eye.animate(
          [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.08)', offset: .38 }, { transform: 'scaleY(1)' }],
          { duration: 300, easing: 'cubic-bezier(.4,0,.3,1)' }));
        this.orb.animate(
          [{ scale: '1 1' }, { scale: '1.035 .94', offset: .38 }, { scale: '1 1' }],
          { duration: 340, easing: 'cubic-bezier(.3,.8,.3,1.2)' }).onfinish = done;
        setTimeout(done, 420);
      }
      this.dispatchEvent(new CustomEvent('blink', { bubbles: true, composed: true, detail: {} }));
      this.dispatchEvent(new CustomEvent('signal-change', { bubbles: true, composed: true, detail: { blinking: true } }));
    }
    disconnectedCallback() { cancelAnimationFrame(this.frame); this.frame = 0; }
  }
  customElements.define(tag, SignalOrb);
})();
