(() => {
  const tag='motion-altitude-gauge';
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
.gauge{position:absolute;left:50%;top:calc(36*var(--u));transform:translateX(-50%);width:calc(300*var(--u));height:calc(300*var(--u));border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#e7ebf3);box-shadow:0 calc(24*var(--u)) calc(48*var(--u)) rgba(35,45,80,.2)}
.ticks i{position:absolute;left:50%;top:calc(14*var(--u));width:calc(3.5*var(--u));height:calc(16*var(--u));border-radius:99px;background:#9aa1b5;transform-origin:50% calc(136*var(--u))}
.needle2{position:absolute;left:50%;bottom:50%;width:calc(6*var(--u));height:calc(112*var(--u));margin-left:calc(-3*var(--u));background:#ff3b30;border-radius:99px;transform-origin:50% 100%;transition:transform .35s cubic-bezier(.3,1.4,.4,1)}
.hub2{position:absolute;left:50%;top:50%;width:calc(24*var(--u));height:calc(24*var(--u));transform:translate(-50%,-50%);border-radius:50%;background:#18191e}
.read{position:absolute;left:50%;bottom:calc(52*var(--u));transform:translateX(-50%);text-align:center}
.read b{display:block;font-size:calc(30*var(--u))}.read span{color:#7a7f8e;font-size:calc(13*var(--u));font-weight:600}
.stage input{position:absolute;left:50%;bottom:calc(30*var(--u));transform:translateX(-50%);width:calc(400*var(--u))}</style><div class="stage"><div class="gauge"><div class="ticks"></div><div class="needle2"></div><div class="hub2"></div>
<div class="read"><b>1,240</b><span>meters</span></div></div><input type="range" min="0" max="3000" value="1240"></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const ticks=q('.ticks');for(let i=0;i<=12;i++){const t=document.createElement('i');
 t.style.transform=`translateX(-50%) rotate(${-120+i*20}deg)`;ticks.appendChild(t);}
const range=q('input'),needle=q('.needle2'),read=q('.read b');
const set=()=>{const v=+range.value;needle.style.transform=`rotate(${-120+v/3000*240}deg)`;
 read.textContent=v.toLocaleString();};
set();this.on(range,'input',()=>{set();this.emit({value:+range.value,label:'altitude'});});

    }
  }
  customElements.define(tag,El);
})();
