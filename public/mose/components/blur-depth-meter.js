(() => {
  const tag='motion-blur-depth-meter';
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
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(calc(12*var(--u))) saturate(1.2);transform:scale(1.12)}
.panel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(380*var(--u));padding:calc(28*var(--u)) calc(32*var(--u));border-radius:calc(26*var(--u));background:rgba(255,255,255,.55);backdrop-filter:blur(18px);box-shadow:0 calc(24*var(--u)) calc(50*var(--u)) rgba(20,35,70,.3),inset 0 1px 0 rgba(255,255,255,.8)}
.panel b{font-size:calc(17*var(--u))}.num{float:right;font-size:calc(30*var(--u));font-weight:780}
.panel input{margin-top:calc(24*var(--u))}
.ticks{display:flex;justify-content:space-between;margin-top:calc(10*var(--u))}
.ticks i{width:calc(3*var(--u));height:calc(12*var(--u));border-radius:99px;background:rgba(30,40,70,.35)}</style><div class="stage"><img class="bg" src="/mose/media/alpine.webp" alt=""><div class="panel"><b>Depth</b><span class="num">12</span>
<input type="range" min="0" max="40" value="12"><div class="ticks"><i></i><i></i><i></i><i></i><i></i></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const bg=q('.bg'),range=q('input'),num=q('.num');
this.on(range,'input',()=>{const u=q('.stage').clientWidth/680;
 bg.style.filter=`blur(${range.value*u}px) saturate(1.2)`;num.textContent=range.value;
 this.emit({value:+range.value,label:'blur '+range.value});});

    }
  }
  customElements.define(tag,El);
})();
