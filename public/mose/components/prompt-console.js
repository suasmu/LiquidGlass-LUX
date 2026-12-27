(() => {
  const tag = 'motion-prompt-console';
  if (customElements.get(tag)) return;
  // Mose current design (audit batch5, 2026-12-27): a narrow tall black
  // "Image prompt" card. Subject row on top, then a Styles panel where the
  // options run diagonally with radio dots and the current style is named
  // on the left, an Aspect ratio row, and Reset all + blue Build prompt.
  // Natural size 372x496.
  const STYLES = ['Studio', 'Analog', 'Dreamy', 'Editorial', 'Cinematic'];
  const RATIOS = ['1:1', '4:3', '3:4', '16:9', '9:16'];
  const ico = (paths, size = 15) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  class El extends HTMLElement {
    static observedAttributes = ['subject'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; }
    emit(d) { this.dispatchEvent(new CustomEvent('prompt-build', { bubbles: true, composed: true, detail: d })); }
    mount() {
      const root = this.shadowRoot;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let style = 0, ratio = 0;
      const subject0 = this.getAttribute('subject')?.trim() || 'A silver chair';
      root.innerHTML = `<style>
:host{display:block;width:min(372px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,sans-serif;color:#f4f4f6;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/372)}
*{box-sizing:border-box}button,input{font:inherit;color:inherit}button{cursor:pointer;border:0;background:none}
.card{width:calc(372*var(--u));min-height:calc(496*var(--u));background:#101114;border-radius:calc(24*var(--u));padding:calc(20*var(--u)) calc(16*var(--u)) calc(16*var(--u));display:flex;flex-direction:column;box-shadow:0 calc(24*var(--u)) calc(50*var(--u)) rgba(15,16,25,.35)}
h3{margin:0 0 calc(18*var(--u));text-align:center;font-size:calc(16.5*var(--u));font-weight:600}
.row{display:flex;align-items:center;gap:calc(8*var(--u));background:#1b1c20;border-radius:calc(13*var(--u));padding:calc(13*var(--u)) calc(14*var(--u));font-size:calc(13.5*var(--u))}
.row .ic{color:#9a9ba4;display:grid;place-items:center}
.row label{color:#c9cad1;font-weight:520}
.row input{flex:1;min-width:0;background:none;border:0;outline:none;text-align:right;font-weight:540;color:#fff}
.row input::placeholder{color:#6d6e76}
.panel{margin-top:calc(12*var(--u));background:#17181c;border-radius:calc(16*var(--u));padding:calc(14*var(--u)) calc(14*var(--u)) calc(8*var(--u));flex:1;display:flex;flex-direction:column}
.panel-head{display:flex;align-items:center;gap:calc(8*var(--u));font-size:calc(13.5*var(--u))}
.panel-head .ic{color:#9a9ba4;display:grid;place-items:center}
.panel-head label{flex:1;color:#c9cad1;font-weight:520}
.panel-head b{font-weight:560}
.stage{position:relative;flex:1;min-height:calc(194*var(--u));overflow:hidden}
.current{position:absolute;left:calc(16*var(--u));top:50%;transform:translateY(-50%);font-size:calc(15*var(--u));font-weight:540;color:#e8e9ed}
.diag{position:absolute;left:47%;top:50%;width:calc(150*var(--u))}
.opt{position:absolute;left:0;top:0;display:flex;align-items:center;gap:calc(9*var(--u));padding:calc(5*var(--u)) calc(8*var(--u));border-radius:99px;font-size:calc(13.5*var(--u));color:#8f9099;white-space:nowrap;transition:transform 460ms cubic-bezier(.3,1.2,.35,1),color .3s,opacity .3s}
.opt i{width:calc(11*var(--u));height:calc(11*var(--u));border-radius:50%;border:1.6px solid #55565e;flex:none;transition:background .25s,border-color .25s,box-shadow .25s}
.opt.on{color:#fff;font-weight:580}
.opt.on i{background:#2f7bff;border-color:#2f7bff;box-shadow:0 0 0 calc(3.5*var(--u)) rgba(47,123,255,.28)}
.opt:hover{color:#d8d9df}
.ratio{margin-top:calc(12*var(--u));width:100%;text-align:left}
.ratio b{margin-left:auto;font-weight:560;font-variant-numeric:tabular-nums}
.result{margin-top:calc(12*var(--u));background:#1b1c20;border:1px solid rgba(47,123,255,.4);border-radius:calc(13*var(--u));padding:calc(12*var(--u)) calc(14*var(--u));font-size:calc(13*var(--u));line-height:1.55;color:#dfe6ff;display:none}
.result.on{display:block}
.result small{display:block;margin-top:calc(6*var(--u));color:#8fb4ff;font-size:calc(11.5*var(--u));font-weight:560}
.foot{display:flex;align-items:center;justify-content:space-between;margin-top:calc(16*var(--u))}
.reset{font-size:calc(13.5*var(--u));color:#c9cad1;font-weight:520;padding:calc(8*var(--u)) calc(6*var(--u));border-radius:8px}
.reset:hover{color:#fff}
.build{background:#1f6bff;color:#fff;font-size:calc(14*var(--u));font-weight:600;padding:calc(11*var(--u)) calc(22*var(--u));border-radius:99px;box-shadow:0 calc(8*var(--u)) calc(20*var(--u)) rgba(31,107,255,.4);transition:transform 240ms cubic-bezier(.25,1.35,.35,1),background .2s}
.build:hover{background:#2f7bff;transform:translateY(-1px)}
.build:active{transform:scale(.95)}
button:focus{outline:none}button:focus-visible{outline:2px solid #2f7bff;outline-offset:2px}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01ms!important}}
</style>
<div class="card">
  <h3>Image prompt</h3>
  <div class="row">
    <span class="ic">${ico('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3"/>')}</span>
    <label for="subject">Subject</label>
    <input id="subject" type="text" autocomplete="off" spellcheck="false">
  </div>
  <div class="panel">
    <div class="panel-head">
      <span class="ic">${ico('<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2"/>')}</span>
      <label>Styles</label><b class="style-name"></b>
    </div>
    <div class="stage" role="radiogroup" aria-label="Style">
      <div class="current"></div>
      <div class="diag">
        ${STYLES.map((s, i) => `<button class="opt" role="radio" data-i="${i}"><i></i>${s}</button>`).join('')}
      </div>
    </div>
  </div>
  <button class="row ratio" aria-label="Aspect ratio, tap to change">
    <span class="ic">${ico('<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/>')}</span>
    <label>Aspect ratio</label><b class="ratio-val"></b>
  </button>
  <div class="result" role="status"></div>
  <div class="foot">
    <button class="reset">Reset all</button>
    <button class="build">Build prompt</button>
  </div>
</div>`;
      const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
      const input = $('#subject'), opts = $$('.opt'), result = $('.result');
      input.value = subject0;
      const render = () => {
        $('.style-name').textContent = STYLES[style];
        $('.current').textContent = STYLES[style];
        $('.ratio-val').textContent = RATIOS[ratio];
        opts.forEach((el, i) => {
          const off = i - style;
          // Diagonal run, group partly re-centred as the selection moves
          // ((style-2)*18 pulls the tail back in) with a 28u step, so all
          // five options stay inside the stage at either end, unclipped.
          el.style.transform = `translate(calc(${-off * 11}*var(--u)),calc(${off * 28 + (style - 2) * 18}*var(--u) - 50%)) rotate(${off * -4}deg)`;
          el.style.opacity = Math.abs(off) > 2 ? '.35' : '1';
          el.classList.toggle('on', i === style);
          el.setAttribute('aria-checked', String(i === style));
        });
      };
      opts.forEach((el, i) => {
        const on = () => { style = i; render(); };
        el.addEventListener('click', on);
        this._cl.push(() => el.removeEventListener('click', on));
      });
      // Wheel over the styles stage steps the selection (one step per
      // accumulated gesture, clamped at both ends).
      const stage = $('.stage');
      let wheelAcc = 0, wheelLockUntil = 0;
      const onWheel = e => {
        e.preventDefault();
        const now = performance.now();
        if (now < wheelLockUntil) return;
        wheelAcc += e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);
        if (Math.abs(wheelAcc) < 24) return;
        const next = Math.min(STYLES.length - 1, Math.max(0, style + Math.sign(wheelAcc)));
        wheelAcc = 0; wheelLockUntil = now + 220;
        if (next !== style) { style = next; render(); }
      };
      stage.addEventListener('wheel', onWheel, { passive: false });
      this._cl.push(() => stage.removeEventListener('wheel', onWheel));
      const ratioBtn = $('.ratio');
      const cycle = () => {
        ratio = (ratio + 1) % RATIOS.length; render();
        if (!reduced) $('.ratio-val').animate(
          [{ transform: 'translateY(6px)', opacity: 0 }, { transform: 'none', opacity: 1 }],
          { duration: 280, easing: 'cubic-bezier(.2,.9,.3,1)' });
      };
      ratioBtn.addEventListener('click', cycle);
      const build = () => {
        const subject = input.value.trim() || subject0;
        const prompt = `${subject}, ${STYLES[style].toLowerCase()} lighting, ${STYLES[style] === 'Analog' ? 'film grain, warm tones' : STYLES[style] === 'Dreamy' ? 'soft glow, pastel haze' : STYLES[style] === 'Editorial' ? 'clean composition, magazine finish' : STYLES[style] === 'Cinematic' ? 'anamorphic, dramatic contrast' : 'crisp detail, neutral backdrop'}, aspect ratio ${RATIOS[ratio]}`;
        result.innerHTML = `${prompt}<small>Tap Build prompt again to copy</small>`;
        const wasOn = result.classList.contains('on');
        result.classList.add('on');
        if (wasOn && navigator.clipboard) {
          navigator.clipboard.writeText(prompt).then(() => {
            result.querySelector('small').textContent = 'Copied to clipboard';
          }).catch(() => {});
        }
        if (!reduced) result.animate(
          [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
          { duration: 380, easing: 'cubic-bezier(.2,.9,.3,1)' });
        this.emit({ subject, style: STYLES[style], ratio: RATIOS[ratio], prompt });
      };
      $('.build').addEventListener('click', build);
      const reset = () => {
        style = 0; ratio = 0; input.value = subject0;
        result.classList.remove('on'); render();
      };
      $('.reset').addEventListener('click', reset);
      this._cl.push(() => {
        ratioBtn.removeEventListener('click', cycle);
        $('.build').removeEventListener('click', build);
        $('.reset').removeEventListener('click', reset);
      });
      render();
    }
  }
  customElements.define(tag, El);
})();
