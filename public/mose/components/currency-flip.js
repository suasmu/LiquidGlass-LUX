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

.wrapc{width:calc(340*var(--u));display:grid;gap:calc(14*var(--u));perspective:calc(800*var(--u))}
.row{display:flex;align-items:center;gap:calc(14*var(--u));padding:calc(18*var(--u)) calc(22*var(--u));border-radius:calc(22*var(--u));transition:transform .55s cubic-bezier(.3,1.3,.4,1),opacity .3s}
.row .ic{width:calc(40*var(--u));height:calc(40*var(--u));border-radius:50%;background:#e3f0ff;color:#0a6cff;display:grid;place-content:center;font-weight:800;font-size:calc(18*var(--u))}
.row b{display:block;font-size:calc(16*var(--u))}.row small{color:#9aa0ae;font-size:calc(11.5*var(--u));font-weight:600}
.row .amt{margin-left:auto;text-align:right}.row .amt b{font-size:calc(23*var(--u))}
.swap{position:absolute;left:calc(58*var(--u));top:50%;transform:translate(-50%,-50%);width:calc(46*var(--u));height:calc(46*var(--u));border-radius:50%;background:#fff;color:#0a6cff;font-size:calc(20*var(--u));font-weight:800;box-shadow:0 calc(10*var(--u)) calc(24*var(--u)) rgba(10,108,255,.25);z-index:2;transition:transform .5s cubic-bezier(.3,1.4,.4,1)}
.swap:active{transform:translate(-50%,-50%) scale(.9)}
.flip .row:first-child{transform:translateY(calc(92*var(--u))) rotateX(360deg)}
.flip .row:last-child{transform:translateY(calc(-92*var(--u))) rotateX(-360deg)}
</style><div class="stage"><div class="w wrapc"><div class="card row"><div class="ic">€</div><div><b>EUR</b><small>Euro</small></div><div class="amt"><b>€92.40</b><small>1 USD = 0.924 EUR</small></div></div>
<div class="card row"><div class="ic">$</div><div><b>USD</b><small>US Dollar</small></div><div class="amt"><b>$100.00</b><small>Converted</small></div></div>
<button class="swap" aria-label="swap">⇅</button></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

let on=false;const wrap=q('.wrapc'),swap=q('.swap');
this.on(swap,'click',()=>{on=!on;wrap.classList.toggle('flip',on);
 swap.style.transform=`translate(-50%,-50%) rotate(${on?180:0}deg)`;
 this.emit({value:on?'USD':'EUR',label:'currency'});});

    }
  }
  customElements.define(tag,El);
})();
