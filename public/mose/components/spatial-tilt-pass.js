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

.stage{background:radial-gradient(55% 65% at 50% 46%,#fff,#fbfbfd 75%,#f4f6fa)}
.wrapst{perspective:calc(950*var(--u))}
.pass{position:relative;width:calc(396*var(--u));height:calc(244*var(--u));border-radius:calc(28*var(--u));overflow:hidden;
 background:
  radial-gradient(55% 85% at 12% 30%,rgba(140,200,255,.65),transparent 62%),
  radial-gradient(45% 70% at 82% 18%,rgba(190,245,240,.6),transparent 65%),
  radial-gradient(40% 60% at 38% 96%,rgba(205,250,225,.55),transparent 65%),
  linear-gradient(128deg,#f4f9ff 0%,#ffffff 46%,#f2f7fc 100%);
 box-shadow:0 calc(32*var(--u)) calc(60*var(--u)) rgba(90,130,200,.3),inset 0 1px 0 #fff,
 inset 0 0 0 1px rgba(200,222,250,.7);
 transform-style:preserve-3d;transition:transform .4s ease-out;cursor:pointer}
.shine{position:absolute;inset:0;pointer-events:none;
 background:radial-gradient(calc(300*var(--u)) circle at var(--mx,72%) var(--my,16%),rgba(255,255,255,.55),rgba(210,240,255,.16) 42%,transparent 64%)}
.appic{position:absolute;left:calc(28*var(--u));top:calc(28*var(--u));width:calc(46*var(--u));height:calc(46*var(--u));
 border-radius:calc(13*var(--u));background:linear-gradient(160deg,rgba(255,255,255,.9),rgba(228,240,252,.85));
 box-shadow:inset 0 0 0 1px rgba(180,210,245,.7),0 calc(6*var(--u)) calc(14*var(--u)) rgba(90,140,210,.18);
 display:grid;place-content:center;color:#33363f;font-size:calc(21*var(--u))}
.brand{position:absolute;left:calc(90*var(--u));top:calc(30*var(--u));font-size:calc(24*var(--u));font-weight:700;letter-spacing:-.01em}
.member{position:absolute;left:calc(90*var(--u));top:calc(62*var(--u));font-size:calc(14.5*var(--u));color:#8a8f9d;font-weight:550}
.nfc{position:absolute;right:calc(26*var(--u));top:calc(30*var(--u));width:calc(42*var(--u));height:calc(42*var(--u));
 border-radius:50%;border:calc(2*var(--u)) solid rgba(90,220,150,.55);color:#1db954;
 display:grid;place-content:center;font-size:calc(19*var(--u));font-weight:800}
.chip{position:absolute;left:calc(28*var(--u));top:calc(128*var(--u));width:calc(48*var(--u));height:calc(36*var(--u));
 border:calc(1.6*var(--u)) solid rgba(150,175,210,.65);border-radius:calc(8*var(--u));
 background:linear-gradient(150deg,rgba(255,255,255,.75),rgba(232,242,252,.6))}
.chip:before,.chip:after{content:'';position:absolute;background:rgba(150,175,210,.55)}
.chip:before{left:33%;top:0;bottom:0;width:1.4px;box-shadow:calc(15*var(--u)) 0 0 rgba(150,175,210,.55)}
.chip:after{left:0;right:0;top:50%;height:1.4px}
.vision{position:absolute;left:calc(28*var(--u));bottom:calc(26*var(--u));font-size:calc(13*var(--u));
 font-weight:650;letter-spacing:.14em;color:#8a93a8}
.ready{position:absolute;right:calc(-14*var(--u));bottom:calc(-16*var(--u));display:flex;align-items:center;gap:calc(9*var(--u));
 background:rgba(255,255,255,.97);border-radius:99px;padding:calc(12*var(--u)) calc(20*var(--u));
 font-size:calc(15*var(--u));font-weight:700;box-shadow:0 calc(16*var(--u)) calc(36*var(--u)) rgba(80,110,180,.28),inset 0 1px 0 #fff;z-index:3}
.ready i{width:calc(11*var(--u));height:calc(11*var(--u));border-radius:50%;background:#30d158;
 box-shadow:0 0 0 calc(4*var(--u)) rgba(48,209,88,.18)}
</style><div class="stage"><div class="w wrapst"><div class="pass">
<div class="appic">⌒</div><div class="brand">Spatial Pass</div><div class="member">Member · 042</div>
<div class="nfc">)))</div><div class="chip"></div><div class="vision">VISION · TI</div>
<div class="shine"></div></div><div class="ready"><i></i>Apple Pay · Ready</div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const pass=q('.pass'),stage=q('.stage');
this.on(stage,'pointermove',e=>{const r=pass.getBoundingClientRect();
 const x=Math.max(-.6,Math.min(.6,(e.clientX-r.left)/r.width-.5));
 const y=Math.max(-.6,Math.min(.6,(e.clientY-r.top)/r.height-.5));
 pass.style.transform=`rotateY(${x*17}deg) rotateX(${-y*14}deg)`;
 pass.style.setProperty('--mx',((x+.5)*100)+'%');pass.style.setProperty('--my',((y+.5)*100)+'%');});
this.on(stage,'pointerleave',()=>pass.style.transform='');
this.on(pass,'click',()=>this.emit({value:'ready',label:'Apple Pay'}));

    }
  }
  customElements.define(tag,El);
})();
