(() => {
  const tag='motion-photo-styles-wipe';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#efeff5;overflow:hidden;user-select:none}
.seg{display:flex;background:rgba(150,155,175,.22);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(15*var(--u));font-weight:550;color:#5a5f6e;padding:calc(9*var(--u)) calc(21*var(--u));border-radius:99px;cursor:pointer;transition:all .35s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.18)}

.photo{position:absolute;left:50%;top:calc(36*var(--u));transform:translateX(-50%);width:calc(425*var(--u));height:calc(228*var(--u));border-radius:calc(18*var(--u));overflow:hidden;box-shadow:0 calc(18*var(--u)) calc(40*var(--u)) rgba(30,40,80,.25);cursor:ew-resize;touch-action:none}
.photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:62% 42%;pointer-events:none}
.photo .base{filter:sepia(.55) saturate(1.45) hue-rotate(-16deg) brightness(1.08) contrast(1.02)}
.photo .top{filter:saturate(1.3) hue-rotate(-14deg) contrast(1.07) brightness(1.04);clip-path:inset(0 9% 0 0)}
.wipe{position:absolute;top:0;bottom:0;left:91%;width:calc(2.5*var(--u));background:rgba(255,255,255,.85);box-shadow:0 0 calc(16*var(--u)) rgba(255,255,255,.8)}
.bar{position:absolute;left:50%;bottom:calc(40*var(--u));transform:translateX(-50%)}
</style><div class="stage"><div class="photo"><img class="base" src="/mose/media/coast.webp" alt=""><img class="top" src="/mose/media/coast.webp" alt=""><div class="wipe"></div></div>
<div class="seg bar"><button data-f="none">Natural</button><button data-f="amber">Amber</button><button data-f="cool" class="on">Cool</button><button data-f="film">Film</button></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const filters={none:'none',amber:'sepia(.5) saturate(1.55) hue-rotate(-15deg) brightness(1.07)',cool:'saturate(1.3) hue-rotate(-14deg) contrast(1.07) brightness(1.04)',film:'sepia(.32) contrast(1.14) saturate(.8) brightness(.97)'};
const top=q('.top'),wipe=q('.wipe'),photo=q('.photo');let raf,cur='cool';
const setX=x=>{x=Math.max(0,Math.min(100,x));top.style.clipPath='inset(0 '+(100-x)+'% 0 0)';wipe.style.left=x+'%';};
qa('.bar button').forEach(b=>this.on(b,'click',()=>{
 qa('.bar button').forEach(x=>x.classList.toggle('on',x===b));cur=b.dataset.f;
 top.style.filter=filters[cur];
 const t0=performance.now();cancelAnimationFrame(raf);
 const step=t=>{const p=Math.min(1,(t-t0)/760),e=1-Math.pow(1-p,3);setX(e*91);
   if(p<1)raf=requestAnimationFrame(step);};
 raf=requestAnimationFrame(step);this.emit({value:cur,label:b.textContent});}));
this.on(photo,'pointerdown',e=>{photo.setPointerCapture(e.pointerId);cancelAnimationFrame(raf);
 const mv=ev=>{const r=photo.getBoundingClientRect();setX((ev.clientX-r.left)/r.width*100);};
 const up=()=>{photo.removeEventListener('pointermove',mv);photo.removeEventListener('pointerup',up);
   this.emit({value:cur,label:'wipe'});};
 photo.addEventListener('pointermove',mv);photo.addEventListener('pointerup',up);mv(e);});

    }
  }
  customElements.define(tag,El);
})();
