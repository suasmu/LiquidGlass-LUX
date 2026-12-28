(() => {
  const tag='motion-bezier-editor';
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
.bez{position:absolute;left:50%;top:calc(28*var(--u));transform:translateX(-50%);width:calc(520*var(--u));touch-action:none}
.handle{cursor:grab;stroke:#fff;stroke-width:4}
.vals{position:absolute;left:50%;bottom:calc(36*var(--u));transform:translateX(-50%);background:#18191e;color:#fff;border-radius:99px;padding:calc(10*var(--u)) calc(22*var(--u));font-family:ui-monospace,monospace;font-size:calc(14.5*var(--u));white-space:nowrap}</style><div class="stage"><svg class="bez" viewBox="0 0 480 300">
<path class="gridline" d="M40 260 L440 40" stroke="#d5dae6" stroke-width="2" stroke-dasharray="5 7"/>
<path class="curve2" fill="none" stroke="#0a84ff" stroke-width="6" stroke-linecap="round"/>
<line class="arm a1" stroke="#ff9500" stroke-width="3"/><line class="arm a2" stroke="#af52de" stroke-width="3"/>
<circle class="handle h1" r="17" fill="#ff9500"/><circle class="handle h2" r="17" fill="#af52de"/></svg>
<div class="vals">cubic-bezier(.30, 1.40, .40, 1.00)</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const svg=q('.bez'),curve=q('.curve2'),vals=q('.vals');
let p1=[160,42],p2=[320,120];
const draw=()=>{curve.setAttribute('d',`M40 260 C ${p1[0]} ${p1[1]}, ${p2[0]} ${p2[1]}, 440 40`);
 const h1=q('.h1'),h2=q('.h2'),a1=q('.a1'),a2=q('.a2');
 h1.setAttribute('cx',p1[0]);h1.setAttribute('cy',p1[1]);
 h2.setAttribute('cx',p2[0]);h2.setAttribute('cy',p2[1]);
 a1.setAttribute('x1',40);a1.setAttribute('y1',260);a1.setAttribute('x2',p1[0]);a1.setAttribute('y2',p1[1]);
 a2.setAttribute('x1',440);a2.setAttribute('y1',40);a2.setAttribute('x2',p2[0]);a2.setAttribute('y2',p2[1]);
 const f=(x,y)=>(((x-40)/400).toFixed(2))+', '+((260-y)/220).toFixed(2);
 vals.textContent=`cubic-bezier(${f(...p1)}, ${f(...p2)})`;};
draw();
[['.h1',0],['.h2',1]].forEach(([sel,i])=>{const h=q(sel);
 this.on(h,'pointerdown',e=>{h.setPointerCapture(e.pointerId);
  const mv=ev=>{const r=svg.getBoundingClientRect();
   const x=(ev.clientX-r.left)/r.width*480,y=(ev.clientY-r.top)/r.height*300;
   if(i===0)p1=[Math.max(40,Math.min(440,x)),Math.max(-40,Math.min(300,y))];
   else p2=[Math.max(40,Math.min(440,x)),Math.max(-40,Math.min(300,y))];
   draw();};
  const up=()=>{h.removeEventListener('pointermove',mv);h.removeEventListener('pointerup',up);
   this.emit({value:vals.textContent,label:'bezier'});};
  h.addEventListener('pointermove',mv);h.addEventListener('pointerup',up);});});

    }
  }
  customElements.define(tag,El);
})();
