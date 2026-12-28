(() => {
  const tag='motion-map-cluster-split';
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
.map{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(560*var(--u));height:calc(330*var(--u));border-radius:calc(30*var(--u));background:#eef0ec;overflow:hidden;box-shadow:0 calc(20*var(--u)) calc(44*var(--u)) rgba(40,50,60,.16)}
.park{position:absolute;left:6%;bottom:9%;width:32%;height:38%;background:#cdeccd;border-radius:calc(18*var(--u))}
.lake{position:absolute;right:5%;top:7%;width:33%;height:36%;background:#c4e2fb;border-radius:calc(18*var(--u))}
.r{position:absolute;background:#fff}.v1{left:27%;top:0;width:calc(16*var(--u));height:100%}.v2{left:72%;top:0;width:calc(16*var(--u));height:100%}
.h1{top:34%;left:0;height:calc(16*var(--u));width:100%}.h2{top:71%;left:0;height:calc(16*var(--u));width:100%}
.goo{position:absolute;inset:0;width:100%;height:100%}
.badge{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(68*var(--u));height:calc(68*var(--u));border-radius:50%;border:calc(3*var(--u)) solid rgba(255,255,255,.85);background:radial-gradient(circle at 32% 28%,#7cc4ff,#0a84ff 62%,#0066d6);color:#fff;font:inherit;font-size:calc(30*var(--u));font-weight:750;cursor:pointer;box-shadow:0 calc(10*var(--u)) calc(26*var(--u)) rgba(10,110,255,.45);transition:all .45s cubic-bezier(.3,1.5,.4,1);z-index:3}
.pin{position:absolute;left:50%;top:50%;width:calc(46*var(--u));height:calc(46*var(--u));margin:calc(-23*var(--u));border-radius:50%;border:calc(2.5*var(--u)) solid #fff;background:var(--c);color:#fff;font-size:calc(19*var(--u));cursor:pointer;opacity:0;transform:scale(.4);transition:all .65s cubic-bezier(.25,1.45,.35,1);box-shadow:0 calc(8*var(--u)) calc(20*var(--u)) rgba(30,40,60,.3);z-index:2}
.map.open .badge{transform:translate(-50%,-50%) scale(.25);opacity:0;pointer-events:none}
.map.open .pin{opacity:1}
.map.open .p1{transform:translate(calc(-150*var(--u)),calc(-78*var(--u)))}
.map.open .p2{transform:translate(calc(150*var(--u)),calc(-78*var(--u)))}
.map.open .p3{transform:translate(calc(-150*var(--u)),calc(82*var(--u)))}
.map.open .p4{transform:translate(calc(150*var(--u)),calc(82*var(--u)))}</style><div class="stage"><div class="map"><i class="park"></i><i class="lake"></i><i class="r v1"></i><i class="r v2"></i><i class="r h1"></i><i class="r h2"></i>
<svg class="goo" viewBox="0 0 560 330"><defs><filter id="g"><feGaussianBlur stdDeviation="9" result="b"/><feColorMatrix in="b" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -10"/></filter></defs><g filter="url(#g)" fill="#1a8cff"><circle class="gc" cx="280" cy="165" r="34"/><circle class="gc" cx="280" cy="165" r="27"/><circle class="gc" cx="280" cy="165" r="27"/><circle class="gc" cx="280" cy="165" r="27"/><circle class="gc" cx="280" cy="165" r="27"/></g></svg>
<button class="badge">4</button>
<button class="pin p1" style="--c:#1a8cff">⌂</button><button class="pin p2" style="--c:#ff9500">＋</button><button class="pin p3" style="--c:#34c759">●</button><button class="pin p4" style="--c:#af52de">▣</button>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const map=q('.map'),badge=q('.badge'),gcs=qa('.gc');
const targets=[[280,165,34],[130,87,24],[430,87,24],[130,247,24],[430,247,24]];
let open=false,raf;
const anim=to=>{const from=gcs.map(c=>[+c.getAttribute('cx'),+c.getAttribute('cy'),+c.getAttribute('r')]);
 const t0=performance.now();cancelAnimationFrame(raf);
 const step=t=>{const p=Math.min(1,(t-t0)/640),e=1-Math.pow(1-p,3);
  gcs.forEach((c,i)=>{const f=from[i],g=to[i];c.setAttribute('cx',f[0]+(g[0]-f[0])*e);c.setAttribute('cy',f[1]+(g[1]-f[1])*e);c.setAttribute('r',f[2]+(g[2]-f[2])*e);});
  if(p<1)raf=requestAnimationFrame(step);};raf=requestAnimationFrame(step);};
const toggle=v=>{open=v;map.classList.toggle('open',open);
 anim(open?targets:[[280,165,34],[280,165,27],[280,165,27],[280,165,27],[280,165,27]]);
 this.emit({value:open?4:1,label:open?'split':'merged'});};
this.on(badge,'click',()=>toggle(true));
qa('.pin').forEach(p=>this.on(p,'click',()=>toggle(false)));

    }
  }
  customElements.define(tag,El);
})();
