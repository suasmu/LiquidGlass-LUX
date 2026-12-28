(() => {
  const tag='motion-weather-hourly-loupe';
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
.card3{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(540*var(--u));padding:calc(26*var(--u)) calc(30*var(--u));border-radius:calc(28*var(--u));background:linear-gradient(160deg,#3a7bd5,#5aa7e8);color:#fff;box-shadow:0 calc(24*var(--u)) calc(52*var(--u)) rgba(30,70,140,.4)}
.head{display:flex;justify-content:space-between;font-size:calc(16*var(--u))}.head span{opacity:.75}
.card3 svg{width:100%;display:block;touch-action:none;cursor:ew-resize}
.loupe{position:absolute;width:calc(92*var(--u));height:calc(92*var(--u));border-radius:50%;background:rgba(255,255,255,.22);backdrop-filter:blur(6px);border:calc(2.5*var(--u)) solid rgba(255,255,255,.85);display:grid;place-content:center;text-align:center;transform:translate(-50%,-115%);pointer-events:none;box-shadow:0 calc(14*var(--u)) calc(30*var(--u)) rgba(20,50,110,.35)}
.loupe b{font-size:calc(26*var(--u))}.loupe span{font-size:calc(12*var(--u));opacity:.85}
.hours{display:flex;justify-content:space-between;opacity:.8;font-size:calc(13*var(--u));font-weight:600}</style><div class="stage"><div class="card3"><div class="head"><b>Hourly</b><span>Sunny</span></div>
<svg viewBox="0 0 480 190"><path class="curve" d="M10 150 C 80 140, 110 70, 180 62 S 320 40, 380 78 S 450 130, 470 138" fill="none" stroke="#ff9500" stroke-width="5" stroke-linecap="round"/><circle class="pt" r="9" fill="#fff" stroke="#ff9500" stroke-width="4"/></svg>
<div class="loupe"><b>24°</b><span>14:00</span></div><div class="hours"><span>09</span><span>12</span><span>15</span><span>18</span><span>21</span></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const svg=q('svg'),curve=q('.curve'),pt=q('.pt'),loupe=q('.loupe');
const L=curve.getTotalLength();
const set=t=>{const p=curve.getPointAtLength(L*t);pt.setAttribute('cx',p.x);pt.setAttribute('cy',p.y);
 const card=q('.card3'),u=card.clientWidth/540;
 loupe.style.left=(30+p.x)*u+'px';loupe.style.top=(62+p.y)*u+'px';
 const temp=Math.round(17+ (150-p.y)/110*10),hour=Math.round(9+t*12);
 loupe.innerHTML=`<b>${temp}°</b><span>${String(hour).padStart(2,'0')}:00</span>`;};
set(.55);
const drag=e=>{const r=svg.getBoundingClientRect();set(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)));};
this.on(svg,'pointerdown',e=>{svg.setPointerCapture(e.pointerId);drag(e);
 const mv=ev=>drag(ev),up=()=>{svg.removeEventListener('pointermove',mv);svg.removeEventListener('pointerup',up);
  this.emit({value:loupe.textContent,label:'hourly'});};
 svg.addEventListener('pointermove',mv);svg.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
