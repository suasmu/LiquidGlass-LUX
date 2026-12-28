(() => {
  const tag='motion-volume-capsule';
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

.vol{position:relative;width:calc(368*var(--u));will-change:transform;height:calc(66*var(--u));border-radius:99px;background:#fff;box-shadow:0 calc(24*var(--u)) calc(48*var(--u)) rgba(10,110,255,.20),inset 0 0 0 1px rgba(20,30,60,.05);overflow:hidden;touch-action:none;cursor:ew-resize}
.vfill{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:linear-gradient(90deg,#0a6cff,#35b6ff)}
.spk{position:absolute;left:calc(22*var(--u));top:50%;transform:translateY(-50%);color:#fff;font-size:calc(22*var(--u));z-index:1}
.pctv{position:absolute;right:calc(22*var(--u));top:50%;transform:translateY(-50%);font-size:calc(15*var(--u));font-weight:750;color:#3c4150;z-index:1}
.ring{position:absolute;left:50%;top:50%;width:calc(430*var(--u));height:calc(150*var(--u));transform:translate(-50%,-50%);border:calc(1.5*var(--u)) solid rgba(80,160,255,.25);border-radius:50%;pointer-events:none}
</style><div class="stage"><div class="w vol"><div class="vfill"></div><div class="spk">🔊</div><div class="pctv">77%</div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const vol=q('.vol');let v=77;
const render=()=>{q('.vfill').style.width=v+'%';q('.pctv').textContent=Math.round(v)+'%';
 q('.spk').textContent=v===0?'🔇':v<45?'🔉':'🔊';};
render();
// elastic over-pull: dragging past 0/100 stretches the capsule with
// rubber-band damping, then it springs back on release
const drag=e=>{const r=vol.getBoundingClientRect();
 const raw=(e.clientX-r.left)/r.width*100;
 v=Math.max(0,Math.min(100,raw));render();
 const over=raw>100?(raw-100)/100:raw<0?raw/100:0;
 const damped=Math.sign(over)*(1-Math.exp(-Math.abs(over)*3))*.17;
 vol.style.transformOrigin=over>0?'left center':'right center';
 vol.style.transform=`translate(-50%,-50%) scaleX(${1+Math.abs(damped)}) scaleY(${1-Math.abs(damped)*.38})`;};
this.on(vol,'pointerdown',e=>{vol.setPointerCapture(e.pointerId);
 vol.style.transition='none';drag(e);
 const mv=ev=>drag(ev),up=()=>{vol.removeEventListener('pointermove',mv);vol.removeEventListener('pointerup',up);
  vol.style.transition='transform .6s cubic-bezier(.2,1.7,.3,1)';
  vol.style.transform='translate(-50%,-50%)';
  this.emit({value:Math.round(v),label:'volume'});};
 vol.addEventListener('pointermove',mv);vol.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
