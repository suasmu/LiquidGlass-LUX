(() => {
  const tag='motion-altitude-gauge';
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

.carda{width:calc(400*var(--u));height:calc(200*var(--u));border-radius:calc(24*var(--u));overflow:hidden}
.carda svg{width:100%;height:100%;display:block;touch-action:none;cursor:ew-resize}
.tagpill{position:absolute;left:calc(88*var(--u));top:calc(34*var(--u));background:rgba(255,255,255,.94);border-radius:99px;padding:calc(7*var(--u)) calc(15*var(--u));font-size:calc(14*var(--u));font-weight:750;box-shadow:0 calc(8*var(--u)) calc(20*var(--u)) rgba(60,110,200,.18);pointer-events:none;white-space:nowrap}
.tagpill span{color:#ff9500;margin-left:calc(7*var(--u));font-size:calc(12.5*var(--u))}
.axis{position:absolute;right:calc(14*var(--u));top:calc(18*var(--u));bottom:calc(16*var(--u));display:flex;flex-direction:column;justify-content:space-between;color:#8aa3c4;font-size:calc(11*var(--u));font-weight:650;text-align:right;pointer-events:none}
</style><div class="stage"><div class="w card carda"><svg viewBox="0 0 400 200" preserveAspectRatio="none"><defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7db8ff" stop-opacity=".55"/><stop offset="1" stop-color="#dbeeff" stop-opacity=".15"/></linearGradient></defs>
<path d="M0 128 C60 118,90 78,140 84 S220 44,270 62 S360 108,400 92 L400 200 L0 200 Z" fill="url(#ag)"/>
<path class="curve" d="M0 128 C60 118,90 78,140 84 S220 44,270 62 S360 108,400 92" fill="none" stroke="#3d8bff" stroke-width="3"/>
<circle class="pt" r="7" fill="#fff" stroke="#ff9500" stroke-width="3.5"/></svg>
<div class="tagpill">▲ <b class="v">1,746 m</b><span>+28 m Gain</span></div>
<div class="axis"><span>2,500m</span><span>1,500m</span><span>500m</span></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const svg=q('svg'),curve=q('.curve'),pt=q('.pt'),tag=q('.tagpill'),L=curve.getTotalLength();
// frac is the x fraction (same scale as pointer drag), so grabbing the point never jumps
const set=fx=>{let lo=0,hi=1,p;
 for(let i=0;i<24;i++){const mid=(lo+hi)/2;p=curve.getPointAtLength(L*mid);
  if(p.x<fx*400)lo=mid;else hi=mid;}
 p=curve.getPointAtLength(L*(lo+hi)/2);
 pt.setAttribute('cx',p.x);pt.setAttribute('cy',p.y);
 const alt=Math.round(500+(150-p.y)/110*2000);
 q('.v').textContent=alt.toLocaleString()+' m';
 tag.style.left=Math.max(3,Math.min(54,(p.x-52)/4))+'%';return alt;};
// initial frac 0.428 -> curve y~81.5 -> 500+(150-81.5)/110*2000 rounds to exactly 1,746 m
let cur=set(.428);
const drag=e=>{const r=svg.getBoundingClientRect();cur=set(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)));};
this.on(svg,'pointerdown',e=>{svg.setPointerCapture(e.pointerId);drag(e);
 const mv=ev=>drag(ev),up=()=>{svg.removeEventListener('pointermove',mv);svg.removeEventListener('pointerup',up);
  this.emit({value:cur,label:'altitude'});};
 svg.addEventListener('pointermove',mv);svg.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
