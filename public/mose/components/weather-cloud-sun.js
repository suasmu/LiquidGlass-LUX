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
.card{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(400*var(--u));height:calc(272*var(--u));border-radius:calc(30*var(--u));background:linear-gradient(155deg,#7db3e8 0%,#5b93d8 55%,#4a7fc4 100%);box-shadow:0 calc(26*var(--u)) calc(52*var(--u)) rgba(50,100,170,.35);overflow:hidden;cursor:pointer;transition:background .8s}
.stage.sunny .card{background:linear-gradient(155deg,#8fd0f5 0%,#5db4ee 55%,#3f97dd 100%)}
.sun{position:absolute;left:calc(228*var(--u));top:calc(66*var(--u));width:calc(74*var(--u));height:calc(74*var(--u));border-radius:50%;background:radial-gradient(circle at 38% 34%,#fff3b0,#ffd60a 62%,#ffb340);box-shadow:0 0 calc(44*var(--u)) rgba(255,214,10,.55);transition:all .85s cubic-bezier(.3,1.3,.36,1)}
.stage.sunny .sun{left:calc(252*var(--u));top:calc(38*var(--u));width:calc(92*var(--u));height:calc(92*var(--u))}
.cloud{position:absolute;left:calc(158*var(--u));top:calc(52*var(--u));width:calc(128*var(--u));height:calc(76*var(--u));transition:all .85s cubic-bezier(.3,1.25,.36,1);filter:drop-shadow(0 calc(14*var(--u)) calc(18*var(--u)) rgba(40,80,140,.3))}
.cloud i{position:absolute;background:linear-gradient(180deg,#ffffff,#e8f1fb);border-radius:99px}
.cloud .b1{left:0;bottom:0;width:calc(128*var(--u));height:calc(48*var(--u))}
.cloud .b2{left:calc(24*var(--u));top:0;width:calc(70*var(--u));height:calc(70*var(--u));border-radius:50%}
.cloud .b3{right:calc(6*var(--u));top:calc(16*var(--u));width:calc(52*var(--u));height:calc(52*var(--u));border-radius:50%}
.cloud .drip{left:calc(56*var(--u));bottom:calc(-16*var(--u));width:calc(15*var(--u));height:calc(24*var(--u));border-radius:0 0 99px 99px}
.stage.sunny .cloud{left:calc(96*var(--u));top:calc(96*var(--u));transform:scale(.62);opacity:.92}
.rain{position:absolute;left:calc(196*var(--u));top:calc(150*var(--u));display:flex;gap:calc(18*var(--u));transition:opacity .5s}
.rain i{width:calc(3*var(--u));height:calc(15*var(--u));border-radius:99px;background:rgba(255,255,255,.75);transform:rotate(14deg)}
.stage.sunny .rain{opacity:0}
.temp{position:absolute;left:calc(34*var(--u));bottom:calc(24*var(--u));font-size:calc(58*var(--u));font-weight:720;letter-spacing:-.03em;line-height:1}
.city{position:absolute;left:calc(38*var(--u));top:calc(28*var(--u));font-size:calc(15*var(--u));font-weight:650}
.cond{position:absolute;left:calc(38*var(--u));top:calc(52*var(--u));font-size:calc(12.5*var(--u));color:rgba(255,255,255,.78)}
.curve{position:absolute;right:calc(26*var(--u));bottom:calc(34*var(--u));width:calc(150*var(--u));height:calc(44*var(--u))}
</style><div class="stage"><div class="card">
<div class="cond" style="opacity:0">Cloudy</div>
<div class="sun"></div>
<div class="cloud"><i class="b2"></i><i class="b3"></i><i class="b1"></i><i class="drip"></i></div>

<div class="temp">18&deg;</div>
<svg class="curve" viewBox="0 0 150 44"><path d="M2 34 C 42 30, 78 12, 148 8" fill="none" stroke="rgba(255,255,255,.65)" stroke-width="1.8" stroke-linecap="round"/></svg>
</div></div>`;
      const q=s=>root.querySelector(s);
      let sunny=false,temp=18,anim=null;
      this.on(q('.card'),'click',()=>{
        sunny=!sunny;
        q('.stage').classList.toggle('sunny',sunny);
        q('.cond').textContent=sunny?'Sunny':'Cloudy';
        const target=sunny?24:18;
        if(anim)clearInterval(anim);
        anim=setInterval(()=>{
          temp+=Math.sign(target-temp);
          q('.temp').innerHTML=temp+'&deg;';
          if(temp===target){clearInterval(anim);anim=null;}
        },90);
        this._timers.push(anim);
        this.emit({value:target,label:sunny?'Sunny':'Cloudy'});
      });
    }
  }
  customElements.define(tag,El);
})();
