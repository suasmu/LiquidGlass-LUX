(() => {
  const tag = 'motion-mail-lanes';
  if (customElements.get(tag)) return;
  // Mose current design (audit batch4, 2026-12-27): mail panel with a reading
  // pane on the left and a floating inbox card docked on the right.
  // Inbox/Starred tabs on top; swiping a row left reveals mark-read and star;
  // the dock icon flips the floating card to the other side. 570x399.
  const MAIL = [
    { from: 'Mira', subject: 'Print samples', time: '1m', avatar: 'pink', read: false, starred: false,
      body: 'The paper proofs arrived this morning. I saved two copies of the blue cover for you.' },
    { from: 'Luca', subject: 'Launch photos', time: '12m', avatar: 'den', read: false, starred: false,
      body: 'Uploaded the full set from yesterday. The window-light shots came out best — take a look when you can.' },
    { from: 'Tess', subject: 'Notes on type', time: '2h', avatar: 'pearl', read: true, starred: true,
      body: 'Sent over the type notes we talked about. The tighter tracking on headings makes a real difference.' }
  ];
  const ico = (paths, size = 16) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  class El extends HTMLElement {
    static observedAttributes = ['folder'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; }
    emit(d) { this.dispatchEvent(new CustomEvent('mail-update', { bubbles: true, composed: true, detail: d })); }
    mount() {
      const root = this.shadowRoot;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const mail = MAIL.map(m => ({ ...m }));
      let tab = (this.getAttribute('folder') || 'Inbox').toLowerCase() === 'starred' ? 'starred' : 'inbox';
      let sel = 0, dockLeft = false, query = '';
      root.innerHTML = `<style>
:host{display:block;width:min(570px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,sans-serif;color:#232427;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/570)}
*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
.surface{position:relative;width:calc(570*var(--u));height:calc(399*var(--u));border-radius:calc(24*var(--u));background:#f3f3f5;border:1px solid rgba(35,36,39,.07);overflow:hidden}
.tabs{position:absolute;top:calc(12*var(--u));left:calc(12*var(--u));display:flex;gap:calc(6*var(--u));background:#ebebee;border-radius:calc(12*var(--u));padding:calc(4*var(--u))}
.tab{display:flex;align-items:center;gap:calc(6*var(--u));padding:calc(6*var(--u)) calc(18*var(--u));border-radius:calc(9*var(--u));font-size:calc(13.5*var(--u));font-weight:540;color:#6d6e73;transition:background .25s,color .25s,box-shadow .25s}
.tab.on{background:#fff;color:#232427;box-shadow:0 1px 4px rgba(30,32,40,.12)}
.tab .mi{color:#3884ff}.tab .si{color:#f5a623}
.dock{position:absolute;top:calc(14*var(--u));right:calc(14*var(--u));width:calc(32*var(--u));height:calc(32*var(--u));display:grid;place-items:center;color:#2169fd;border-radius:calc(9*var(--u));transition:background .2s,transform .2s}
.dock:hover{background:#e7edff}.dock:active{transform:scale(.92)}
.dock i{position:absolute;top:calc(3*var(--u));right:calc(3*var(--u));width:calc(7*var(--u));height:calc(7*var(--u));border-radius:50%;background:#2169fd}
.reading{position:absolute;top:calc(84*var(--u));left:calc(30*var(--u));width:calc(215*var(--u));transition:left 480ms cubic-bezier(.3,1.15,.35,1)}
.surface.flip .reading{left:calc(325*var(--u))}
.who{display:flex;align-items:center;gap:calc(10*var(--u));font-size:calc(14.5*var(--u));font-weight:540}
.who img{width:calc(38*var(--u));height:calc(38*var(--u));border-radius:50%;object-fit:cover}
.reading h3{margin:calc(20*var(--u)) 0 calc(10*var(--u));font-size:calc(23*var(--u));font-weight:640;letter-spacing:-.015em}
.reading p{margin:0;font-size:calc(14.5*var(--u));line-height:1.55;color:#6d6e73}
.lane{position:absolute;top:calc(66*var(--u));right:calc(22*var(--u));width:calc(282*var(--u));background:#fff;border-radius:calc(18*var(--u));box-shadow:0 calc(16*var(--u)) calc(40*var(--u)) rgba(30,32,48,.14),0 0 0 1px rgba(35,36,39,.05);padding:calc(14*var(--u)) calc(12*var(--u)) calc(10*var(--u));transition:right 480ms cubic-bezier(.3,1.15,.35,1)}
.surface.flip .lane{right:calc(266*var(--u))}
.lane-head{display:flex;align-items:center;gap:calc(8*var(--u));padding:0 calc(6*var(--u))}
.grip{color:#9a9ba1;cursor:grab;touch-action:none;display:grid;place-items:center}
.lane-head b{flex:1;font-size:calc(15*var(--u));font-weight:600}
.lane-head .ic{color:#4c4d52;display:grid;place-items:center;width:calc(28*var(--u));height:calc(28*var(--u));border-radius:8px}
.lane-head .ic:hover{background:#f2f2f5}
.search{padding:calc(10*var(--u)) calc(6*var(--u)) 0}
.search[hidden]{display:none}
.search input{width:100%;border:0;border-radius:calc(10*var(--u));background:#f2f2f5;padding:calc(8*var(--u)) calc(11*var(--u));font:inherit;font-size:calc(13.5*var(--u));color:#232427;outline:none}
.search input:focus{box-shadow:0 0 0 2px #2169fd}
.needs{display:flex;justify-content:space-between;align-items:center;padding:calc(12*var(--u)) calc(6*var(--u)) calc(8*var(--u));font-size:calc(13*var(--u));color:#6d6e73}
.needs .unread{color:#2169fd;font-weight:560}
.rows{display:flex;flex-direction:column;gap:calc(2*var(--u))}
.row-wrap{position:relative;border-radius:calc(13*var(--u));overflow:hidden}
.actions{position:absolute;inset:0;display:flex;justify-content:flex-end;align-items:stretch;gap:calc(6*var(--u));padding:calc(6*var(--u));pointer-events:none}
.actions button{width:calc(44*var(--u));border-radius:calc(10*var(--u));display:grid;place-items:center;transition:transform .18s;pointer-events:none}
.row-wrap.open .actions,.row-wrap:has(.actions button:focus-visible) .actions{z-index:2}
.row-wrap.open .actions button,.row-wrap:has(.actions button:focus-visible) .actions button{pointer-events:auto}
.row-wrap:has(.actions button:focus-visible) .row{transform:translateX(calc(-106*var(--u)))}
.actions button:active{transform:scale(.9)}
.act-read{background:#e3edff;color:#2169fd}.act-star{background:#fdf0d5;color:#e79a00}
.act-star.on{background:#f5a623;color:#fff}
.row{position:relative;display:flex;align-items:center;gap:calc(11*var(--u));width:100%;text-align:left;padding:calc(10*var(--u)) calc(10*var(--u));border-radius:calc(13*var(--u));background:#fff;touch-action:pan-y;transition:transform 380ms cubic-bezier(.3,1.2,.35,1),background .22s;will-change:transform;user-select:none;-webkit-user-select:none}
.row:hover{background:#f7f7fa}.row.on{background:#f0f3fb}
.row img{width:calc(36*var(--u));height:calc(36*var(--u));border-radius:50%;object-fit:cover;flex:none;pointer-events:none;-webkit-user-drag:none}
.row .tx{flex:1;min-width:0}
.row .tx b{display:block;font-size:calc(14.5*var(--u));font-weight:580;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row .tx span{display:block;font-size:calc(13*var(--u));color:#8a8b91;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row time{font-size:calc(12.5*var(--u));color:#9a9ba1;font-variant-numeric:tabular-nums}
.row .dot{width:calc(8*var(--u));height:calc(8*var(--u));border-radius:50%;background:#2169fd;flex:none}
.row .star{color:#f5a623;flex:none;display:grid;place-items:center}
.empty{padding:calc(22*var(--u)) calc(10*var(--u));text-align:center;color:#9a9ba1;font-size:calc(13.5*var(--u))}
button:focus{outline:none}button:focus-visible{outline:2px solid #2169fd;outline-offset:2px}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01ms!important}}
</style>
<div class="surface">
  <div class="tabs" role="tablist">
    <button class="tab" data-tab="inbox" role="tab"><span class="mi">${ico('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>', 15)}</span>Inbox</button>
    <button class="tab" data-tab="starred" role="tab"><span class="si">${ico('<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9Z"/>', 15)}</span>Starred</button>
  </div>
  <button class="dock" aria-label="Dock inbox on the other side">${ico('<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M14.5 4.5v15"/>', 18)}<i></i></button>
  <div class="reading"></div>
  <div class="lane">
    <div class="lane-head">
      <span class="grip" aria-hidden="true">${ico('<circle cx="9" cy="6" r="1.4" fill="currentColor" stroke="none"/><circle cx="15" cy="6" r="1.4" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="9" cy="18" r="1.4" fill="currentColor" stroke="none"/><circle cx="15" cy="18" r="1.4" fill="currentColor" stroke="none"/>', 16)}</span>
      <b class="lane-title">Inbox</b>
      <button class="ic search-btn" aria-label="Search mail" aria-expanded="false">${ico('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>', 16)}</button>
    </div>
    <div class="search" hidden><input type="search" placeholder="Search mail" aria-label="Search mail"></div>
    <div class="needs"><span>Needs you</span><span class="unread"></span></div>
    <div class="rows"></div>
  </div>
</div>`;
      const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
      const surface = $('.surface'), reading = $('.reading'), rowsEl = $('.rows');
      const visible = () => mail.map((m, i) => i).filter(i => (tab === 'inbox' || mail[i].starred) &&
        (!query || `${mail[i].from} ${mail[i].subject} ${mail[i].body}`.toLowerCase().includes(query)));
      const renderReading = animate => {
        const m = mail[sel];
        reading.innerHTML = `<div class="who"><img src="/mose/media/${m.avatar}.webp" alt=""><span>${m.from}</span></div><h3>${m.subject}</h3><p>${m.body}</p>`;
        if (animate && !reduced) [...reading.children].forEach((el, i) =>
          el.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
            { duration: 360, delay: i * 60, easing: 'cubic-bezier(.2,.9,.3,1)', fill: 'backwards' }));
      };
      const render = () => {
        $$('.tab').forEach(t => { const on = t.dataset.tab === tab; t.classList.toggle('on', on); t.setAttribute('aria-selected', String(on)); });
        $('.lane-title').textContent = tab === 'inbox' ? 'Inbox' : 'Starred';
        const unread = mail.filter(m => !m.read).length;
        $('.unread').textContent = unread ? `● ${unread} unread` : 'All read';
        const idxs = visible();
        rowsEl.innerHTML = idxs.length ? idxs.map(i => {
          const m = mail[i];
          return `<div class="row-wrap">
            <div class="actions">
              <button class="act-read" data-i="${i}" aria-label="Mark ${m.from} as ${m.read ? 'unread' : 'read'}">${ico(m.read ? '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>' : '<path d="m4 12.5 5 5L20 6.5"/>', 17)}</button>
              <button class="act-star ${m.starred ? 'on' : ''}" data-i="${i}" aria-label="${m.starred ? 'Unstar' : 'Star'} ${m.from}">${ico('<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9Z"/>', 17)}</button>
            </div>
            <button class="row ${i === sel ? 'on' : ''}" data-i="${i}" aria-label="${m.from}, ${m.subject}">
              <img src="/mose/media/${m.avatar}.webp" alt="">
              <span class="tx"><b>${m.from}</b><span>${m.subject}</span></span>
              ${m.starred ? `<span class="star">${ico('<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9Z" fill="currentColor"/>', 14)}</span>` : ''}
              <time>${m.time}</time>
              ${m.read ? '' : '<span class="dot"></span>'}
            </button>
          </div>`;
        }).join('') : `<div class="empty">${query ? 'No matching mail' : 'No starred mail yet'}</div>`;
        bindRows();
      };
      const update = i => this.emit({ index: i, read: mail[i].read, starred: mail[i].starred, folder: tab });
      const bindRows = () => {
        $$('.act-read').forEach(b => b.onclick = () => { const i = +b.dataset.i; mail[i].read = !mail[i].read; render(); update(i); });
        $$('.act-star').forEach(b => b.onclick = () => { const i = +b.dataset.i; mail[i].starred = !mail[i].starred; render(); update(i); });
        $$('.row').forEach(row => {
          const i = +row.dataset.i;
          const wrap = row.closest('.row-wrap');
          let drag = null, open = false;
          row.addEventListener('pointerdown', e => {
            if (e.button !== undefined && e.button !== 0) return;
            // Actions are 106 design units wide; scale the swipe with --u so
            // the row never covers them (or overshoots) at other widths.
            const u = surface.clientWidth / 570 || 1;
            drag = { x: e.clientX, dx: open ? -106 * u : 0, moved: false, u };
            row.setPointerCapture(e.pointerId);
            row.style.transition = 'none';
          });
          row.addEventListener('pointermove', e => {
            if (!drag) return;
            const dx = Math.min(0, Math.max(-118 * drag.u, drag.dx + e.clientX - drag.x));
            if (Math.abs(e.clientX - drag.x) > 5) drag.moved = true;
            row.style.transform = `translateX(${dx}px)`;
            drag.cur = dx;
          });
          const up = () => {
            if (!drag) return;
            const wasDrag = drag.moved, cur = drag.cur ?? drag.dx, u = drag.u;
            drag = null;
            row.style.transition = 'transform 380ms cubic-bezier(.3,1.2,.35,1),background .22s';
            if (!wasDrag) {
              if (open) { open = false; wrap.classList.remove('open'); row.style.transform = ''; return; }
              sel = i; render(); renderReading(true); update(i);
              return;
            }
            open = cur < -52 * u;
            wrap.classList.toggle('open', open);
            row.style.transform = open ? `translateX(${-106 * u}px)` : '';
          };
          row.addEventListener('pointerup', up);
          row.addEventListener('pointercancel', up);
        });
      };
      $$('.tab').forEach(t => {
        const on = () => {
          tab = t.dataset.tab;
          const idxs = visible();
          if (idxs.length && !idxs.includes(sel)) { sel = idxs[0]; renderReading(true); }
          render();
        };
        t.addEventListener('click', on);
        this._cl.push(() => t.removeEventListener('click', on));
      });
      const flip = () => { dockLeft = !dockLeft; surface.classList.toggle('flip', dockLeft); };
      $('.dock').addEventListener('click', flip);
      this._cl.push(() => $('.dock').removeEventListener('click', flip));
      const searchBtn = $('.search-btn'), searchBox = $('.search'), searchInput = $('.search input');
      const setSearch = on => {
        searchBox.hidden = !on;
        searchBtn.setAttribute('aria-expanded', String(on));
        if (on) searchInput.focus();
        else if (query) { query = ''; searchInput.value = ''; render(); }
      };
      const onSearchBtn = () => setSearch(searchBox.hidden);
      const onSearchInput = () => {
        query = searchInput.value.trim().toLowerCase();
        const idxs = visible();
        if (idxs.length && !idxs.includes(sel)) { sel = idxs[0]; renderReading(true); }
        render();
      };
      const onSearchKey = e => { if (e.key === 'Escape') { setSearch(false); searchBtn.focus(); } };
      searchBtn.addEventListener('click', onSearchBtn);
      searchInput.addEventListener('input', onSearchInput);
      searchInput.addEventListener('keydown', onSearchKey);
      this._cl.push(() => {
        searchBtn.removeEventListener('click', onSearchBtn);
        searchInput.removeEventListener('input', onSearchInput);
        searchInput.removeEventListener('keydown', onSearchKey);
      });
      render(); renderReading(false);
    }
  }
  customElements.define(tag, El);
})();
