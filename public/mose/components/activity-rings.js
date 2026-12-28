(() => {
  const tag='motion-activity-rings';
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
.rings{position:absolute;left:calc(110*var(--u));top:50%;transform:translateY(-50%);width:calc(280*var(--u));height:calc(280*var(--u))}
.rings circle{fill:none;stroke-linecap:round;transform:rotate(-90deg);transform-origin:center;transition:stroke-dashoffset 1s cubic-bezier(.3,1.2,.4,1)}
.legend2{position:absolute;right:calc(100*var(--u));top:50%;transform:translateY(-50%);display:grid;gap:calc(16*var(--u))}
.legend2 button{border:0;background:rgba(255,255,255,.85);border-radius:calc(16*var(--u));padding:calc(12*var(--u)) calc(18*var(--u));font:inherit;text-align:left;cursor:pointer;box-shadow:0 calc(8*var(--u)) calc(20*var(--u)) rgba(35,45,80,.1);transition:transform .3s}
.legend2 button:active{transform:scale(.95)}
.legend2 b{display:block;font-size:calc(15*var(--u))}.legend2 span{font-size:calc(13*var(--u));font-weight:650}</style><div class="stage"><svg class="rings" viewBox="0 0 300 300"></svg>
<div class="legend2"></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const labels=['Move','Exercise','Stand'],colors=['#fa114f','#a6ff00','#04c7dd'],vals=[78,54,90];
const svg=q('.rings'),legend=q('.legend2');const circles=[];
labels.forEach((lb,i)=>{const r=128-i*36,c=2*Math.PI*r;
 const bg=document.createElementNS('http://www.w3.org/2000/svg','circle');
 bg.setAttribute('cx',150);bg.setAttribute('cy',150);bg.setAttribute('r',r);
 bg.setAttribute('stroke',colors[i]+'33');bg.setAttribute('stroke-width',27);svg.appendChild(bg);
 const fg=bg.cloneNode();fg.setAttribute('stroke',colors[i]);
 fg.setAttribute('stroke-dasharray',c);fg.setAttribute('stroke-dashoffset',c);svg.appendChild(fg);
 circles.push([fg,c]);
 const b=document.createElement('button');
 b.innerHTML=`<b>${lb}</b><span style="color:${colors[i]}">${vals[i]} %</span>`;legend.appendChild(b);
 this.on(b,'click',()=>{vals[i]=Math.min(120,vals[i]+10);b.querySelector('span').textContent=vals[i]+' %';draw();
  this.emit({value:vals[i],label:lb});});});
const draw=()=>circles.forEach(([fg,c],i)=>fg.setAttribute('stroke-dashoffset',c*(1-Math.min(100,vals[i])/100)));
requestAnimationFrame(()=>requestAnimationFrame(draw));

    }
  }
  customElements.define(tag,El);
})();
