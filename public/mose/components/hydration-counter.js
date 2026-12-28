(() => {
  const tag='motion-hydration-counter';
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
      root.innerHTML=`<style>:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181d;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fdfdfe;overflow:hidden;user-select:none}
.pill{background:#fff;border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(14*var(--u)) calc(36*var(--u)) rgba(35,45,90,.13),0 calc(2*var(--u)) calc(8*var(--u)) rgba(35,45,90,.07),inset 0 1px 0 #fff}

.card{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(196*var(--u));height:calc(268*var(--u));border-radius:calc(28*var(--u));background:#fff;border:1px solid rgba(20,25,50,.04);box-shadow:0 calc(20*var(--u)) calc(46*var(--u)) rgba(35,45,90,.14);overflow:visible}
.inner{position:absolute;inset:0;border-radius:calc(28*var(--u));overflow:hidden}
.head{position:absolute;left:calc(22*var(--u));top:calc(20*var(--u));z-index:2}
.lab{font-size:calc(12.5*var(--u));font-weight:650;color:#0a6cff;display:flex;align-items:center;gap:calc(5*var(--u))}
.lab svg{width:calc(11*var(--u));height:calc(11*var(--u))}
.amt{font-size:calc(33*var(--u));font-weight:780;letter-spacing:-.02em;margin-top:calc(6*var(--u));font-variant-numeric:tabular-nums}
.goal{font-size:calc(13*var(--u));font-weight:600;color:#35a7ff;margin-top:calc(3*var(--u))}
.water{position:absolute;left:0;right:0;bottom:0;height:42%;transition:height .8s cubic-bezier(.3,1.2,.35,1)}
.water svg{position:absolute;left:0;top:calc(-16*var(--u));width:200%;height:calc(18*var(--u));animation:drift 4s linear infinite}
@keyframes drift{to{transform:translateX(-50%)}}
.fill{position:absolute;inset:0;background:linear-gradient(180deg,#4db8ff,#0a6cff)}
.bub{position:absolute;border-radius:50%;background:rgba(255,255,255,.45)}
.add{position:absolute;right:calc(-16*var(--u));bottom:calc(26*var(--u));z-index:3;border:0;cursor:pointer;font:inherit;font-size:calc(13.5*var(--u));font-weight:700;color:#0a6cff;background:rgba(255,255,255,.92);backdrop-filter:blur(8px);border-radius:99px;padding:calc(9*var(--u)) calc(16*var(--u));box-shadow:0 calc(10*var(--u)) calc(24*var(--u)) rgba(10,108,255,.28);display:flex;align-items:center;gap:calc(5*var(--u));transition:transform .18s}
.add:active{transform:scale(.92)}
.add svg{width:calc(11*var(--u));height:calc(11*var(--u))}
</style><div class="stage"><div class="card"><div class="inner">
<div class="head"><div class="lab"><svg viewBox="0 0 24 24" fill="#0a6cff"><path d="M12 2.7 5.6 10a8 8 0 1 0 12.8 0z"/></svg>Hydration</div>
<div class="amt">1,375 ml</div><div class="goal">55% · Goal 2,500 ml</div></div>
<div class="water"><svg viewBox="0 0 400 18" preserveAspectRatio="none"><path d="M0 12 Q50 2 100 12 T200 12 T300 12 T400 12 V18 H0 Z" fill="#4db8ff" opacity=".55"/><path d="M0 14 Q50 5 100 14 T200 14 T300 14 T400 14 V18 H0 Z" fill="#2ea8ff"/></svg>
<div class="fill"></div>
<span class="bub" style="left:22%;bottom:18%;width:calc(9*var(--u));height:calc(9*var(--u))"></span>
<span class="bub" style="left:58%;bottom:34%;width:calc(6*var(--u));height:calc(6*var(--u))"></span>
<span class="bub" style="left:78%;bottom:12%;width:calc(11*var(--u));height:calc(11*var(--u))"></span>
</div></div>
<button class="add"><svg viewBox="0 0 24 24" fill="#0a6cff"><path d="M12 2.7 5.6 10a8 8 0 1 0 12.8 0z"/></svg>+250ml</button>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

let ml=1375;const GOAL=2500;
const render=()=>{q('.amt').textContent=ml.toLocaleString('en-US')+' ml';
 q('.goal').textContent=Math.round(ml/GOAL*100)+'% · Goal 2,500 ml';
 q('.water').style.height=Math.min(92,ml/GOAL*100*0.78)+'%';};
render();
this.on(q('.add'),'click',()=>{ml=Math.min(GOAL,ml+250);render();
 this.emit({value:ml,label:'hydration'});});

    }
  }
  customElements.define(tag,El);
})();
