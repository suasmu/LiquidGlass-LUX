(() => {
  const tag='motion-time-wheel-arc';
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
.arc2{position:absolute;left:50%;top:calc(44*var(--u));transform:translateX(-50%);width:calc(560*var(--u))}
.time{position:absolute;left:50%;top:calc(196*var(--u));transform:translateX(-50%);font-size:calc(58*var(--u));font-weight:780;letter-spacing:-.03em}
.stage input{position:absolute;left:50%;bottom:calc(44*var(--u));transform:translateX(-50%);width:calc(440*var(--u))}</style><div class="stage"><svg class="arc2" viewBox="0 0 560 240"><path d="M30 220 A 260 260 0 0 1 530 220" fill="none" stroke="#e0e5f0" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12"/><circle class="sun" r="24" fill="#ffb340"/></svg>
<div class="time">10:30</div><input type="range" min="0" max="1439" value="630"></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const range=q('input'),time=q('.time'),sun=q('.sun'),stage=q('.stage');
const set=()=>{const m=+range.value,h=Math.floor(m/60),mm=m%60;
 time.textContent=String(h).padStart(2,'0')+':'+String(mm).padStart(2,'0');
 const p=m/1439,a=Math.PI*(1-p);
 sun.setAttribute('cx',280+250*Math.cos(a));sun.setAttribute('cy',220-250*Math.sin(a)*0.82);
 const day=Math.sin(p*Math.PI);
 stage.style.background=`linear-gradient(180deg,${day>.45?'#bfe3ff':day>.15?'#ffd9b0':'#232946'},#f2f4fa)`;};
set();this.on(range,'input',()=>{set();this.emit({value:time.textContent,label:'time'});});

    }
  }
  customElements.define(tag,El);
})();
