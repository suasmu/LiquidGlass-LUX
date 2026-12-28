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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#1d1d1f;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#ffffff;overflow:hidden;user-select:none}
.seg{position:relative;display:flex;background:rgba(150,155,175,.16);border-radius:99px;padding:calc(4*var(--u))}
.seg .ind{position:absolute;top:calc(4*var(--u));bottom:calc(4*var(--u));background:#fff;border-radius:99px;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.16);transition:left .5s cubic-bezier(.3,1.25,.35,1),width .5s cubic-bezier(.3,1.25,.35,1)}
.seg button{position:relative;z-index:1;border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:550;color:#8a8f9e;padding:calc(9*var(--u)) calc(20*var(--u));border-radius:99px;cursor:pointer;transition:color .3s}

.photo{position:absolute;left:50%;top:calc(54*var(--u));transform:translateX(-50%);width:calc(362*var(--u));height:calc(198*var(--u));border-radius:calc(16*var(--u));overflow:hidden;box-shadow:0 calc(14*var(--u)) calc(34*var(--u)) rgba(30,40,80,.22);cursor:ew-resize;touch-action:none}
.photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:62% 42%;pointer-events:none}
.bar{position:absolute;left:50%;bottom:calc(42*var(--u));transform:translateX(-50%)}
.seg button[data-f="none"].on{color:#1d1d1f}.seg button[data-f="amber"].on{color:#e8890c}
.seg button[data-f="cool"].on{color:#0a84ff}.seg button[data-f="film"].on{color:#1faa59}
</style><div class="stage"><div class="photo"><img class="base" src="/mose/media/coast.webp" alt=""><img class="top" src="/mose/media/coast.webp" alt=""></div>
<div class="seg bar"><i class="ind"></i><button data-f="none" class="on">Natural</button><button data-f="amber">Amber</button><button data-f="cool">Cool</button><button data-f="film">Film</button></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const filters={none:'none',amber:'sepia(.55) saturate(1.5) hue-rotate(-16deg) brightness(1.08)',cool:'saturate(1.35) hue-rotate(-16deg) contrast(1.08) brightness(1.03)',film:'sepia(.28) hue-rotate(14deg) saturate(.82) contrast(1.1) brightness(1.0)'};
const base=q('.base'),top=q('.top'),photo=q('.photo'),ind=q('.ind');let raf,cur='none';
const moveInd=b=>{ind.style.left=b.offsetLeft+'px';ind.style.width=b.offsetWidth+'px';};
requestAnimationFrame(()=>moveInd(q('.bar .on')));
const setX=x=>{const m='linear-gradient(90deg,#000 '+x+'%,transparent '+(x+9)+'%)';
 top.style.webkitMaskImage=m;top.style.maskImage=m;};
setX(100);
qa('.bar button').forEach(b=>this.on(b,'click',()=>{
 if(b.dataset.f===cur)return;
 qa('.bar button').forEach(x=>x.classList.toggle('on',x===b));moveInd(b);
 base.style.filter=filters[cur];cur=b.dataset.f;top.style.filter=filters[cur];
 const t0=performance.now();cancelAnimationFrame(raf);
 const step=t=>{const p=Math.min(1,(t-t0)/720),e=1-Math.pow(1-p,3);setX(-9+e*109);
   if(p<1)raf=requestAnimationFrame(step);};
 raf=requestAnimationFrame(step);this.emit({value:cur,label:b.textContent});}));
this.on(photo,'pointerdown',e=>{photo.setPointerCapture(e.pointerId);cancelAnimationFrame(raf);
 const mv=ev=>{const r=photo.getBoundingClientRect();setX((ev.clientX-r.left)/r.width*100-4);};
 const up=()=>{photo.removeEventListener('pointermove',mv);photo.removeEventListener('pointerup',up);
   this.emit({value:cur,label:'wipe'});};
 photo.addEventListener('pointermove',mv);photo.addEventListener('pointerup',up);mv(e);});

    }
  }
  customElements.define(tag,El);
})();
