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
      root.innerHTML=`<style>:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181d;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#f6f4f2;overflow:hidden;user-select:none}
.pill{background:#fff;border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(14*var(--u)) calc(36*var(--u)) rgba(35,45,90,.13),0 calc(2*var(--u)) calc(8*var(--u)) rgba(35,45,90,.07),inset 0 1px 0 #fff}

.site{position:absolute;inset:0;border-radius:calc(24*var(--u));background:#f6f4f2;overflow:hidden;display:flex;flex-direction:column;transition:background .55s,color .55s,border-color .55s}
.chrome{display:flex;align-items:center;padding:calc(11*var(--u)) calc(16*var(--u));border-bottom:1px solid #f0ede4}
.chrome i{width:calc(10*var(--u));height:calc(10*var(--u));border-radius:50%;background:#e3e0d5;display:block;margin-right:calc(7*var(--u))}
.url{margin:0 auto;background:#f4f1e8;border-radius:99px;padding:calc(5*var(--u)) calc(26*var(--u));font-size:calc(12.5*var(--u));color:#8a8574;font-weight:550}
.nav{display:flex;align-items:center;padding:calc(16*var(--u)) calc(30*var(--u)) calc(8*var(--u));font-size:calc(11.5*var(--u));color:#8a8574;font-weight:550}
.nav b{color:#17181d;font-size:calc(13*var(--u));margin-right:auto}
.nav .bag{margin-left:calc(26*var(--u));background:#eceae4;border-radius:99px;padding:calc(4*var(--u)) calc(11*var(--u));color:#6b675c}
.nav span{margin-left:calc(22*var(--u));cursor:pointer}
.body{height:100%;display:flex;min-height:0}
.left{width:47%;padding:calc(20*var(--u)) calc(10*var(--u)) calc(24*var(--u)) calc(42*var(--u));display:flex;flex-direction:column;justify-content:center}
.left h2{font-size:calc(35*var(--u));font-weight:780;letter-spacing:-.03em;margin:0}
.left p{font-size:calc(13*var(--u));color:#9a9584;margin:calc(8*var(--u)) 0 calc(24*var(--u))}
.chips{display:flex;gap:calc(3*var(--u));margin-bottom:calc(14*var(--u));background:#eceae3;border-radius:99px;padding:calc(4*var(--u));width:fit-content}
.chips button{border:0;background:transparent;font:inherit;font-size:calc(11.5*var(--u));font-weight:600;color:#8a8574;border-radius:99px;padding:calc(5*var(--u)) calc(13*var(--u));cursor:pointer;transition:all .25s}
.chips button.on{background:#fff;color:#17181d;box-shadow:0 calc(3*var(--u)) calc(9*var(--u)) rgba(60,50,30,.16)}
.sliderow{display:flex;align-items:center;gap:calc(12*var(--u));margin-bottom:calc(24*var(--u))}
.sliderow input{flex:1;-webkit-appearance:none;appearance:none;height:calc(22*var(--u));border-radius:99px;background:linear-gradient(90deg,#17181d 90%,#ece8db 90%);outline:none;cursor:pointer}
.sliderow input::-webkit-slider-thumb{-webkit-appearance:none;width:calc(20*var(--u));height:calc(20*var(--u));border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.25);border:1px solid rgba(0,0,0,.08)}
.pctv{font-size:calc(12.5*var(--u));font-weight:700;font-variant-numeric:tabular-nums}
.buyrow{display:flex;align-items:center;gap:calc(14*var(--u))}
.buy{border:0;background:#17181d;color:#fff;font:inherit;font-size:calc(13.5*var(--u));font-weight:650;border-radius:99px;padding:calc(11*var(--u)) calc(24*var(--u));cursor:pointer;transition:transform .18s,background .55s,color .55s}
.buy:active{transform:scale(.95)}
.price{font-size:calc(13.5*var(--u));font-weight:650;color:#8a8574}
.right{flex:1;position:relative;background:linear-gradient(170deg,#f3efe6,#efe9dc);margin:calc(10*var(--u)) calc(30*var(--u)) calc(26*var(--u)) calc(6*var(--u));border-radius:calc(16*var(--u));overflow:hidden}
.glow{position:absolute;left:50%;top:34%;width:calc(250*var(--u));height:calc(250*var(--u));transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(255,214,150,.95),rgba(255,214,150,0) 65%);transition:opacity .3s}
.lamp{position:absolute;left:50%;bottom:calc(30*var(--u));transform:translateX(-50%);display:flex;flex-direction:column;align-items:center}
.shade{width:calc(118*var(--u));height:calc(82*var(--u));border-radius:calc(59*var(--u)) calc(59*var(--u)) calc(26*var(--u)) calc(26*var(--u));background:radial-gradient(ellipse at 50% 88%,#fffdf4,#ffedb8 55%,#f5d78e);box-shadow:0 calc(14*var(--u)) calc(34*var(--u)) rgba(240,190,90,.55),inset 0 calc(-10*var(--u)) calc(18*var(--u)) rgba(255,255,255,.9);position:relative;z-index:2}
.stem{width:calc(46*var(--u));height:calc(104*var(--u));margin-top:calc(-6*var(--u));border-radius:calc(10*var(--u));background:linear-gradient(90deg,#8f939c,#e8eaee 32%,#c3c7cf 58%,#7d818a);box-shadow:inset 0 calc(-14*var(--u)) calc(18*var(--u)) rgba(0,0,0,.18)}
.base{width:calc(86*var(--u));height:calc(14*var(--u));border-radius:50%;background:radial-gradient(ellipse,#b9bec8,#7d818a);margin-top:calc(-4*var(--u))}
.klabel{position:absolute;right:calc(14*var(--u));bottom:calc(10*var(--u));font-size:calc(10*var(--u));color:#a39a86;font-weight:600}
.floor{position:absolute;left:50%;bottom:calc(18*var(--u));transform:translateX(-50%);width:calc(180*var(--u));height:calc(22*var(--u));border-radius:50%;background:radial-gradient(ellipse,rgba(160,120,50,.28),transparent 70%)}

.head{flex:none;position:relative;z-index:6;transition:background .55s,box-shadow .3s}
.head.scrolled{background:#fdfcf9;box-shadow:0 calc(10*var(--u)) calc(24*var(--u)) rgba(60,50,30,.10)}
.scroll{flex:1;min-height:0;position:relative;overflow-y:auto;overflow-x:hidden;scroll-behavior:smooth;scrollbar-width:none}
.scroll::-webkit-scrollbar{display:none}
.nav span.act{color:#17181d}
.sec{position:relative}
.rv{opacity:0;transform:translateY(calc(16*var(--u)));transition:opacity .65s ease,transform .65s cubic-bezier(.22,.8,.3,1)}
.sec.in .rv{opacity:1;transform:none}
.sec.in .rv.d1{transition-delay:.08s}.sec.in .rv.d2{transition-delay:.16s}.sec.in .rv.d3{transition-delay:.24s}
.objects{min-height:100%;padding:calc(20*var(--u)) calc(34*var(--u)) calc(22*var(--u));display:flex;flex-direction:column}
.obj-head{display:flex;align-items:flex-end;margin-bottom:calc(12*var(--u))}
.obj-head h3{font-size:calc(27*var(--u));font-weight:780;letter-spacing:-.03em;margin:0}
.obj-head p{font-size:calc(12.5*var(--u));color:#9a9584;margin:calc(5*var(--u)) 0 0}
.night-toggle{margin-left:auto;display:flex;align-items:center;gap:calc(9*var(--u));font-size:calc(12.5*var(--u));font-weight:650;color:#8a8574}
.sw{width:calc(46*var(--u));height:calc(27*var(--u));border-radius:99px;border:1px solid #e3ddcb;background:#f1ecdd;position:relative;cursor:pointer;padding:0;transition:background .35s,border-color .35s;flex:none}
.sw i{position:absolute;top:calc(2*var(--u));left:calc(2*var(--u));width:calc(21*var(--u));height:calc(21*var(--u));border-radius:50%;background:#fff;box-shadow:0 calc(2*var(--u)) calc(7*var(--u)) rgba(60,50,30,.28);transition:transform .35s cubic-bezier(.3,1.4,.4,1);display:grid;place-items:center;font-size:calc(11*var(--u));font-style:normal;color:#c9a24d}
.sw.on{background:#23242e;border-color:#23242e}
.sw.on i{transform:translateX(calc(19*var(--u)));color:#f5d78e}
.obj-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(14*var(--u))}
.obj{background:linear-gradient(175deg,#fffdf6,#faf3e2);border:1px solid rgba(20,25,50,.05);border-radius:calc(18*var(--u));padding:calc(13*var(--u)) calc(14*var(--u)) calc(12*var(--u));transition:background .55s,border-color .55s,transform .3s}
.obj:hover{transform:translateY(calc(-3*var(--u)))}
.obj-stage{position:relative;height:calc(88*var(--u));display:flex;align-items:flex-end;justify-content:center}
.obj-glow{position:absolute;left:50%;top:42%;width:calc(150*var(--u));height:calc(150*var(--u));transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,var(--tint,rgba(255,214,150,.95)),transparent 65%);opacity:calc(.18 + var(--glow,.6)*.72);transition:opacity .3s;pointer-events:none}
.plinth{position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:calc(96*var(--u));height:calc(10*var(--u));border-radius:calc(3*var(--u));background:linear-gradient(180deg,#e9e2cf,#d8cfb4);box-shadow:0 calc(8*var(--u)) calc(16*var(--u)) rgba(120,95,40,.18)}
.mini-lamp{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;margin-bottom:calc(8*var(--u));transform:scale(.8);transform-origin:50% 100%}
.mini-shade{width:calc(66*var(--u));height:calc(46*var(--u));border-radius:calc(33*var(--u)) calc(33*var(--u)) calc(15*var(--u)) calc(15*var(--u));background:radial-gradient(ellipse at 50% 88%,#fffdf4,var(--shade,#ffedb8) 55%,#f0d48c);box-shadow:0 calc(10*var(--u)) calc(24*var(--u)) rgba(240,190,90,.5)}
.mini-stem{width:calc(26*var(--u));height:calc(52*var(--u));margin-top:calc(-3*var(--u));border-radius:calc(6*var(--u));background:linear-gradient(90deg,#8f939c,#e8eaee 32%,#c3c7cf 58%,#7d818a)}
.vessel{position:relative;z-index:1;margin-bottom:calc(8*var(--u));display:flex;flex-direction:column;align-items:center;transform:scale(.8);transform-origin:50% 100%}
.vessel .neck{width:calc(26*var(--u));height:calc(20*var(--u));border-radius:calc(6*var(--u)) calc(6*var(--u)) 0 0;background:linear-gradient(90deg,#b7a888,#e6dcc2 40%,#c9b992)}
.vessel .belly{width:calc(74*var(--u));height:calc(82*var(--u));margin-top:calc(-2*var(--u));border-radius:48% 52% 46% 54%/58% 60% 40% 42%;background:radial-gradient(ellipse at 34% 26%,#f4ecd8,#d9c9a3 55%,#b39d72);box-shadow:inset calc(-10*var(--u)) calc(-12*var(--u)) calc(20*var(--u)) rgba(110,88,45,.35),0 calc(12*var(--u)) calc(22*var(--u)) rgba(120,95,40,.22)}
.arc-obj{position:relative;z-index:1;margin-bottom:calc(8*var(--u));width:calc(96*var(--u));height:calc(102*var(--u));transform:scale(.8);transform-origin:50% 100%}
.arc-obj .arc{position:absolute;left:50%;bottom:0;width:calc(88*var(--u));height:calc(88*var(--u));transform:translateX(-50%);border-radius:50%;border:calc(13*var(--u)) solid #3a3b44;border-bottom-color:transparent;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.arc-obj .orb{position:absolute;left:50%;top:calc(6*var(--u));transform:translateX(-50%);width:calc(34*var(--u));height:calc(34*var(--u));border-radius:50%;background:radial-gradient(circle at 34% 30%,#fffdf4,var(--shade,#ffedb8) 60%,#e3c078);box-shadow:0 0 calc(26*var(--u)) rgba(245,205,120,calc(.25 + var(--glow,.6)*.55))}
.obj h4{margin:calc(9*var(--u)) 0 calc(2*var(--u));font-size:calc(14.5*var(--u));font-weight:720}
.obj small{font-size:calc(11.5*var(--u));color:#9a9584}
.obj-row{display:flex;align-items:center;margin-top:calc(8*var(--u))}
.obj-row b{font-size:calc(13.5*var(--u))}
.obj-add{margin-left:auto;border:1px solid #e8e4d8;background:#fff;font:inherit;font-size:calc(12*var(--u));font-weight:650;color:#17181d;border-radius:99px;padding:calc(6*var(--u)) calc(14*var(--u));cursor:pointer;transition:all .25s}
.obj-add:hover{background:#17181d;color:#fff}
.obj-add.added{background:#17181d;color:#fff;border-color:#17181d}
.lightbar{margin-top:calc(12*var(--u));display:flex;align-items:center;gap:calc(16*var(--u));background:#fff;border:1px solid rgba(20,25,50,.05);border-radius:calc(16*var(--u));padding:calc(11*var(--u)) calc(16*var(--u));transition:background .55s,border-color .55s}
.lightbar .lab{font-size:calc(11*var(--u));font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:#9a9584;flex:none}
.kseg{display:flex;gap:calc(4*var(--u));background:#f4f1e8;border-radius:99px;padding:calc(4*var(--u));flex:none;transition:background .55s}
.kseg button{border:0;background:transparent;font:inherit;font-size:calc(12*var(--u));font-weight:650;color:#8a8574;border-radius:99px;padding:calc(6*var(--u)) calc(13*var(--u));cursor:pointer;transition:all .25s;font-variant-numeric:tabular-nums}
.kseg button.on{background:#17181d;color:#fff}
.lightbar input{flex:1;-webkit-appearance:none;appearance:none;height:calc(22*var(--u));border-radius:99px;background:linear-gradient(90deg,#17181d 60%,#ece8db 60%);outline:none;cursor:pointer;min-width:0}
.lightbar input::-webkit-slider-thumb{-webkit-appearance:none;width:calc(20*var(--u));height:calc(20*var(--u));border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.25);border:1px solid rgba(0,0,0,.08)}
.kread{font-size:calc(12.5*var(--u));font-weight:700;font-variant-numeric:tabular-nums;flex:none;min-width:calc(92*var(--u));text-align:right}
.site.night{background:#14151c;border-color:rgba(255,255,255,.08);color:#f2efe6}
.site.night .head.scrolled{background:#14151c;box-shadow:0 calc(10*var(--u)) calc(24*var(--u)) rgba(0,0,0,.45)}
.site.night .chrome{border-bottom-color:rgba(255,255,255,.07)}
.site.night .chrome i{background:#2c2d38}
.site.night .url{background:#1e1f28;color:#8f8b7c}
.site.night .nav{color:#8f8b7c}.site.night .nav b{color:#f2efe6}.site.night .nav span.act{color:#f2efe6}
.site.night .left p,.site.night .price,.site.night .obj-head p,.site.night .obj small{color:#8f8b7c}
.site.night .chips button{background:#1e1f28;border-color:rgba(255,255,255,.1);color:#a49f8e}
.site.night .chips button.on{background:#f2efe6;color:#14151c;border-color:#f2efe6}
.site.night .buy{background:#f2efe6;color:#14151c}
.site.night .right{background:linear-gradient(170deg,#1d1a24,#241d16)}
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
<div class="head"><div class="nav"><b>atelier.</b><span style="flex:1"></span><span data-go="0">Lamp 01</span><span data-go="1">Objects</span><span class="bag">Bag ( 0 )</span></div></div>
<div class="scroll"><section class="body sec" data-sec="0">
<div class="left"><h2>Quiet Light.</h2><p>Opal glass, milled aluminium.</p>
<div class="chips"><button>Warm</button><button class="on">Natural</button><button>Cool</button><button>Off</button></div>
<div class="sliderow"><input type="range" min="0" max="100" value="90"><span class="pctv">90%</span></div>
<div class="buyrow"><button class="buy">Add to Bag</button><span class="price">$640</span></div>
</div>
<div class="right"><div class="glow"></div><div class="floor"></div>
<div class="lamp"><div class="shade"></div><div class="stem"></div><div class="base"></div></div><span class="klabel">3600K</span>
</div></section>
<section class="sec objects" data-sec="1">
<div class="obj-head rv"><div><h3>Objects</h3><p>Three sculptural pieces, one quiet light.</p></div>
<div class="night-toggle"><span>Night</span><button class="sw" role="switch" aria-checked="false" aria-label="Night mode"><i>&#9790;</i></button></div></div>
<div class="obj-grid">
<div class="obj rv d1"><div class="obj-stage"><div class="obj-glow"></div><div class="mini-lamp"><div class="mini-shade"></div><div class="mini-stem"></div></div><div class="plinth"></div></div>
<h4>Lamp 01</h4><small>Opal glass dome</small><div class="obj-row"><b>$640</b><button class="obj-add" data-name="Lamp 01">Add</button></div></div>
<div class="obj rv d2"><div class="obj-stage"><div class="vessel"><div class="neck"></div><div class="belly"></div></div><div class="plinth"></div></div>
<h4>Vessel 02</h4><small>Cast stone, hand-finished</small><div class="obj-row"><b>$380</b><button class="obj-add" data-name="Vessel 02">Add</button></div></div>
<div class="obj rv d3"><div class="obj-stage"><div class="obj-glow"></div><div class="arc-obj"><div class="arc"></div><div class="orb"></div></div><div class="plinth"></div></div>
<h4>Arc 03</h4><small>Blackened steel, lit orb</small><div class="obj-row"><b>$520</b><button class="obj-add" data-name="Arc 03">Add</button></div></div>
</div>
<div class="lightbar rv d2"><span class="lab">Light</span>
<div class="kseg"><button class="on" data-mode="Warm">2700K</button><button data-mode="Natural">3600K</button><button data-mode="Cool">5600K</button></div>
<input class="range2" type="range" min="0" max="100" value="90" aria-label="Brightness">
<span class="kread">3600K &middot; 90%</span></div>
</section>
</div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const range=q('input'),glow=q('.glow'),shade=q('.shade');
const tints={Warm:['rgba(255,214,150,.95)','#ffedb8'],Natural:['rgba(255,240,205,.9)','#fff3d6'],Cool:['rgba(205,228,255,.9)','#e3f0ff'],Off:['rgba(200,200,200,0)','#e8e4da']};
let mode='Natural';
const render=()=>{const v=+range.value;
 q('.pctv').textContent=v+'%';
 range.style.background=`linear-gradient(90deg,#17181d ${v}%,#ece8db ${v}%)`;
 glow.style.opacity=.25+v/100*.75;
 glow.style.background=`radial-gradient(circle,${tints[mode][0]},transparent 65%)`;
 shade.style.background=`radial-gradient(ellipse at 50% 88%,#fffdf4,${tints[mode][1]} 55%,#e8d9b0)`;
 const kl=q('.klabel');if(kl)kl.textContent=mode==='Off'?'Off':({Warm:2700,Natural:3600,Cool:5600}[mode])+'K';};
render();
this.on(range,'input',()=>{render();this.emit({value:+range.value,label:'brightness'});});
qa('.chips button').forEach(b=>this.on(b,'click',()=>{
 qa('.chips button').forEach(x=>x.classList.toggle('on',x===b));
 mode=b.textContent;render();this.emit({value:mode,label:'kelvin'});}));
this.on(q('.buy'),'click',e=>{e.target.textContent='Added ✓';
 addBag();
 this.emit({value:'Lamp 01',label:'bag'});});

const site=q('.site'),scroller=q('.scroll'),head=q('.head');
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
 range2.style.background='linear-gradient(90deg,#17181d '+v+'%,#ece8db '+v+'%)';
 kread.textContent=kelvin[mode]+'K · '+v+'%';
 kbtns.forEach(b=>b.classList.toggle('on',b.dataset.mode===mode));
 site.style.setProperty('--glow',v/100);
 site.style.setProperty('--tint',tints[mode][0]);
 site.style.setProperty('--shade',tints[mode][1]);};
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
