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
.wallet{position:absolute;left:50%;top:calc(132*var(--u));width:calc(238*var(--u));height:calc(148*var(--u));transform:translateX(-50%)}
.card{position:absolute;inset:0;border-radius:calc(19*var(--u));overflow:hidden;transition:transform .8s cubic-bezier(.28,1.3,.36,1),box-shadow .8s;box-shadow:0 calc(18*var(--u)) calc(38*var(--u)) rgba(25,35,80,.20),inset 0 1px 0 rgba(255,255,255,.55)}
.card::after{content:'';position:absolute;inset:0;background:linear-gradient(118deg,rgba(255,255,255,.38),rgba(255,255,255,0) 44%)}
.c-black{background:linear-gradient(145deg,#3a3d47,#22242c 70%);z-index:1;transform:translateY(calc(-30*var(--u))) scale(.97)}
.c-prism{background:radial-gradient(90% 130% at 88% 88%,rgba(255,150,170,.95),rgba(255,150,170,0) 55%),radial-gradient(80% 120% at 12% 8%,rgba(110,190,255,.9),rgba(110,190,255,0) 55%),linear-gradient(125deg,#4a8dff,#6a6ff0 40%,#c44fd8 74%,#ff7d9c);z-index:2;transform:translateY(calc(-15*var(--u))) scale(.985)}
.c-mint{background:linear-gradient(140deg,#25cdb0,#12bfa2 58%,#0aa98e);z-index:3}
/* promoted: prism card rises in front, black peeks on top, mint below */
.stage.promote .c-prism,.stage.done .c-prism{transform:translateY(calc(16*var(--u)));z-index:4;box-shadow:0 calc(26*var(--u)) calc(52*var(--u)) rgba(90,60,200,.34),0 0 0 calc(1.5*var(--u)) rgba(255,255,255,.85),inset 0 1px 0 rgba(255,255,255,.7)}
.stage.promote .c-black,.stage.done .c-black{transform:translateY(calc(-34*var(--u))) scale(.985)}
.stage.promote .c-mint,.stage.done .c-mint{transform:translateY(calc(48*var(--u))) scale(.97);z-index:1}
.chip{position:absolute;left:calc(20*var(--u));top:calc(56*var(--u));width:calc(28*var(--u));height:calc(21*var(--u));border-radius:calc(6*var(--u));background:rgba(255,255,255,.45)}
.c-black .chip{background:rgba(255,255,255,.28)}
.dots{position:absolute;right:calc(18*var(--u));bottom:calc(16*var(--u));display:flex}
.dots i{width:calc(20*var(--u));height:calc(20*var(--u));border-radius:50%;background:rgba(255,255,255,.55)}
.dots i+i{margin-left:calc(-8*var(--u));background:rgba(255,255,255,.34)}
/* NFC orb -> Done pill */
.orb{position:absolute;left:50%;top:calc(52*var(--u));width:calc(46*var(--u));height:calc(46*var(--u));transform:translate(-50%,calc(10*var(--u))) scale(.6);border-radius:99px;background:rgba(255,255,255,.92);box-shadow:0 calc(12*var(--u)) calc(30*var(--u)) rgba(30,80,200,.22),inset 0 1px 0 #fff;display:grid;place-items:center;opacity:0;transition:all .55s cubic-bezier(.3,1.45,.4,1);z-index:6;overflow:hidden}
.stage.promote .orb{opacity:1;transform:translate(-50%,0) scale(1)}
.stage.done .orb{opacity:1;width:calc(104*var(--u));height:calc(38*var(--u));top:calc(56*var(--u));transform:translate(-50%,0) scale(1);background:linear-gradient(140deg,#4be38a,#22c55e);box-shadow:0 calc(14*var(--u)) calc(34*var(--u)) rgba(34,197,94,.42),inset 0 1px 0 rgba(255,255,255,.6)}
.orb .nfc{display:flex;transition:opacity .25s}
.orb .nfc i{display:block;width:calc(15*var(--u));height:calc(15*var(--u));border:calc(2.6*var(--u)) solid transparent;border-right-color:#0a84ff;border-radius:50%;margin-left:calc(-7*var(--u))}
.orb .nfc i:first-child{margin-left:0}
.stage.done .orb .nfc{opacity:0}
.orb .done-txt{position:absolute;color:#fff;font-size:calc(15*var(--u));font-weight:720;opacity:0;transform:scale(.7);transition:all .35s cubic-bezier(.3,1.5,.4,1);white-space:nowrap}
.stage.done .orb .done-txt{opacity:1;transform:scale(1)}
.rings{position:absolute;left:50%;top:calc(75*var(--u));width:0;height:0;z-index:5}
.rings i{position:absolute;left:0;top:0;border-radius:50%;transform:translate(-50%,-50%);border:calc(1.6*var(--u)) solid rgba(10,132,255,.4);opacity:0}
.stage.promote .rings i{animation:ring 1.5s ease-out infinite}
.stage.done .rings i{border-color:rgba(34,197,94,.45);animation:ring 1.8s ease-out infinite}
.rings i:nth-child(2){animation-delay:.45s!important}
.rings i:nth-child(3){animation-delay:.9s!important}
@keyframes ring{0%{width:calc(52*var(--u));height:calc(52*var(--u));opacity:.85}100%{width:calc(150*var(--u));height:calc(150*var(--u));opacity:0}}
</style><div class="stage">
<div class="rings"><i></i><i></i><i></i></div>
<div class="orb"><span class="nfc"><i></i><i></i><i></i></span><span class="done-txt">&#10003; Done</span></div>
<div class="wallet">
<div class="card c-black"><span class="chip"></span></div>
<div class="card c-prism"><span class="chip"></span><span class="dots"><i></i><i></i></span></div>
<div class="card c-mint"><span class="chip"></span><span class="dots"><i></i><i></i></span></div>
</div>
</div>`;
      const q=s=>root.querySelector(s);
      const stage=q('.stage');
      let state=0,auto=true,idle=null;
      const labels=['Stacked','Tap to Pay','Done'];
      const set=s=>{
        state=s;
        stage.classList.toggle('promote',s===1);
        stage.classList.toggle('done',s===2);
      };
      const cycle=()=>{ if(auto) set((state+1)%3); };
      this.every(1700,cycle);
      this.on(stage,'click',()=>{
        auto=false;
        set((state+1)%3);
        this.emit({value:state,label:labels[state]});
        if(idle)clearTimeout(idle);
        idle=setTimeout(()=>{auto=true;},7000);this._timers.push(idle);
      });
    }
  }
  customElements.define(tag,El);
})();
