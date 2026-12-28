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

.cbl{width:calc(272*var(--u));padding:calc(16*var(--u)) calc(16*var(--u)) calc(14*var(--u));border-radius:calc(26*var(--u))}
.win{position:relative;height:calc(196*var(--u));border-radius:calc(16*var(--u));overflow:hidden;background:linear-gradient(180deg,#fdf6ea,#f3e7d3);touch-action:none;cursor:ns-resize;box-shadow:inset 0 0 0 1px rgba(120,100,70,.12)}
.slats{position:absolute;inset:calc(10*var(--u)) calc(12*var(--u));display:flex;flex-direction:column;justify-content:space-between}
.slats i{display:block;height:calc(11*var(--u));border-radius:calc(5*var(--u));background:linear-gradient(180deg,#fff,#e9e4da);box-shadow:0 calc(3*var(--u)) calc(6*var(--u)) rgba(120,100,70,.22);transform-origin:center;transition:transform .15s}
.rail{position:absolute;left:calc(22*var(--u));right:calc(22*var(--u));bottom:calc(16*var(--u));height:calc(9*var(--u));border-radius:99px;background:linear-gradient(180deg,#fff,#ddd6ca);box-shadow:0 calc(4*var(--u)) calc(10*var(--u)) rgba(120,100,70,.3)}
.foot{display:flex;justify-content:space-between;align-items:center;margin-top:calc(14*var(--u));font-size:calc(14*var(--u));font-weight:650;color:#3c4150}
.foot span{color:#8a8f9d;font-weight:600}
</style><div class="stage"><div class="w card cbl"><div class="win"><div class="slats"></div><div class="rail"></div></div>
<div class="foot"><b>☰ Blinds</b><span class="pct">22% Open</span></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const slats=q('.slats');for(let i=0;i<9;i++)slats.appendChild(document.createElement('i'));
const win=q('.win');let open=22;
const render=()=>{q('.pct').textContent=Math.round(open)+'% Open';
 qa('.slats i').forEach(s=>s.style.transform=`scaleY(${1-open/100*.82}) rotateX(${open*.7}deg)`);
 win.style.background=`linear-gradient(180deg,rgba(255,${Math.round(246-open*.2)},220,1),#f3e7d3)`;};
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
