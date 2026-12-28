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

.stage{background:radial-gradient(55% 65% at 50% 46%,#f7f7fa,#efeff4 72%,#e9e9f0)}
.bub{width:calc(152*var(--u));height:calc(80*var(--u));background:linear-gradient(165deg,#fff,#f4f6fb);border-radius:calc(38*var(--u));
 display:flex;align-items:center;justify-content:center;gap:calc(17*var(--u));cursor:pointer;
 box-shadow:0 calc(26*var(--u)) calc(48*var(--u)) rgba(90,110,170,.28),0 calc(4*var(--u)) calc(12*var(--u)) rgba(90,110,170,.14),inset 0 1px 0 #fff,inset calc(-8*var(--u)) calc(-6*var(--u)) calc(16*var(--u)) rgba(170,190,230,.25);
 transition:all .5s cubic-bezier(.3,1.45,.4,1)}
.bub:before{content:'';position:absolute;left:calc(-3*var(--u));bottom:calc(-11*var(--u));width:calc(30*var(--u));height:calc(30*var(--u));
 background:linear-gradient(200deg,#fff,#eef1f8);border-radius:50% 50% 50% calc(6*var(--u));transform:rotate(24deg);
 box-shadow:calc(-5*var(--u)) calc(9*var(--u)) calc(16*var(--u)) rgba(90,110,170,.22);transition:all .5s cubic-bezier(.3,1.45,.4,1)}
.bub:after{content:'';position:absolute;left:calc(-30*var(--u));bottom:calc(-25*var(--u));width:calc(17*var(--u));height:calc(17*var(--u));
 background:radial-gradient(circle at 35% 30%,#fff,#e8ecf6);border-radius:50%;
 box-shadow:0 calc(8*var(--u)) calc(16*var(--u)) rgba(90,110,170,.3);transition:all .45s cubic-bezier(.3,1.45,.4,1)}
.bub i{position:relative;width:calc(24*var(--u));height:calc(24*var(--u));border-radius:50%;flex:none;
 background:radial-gradient(circle at 34% 28%,#bfe0ff 0,#5ea8ff 34%,#1473e6 72%,#0b4fa8);
 box-shadow:0 calc(7*var(--u)) calc(9*var(--u)) rgba(20,90,200,.35),inset 0 calc(-3*var(--u)) calc(5*var(--u)) rgba(0,40,110,.35);
 animation:tp 1.15s ease-in-out infinite;transition:all .3s}
.bub i:nth-child(2){animation-delay:.16s}.bub i:nth-child(3){animation-delay:.32s}
@keyframes tp{0%,100%{transform:translateY(calc(4*var(--u))) scale(.88)}42%{transform:translateY(calc(-7*var(--u))) scale(1.06)}}
.bub .msg{position:absolute;inset:0;display:grid;place-content:center;color:#fff;font-size:calc(17*var(--u));font-weight:650;
 letter-spacing:.01em;opacity:0;transform:scale(.7);transition:all .4s cubic-bezier(.3,1.5,.4,1) .08s;pointer-events:none;text-shadow:0 1px 2px rgba(0,60,160,.35)}
.bub.sent{width:calc(196*var(--u));height:calc(58*var(--u));border-radius:calc(30*var(--u));
 background:linear-gradient(165deg,#4db2ff,#0a84ff 55%,#0066e0);
 box-shadow:0 calc(26*var(--u)) calc(54*var(--u)) rgba(10,120,255,.45),0 0 calc(70*var(--u)) rgba(80,170,255,.4),inset 0 1px 0 rgba(255,255,255,.75)}
.bub.sent:before{width:calc(15*var(--u));height:calc(15*var(--u));left:calc(4*var(--u));bottom:calc(-3*var(--u));
 background:linear-gradient(200deg,#2f9bff,#0070e8)}
.bub.sent:after{transform:scale(0);opacity:0}
.bub.sent i{opacity:0;transform:scale(.3);animation:none}
.bub.sent .msg{opacity:1;transform:scale(1)}
</style><div class="stage"><div class="w bub" title="typing"><i></i><i></i><i></i><span class="msg">On my way!</span></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
let sent=false;const bub=q('.bub');
this.on(bub,'click',()=>{sent=!sent;bub.classList.toggle('sent',sent);
 this.emit({value:sent?'On my way!':'typing',label:'typing'});});

    }
  }
  customElements.define(tag,El);
})();
