(() => {
  const tag='motion-typing-bubble';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:radial-gradient(60% 70% at 50% 45%,#fff,#fbfbfd 70%,#f6f7fa);overflow:hidden;user-select:none}
.w{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}
.card{background:#fff;border:1px solid rgba(20,30,60,.05);box-shadow:0 calc(24*var(--u)) calc(50*var(--u)) rgba(70,100,180,.16),0 calc(4*var(--u)) calc(14*var(--u)) rgba(70,100,180,.08);border-radius:calc(24*var(--u))}
button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
.pill{display:inline-flex;align-items:center;gap:calc(6*var(--u));padding:calc(8*var(--u)) calc(16*var(--u));border-radius:99px;font-size:calc(14*var(--u));font-weight:600;color:#5b6070;background:#fff;box-shadow:0 calc(6*var(--u)) calc(18*var(--u)) rgba(70,100,180,.12);transition:all .3s cubic-bezier(.3,1.4,.4,1)}
.pill.on{color:#0a6cff;box-shadow:0 0 0 calc(1.5*var(--u)) #7db8ff,0 calc(8*var(--u)) calc(20*var(--u)) rgba(10,108,255,.18)}
.pill:active{transform:scale(.94)}

.bub{left:57%;top:46%;width:calc(158*var(--u));height:calc(70*var(--u));background:#fff;border-radius:calc(36*var(--u));display:flex;align-items:center;justify-content:center;gap:calc(10*var(--u));box-shadow:0 calc(22*var(--u)) calc(44*var(--u)) rgba(80,120,220,.20),0 calc(3*var(--u)) calc(10*var(--u)) rgba(80,120,220,.10);cursor:pointer}
.bub:before{content:'';position:absolute;left:calc(6*var(--u));bottom:calc(-9*var(--u));width:calc(26*var(--u));height:calc(26*var(--u));background:#fff;border-radius:0 0 0 calc(22*var(--u));transform:rotate(-38deg) skewX(-18deg);box-shadow:calc(-6*var(--u)) calc(8*var(--u)) calc(14*var(--u)) rgba(80,120,220,.12)}
.bub i{width:calc(15*var(--u));height:calc(15*var(--u));border-radius:50%;background:radial-gradient(circle at 35% 30%,#7cc0ff,#0a6cff);animation:tp 1.2s ease-in-out infinite}
.bub i:nth-child(2){animation-delay:.18s}.bub i:nth-child(3){animation-delay:.36s}
@keyframes tp{0%,60%,100%{transform:translateY(0);opacity:.55}30%{transform:translateY(calc(-9*var(--u)));opacity:1}}
</style><div class="stage"><div class="w bub" title="typing"><i></i><i></i><i></i></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

let fast=false;const bub=q('.bub');
this.on(bub,'click',()=>{fast=!fast;qa('.bub i').forEach(d=>d.style.animationDuration=fast?'.55s':'1.2s');
 this.emit({value:fast?'fast':'normal',label:'typing'});});

    }
  }
  customElements.define(tag,El);
})();
