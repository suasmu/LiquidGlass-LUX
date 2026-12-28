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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#1d1d1f;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#ffffff;overflow:hidden;user-select:none}
.seg{position:relative;display:flex;background:rgba(150,155,175,.16);border-radius:99px;padding:calc(4*var(--u))}
.seg .ind{position:absolute;top:calc(4*var(--u));bottom:calc(4*var(--u));background:#fff;border-radius:99px;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.16);transition:left .5s cubic-bezier(.3,1.25,.35,1),width .5s cubic-bezier(.3,1.25,.35,1)}
.seg button{position:relative;z-index:1;border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:550;color:#8a8f9e;padding:calc(9*var(--u)) calc(20*var(--u));border-radius:99px;cursor:pointer;transition:color .3s}

.photo{position:absolute;left:50%;top:calc(54*var(--u));transform:translateX(-50%);width:calc(362*var(--u));height:calc(198*var(--u));border-radius:calc(16*var(--u));overflow:hidden;box-shadow:0 calc(14*var(--u)) calc(34*var(--u)) rgba(30,40,80,.22)}
.photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 42%}
.grid{position:absolute;inset:0;opacity:0;transition:opacity .3s;background:linear-gradient(90deg,transparent 33.2%,rgba(255,255,255,.4) 33.2%,rgba(255,255,255,.4) 33.6%,transparent 33.6%,transparent 66.4%,rgba(255,255,255,.4) 66.4%,rgba(255,255,255,.4) 66.8%,transparent 66.8%),linear-gradient(0deg,transparent 49.7%,rgba(255,255,255,.5) 49.7%,rgba(255,255,255,.5) 50.3%,transparent 50.3%)}
.stage.drag .grid{opacity:1}
.level{position:absolute;left:6%;right:6%;top:42%;height:calc(2.5*var(--u));border-radius:99px;background:#ffd60a;box-shadow:0 0 calc(10*var(--u)) rgba(255,214,10,.8);opacity:0;transition:opacity .35s}
.dial{position:absolute;left:50%;top:calc(284*var(--u));transform:translateX(-50%);width:calc(318*var(--u));height:calc(46*var(--u));border-radius:99px;background:rgba(150,155,175,.14);cursor:ew-resize;touch-action:none}
.ticks{position:absolute;left:calc(26*var(--u));right:calc(26*var(--u));top:50%;height:calc(16*var(--u));transform:translateY(-50%);background:repeating-linear-gradient(90deg,rgba(90,96,115,.5) 0 calc(1.6*var(--u)),transparent calc(1.6*var(--u)) calc(13*var(--u)));-webkit-mask-image:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent);mask-image:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent)}
.mark{position:absolute;top:50%;width:calc(2.5*var(--u));height:calc(18*var(--u));background:#ffb340;border-radius:99px;transform:translate(-50%,-50%);transition:left .15s}
.deg{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#fff;border-radius:99px;padding:calc(8*var(--u)) calc(18*var(--u));font-size:calc(14.5*var(--u));font-weight:700;box-shadow:0 calc(8*var(--u)) calc(22*var(--u)) rgba(35,45,80,.18);font-variant-numeric:tabular-nums;transition:color .3s;min-width:calc(76*var(--u));text-align:center}
</style><div class="stage"><div class="photo"><img src="/mose/media/pocket-shore.webp" alt=""><div class="grid"></div><i class="level"></i></div>
<div class="dial"><div class="ticks"></div><i class="mark"></i><span class="deg">-12.0°</span></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const img=q('.photo img'),dial=q('.dial'),deg=q('.deg'),mark=q('.mark'),level=q('.level'),stage=q('.stage');
let angle=-12;
const set=a=>{angle=Math.max(-12,Math.min(10,a));
 img.style.transform='scale(1.3) rotate('+angle+'deg)';
 deg.textContent=(angle>0?'+':'')+angle.toFixed(1)+'°';
 const near=Math.abs(angle)<0.6;
 deg.style.color=near?'#e8890c':'#1d1d1f';
 level.style.opacity=Math.abs(angle)<1.6?1:0;
 mark.style.left=(50-angle*2.6)+'%';};
set(-12);
this.on(dial,'pointerdown',e=>{dial.setPointerCapture(e.pointerId);stage.classList.add('drag');
 const sx=e.clientX,sa=angle,u=stage.clientWidth/680;
 const mv=ev=>set(sa+(ev.clientX-sx)/u/8);
 const up=()=>{dial.removeEventListener('pointermove',mv);dial.removeEventListener('pointerup',up);
  stage.classList.remove('drag');
  if(Math.abs(angle)<2.2)set(0);
  this.emit({value:+angle.toFixed(1),label:deg.textContent});};
 dial.addEventListener('pointermove',mv);dial.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
