(() => {
  const tag = 'motion-print-raster-v2';
  if (customElements.get(tag)) return;
  // Measured on mose.lol Print Raster (2026-12-27): ~535x348 design,
  // four vertical cards, drag to reorder (FLIP 350ms), center handle resizes pairs.
  const items = [
    { key: 'coast', label: 'Coast', photo: 'coast' },
    { key: 'mono', label: 'Mono', photo: 'mono' },
    { key: 'bloom', label: 'Bloom', photo: 'flower' },
    { key: 'alpine', label: 'Alpine', photo: 'alpine' }
  ];
  const BASE_W = 122.9, MIN_W = 93.2, MAX_W = 152.7; // design px, ratio clamp 1.64
  class El extends HTMLElement {
    static observedAttributes = ['label'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; this._order = [0, 1, 2, 3]; this._leftW = BASE_W; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; }
    emit(d) { this.dispatchEvent(new CustomEvent('motion-change', { bubbles: true, composed: true, detail: d })); }
    mount() {
      const root = this.shadowRoot;
      root.innerHTML = `<style>
:host{display:block;width:min(535px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,sans-serif;color:rgb(25,26,27);-webkit-tap-highlight-color:transparent;--u:calc(100cqw/535)}
*{box-sizing:border-box}
.surface{position:relative;width:calc(535*var(--u));height:calc(348*var(--u));border-radius:calc(26.75*var(--u));
 background:rgb(222,223,226);padding:calc(7.2*var(--u));overflow:hidden}
.row{display:flex;height:100%;gap:calc(5.6*var(--u))}
.card{position:relative;flex:none;height:100%;background:#fff;padding:calc(8.3*var(--u)) calc(8.3*var(--u)) 0;
 display:flex;flex-direction:column;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;
 transition:scale 300ms ease,box-shadow 300ms ease;will-change:transform}
.card img{display:block;width:100%;flex:1;min-height:0;object-fit:cover;pointer-events:none}
.card .name{height:calc(50*var(--u));display:grid;place-items:center;font-size:calc(17.87*var(--u));font-weight:480;white-space:nowrap;overflow:hidden}
.card.press{scale:1.04;box-shadow:rgba(20,20,39,.3) 0 calc(14*var(--u)) calc(24*var(--u));z-index:3}
.card:focus{outline:none}
.handle{position:absolute;top:calc(7.2*var(--u));height:calc(333.6*var(--u));width:calc(6.4*var(--u));z-index:2;
 transform:translateX(-50%);cursor:ew-resize;touch-action:none;display:grid;place-items:center;
 transition:scale 280ms cubic-bezier(0.18,1.37,0.31,1)}
.handle::before{content:"";position:absolute;left:50%;top:50%;width:calc(32.4*var(--u));height:calc(173.3*var(--u));transform:translate(-50%,-50%)}
.handle .pill{width:calc(4.49*var(--u));height:calc(66.66*var(--u));border-radius:99px;background:#fff;pointer-events:none;
 box-shadow:rgba(22,25,34,.19) 0 1px 3px,rgba(22,25,34,.07) 0 0 0 .5px;
 transition:height 260ms ease,background 260ms ease}
.handle:hover .pill,.handle.drag .pill{height:calc(86.65*var(--u));background:rgb(250,251,255)}
.handle.drag{scale:.955}
.handle:focus{outline:2px solid #4c8dff;outline-offset:-2px}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01ms!important;animation-duration:.01ms!important}}
</style>
<div class="surface"><div class="row">
${items.map((it, i) => `<div class="card" data-i="${i}" role="button" tabindex="0" aria-label="${it.label}"><img src="/mose/media/${it.photo}.webp" alt="${it.label}"><div class="name">${it.label}</div></div>`).join('')}
</div>
<div class="handle" role="slider" tabindex="0" aria-label="Resize columns" aria-valuemin="${MIN_W}" aria-valuemax="${MAX_W}" aria-valuenow="${BASE_W}"><div class="pill"></div></div>
</div>`;
      const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
      const row = $('.row'), handle = $('.handle'), cards = $$('.card');
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const scale = () => this.getBoundingClientRect().width / 535 || 1;
      const rightW = () => 2 * BASE_W - this._leftW;

      const layout = () => {
        this._order.forEach((itemIdx, slot) => {
          const card = cards[itemIdx];
          // Flex order, never appendChild: re-inserting the dragged card in
          // the DOM drops its pointer capture, so pointerup never arrives
          // and the card stays tilted/pressed instead of landing (batch5).
          card.style.order = String(slot);
          card.style.width = `calc(${slot < 2 ? this._leftW : rightW()}*var(--u))`;
          card.style.marginLeft = slot === 2 ? 'calc(12*var(--u))' : '0';
          const outer = 'calc(19.53*var(--u))', inner = 'calc(10.16*var(--u))';
          card.style.borderRadius = slot === 0 ? `${outer} ${inner} ${inner} ${outer}`
            : slot === 3 ? `${inner} ${outer} ${outer} ${inner}` : inner;
          const io = 'calc(11.23*var(--u))', ii = 'calc(6.69*var(--u))';
          card.querySelector('img').style.borderRadius = slot === 0 ? `${io} ${ii} ${ii} ${ii}`
            : slot === 3 ? `${ii} ${io} ${ii} ${ii}` : ii;
        });
        const cx = 7.2 + 2 * this._leftW + 5.6 + 17.6 / 2;
        handle.style.left = `calc(${cx}*var(--u))`;
        handle.setAttribute('aria-valuenow', String(Math.round(this._leftW)));
      };
      layout();

      const emitOrder = () => this.emit({
        value: this._order.map(i => items[i].key).join(','),
        order: this._order.map(i => items[i].key),
        leftWidth: Math.round(this._leftW * 10) / 10
      });

      // FLIP: record rects, mutate order/layout, animate displaced cards back from old spots.
      const flip = (mutate, except) => {
        const before = new Map(cards.map(c => [c, c.getBoundingClientRect().left]));
        mutate(); layout();
        if (reduced) return;
        cards.forEach(c => {
          if (c === except) return;
          const dx = (before.get(c) - c.getBoundingClientRect().left) / scale();
          if (Math.abs(dx) < .5) return;
          c.animate([
            { transform: `translate(calc(${dx}*var(--u)),0)` },
            { transform: 'translate(0,0)' }
          ], { duration: 350, easing: 'cubic-bezier(0.18,0.84,0.22,1)' });
        });
      };
      const move = (itemIdx, toSlot, except) => {
        const from = this._order.indexOf(itemIdx);
        toSlot = Math.max(0, Math.min(3, toSlot));
        if (from === toSlot) return false;
        flip(() => {
          this._order.splice(from, 1);
          this._order.splice(toSlot, 0, itemIdx);
        }, except);
        return true;
      };

      // --- Card drag reorder ---
      cards.forEach((card, itemIdx) => {
        let drag = null;
        const down = e => {
          if (e.button !== undefined && e.button !== 0) return;
          drag = { x0: e.clientX, slot0: this._order.indexOf(itemIdx), moved: false };
          card.setPointerCapture(e.pointerId);
          card.classList.add('press');
          card.style.transform = 'rotate(3deg)';
        };
        const slotLeft = slot => {
          const widths = [this._leftW, this._leftW, rightW(), rightW()];
          let x = 7.2;
          for (let s = 0; s < slot; s++) x += widths[s] + 5.6 + (s === 1 ? 12 : 0);
          return x;
        };
        const mv = e => {
          if (!drag) return;
          const dx = (e.clientX - drag.x0) / scale(); // total design px from grab point
          if (Math.abs(dx) > 2) drag.moved = true;
          // Half-pitch threshold: target slot whose center is nearest the dragged center.
          const widths = [this._leftW, this._leftW, rightW(), rightW()];
          const center0 = slotLeft(drag.slot0) + widths[drag.slot0] / 2;
          let target = drag.slot0, best = Infinity;
          for (let s = 0; s < 4; s++) {
            const d = Math.abs(slotLeft(s) + widths[s] / 2 - (center0 + dx));
            if (d < best) { best = d; target = s; }
          }
          move(itemIdx, target, card);
          // Keep the card glued to the pointer relative to its current slot.
          const dxNow = dx - (slotLeft(this._order.indexOf(itemIdx)) - slotLeft(drag.slot0));
          card.style.transform = `translate(calc(${dxNow}*var(--u)),0) rotate(3deg)`;
        };
        const up = () => {
          if (!drag) return;
          const wasMoved = drag.moved, slotChanged = this._order.indexOf(itemIdx) !== drag.slot0;
          drag = null;
          card.classList.remove('press');
          const from = card.style.transform;
          card.style.transform = '';
          if (!reduced && from) {
            card.animate([{ transform: from }, { transform: 'translate(0,0) rotate(0deg)' }],
              { duration: 480, easing: 'cubic-bezier(0.18,0.84,0.22,1)' });
          }
          if (wasMoved && slotChanged) emitOrder();
        };
        const key = e => {
          if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
          e.preventDefault();
          const slot = this._order.indexOf(itemIdx);
          if (move(itemIdx, slot + (e.key === 'ArrowRight' ? 1 : -1), card)) emitOrder();
        };
        card.addEventListener('pointerdown', down);
        card.addEventListener('pointermove', mv);
        card.addEventListener('pointerup', up);
        card.addEventListener('pointercancel', up);
        card.addEventListener('lostpointercapture', up);
        card.addEventListener('keydown', key);
        this._cl.push(() => {
          card.removeEventListener('pointerdown', down);
          card.removeEventListener('pointermove', mv);
          card.removeEventListener('pointerup', up);
          card.removeEventListener('pointercancel', up);
          card.removeEventListener('lostpointercapture', up);
          card.removeEventListener('keydown', key);
        });
      });

      // --- Center handle resize ---
      const setLeftW = (w, emit) => {
        this._leftW = Math.max(MIN_W, Math.min(MAX_W, w));
        layout();
        if (emit) emitOrder();
      };
      let hd = null;
      const hDown = e => {
        if (e.button !== undefined && e.button !== 0) return;
        hd = { x0: e.clientX, w0: this._leftW };
        handle.setPointerCapture(e.pointerId);
        handle.classList.add('drag');
      };
      const hMove = e => {
        if (!hd) return;
        setLeftW(hd.w0 + (e.clientX - hd.x0) / scale() / 2, false);
      };
      const hUp = () => {
        if (!hd) return;
        const changed = Math.abs(this._leftW - hd.w0) > .5;
        hd = null;
        handle.classList.remove('drag');
        if (changed) emitOrder();
      };
      const hKey = e => {
        const step = 4.3;
        if (e.key === 'ArrowLeft') { e.preventDefault(); setLeftW(this._leftW - step, true); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); setLeftW(this._leftW + step, true); }
        else if (e.key === 'Home') { e.preventDefault(); setLeftW(MIN_W, true); }
        else if (e.key === 'End') { e.preventDefault(); setLeftW(MAX_W, true); }
        else if (e.key === 'Enter') { e.preventDefault(); setLeftW(BASE_W, true); }
      };
      const hDbl = () => setLeftW(BASE_W, true);
      handle.addEventListener('pointerdown', hDown);
      handle.addEventListener('pointermove', hMove);
      handle.addEventListener('pointerup', hUp);
      handle.addEventListener('pointercancel', hUp);
      handle.addEventListener('keydown', hKey);
      handle.addEventListener('dblclick', hDbl);
      this._cl.push(() => {
        handle.removeEventListener('pointerdown', hDown);
        handle.removeEventListener('pointermove', hMove);
        handle.removeEventListener('pointerup', hUp);
        handle.removeEventListener('pointercancel', hUp);
        handle.removeEventListener('keydown', hKey);
        handle.removeEventListener('dblclick', hDbl);
      });
    }
  }
  customElements.define(tag, El);
})();
