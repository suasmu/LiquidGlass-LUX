(() => {
  const tag='motion-budget-rings';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:radial-gradient(60% 70% at 50% 45%,#fff,#fbfbfd 70%,#f6f7fa);overflow:hidden;user-select:none}
.w{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}
.card{background:#fff;border:1px solid rgba(20,30,60,.05);box-shadow:0 calc(24*var(--u)) calc(50*var(--u)) rgba(70,100,180,.16),0 calc(4*var(--u)) calc(14*var(--u)) rgba(70,100,180,.08);border-radius:calc(24*var(--u))}
button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
.pill{display:inline-flex;align-items:center;gap:calc(6*var(--u));padding:calc(8*var(--u)) calc(16*var(--u));border-radius:99px;font-size:calc(14*var(--u));font-weight:600;color:#5b6070;background:#fff;box-shadow:0 calc(6*var(--u)) calc(18*var(--u)) rgba(70,100,180,.12);transition:all .3s cubic-bezier(.3,1.4,.4,1)}
.pill.on{color:#0a6cff;box-shadow:0 0 0 calc(1.5*var(--u)) #7db8ff,0 calc(8*var(--u)) calc(20*var(--u)) rgba(10,108,255,.18)}
.pill:active{transform:scale(.94)}

.stage{background:radial-gradient(58% 68% at 50% 44%,#f6f7fb,#efeff4 74%,#e9eaf1)}
.wrapb{display:grid;justify-items:center;gap:calc(18*var(--u));top:47%}
.disc{position:relative;width:calc(252*var(--u));height:calc(252*var(--u));border-radius:50%;
 background:radial-gradient(circle at 38% 30%,#fff,#f2f5fb 68%,#e7edf8);
 box-shadow:0 calc(30*var(--u)) calc(60*var(--u)) rgba(90,110,180,.24),inset 0 2px 0 #fff,inset 0 calc(-14*var(--u)) calc(28*var(--u)) rgba(170,195,240,.28)}
.disc svg{position:absolute;inset:0;width:100%;height:100%}
.disc circle{fill:none;stroke-linecap:round;transform:rotate(-90deg);transform-origin:center;
 transition:stroke-dashoffset .9s cubic-bezier(.3,1.15,.4,1),opacity .4s}
.ctr{position:absolute;inset:0;display:grid;place-content:center;text-align:center}
.ctr b{font-size:calc(36*var(--u));font-weight:750;letter-spacing:-.02em}
.ctr span{color:#8a8f9d;font-size:calc(15*var(--u));font-weight:600}
.ctr em{font-style:normal;font-size:calc(14.5*var(--u));font-weight:700;margin-top:calc(7*var(--u))}
.modes{display:flex;width:calc(340*var(--u));background:rgba(238,240,246,.92);border:1px solid rgba(255,255,255,.85);
 border-radius:99px;padding:calc(5*var(--u));
 box-shadow:inset 0 calc(2*var(--u)) calc(7*var(--u)) rgba(90,110,160,.14),0 calc(14*var(--u)) calc(30*var(--u)) rgba(80,110,180,.14)}
.modes button{flex:1;display:flex;align-items:center;justify-content:center;gap:calc(7*var(--u));
 padding:calc(10*var(--u)) 0;border-radius:99px;font-size:calc(14.5*var(--u));font-weight:600;color:#6d7280;
 transition:all .4s cubic-bezier(.3,1.35,.4,1)}
.modes button.on{background:linear-gradient(165deg,#fff,#eef5ff);color:#22242c;
 box-shadow:0 calc(7*var(--u)) calc(18*var(--u)) rgba(80,130,220,.25),inset 0 1px 0 #fff;transform:scale(1.03)}
.dot{width:calc(9*var(--u));height:calc(9*var(--u));border-radius:50%}
</style><div class="stage"><div class="w wrapb"><div class="disc"><svg viewBox="0 0 252 252"></svg>
<div class="ctr"><b>$640</b><span>/ $800</span><em>● Travel</em></div></div>
<div class="modes">
<button data-k="Dining"><i class="dot" style="background:#ff9500"></i>Dining</button>
<button class="on" data-k="Travel"><i class="dot" style="background:#0a84ff"></i>Travel</button>
<button data-k="Tech"><i class="dot" style="background:#30c759"></i>Tech</button>
</div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const data={Dining:[480,600,'#ff9500'],Travel:[640,800,'#0a84ff'],Tech:[210,500,'#30c759']};
const keys=['Dining','Travel','Tech'];
const fracs=keys.map(k=>data[k][0]/data[k][1]);
const svg=q('svg'),rings=[],dots=[];
keys.forEach((k,i)=>{const r=104-i*20,circ=2*Math.PI*r,c=data[k][2];
 const mk=(stroke,op)=>{const el=document.createElementNS('http://www.w3.org/2000/svg','circle');
  el.setAttribute('cx',126);el.setAttribute('cy',126);el.setAttribute('r',r);
  el.setAttribute('stroke',stroke);el.setAttribute('stroke-width',10.5);
  el.setAttribute('stroke-dasharray',circ);el.setAttribute('stroke-dashoffset',circ);
  if(op)el.setAttribute('opacity',op);svg.appendChild(el);return el;};
 const track=mk(c,.16);track.setAttribute('stroke-dashoffset',0);
 rings.push([mk(c),circ,r]);
 const d=document.createElementNS('http://www.w3.org/2000/svg','circle');
 d.setAttribute('r',4);d.setAttribute('fill','#fff');svg.appendChild(d);dots.push(d);});
let sel='Travel';
const draw=()=>{rings.forEach(([el,circ,r],i)=>{const f=fracs[i];
  el.setAttribute('stroke-dashoffset',circ*(1-f));
  el.setAttribute('opacity',keys[i]===sel?1:.38);
  const a=(-90+f*360)*Math.PI/180;
  dots[i].setAttribute('cx',126+r*Math.cos(a));dots[i].setAttribute('cy',126+r*Math.sin(a));
  dots[i].setAttribute('opacity',keys[i]===sel?1:0);});};
requestAnimationFrame(()=>requestAnimationFrame(draw));
qa('.modes button').forEach(b=>this.on(b,'click',()=>{sel=b.dataset.k;
 qa('.modes button').forEach(x=>x.classList.toggle('on',x===b));
 const d=data[sel];q('.ctr b').textContent='$'+d[0];q('.ctr span').textContent='/ $'+d[1];
 const em=q('.ctr em');em.textContent='● '+sel;em.style.color=d[2];draw();
 this.emit({value:d[0],label:sel});}));
q('.ctr em').style.color=data.Travel[2];
this.on(q('.disc'),'click',()=>{const next=keys[(keys.indexOf(sel)+1)%3];
 qa('.modes button').find(b=>b.dataset.k===next).click();});

    }
  }
  customElements.define(tag,El);
})();
