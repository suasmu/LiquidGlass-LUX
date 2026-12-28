(() => {
  const tag='motion-wallet-card-fan';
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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#1c1e24;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none;cursor:pointer}
.wallet{position:absolute;left:50%;top:50%;width:calc(300*var(--u));height:calc(196*var(--u));transform:translate(-50%,-52%)}
.card{position:absolute;inset:0;border-radius:calc(22*var(--u));box-shadow:0 calc(20*var(--u)) calc(40*var(--u)) rgba(20,30,60,.22),inset 0 1px 0 rgba(255,255,255,.5);transition:transform .65s cubic-bezier(.28,1.35,.36,1);transform-origin:50% 115%;overflow:hidden}
.card::after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.34),rgba(255,255,255,0) 46%)}
.c-back{background:linear-gradient(135deg,#2b2e3a,#14161e);transform:rotate(-9deg) translate(calc(-34*var(--u)),calc(-18*var(--u))) scale(.96)}
.c-blue{background:linear-gradient(135deg,#3f8cff,#2456e6);transform:rotate(-4deg) translate(calc(-16*var(--u)),calc(-22*var(--u))) scale(.975)}
.c-purple{background:linear-gradient(135deg,#c05df0,#7d3ff2 58%,#e5489b);transform:rotate(3deg) translate(calc(10*var(--u)),calc(-18*var(--u))) scale(.99)}
.c-green{background:linear-gradient(140deg,#19c2a6,#0aa37e 55%,#07856a)}
.stage.open .c-back{transform:rotate(-17deg) translate(calc(-52*var(--u)),calc(-16*var(--u)))}
.stage.open .c-blue{transform:rotate(-6deg) translate(calc(-18*var(--u)),calc(-30*var(--u)))}
.stage.open .c-purple{transform:rotate(6deg) translate(calc(18*var(--u)),calc(-30*var(--u)))}
.stage.open .c-green{transform:rotate(16deg) translate(calc(54*var(--u)),calc(-12*var(--u)))}
.chip{position:absolute;left:calc(26*var(--u));top:calc(28*var(--u));width:calc(34*var(--u));height:calc(25*var(--u));border-radius:calc(7*var(--u));background:rgba(255,255,255,.42)}
.brand{position:absolute;left:calc(26*var(--u));bottom:calc(24*var(--u));color:rgba(255,255,255,.92);font-weight:700;font-size:calc(15*var(--u))}
.dots{position:absolute;right:calc(24*var(--u));bottom:calc(22*var(--u));display:flex}
.dots i{width:calc(24*var(--u));height:calc(24*var(--u));border-radius:50%;background:rgba(255,255,255,.5)}
.dots i+i{margin-left:calc(-10*var(--u));background:rgba(255,255,255,.32)}
.nfc{position:absolute;left:50%;top:calc(46*var(--u));transform:translateX(-50%);display:flex;opacity:0;transition:opacity .4s}
.nfc i{display:block;width:calc(26*var(--u));height:calc(26*var(--u));border:calc(3.5*var(--u)) solid transparent;border-right-color:#0aa37e;border-radius:50%}
.stage.pay .nfc{opacity:1}
.stage.pay .nfc i{animation:wave 1s ease-out infinite}
.stage.pay .nfc i:nth-child(2){animation-delay:.14s}.stage.pay .nfc i:nth-child(3){animation-delay:.28s}
@keyframes wave{0%{opacity:.15;transform:translateX(calc(-6*var(--u)))}55%{opacity:1}100%{opacity:.15;transform:translateX(calc(6*var(--u)))}}
.hint{position:absolute;left:50%;bottom:calc(42*var(--u));transform:translateX(-50%);color:#9a9eaa;font-size:calc(13.5*var(--u));font-weight:560}
.stage.pay .hint{color:#07856a;font-weight:700}
</style><div class="stage">
<div class="nfc"><i></i><i></i><i></i></div>
<div class="wallet">
<div class="card c-back"></div><div class="card c-blue"></div><div class="card c-purple"></div>
<div class="card c-green"><span class="chip"></span><span class="dots"><i></i><i></i></span></div>
</div>
<div class="hint">Tap to fan out</div>
</div>`;
      const q=s=>root.querySelector(s);
      let state=0;
      this.on(q('.stage'),'click',()=>{
        state=(state+1)%3;
        const st=q('.stage');
        st.classList.toggle('open',state>=1);
        st.classList.toggle('pay',state===2);
        q('.hint').textContent=['Tap to fan out','Tap to pay','Done \u00b7 tap to stack'][state];
        this.emit({value:state,label:['Stacked','Fan out','Tap to Pay'][state]});
      });
    }
  }
  customElements.define(tag,El);
})();
