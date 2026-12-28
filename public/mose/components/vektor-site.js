(() => {
  const tag = 'motion-vektor-site';
  if (customElements.get(tag)) return;
  class El extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; this._timers = []; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; this._timers.forEach(clearInterval); this._timers = []; }
    emit(d) { this.dispatchEvent(new CustomEvent('motion-change', { bubbles: true, composed: true, detail: d })); }
    on(el, ev, fn, opt) { el.addEventListener(ev, fn, opt); this._cl.push(() => el.removeEventListener(ev, fn, opt)); }
    every(ms, fn) { const id = setInterval(fn, ms); this._timers.push(id); return id; }
    mount() {
      const root = this.shadowRoot;
      root.innerHTML = `<style>
:host{display:block;border-radius:calc(26*var(--u));overflow:hidden;width:100%;container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#f4f5f7;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/800)}
*{box-sizing:border-box}
.stage{position:relative;width:100%;height:calc(500*var(--u));border-radius:calc(26*var(--u));clip-path:inset(0 round calc(26*var(--u)));background:#030304;overflow:hidden;user-select:none}
.site{position:absolute;inset:0;overflow:hidden;display:flex;flex-direction:column;color:#f4f5f7;background:radial-gradient(90% 62% at 50% 58%,#171a20 0%,#0a0b0e 46%,#030304 78%)}
.head{flex:none;height:calc(46*var(--u));position:relative;z-index:6;transition:background .35s,box-shadow .35s}
.head.scrolled{background:rgba(6,7,9,.82);backdrop-filter:blur(14px);box-shadow:0 1px 0 rgba(255,255,255,.07)}
.nav{position:relative;height:100%;display:flex;align-items:center;padding:0 calc(54*var(--u));font-size:calc(11.5*var(--u));color:#9aa1b1;font-weight:550}
.nav b{color:#fff;font-size:calc(12.5*var(--u));font-weight:750;letter-spacing:.22em}
.nav .links{position:absolute;left:50%;transform:translateX(-50%);display:flex;gap:calc(30*var(--u))}
.nav span[data-go]{cursor:pointer;transition:color .25s}
.nav span[data-go]:hover{color:#d7dbe2}
.nav span.act{color:#fff}
.reserve{margin-left:auto;border:0;background:#fff;color:#0a0b0d;font:inherit;font-size:calc(12*var(--u));font-weight:700;border-radius:99px;padding:calc(7*var(--u)) calc(19*var(--u));cursor:pointer;transition:transform .18s}
.reserve:active{transform:scale(.95)}
.scroll{flex:1;min-height:0;position:relative;overflow-y:auto;overflow-x:hidden;scroll-behavior:smooth;scrollbar-width:none;scroll-snap-type:y mandatory;overscroll-behavior:contain}
.scroll::-webkit-scrollbar{display:none}
.sec{position:relative;height:100%;scroll-snap-align:start;scroll-snap-stop:always;overflow:hidden}
.hero-sec{height:100%}
.hero{position:absolute;top:calc(10*var(--u));left:0;right:0;text-align:center;z-index:3;pointer-events:none}
.hero h2{font-size:calc(42*var(--u));line-height:1.04;font-weight:680;letter-spacing:-.035em;margin:0;background:linear-gradient(180deg,#fff 30%,#b9bec9);-webkit-background-clip:text;background-clip:text;color:transparent}
.hero p{font-size:calc(12.5*var(--u));color:#8a90a0;margin:calc(7*var(--u)) 0 0;font-weight:500}
.car{position:absolute;inset:0;z-index:1;pointer-events:none}
.car-img{position:absolute;left:50%;top:calc(118*var(--u));transform:translateX(-50%);width:calc(742*var(--u));max-width:none;display:block;mix-blend-mode:screen;transition:filter .55s ease;
-webkit-mask-image:radial-gradient(ellipse 58% 72% at 50% 48%,#000 46%,transparent 94%);mask-image:radial-gradient(ellipse 58% 72% at 50% 48%,#000 46%,transparent 94%)}
.car-img[data-color="blue"]{filter:sepia(.85) saturate(2.4) hue-rotate(178deg) brightness(.94) contrast(1.03)}
.car-img[data-color="graphite"]{filter:brightness(.48) contrast(1.15) saturate(.25)}
.foot{position:absolute;left:calc(54*var(--u));right:calc(54*var(--u));bottom:0;height:calc(74*var(--u));z-index:3;display:flex;align-items:center;border-top:1px solid rgba(255,255,255,.09)}
.stats{display:flex;gap:calc(44*var(--u));margin-right:auto}
.stat b{font-size:calc(21*var(--u));font-weight:720;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.stat i{font-style:normal;font-size:calc(10.5*var(--u));color:#8a90a0;font-weight:600;margin-left:calc(3*var(--u))}
.stat span{display:block;font-size:calc(10*var(--u));color:#7d8494;margin-top:calc(3*var(--u))}
.modes{display:flex;gap:calc(4*var(--u));background:rgba(23,25,31,.85);border:1px solid rgba(255,255,255,.08);border-radius:99px;padding:calc(4*var(--u))}
.modes button{border:0;background:transparent;color:#9aa1b1;font:inherit;font-size:calc(11.5*var(--u));font-weight:650;border-radius:99px;padding:calc(6*var(--u)) calc(16*var(--u));cursor:pointer;transition:all .25s}
.modes button.on{background:#fff;color:#0a0b0d}
.dots{display:flex;gap:calc(9*var(--u));margin-left:calc(18*var(--u));align-items:center}
.dots button{position:relative;width:calc(14*var(--u));height:calc(14*var(--u));border-radius:50%;display:block;border:1px solid rgba(255,255,255,.4);box-shadow:inset 0 calc(2*var(--u)) calc(3*var(--u)) rgba(255,255,255,.35);padding:0;cursor:pointer;transition:transform .2s,box-shadow .2s}
.dots button::after{content:'';position:absolute;inset:calc(-7*var(--u));border-radius:50%}
.dots button:hover{transform:scale(1.18)}
.dots button.on{box-shadow:0 0 0 calc(2*var(--u)) #030304,0 0 0 calc(3.5*var(--u)) #fff,inset 0 calc(2*var(--u)) calc(3*var(--u)) rgba(255,255,255,.35)}
.page{height:100%;padding:calc(30*var(--u)) calc(54*var(--u)) calc(34*var(--u));display:flex;flex-direction:column}
.rv{opacity:0;transform:translateY(calc(16*var(--u)));transition:opacity .65s ease,transform .65s cubic-bezier(.22,.8,.3,1)}
.sec.in .rv{opacity:1;transform:none}
.sec.in .rv.d1{transition-delay:.08s}.sec.in .rv.d2{transition-delay:.16s}.sec.in .rv.d3{transition-delay:.24s}
.kick{font-size:calc(10.5*var(--u));font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#7d8494}
.page h3{font-size:calc(31*var(--u));font-weight:720;letter-spacing:-.03em;margin:calc(7*var(--u)) 0 calc(5*var(--u))}
.page .sub{font-size:calc(13*var(--u));color:#8a90a0;margin:0}
.mgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(14*var(--u));margin-top:calc(20*var(--u));flex:1;min-height:0}
.mcard{text-align:left;font:inherit;color:#f4f5f7;background:linear-gradient(165deg,#14161c,#0b0c10);border:1px solid rgba(255,255,255,.08);border-radius:calc(18*var(--u));padding:calc(18*var(--u));cursor:pointer;transition:border-color .3s,background .3s,transform .3s;display:flex;flex-direction:column}
.mcard:hover{transform:translateY(calc(-3*var(--u)))}
.mcard.on{background:linear-gradient(165deg,#1e212a,#101218);border-color:rgba(255,255,255,.55)}
.mcard h4{margin:0 0 calc(5*var(--u));font-size:calc(16*var(--u));font-weight:730;display:flex;align-items:center}
.mcard h4 i{margin-left:auto;width:calc(8*var(--u));height:calc(8*var(--u));border-radius:50%;background:#33363f;transition:background .3s,box-shadow .3s}
.mcard.on h4 i{background:#fff;box-shadow:0 0 calc(10*var(--u)) rgba(255,255,255,.8)}
.mcard p{margin:0;font-size:calc(12*var(--u));line-height:1.5;color:#8a90a0}
.mcard .hp{margin-top:auto;padding-top:calc(14*var(--u));font-size:calc(24*var(--u));font-weight:750;font-variant-numeric:tabular-nums}
.mcard .hp small{font-size:calc(10.5*var(--u));color:#8a90a0;font-weight:600;letter-spacing:.06em}
.pbar{height:calc(4*var(--u));border-radius:99px;background:#23262e;margin-top:calc(9*var(--u));overflow:hidden}
.pbar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#8b919e,#fff);width:0;transition:width .9s cubic-bezier(.22,.8,.3,1) .15s}
.sec.in .pbar i{width:var(--w)}
.mdetail{margin-top:calc(14*var(--u));display:flex;gap:calc(14*var(--u))}
.mdetail div{flex:1;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.06);border-radius:calc(14*var(--u));padding:calc(13*var(--u)) calc(16*var(--u))}
.mdetail span{display:block;font-size:calc(10*var(--u));letter-spacing:.1em;text-transform:uppercase;color:#7d8494;margin-bottom:calc(4*var(--u))}
.mdetail b{font-size:calc(14*var(--u));font-weight:680}
.pack{margin-top:calc(20*var(--u));background:#0c0e12;border:1px solid rgba(255,255,255,.08);border-radius:calc(18*var(--u));padding:calc(18*var(--u)) calc(20*var(--u))}
.cells{display:grid;grid-template-columns:repeat(24,1fr);gap:calc(4*var(--u))}
.cells i{height:calc(34*var(--u));border-radius:calc(4*var(--u));background:#1d2027;transition:background .3s,box-shadow .3s}
.cells i.lit{background:linear-gradient(180deg,#e6eef9,#7fa8d8);box-shadow:0 0 calc(9*var(--u)) rgba(120,170,230,.45)}
.pack-lab{display:flex;margin-top:calc(13*var(--u));font-size:calc(11.5*var(--u));color:#7d8494;font-variant-numeric:tabular-nums}
.pack-lab b{color:#f4f5f7}
.pack-lab span:last-child{margin-left:auto}
.charge-row{display:flex;align-items:center;gap:calc(18*var(--u));margin-top:calc(18*var(--u))}
.charge-row input{flex:1;-webkit-appearance:none;appearance:none;height:calc(24*var(--u));border-radius:99px;background:linear-gradient(90deg,#fff 64%,#23262e 64%);outline:none;cursor:pointer;min-width:0}
.charge-row input::-webkit-slider-thumb{-webkit-appearance:none;width:calc(22*var(--u));height:calc(22*var(--u));border-radius:50%;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.5);border:1px solid rgba(0,0,0,.2)}
.charge-read{font-size:calc(14*var(--u));font-weight:700;font-variant-numeric:tabular-nums;flex:none;min-width:calc(160*var(--u));text-align:right}
.charge-read small{display:block;font-size:calc(10.5*var(--u));color:#8a90a0;font-weight:600;margin-top:calc(3*var(--u))}
.spec-row{display:flex;gap:calc(14*var(--u));margin-top:auto;padding-top:calc(20*var(--u))}
.spec-row div{flex:1;border-top:1px solid rgba(255,255,255,.1);padding-top:calc(11*var(--u))}
.spec-row b{font-size:calc(22*var(--u));font-weight:750;font-variant-numeric:tabular-nums}
.spec-row span{display:block;font-size:calc(10.5*var(--u));color:#8a90a0;letter-spacing:.07em;text-transform:uppercase;margin-top:calc(3*var(--u))}
.page[data-sec="3"]{padding-top:calc(24*var(--u));padding-bottom:calc(24*var(--u))}
.uwb-wrap{display:flex;gap:calc(18*var(--u));margin-top:calc(14*var(--u));align-items:stretch;flex:1;min-height:0}
.keycard{width:calc(262*var(--u));flex:none;position:relative;background:linear-gradient(160deg,#1e212a,#0b0c10);border:1px solid rgba(255,255,255,.13);border-radius:calc(20*var(--u));padding:calc(20*var(--u)) calc(22*var(--u));overflow:hidden;display:flex;flex-direction:column}
.keycard .kc-brand{font-size:calc(12*var(--u));font-weight:750;letter-spacing:.2em}
.keycard .kc-sub{font-size:calc(11.5*var(--u));color:#8a90a0;margin-top:calc(4*var(--u))}
.rings{position:absolute;right:calc(-40*var(--u));bottom:calc(-52*var(--u));width:calc(176*var(--u));height:calc(176*var(--u))}
.rings i{position:absolute;inset:0;border-radius:50%;border:1px solid rgba(140,190,255,.5);opacity:0}
.keycard.on .rings i{animation:ringpulse 2.4s ease-out infinite}
.keycard.on .rings i:nth-child(2){animation-delay:.8s}
.keycard.on .rings i:nth-child(3){animation-delay:1.6s}
@keyframes ringpulse{0%{transform:scale(.25);opacity:.9}100%{transform:scale(1);opacity:0}}
.kc-status{position:relative;margin-top:auto;font-size:calc(13.5*var(--u));font-weight:650;color:#8a90a0;transition:color .3s}
.keycard.on .kc-status{color:#bcd7ff}
.kc-status small{display:block;font-size:calc(11*var(--u));color:#7d8494;font-weight:600;margin-top:calc(4*var(--u));font-variant-numeric:tabular-nums}
.uwb-ctrl{flex:1;display:flex;flex-direction:column;gap:calc(8*var(--u));min-width:0;min-height:0}
.ctrl-row{flex:1;min-height:0;display:flex;align-items:center;gap:calc(12*var(--u));background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.06);border-radius:calc(15*var(--u));padding:calc(5*var(--u)) calc(16*var(--u))}
.ctrl-row .ct{font-size:calc(13.5*var(--u));font-weight:660;line-height:1.15}
.ctrl-row .cd{display:block;font-size:calc(11.5*var(--u));color:#8a90a0;margin-top:calc(1*var(--u));line-height:1.15}
.sw{margin-left:auto;width:calc(46*var(--u));height:calc(27*var(--u));border-radius:99px;border:1px solid rgba(255,255,255,.14);background:#23262e;position:relative;cursor:pointer;padding:0;flex:none;transition:background .3s}
.sw i{position:absolute;top:calc(2*var(--u));left:calc(2*var(--u));width:calc(21*var(--u));height:calc(21*var(--u));border-radius:50%;background:#9aa1b1;transition:transform .3s cubic-bezier(.3,1.4,.4,1),background .3s}
.sw.on{background:#fff}
.sw.on i{transform:translateX(calc(19*var(--u)));background:#0a0b0d}
.dseg{margin-left:auto;display:flex;gap:calc(4*var(--u));background:#17191f;border:1px solid rgba(255,255,255,.07);border-radius:99px;padding:calc(4*var(--u));flex:none}
.dseg button{border:0;background:transparent;color:#9aa1b1;font:inherit;font-size:calc(12*var(--u));font-weight:650;border-radius:99px;padding:calc(5*var(--u)) calc(13*var(--u));cursor:pointer;transition:all .25s;font-variant-numeric:tabular-nums}
.dseg button.on{background:#fff;color:#0a0b0d}
.uwb-foot{display:flex;align-items:center;margin-top:calc(12*var(--u));flex:none}
.uwb-foot p{margin:0;font-size:calc(12*var(--u));color:#8a90a0}
.reserve2{margin-left:auto;border:0;background:#fff;color:#0a0b0d;font:inherit;font-size:calc(13*var(--u));font-weight:720;border-radius:99px;padding:calc(10*var(--u)) calc(22*var(--u));cursor:pointer;transition:transform .18s;flex:none}
.reserve2:active{transform:scale(.95)}
@media(prefers-reduced-motion:reduce){.scroll{scroll-behavior:auto}.rv{transition:none;opacity:1;transform:none}.keycard.on .rings i{animation:none;opacity:.35}}
</style><div class="stage"><div class="site">
<div class="head"><div class="nav"><b>VEKTOR</b><div class="links"><span data-go="0">GT-01</span><span data-go="1">Details</span><span data-go="2">Dynamics</span></div><button class="reserve">Reserve</button></div></div>
<div class="scroll"><section class="sec hero-sec" data-sec="0">
<div class="hero"><h2>Pure Velocity.</h2><p>Dual-motor electric GT.</p></div>
<div class="car"><img class="car-img" src="/mose/media/vektor-car.webp" alt="" draggable="false"></div>
<div class="foot">
<div class="stats">
<div class="stat"><b class="s0">580</b><i>km</i><span>Range</span></div>
<div class="stat"><b class="s1">2.4</b><i>s</i><span>0–100</span></div>
<div class="stat"><b class="s2">920</b><i>hp</i><span>Power</span></div>
</div>
<div class="modes"><button class="on">Drive</button><button>Track</button><button>Stealth</button></div>
<div class="dots"><button class="on" data-color="silver" style="background:#dfe9f5" aria-label="Silver" aria-pressed="true"></button><button data-color="blue" style="background:#7fa8d8" aria-label="Blue" aria-pressed="false"></button><button data-color="graphite" style="background:#23262e" aria-label="Graphite" aria-pressed="false"></button></div>
</div>
</section>
<section class="sec page" data-sec="1">
<div class="rv"><span class="kick">Driving modes</span><h3>Three tempers.</h3><p class="sub">One GT, tuned three ways. Pick a mode — the hero figures follow.</p></div>
<div class="mgrid">
<button class="mcard rv d1 on" data-mode="Drive"><h4>Drive<i></i></h4><p>Balanced throttle, adaptive damping for the everyday road.</p><div class="hp">920 <small>HP</small></div><div class="pbar"><i style="--w:82%"></i></div></button>
<button class="mcard rv d2" data-mode="Track"><h4>Track<i></i></h4><p>Full torque, stiffened chassis, launch control armed.</p><div class="hp">980 <small>HP</small></div><div class="pbar"><i style="--w:100%"></i></div></button>
<button class="mcard rv d3" data-mode="Stealth"><h4>Stealth<i></i></h4><p>Single-motor cruise, aero shutters closed, 620 km.</p><div class="hp">700 <small>HP</small></div><div class="pbar"><i style="--w:58%"></i></div></button>
</div>
<div class="mdetail rv d2">
<div><span>Suspension</span><b class="md-sus">Adaptive · Comfort</b></div>
<div><span>Steering</span><b class="md-str">Progressive · 2.2 turns</b></div>
<div><span>Throttle</span><b class="md-thr">Linear map</b></div>
</div>
</section>
<section class="sec page" data-sec="2">
<div class="rv"><span class="kick">800V architecture</span><h3>Charges like it drives.</h3><p class="sub">Skateboard pack, silicon-carbide inverters, 350 kW peak.</p></div>
<div class="pack rv d1"><div class="cells"></div>
<div class="pack-lab"><span>Pack <b class="pack-pct">64%</b></span><span class="pack-kw">350 kW peak</span></div></div>
<div class="charge-row rv d2"><input class="charge" type="range" min="10" max="100" value="64" aria-label="Charge level">
<div class="charge-read"><span class="charge-main">64% · 18 min</span><small class="charge-sub">from 10% at 350 kW</small></div></div>
<div class="spec-row rv d3">
<div><b>800V</b><span>System voltage</span></div>
<div><b>18 min</b><span>10–80% charge</span></div>
<div><b>620 km</b><span>WLTP range</span></div>
<div><b>98 kWh</b><span>Usable pack</span></div>
</div>
</section>
<section class="sec page" data-sec="3">
<div class="rv"><span class="kick">UWB digital key</span><h3>Your phone is the key.</h3><p class="sub">Ultra-wideband ranging unlocks as you approach — no tap, no fob.</p></div>
<div class="uwb-wrap">
<div class="keycard on rv d1"><div class="kc-brand">VEKTOR</div><div class="kc-sub">Digital Key · UWB</div>
<div class="rings"><i></i><i></i><i></i></div>
<div class="kc-status"><span class="kc-main">Key detected</span><small class="kc-dist">2.4 m · unlocks at 3 m</small></div></div>
<div class="uwb-ctrl rv d2">
<div class="ctrl-row"><div><span class="ct">UWB key</span><span class="cd">Phone-as-key, secure ranging</span></div><button class="sw on" data-k="uwb" role="switch" aria-checked="true" aria-label="UWB key"><i></i></button></div>
<div class="ctrl-row"><div><span class="ct">Unlock distance</span><span class="cd">Approach to unlock</span></div>
<div class="dseg"><button data-d="1">1 m</button><button class="on" data-d="3">3 m</button><button data-d="5">5 m</button></div></div>
<div class="ctrl-row"><div><span class="ct">Walk-away lock</span><span class="cd">Locks beyond 8 m</span></div><button class="sw on" data-k="walkaway" role="switch" aria-checked="true" aria-label="Walk-away lock"><i></i></button></div>
<div class="ctrl-row"><div><span class="ct">Guest key</span><span class="cd">Time-boxed share</span></div><button class="sw" data-k="guest" role="switch" aria-checked="false" aria-label="Guest key"><i></i></button></div>
</div></div>
<div class="uwb-foot rv d3"><p>Configured keys sync to the car over the air.</p><button class="reserve2">Reserve yours</button></div>
</section>
</div></div></div>`;
      const q = s => root.querySelector(s), qa = s => [...root.querySelectorAll(s)];

      const data = { Drive: ['580', '2.4', '920'], Track: ['510', '2.1', '980'], Stealth: ['620', '3.6', '700'] };
      const modeDetail = {
        Drive: ['Adaptive · Comfort', 'Progressive · 2.2 turns', 'Linear map'],
        Track: ['Adaptive · Sport+', 'Direct · 1.9 turns', 'Launch map'],
        Stealth: ['Adaptive · Eco', 'Progressive · 2.4 turns', 'Soft map']
      };
      const syncMode = name => {
        qa('.mcard').forEach(c => c.classList.toggle('on', c.dataset.mode === name));
        const d = modeDetail[name];
        q('.md-sus').textContent = d[0]; q('.md-str').textContent = d[1]; q('.md-thr').textContent = d[2];
      };
      qa('.modes button').forEach(b => this.on(b, 'click', () => {
        qa('.modes button').forEach(x => x.classList.toggle('on', x === b));
        const d = data[b.textContent];
        q('.s0').textContent = d[0]; q('.s1').textContent = d[1]; q('.s2').textContent = d[2];
        syncMode(b.textContent);
        this.emit({ value: b.textContent, label: 'mode' });
      }));
      qa('.dots button').forEach(b => this.on(b, 'click', () => {
        qa('.dots button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
        q('.car-img').dataset.color = b.dataset.color;
        this.emit({ value: b.dataset.color, label: 'color' });
      }));
      qa('.mcard').forEach(c => this.on(c, 'click', () => {
        const btn = qa('.modes button').find(b => b.textContent === c.dataset.mode);
        if (btn) btn.click();
      }));
      this.on(q('.reserve'), 'click', e => {
        e.target.textContent = 'Reserved ✓';
        q('.reserve2').textContent = 'Reserved ✓';
        this.emit({ value: 'VEKTOR GT', label: 'reserve' });
      });
      this.on(q('.reserve2'), 'click', () => { q('.reserve').click(); });

      const scroller = q('.scroll'), head = q('.head'), secs = qa('.sec'), navGo = qa('.nav span[data-go]');
      const secNames = ['Model', 'Driving modes', '800V architecture', 'UWB key'];
      navGo.forEach(sp => this.on(sp, 'click', () => {
        scroller.scrollTo({ top: secs[+sp.dataset.go].offsetTop, behavior: 'smooth' });
        this.emit({ value: secNames[+sp.dataset.go], label: 'section' });
      }));
      this.on(scroller, 'scroll', () => {
        head.classList.toggle('scrolled', scroller.scrollTop > 8);
        let cur = 0; secs.forEach((sec, i) => { if (sec.offsetTop <= scroller.scrollTop + scroller.clientHeight * .45) cur = i; });
        navGo.forEach(sp => sp.classList.toggle('act', +sp.dataset.go === cur));
      }, { passive: true });
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }), { root: scroller, threshold: .18 });
        secs.forEach(sec => io.observe(sec)); this._cl.push(() => io.disconnect());
      } else secs.forEach(sec => sec.classList.add('in'));

      const cells = q('.cells'), cellEls = [];
      for (let i = 0; i < 48; i++) { const c = document.createElement('i'); cells.appendChild(c); cellEls.push(c); }
      const charge = q('.charge');
      const renderCharge = () => {
        const v = +charge.value;
        charge.style.background = 'linear-gradient(90deg,#fff ' + v + '%,#23262e ' + v + '%)';
        const lit = Math.round(v / 100 * 48);
        cellEls.forEach((c, i) => c.classList.toggle('lit', i < lit));
        const kw = v <= 55 ? 350 : Math.round(350 - (v - 55) * 5.1);
        const mins = Math.round(v <= 80 ? (v - 10) * 18 / 70 : 18 + (v - 80) * .45);
        q('.pack-pct').textContent = v + '%';
        q('.pack-kw').textContent = kw + ' kW at ' + v + '%';
        q('.charge-main').textContent = v + '% · ' + mins + ' min';
        q('.charge-sub').textContent = 'from 10% at up to 350 kW';
      };
      renderCharge();
      this.on(charge, 'input', () => { renderCharge(); this.emit({ value: +charge.value, label: 'charge' }); });

      const keycard = q('.keycard');
      let uwbOn = true, unlockDist = 3;
      const renderKey = () => {
        keycard.classList.toggle('on', uwbOn);
        q('.kc-main').textContent = uwbOn ? 'Key detected' : 'Key off';
        q('.kc-dist').textContent = uwbOn ? ('2.4 m · unlocks at ' + unlockDist + ' m') : 'Enable UWB to use phone-as-key';
      };
      renderKey();
      qa('.sw').forEach(sw => this.on(sw, 'click', () => {
        const on = sw.classList.toggle('on');
        sw.setAttribute('aria-checked', String(on));
        if (sw.dataset.k === 'uwb') { uwbOn = on; renderKey(); }
        this.emit({ value: on ? 1 : 0, label: 'uwb-' + sw.dataset.k });
      }));
      qa('.dseg button').forEach(b => this.on(b, 'click', () => {
        qa('.dseg button').forEach(x => x.classList.toggle('on', x === b));
        unlockDist = +b.dataset.d; renderKey();
        this.emit({ value: unlockDist, label: 'unlock-distance' });
      }));
    }
  }
  customElements.define(tag, El);
})();
