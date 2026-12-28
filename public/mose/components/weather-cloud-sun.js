(() => {
  const tag='motion-weather-cloud-sun';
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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#fff;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
.card{position:absolute;left:50%;top:50%;transform:translate(-50%,-49%);width:calc(409*var(--u));height:calc(257*var(--u));border-radius:calc(32*var(--u));overflow:hidden;cursor:pointer;box-shadow:0 calc(28*var(--u)) calc(54*var(--u)) rgba(40,110,200,.34),inset 0 1px 0 rgba(255,255,255,.5);background:linear-gradient(155deg,#6d84ad 0%,#7d97bd 52%,#8fb0d2 100%);transition:background 1s ease}
.stage.sunny .card{background:linear-gradient(125deg,#0a8cff 0%,#43b4f7 52%,#93dcfa 100%)}
.sun{position:absolute;left:calc(222*var(--u));top:calc(56*var(--u));width:calc(66*var(--u));height:calc(66*var(--u));border-radius:50%;background:radial-gradient(circle at 40% 36%,#fffbd6,#ffef8a 62%,#ffe066);box-shadow:0 0 calc(52*var(--u)) rgba(255,232,120,.75);transition:all 1s cubic-bezier(.3,1.25,.36,1)}
.stage.sunny .sun{left:calc(246*var(--u));top:calc(44*var(--u));width:calc(78*var(--u));height:calc(78*var(--u))}
.cloud{position:absolute;left:calc(136*var(--u));top:calc(50*var(--u));width:calc(150*var(--u));height:calc(92*var(--u));transition:all 1s cubic-bezier(.3,1.25,.36,1);filter:drop-shadow(0 calc(16*var(--u)) calc(18*var(--u)) rgba(35,75,135,.32))}
.cloud i{position:absolute;background:linear-gradient(180deg,#ffffff,#cfe8fb);border-radius:99px}
.cloud .b1{left:0;bottom:0;width:calc(150*var(--u));height:calc(56*var(--u))}
.cloud .b2{left:calc(22*var(--u));top:0;width:calc(84*var(--u));height:calc(84*var(--u));border-radius:50%}
.cloud .b3{right:calc(4*var(--u));top:calc(20*var(--u));width:calc(60*var(--u));height:calc(60*var(--u));border-radius:50%}
.stage.sunny .cloud{left:calc(88*var(--u));top:calc(66*var(--u));transform:scale(1)}
.rain{position:absolute;left:calc(182*var(--u));top:calc(148*var(--u));display:flex;gap:calc(22*var(--u));transition:opacity .6s}
.rain i{width:calc(4*var(--u));height:calc(17*var(--u));border-radius:99px;background:rgba(255,255,255,.8);transform:rotate(14deg);animation:drop 1.1s ease-in infinite}
.rain i:nth-child(2){animation-delay:.35s}.rain i:nth-child(3){animation-delay:.7s}
@keyframes drop{0%{transform:rotate(14deg) translateY(calc(-6*var(--u)));opacity:0}35%{opacity:1}100%{transform:rotate(14deg) translateY(calc(14*var(--u)));opacity:0}}
.stage.sunny .rain{opacity:0}
.temp{position:absolute;left:calc(36*var(--u));bottom:calc(26*var(--u));font-size:calc(48*var(--u));font-weight:720;letter-spacing:-.03em;line-height:1;text-shadow:0 calc(3*var(--u)) calc(16*var(--u)) rgba(20,70,140,.3)}
.curve{position:absolute;right:calc(30*var(--u));bottom:calc(30*var(--u));width:calc(158*var(--u));height:calc(52*var(--u))}
</style><div class="stage sunny"><div class="card">
<div class="sun"></div>
<svg class="cloud" viewBox="0 0 150 92"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfe9fb"/></linearGradient></defs><path d="M28 82 a24 24 0 0 1-4-47 a34 34 0 0 1 62-12 a26 26 0 0 1 34 18 a20 20 0 0 1-6 41 Z" fill="url(#cg)"/></svg>
<div class="rain"><i></i><i></i><i></i></div>
<div class="temp">24&deg;</div>
<svg class="curve" viewBox="0 0 158 52"><path d="M2 48 C 44 44, 66 8, 96 6 C 122 4, 140 34, 156 46" fill="none" stroke="rgba(255,255,255,.65)" stroke-width="1.8" stroke-linecap="round"/></svg>
</div></div>`;
      const q=s=>root.querySelector(s);
      let sunny=true,temp=24,anim=null,auto=true,idle=null;
      const set=v=>{
        sunny=v;
        q('.stage').classList.toggle('sunny',sunny);
        const target=sunny?24:18;
        if(anim)clearInterval(anim);
        anim=setInterval(()=>{
          temp+=Math.sign(target-temp);
          q('.temp').innerHTML=temp+'&deg;';
          if(temp===target){clearInterval(anim);anim=null;}
        },110);
        this._timers.push(anim);
      };
      this.every(3400,()=>{ if(auto) set(!sunny); });
      this.on(q('.card'),'click',()=>{
        auto=false;set(!sunny);
        this.emit({value:sunny?24:18,label:sunny?'Sunny':'Cloudy'});
        if(idle)clearTimeout(idle);
        idle=setTimeout(()=>{auto=true;},8000);this._timers.push(idle);
      });
    }
  }
  customElements.define(tag,El);
})();
