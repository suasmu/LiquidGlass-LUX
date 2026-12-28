(() => {
  const tag='motion-spatial-tilt-pass';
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

.wrapst{perspective:calc(900*var(--u))}
.pass{position:relative;width:calc(356*var(--u));height:calc(218*var(--u));border-radius:calc(26*var(--u));overflow:hidden;background:repeating-linear-gradient(93deg,rgba(255,255,255,.06) 0 1px,rgba(90,64,20,.05) 1px 2px,transparent 2px 4px),linear-gradient(128deg,#f7ead0 0%,#e3c88f 22%,#b98f4e 45%,#f1deb2 63%,#9a7439 82%,#d9ba7d 100%);box-shadow:0 calc(30*var(--u)) calc(56*var(--u)) rgba(140,105,45,.38),inset 0 1px 0 rgba(255,248,225,.9),inset 0 -1px 0 rgba(90,64,20,.45),inset 0 0 0 1px rgba(122,90,35,.35);transform-style:preserve-3d;transition:transform .35s ease-out}
.holo{position:absolute;inset:-40%;background:conic-gradient(from 200deg,transparent,rgba(255,236,190,.55),rgba(212,175,105,.45),rgba(255,250,230,.5),transparent 70%);mix-blend-mode:screen;pointer-events:none}
.chip{position:absolute;left:calc(28*var(--u));top:calc(58*var(--u));width:calc(46*var(--u));height:calc(34*var(--u));border:calc(2*var(--u)) solid rgba(105,78,32,.55);border-radius:calc(8*var(--u));background:linear-gradient(145deg,#f3dfae,#c9a35c 55%,#a37f3e);box-shadow:inset 0 1px 0 rgba(255,250,230,.8)}
.brand{position:absolute;left:calc(28*var(--u));top:calc(24*var(--u));font-size:calc(13*var(--u));font-weight:800;letter-spacing:.34em;color:#6d5222;text-shadow:0 1px 0 rgba(255,248,225,.7)}
.brand2{position:absolute;right:calc(24*var(--u));top:calc(24*var(--u));font-size:calc(11*var(--u));font-weight:700;letter-spacing:.22em;color:rgba(109,82,34,.75)}
.num{position:absolute;left:calc(28*var(--u));bottom:calc(58*var(--u));color:#5f4718;font-size:calc(12.5*var(--u));text-shadow:0 1px 0 rgba(255,248,225,.65);font-weight:650;letter-spacing:.14em}
.ready{position:absolute;right:calc(20*var(--u));bottom:calc(18*var(--u));display:flex;align-items:center;gap:calc(7*var(--u));background:rgba(255,255,255,.92);border-radius:99px;padding:calc(7*var(--u)) calc(14*var(--u));font-size:calc(13*var(--u));font-weight:700;box-shadow:0 calc(8*var(--u)) calc(20*var(--u)) rgba(70,100,180,.16)}
.ready i{width:calc(9*var(--u));height:calc(9*var(--u));border-radius:50%;background:#30d158}
.shine{position:absolute;inset:0;background:radial-gradient(320px circle at var(--mx,70%) var(--my,20%),rgba(255,252,238,.85),rgba(255,230,170,.25) 42%,transparent 62%);pointer-events:none}
</style><div class="stage"><div class="w wrapst"><div class="pass"><div class="holo"></div><div class="brand">TITANIUM</div><div class="brand2">GOLD</div><div class="chip"></div>
<div class="num">••••  ••••  ••••  11</div><div class="ready"><i></i>Apple Pay · Ready</div><div class="shine"></div></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const pass=q('.pass'),stage=q('.stage');
this.on(stage,'pointermove',e=>{const r=pass.getBoundingClientRect();
 const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 pass.style.transform=`rotateY(${x*16}deg) rotateX(${-y*13}deg)`;
 pass.style.setProperty('--mx',((x+.5)*100)+'%');pass.style.setProperty('--my',((y+.5)*100)+'%');});
this.on(stage,'pointerleave',()=>pass.style.transform='');
this.on(pass,'click',()=>this.emit({value:'ready',label:'Apple Pay'}));

    }
  }
  customElements.define(tag,El);
})();
