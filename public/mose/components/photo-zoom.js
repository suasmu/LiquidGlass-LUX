(() => {
  const tag='motion-photo-zoom';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#ffffff;overflow:hidden;user-select:none}
.wrap{position:absolute;left:50%;top:calc(196*var(--u));transform:translate(-50%,-50%);width:calc(364*var(--u))}
.frame{position:relative;height:calc(202*var(--u));border-radius:calc(20*var(--u));overflow:hidden;box-shadow:0 calc(18*var(--u)) calc(42*var(--u)) rgba(35,45,90,.22);cursor:ew-resize;touch-action:none}
.frame img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .45s cubic-bezier(.3,1.2,.35,1)}
.frame.dragging img{transition:none}
.focus{position:absolute;left:50%;top:50%;width:calc(46*var(--u));height:calc(46*var(--u));transform:translate(-50%,-50%);border:2px solid #ffd60a;border-radius:calc(6*var(--u));box-shadow:0 0 0 1px rgba(0,0,0,.18);pointer-events:none}
.bar{position:relative;margin:calc(26*var(--u)) auto 0;width:calc(338*var(--u));height:calc(50*var(--u));border-radius:99px;background:#f0f0f4;box-shadow:inset 0 1px 0 #fff,0 calc(8*var(--u)) calc(20*var(--u)) rgba(35,45,90,.08);touch-action:none;cursor:ew-resize}
.ticks{position:absolute;left:calc(26*var(--u));right:calc(26*var(--u));top:calc(7*var(--u));height:calc(7*var(--u));background:repeating-linear-gradient(90deg,#c9ccd6 0 1.5px,transparent 1.5px calc(19*var(--u)))}
.zoom{position:absolute;top:50%;transform:translate(-50%,-50%);border:0;background:transparent;font:inherit;font-size:calc(14.5*var(--u));font-weight:600;color:#8a8f9c;cursor:pointer;width:calc(58*var(--u));height:calc(38*var(--u));border-radius:99px;transition:all .35s cubic-bezier(.3,1.4,.4,1);z-index:2}
.zoom.on{background:#fff;color:#17181d;font-weight:750;transform:translate(-50%,-50%) scale(1.14);box-shadow:0 calc(8*var(--u)) calc(22*var(--u)) rgba(35,45,90,.20)}
</style><div class="stage"><div class="wrap">
<div class="frame"><img src="/mose/media/coast.webp" alt=""><div class="focus"></div></div>
<div class="bar"><div class="ticks"></div>
<button class="zoom" data-z="0.5" style="left:14%">0.5x</button>
<button class="zoom" data-z="1" style="left:38%">1x</button>
<button class="zoom on" data-z="2" style="left:62%">2x</button>
<button class="zoom" data-z="5" style="left:86%">5x</button>
</div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const STOPS=[{z:.5,p:14,s:1},{z:1,p:38,s:1.45},{z:2,p:62,s:1.95},{z:5,p:86,s:2.9}];
const img=q('img'),frame=q('.frame'),bar=q('.bar');
let zoom=2;
const segOf=z=>{for(let i=0;i<STOPS.length-1;i++)if(z>=STOPS[i].z&&z<=STOPS[i+1].z)return[STOPS[i],STOPS[i+1]];
 return z<STOPS[0].z?[STOPS[0],STOPS[0]]:[STOPS.at(-1),STOPS.at(-1)];};
const lerpLog=(z,a,b,va,vb)=>{const la=Math.log(a.z),lb=Math.log(b.z);return va+(vb-va)*(lb===la?0:(Math.log(z)-la)/(lb-la));};
const scaleOf=z=>{const[a,b]=segOf(z);return lerpLog(z,a,b,a.s,b.s);};
const fmt=z=>{const v=Math.round(z*100)/100;return (Number.isInteger(v)?v.toFixed(z<1?1:0):v.toFixed(2).replace(/0$/,''))+'x';};
const render=()=>{img.style.transform=`scale(${scaleOf(zoom)})`;
 qa('.zoom').forEach(b=>b.classList.toggle('on',Math.abs(+b.dataset.z-zoom)<.06));};
const setZoom=(z,emitIt)=>{zoom=Math.max(.5,Math.min(5,z));render();if(emitIt)this.emit({value:fmt(zoom),label:'zoom'});};
render();
qa('.zoom').forEach(b=>this.on(b,'click',e=>{e.stopPropagation();setZoom(+b.dataset.z,true);}));
const dragBar=e=>{const r=bar.getBoundingClientRect(),p=Math.max(14,Math.min(86,(e.clientX-r.left)/r.width*100));
 for(let i=0;i<STOPS.length-1;i++){const a=STOPS[i],b=STOPS[i+1];
  if(p>=a.p&&p<=b.p){setZoom(Math.exp(Math.log(a.z)+(Math.log(b.z)-Math.log(a.z))*(p-a.p)/(b.p-a.p)));return;}}};
this.on(bar,'pointerdown',e=>{if(e.target.closest('.zoom'))return;bar.setPointerCapture(e.pointerId);frame.classList.add('dragging');dragBar(e);
 const mv=ev=>dragBar(ev),up=()=>{bar.removeEventListener('pointermove',mv);bar.removeEventListener('pointerup',up);frame.classList.remove('dragging');
   const near=STOPS.reduce((a,b)=>Math.abs(b.z-zoom)<Math.abs(a.z-zoom)?b:a);setZoom(near.z,true);};
 bar.addEventListener('pointermove',mv);bar.addEventListener('pointerup',up);});
this.on(frame,'wheel',e=>{e.preventDefault();setZoom(zoom*Math.exp(-e.deltaY*.0016),true);},{passive:false});
this.on(frame,'pointerdown',e=>{frame.setPointerCapture(e.pointerId);frame.classList.add('dragging');let x=e.clientX;
 const mv=ev=>{setZoom(zoom*Math.exp((ev.clientX-x)*.006));x=ev.clientX;},
 up=()=>{frame.removeEventListener('pointermove',mv);frame.removeEventListener('pointerup',up);frame.classList.remove('dragging');setZoom(zoom,true);};
 frame.addEventListener('pointermove',mv);frame.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
