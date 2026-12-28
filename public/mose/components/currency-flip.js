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
.flip{position:absolute;left:50%;top:calc(66*var(--u));transform:translateX(-50%);width:calc(400*var(--u));height:calc(210*var(--u));perspective:calc(900*var(--u));cursor:pointer}
.face{position:absolute;inset:0;border-radius:calc(28*var(--u));display:grid;place-content:center;text-align:center;backface-visibility:hidden;transition:transform .75s cubic-bezier(.3,1.3,.4,1);box-shadow:0 calc(24*var(--u)) calc(50*var(--u)) rgba(35,45,80,.2)}
.face b{font-size:calc(56*var(--u))}
.front{background:linear-gradient(150deg,#34c759,#1d9e4b);color:#fff}.front .lab{color:rgba(255,255,255,.75)}
.back{background:linear-gradient(150deg,#ff6a5e,#e63b2e);color:#fff;transform:rotateY(180deg)}.back .lab{color:rgba(255,255,255,.75)}
.flip.on .front{transform:rotateY(-180deg)}.flip.on .back{transform:rotateY(0)}
.bar{position:absolute;left:50%;bottom:calc(44*var(--u));transform:translateX(-50%)}</style><div class="stage"><div class="flip"><div class="face front"><span class="lab">USD</span><b>$100</b></div>
<div class="face back"><span class="lab">CNY</span><b>¥718</b></div></div>
<div class="seg bar"><button data-v="50">50</button><button data-v="100" class="on">100</button><button data-v="500">500</button></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
let amt=100;const flip=q('.flip');
const render=()=>{q('.front b').textContent='$'+amt;q('.back b').textContent='¥'+Math.round(amt*7.18);};
render();
this.on(flip,'click',()=>{flip.classList.toggle('on');
 this.emit({value:flip.classList.contains('on')?'CNY':'USD',label:'$'+amt});});
qa('.bar button').forEach(b=>this.on(b,'click',e=>{e.stopPropagation();amt=+b.dataset.v;
 qa('.bar button').forEach(x=>x.classList.toggle('on',x===b));render();}));

    }
  }
  customElements.define(tag,El);
})();
