(() => {
  const tag='motion-smart-blinds';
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
.card{background:linear-gradient(165deg,rgba(255,255,255,.97),rgba(246,248,252,.93));border:1px solid rgba(255,255,255,.9);
 box-shadow:0 calc(28*var(--u)) calc(56*var(--u)) rgba(100,110,170,.22),0 calc(4*var(--u)) calc(14*var(--u)) rgba(100,110,170,.12),inset 0 1px 0 #fff}
.cbl{width:calc(272*var(--u));top:47%;padding:calc(16*var(--u)) calc(16*var(--u)) calc(16*var(--u));border-radius:calc(32*var(--u))}
.win{position:relative;height:calc(224*var(--u));border-radius:calc(22*var(--u));overflow:hidden;touch-action:none;cursor:ns-resize;
 background:linear-gradient(180deg,#bfe0f7 0%,#e8e4cf 34%,#f7d9a8 62%,#f2c184 100%);
 box-shadow:inset 0 0 0 1px rgba(140,120,80,.12),inset calc(14*var(--u)) 0 calc(28*var(--u)) rgba(255,255,255,.35)}
.win:before{content:'';position:absolute;inset:0;background:
 radial-gradient(60% 45% at 78% 18%,rgba(255,240,200,.85),transparent 65%),
 linear-gradient(100deg,rgba(255,255,255,.4),transparent 42%);pointer-events:none}
.slats{position:absolute;left:calc(14*var(--u));right:calc(14*var(--u));top:0;bottom:0;pointer-events:none}
.slats i{position:absolute;left:0;right:0;height:calc(7*var(--u));border-radius:99px;
 background:linear-gradient(180deg,#fff,#e9e6dc);
 box-shadow:0 calc(2.5*var(--u)) calc(5*var(--u)) rgba(130,110,70,.28),inset 0 1px 0 #fff;
 transition:top .18s ease-out}
.cord{position:absolute;top:0;bottom:0;width:1.5px;background:rgba(255,255,255,.55);pointer-events:none}
.rail{position:absolute;left:calc(20*var(--u));right:calc(20*var(--u));height:calc(30*var(--u));border-radius:99px;z-index:2;
 background:linear-gradient(180deg,rgba(255,255,255,.96),rgba(240,244,248,.82) 55%,rgba(255,240,214,.9));
 box-shadow:0 calc(12*var(--u)) calc(26*var(--u)) rgba(160,120,60,.3),inset 0 1px 0 #fff,inset 0 0 0 1px rgba(255,255,255,.7);
 display:grid;place-content:center;pointer-events:none;transition:top .18s ease-out}
.rail i{width:calc(38*var(--u));height:calc(4.5*var(--u));border-radius:99px;background:rgba(150,140,120,.55)}
.foot{display:flex;justify-content:space-between;align-items:center;margin-top:calc(15*var(--u));
 font-size:calc(15*var(--u));font-weight:700;padding:0 calc(6*var(--u))}
.foot .bic{color:#f08c00;margin-right:calc(8*var(--u));font-weight:800}
.foot .pct{font-weight:750}.foot .pct span{color:#8a8f9d;font-weight:600}
</style><div class="stage"><div class="w card cbl"><div class="win">
<div class="cord" style="left:22%"></div><div class="cord" style="right:22%"></div>
<div class="slats"></div><div class="rail"><i></i></div></div>
<div class="foot"><b><span class="bic">≣</span>Blinds</b><span class="pct">65% <span>Open</span></span></div>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const slats=q('.slats');for(let i=0;i<10;i++)slats.appendChild(document.createElement('i'));
const win=q('.win');let open=65;
const render=()=>{q('.pct').innerHTML=Math.round(open)+'% <span>Open</span>';
 /* closed=0: slats cover whole window; open=100: stack at top, rail at top */
 const spacing=5+(1-open/100)*15;
 qa('.slats i').forEach((s,i)=>{s.style.top=`calc(${12+i*spacing}*var(--u))`;});
 q('.rail').style.top=`calc(${22+9*spacing}*var(--u))`;};
render();
const drag=e=>{const r=win.getBoundingClientRect();
 open=Math.max(0,Math.min(100,(1-(e.clientY-r.top)/r.height)*100));render();};
this.on(win,'pointerdown',e=>{win.setPointerCapture(e.pointerId);drag(e);
 const mv=ev=>drag(ev),up=()=>{win.removeEventListener('pointermove',mv);win.removeEventListener('pointerup',up);
  this.emit({value:Math.round(open),label:'blinds'});};
 win.addEventListener('pointermove',mv);win.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
