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
:host{display:block;width:100%;container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#f4f5f7;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/800)}
*{box-sizing:border-box}
.stage{position:relative;width:100%;height:calc(500*var(--u));background:#030304;overflow:hidden;user-select:none}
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
.car{position:absolute;inset:0;z-index:1}
.car svg{width:100%;height:100%;display:block}
.foot{position:absolute;left:calc(54*var(--u));right:calc(54*var(--u));bottom:0;height:calc(74*var(--u));z-index:3;display:flex;align-items:center;border-top:1px solid rgba(255,255,255,.09)}
.stats{display:flex;gap:calc(44*var(--u));margin-right:auto}
.stat b{font-size:calc(21*var(--u));font-weight:720;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.stat i{font-style:normal;font-size:calc(10.5*var(--u));color:#8a90a0;font-weight:600;margin-left:calc(3*var(--u))}
.stat span{display:block;font-size:calc(10*var(--u));color:#7d8494;margin-top:calc(3*var(--u))}
.modes{display:flex;gap:calc(4*var(--u));background:rgba(23,25,31,.85);border:1px solid rgba(255,255,255,.08);border-radius:99px;padding:calc(4*var(--u))}
.modes button{border:0;background:transparent;color:#9aa1b1;font:inherit;font-size:calc(11.5*var(--u));font-weight:650;border-radius:99px;padding:calc(6*var(--u)) calc(16*var(--u));cursor:pointer;transition:all .25s}
.modes button.on{background:#fff;color:#0a0b0d}
.dots{display:flex;gap:calc(8*var(--u));margin-left:calc(18*var(--u));align-items:center}
.dots i{width:calc(13*var(--u));height:calc(13*var(--u));border-radius:50%;display:block;border:1px solid rgba(255,255,255,.4);box-shadow:inset 0 calc(2*var(--u)) calc(3*var(--u)) rgba(255,255,255,.35)}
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
.uwb-wrap{display:flex;gap:calc(18*var(--u));margin-top:calc(20*var(--u));align-items:stretch;flex:1;min-height:0}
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
.uwb-ctrl{flex:1;display:flex;flex-direction:column;gap:calc(10*var(--u));min-width:0}
.ctrl-row{flex:1;display:flex;align-items:center;gap:calc(12*var(--u));background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.06);border-radius:calc(15*var(--u));padding:calc(10*var(--u)) calc(16*var(--u))}
.ctrl-row .ct{font-size:calc(13.5*var(--u));font-weight:660}
.ctrl-row .cd{display:block;font-size:calc(11.5*var(--u));color:#8a90a0;margin-top:calc(2*var(--u))}
.sw{margin-left:auto;width:calc(46*var(--u));height:calc(27*var(--u));border-radius:99px;border:1px solid rgba(255,255,255,.14);background:#23262e;position:relative;cursor:pointer;padding:0;flex:none;transition:background .3s}
.sw i{position:absolute;top:calc(2*var(--u));left:calc(2*var(--u));width:calc(21*var(--u));height:calc(21*var(--u));border-radius:50%;background:#9aa1b1;transition:transform .3s cubic-bezier(.3,1.4,.4,1),background .3s}
.sw.on{background:#fff}
.sw.on i{transform:translateX(calc(19*var(--u)));background:#0a0b0d}
.dseg{margin-left:auto;display:flex;gap:calc(4*var(--u));background:#17191f;border:1px solid rgba(255,255,255,.07);border-radius:99px;padding:calc(4*var(--u));flex:none}
.dseg button{border:0;background:transparent;color:#9aa1b1;font:inherit;font-size:calc(12*var(--u));font-weight:650;border-radius:99px;padding:calc(5*var(--u)) calc(13*var(--u));cursor:pointer;transition:all .25s;font-variant-numeric:tabular-nums}
.dseg button.on{background:#fff;color:#0a0b0d}
.uwb-foot{display:flex;align-items:center;margin-top:calc(16*var(--u))}
.uwb-foot p{margin:0;font-size:calc(12*var(--u));color:#8a90a0}
.reserve2{margin-left:auto;border:0;background:#fff;color:#0a0b0d;font:inherit;font-size:calc(13*var(--u));font-weight:720;border-radius:99px;padding:calc(11*var(--u)) calc(24*var(--u));cursor:pointer;transition:transform .18s}
.reserve2:active{transform:scale(.95)}
@media(prefers-reduced-motion:reduce){.scroll{scroll-behavior:auto}.rv{transition:none;opacity:1;transform:none}.keycard.on .rings i{animation:none;opacity:.35}}
</style><div class="stage"><div class="site">
<div class="head"><div class="nav"><b>VEKTOR</b><div class="links"><span data-go="0">GT-01</span><span data-go="1">Details</span><span data-go="2">Dynamics</span></div><button class="reserve">Reserve</button></div></div>
<div class="scroll"><section class="sec hero-sec" data-sec="0">
<div class="hero"><h2>Pure Velocity.</h2><p>Dual-motor electric GT.</p></div>
<div class="car"><svg viewBox="0 0 800 454" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
<defs>
<linearGradient id="vkBody" x1="0" y1="0" x2=".35" y2="1">
<stop offset="0" stop-color="#eef1f5"/><stop offset=".22" stop-color="#cfd5dd"/><stop offset=".45" stop-color="#a7aeb9"/><stop offset=".68" stop-color="#7c838f"/><stop offset=".86" stop-color="#565d68"/><stop offset="1" stop-color="#333842"/>
</linearGradient>
<linearGradient id="vkSide" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".78" stop-color="#0c0e12" stop-opacity=".28"/><stop offset="1" stop-color="#050607" stop-opacity=".62"/>
</linearGradient>
<linearGradient id="vkHood" x1="0" y1="0" x2="1" y2=".6">
<stop offset="0" stop-color="#8f97a3"/><stop offset=".38" stop-color="#e8ecf1"/><stop offset=".72" stop-color="#b4bbc6"/><stop offset="1" stop-color="#79818d"/>
</linearGradient>
<linearGradient id="vkGlass" x1="0" y1="0" x2=".7" y2="1">
<stop offset="0" stop-color="#5a6678"/><stop offset=".35" stop-color="#232b38"/><stop offset=".72" stop-color="#0d1219"/><stop offset="1" stop-color="#1a222e"/>
</linearGradient>
<linearGradient id="vkShield" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#39434f"/><stop offset=".5" stop-color="#10151d"/><stop offset="1" stop-color="#05070a"/>
</linearGradient>
<radialGradient id="vkTire" cx=".5" cy=".42" r=".62">
<stop offset="0" stop-color="#262a31"/><stop offset=".72" stop-color="#121419"/><stop offset=".93" stop-color="#07080a"/><stop offset="1" stop-color="#1b1e24"/>
</radialGradient>
<radialGradient id="vkRim" cx=".42" cy=".38" r=".75">
<stop offset="0" stop-color="#d6dbe2"/><stop offset=".45" stop-color="#7e8692"/><stop offset=".8" stop-color="#2c313a"/><stop offset="1" stop-color="#14171c"/>
</radialGradient>
<radialGradient id="vkShadow" cx=".5" cy=".5" r=".5">
<stop offset="0" stop-color="#000" stop-opacity=".88"/><stop offset=".62" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/>
</radialGradient>
<radialGradient id="vkFloor" cx=".5" cy=".5" r=".5">
<stop offset="0" stop-color="#aebfd6" stop-opacity=".20"/><stop offset=".55" stop-color="#7d8ea6" stop-opacity=".08"/><stop offset="1" stop-color="#7d8ea6" stop-opacity="0"/>
</radialGradient>
<linearGradient id="vkIntake" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#2a2f37"/><stop offset=".5" stop-color="#0b0d11"/><stop offset="1" stop-color="#050607"/>
</linearGradient>
<filter id="vkBlur4" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="vkBlur9" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>
<filter id="vkGlow" x="-40%" y="-220%" width="180%" height="540%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<path id="vkBodyPath" d="M154 258 C158 240 178 230 216 222 C270 211 324 202 362 197 C400 168 436 150 480 148 C518 147 550 157 580 180 C608 197 634 209 647 224 C655 242 654 270 644 288 C638 298 626 302 606 302 L596 302 A48 48 0 0 0 500 302 L322 302 A50 50 0 0 0 222 302 L190 301 C168 300 152 284 154 258 Z"/>
<clipPath id="vkClip"><use href="#vkBodyPath"/></clipPath>
<linearGradient id="vkSpokeGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2e8f0"/><stop offset=".45" stop-color="#8b939f"/><stop offset="1" stop-color="#2e333c"/></linearGradient>
<path id="vkSpoke" d="M1.2 0 C4.2 -8 5.2 -18 3.8 -27.5 L-.6 -27.5 C-1.6 -17 -1.2 -7 -1.2 0 Z" fill="url(#vkSpokeGrad)" stroke="rgba(10,12,16,.55)" stroke-width=".6"/>
</defs>

<ellipse cx="402" cy="330" rx="302" ry="30" fill="url(#vkFloor)"/>
<ellipse cx="402" cy="326" rx="282" ry="17" fill="url(#vkShadow)"/>
<use href="#vkBodyPath" transform="translate(0 654) scale(1 -1)" fill="#9fb2c8" opacity=".07" filter="url(#vkBlur9)"/>

<!-- wheel wells -->
<circle cx="272" cy="280" r="49" fill="#050607"/>
<circle cx="548" cy="280" r="47" fill="#050607"/>

<!-- wheels (body arches overlap the tops) -->
<g>
<circle cx="272" cy="280" r="43" fill="url(#vkTire)"/>
<circle cx="272" cy="280" r="42" fill="none" stroke="#31363f" stroke-width="1.4"/>
<circle cx="272" cy="280" r="28.5" fill="#0a0b0e" stroke="#9aa3af" stroke-width="1.8"/>
<circle cx="272" cy="280" r="19" fill="#333842"/>
<circle cx="272" cy="280" r="19" fill="none" stroke="#565e6a" stroke-width="1" stroke-dasharray="2.5 3.5"/>
<use href="#vkSpoke" transform="translate(272 280) rotate(8)"/>
<use href="#vkSpoke" transform="translate(272 280) rotate(44)"/>
<use href="#vkSpoke" transform="translate(272 280) rotate(80)"/>
<use href="#vkSpoke" transform="translate(272 280) rotate(116)"/>
<use href="#vkSpoke" transform="translate(272 280) rotate(152)"/>
<use href="#vkSpoke" transform="translate(272 280) rotate(188)"/>
<use href="#vkSpoke" transform="translate(272 280) rotate(224)"/>
<use href="#vkSpoke" transform="translate(272 280) rotate(260)"/>
<use href="#vkSpoke" transform="translate(272 280) rotate(296)"/>
<use href="#vkSpoke" transform="translate(272 280) rotate(332)"/>
<circle cx="272" cy="280" r="6" fill="url(#vkRim)" stroke="#101216" stroke-width="1"/>
<path d="M238 254 A43 43 0 0 1 282 238" fill="none" stroke="#c7d2e0" stroke-opacity=".28" stroke-width="2.4" stroke-linecap="round"/>
</g>
<g>
<circle cx="548" cy="280" r="43" fill="url(#vkTire)"/>
<circle cx="548" cy="280" r="42" fill="none" stroke="#31363f" stroke-width="1.4"/>
<circle cx="548" cy="280" r="28.5" fill="#0a0b0e" stroke="#9aa3af" stroke-width="1.8"/>
<circle cx="548" cy="280" r="19" fill="#333842"/>
<circle cx="548" cy="280" r="19" fill="none" stroke="#565e6a" stroke-width="1" stroke-dasharray="2.5 3.5"/>
<use href="#vkSpoke" transform="translate(548 280) rotate(26)"/>
<use href="#vkSpoke" transform="translate(548 280) rotate(62)"/>
<use href="#vkSpoke" transform="translate(548 280) rotate(98)"/>
<use href="#vkSpoke" transform="translate(548 280) rotate(134)"/>
<use href="#vkSpoke" transform="translate(548 280) rotate(170)"/>
<use href="#vkSpoke" transform="translate(548 280) rotate(206)"/>
<use href="#vkSpoke" transform="translate(548 280) rotate(242)"/>
<use href="#vkSpoke" transform="translate(548 280) rotate(278)"/>
<use href="#vkSpoke" transform="translate(548 280) rotate(314)"/>
<use href="#vkSpoke" transform="translate(548 280) rotate(350)"/>
<circle cx="548" cy="280" r="6" fill="url(#vkRim)" stroke="#101216" stroke-width="1"/>
<path d="M514 254 A43 43 0 0 1 558 238" fill="none" stroke="#c7d2e0" stroke-opacity=".28" stroke-width="2.4" stroke-linecap="round"/>
</g>

<!-- body -->
<use href="#vkBodyPath" fill="url(#vkBody)"/>
<g clip-path="url(#vkClip)">
<rect x="140" y="130" width="530" height="185" fill="url(#vkSide)"/>
<!-- hood plane -->
<path d="M156 244 C178 224 238 210 306 202 C334 199 354 197 368 195 C330 209 268 221 214 233 C188 238 166 242 156 244 Z" fill="url(#vkHood)" opacity=".9"/>
<ellipse cx="268" cy="210" rx="96" ry="13" fill="#fff" opacity=".5" filter="url(#vkBlur9)" transform="rotate(-5 268 210)"/>
<!-- front fender crown -->
<ellipse cx="278" cy="224" rx="74" ry="20" fill="#f4f7fb" opacity=".42" filter="url(#vkBlur9)"/>
<!-- door concave sculpt -->
<path d="M336 252 C410 236 486 238 548 254 C500 282 420 290 352 280 C332 272 328 260 336 252 Z" fill="#12151b" opacity=".30" filter="url(#vkBlur9)"/>
<path d="M340 244 C420 228 500 230 566 246" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="5" filter="url(#vkBlur4)"/>
<!-- rear haunch -->
<ellipse cx="566" cy="222" rx="82" ry="30" fill="#eef2f7" opacity=".45" filter="url(#vkBlur9)" transform="rotate(-9 566 222)"/>
<ellipse cx="600" cy="262" rx="56" ry="26" fill="#0d0f13" opacity=".34" filter="url(#vkBlur9)"/>
<!-- shoulder character line -->
<path d="M170 240 C300 218 500 210 646 228" fill="none" stroke="#ffffff" stroke-opacity=".55" stroke-width="1.6"/>
<path d="M170 243 C300 221 500 213 646 231" fill="none" stroke="#20242c" stroke-opacity=".35" stroke-width="1.4"/>
<!-- lower rocker shadow -->
<path d="M222 302 L500 302 L500 285 C414 294 314 294 222 287 Z" fill="#07080a" opacity=".55" filter="url(#vkBlur4)"/>
<!-- front fascia / intake -->
<path d="M160 264 C202 257 254 256 294 260 C286 278 268 291 242 296 L194 297 C174 296 161 285 160 264 Z" fill="url(#vkIntake)" opacity=".9"/>
<path d="M162 292 C206 298 258 297 300 288 L292 300 L188 301 C174 300 165 297 162 292 Z" fill="#050607"/>
<path d="M168 284 C214 290 262 288 296 280" fill="none" stroke="#9fb4cc" stroke-opacity=".35" stroke-width="1.6"/>
<!-- rear bumper shade -->
<path d="M600 302 C628 302 644 292 650 268 C654 288 644 302 620 303 Z" fill="#0a0b0e" opacity=".5" filter="url(#vkBlur4)"/>
</g>

<!-- glasshouse -->
<path d="M366 195 C400 166 436 153 476 152 C516 152 548 166 576 192 C526 186 436 187 366 195 Z" fill="url(#vkGlass)"/>
<path d="M366 195 C400 166 436 153 460 152 L456 189 C422 189 392 192 366 195 Z" fill="url(#vkShield)"/>
<path d="M478 156 C514 157 542 169 564 190 C532 186 494 185 466 187 L470 157 Z" fill="url(#vkGlass)" opacity=".95"/>
<path d="M392 188 C414 168 436 158 456 155" fill="none" stroke="#dfe9f5" stroke-opacity=".5" stroke-width="3" filter="url(#vkBlur4)"/>
<path d="M486 163 C514 165 536 176 552 190" fill="none" stroke="#cfe0f2" stroke-opacity=".34" stroke-width="4" filter="url(#vkBlur4)"/>
<path d="M366 195 C400 166 436 153 476 152 C516 152 548 166 576 192" fill="none" stroke="#e8edf3" stroke-opacity=".75" stroke-width="1.8"/>
<path d="M526 158 L530 188" stroke="#0a0c10" stroke-width="5" stroke-opacity=".8"/>
<path d="M458 152 L456 189" stroke="#c9d1dc" stroke-width="2.4" stroke-opacity=".8"/>

<!-- mirror -->
<path d="M444 196 L462 192" stroke="#2a2f38" stroke-width="3.4" stroke-linecap="round"/>
<path d="M458 184 C472 182 480 187 479 194 C478 200 468 203 458 201 C452 196 452 188 458 184 Z" fill="url(#vkBody)" stroke="#20242c" stroke-width="1"/>
<path d="M462 188 C470 187 475 189 476 193" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.4"/>

<!-- door shut lines, handle, vent -->
<path d="M414 202 C410 238 410 270 414 300" fill="none" stroke="#1c2028" stroke-opacity=".45" stroke-width="1.6"/>
<path d="M540 204 C548 238 550 270 546 300" fill="none" stroke="#1c2028" stroke-opacity=".4" stroke-width="1.6"/>
<path d="M498 220 L524 218" stroke="#22262f" stroke-opacity=".65" stroke-width="3" stroke-linecap="round"/>
<path d="M498 218.4 L524 216.4" stroke="#eef2f7" stroke-opacity=".65" stroke-width="1.1" stroke-linecap="round"/>
<path d="M340 237 C356 234 372 234 384 237 C370 241 354 241 340 240 Z" fill="#14171d" opacity=".65"/>

<!-- full-width light bar + headlamp -->
<path d="M160 250 C224 241 292 239 344 243" fill="none" stroke="#bfe2ff" stroke-opacity=".9" stroke-width="5" stroke-linecap="round" filter="url(#vkGlow)"/>
<path d="M160 250 C224 241 292 239 344 243" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
<path d="M286 240 C312 240 332 241 346 243 C334 248 306 248 288 245 Z" fill="#eaf6ff"/>
<!-- rear light -->
<path d="M622 226 C636 228 646 232 650 238 C640 240 628 238 620 234 Z" fill="#ff4a3d" filter="url(#vkGlow)"/>

<!-- arch lips -->
<path d="M222 302 A50 50 0 0 1 322 302" fill="none" stroke="#e6ebf2" stroke-opacity=".5" stroke-width="2"/>
<path d="M500 302 A48 48 0 0 1 596 302" fill="none" stroke="#e6ebf2" stroke-opacity=".45" stroke-width="2"/>
<path d="M227 300 A45 45 0 0 1 317 300" fill="none" stroke="#0a0b0e" stroke-opacity=".7" stroke-width="3"/>
<path d="M505 300 A43 43 0 0 1 591 300" fill="none" stroke="#0a0b0e" stroke-opacity=".7" stroke-width="3"/>

<!-- floor light streak -->
<path d="M196 332 C330 342 480 342 618 330" fill="none" stroke="#cfe2f5" stroke-opacity=".16" stroke-width="3" filter="url(#vkBlur4)"/>
</svg></div>
<div class="foot">
<div class="stats">
<div class="stat"><b class="s0">580</b><i>km</i><span>Range</span></div>
<div class="stat"><b class="s1">2.4</b><i>s</i><span>0–100</span></div>
<div class="stat"><b class="s2">920</b><i>hp</i><span>Power</span></div>
</div>
<div class="modes"><button class="on">Drive</button><button>Track</button><button>Stealth</button></div>
<div class="dots"><i style="background:#dfe9f5"></i><i style="background:#7fa8d8"></i><i style="background:#23262e"></i></div>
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
