(() => {
  const tag='motion-incoming-call-pill';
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
.pill{position:absolute;left:50%;top:calc(120*var(--u));transform:translateX(-50%);display:flex;align-items:center;gap:calc(16*var(--u));padding:calc(16*var(--u)) calc(18*var(--u));border-radius:99px;background:rgba(28,30,38,.92);color:#fff;box-shadow:0 calc(24*var(--u)) calc(50*var(--u)) rgba(15,20,40,.45);animation:ring 1.6s ease-in-out infinite}
@keyframes ring{0%,100%{transform:translateX(-50%) rotate(0)}4%{transform:translateX(-50%) rotate(-1.2deg)}8%{transform:translateX(-50%) rotate(1.2deg)}12%{transform:translateX(-50%) rotate(0)}}
.pill.live{animation:none}
.ava{width:calc(56*var(--u));height:calc(56*var(--u));border-radius:50%;background:linear-gradient(145deg,#ffb340,#ff6a3d);display:grid;place-items:center;font-size:calc(24*var(--u));font-weight:750}
.who b{display:block;font-size:calc(18*var(--u))}.who span{color:rgba(255,255,255,.6);font-size:calc(13*var(--u))}
.act{width:calc(54*var(--u));height:calc(54*var(--u));border-radius:50%;border:0;color:#fff;font-size:calc(21*var(--u));cursor:pointer;transition:transform .2s}
.act:active{transform:scale(.9)}.decline{background:#ff3b30}.accept{background:#34c759;animation:pulse 1.2s infinite}
@keyframes pulse{50%{box-shadow:0 0 0 calc(12*var(--u)) rgba(52,199,89,.25)}}
.tip{position:absolute;left:50%;bottom:calc(70*var(--u));transform:translateX(-50%)}</style><div class="stage"><div class="pill"><div class="ava">M</div><div class="who"><b>Mia Chen</b><span class="sub">mobile</span></div>
<button class="act decline">✕</button><button class="act accept">✆</button></div><div class="lab tip">Tap green to answer</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const pill=q('.pill'),sub=q('.sub'),tip=q('.tip');let sec=0,timer=null;
this.on(q('.accept'),'click',()=>{if(timer)return;pill.classList.add('live');tip.textContent='On call';
 timer=this.every(1000,()=>{sec++;sub.textContent='0'+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');});
 sub.textContent='00:00';this.emit({value:'answered',label:'Mia Chen'});});
this.on(q('.decline'),'click',()=>{if(timer){clearInterval(timer);timer=null;}
 pill.animate([{transform:'translateX(-50%)',opacity:1},{transform:'translateX(-50%) translateY(-30px) scale(.9)',opacity:0}],{duration:420,easing:'ease-in',fill:'forwards'});
 tip.textContent='Call ended';this.emit({value:'declined',label:'Mia Chen'});});

    }
  }
  customElements.define(tag,El);
})();
