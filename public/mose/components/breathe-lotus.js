(() => {
  const tag='motion-breathe-lotus';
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

.wrapbr{display:grid;justify-items:center;gap:calc(26*var(--u))}
.orb{width:calc(216*var(--u));height:calc(216*var(--u));border-radius:50%;background:#fff;display:grid;place-content:center;box-shadow:0 calc(28*var(--u)) calc(56*var(--u)) rgba(90,150,255,.20),inset 0 0 0 1px rgba(20,30,60,.04)}
.core{position:relative;width:calc(86*var(--u));height:calc(86*var(--u));animation:br 4s ease-in-out infinite alternate}
.core i{position:absolute;inset:0;border-radius:46% 54% 52% 48%/52% 46% 54% 48%;background:radial-gradient(circle at 40% 35%,rgba(190,240,255,.95),rgba(64,190,255,.55) 55%,rgba(10,120,255,.28));mix-blend-mode:multiply}
.core i:nth-child(2){transform:rotate(60deg) scale(.88);opacity:.75}
.core i:nth-child(3){transform:rotate(120deg) scale(.76);opacity:.6}
@keyframes br{from{transform:scale(.78);filter:blur(.4px)}to{transform:scale(1.14);filter:blur(0)}}
.lab2{color:#9db4d8;font-size:calc(14*var(--u));font-weight:600;letter-spacing:.04em}
</style><div class="stage"><div class="w wrapbr"><div class="orb"><div class="core"><i></i><i></i><i></i></div></div><div class="lab2">• Inhale</div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

let inh=true;const lab=q('.lab2');
this.every(4000,()=>{inh=!inh;lab.textContent=inh?'• Inhale':'• Exhale';
 this.emit({value:inh?'inhale':'exhale',label:'breathe'});});
this.on(q('.orb'),'click',()=>this.emit({value:inh?'inhale':'exhale',label:'breathe'}));

    }
  }
  customElements.define(tag,El);
})();
