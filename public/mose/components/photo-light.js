(() => {
  const tag = 'motion-photo-light';
  if (customElements.get(tag)) return;
  // Mose current design (audit batch5, 2026-12-27): six iridescent glass
  // balls ring a blurred photo around a dark center disc. Hovering a ball
  // pulls a liquid droplet link from the center; picking one collapses the
  // ring into a small cluster at the lower right and the center disc takes
  // that ball's icon. Clicking the disc (or a small ball) re-expands.
  // Mose starts collapsed: small cluster at the lower right of centre with
  // the heart ball enlarged; clicking the disc opens the full ring.
  // Natural size 500x390.
  const BALLS = [
    // label, angle deg (0 = right, ccw negative up), hue pair, icon paths
    ['Love it', -90, ['#ffd2ad', '#ff5e8a', '#7892ff'], '<path d="M12 20.5C6 16.5 3.5 13.2 3.5 9.8 3.5 7 5.6 5 8 5c1.7 0 3.2.9 4 2.3C12.8 5.9 14.3 5 16 5c2.4 0 4.5 2 4.5 4.8 0 3.4-2.5 6.7-8.5 10.7Z"/>'],
    ['Send', -30, ['#a5f3fc', '#22c8d8', '#7c5cff'], '<path d="M21 3 10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8Z"/>'],
    ['Sparkle', 30, ['#f0abfc', '#a855f7', '#4f46e5'], '<path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4Z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"/>'],
    ['Dislike', 90, ['#bbf7d0', '#22c55e', '#0e7490'], '<path d="M7 11v9H4.5A1.5 1.5 0 0 1 3 18.5v-6A1.5 1.5 0 0 1 4.5 11Z"/><path d="M7 11l4.2-7.2c1.6 0 2.8 1.2 2.8 2.8L13.4 11H19a2 2 0 0 1 2 2.4l-.9 5A2 2 0 0 1 18.1 20H7Z"/>'],
    ['Night', 150, ['#c7d2fe', '#6366f1', '#db2777'], '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"/>'],
    ['Comment', 210, ['#fde68a', '#f59e0b', '#ef4444'], '<path d="M21 12a8 8 0 0 1-8 8c-1.2 0-2.4-.3-3.4-.7L4 20l.8-5.2A8 8 0 1 1 21 12Z"/><path d="M9.5 9.8c.2 2.3 2.4 4.5 4.7 4.7l1.3-1.6 2.3 1.2c-.3 1.4-1.4 2.2-2.8 2.1-4-.3-7.6-3.9-7.9-7.9C7 6.9 7.8 5.8 9.2 5.5l1.2 2.3Z" fill="currentColor" stroke="none"/>']
  ];
  const ico = (paths, size) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  class El extends HTMLElement {
    static observedAttributes = ['power'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; }
    emit(d) { this.dispatchEvent(new CustomEvent('light-change', { bubbles: true, composed: true, detail: d })); }
    mount() {
      const root = this.shadowRoot;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const power = Math.min(100, Math.max(0, parseFloat(this.getAttribute('power')) || 78));
      let picked = 0, hover = -1, open = true, prevHover = -1, stagger = false, initial = true;
      root.innerHTML = `<style>
:host{display:block;width:min(500px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,sans-serif;color:#fff;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/500)}
*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
.surface{position:relative;width:calc(500*var(--u));height:calc(390*var(--u));border-radius:calc(28*var(--u));overflow:hidden;background:#8a7f78}
.surface>img{position:absolute;inset:calc(-40*var(--u));width:calc(580*var(--u));height:calc(470*var(--u));object-fit:cover;filter:blur(calc(16*var(--u))) saturate(.82) brightness(1.06) hue-rotate(-14deg);transition:filter .4s ease}
.surface.closed>img{filter:blur(0) saturate(1) brightness(1)}
.surface::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(60% 55% at 50% 46%,rgba(255,190,200,.14),rgba(40,30,35,.24))}
svg.links{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none}
.center{position:absolute;left:50%;top:50%;z-index:3;width:calc(104*var(--u));height:calc(104*var(--u));border-radius:50%;transform:translate(-50%,-50%);background:rgba(43,38,40,.72);backdrop-filter:blur(6px);display:grid;place-items:center;color:#fff;box-shadow:0 calc(14*var(--u)) calc(34*var(--u)) rgba(30,20,25,.35),inset 0 0 0 1px rgba(255,255,255,.16);transition:transform 400ms cubic-bezier(.3,1.28,.35,1),background .3s}
.surface.closed .center{transform:translate(calc(-50% + 202*var(--u)),calc(-50% + 147*var(--u))) scale(.38)}
.surface.closed .center:hover{transform:translate(calc(-50% + 202*var(--u)),calc(-50% + 147*var(--u))) scale(.42)}
.center:hover{transform:translate(-50%,-50%) scale(1.05)}
.center:active{transform:translate(-50%,-50%) scale(.95)}
.surface.picked .center{transform:translate(calc(-50% + 62*var(--u)),calc(-50% + 58*var(--u))) scale(.86)}
.surface.picked .center:hover{transform:translate(calc(-50% + 62*var(--u)),calc(-50% + 58*var(--u))) scale(.91)}
.ball{position:absolute;left:50%;top:50%;z-index:2;width:calc(66*var(--u));height:calc(66*var(--u));border-radius:50%;display:grid;place-items:center;color:#fff;
 background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.95),var(--c1) 34%,var(--c2) 68%,var(--c3));
 box-shadow:0 calc(12*var(--u)) calc(26*var(--u)) rgba(40,25,40,.32),inset 0 0 0 1.5px rgba(255,255,255,.75),inset calc(-8*var(--u)) calc(-10*var(--u)) calc(18*var(--u)) rgba(255,255,255,.35);
 transition:transform 400ms cubic-bezier(.3,1.28,.35,1),opacity .3s;will-change:transform}
.ball svg{width:calc(26*var(--u));height:auto;filter:drop-shadow(0 1px 3px rgba(30,20,40,.45))}
.center svg{width:calc(34*var(--u));height:auto}
.surface.picked .center svg{width:calc(40*var(--u))}
svg.links{transform-origin:50% 50%}
.surface.boot *{transition:none!important}
.ball:focus{outline:none}.ball:focus-visible{outline:2px solid #fff;outline-offset:3px}
.center:focus{outline:none}.center:focus-visible{outline:2px solid #fff;outline-offset:3px}
.caption{position:absolute;left:0;right:0;bottom:calc(16*var(--u));z-index:3;text-align:center;font-size:calc(13.5*var(--u));font-weight:560;letter-spacing:.02em;text-shadow:0 1px 8px rgba(30,20,25,.55);opacity:0;transition:opacity .3s;pointer-events:none}
.caption.on{opacity:1}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01ms!important}}
</style>
<div class="surface boot">
  <img src="/mose/media/flower.webp" alt="">
  <svg class="links" viewBox="0 0 500 390" aria-hidden="true"></svg>
  ${BALLS.map(([label, , [c1, c2, c3], paths], i) =>
    `<button class="ball" data-i="${i}" aria-label="${label}" style="--c1:${c1};--c2:${c2};--c3:${c3}">${ico(paths, 26)}</button>`).join('')}
  <button class="center" aria-label="Close reactions">${ico('<path d="M6 6l12 12M18 6L6 18"/>', 34)}</button>
  <div class="caption"></div>
</div>`;
      const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
      const balls = $$('.ball'), center = $('.center'), caption = $('.caption'), links = $('.links'), surface = $('.surface');
      const R = 118, CX = 250, CY = 195;
      const pos = i => {
        const a = BALLS[i][1] * Math.PI / 180;
        return [CX + R * Math.cos(a), CY + R * Math.sin(a)];
      };
      const place = () => {
        balls.forEach((el, i) => {
          let x, y, s = 1;
          if (!open) { x = 452; y = 342; s = 0; el.style.opacity = '0'; el.style.pointerEvents = 'none'; }
          else if (picked < 0) { [x, y] = pos(i); if (i === hover) s = 1.16; el.style.opacity = ''; el.style.pointerEvents = ''; }
          else {
            // collapse into a small ring at the lower right of the center disc
            const a = BALLS[i][1] * Math.PI / 180;
            x = CX + 62 + 52 * Math.cos(a); y = CY + 58 + 52 * Math.sin(a); s = .55; el.style.opacity = ''; el.style.pointerEvents = '';
            if (i === picked) s = .82;
          }
          el.style.transitionDelay = stagger ? `${i * 28}ms` : '0ms';
          el.style.transform = `translate(calc(${x - 250}*var(--u) - 50%),calc(${y - 195}*var(--u) - 50%)) scale(${s})`;
          el.style.zIndex = i === hover ? 4 : 2;
        });
        // liquid droplet link center -> hovered ball (gooey tapered stroke)
        if (open && hover >= 0 && picked < 0) {
          const [x, y] = pos(hover);
          const mx = (CX + x) / 2, my = (CY + y) / 2;
          links.innerHTML = `<path d="M${CX} ${CY} Q${mx} ${my} ${x} ${y}" stroke="rgba(255,255,255,.5)" stroke-width="17" stroke-linecap="round" fill="none"/><circle cx="${mx}" cy="${my}" r="13" fill="rgba(255,255,255,.45)"/>`;
          // Droplet grows out of the disc instead of teleporting in.
          if (hover !== prevHover && !reduced) links.animate(
            [{ opacity: 0, transform: 'scale(.55)' }, { opacity: 1, transform: 'scale(1)' }],
            { duration: 280, easing: 'cubic-bezier(.2,.9,.3,1)' });
        } else links.innerHTML = '';
        prevHover = hover; stagger = false;
        caption.textContent = picked >= 0 ? BALLS[picked][0] : (hover >= 0 ? BALLS[hover][0] : '');
        caption.classList.toggle('on', open && (hover >= 0 || (picked >= 0 && !initial)));
        surface.classList.toggle('closed', !open);
      };
      const setCenter = () => {
        center.innerHTML = picked >= 0 && !initial
          ? ico(BALLS[picked][3], 40)
          : ico(open ? '<path d="M6 6l12 12M18 6L6 18"/>' : '<path d="M12 5v14M5 12h14"/>', 34);
        center.setAttribute('aria-label', initial ? 'Open reactions'
          : picked >= 0 ? `${BALLS[picked][0]} selected, tap to reopen`
          : open ? 'Close reactions' : 'Open reactions');
        surface.classList.toggle('picked', picked >= 0);
        const svg = center.querySelector('svg');
        if (svg && !reduced && !surface.classList.contains('boot')) svg.animate(
          [{ transform: 'scale(.4) rotate(-30deg)', opacity: 0 }, { transform: 'none', opacity: 1 }],
          { duration: 320, easing: 'cubic-bezier(.3,1.3,.35,1)' });
      };
      const pick = i => {
        picked = i; hover = -1; initial = false; stagger = true; setCenter(); place();
        const [x, y] = pos(i);
        this.emit({ x: Math.round(x / 5), y: Math.round(y / 3.9), power, index: i, label: BALLS[i][0] });
      };
      const expand = () => { open = true; picked = -1; initial = false; stagger = true; setCenter(); place(); };
      const collapse = () => { open = false; picked = -1; hover = -1; initial = false; stagger = true; setCenter(); place(); };
      balls.forEach((el, i) => {
        const enter = () => { hover = i; place(); };
        const leave = () => { if (hover === i) { hover = -1; place(); } };
        const click = () => { if (picked >= 0 && i !== picked) pick(i); else if (picked === i) expand(); else pick(i); };
        el.addEventListener('pointerenter', enter);
        el.addEventListener('pointerleave', leave);
        el.addEventListener('focus', enter);
        el.addEventListener('blur', leave);
        el.addEventListener('click', click);
        this._cl.push(() => {
          el.removeEventListener('pointerenter', enter);
          el.removeEventListener('pointerleave', leave);
          el.removeEventListener('focus', enter);
          el.removeEventListener('blur', leave);
          el.removeEventListener('click', click);
        });
      });
      const centerClick = () => { if (!open || picked >= 0) expand(); else collapse(); };
      center.addEventListener('click', centerClick);
      this._cl.push(() => center.removeEventListener('click', centerClick));
      // First paint is already the collapsed cluster, with transitions off
      // so mount/zoom sizing cannot make the balls fly in or teleport.
      setCenter(); place();
      let bootRaf = requestAnimationFrame(() => {
        bootRaf = requestAnimationFrame(() => surface.classList.remove('boot'));
      });
      this._cl.push(() => cancelAnimationFrame(bootRaf));
    }
  }
  customElements.define(tag, El);
})();
