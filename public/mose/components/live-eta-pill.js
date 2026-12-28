(() => {
  const tag='motion-live-eta-pill';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:linear-gradient(180deg,#f5f6fa,#eceef4);overflow:hidden;user-select:none}
.card{position:absolute;background:rgba(255,255,255,.82);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.9);box-shadow:0 calc(18*var(--u)) calc(40*var(--u)) rgba(35,40,70,.14),inset 0 1px 0 #fff;border-radius:calc(22*var(--u))}
.btn{border:0;cursor:pointer;font:inherit;font-weight:600;background:#18191e;color:#fff;border-radius:99px;padding:calc(10*var(--u)) calc(20*var(--u));font-size:calc(15*var(--u));transition:transform .18s}
.btn:active{transform:scale(.95)}
.seg{display:flex;background:rgba(120,125,145,.16);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:550;color:#555a68;padding:calc(8*var(--u)) calc(18*var(--u));border-radius:99px;cursor:pointer;transition:all .3s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 2px 10px rgba(30,35,60,.16)}
input[type=range]{-webkit-appearance:none;width:100%;height:calc(8*var(--u));border-radius:99px;background:rgba(120,125,145,.25);outline:none}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:calc(30*var(--u));height:calc(30*var(--u));border-radius:50%;background:rgba(255,255,255,.92);border:1px solid rgba(0,0,0,.06);box-shadow:0 3px 12px rgba(30,35,60,.25),inset 0 1px 0 #fff;cursor:grab}
.lab{font-size:calc(13*var(--u));color:#7a7f8e;font-weight:550;letter-spacing:.04em}
.big{font-size:calc(44*var(--u));font-weight:750;letter-spacing:-.02em}
.map2{position:absolute;left:50%;top:calc(36*var(--u));transform:translateX(-50%);width:calc(560*var(--u));height:calc(300*var(--u));border-radius:calc(26*var(--u));background:linear-gradient(160deg,#eef3ea,#e3edf7);box-shadow:0 calc(20*var(--u)) calc(44*var(--u)) rgba(35,50,80,.15);overflow:hidden}
.map2 svg{width:100%;height:100%}
.eta{position:absolute;left:calc(90*var(--u));bottom:calc(34*var(--u));display:flex;align-items:center;gap:calc(14*var(--u));background:rgba(28,30,38,.92);color:#fff;border-radius:99px;padding:calc(13*var(--u)) calc(22*var(--u))}
.eta b{font-size:calc(19*var(--u))}.eta span{color:rgba(255,255,255,.65);font-size:calc(13*var(--u))}
.go{position:absolute;right:calc(90*var(--u));bottom:calc(34*var(--u))}</style><div class="stage"><div class="map2"><svg viewBox="0 0 560 300"><path class="route" d="M40 250 C 160 250, 180 90, 300 90 S 470 170, 520 70" fill="none" stroke="#0a84ff" stroke-width="7" stroke-linecap="round"/><circle class="car" r="15" fill="#fff" stroke="#0a84ff" stroke-width="6"/><circle cx="520" cy="70" r="11" fill="#ff3b30"/></svg></div>
<div class="eta"><b>12 min</b><span>4.2 km · Arrive 18:42</span></div><button class="btn go">Start</button></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const route=q('.route'),car=q('.car'),etaB=q('.eta b'),etaS=q('.eta span');
const L=route.getTotalLength();let p=0,run=false;
const draw=()=>{const pt=route.getPointAtLength(L*p);car.setAttribute('cx',pt.x);car.setAttribute('cy',pt.y);
 const mins=Math.max(0,Math.round(12*(1-p)));etaB.textContent=p>=1?'Arrived':mins+' min';
 etaS.textContent=(4.2*(1-p)).toFixed(1)+' km · Arrive 18:42';};
draw();
this.on(q('.go'),'click',e=>{run=!run;e.target.textContent=run?'Pause':'Start';
 if(run){const step=()=>{if(!run)return;p=Math.min(1,p+0.0016);draw();
   if(p>=1){run=false;e.target.textContent='Again';this.emit({value:'arrived',label:'ETA'});return;}
   this._raf=requestAnimationFrame(step);};step();}
 else cancelAnimationFrame(this._raf);
 if(p>=1&&!run){p=0;draw();e.target.textContent='Start';}});
this._cl.push(()=>cancelAnimationFrame(this._raf));

    }
  }
  customElements.define(tag,El);
})();
