(() => {
  const tag='motion-horizon-dial';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
.seg{display:flex;background:rgba(150,155,175,.22);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(15*var(--u));font-weight:550;color:#5a5f6e;padding:calc(9*var(--u)) calc(21*var(--u));border-radius:99px;cursor:pointer;transition:all .35s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.18)}

.photo{position:absolute;left:50%;top:calc(50*var(--u));transform:translateX(-50%);width:calc(438*var(--u));height:calc(216*var(--u));border-radius:calc(20*var(--u));overflow:hidden;box-shadow:0 calc(18*var(--u)) calc(42*var(--u)) rgba(30,40,80,.24)}
.photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:68% 38%;transform:scale(1.32) rotate(-12deg);transition:transform .18s ease-out}
.grid{position:absolute;inset:0;background:linear-gradient(90deg,transparent 33.2%,rgba(255,255,255,.35) 33.2%,rgba(255,255,255,.35) 33.6%,transparent 33.6%,transparent 66.4%,rgba(255,255,255,.35) 66.4%,rgba(255,255,255,.35) 66.8%,transparent 66.8%),linear-gradient(0deg,transparent 49.7%,rgba(255,255,255,.45) 49.7%,rgba(255,255,255,.45) 50.3%,transparent 50.3%)}
.dial{position:absolute;left:50%;top:calc(292*var(--u));transform:translateX(-50%);width:calc(300*var(--u));height:calc(56*var(--u));cursor:ew-resize;touch-action:none}
.ticks{position:absolute;left:0;right:0;top:50%;height:calc(20*var(--u));transform:translateY(-50%);background:repeating-linear-gradient(90deg,rgba(90,96,115,.55) 0 calc(1.6*var(--u)),transparent calc(1.6*var(--u)) calc(13*var(--u)));-webkit-mask-image:linear-gradient(90deg,transparent,#000 18%,#000 82%,transparent);mask-image:linear-gradient(90deg,transparent,#000 18%,#000 82%,transparent);opacity:.75}
.ticks:before{content:'';position:absolute;right:calc(6*var(--u));top:0;width:calc(2.5*var(--u));height:100%;background:#ffb340}
.deg{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#fff;border-radius:99px;padding:calc(11*var(--u)) calc(24*var(--u));font-size:calc(17*var(--u));font-weight:700;box-shadow:0 calc(10*var(--u)) calc(26*var(--u)) rgba(35,45,80,.18);font-variant-numeric:tabular-nums;transition:color .3s}
</style><div class="stage"><div class="photo"><img src="/mose/media/coast.webp" alt=""><div class="grid"></div></div>
<div class="dial"><div class="ticks"></div><span class="deg">-12.0°</span></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const img=q('.photo img'),dial=q('.dial'),deg=q('.deg');let angle=-12;
const set=a=>{angle=Math.max(-24,Math.min(12,a));
 img.style.transform='scale(1.32) rotate('+angle+'deg)';
 deg.textContent=(angle>0?'+':'')+angle.toFixed(1)+'°';
 deg.style.color=Math.abs(angle)<0.6?'#22b84f':'#18191e';};
set(-12);
this.on(dial,'pointerdown',e=>{dial.setPointerCapture(e.pointerId);
 const sx=e.clientX,sa=angle,u=q('.stage').clientWidth/680;
 const mv=ev=>set(sa+(ev.clientX-sx)/u/7);
 const up=()=>{dial.removeEventListener('pointermove',mv);dial.removeEventListener('pointerup',up);
  if(Math.abs(angle)<2.4)set(0);
  this.emit({value:+angle.toFixed(1),label:deg.textContent});};
 dial.addEventListener('pointermove',mv);dial.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
