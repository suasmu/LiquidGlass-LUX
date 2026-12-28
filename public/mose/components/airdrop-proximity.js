(() => {
  const tag='motion-airdrop-proximity';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:linear-gradient(180deg,#f5f6fa,#eceef4);overflow:hidden;user-select:none}
.card{position:absolute;background:rgba(255,255,255,.82);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.9);box-shadow:0 calc(18*var(--u)) calc(40*var(--u)) rgba(35,40,70,.14),inset 0 1px 0 #fff;border-radius:calc(22*var(--u))}
.btn{border:0;cursor:pointer;font:inherit;font-weight:600;background:#18191e;color:#fff;border-radius:99px;padding:calc(10*var(--u)) calc(20*var(--u));font-size:calc(15*var(--u));transition:transform .18s}
.btn:active{transform:scale(.95)}
.seg{display:flex;background:rgba(120,125,145,.16);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:550;color:#555a68;padding:calc(8*var(--u)) calc(18*var(--u));border-radius:99px;cursor:pointer;transition:all .3s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 2px 10px rgba(30,35,60,.16)}
input[type=range]{-webkit-appearance:none;width:100%;height:calc(8*var(--u));border-radius:99px;background:rgba(120,125,145,.25);outline:none}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:calc(30*var(--u));height:calc(30*var(--u));border-radius:50%;background:rgba(255,255,255,.92);border:1px solid rgba(0,0,0,.06);box-shadow:0 3px 12px rgba(30,35,60,.25),inset 0 1px 0 #fff;cursor:grab}
.lab{font-size:calc(13*var(--u));color:#7a7f8e;font-weight:550;letter-spacing:.04em}
.big{font-size:calc(44*var(--u));font-weight:750;letter-spacing:-.02em}
.phones{position:absolute;left:50%;top:calc(150*var(--u));transform:translateX(-50%);display:flex;align-items:center;gap:calc(34*var(--u))}
.dev{width:calc(112*var(--u));height:calc(112*var(--u));border-radius:50%;background:linear-gradient(150deg,#5ac8fa,#0a84ff);color:#fff;display:grid;place-items:center;font-weight:750;font-size:calc(18*var(--u));box-shadow:0 calc(20*var(--u)) calc(42*var(--u)) rgba(10,110,255,.4)}
.dev.right{background:linear-gradient(150deg,#ffb340,#ff6a3d)}
.waves{position:relative;width:calc(90*var(--u));height:calc(90*var(--u))}
.waves i{position:absolute;inset:0;border-radius:50%;border:calc(3*var(--u)) solid rgba(10,132,255,.5);opacity:0}
.waves.go i{animation:wave2 1.5s ease-out infinite}
.waves.go i:nth-child(2){animation-delay:.45s}.waves.go i:nth-child(3){animation-delay:.9s}
@keyframes wave2{0%{transform:scale(.25);opacity:.9}100%{transform:scale(1.25);opacity:0}}
.dropfile{position:absolute;left:calc(150*var(--u));top:calc(118*var(--u));background:#fff;border-radius:calc(14*var(--u));padding:calc(11*var(--u)) calc(16*var(--u));font-weight:650;box-shadow:0 calc(12*var(--u)) calc(28*var(--u)) rgba(35,45,80,.18);transition:all 1.15s cubic-bezier(.35,1.2,.4,1);z-index:3}
.dropfile.fly{transform:translate(calc(310*var(--u)),calc(6*var(--u))) scale(.55) rotate(6deg);opacity:.25}
.send2{position:absolute;left:50%;bottom:calc(52*var(--u));transform:translateX(-50%)}.send2:active{transform:translateX(-50%) scale(.95)}</style><div class="stage"><div class="phones"><div class="dev left">You</div><div class="waves"><i></i><i></i><i></i></div><div class="dev right">Mia</div></div>
<div class="dropfile">📷 Photo.jpg</div><button class="btn send2">AirDrop</button></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const waves=q('.waves'),file=q('.dropfile'),btn=q('.send2');let done=false;
this.on(btn,'click',()=>{if(done){file.classList.remove('fly');waves.classList.remove('go');
  btn.textContent='AirDrop';done=false;return;}
 waves.classList.add('go');file.classList.add('fly');btn.textContent='Sending…';
 setTimeout(()=>{btn.textContent='✓ Sent · tap to reset';done=true;
  this.emit({value:'sent',label:'AirDrop'});},1250);});

    }
  }
  customElements.define(tag,El);
})();
