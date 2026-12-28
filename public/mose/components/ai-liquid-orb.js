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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#ffffff;overflow:hidden;user-select:none}
.pill{background:#fff;border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(14*var(--u)) calc(36*var(--u)) rgba(35,45,90,.13),0 calc(2*var(--u)) calc(8*var(--u)) rgba(35,45,90,.07),inset 0 1px 0 #fff}
.ambient{position:absolute;left:50%;top:50%;width:calc(520*var(--u));height:calc(250*var(--u));transform:translate(-50%,-50%);background:radial-gradient(ellipse at 30% 50%,rgba(90,140,255,.20),transparent 55%),radial-gradient(ellipse at 72% 60%,rgba(255,120,200,.14),transparent 55%);pointer-events:none}
.pill{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(408*var(--u));height:calc(94*var(--u));border-radius:99px;display:flex;align-items:center;gap:calc(17*var(--u));padding:0 calc(30*var(--u)) 0 calc(13*var(--u));cursor:pointer}
.orb{flex:none;width:calc(68*var(--u));height:calc(68*var(--u));border-radius:50%;position:relative;overflow:hidden;background:radial-gradient(circle at 38% 34%,#bfe3ff 0,#5b8cff 26%,#3b2fb8 58%,#120e3d 100%);box-shadow:0 calc(10*var(--u)) calc(26*var(--u)) rgba(70,60,220,.40),inset 0 0 0 1px rgba(255,255,255,.45)}
.orb::before{content:'';position:absolute;inset:-22%;background:conic-gradient(from 20deg,transparent 0 18%,#f472b6 26%,#38bdf8 40%,transparent 52%,#fb923c 66%,#a78bfa 80%,transparent 92%);filter:blur(calc(5*var(--u)));opacity:.85;animation:spin 6s linear infinite}
.orb::after{content:'';position:absolute;left:6%;right:6%;top:38%;height:26%;border:2px solid rgba(190,230,255,.85);border-top-color:rgba(244,114,182,.9);border-radius:50%;transform:rotate(-18deg)}
@keyframes spin{to{transform:rotate(360deg)}}
.tt{font-size:calc(18*var(--u));font-weight:720}
.ss{font-size:calc(13*var(--u));color:#8a90a0;margin-top:calc(4*var(--u));display:flex;align-items:center;gap:calc(6*var(--u))}
.ss i{width:calc(7*var(--u));height:calc(7*var(--u));border-radius:50%;background:#0a84ff;display:block}
.wave{margin-left:auto;display:flex;align-items:center;gap:calc(4*var(--u));height:calc(34*var(--u))}
.wave i{width:calc(4.5*var(--u));border-radius:99px;display:block;animation:eq 1s ease-in-out infinite alternate}
@keyframes eq{from{transform:scaleY(.4)}to{transform:scaleY(1)}}
.paused .wave i,.paused .orb::before{animation-play-state:paused}
</style><div class="stage"><div class="ambient"></div><div class="pill" role="button">
<div class="orb"></div>
<div><div class="tt">Thinking...</div><div class="ss"><i></i><span>Synthesizing context</span></div></div>
<div class="wave"></div>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const colors=['#0a84ff','#38bdf8','#6366f1','#a855f7','#fb923c'];
const heights=[18,30,24,32,20];
const wave=q('.wave');
heights.forEach((h,i)=>{const b=document.createElement('i');
 b.style.height=`calc(${h}*var(--u))`;b.style.background=colors[i];
 b.style.animationDelay=(i*.12)+'s';b.style.animationDuration=(0.75+i*.08)+'s';
 wave.appendChild(b);});
const states=[['Thinking...','Synthesizing context'],['Listening...','Voice input active'],['Speaking...','Generating response']];
let idx=0;const pill=q('.pill');
this.on(pill,'click',()=>{idx=(idx+1)%3;
 q('.tt').textContent=states[idx][0];q('.ss span').textContent=states[idx][1];
 this.emit({value:states[idx][0].replace('...','').toLowerCase(),label:'voice'});});

    }
  }
  customElements.define(tag,El);
})();
