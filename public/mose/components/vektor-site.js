(() => {
  const tag='motion-vektor-site';
  if(customElements.get(tag)) return;
  class El extends HTMLElement {
    constructor(){super();this.attachShadow({mode:'open'});this._cl=[];this._timers=[];}
    connectedCallback(){this.mount();}
    disconnectedCallback(){this._cl.forEach(f=>f());this._cl=[];this._timers.forEach(clearInterval);this._timers=[];}
    emit(d){this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:d}));}
    on(el,ev,fn,opt){el.addEventListener(ev,fn,opt);this._cl.push(()=>el.removeEventListener(ev,fn,opt));}
    every(ms,fn){const id=setInterval(fn,ms);this._timers.push(id);return id;}
    mount(){
      const root=this.shadowRoot;
      root.innerHTML=`<style>:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181d;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#030304;overflow:hidden;user-select:none}
.pill{background:#fff;border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(14*var(--u)) calc(36*var(--u)) rgba(35,45,90,.13),0 calc(2*var(--u)) calc(8*var(--u)) rgba(35,45,90,.07),inset 0 1px 0 #fff}

.site{position:absolute;inset:0;border-radius:calc(24*var(--u));background:radial-gradient(120% 90% at 50% 0%,#101216,#030304 62%);overflow:hidden;display:flex;flex-direction:column;color:#f4f5f7}
.chrome{display:flex;align-items:center;padding:calc(11*var(--u)) calc(16*var(--u))}
.chrome i{width:calc(10*var(--u));height:calc(10*var(--u));border-radius:50%;background:#2c2f36;display:block;margin-right:calc(7*var(--u))}
.url{margin:0 auto;background:#17191f;border-radius:99px;padding:calc(5*var(--u)) calc(26*var(--u));font-size:calc(12.5*var(--u));color:#9aa1b1;font-weight:550}
.nav{display:flex;align-items:center;padding:calc(16*var(--u)) calc(30*var(--u)) calc(6*var(--u));font-size:calc(11*var(--u));color:#9aa1b1;font-weight:550}
.nav b{color:#fff;font-size:calc(12*var(--u));letter-spacing:.16em;margin-right:auto}
.nav .sp{flex:1}
.nav span{margin-left:calc(22*var(--u));cursor:pointer}
.reserve{margin-left:calc(30*var(--u));border:0;background:#fff;color:#0a0b0d;font:inherit;font-size:calc(12.5*var(--u));font-weight:700;border-radius:99px;padding:calc(7*var(--u)) calc(18*var(--u));cursor:pointer}
.hero{text-align:center;margin-top:calc(14*var(--u))}
.hero h2{font-size:calc(35*var(--u));font-weight:780;letter-spacing:-.03em;margin:0}
.hero p{font-size:calc(12.5*var(--u));color:#8a90a0;margin:calc(6*var(--u)) 0 0}
.car{flex:1;display:grid;place-items:center;min-height:0;padding:0 calc(40*var(--u))}
.car svg{width:100%;max-width:calc(520*var(--u));height:auto;overflow:visible}
.foot{display:flex;align-items:flex-end;padding:calc(4*var(--u)) calc(34*var(--u)) calc(20*var(--u))}
.dots{display:flex;gap:calc(7*var(--u));margin-left:calc(16*var(--u));align-items:center}
.dots i{width:calc(11*var(--u));height:calc(11*var(--u));border-radius:50%;display:block;border:1px solid rgba(255,255,255,.35)}
.stats{display:flex;gap:calc(34*var(--u));margin-right:auto}
.stat b{font-size:calc(17*var(--u));font-weight:750;font-variant-numeric:tabular-nums}
.stat span{display:block;font-size:calc(10.5*var(--u));color:#8a90a0;letter-spacing:.08em;text-transform:uppercase;margin-top:calc(2*var(--u))}
.modes{display:flex;gap:calc(6*var(--u));background:#17191f;border:1px solid rgba(255,255,255,.07);border-radius:99px;padding:calc(5*var(--u))}
.modes button{border:0;background:transparent;color:#9aa1b1;font:inherit;font-size:calc(12.5*var(--u));font-weight:650;border-radius:99px;padding:calc(7*var(--u)) calc(17*var(--u));cursor:pointer;transition:all .25s}
.modes button.on{background:#fff;color:#0a0b0d}

.head{flex:none;position:relative;z-index:6;transition:background .35s,box-shadow .35s}
.head.scrolled{background:rgba(8,9,12,.8);backdrop-filter:blur(14px);box-shadow:0 1px 0 rgba(255,255,255,.07),0 calc(14*var(--u)) calc(30*var(--u)) rgba(0,0,0,.35)}
.scroll{flex:1;min-height:0;position:relative;overflow-y:auto;overflow-x:hidden;scroll-behavior:smooth;scrollbar-width:none}
.scroll::-webkit-scrollbar{display:none}
.nav span.act{color:#fff}
.sec{position:relative}
.hero-sec{height:100%;display:flex;flex-direction:column}
.page{min-height:100%;padding:calc(20*var(--u)) calc(34*var(--u)) calc(22*var(--u));display:flex;flex-direction:column;border-top:1px solid rgba(255,255,255,.06)}
.rv{opacity:0;transform:translateY(calc(16*var(--u)));transition:opacity .65s ease,transform .65s cubic-bezier(.22,.8,.3,1)}
.sec.in .rv{opacity:1;transform:none}
.sec.in .rv.d1{transition-delay:.08s}.sec.in .rv.d2{transition-delay:.16s}.sec.in .rv.d3{transition-delay:.24s}
.kick{font-size:calc(10.5*var(--u));font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7d8494}
.page h3{font-size:calc(26*var(--u));font-weight:780;letter-spacing:-.03em;margin:calc(6*var(--u)) 0 calc(4*var(--u))}
.page .sub{font-size:calc(12.5*var(--u));color:#8a90a0;margin:0}
.mgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(12*var(--u));margin-top:calc(14*var(--u))}
.mcard{text-align:left;font:inherit;color:#f4f5f7;background:#101216;border:1px solid rgba(255,255,255,.08);border-radius:calc(16*var(--u));padding:calc(13*var(--u)) calc(14*var(--u));cursor:pointer;transition:border-color .3s,background .3s,transform .3s}
.mcard:hover{transform:translateY(calc(-3*var(--u)))}
.mcard.on{background:#1a1d24;border-color:rgba(255,255,255,.55)}
.mcard h4{margin:0 0 calc(3*var(--u));font-size:calc(15*var(--u));font-weight:730;display:flex;align-items:center}
.mcard h4 i{margin-left:auto;width:calc(8*var(--u));height:calc(8*var(--u));border-radius:50%;background:#33363f;transition:background .3s,box-shadow .3s}
.mcard.on h4 i{background:#fff;box-shadow:0 0 calc(10*var(--u)) rgba(255,255,255,.8)}
.mcard p{margin:0;font-size:calc(11.5*var(--u));line-height:1.45;color:#8a90a0;min-height:calc(30*var(--u))}
.mcard .hp{margin-top:calc(8*var(--u));font-size:calc(18*var(--u));font-weight:760;font-variant-numeric:tabular-nums}
.mcard .hp small{font-size:calc(10.5*var(--u));color:#8a90a0;font-weight:600;letter-spacing:.06em}
.pbar{height:calc(4*var(--u));border-radius:99px;background:#23262e;margin-top:calc(8*var(--u));overflow:hidden}
.pbar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#8b919e,#fff);width:0;transition:width .9s cubic-bezier(.22,.8,.3,1) .15s}
.sec.in .pbar i{width:var(--w)}
.mdetail{margin-top:calc(12*var(--u));display:flex;gap:calc(12*var(--u))}
.mdetail div{flex:1;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.06);border-radius:calc(12*var(--u));padding:calc(10*var(--u)) calc(14*var(--u))}
.mdetail span{display:block;font-size:calc(10*var(--u));letter-spacing:.1em;text-transform:uppercase;color:#7d8494}
.mdetail b{font-size:calc(13.5*var(--u));font-weight:680}
.pack{margin-top:calc(12*var(--u));background:#0c0e12;border:1px solid rgba(255,255,255,.08);border-radius:calc(16*var(--u));padding:calc(12*var(--u)) calc(16*var(--u))}
.cells{display:grid;grid-template-columns:repeat(24,1fr);gap:calc(3*var(--u))}
.cells i{height:calc(20*var(--u));border-radius:calc(3*var(--u));background:#1d2027;transition:background .3s,box-shadow .3s}
.cells i.lit{background:linear-gradient(180deg,#dfe8f5,#7fa8d8);box-shadow:0 0 calc(8*var(--u)) rgba(120,170,230,.45)}
.pack-lab{display:flex;margin-top:calc(10*var(--u));font-size:calc(11*var(--u));color:#7d8494;font-variant-numeric:tabular-nums}
.pack-lab b{color:#f4f5f7}
.pack-lab span:last-child{margin-left:auto}
.charge-row{display:flex;align-items:center;gap:calc(16*var(--u));margin-top:calc(12*var(--u))}
.charge-row input{flex:1;-webkit-appearance:none;appearance:none;height:calc(22*var(--u));border-radius:99px;background:linear-gradient(90deg,#fff 64%,#23262e 64%);outline:none;cursor:pointer;min-width:0}
.charge-row input::-webkit-slider-thumb{-webkit-appearance:none;width:calc(20*var(--u));height:calc(20*var(--u));border-radius:50%;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.5);border:1px solid rgba(0,0,0,.2)}
.charge-read{font-size:calc(13*var(--u));font-weight:700;font-variant-numeric:tabular-nums;flex:none;min-width:calc(150*var(--u));text-align:right}
.charge-read small{display:block;font-size:calc(10.5*var(--u));color:#8a90a0;font-weight:600;margin-top:calc(2*var(--u))}
.spec-row{display:flex;gap:calc(12*var(--u));margin-top:calc(12*var(--u))}
.spec-row div{flex:1;border-top:1px solid rgba(255,255,255,.1);padding-top:calc(9*var(--u))}
.spec-row b{font-size:calc(19*var(--u));font-weight:760;font-variant-numeric:tabular-nums}
.spec-row span{display:block;font-size:calc(10.5*var(--u));color:#8a90a0;letter-spacing:.07em;text-transform:uppercase;margin-top:calc(2*var(--u))}
.uwb-wrap{display:flex;gap:calc(20*var(--u));margin-top:calc(12*var(--u));align-items:stretch}
.keycard{width:calc(232*var(--u));flex:none;position:relative;background:linear-gradient(160deg,#1c1f27,#0c0e12);border:1px solid rgba(255,255,255,.12);border-radius:calc(18*var(--u));padding:calc(16*var(--u)) calc(18*var(--u));overflow:hidden}
.keycard .kc-brand{font-size:calc(11*var(--u));font-weight:750;letter-spacing:.16em}
.keycard .kc-sub{font-size:calc(11*var(--u));color:#8a90a0;margin-top:calc(3*var(--u))}
.rings{position:absolute;right:calc(-34*var(--u));bottom:calc(-44*var(--u));width:calc(150*var(--u));height:calc(150*var(--u))}
.rings i{position:absolute;inset:0;border-radius:50%;border:1px solid rgba(140,190,255,.5);opacity:0}
.keycard.on .rings i{animation:ringpulse 2.4s ease-out infinite}
.keycard.on .rings i:nth-child(2){animation-delay:.8s}
.keycard.on .rings i:nth-child(3){animation-delay:1.6s}
@keyframes ringpulse{0%{transform:scale(.25);opacity:.9}100%{transform:scale(1);opacity:0}}
.kc-status{position:relative;margin-top:calc(22*var(--u));font-size:calc(12.5*var(--u));font-weight:650;color:#8a90a0;transition:color .3s}
.keycard.on .kc-status{color:#bcd7ff}
.kc-status small{display:block;font-size:calc(10.5*var(--u));color:#7d8494;font-weight:600;margin-top:calc(3*var(--u));font-variant-numeric:tabular-nums}
.uwb-ctrl{flex:1;display:flex;flex-direction:column;gap:calc(7*var(--u));min-width:0}
.ctrl-row{display:flex;align-items:center;gap:calc(12*var(--u));background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.06);border-radius:calc(13*var(--u));padding:calc(8*var(--u)) calc(14*var(--u))}
.ctrl-row .ct{font-size:calc(13*var(--u));font-weight:660}
.ctrl-row .cd{display:block;font-size:calc(11*var(--u));color:#8a90a0;margin-top:calc(1*var(--u))}
.sw{margin-left:auto;width:calc(44*var(--u));height:calc(26*var(--u));border-radius:99px;border:1px solid rgba(255,255,255,.14);background:#23262e;position:relative;cursor:pointer;padding:0;flex:none;transition:background .3s}
.sw i{position:absolute;top:calc(2*var(--u));left:calc(2*var(--u));width:calc(20*var(--u));height:calc(20*var(--u));border-radius:50%;background:#9aa1b1;transition:transform .3s cubic-bezier(.3,1.4,.4,1),background .3s}
.sw.on{background:#fff}
.sw.on i{transform:translateX(calc(18*var(--u)));background:#0a0b0d}
.dseg{margin-left:auto;display:flex;gap:calc(4*var(--u));background:#17191f;border:1px solid rgba(255,255,255,.07);border-radius:99px;padding:calc(4*var(--u));flex:none}
.dseg button{border:0;background:transparent;color:#9aa1b1;font:inherit;font-size:calc(12*var(--u));font-weight:650;border-radius:99px;padding:calc(5*var(--u)) calc(13*var(--u));cursor:pointer;transition:all .25s;font-variant-numeric:tabular-nums}
.dseg button.on{background:#fff;color:#0a0b0d}
.uwb-foot{display:flex;align-items:center;margin-top:calc(12*var(--u))}
.uwb-foot p{margin:0;font-size:calc(11.5*var(--u));color:#8a90a0}
.reserve2{margin-left:auto;border:0;background:#fff;color:#0a0b0d;font:inherit;font-size:calc(13*var(--u));font-weight:720;border-radius:99px;padding:calc(10*var(--u)) calc(22*var(--u));cursor:pointer;transition:transform .18s}
.reserve2:active{transform:scale(.95)}
@media(prefers-reduced-motion:reduce){.scroll{scroll-behavior:auto}.rv{transition:none;opacity:1;transform:none}.keycard.on .rings i{animation:none;opacity:.35}}
</style><div class="stage"><div class="site">
<div class="head"><div class="nav"><b>VEKTOR</b><span class="sp"></span><span data-go="0">GT-01</span><span data-go="1">Details</span><span data-go="2">Dynamics</span><span class="sp"></span><button class="reserve">Reserve</button></div></div>
<div class="scroll"><section class="sec hero-sec" data-sec="0">
<div class="hero"><h2>Pure Velocity.</h2><p>Dual-motor electric GT.</p></div>
<div class="car"><svg viewBox="0 0 560 170">
<defs>
<linearGradient id="body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f4f7"/><stop offset=".38" stop-color="#c9ced8"/><stop offset=".72" stop-color="#8b919e"/><stop offset="1" stop-color="#565c68"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d4656"/><stop offset="1" stop-color="#10141c"/></linearGradient>
<radialGradient id="shadow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
</defs>
<ellipse cx="280" cy="150" rx="262" ry="15" fill="url(#shadow)"/>
<path d="M28 122 C34 104 62 96 108 90 C150 84 176 60 216 46 C258 32 322 32 368 48 C404 60 428 78 470 86 C512 93 534 102 536 116 C537 128 528 134 508 135 L462 136 A46 46 0 0 0 370 136 L196 136 A46 46 0 0 0 104 136 L52 135 C34 134 25 131 28 122 Z" fill="url(#body)"/>
<path d="M196 84 C222 58 256 46 300 45 C340 44 374 56 402 80 C366 74 300 72 252 76 C228 78 208 81 196 84 Z" fill="url(#glass)"/>
<path d="M40 112 C150 96 380 92 524 108" fill="none" stroke="#ffffff" stroke-opacity=".55" stroke-width="2"/>
<path d="M120 132 C240 124 360 124 452 131" fill="none" stroke="#2c3038" stroke-opacity=".5" stroke-width="3"/>
<path d="M36 114 C52 108 70 105 86 104 L82 112 C64 114 48 115 36 114Z" fill="#dff1ff"/>
<path d="M500 104 C516 106 528 110 533 114 L502 114Z" fill="#ff5a4e"/>
<g><circle cx="150" cy="136" r="34" fill="#0b0c0f"/><circle cx="150" cy="136" r="21" fill="none" stroke="#c9ced8" stroke-width="3"/><g stroke="#9aa1b1" stroke-width="3.4" stroke-linecap="round"><path d="M150 136 150 118M150 136 167 145M150 136 133 145M150 136 164 124M150 136 136 124"/></g><circle cx="150" cy="136" r="4.5" fill="#e8eaee"/></g>
<g><circle cx="416" cy="136" r="34" fill="#0b0c0f"/><circle cx="416" cy="136" r="21" fill="none" stroke="#c9ced8" stroke-width="3"/><g stroke="#9aa1b1" stroke-width="3.4" stroke-linecap="round"><path d="M416 136 416 118M416 136 433 145M416 136 399 145M416 136 430 124M416 136 402 124"/></g><circle cx="416" cy="136" r="4.5" fill="#e8eaee"/></g>
</svg></div>
<div class="foot">
<div class="stats">
<div class="stat"><b class="s0">580</b><span>Range km</span></div>
<div class="stat"><b class="s1">2.4</b><span>0–100 s</span></div>
<div class="stat"><b class="s2">920</b><span>Power hp</span></div>
</div>
<div class="modes"><button class="on">Drive</button><button>Track</button><button>Stealth</button></div><div class="dots"><i style="background:#c9ced8"></i><i style="background:#3d4656"></i><i style="background:#10141c"></i></div>
</div>
</section>
<section class="sec page" data-sec="1">
<div class="rv"><span class="kick">Driving modes</span><h3>Three tempers.</h3><p class="sub">One GT, tuned three ways. Pick a mode — the hero figures follow.</p></div>
<div class="mgrid">
<button class="mcard rv d1 on" data-mode="Drive"><h4>Drive<i></i></h4><p>Balanced throttle, adaptive damping for the everyday road.</p><div class="hp">580 <small>HP</small></div><div class="pbar"><i style="--w:82%"></i></div></button>
<button class="mcard rv d2" data-mode="Track"><h4>Track<i></i></h4><p>Full torque, stiffened chassis, launch control armed.</p><div class="hp">640 <small>HP</small></div><div class="pbar"><i style="--w:100%"></i></div></button>
<button class="mcard rv d3" data-mode="Stealth"><h4>Stealth<i></i></h4><p>Single-motor cruise, aero shutters closed, 620 km.</p><div class="hp">420 <small>HP</small></div><div class="pbar"><i style="--w:58%"></i></div></button>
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
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const data={Drive:['580','2.4','920'],Track:['640','2.1','980'],Stealth:['420','3.6','700']};
qa('.modes button').forEach(b=>this.on(b,'click',()=>{
 qa('.modes button').forEach(x=>x.classList.toggle('on',x===b));
 const d=data[b.textContent];
 q('.s0').textContent=d[0];q('.s1').textContent=d[1];q('.s2').textContent=d[2];
 this.emit({value:b.textContent,label:'mode'});}));
this.on(q('.reserve'),'click',e=>{e.target.textContent='Reserved ✓';
 this.emit({value:'VEKTOR GT',label:'reserve'});});

const scroller=q('.scroll'),head=q('.head'),secs=qa('.sec'),navGo=qa('.nav span[data-go]');
const secNames=['Model','Driving modes','800V architecture','UWB key'];
navGo.forEach(sp=>this.on(sp,'click',()=>{
 scroller.scrollTo({top:secs[+sp.dataset.go].offsetTop,behavior:'smooth'});
 this.emit({value:secNames[+sp.dataset.go],label:'section'});}));
this.on(scroller,'scroll',()=>{
 head.classList.toggle('scrolled',scroller.scrollTop>8);
 let cur=0;secs.forEach((sec,i)=>{if(sec.offsetTop<=scroller.scrollTop+scroller.clientHeight*.45)cur=i;});
 navGo.forEach(sp=>sp.classList.toggle('act',+sp.dataset.go===cur));
},{passive:true});
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');}),{root:scroller,threshold:.18});
 secs.forEach(sec=>io.observe(sec));this._cl.push(()=>io.disconnect());
}else secs.forEach(sec=>sec.classList.add('in'));
const modeDetail={
 Drive:['Adaptive · Comfort','Progressive · 2.2 turns','Linear map'],
 Track:['Adaptive · Sport+','Direct · 1.9 turns','Launch map'],
 Stealth:['Adaptive · Eco','Progressive · 2.4 turns','Soft map']};
const syncMode=name=>{
 qa('.mcard').forEach(c=>c.classList.toggle('on',c.dataset.mode===name));
 const d=modeDetail[name];
 q('.md-sus').textContent=d[0];q('.md-str').textContent=d[1];q('.md-thr').textContent=d[2];};
qa('.modes button').forEach(b=>this.on(b,'click',()=>syncMode(b.textContent)));
qa('.mcard').forEach(c=>this.on(c,'click',()=>{
 const btn=qa('.modes button').find(b=>b.textContent===c.dataset.mode);
 if(btn)btn.click();}));
const cells=q('.cells'),cellEls=[];
for(let i=0;i<48;i++){const c=document.createElement('i');cells.appendChild(c);cellEls.push(c);}
const charge=q('.charge');
const renderCharge=()=>{const v=+charge.value;
 charge.style.background='linear-gradient(90deg,#fff '+v+'%,#23262e '+v+'%)';
 const lit=Math.round(v/100*48);
 cellEls.forEach((c,i)=>c.classList.toggle('lit',i<lit));
 const kw=v<=55?350:Math.round(350-(v-55)*5.1);
 const mins=Math.round(v<=80?(v-10)*18/70:18+(v-80)*.45);
 q('.pack-pct').textContent=v+'%';
 q('.pack-kw').textContent=kw+' kW at '+v+'%';
 q('.charge-main').textContent=v+'% · '+mins+' min';
 q('.charge-sub').textContent='from 10% at up to 350 kW';};
renderCharge();
this.on(charge,'input',()=>{renderCharge();this.emit({value:+charge.value,label:'charge'});});
const keycard=q('.keycard');
let uwbOn=true,unlockDist=3;
const renderKey=()=>{
 keycard.classList.toggle('on',uwbOn);
 q('.kc-main').textContent=uwbOn?'Key detected':'Key off';
 q('.kc-dist').textContent=uwbOn?('2.4 m · unlocks at '+unlockDist+' m'):'Enable UWB to use phone-as-key';};
renderKey();
qa('.sw').forEach(sw=>this.on(sw,'click',()=>{
 const on=sw.classList.toggle('on');
 sw.setAttribute('aria-checked',String(on));
 if(sw.dataset.k==='uwb'){uwbOn=on;renderKey();}
 this.emit({value:on?1:0,label:'uwb-'+sw.dataset.k});}));
qa('.dseg button').forEach(b=>this.on(b,'click',()=>{
 qa('.dseg button').forEach(x=>x.classList.toggle('on',x===b));
 unlockDist=+b.dataset.d;renderKey();
 this.emit({value:unlockDist,label:'unlock-distance'});}));
this.on(q('.reserve'),'click',()=>{q('.reserve2').textContent='Reserved ✓';});
this.on(q('.reserve2'),'click',()=>{q('.reserve').click();});

    }
  }
  customElements.define(tag,El);
})();
