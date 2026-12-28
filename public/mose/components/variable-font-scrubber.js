(() => {
  const tag='motion-variable-font-scrubber';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#f0f0f4;overflow:hidden;user-select:none}
.seg{position:relative;display:flex;background:rgba(150,155,175,.16);border-radius:99px;padding:calc(4*var(--u))}
.seg .ind{position:absolute;top:calc(4*var(--u));bottom:calc(4*var(--u));background:#fff;border-radius:99px;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.16);transition:left .5s cubic-bezier(.3,1.25,.35,1),width .5s cubic-bezier(.3,1.25,.35,1)}
.seg button{position:relative;z-index:1;border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:550;color:#8a8f9e;padding:calc(9*var(--u)) calc(20*var(--u));border-radius:99px;cursor:pointer;transition:color .3s}

.card2{position:absolute;left:50%;top:calc(70*var(--u));transform:translateX(-50%);width:calc(378*var(--u));height:calc(140*var(--u));border-radius:calc(20*var(--u));background:#fff;box-shadow:0 calc(18*var(--u)) calc(42*var(--u)) rgba(35,45,80,.14),inset 0 1px 0 #fff;display:grid;place-content:center;text-align:center;cursor:ew-resize;touch-action:none}
.aa{font-size:calc(68*var(--u));font-weight:300;line-height:1;letter-spacing:-.02em}
.track2{width:calc(104*var(--u));height:calc(3*var(--u));border-radius:99px;background:rgba(140,148,170,.2);margin:calc(12*var(--u)) auto 0;overflow:hidden}
.track2 i{display:block;height:100%;width:0;background:#0a84ff;border-radius:99px}
.meta{margin-top:calc(10*var(--u));font-size:calc(12.5*var(--u));color:#8a8f9e;font-weight:550;font-variant-numeric:tabular-nums}
.meta b{color:#1d1d1f}
.meta i{display:inline-block;width:calc(7*var(--u));height:calc(7*var(--u));border-radius:50%;background:#0a84ff;margin-right:calc(7*var(--u))}
.bar{position:absolute;left:50%;top:calc(230*var(--u));transform:translateX(-50%);width:calc(378*var(--u));justify-content:space-between}
.bar button{flex:1;padding:calc(10*var(--u)) 0;font-size:calc(13*var(--u))}
.bar button.on{color:#0a84ff}
.bar .sep{position:absolute;top:50%;width:calc(1.5*var(--u));height:calc(9*var(--u));background:rgba(120,130,155,.35);transform:translate(-50%,-50%);z-index:0}
</style><div class="stage"><div class="card2"><div class="aa">Aa</div><div class="track2"><i></i></div><div class="meta"><i></i><b>300</b><span> · Light</span></div></div>
<div class="seg bar"><i class="ind"></i><i class="sep" style="left:25%"></i><i class="sep" style="left:50%"></i><i class="sep" style="left:75%"></i><button data-w="300" class="on">300</button><button data-w="500">500</button><button data-w="600">600</button><button data-w="800">800</button></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const aa=q('.aa'),metaB=q('.meta b'),metaS=q('.meta span'),card=q('.card2'),fill=q('.track2 i'),ind=q('.ind');
const name=w=>w<400?'Light':w<550?'Medium':w<700?'Semibold':'Heavy';
let weight=300,raf;
const set=w=>{weight=w;aa.style.fontWeight=w;
 aa.style.fontVariationSettings="'wght' "+w;
 fill.style.width=((w-300)/500*100)+'%';
 metaB.textContent=Math.round(w);metaS.textContent=' · '+name(w);};
const moveInd=b=>{const w=b.offsetWidth*.72;
 ind.style.left=(b.offsetLeft+(b.offsetWidth-w)/2)+'px';ind.style.width=w+'px';};
const mark=w=>qa('.bar button').forEach(x=>{const on=+x.dataset.w===w;
 x.classList.toggle('on',on);if(on)moveInd(x);});
set(300);requestAnimationFrame(()=>mark(300));
const animateTo=w=>{const from=weight,t0=performance.now();cancelAnimationFrame(raf);
 const step=t=>{const p=Math.min(1,(t-t0)/560),e=1-Math.pow(1-p,3);
  set(from+(w-from)*e);if(p<1)raf=requestAnimationFrame(step);};
 raf=requestAnimationFrame(step);mark(w);};
qa('.bar button').forEach(b=>this.on(b,'click',()=>{animateTo(+b.dataset.w);
 this.emit({value:+b.dataset.w,label:name(+b.dataset.w)});}));
this.on(card,'pointerdown',e=>{card.setPointerCapture(e.pointerId);cancelAnimationFrame(raf);
 const sx=e.clientX,sw=weight,u=q('.stage').clientWidth/680;
 const mv=ev=>set(Math.max(300,Math.min(800,sw+(ev.clientX-sx)/u*2.4)));
 const up=()=>{card.removeEventListener('pointermove',mv);card.removeEventListener('pointerup',up);
  const snap=[300,500,600,800].reduce((a,b)=>Math.abs(b-weight)<Math.abs(a-weight)?b:a);
  animateTo(snap);this.emit({value:snap,label:name(snap)});};
 card.addEventListener('pointermove',mv);card.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
