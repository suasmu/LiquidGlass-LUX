(() => {
  const tag='motion-spatial-lock-screen';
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
.lock{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(252*var(--u));height:calc(360*var(--u));border-radius:calc(42*var(--u));overflow:hidden;box-shadow:0 calc(30*var(--u)) calc(60*var(--u)) rgba(20,35,70,.45);perspective:calc(700*var(--u))}
.lock img{position:absolute;inset:-6%;width:112%;height:112%;object-fit:cover;transition:transform .3s ease-out}
.clock{position:absolute;left:0;right:0;top:calc(38*var(--u));text-align:center;color:#fff;text-shadow:0 4px 24px rgba(0,0,0,.4);transition:transform .3s ease-out}
.clock span{display:block;font-size:calc(64*var(--u));font-weight:780;letter-spacing:-.03em}
.clock small{font-weight:650;opacity:.92}
.lockbar{position:absolute;left:0;right:0;bottom:calc(26*var(--u));display:flex;justify-content:space-between;padding:0 calc(28*var(--u))}
.lockbar i{width:calc(50*var(--u));height:calc(50*var(--u));border-radius:50%;background:rgba(20,24,40,.45);backdrop-filter:blur(10px);display:grid;place-items:center;font-style:normal;font-size:calc(21*var(--u))}</style><div class="stage"><div class="lock"><img src="/mose/media/alpine.webp" alt="">
<div class="clock"><span>9:41</span><small>Tuesday, Dec 28</small></div>
<div class="lockbar"><i>🔦</i><i>📷</i></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const lock=q('.lock'),img=q('.lock img'),clock=q('.clock');
this.on(lock,'pointermove',e=>{const r=lock.getBoundingClientRect();
 const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 img.style.transform=`translate(${-x*18}px,${-y*14}px) scale(1.04)`;
 clock.style.transform=`translate(${x*10}px,${y*8}px)`;});
this.on(lock,'pointerleave',()=>{img.style.transform='';clock.style.transform='';});
this.on(lock,'click',()=>this.emit({value:'9:41',label:'lock screen'}));

    }
  }
  customElements.define(tag,El);
})();
