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
.photo{position:absolute;left:50%;top:calc(34*var(--u));transform:translateX(-50%);width:calc(470*var(--u));height:calc(262*var(--u));border-radius:calc(20*var(--u));overflow:hidden;box-shadow:0 calc(20*var(--u)) calc(44*var(--u)) rgba(30,40,80,.28)}
.photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.photo .top{filter:saturate(1.25) hue-rotate(-12deg) contrast(1.06) brightness(1.03);clip-path:inset(0 8% 0 0)}
.wipe{position:absolute;top:0;bottom:0;left:92%;width:calc(3*var(--u));background:rgba(255,255,255,.9);box-shadow:0 0 calc(18*var(--u)) rgba(255,255,255,.9)}
.bar{position:absolute;left:50%;bottom:calc(38*var(--u));transform:translateX(-50%)}</style><div class="stage"><div class="photo"><img class="base" src="/mose/media/coast.webp" alt=""><img class="top" src="/mose/media/coast.webp" alt=""><div class="wipe"></div></div>
<div class="seg bar"><button data-f="none">Natural</button><button data-f="amber">Amber</button><button data-f="cool" class="on">Cool</button><button data-f="film">Film</button></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const filters={none:'none',amber:'sepia(.45) saturate(1.5) hue-rotate(-14deg) brightness(1.05)',cool:'saturate(1.25) hue-rotate(-12deg) contrast(1.06) brightness(1.03)',film:'sepia(.3) contrast(1.12) saturate(.82) brightness(.98)'};
const top=q('.top'),wipe=q('.wipe');let raf;
qa('.bar button').forEach(b=>this.on(b,'click',()=>{
 qa('.bar button').forEach(x=>x.classList.toggle('on',x===b));
 top.style.filter=filters[b.dataset.f];
 const t0=performance.now();cancelAnimationFrame(raf);
 const step=t=>{const p=Math.min(1,(t-t0)/720),e=1-Math.pow(1-p,3),x=e*108-4;
   top.style.clipPath=`inset(0 ${100-x}% 0 0)`;wipe.style.left=x+'%';wipe.style.opacity=p<1?1:0;
   if(p<1)raf=requestAnimationFrame(step);};
 raf=requestAnimationFrame(step);this.emit({value:b.dataset.f,label:b.textContent});
}));

    }
  }
  customElements.define(tag,El);
})();
