(() => {
  const tag='motion-currency-flip';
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

.stage{background:radial-gradient(55% 65% at 50% 46%,#fff,#fbfbfd 75%,#f4f6fa)}
.card{background:linear-gradient(165deg,rgba(255,255,255,.97),rgba(243,247,253,.92));border:1px solid rgba(255,255,255,.9);
 box-shadow:0 calc(24*var(--u)) calc(50*var(--u)) rgba(80,110,180,.18),0 calc(4*var(--u)) calc(14*var(--u)) rgba(80,110,180,.1),inset 0 1px 0 #fff,inset 0 calc(-9*var(--u)) calc(18*var(--u)) rgba(180,205,245,.16)}
.wrapc{width:calc(392*var(--u));display:grid;gap:calc(26*var(--u));perspective:calc(900*var(--u))}
.row{display:flex;align-items:center;gap:calc(16*var(--u));padding:calc(17*var(--u)) calc(24*var(--u));
 border-radius:calc(26*var(--u));transition:transform .65s cubic-bezier(.3,1.25,.4,1);will-change:transform}
.row .ic{width:calc(46*var(--u));height:calc(46*var(--u));flex:none;border-radius:50%;
 background:radial-gradient(circle at 38% 32%,#e3f0ff,#bcd9ff);color:#0a74e8;display:grid;place-content:center;
 font-weight:750;font-size:calc(20*var(--u));box-shadow:inset 0 0 0 1px rgba(120,180,255,.4)}
.row:nth-child(2) .ic{background:radial-gradient(circle at 38% 32%,#e6e9ff,#c3ccff)}
.row b{display:block;font-size:calc(17*var(--u));font-weight:700}
.row small{color:#9aa0ae;font-size:calc(12.5*var(--u));font-weight:550}
.row .amt{margin-left:auto;text-align:right}
.row .amt b{font-size:calc(25*var(--u));font-weight:750;letter-spacing:-.01em;font-variant-numeric:tabular-nums}
.swap{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(56*var(--u));height:calc(56*var(--u));
 border-radius:50%;background:radial-gradient(circle at 38% 30%,#fff,#edf4ff);color:#0a74e8;z-index:3;
 font-size:calc(22*var(--u));font-weight:800;display:grid;place-content:center;
 box-shadow:0 calc(14*var(--u)) calc(32*var(--u)) rgba(10,110,255,.28),inset 0 0 0 1px rgba(140,195,255,.6),inset 0 1px 0 #fff;
 transition:transform .55s cubic-bezier(.3,1.45,.4,1)}
.swap:active{transform:translate(-50%,-50%) scale(.9)}
.flip .row:first-child{transform:translateY(calc(106*var(--u))) rotateX(360deg)}
.flip .row:nth-child(2){transform:translateY(calc(-106*var(--u))) rotateX(-360deg)}
</style><div class="stage"><div class="w wrapc">
<div class="card row"><div class="ic">$</div><div><b>USD</b><small>US Dollar</small></div>
<div class="amt"><b>$100.00</b><small class="sub">You Send</small></div></div>
<div class="card row"><div class="ic">€</div><div><b>EUR</b><small>Euro</small></div>
<div class="amt"><b>€92.40</b><small class="sub">1 USD = 0.924 EUR</small></div></div>
<button class="swap" aria-label="swap">⇅</button></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
let on=false;const wrap=q('.wrapc'),swap=q('.swap');
this.on(swap,'click',()=>{on=!on;wrap.classList.toggle('flip',on);
 swap.style.transform=`translate(-50%,-50%) rotate(${on?180:0}deg)`;
 const subs=qa('.sub');
 subs[0].textContent=on?'1 USD = 0.924 EUR':'You Send';
 subs[1].textContent=on?'You Send':'1 USD = 0.924 EUR';
 this.emit({value:on?'EUR':'USD',label:'currency'});});

    }
  }
  customElements.define(tag,El);
})();
