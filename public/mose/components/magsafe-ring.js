(() => {
  const tag='motion-magsafe-ring';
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
.phone{position:absolute;left:50%;top:calc(36*var(--u));transform:translateX(-50%);width:calc(240*var(--u));height:calc(268*var(--u));border-radius:calc(40*var(--u));background:linear-gradient(160deg,#3a3f52,#191c28);box-shadow:0 calc(28*var(--u)) calc(56*var(--u)) rgba(20,28,60,.45)}
.ring3{position:absolute;left:50%;top:calc(96*var(--u));transform:translate(-50%,-50%) scale(.7);width:calc(132*var(--u));height:calc(132*var(--u));border-radius:50%;border:calc(10*var(--u)) solid rgba(255,255,255,.28);display:grid;place-items:center;transition:all .6s cubic-bezier(.3,1.6,.4,1)}
.ring3.on{transform:translate(-50%,-50%) scale(1);border-color:#34c759;box-shadow:0 0 calc(44*var(--u)) rgba(52,199,89,.65)}
.bolt{font-size:calc(40*var(--u));opacity:.25;transition:opacity .4s}.ring3.on .bolt{opacity:1}
.pct{position:absolute;left:50%;bottom:calc(38*var(--u));transform:translateX(-50%);color:#fff;font-size:calc(30*var(--u));font-weight:780}
.snap{position:absolute;left:50%;bottom:calc(28*var(--u));transform:translateX(-50%)}.snap:active{transform:translateX(-50%) scale(.95)}</style><div class="stage"><div class="phone"><div class="ring3"><div class="bolt">⚡</div></div><div class="pct">72%</div></div>
<button class="btn snap">Snap charger</button></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
let pct=72,on=false,timer=null;const ring=q('.ring3'),pctEl=q('.pct'),btn=q('.snap');
this.on(btn,'click',()=>{on=!on;ring.classList.toggle('on',on);
 btn.textContent=on?'Remove charger':'Snap charger';
 if(on){timer=this.every(650,()=>{if(pct<100){pct++;pctEl.textContent=pct+'%';}});}
 else if(timer)clearInterval(timer);
 this.emit({value:pct,label:on?'charging':'idle'});});

    }
  }
  customElements.define(tag,El);
})();
