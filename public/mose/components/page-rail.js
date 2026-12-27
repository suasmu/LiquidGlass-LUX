(() => {
  const tag = 'motion-page-rail';
  if (customElements.get(tag)) return;
  // Mose current design (audit batch4, 2026-12-27): a week of upcoming bills
  // over a snowy-mountain photo. Each date shows 0-3 colored dots for that
  // day's bills; the selected day is a tall black pill, its bills list below.
  // Natural size 420x294.
  const DAYS = [
    { d: 'M', n: 12, bills: [['#4a8dff', 'Cloud storage', '$9.90']] },
    { d: 'T', n: 13, bills: [] },
    { d: 'W', n: 14, bills: [['#ff8a2a', 'Studio rent', '$850'], ['#4a8dff', 'Cloud storage', '$9.90']] },
    { d: 'T', n: 15, bills: [['#9b5cff', 'Design tools', '$15']] },
    { d: 'F', n: 16, bills: [] },
    { d: 'S', n: 17, bills: [['#17b890', 'Gym', '$39'], ['#f04a5e', 'Streaming', '$15.99'], ['#9b5cff', 'Internet', '$59']] },
    { d: 'S', n: 18, bills: [['#f06aa8', 'Domain renewal', '$18']] }
  ];
  class El extends HTMLElement {
    static observedAttributes = ['pages', 'current'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; }
    emit(d) { this.dispatchEvent(new CustomEvent('page-change', { bubbles: true, composed: true, detail: d })); }
    mount() {
      const root = this.shadowRoot;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let sel = Math.min(6, Math.max(0, (parseInt(this.getAttribute('current')) || 3) - 1));
      root.innerHTML = `<style>
:host{display:block;width:min(420px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,sans-serif;color:#191a1e;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/420)}
*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
.surface{position:relative;width:calc(420*var(--u));height:calc(294*var(--u));border-radius:calc(26*var(--u));overflow:hidden;background:#33506e}
.surface>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.card{position:relative;margin:calc(24*var(--u)) calc(26*var(--u)) 0;background:rgba(255,255,255,.96);border-radius:calc(20*var(--u));padding:calc(18*var(--u)) calc(20*var(--u)) calc(14*var(--u));box-shadow:0 calc(10*var(--u)) calc(28*var(--u)) rgba(10,25,45,.22)}
.head{display:flex;align-items:baseline;justify-content:space-between}
.head b{font-size:calc(19*var(--u));font-weight:620;letter-spacing:-.01em}
.head span{font-size:calc(13.5*var(--u));color:#8a8d94;font-variant-numeric:tabular-nums}
.week{position:relative;display:grid;grid-template-columns:repeat(7,1fr);margin-top:calc(14*var(--u))}
.pill{position:absolute;top:calc(-6*var(--u));left:0;width:calc(100%/7);height:calc(74*var(--u));pointer-events:none;transition:transform 420ms cubic-bezier(.3,1.25,.35,1)}
.pill i{display:block;width:calc(38*var(--u));height:100%;margin:0 auto;background:#1c1d20;border-radius:99px;box-shadow:0 calc(8*var(--u)) calc(18*var(--u)) rgba(20,22,30,.3)}
.day{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:calc(3*var(--u));padding:calc(2*var(--u)) 0 calc(6*var(--u));border-radius:99px;transition:transform 240ms cubic-bezier(.2,1.2,.35,1)}
.day:hover{transform:translateY(calc(-2*var(--u)))}
.day:active{transform:scale(.94)}
.day small{font-size:calc(12*var(--u));color:#8a8d94;font-weight:520}
.day b{font-size:calc(17*var(--u));font-weight:560;font-variant-numeric:tabular-nums;line-height:1.15}
.day .dots{display:flex;gap:calc(3*var(--u));height:calc(6*var(--u));align-items:center}
.day .dots i{width:calc(5.5*var(--u));height:calc(5.5*var(--u));border-radius:50%}
.day.on small{color:#b9bcc4}.day.on b{color:#fff}
.day:focus{outline:none}.day:focus-visible{outline:2px solid #4a8dff;outline-offset:2px}
.bills{position:relative;margin:calc(14*var(--u)) calc(26*var(--u)) 0;background:rgba(255,255,255,.96);border-radius:calc(20*var(--u));padding:calc(14*var(--u)) calc(20*var(--u));box-shadow:0 calc(10*var(--u)) calc(28*var(--u)) rgba(10,25,45,.22);min-height:calc(74*var(--u))}
.row{display:flex;align-items:center;gap:calc(10*var(--u));padding:calc(4*var(--u)) 0;font-size:calc(15.5*var(--u))}
.row i{width:calc(8*var(--u));height:calc(8*var(--u));border-radius:50%;flex:none}
.row span{flex:1;font-weight:500}
.row b{font-weight:600;font-variant-numeric:tabular-nums}
.row.empty{color:#8a8d94;font-size:calc(14*var(--u))}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01ms!important}}
</style>
<div class="surface">
  <img src="/mose/media/alpine.webp" alt="">
  <div class="card">
    <div class="head"><b>Upcoming bills</b><span>Oct 12 – 18</span></div>
    <div class="week" role="listbox" aria-label="Week of October 12">
      <div class="pill"><i></i></div>
      ${DAYS.map((d, i) => `<button class="day" role="option" data-i="${i}" aria-label="October ${d.n}, ${d.bills.length} bill${d.bills.length === 1 ? '' : 's'}"><small>${d.d}</small><b>${d.n}</b><span class="dots">${d.bills.map(b => `<i style="background:${b[0]}"></i>`).join('')}</span></button>`).join('')}
    </div>
  </div>
  <div class="bills"></div>
</div>`;
      const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
      const pill = $('.pill'), bills = $('.bills'), days = $$('.day');
      const render = (animate = true) => {
        pill.style.transform = `translateX(${sel * 100}%)`;
        days.forEach((el, i) => { el.classList.toggle('on', i === sel); el.setAttribute('aria-selected', String(i === sel)); });
        const list = DAYS[sel].bills;
        bills.innerHTML = list.length
          ? list.map(b => `<div class="row"><i style="background:${b[0]}"></i><span>${b[1]}</span><b>${b[2]}</b></div>`).join('')
          : '<div class="row empty">No bills due</div>';
        if (animate && !reduced) [...bills.children].forEach((r, i) =>
          r.animate([{ opacity: 0, transform: 'translateY(7px)' }, { opacity: 1, transform: 'none' }],
            { duration: 340, delay: i * 55, easing: 'cubic-bezier(.2,.9,.3,1)', fill: 'backwards' }));
      };
      const pick = (i, focus = false) => {
        i = Math.min(6, Math.max(0, i));
        if (i === sel) { if (focus) days[i].focus(); return; }
        sel = i; render();
        if (focus) days[i].focus();
        this.emit({ page: sel + 1, day: DAYS[sel].n, bills: DAYS[sel].bills.map(b => b[1]) });
      };
      days.forEach((el, i) => {
        const on = () => pick(i);
        el.addEventListener('click', on); this._cl.push(() => el.removeEventListener('click', on));
      });
      const week = $('.week');
      const key = e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); pick(sel + 1, true); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); pick(sel - 1, true); }
      };
      week.addEventListener('keydown', key);
      this._cl.push(() => week.removeEventListener('keydown', key));
      render(false);
    }
  }
  customElements.define(tag, El);
})();
