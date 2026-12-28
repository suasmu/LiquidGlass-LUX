(() => {
  const tag='motion-library-sidebar';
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
      root.innerHTML=`<style>
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#18191e;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:radial-gradient(60% 70% at 50% 45%,#fff,#fbfbfd 70%,#f6f7fa);overflow:hidden;user-select:none}
.w{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}
.card{background:#fff;border:1px solid rgba(20,30,60,.05);box-shadow:0 calc(24*var(--u)) calc(50*var(--u)) rgba(70,100,180,.16),0 calc(4*var(--u)) calc(14*var(--u)) rgba(70,100,180,.08);border-radius:calc(24*var(--u))}
button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
.pill{display:inline-flex;align-items:center;gap:calc(6*var(--u));padding:calc(8*var(--u)) calc(16*var(--u));border-radius:99px;font-size:calc(14*var(--u));font-weight:600;color:#5b6070;background:#fff;box-shadow:0 calc(6*var(--u)) calc(18*var(--u)) rgba(70,100,180,.12);transition:all .3s cubic-bezier(.3,1.4,.4,1)}
.pill.on{color:#0a6cff;box-shadow:0 0 0 calc(1.5*var(--u)) #7db8ff,0 calc(8*var(--u)) calc(20*var(--u)) rgba(10,108,255,.18)}
.pill:active{transform:scale(.94)}

.stage{background:radial-gradient(58% 68% at 50% 44%,#f6f7fb,#efeff4 74%,#e9eaf1)}
.clib{width:calc(464*var(--u));height:calc(276*var(--u));top:47%;display:flex;gap:calc(10*var(--u));
 padding:calc(10*var(--u));border-radius:calc(28*var(--u));
 background:linear-gradient(165deg,rgba(255,255,255,.75),rgba(232,240,252,.6));
 border:1px solid rgba(255,255,255,.9);
 box-shadow:0 calc(28*var(--u)) calc(56*var(--u)) rgba(90,120,190,.22),inset 0 1px 0 #fff}
.panel{background:linear-gradient(165deg,rgba(255,255,255,.96),rgba(244,248,253,.92));border-radius:calc(20*var(--u));
 box-shadow:0 calc(10*var(--u)) calc(26*var(--u)) rgba(90,120,190,.14),inset 0 1px 0 #fff,inset 0 0 0 1px rgba(210,225,250,.6)}
.side{width:calc(var(--side,148)*var(--u));flex:none;overflow:hidden;padding:calc(18*var(--u)) calc(12*var(--u));
 display:flex;flex-direction:column;gap:calc(6*var(--u))}
.dots{display:flex;gap:calc(7*var(--u));margin:0 0 calc(18*var(--u)) calc(6*var(--u))}
.dots i{width:calc(11*var(--u));height:calc(11*var(--u));border-radius:50%}
.sic{display:flex;align-items:center;gap:calc(11*var(--u));padding:calc(10*var(--u)) calc(12*var(--u));
 border-radius:calc(13*var(--u));font-size:calc(15*var(--u));font-weight:600;color:#33363f;
 white-space:nowrap;transition:all .35s cubic-bezier(.3,1.3,.4,1);text-align:left}
.sic .g{font-size:calc(16*var(--u));width:calc(20*var(--u));text-align:center;flex:none;color:#6d7280}
.sic.on{background:linear-gradient(160deg,#2f9bff,#0a74e8);color:#fff;
 box-shadow:0 calc(10*var(--u)) calc(22*var(--u)) rgba(10,116,232,.4)}
.sic.on .g{color:#fff}
.side.narrow .slab,.side.narrow .cnt{display:none}
.sic .cnt{margin-left:auto;font-size:calc(12*var(--u));color:#9aa0ae;font-weight:600}
.sic.on .cnt{color:rgba(255,255,255,.85)}
.side.narrow{align-items:center}
.divider{flex:none;width:calc(14*var(--u));margin:0 calc(-7*var(--u));z-index:5;cursor:ew-resize;touch-action:none;
 display:grid;place-items:center}
.divider i{width:calc(5*var(--u));height:calc(52*var(--u));border-radius:99px;background:rgba(255,255,255,.95);
 box-shadow:0 calc(4*var(--u)) calc(12*var(--u)) rgba(90,120,190,.3),inset 0 0 0 1px rgba(180,205,245,.8);transition:all .25s}
.divider:hover i,.divider.drag i{background:#0a84ff;height:calc(72*var(--u))}
.main{flex:1;padding:calc(18*var(--u)) calc(20*var(--u));overflow:hidden}
.head{display:flex;justify-content:space-between;align-items:center;padding-bottom:calc(13*var(--u));
 border-bottom:1px solid rgba(30,40,80,.07)}
.head b{font-size:calc(17*var(--u));font-weight:700;white-space:nowrap}
.head span{background:#e2efff;color:#0a74e8;font-size:calc(12*var(--u));font-weight:700;
 padding:calc(5*var(--u)) calc(12*var(--u));border-radius:99px}
.hero{display:flex;gap:calc(16*var(--u));align-items:center;margin:calc(16*var(--u)) 0 calc(14*var(--u));
 background:rgba(240,246,255,.8);border:1px solid rgba(190,215,250,.55);border-radius:calc(16*var(--u));
 padding:calc(16*var(--u))}
.blk{width:calc(50*var(--u));height:calc(50*var(--u));flex:none;border-radius:calc(14*var(--u));
 background:linear-gradient(150deg,#35a9ff,#0a6cff);color:#fff;display:grid;place-content:center;
 font-size:calc(22*var(--u));box-shadow:0 calc(10*var(--u)) calc(20*var(--u)) rgba(10,108,255,.35)}
.bars{flex:1;display:grid;gap:calc(10*var(--u))}
.bars i{display:block;height:calc(10*var(--u));border-radius:99px;background:#c8d2e2}
.bars i:first-child{background:#3a3f4c;width:62%}
.bars i:nth-child(2){width:88%}
.bars i:last-child{width:52%;background:#a9ccff}
.mini{display:flex;gap:calc(14*var(--u))}
.mini div{flex:1;border:1px solid rgba(200,218,245,.6);border-radius:calc(16*var(--u));padding:calc(12*var(--u));
 display:grid;gap:calc(10*var(--u));background:rgba(255,255,255,.65)}
.mini .hd{height:calc(36*var(--u));border-radius:calc(10*var(--u));position:relative;
 background:linear-gradient(120deg,#cfe6ff,#dbe4ff)}
.mini .hd i{position:absolute;left:calc(11*var(--u));top:50%;transform:translateY(-50%);
 width:calc(10*var(--u));height:calc(10*var(--u));border-radius:50%;background:#0a6cff}
.mini b{display:block;height:calc(8*var(--u));border-radius:99px;background:#7d8494;width:72%}
.mini b:last-child{width:46%;background:#ccd5e4}
</style><div class="stage"><div class="w clib">
<div class="panel side"><div class="dots"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i></div>
<button class="sic" data-t="Recents"><span class="g">◷</span><span class="slab">Recents</span><span class="cnt">4</span></button>
<button class="sic on" data-t="Design Library"><span class="g">▦</span><span class="slab">Library</span><span class="cnt">12</span></button>
<button class="sic" data-t="Shared"><span class="g">▭</span><span class="slab">Shared</span><span class="cnt">3</span></button>
<button class="sic" data-t="Archive"><span class="g">▤</span><span class="slab">Archive</span><span class="cnt">9</span></button></div>
<div class="divider" title="Drag to resize"><i></i></div>
<div class="panel main"><div class="head"><b class="title">Design Library</b><span>Synced</span></div>
<div class="hero"><div class="blk">◆</div><div class="bars"><i></i><i></i><i></i></div></div>
<div class="mini"><div><div class="hd"><i></i></div><b></b><b></b></div>
<div><div class="hd"><i></i></div><b></b><b></b></div></div></div>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
qa('.sic').forEach(b=>this.on(b,'click',()=>{
 qa('.sic').forEach(x=>x.classList.toggle('on',x===b));
 q('.title').textContent=b.dataset.t;
 this.emit({value:b.dataset.t,label:'library'});}));
const side=q('.side'),divider=q('.divider'),clib=q('.clib');let sideW=148;
const setSide=w=>{sideW=Math.max(58,Math.min(200,w));
 clib.style.setProperty('--side',sideW);side.classList.toggle('narrow',sideW<104);};
setSide(148);
this.on(divider,'pointerdown',e=>{e.preventDefault();divider.setPointerCapture(e.pointerId);
 divider.classList.add('drag');const x0=e.clientX,w0=sideW;
 const u=clib.getBoundingClientRect().width/464;
 const mv=ev=>setSide(w0+(ev.clientX-x0)/u);
 const up=()=>{divider.classList.remove('drag');
  divider.removeEventListener('pointermove',mv);divider.removeEventListener('pointerup',up);
  this.emit({value:Math.round(sideW),label:'Sidebar width'});};
 divider.addEventListener('pointermove',mv);divider.addEventListener('pointerup',up);});
this.on(divider,'dblclick',()=>{setSide(148);this.emit({value:148,label:'Sidebar width'});});

    }
  }
  customElements.define(tag,El);
})();
