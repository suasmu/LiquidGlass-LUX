(() => {
  const tag = 'motion-type-stretch-v2';
  if (customElements.get(tag)) return;

  const TRACKS = [
    { title: '午夜电台', artist: '霓虹旅人', dur: 214, hue: 262 },
    { title: '海边来信', artist: '盐与风', dur: 187, hue: 196 },
    { title: '夏日终曲', artist: '汽水罐头', dur: 243, hue: 24 },
    { title: '山间雾', artist: '青苔合唱团', dur: 201, hue: 138 }
  ];
  const fmt = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

  class TypeStretchV2 extends HTMLElement {
    static get observedAttributes() { return ['label', 'track']; }
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._track = 0;
      this._playing = false;
      this._time = 0;
      this._timer = 0;
      this._lastTick = 0;
    }
    connectedCallback() { this._render(); }
    disconnectedCallback() { this._stopTimer(); }
    attributeChangedCallback(name, _o, val) {
      if (!this._body) return;
      if (name === 'label') this._body.setAttribute('aria-label', val || '随身播放器');
      if (name === 'track') {
        const i = parseInt(val, 10);
        if (Number.isFinite(i)) this._load(i, this._playing, false);
      }
    }
    _emit() {
      const t = TRACKS[this._track];
      this.dispatchEvent(new CustomEvent('motion-change', {
        bubbles: true, composed: true,
        detail: { value: this._track, track: this._track, title: t.title, playing: this._playing }
      }));
    }
    _render() {
      const label = (this.getAttribute('label') || '随身播放器').replace(/"/g, '&quot;');
      const init = parseInt(this.getAttribute('track'), 10);
      if (Number.isFinite(init)) this._track = ((init % TRACKS.length) + TRACKS.length) % TRACKS.length;
      this.shadowRoot.innerHTML = `
      <style>
        :host{display:block;width:min(420px,100%);font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;-webkit-tap-highlight-color:transparent}
        *{box-sizing:border-box}
        .body{position:relative;padding:20px;border-radius:34px;color:#ececf0;
          background:linear-gradient(160deg,#3a3a40,#1d1d21 55%,#26262b);
          box-shadow:0 26px 50px #14141645,inset 0 1px 0 #ffffff30,inset 0 -14px 28px #00000080}
        .body::before{content:"";position:absolute;inset:7px;border-radius:28px;pointer-events:none;
          border:1px solid #ffffff14}
        .screen{position:relative;border-radius:20px;padding:16px 18px 14px;overflow:hidden;
          background:linear-gradient(150deg,#101820,#0a0f16 70%);
          box-shadow:inset 0 2px 14px #000d,inset 0 0 0 1px #ffffff1a}
        .screen::after{content:"";position:absolute;inset:0;pointer-events:none;
          background:linear-gradient(115deg,#ffffff14 0%,transparent 42%)}
        .glow{position:absolute;width:190px;height:190px;border-radius:50%;right:-60px;top:-80px;filter:blur(34px);opacity:.55;
          transition:background .6s}
        .nowTag{position:relative;font-size:11px;font-weight:700;letter-spacing:.3em;color:#8fd0ff}
        .title{position:relative;margin-top:6px;font-size:25px;font-weight:800;letter-spacing:.05em;white-space:nowrap;overflow:hidden}
        .artist{position:relative;margin-top:2px;font-size:13.5px;color:#9fb4c8;letter-spacing:.14em}
        .eq{position:relative;display:flex;align-items:flex-end;gap:4px;height:30px;margin-top:14px}
        .eq i{flex:1;border-radius:3px 3px 0 0;background:linear-gradient(180deg,#7dd3fc,#2563eb);height:22%;
          transition:height .18s ease}
        .prog{position:relative;margin-top:14px}
        .rail{height:6px;border-radius:99px;background:#ffffff22;cursor:pointer;position:relative}
        .fill{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:99px;background:linear-gradient(90deg,#38bdf8,#a78bfa)}
        .fill::after{content:"";position:absolute;right:-6px;top:50%;width:13px;height:13px;border-radius:50%;
          transform:translateY(-50%);background:#fff;box-shadow:0 2px 8px #0009}
        .times{display:flex;justify-content:space-between;margin-top:7px;font-size:11.5px;color:#8fa3b8;font-variant-numeric:tabular-nums}
        .deck{display:flex;align-items:center;gap:16px;margin-top:18px}
        .hole{flex:none;width:86px;height:86px;border-radius:50%;position:relative;display:grid;place-items:center;
          background:radial-gradient(circle,#0b0b0d 58%,#33333a 60%,#17171b 78%);
          box-shadow:inset 0 4px 12px #000,inset 0 -2px 6px #ffffff22,0 6px 14px #00000066}
        .hole .disc{width:62px;height:62px;border-radius:50%;position:relative;
          background:repeating-radial-gradient(circle,#26262c 0 2px,#17171b 2px 4px);
          box-shadow:inset 0 0 0 1px #ffffff1c}
        .hole .disc::before{content:"";position:absolute;inset:19px;border-radius:50%;
          background:var(--label,#7c5cff);box-shadow:inset 0 1px 3px #ffffff88}
        .hole .disc::after{content:"";position:absolute;left:50%;top:50%;width:9px;height:9px;border-radius:50%;
          transform:translate(-50%,-50%);background:#0b0b0d;box-shadow:inset 0 1px 3px #000,0 0 0 2px #ffffff2b}
        .hole.spinning .disc{animation:spin 2.6s linear infinite}
        @keyframes spin{to{transform:rotate(360deg)}}
        .keys{flex:1;display:flex;align-items:center;justify-content:center;gap:14px}
        .key{border:0;cursor:pointer;color:#ececf0;display:grid;place-items:center;border-radius:50%;font:inherit;
          background:linear-gradient(165deg,#4a4a52,#26262c);
          box-shadow:0 7px 0 #101013,0 12px 20px #00000070,inset 0 1px 0 #ffffff40;
          transition:transform .08s,box-shadow .08s}
        .key:active{transform:translateY(5px);box-shadow:0 2px 0 #101013,0 5px 10px #00000070,inset 0 1px 0 #ffffff40}
        .key:focus-visible{outline:2px solid #7dd3fc;outline-offset:3px}
        .key.small{width:52px;height:52px;font-size:16px}
        .key.big{width:72px;height:72px;font-size:24px;color:#0b1220;
          background:linear-gradient(165deg,#bae6fd,#38bdf8);box-shadow:0 7px 0 #0369a1,0 14px 24px #0284c766,inset 0 1px 0 #ffffffcc}
        .key.big:active{box-shadow:0 2px 0 #0369a1,0 6px 12px #0284c766,inset 0 1px 0 #ffffffcc}
        .list{margin-top:16px;display:grid;gap:6px}
        .item{display:flex;align-items:center;gap:10px;width:100%;border:0;cursor:pointer;font:inherit;text-align:left;
          padding:9px 12px;border-radius:13px;background:#ffffff0d;color:#c9c9d1;font-size:13.5px;transition:background .2s,color .2s}
        .item:hover{background:#ffffff17}
        .item.on{background:#38bdf826;color:#fff}
        .item .dot{flex:none;width:8px;height:8px;border-radius:50%;background:#55555f}
        .item.on .dot{background:#38bdf8;box-shadow:0 0 8px #38bdf8}
        .item .t{flex:1;font-weight:700;letter-spacing:.06em}
        .item .a{color:#8b8b96;font-size:12px}
        .item .d{color:#8b8b96;font-size:12px;font-variant-numeric:tabular-nums}
        .item:focus-visible{outline:2px solid #7dd3fc;outline-offset:2px}
        @media (prefers-reduced-motion:reduce){.hole.spinning .disc{animation:none}.eq i{transition:none}}
      </style>
      <div class="body" role="group" aria-label="${label}">
        <div class="screen">
          <div class="glow"></div>
          <div class="nowTag">NOW PLAYING</div>
          <div class="title"></div>
          <div class="artist"></div>
          <div class="eq">${Array.from({ length: 24 }, () => '<i></i>').join('')}</div>
          <div class="prog">
            <div class="rail" role="slider" tabindex="0" aria-label="播放进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
              <div class="fill"></div>
            </div>
            <div class="times"><span class="cur">0:00</span><span class="tot">0:00</span></div>
          </div>
        </div>
        <div class="deck">
          <div class="hole" aria-hidden="true"><div class="disc"></div></div>
          <div class="keys">
            <button type="button" class="key small" data-act="prev" aria-label="上一首">⏮</button>
            <button type="button" class="key big" data-act="toggle" aria-label="播放">▶</button>
            <button type="button" class="key small" data-act="next" aria-label="下一首">⏭</button>
          </div>
        </div>
        <div class="list">${TRACKS.map((t, i) =>
          `<button type="button" class="item" data-i="${i}"><span class="dot"></span><span class="t">${t.title}</span><span class="a">${t.artist}</span><span class="d">${fmt(t.dur)}</span></button>`).join('')}
        </div>
      </div>`;
      const root = this.shadowRoot;
      this._body = root.querySelector('.body');
      this._glow = root.querySelector('.glow');
      this._title = root.querySelector('.title');
      this._artist = root.querySelector('.artist');
      this._bars = [...root.querySelectorAll('.eq i')];
      this._rail = root.querySelector('.rail');
      this._fill = root.querySelector('.fill');
      this._cur = root.querySelector('.cur');
      this._tot = root.querySelector('.tot');
      this._hole = root.querySelector('.hole');
      this._disc = root.querySelector('.disc');
      this._toggleBtn = root.querySelector('[data-act="toggle"]');
      this._items = [...root.querySelectorAll('.item')];
      root.querySelector('[data-act="prev"]').addEventListener('click', () => this._load(this._track - 1, this._playing, true));
      root.querySelector('[data-act="next"]').addEventListener('click', () => this._load(this._track + 1, this._playing, true));
      this._toggleBtn.addEventListener('click', () => this._setPlaying(!this._playing, true));
      this._items.forEach(el => el.addEventListener('click', () => {
        const i = Number(el.dataset.i);
        if (i === this._track) this._setPlaying(!this._playing, true);
        else this._load(i, true, true);
      }));
      const seek = (clientX) => {
        const r = this._rail.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
        this._time = ratio * TRACKS[this._track].dur;
        this._paintProgress();
      };
      let seeking = false;
      this._rail.addEventListener('pointerdown', (e) => { seeking = true; this._rail.setPointerCapture(e.pointerId); seek(e.clientX); });
      this._rail.addEventListener('pointermove', (e) => { if (seeking) seek(e.clientX); });
      this._rail.addEventListener('pointerup', () => { seeking = false; });
      this._rail.addEventListener('keydown', (e) => {
        const d = { ArrowRight: 5, ArrowLeft: -5 }[e.key];
        if (!d) return;
        e.preventDefault();
        this._time = Math.min(TRACKS[this._track].dur, Math.max(0, this._time + d));
        this._paintProgress();
      });
      this._load(this._track, false, false);
    }
    _load(i, autoplay, notify) {
      this._track = ((i % TRACKS.length) + TRACKS.length) % TRACKS.length;
      this._time = 0;
      const t = TRACKS[this._track];
      this._title.textContent = t.title;
      this._artist.textContent = t.artist;
      this._tot.textContent = fmt(t.dur);
      this._glow.style.background = `hsl(${t.hue} 90% 60%)`;
      this._disc.style.setProperty('--label', `hsl(${t.hue} 85% 62%)`);
      this._items.forEach((el, j) => el.classList.toggle('on', j === this._track));
      this._paintProgress();
      this._setPlaying(autoplay, false);
      if (notify) this._emit();
    }
    _setPlaying(on, notify) {
      this._playing = on;
      this._toggleBtn.textContent = on ? '⏸' : '▶';
      this._toggleBtn.setAttribute('aria-label', on ? '暂停' : '播放');
      this._hole.classList.toggle('spinning', on);
      if (on) this._startTimer(); else { this._stopTimer(); this._paintEq(0); }
      if (notify) this._emit();
    }
    _startTimer() {
      this._stopTimer();
      this._lastTick = performance.now();
      this._timer = setInterval(() => {
        const now = performance.now();
        this._time += (now - this._lastTick) / 1000;
        this._lastTick = now;
        if (this._time >= TRACKS[this._track].dur) { this._load(this._track + 1, true, true); return; }
        this._paintProgress();
        this._paintEq(now);
      }, 120);
    }
    _stopTimer() { clearInterval(this._timer); this._timer = 0; }
    _paintProgress() {
      const t = TRACKS[this._track];
      const ratio = Math.min(1, this._time / t.dur);
      this._fill.style.width = (ratio * 100) + '%';
      this._cur.textContent = fmt(this._time);
      this._rail.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
      this._rail.setAttribute('aria-valuetext', `${fmt(this._time)} / ${fmt(t.dur)}`);
    }
    _paintEq(now) {
      this._bars.forEach((bar, i) => {
        const h = this._playing
          ? 18 + 78 * Math.abs(Math.sin(now / 210 + i * .85) * Math.sin(now / 470 + i * .31))
          : 14 + (i % 4) * 4;
        bar.style.height = h.toFixed(0) + '%';
      });
    }
  }
  customElements.define(tag, TypeStretchV2);
})();
