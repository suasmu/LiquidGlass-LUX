(() => {
  const tag='motion-atelier-site';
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
      root.innerHTML=`<style>:host{display:block;border-radius:calc(26*var(--u));overflow:hidden;width:100%;container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#16171a;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/800)}
*{box-sizing:border-box}
.stage{position:relative;width:100%;height:calc(500*var(--u));border-radius:calc(26*var(--u));clip-path:inset(0 round calc(26*var(--u)));background:#f5f3f0;overflow:hidden;user-select:none}
.site{position:absolute;inset:0;background:#f5f3f0;overflow:hidden;transition:background .55s,color .55s;
--tint:rgba(255,232,190,.95);--shade:#fff3d6;--shade-hi:#fffdf6;--shade-lo:#f3d9a4;--glow:.9;--bright:.9}

/* ---------- header (overlays both screens, cover position) ---------- */
.head{position:absolute;top:0;left:0;right:0;z-index:6;transition:background .55s,box-shadow .3s}
.head.scrolled{background:rgba(245,243,240,.92);backdrop-filter:blur(calc(10*var(--u)));box-shadow:0 calc(1*var(--u)) 0 rgba(60,50,30,.07)}
.nav{display:flex;align-items:center;height:calc(52*var(--u));padding:0 calc(54*var(--u));font-size:calc(10.5*var(--u));color:#8b877c;font-weight:550}
.nav b{color:#16171a;font-size:calc(14*var(--u));font-weight:760;letter-spacing:-.02em;margin-right:auto}
.nav span[data-go]{margin-left:calc(26*var(--u));cursor:pointer;transition:color .25s}
.nav span[data-go]:hover{color:#16171a}
.nav span.act{color:#16171a}
.nav .bag{margin-left:calc(222*var(--u));background:#eae7e0;border-radius:99px;padding:calc(6*var(--u)) calc(13*var(--u));color:#3c3a34;font-weight:600;font-variant-numeric:tabular-nums}

/* ---------- scroll screens: exactly one screen each ---------- */
.scroll{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;scroll-behavior:smooth;scrollbar-width:none;scroll-snap-type:y mandatory}
.scroll::-webkit-scrollbar{display:none}
.sec{position:relative;height:100%;scroll-snap-align:start;scroll-snap-stop:always;overflow:hidden}
.rv{opacity:0;transform:translateY(calc(16*var(--u)));transition:opacity .65s ease,transform .65s cubic-bezier(.22,.8,.3,1)}
.sec.in .rv{opacity:1;transform:none}
.sec.in .rv.d1{transition-delay:.08s}.sec.in .rv.d2{transition-delay:.16s}.sec.in .rv.d3{transition-delay:.24s}

/* ---------- hero, cover geometry (800x500 stage) ---------- */
.left{position:absolute;left:calc(54*var(--u));top:calc(152*var(--u));width:calc(258*var(--u))}
.left h2{font-size:calc(45*var(--u));line-height:1.04;font-weight:660;letter-spacing:-.038em;margin:0;white-space:nowrap}
.left p{font-size:calc(12.5*var(--u));color:#7d7a70;margin:calc(10*var(--u)) 0 0;font-weight:500}
.rule{height:1px;background:rgba(60,55,40,.12);margin:calc(22*var(--u)) 0 calc(13*var(--u));width:calc(204*var(--u))}
.chips{display:flex;width:calc(204*var(--u));height:calc(24*var(--u));background:#eae7e0;border-radius:99px;padding:calc(3*var(--u))}
.chips button{flex:1;border:0;background:transparent;font:inherit;font-size:calc(9.5*var(--u));font-weight:600;color:#8b877c;border-radius:99px;cursor:pointer;transition:all .25s;padding:0}
.chips button.on{background:#fff;color:#16171a;box-shadow:0 calc(2*var(--u)) calc(7*var(--u)) rgba(60,50,30,.18)}
.sliderow{display:flex;align-items:center;gap:calc(14*var(--u));margin-top:calc(11*var(--u))}
.sliderwrap{position:relative;width:calc(204*var(--u));flex:none}
.sliderwrap .sun{position:absolute;left:calc(9*var(--u));top:50%;transform:translateY(-50%);font-size:calc(10*var(--u));color:#fff;pointer-events:none;z-index:1;line-height:1}
.sliderow input{width:100%;display:block;-webkit-appearance:none;appearance:none;height:calc(24*var(--u));border-radius:99px;background:linear-gradient(90deg,#16171a 90%,#eae7e0 90%);outline:none;cursor:pointer;margin:0}
.sliderow input::-webkit-slider-thumb{-webkit-appearance:none;width:calc(3*var(--u));height:calc(11*var(--u));border-radius:99px;background:#fff;box-shadow:0 0 calc(4*var(--u)) rgba(0,0,0,.35)}
.sliderow input::-moz-range-thumb{width:calc(3*var(--u));height:calc(11*var(--u));border:0;border-radius:99px;background:#fff}
.pctv{font-size:calc(11.5*var(--u));font-weight:700;font-variant-numeric:tabular-nums}
.buyrow{display:flex;align-items:center;gap:calc(16*var(--u));margin-top:calc(18*var(--u))}
.buy{border:0;background:#16171a;color:#fff;font:inherit;font-size:calc(11*var(--u));font-weight:650;border-radius:99px;height:calc(34*var(--u));padding:0 calc(23*var(--u));cursor:pointer;transition:transform .18s,background .55s,color .55s}
.buy:active{transform:scale(.95)}
.price{font-size:calc(12*var(--u));font-weight:550;color:#7d7a70}

/* ---------- lamp card ---------- */
.right{position:absolute;left:calc(366*var(--u));top:calc(78*var(--u));width:calc(381*var(--u));height:calc(388*var(--u));border-radius:calc(16*var(--u));overflow:hidden;
background:
 radial-gradient(ellipse calc(300*var(--u)) calc(260*var(--u)) at 50% 38%,rgba(255,236,200,.34),rgba(255,236,200,0) 70%),
 linear-gradient(180deg,#f8f4ec 0%,#f5f0e6 55%,#f1ebdf 100%);
border:1px solid rgba(90,80,55,.10);box-shadow:inset 0 1px 0 rgba(255,255,255,.7);transition:background .55s}
.right::after{content:'';position:absolute;left:0;right:0;bottom:0;height:calc(90*var(--u));background:linear-gradient(180deg,rgba(255,255,255,0),rgba(214,200,170,.16));pointer-events:none}
.glow{position:absolute;left:50%;top:calc(108*var(--u));width:calc(360*var(--u));height:calc(320*var(--u));transform:translate(-50%,-50%);border-radius:50%;
background:radial-gradient(ellipse at center,var(--tint) 0%,rgba(255,230,185,.38) 38%,rgba(255,230,185,0) 68%);opacity:calc(var(--glow)*.55);transition:opacity .35s;pointer-events:none}
.floor{position:absolute;left:50%;top:calc(330*var(--u));transform:translateX(-50%);width:calc(176*var(--u));height:calc(26*var(--u));border-radius:50%;
background:radial-gradient(ellipse at center,rgba(96,78,48,.34) 0%,rgba(96,78,48,.16) 45%,rgba(96,78,48,0) 72%);filter:blur(calc(2*var(--u)))}
.floor::after{content:'';position:absolute;left:50%;top:calc(2*var(--u));transform:translateX(-50%);width:calc(104*var(--u));height:calc(13*var(--u));border-radius:50%;
background:radial-gradient(ellipse at center,rgba(70,58,38,.38),rgba(70,58,38,0) 70%)}
.lamp{position:absolute;left:50%;top:calc(53*var(--u));transform:translateX(-50%);display:flex;flex-direction:column;align-items:center}
.shade{position:relative;z-index:2;width:calc(166*var(--u));height:calc(112*var(--u));
border-radius:calc(78*var(--u)) calc(78*var(--u)) calc(15*var(--u)) calc(15*var(--u))/calc(64*var(--u)) calc(64*var(--u)) calc(12*var(--u)) calc(12*var(--u));
background:
 radial-gradient(ellipse 58% 48% at 50% 84%,rgba(255,255,250,.92) 0%,rgba(255,248,226,.62) 42%,rgba(255,248,226,0) 72%),
 radial-gradient(ellipse 72% 56% at 36% 10%,rgba(255,255,255,.42) 0%,rgba(255,255,255,0) 55%),
 radial-gradient(ellipse 120% 90% at 50% 30%,var(--shade-hi) 0%,var(--shade) 52%,var(--shade-lo) 100%);
box-shadow:
 0 calc(18*var(--u)) calc(42*var(--u)) rgba(243,196,106,calc(var(--glow)*.34)),
 0 calc(4*var(--u)) calc(14*var(--u)) rgba(243,196,106,calc(var(--glow)*.35)),
 inset 0 calc(-16*var(--u)) calc(24*var(--u)) rgba(255,196,102,calc(.12 + var(--glow)*.38)),
 inset calc(16*var(--u)) 0 calc(28*var(--u)) rgba(255,255,255,.55),
 inset calc(-18*var(--u)) 0 calc(30*var(--u)) rgba(222,176,102,.28),
 inset 0 calc(10*var(--u)) calc(20*var(--u)) rgba(255,255,255,.8);
filter:brightness(calc(.84 + var(--bright)*.26));transition:filter .35s}
.shade::before{content:'';position:absolute;left:16%;top:7%;width:34%;height:44%;border-radius:50%;transform:rotate(-18deg);
background:radial-gradient(ellipse at center,rgba(255,255,255,.55),rgba(255,255,255,0) 68%);filter:blur(calc(6*var(--u)))}
.shade::after{content:'';position:absolute;left:9%;right:9%;bottom:3%;height:26%;border-radius:50%;
background:radial-gradient(ellipse at center,rgba(255,255,250,.95),rgba(255,244,214,0) 70%);filter:blur(calc(4*var(--u)));opacity:calc(.25 + var(--glow)*.75)}
.collar{position:relative;z-index:3;width:calc(88*var(--u));height:calc(3*var(--u));margin-top:calc(-1*var(--u));
background:linear-gradient(90deg,#7c7f85,#c4c6c9 30%,#e6e7e8 48%,#b4b6ba 72%,#6e7177);
box-shadow:0 calc(2*var(--u)) calc(4*var(--u)) rgba(60,50,30,.28)}
.stem{position:relative;width:calc(88*var(--u));height:calc(159*var(--u));
border-radius:calc(3*var(--u)) calc(3*var(--u)) calc(12*var(--u)) calc(12*var(--u))/calc(3*var(--u)) calc(3*var(--u)) calc(9*var(--u)) calc(9*var(--u));
background:
 linear-gradient(180deg,rgba(255,226,172,calc(var(--glow)*.3)) 0%,rgba(255,226,172,0) 14%,rgba(0,0,0,0) 76%,rgba(0,0,0,.20) 100%),
 repeating-linear-gradient(90deg,rgba(255,255,255,.03) 0 1px,rgba(20,22,26,.022) 1px 2px,rgba(255,255,255,0) 2px 3px),
 linear-gradient(90deg,#83868c 0%,#a2a5aa 7%,#c6c8cb 18%,#e9eaeb 31%,#f4f4f5 38%,#dedfe1 50%,#c9cbce 64%,#a8abb0 82%,#878a90 94%,#6f7278 100%);
box-shadow:inset 0 calc(8*var(--u)) calc(12*var(--u)) rgba(40,36,28,.14),inset calc(5*var(--u)) 0 calc(11*var(--u)) rgba(0,0,0,.10),inset calc(-5*var(--u)) 0 calc(11*var(--u)) rgba(0,0,0,.13)}
.stem::before{content:'';position:absolute;left:27%;top:2%;bottom:4%;width:15%;border-radius:99px;
background:linear-gradient(180deg,rgba(255,255,255,.5),rgba(255,255,255,.18) 60%,rgba(255,255,255,.05));filter:blur(calc(5*var(--u)))}
.stem::after{content:'';position:absolute;left:1%;right:1%;bottom:calc(-1*var(--u));height:calc(7*var(--u));border-radius:50%;
background:radial-gradient(ellipse at 50% 30%,#c9cbce 0%,#b4b6ba 48%,#83868c 82%,#5f6268 100%);
box-shadow:inset 0 calc(-3*var(--u)) calc(5*var(--u)) rgba(0,0,0,.30)}
.klabel{position:absolute;right:calc(15*var(--u));bottom:calc(12*var(--u));font-size:calc(9.5*var(--u));color:#a39a86;font-weight:600;z-index:2}

.lamp-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 68%;
filter:brightness(calc(.78 + var(--bright)*.3)) var(--tf,saturate(1.02));transition:filter .45s}
.right .glow{z-index:2}
.mini-img{position:relative;z-index:1;height:calc(140*var(--u));width:calc(118*var(--u));object-fit:cover;object-position:50% 40%;border-radius:calc(14*var(--u));margin-bottom:calc(6*var(--u));
filter:brightness(calc(.82 + var(--bright,.9)*.24)) var(--tf,saturate(1.02));transition:filter .45s}
.site[data-mode="Warm"]{--tf:sepia(.38) saturate(1.12)}
.site[data-mode="Cool"]{--tf:hue-rotate(-16deg) saturate(.72) brightness(1.05)}
.site[data-mode="Off"]{--tf:grayscale(.45) brightness(.82)}
.site.night .lamp-img{filter:brightness(calc(.42 + var(--bright)*.5)) var(--tf,saturate(1.05))}
.site.night .mini-img{filter:brightness(calc(.5 + var(--bright,.9)*.45)) var(--tf,saturate(1.05))}
/* ---------- objects screen ---------- */
.objects{padding:calc(68*var(--u)) calc(54*var(--u)) calc(22*var(--u));display:flex;flex-direction:column}
.obj-head{display:flex;align-items:center;margin-bottom:calc(15*var(--u))}
.obj-head h3{font-size:calc(30*var(--u));font-weight:720;letter-spacing:-.032em;margin:0}
.obj-head p{font-size:calc(12*var(--u));color:#8b877c;margin:calc(5*var(--u)) 0 0}
.night-toggle{margin-left:auto;display:flex;align-items:center;gap:calc(9*var(--u));font-size:calc(12*var(--u));font-weight:650;color:#8b877c}
.sw{width:calc(46*var(--u));height:calc(27*var(--u));border-radius:99px;border:1px solid #e0dbcd;background:#efead9;position:relative;cursor:pointer;padding:0;transition:background .35s,border-color .35s;flex:none}
.sw i{position:absolute;top:calc(2*var(--u));left:calc(2*var(--u));width:calc(21*var(--u));height:calc(21*var(--u));border-radius:50%;background:#fff;box-shadow:0 calc(2*var(--u)) calc(7*var(--u)) rgba(60,50,30,.28);transition:transform .35s cubic-bezier(.3,1.4,.4,1);display:grid;place-items:center;font-size:calc(11*var(--u));font-style:normal;color:#c9a24d}
.sw.on{background:#23242e;border-color:#23242e}
.sw.on i{transform:translateX(calc(19*var(--u)));color:#f5d78e}
.obj-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(16*var(--u))}
.obj{background:linear-gradient(175deg,#fdfbf6,#f7f1e3);border:1px solid rgba(90,80,55,.09);border-radius:calc(18*var(--u));padding:calc(15*var(--u)) calc(16*var(--u)) calc(14*var(--u));transition:background .55s,border-color .55s,transform .3s}
.obj:hover{transform:translateY(calc(-3*var(--u)))}
.obj-stage{position:relative;height:calc(148*var(--u));display:flex;align-items:flex-end;justify-content:center}
.obj-glow{position:absolute;left:50%;top:42%;width:calc(190*var(--u));height:calc(170*var(--u));transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(ellipse,var(--tint),transparent 66%);opacity:calc(.15 + var(--glow,.6)*.7);transition:opacity .3s;pointer-events:none}
.plinth{position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:calc(118*var(--u));height:calc(11*var(--u));border-radius:calc(3*var(--u));background:linear-gradient(180deg,#eae3d0,#d6cbb0);box-shadow:0 calc(9*var(--u)) calc(18*var(--u)) rgba(120,95,40,.20)}
.mini-lamp{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;margin-bottom:calc(9*var(--u))}
.mini-shade{position:relative;width:calc(86*var(--u));height:calc(58*var(--u));z-index:2;
border-radius:calc(43*var(--u)) calc(43*var(--u)) calc(11*var(--u)) calc(11*var(--u))/calc(42*var(--u)) calc(42*var(--u)) calc(9*var(--u)) calc(9*var(--u));
background:
 radial-gradient(ellipse 62% 52% at 50% 82%,rgba(255,255,252,.98),rgba(255,250,232,0) 72%),
 radial-gradient(ellipse 78% 62% at 36% 12%,rgba(255,255,255,.95),rgba(255,255,255,0) 55%),
 radial-gradient(ellipse 120% 90% at 50% 30%,var(--shade-hi),var(--shade) 52%,var(--shade-lo));
box-shadow:0 calc(12*var(--u)) calc(28*var(--u)) rgba(243,196,106,calc(var(--glow)*.5)),inset 0 calc(-9*var(--u)) calc(14*var(--u)) rgba(255,196,102,calc(.12 + var(--glow)*.38)),inset calc(8*var(--u)) 0 calc(14*var(--u)) rgba(255,255,255,.55),inset calc(-9*var(--u)) 0 calc(15*var(--u)) rgba(222,176,102,.28);
filter:brightness(calc(.84 + var(--bright)*.26))}
.mini-stem{position:relative;width:calc(46*var(--u));height:calc(76*var(--u));margin-top:calc(-1*var(--u));
border-radius:calc(2*var(--u)) calc(2*var(--u)) calc(7*var(--u)) calc(7*var(--u))/calc(2*var(--u)) calc(2*var(--u)) calc(5*var(--u)) calc(5*var(--u));
background:
 linear-gradient(180deg,rgba(255,226,172,calc(var(--glow)*.5)),rgba(255,226,172,0) 18%,rgba(0,0,0,0) 76%,rgba(0,0,0,.2)),
 repeating-linear-gradient(90deg,rgba(255,255,255,.055) 0 1px,rgba(20,22,26,.045) 1px 2px,rgba(255,255,255,0) 2px 3px),
 linear-gradient(90deg,#5d6066,#b4b6ba 18%,#f2f2f3 38%,#bcbec1 64%,#4e5157);
box-shadow:inset 0 calc(6*var(--u)) calc(8*var(--u)) rgba(40,36,28,.3)}
.mini-stem::after{content:'';position:absolute;left:1%;right:1%;bottom:calc(-1*var(--u));height:calc(7*var(--u));border-radius:50%;
background:radial-gradient(ellipse at 50% 32%,#e8e9ea,#777a80 82%,#54575d)}
.vessel{position:relative;z-index:1;margin-bottom:calc(9*var(--u));display:flex;flex-direction:column;align-items:center}
.vessel .neck{width:calc(30*var(--u));height:calc(24*var(--u));border-radius:calc(7*var(--u)) calc(7*var(--u)) 0 0;background:linear-gradient(90deg,#a8946f,#e9dfc6 38%,#f4ecd8 48%,#c9b992 75%,#9c855c);box-shadow:inset 0 calc(4*var(--u)) calc(6*var(--u)) rgba(110,88,45,.3)}
.vessel .belly{width:calc(88*var(--u));height:calc(102*var(--u));margin-top:calc(-2*var(--u));border-radius:48% 52% 46% 54%/58% 60% 40% 42%;
background:radial-gradient(ellipse at 34% 24%,#f7efdb,#e2d3ae 42%,#c3ab7c 78%,#a0875a);
box-shadow:inset calc(-13*var(--u)) calc(-14*var(--u)) calc(24*var(--u)) rgba(110,88,45,.38),inset calc(10*var(--u)) calc(8*var(--u)) calc(20*var(--u)) rgba(255,255,255,.5),0 calc(14*var(--u)) calc(24*var(--u)) rgba(120,95,40,.24)}
.arc-obj{position:relative;z-index:1;margin-bottom:calc(9*var(--u));width:calc(116*var(--u));height:calc(126*var(--u))}
.arc-obj .arc{position:absolute;left:50%;bottom:0;width:calc(106*var(--u));height:calc(106*var(--u));transform:translateX(-50%);border-radius:50%;border:calc(15*var(--u)) solid #34353e;border-bottom-color:transparent;box-shadow:inset 0 0 0 1px rgba(255,255,255,.10),0 calc(10*var(--u)) calc(20*var(--u)) rgba(40,40,50,.18)}
.arc-obj .orb{position:absolute;left:50%;top:calc(4*var(--u));transform:translateX(-50%);width:calc(42*var(--u));height:calc(42*var(--u));border-radius:50%;
background:radial-gradient(circle at 34% 28%,#fffef8,var(--shade) 55%,var(--shade-lo));
box-shadow:0 0 calc(34*var(--u)) rgba(245,205,120,calc(.2 + var(--glow,.6)*.6)),inset calc(-6*var(--u)) calc(-8*var(--u)) calc(14*var(--u)) rgba(222,176,102,.35);
filter:brightness(calc(.84 + var(--bright)*.26))}
.obj h4{margin:calc(12*var(--u)) 0 calc(2*var(--u));font-size:calc(15*var(--u));font-weight:720;letter-spacing:-.01em}
.obj small{font-size:calc(11.5*var(--u));color:#8b877c}
.obj-row{display:flex;align-items:center;margin-top:calc(10*var(--u))}
.obj-row b{font-size:calc(14*var(--u))}
.obj-add{margin-left:auto;border:1px solid #e6e1d2;background:#fff;font:inherit;font-size:calc(12*var(--u));font-weight:650;color:#16171a;border-radius:99px;padding:calc(6*var(--u)) calc(15*var(--u));cursor:pointer;transition:all .25s}
.obj-add:hover{background:#16171a;color:#fff}
.obj-add.added{background:#16171a;color:#fff;border-color:#16171a}
.lightbar{margin-top:calc(16*var(--u));display:flex;align-items:center;gap:calc(16*var(--u));background:#fff;border:1px solid rgba(90,80,55,.09);border-radius:calc(16*var(--u));padding:calc(11*var(--u)) calc(16*var(--u));transition:background .55s,border-color .55s}
.lightbar .lab{font-size:calc(11*var(--u));font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:#8b877c;flex:none}
.kseg{display:flex;gap:calc(4*var(--u));background:#f2efe7;border-radius:99px;padding:calc(4*var(--u));flex:none;transition:background .55s}
.kseg button{border:0;background:transparent;font:inherit;font-size:calc(12*var(--u));font-weight:650;color:#8b877c;border-radius:99px;padding:calc(6*var(--u)) calc(13*var(--u));cursor:pointer;transition:all .25s;font-variant-numeric:tabular-nums}
.kseg button.on{background:#16171a;color:#fff}
.lightbar input{flex:1;-webkit-appearance:none;appearance:none;height:calc(22*var(--u));border-radius:99px;background:linear-gradient(90deg,#16171a 90%,#eae7e0 90%);outline:none;cursor:pointer;min-width:0;margin:0}
.lightbar input::-webkit-slider-thumb{-webkit-appearance:none;width:calc(20*var(--u));height:calc(20*var(--u));border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.25);border:1px solid rgba(0,0,0,.08)}
.lightbar input::-moz-range-thumb{width:calc(20*var(--u));height:calc(20*var(--u));border:1px solid rgba(0,0,0,.08);border-radius:50%;background:#fff}
.kread{font-size:calc(12.5*var(--u));font-weight:700;font-variant-numeric:tabular-nums;flex:none;min-width:calc(96*var(--u));text-align:right}

/* ---------- night ---------- */
.site.night{background:#14151c;color:#f2efe6}
.site.night .head.scrolled{background:rgba(20,21,28,.92);box-shadow:0 calc(1*var(--u)) 0 rgba(255,255,255,.07)}
.site.night .nav{color:#8f8b7c}.site.night .nav b{color:#f2efe6}
.site.night .nav span[data-go]:hover,.site.night .nav span.act{color:#f2efe6}
.site.night .nav .bag{background:#26272f;color:#e8e4d8}
.site.night .left p,.site.night .price,.site.night .obj-head p,.site.night .obj small{color:#8f8b7c}
.site.night .rule{background:rgba(255,255,255,.12)}
.site.night .chips{background:#26272f}
.site.night .chips button{color:#a49f8e}
.site.night .chips button.on{background:#f2efe6;color:#14151c}
.site.night .buy{background:#f2efe6;color:#14151c}
.site.night .right{background:radial-gradient(ellipse calc(300*var(--u)) calc(260*var(--u)) at 50% 38%,rgba(255,226,172,.20),rgba(255,226,172,0) 70%),linear-gradient(180deg,#1d1a24,#241d16);border-color:rgba(255,255,255,.08)}
.site.night .obj{background:linear-gradient(175deg,#1e1f28,#1a181f);border-color:rgba(255,255,255,.07)}
.site.night .plinth{background:linear-gradient(180deg,#33323e,#26252f)}
.site.night .obj-add{background:#26272f;border-color:rgba(255,255,255,.12);color:#f2efe6}
.site.night .obj-add:hover,.site.night .obj-add.added{background:#f2efe6;color:#14151c}
.site.night .lightbar{background:#1e1f28;border-color:rgba(255,255,255,.07)}
.site.night .kseg{background:#14151c}
.site.night .kseg button{color:#8f8b7c}
.site.night .kseg button.on{background:#f2efe6;color:#14151c}
.site.night .night-toggle{color:#a49f8e}
@media(prefers-reduced-motion:reduce){.scroll{scroll-behavior:auto}.rv{transition:none;opacity:1;transform:none}}
</style><div class="stage"><div class="site">
<div class="head"><div class="nav"><b>atelier.</b><span data-go="0">Lamp 01</span><span data-go="1">Objects</span><span class="bag">Bag ( 0 )</span></div></div>
<div class="scroll"><section class="sec" data-sec="0">
<div class="left"><h2>Quiet Light.</h2><p>Opal glass, milled aluminum.</p>
<div class="rule"></div>
<div class="chips"><button>Warm</button><button class="on">Natural</button><button>Cool</button><button>Off</button></div>
<div class="sliderow"><div class="sliderwrap"><span class="sun">&#9728;</span><input type="range" min="0" max="100" value="90" aria-label="Brightness"></div><span class="pctv">90%</span></div>
<div class="buyrow"><button class="buy">Add to Bag</button><span class="price">$640</span></div>
</div>
<div class="right"><img class="lamp-img" src="/mose/media/atelier-lamp.webp" alt="" draggable="false"><div class="glow"></div><span class="klabel">3600K</span>
</div></section>
<section class="sec objects" data-sec="1">
<div class="obj-head rv"><div><h3>Objects</h3><p>Three sculptural pieces, one quiet light.</p></div>
<div class="night-toggle"><span>Night</span><button class="sw" role="switch" aria-checked="false" aria-label="Night mode"><i>&#9790;</i></button></div></div>
<div class="obj-grid">
<div class="obj rv d1"><div class="obj-stage"><div class="obj-glow"></div><img class="mini-img" src="/mose/media/atelier-lamp.webp" alt="" draggable="false"><div class="plinth"></div></div>
<h4>Lamp 01</h4><small>Opal glass dome</small><div class="obj-row"><b>$640</b><button class="obj-add" data-name="Lamp 01">Add</button></div></div>
<div class="obj rv d2"><div class="obj-stage"><div class="vessel"><div class="neck"></div><div class="belly"></div></div><div class="plinth"></div></div>
<h4>Vessel 02</h4><small>Cast stone, hand-finished</small><div class="obj-row"><b>$380</b><button class="obj-add" data-name="Vessel 02">Add</button></div></div>
<div class="obj rv d3"><div class="obj-stage"><div class="obj-glow"></div><div class="arc-obj"><div class="arc"></div><div class="orb"></div></div><div class="plinth"></div></div>
<h4>Arc 03</h4><small>Blackened steel, lit orb</small><div class="obj-row"><b>$520</b><button class="obj-add" data-name="Arc 03">Add</button></div></div>
</div>
<div class="lightbar rv d2"><span class="lab">Light</span>
<div class="kseg"><button data-mode="Warm">2700K</button><button class="on" data-mode="Natural">3600K</button><button data-mode="Cool">5600K</button></div>
<input class="range2" type="range" min="0" max="100" value="90" aria-label="Brightness">
<span class="kread">3600K &middot; 90%</span></div>
</section>
</div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const site=q('.site'),range=q('.sliderow input');
const tints={
 Warm:{tint:'rgba(255,206,140,.95)',hi:'#fff8ea',mid:'#ffe9bf',lo:'#eebd7d'},
 Natural:{tint:'rgba(255,232,190,.95)',hi:'#fffaf0',mid:'#ffedc8',lo:'#eec98f'},
 Cool:{tint:'rgba(198,226,255,.92)',hi:'#ffffff',mid:'#eaf4ff',lo:'#bcd6f2'},
 Off:{tint:'rgba(200,200,200,0)',hi:'#f4f1ea',mid:'#e9e5db',lo:'#cfc9ba'}};
let mode='Natural';
const render=()=>{const v=+range.value,t=tints[mode];
 q('.pctv').textContent=v+'%';
 range.style.background=`linear-gradient(90deg,#16171a ${v}%,#eae7e0 ${v}%)`;
 site.dataset.mode=mode;site.style.setProperty('--tint',t.tint);
 site.style.setProperty('--shade-hi',t.hi);
 site.style.setProperty('--shade',t.mid);
 site.style.setProperty('--shade-lo',t.lo);
 site.style.setProperty('--bright',mode==='Off'?0:v/100);
 site.style.setProperty('--glow',mode==='Off'?0:(.15+v/100*.85));
 const kl=q('.klabel');if(kl)kl.textContent=mode==='Off'?'Off':({Warm:2700,Natural:3600,Cool:5600}[mode])+'K';};
render();
this.on(range,'input',()=>{render();this.emit({value:+range.value,label:'brightness'});});
qa('.chips button').forEach(b=>this.on(b,'click',()=>{
 qa('.chips button').forEach(x=>x.classList.toggle('on',x===b));
 mode=b.textContent;render();this.emit({value:mode,label:'kelvin'});}));
this.on(q('.buy'),'click',e=>{e.currentTarget.textContent='Added ✓';
 addBag();
 this.emit({value:'Lamp 01',label:'bag'});});

const scroller=q('.scroll'),head=q('.head');
const secs=qa('.sec'),navGo=qa('.nav span[data-go]');
const secNames=['Lamp 01','Objects'];
const goTo=i=>{scroller.scrollTo({top:secs[i].offsetTop,behavior:'smooth'});};
navGo.forEach(sp=>this.on(sp,'click',()=>{goTo(+sp.dataset.go);this.emit({value:secNames[+sp.dataset.go],label:'section'});}));
this.on(scroller,'scroll',()=>{
 head.classList.toggle('scrolled',scroller.scrollTop>8);
 let cur=0;secs.forEach((sec,i)=>{if(sec.offsetTop<=scroller.scrollTop+scroller.clientHeight*.45)cur=i;});
 navGo.forEach(sp=>sp.classList.toggle('act',+sp.dataset.go===cur));
},{passive:true});
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');}),{root:scroller,threshold:.18});
 secs.forEach(sec=>io.observe(sec));this._cl.push(()=>io.disconnect());
}else secs.forEach(sec=>sec.classList.add('in'));
let bag=0;
function addBag(){bag++;q('.nav .bag').textContent='Bag ( '+bag+' )';}
qa('.obj-add').forEach(b=>this.on(b,'click',()=>{
 if(b.classList.contains('added'))return;
 b.classList.add('added');b.textContent='Added ✓';addBag();
 this.emit({value:b.dataset.name,label:'bag'});}));
const kelvin={Warm:2700,Natural:3600,Cool:5600,Off:0};
const range2=q('.range2'),kread=q('.kread'),kbtns=qa('.kseg button');
const syncLight=()=>{const v=+range.value;
 range2.value=v;
 range2.style.background='linear-gradient(90deg,#16171a '+v+'%,#eae7e0 '+v+'%)';
 kread.textContent=(mode==='Off'?'Off':kelvin[mode]+'K')+' \u00b7 '+v+'%';
 kbtns.forEach(b=>b.classList.toggle('on',b.dataset.mode===mode));};
syncLight();
this.on(range,'input',syncLight);
qa('.chips button').forEach(b=>this.on(b,'click',syncLight));
kbtns.forEach(b=>this.on(b,'click',()=>{
 const chip=qa('.chips button').find(c=>c.textContent===b.dataset.mode);
 if(chip)chip.click();}));
this.on(range2,'input',()=>{range.value=range2.value;range.dispatchEvent(new Event('input'));});
const nightSw=q('.sw');
this.on(nightSw,'click',()=>{
 const on=site.classList.toggle('night');
 nightSw.classList.toggle('on',on);
 nightSw.setAttribute('aria-checked',String(on));
 this.emit({value:on?'night':'day',label:'night-mode'});});

    }
  }
  customElements.define(tag,El);
})();
