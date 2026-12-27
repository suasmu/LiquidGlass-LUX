(() => {
  const tag = 'motion-pattern-press-v2';
  if (customElements.get(tag)) return;
  // Measured on mose.lol Pattern Press (2026-12-27): 480x312 design,
  // four buttons rotate through one active slot + three arc slots.
  const items = [
    { key: 'field-notes', label: 'Field notes', title: 'The Alps', photo: 'alpine', tint: '152,169,189', w: 81 },
    { key: 'studio', label: 'Studio', title: 'Portraits', photo: 'mono', tint: '179,176,173', w: 72 },
    { key: 'ocean', label: 'Ocean', title: 'Riviera', photo: 'coast', tint: '140,186,190', w: 72 },
    { key: 'places', label: 'Places', title: 'Outdoors', photo: 'amber', tint: '247,200,145', w: 72 }
  ];
  // Arc slot centers + rotation (design px); active slot is right-aligned at x=324, top=55.1.
  const arc = [
    { cx: 410.4, cy: 66.7, rot: 73 },
    { cx: 424.9, cy: 156, rot: 90 },
    { cx: 410.4, cy: 245.2, rot: 107 }
  ];
  class El extends HTMLElement {
    static observedAttributes = ['label'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; this._active = 0; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; }
    emit(d) { this.dispatchEvent(new CustomEvent('motion-change', { bubbles: true, composed: true, detail: d })); }
    mount() {
      const root = this.shadowRoot;
      root.innerHTML = `<style>
:host{display:block;width:min(480px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,sans-serif;color:rgb(27,28,30);-webkit-tap-highlight-color:transparent;--u:calc(100cqw/480)}
*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0}
.surface{position:relative;width:calc(480*var(--u));height:calc(312*var(--u));border-radius:calc(24*var(--u));overflow:hidden;
 background:radial-gradient(52% 53% at 44% 55%,#fff 18%,transparent 90%),linear-gradient(135deg,#e5e5e6,#ededee 55%,#e4e4e6)}
.deck{position:absolute;left:calc(32.6*var(--u));top:calc(38.4*var(--u));width:calc(316.8*var(--u));height:calc(235.2*var(--u))}
.deck::before,.deck::after{content:"";position:absolute;inset:0;border-radius:calc(18.72*var(--u));background:rgba(255,255,255,.875);
 box-shadow:0 calc(4.32*var(--u)) calc(12.96*var(--u)) calc(-4.8*var(--u)) rgba(50,51,59,.145),0 1px 2px rgba(27,34,53,.035)}
.deck::before{transform:translate(calc(-0.67*var(--u)),calc(4.75*var(--u))) rotate(8deg);opacity:.82}
.deck::after{transform:translate(calc(0.29*var(--u)),calc(3.35*var(--u))) rotate(-5deg);opacity:.92;z-index:0}
.card{position:absolute;inset:0;z-index:1;border-radius:calc(18.72*var(--u));padding:calc(12.24*var(--u));
 backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
 background:radial-gradient(40% 60% at 93% 8%,rgba(var(--tint),.35),transparent 70%),linear-gradient(114deg,rgba(246,246,246,.85),rgba(255,255,255,.92) 58%,rgba(255,255,255,.88));
 box-shadow:inset 0 1px 1px rgba(255,255,255,.933),0 1px 1px rgba(33,35,42,.024),0 calc(10.56*var(--u)) calc(19.2*var(--u)) calc(-9.6*var(--u)) rgba(53,57,70,.19)}
.card.leaving{z-index:2;pointer-events:none}
.title{font-size:calc(21.84*var(--u));font-weight:560;line-height:calc(26*var(--u));letter-spacing:-.01em;white-space:nowrap}
.photo{display:block;width:100%;height:calc(168.2*var(--u));margin-top:calc(11*var(--u));object-fit:cover;border-radius:calc(7.92*var(--u))}
.tag{position:absolute;left:0;top:0;height:calc(34*var(--u));padding:0 calc(9.6*var(--u));border-radius:calc(11.04*var(--u));
 font-size:calc(12.72*var(--u));font-weight:510;color:rgb(27,28,30);white-space:nowrap;transform-origin:center;will-change:transform;
 background:linear-gradient(105deg,#fbfbfb,rgba(255,255,255,.8));
 box-shadow:0 2px 8px rgba(25,25,33,.05),inset 0 1px 1px #fff;
 transition:translate 640ms cubic-bezier(0.18,1.37,0.31,1),rotate 640ms cubic-bezier(0.18,1.37,0.31,1),background 300ms ease,color 300ms ease}
.tag.on{background:rgb(26,26,27);color:#fff;z-index:3}
.tag:active{scale:.955}
button:focus{outline:none}button:focus-visible{outline:2px solid #9aa3ad;outline-offset:2px}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01ms!important;animation-duration:.01ms!important}}
</style>
<div class="surface">
  <div class="deck"><div class="card"><div class="title"></div><img class="photo" alt=""></div></div>
  ${items.map((it, i) => `<button class="tag" data-i="${i}" aria-pressed="false" style="width:calc(${it.w}*var(--u))">${it.label}</button>`).join('')}
</div>`;
      const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
      const deck = $('.deck'), card = $('.card'), title = $('.title'), photo = $('.photo'), tags = $$('.tag');
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const place = () => {
        const a = this._active;
        tags.forEach((btn, i) => {
          const w = items[i].w;
          let cx, cy, rot;
          if (i === a) { cx = 324 - w / 2; cy = 55.1 + 17; rot = 0; }
          else {
            const slot = arc[(i - a + 4) % 4 - 1];
            cx = slot.cx; cy = slot.cy; rot = slot.rot;
          }
          btn.style.translate = `calc(${cx - w / 2}*var(--u)) calc(${cy - 17}*var(--u))`; btn.style.rotate = `${rot}deg`;
          btn.classList.toggle('on', i === a);
          btn.setAttribute('aria-pressed', String(i === a));
        });
      };
      const render = i => {
        card.style.setProperty('--tint', items[i].tint);
        title.textContent = items[i].title;
        photo.src = `/mose/media/${items[i].photo}.webp`;
        photo.alt = items[i].title;
      };
      render(0); place();
      const select = n => {
        if (n === this._active) return;
        const prev = this._active;
        this._active = n;
        if (!reduced) {
          // Old card clone slides out over the new card (490ms).
          const ghost = card.cloneNode(true);
          ghost.classList.add('leaving');
          ghost.style.setProperty('--tint', items[prev].tint);
          ghost.querySelector('.title').textContent = items[prev].title;
          const gp = ghost.querySelector('.photo');
          gp.src = `/mose/media/${items[prev].photo}.webp`; gp.alt = '';
          deck.appendChild(ghost);
          const anim = ghost.animate([
            { transform: 'translate(0,0) rotate(0deg) scale(1)', opacity: 1 },
            { transform: 'translate(calc(-320*var(--u)),calc(30*var(--u))) rotate(-19deg) scale(.65)', opacity: 0 }
          ], { duration: 490, easing: 'cubic-bezier(0.4,0,0.22,1)', fill: 'forwards' });
          anim.onfinish = () => ghost.remove();
          setTimeout(() => ghost.remove(), 700);
          // New card settles from a slight tilt (560ms); title fades in (400ms).
          card.animate([
            { transform: 'rotate(7deg) scale(.975)' },
            { transform: 'rotate(0deg) scale(1)' }
          ], { duration: 560, easing: 'cubic-bezier(0.18,0.84,0.22,1)' });
          title.animate([{ opacity: .48 }, { opacity: 1 }],
            { duration: 400, easing: 'cubic-bezier(0.2,0.78,0.26,1)' });
        }
        render(n); place();
        this.emit({ value: items[n].key, label: items[n].label, title: items[n].title });
      };
      tags.forEach(btn => {
        const f = () => select(+btn.dataset.i);
        btn.addEventListener('click', f);
        this._cl.push(() => btn.removeEventListener('click', f));
      });
    }
  }
  customElements.define(tag, El);
})();
