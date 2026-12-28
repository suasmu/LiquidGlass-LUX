(() => {
  const tag='motion-thermostat-dial';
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
.thermo{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(310*var(--u));height:calc(310*var(--u));border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#e9edf5);box-shadow:0 calc(26*var(--u)) calc(54*var(--u)) rgba(35,45,80,.22);touch-action:none;cursor:grab}
.thermo svg{position:absolute;inset:0;width:100%;height:100%}
.arc{transform:rotate(135deg);transform-origin:center;transition:stroke-dashoffset .2s,stroke .3s}
.read2{position:absolute;inset:0;display:grid;place-content:center;text-align:center}
.read2 b{font-size:calc(66*var(--u));letter-spacing:-.03em}.read2 span{color:#7a7f8e;font-weight:650}
.knob{position:absolute;width:calc(34*var(--u));height:calc(34*var(--u));border-radius:50%;background:#fff;box-shadow:0 5px 16px rgba(0,0,0,.25);transform:translate(-50%,-50%)}</style><div class="stage"><div class="thermo"><svg viewBox="0 0 300 300"><circle cx="150" cy="150" r="128" fill="none" stroke="#e3e7f0" stroke-width="17"/><circle class="arc" cx="150" cy="150" r="128" fill="none" stroke="#ff9500" stroke-width="17" stroke-linecap="round"/></svg>
<div class="read2"><b>22°</b><span>Heating</span></div><div class="knob"></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const thermo=q('.thermo'),arc=q('.arc'),read=q('.read2 b'),sub=q('.read2 span'),knob=q('.knob');
const C=2*Math.PI*128;arc.setAttribute('stroke-dasharray',C*0.75+' '+C);
let temp=22;
const set=t=>{temp=Math.max(10,Math.min(32,t));const p=(temp-10)/22;
 arc.setAttribute('stroke-dashoffset',C*0.75*(1-p));
 arc.setAttribute('stroke',temp<18?'#0a84ff':temp<25?'#ff9500':'#ff3b30');
 read.textContent=Math.round(temp)+'°';sub.textContent=temp<18?'Cooling':temp<25?'Heating':'Hot';
 const a=(135+p*270)*Math.PI/180,u=thermo.clientWidth/310;
 knob.style.left=(155+128*Math.cos(a))*u+'px';knob.style.top=(155+128*Math.sin(a))*u+'px';};
set(22);
const drag=e=>{const r=thermo.getBoundingClientRect();
 let a=Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))*180/Math.PI;
 let p=((a-135+360)%360)/270;if(p>1)p=a>90?0:1;set(10+p*22);};
this.on(thermo,'pointerdown',e=>{thermo.setPointerCapture(e.pointerId);drag(e);
 const mv=ev=>drag(ev),up=()=>{thermo.removeEventListener('pointermove',mv);thermo.removeEventListener('pointerup',up);
  this.emit({value:Math.round(temp),label:sub.textContent});};
 thermo.addEventListener('pointermove',mv);thermo.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
