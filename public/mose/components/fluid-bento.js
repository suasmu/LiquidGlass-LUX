(() => {
  const tag='motion-fluid-bento';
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

.wrap{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);width:calc(292*var(--u));height:calc(196*var(--u))}
.tile{position:absolute;background:#fff;border:1px solid rgba(20,25,50,.04);border-radius:calc(22*var(--u));box-shadow:0 calc(12*var(--u)) calc(30*var(--u)) rgba(35,45,90,.11);padding:calc(16*var(--u)) calc(18*var(--u));transition:left .65s cubic-bezier(.3,1.25,.35,1),top .65s cubic-bezier(.3,1.25,.35,1),width .65s cubic-bezier(.3,1.25,.35,1),height .65s cubic-bezier(.3,1.25,.35,1);overflow:hidden}
.sun{width:calc(13*var(--u));height:calc(13*var(--u));border-radius:50%;background:#ffb340;box-shadow:0 0 calc(12*var(--u)) rgba(255,179,64,.7)}
.temp{font-size:calc(30*var(--u));font-weight:750;margin-top:calc(14*var(--u));letter-spacing:-.02em}
.bars{position:absolute;left:calc(18*var(--u));bottom:calc(16*var(--u));display:flex;align-items:flex-end;gap:calc(7*var(--u))}
.bars i{width:calc(11*var(--u));border-radius:99px;background:linear-gradient(180deg,#35a7ff,#0a6cff);display:block}
.ringwrap{display:flex;align-items:center;gap:calc(12*var(--u));height:100%}
.pct{font-size:calc(22*var(--u));font-weight:750}
.dot{width:calc(9*var(--u));height:calc(9*var(--u));border-radius:50%;background:#a855f7}
.clock{font-size:calc(21*var(--u));font-weight:700;margin-top:calc(10*var(--u));font-variant-numeric:tabular-nums}
.switcher{position:absolute;left:50%;bottom:calc(52*var(--u));transform:translateX(-50%);display:flex;gap:calc(4*var(--u));background:#fff;border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(6*var(--u)) calc(18*var(--u)) rgba(35,45,90,.10);border-radius:99px;padding:calc(5*var(--u))}
.switcher button{border:0;background:transparent;width:calc(34*var(--u));height:calc(24*var(--u));border-radius:99px;cursor:pointer;display:grid;place-items:center;color:#9aa1b1;transition:all .25s}
.switcher button.on{background:#eef2f8;color:#17181d}
.switcher svg{width:calc(16*var(--u));height:calc(16*var(--u))}
</style><div class="stage"><div class="wrap">
<div class="tile t0"><div class="sun"></div><div class="temp">22&deg;</div><div class="bars"><i style="height:calc(20*var(--u))"></i><i style="height:calc(34*var(--u))"></i><i style="height:calc(26*var(--u))"></i><i style="height:calc(40*var(--u))"></i></div></div>
<div class="tile t1"><div class="ringwrap"><svg width="52" height="52" viewBox="0 0 52 52" style="width:calc(52*var(--u));height:calc(52*var(--u))"><circle cx="26" cy="26" r="21" fill="none" stroke="#e6f4ec" stroke-width="6"/><circle cx="26" cy="26" r="21" fill="none" stroke="#22c55e" stroke-width="6" stroke-linecap="round" stroke-dasharray="132" stroke-dashoffset="8" transform="rotate(-90 26 26)"/></svg><div class="pct">94%</div></div></div>
<div class="tile t2"><div class="dot"></div><div class="clock">12:40</div></div>
</div>
<div class="switcher">
<button class="on" aria-label="layout 1"><svg viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="1" width="6" height="14" rx="1.5"/><rect x="9" y="1" width="6" height="6" rx="1.5"/><rect x="9" y="9" width="6" height="6" rx="1.5"/></svg></button>
<button aria-label="layout 2"><svg viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="1" width="6" height="6" rx="1.5"/><rect x="1" y="9" width="6" height="6" rx="1.5"/><rect x="9" y="1" width="6" height="14" rx="1.5"/></svg></button>
<button aria-label="layout 3"><svg viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="1" width="14" height="6" rx="1.5"/><rect x="1" y="9" width="6" height="6" rx="1.5"/><rect x="9" y="9" width="6" height="6" rx="1.5"/></svg></button>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const layouts=[
 [[0,0,138,196],[150,0,142,92],[150,104,142,92]],
 [[154,0,138,196],[0,0,142,92],[0,104,142,92]],
 [[0,0,292,92],[0,104,140,92],[152,104,140,92]]
];
const tiles=qa('.tile');
const apply=i=>{layouts[i].forEach((r,j)=>{const t=tiles[j];
 t.style.left=`calc(${r[0]}*var(--u))`;t.style.top=`calc(${r[1]}*var(--u))`;
 t.style.width=`calc(${r[2]}*var(--u))`;t.style.height=`calc(${r[3]}*var(--u))`;});
 qa('.switcher button').forEach((b,j)=>b.classList.toggle('on',j===i));};
apply(0);
qa('.switcher button').forEach((b,i)=>this.on(b,'click',()=>{apply(i);this.emit({value:i+1,label:'layout'});}));

    }
  }
  customElements.define(tag,El);
})();
