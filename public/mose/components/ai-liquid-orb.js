(() => {
  const tag='motion-ai-liquid-orb';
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

.pill{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(356*var(--u));height:calc(88*var(--u));border-radius:99px;display:flex;align-items:center;gap:calc(16*var(--u));padding:0 calc(26*var(--u)) 0 calc(12*var(--u));cursor:pointer}
.orb{flex:none;width:calc(64*var(--u));height:calc(64*var(--u));border-radius:50%;position:relative;overflow:hidden;box-shadow:0 calc(10*var(--u)) calc(24*var(--u)) rgba(90,60,220,.35),inset 0 0 0 1px rgba(255,255,255,.5);background:radial-gradient(circle at 32% 28%,#fff 0,#ffd6f2 14%,#7dd3fc 38%,#6366f1 62%,#1e1b4b 100%)}
.orb::before{content:'';position:absolute;inset:-30%;background:conic-gradient(from 0deg,#f472b6,#38bdf8,#a78bfa,#fb923c,#f472b6);filter:blur(calc(10*var(--u)));opacity:.75;animation:spin 5s linear infinite}
.orb::after{content:'';position:absolute;left:18%;top:12%;width:42%;height:30%;border-radius:50%;background:radial-gradient(ellipse,rgba(255,255,255,.95),transparent 70%)}
@keyframes spin{to{transform:rotate(360deg)}}
.tt{font-size:calc(17.5*var(--u));font-weight:700}
.ss{font-size:calc(13*var(--u));color:#8a90a0;margin-top:calc(4*var(--u));display:flex;align-items:center;gap:calc(6*var(--u))}
.ss i{width:calc(7*var(--u));height:calc(7*var(--u));border-radius:50%;background:#0a84ff;display:block}
.wave{margin-left:auto;display:flex;align-items:center;gap:calc(3.5*var(--u));height:calc(34*var(--u))}
.wave i{width:calc(4*var(--u));border-radius:99px;display:block;animation:eq 1s ease-in-out infinite alternate}
@keyframes eq{from{transform:scaleY(.35)}to{transform:scaleY(1)}}
.paused .wave i{animation-play-state:paused;transform:scaleY(.3)}
.paused .orb::before{animation-play-state:paused}
</style><div class="stage"><div class="pill" role="button">
<div class="orb"></div>
<div><div class="tt">Listening...</div><div class="ss"><i></i>Voice input active</div></div>
<div class="wave"></div>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const colors=['#0a84ff','#38bdf8','#a855f7','#ec4899','#fb923c','#facc15','#22c55e'];
const heights=[16,26,34,22,30,18,24];
const wave=q('.wave');
heights.forEach((h,i)=>{const b=document.createElement('i');
 b.style.height=`calc(${h}*var(--u))`;b.style.background=colors[i];
 b.style.animationDelay=(i*.11)+'s';b.style.animationDuration=(0.7+i*.07)+'s';
 wave.appendChild(b);});
let on=true;const pill=q('.pill');
this.on(pill,'click',()=>{on=!on;pill.classList.toggle('paused',!on);
 q('.tt').textContent=on?'Listening...':'Tap to speak';
 q('.ss').lastChild.textContent=on?'Voice input active':'Voice input paused';
 this.emit({value:on?'listening':'paused',label:'voice'});});

    }
  }
  customElements.define(tag,El);
})();
