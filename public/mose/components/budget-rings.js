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

.wrapb{display:grid;justify-items:center;gap:calc(22*var(--u))}
.ringbox{position:relative;width:calc(232*var(--u));height:calc(232*var(--u));filter:drop-shadow(0 calc(20*var(--u)) calc(34*var(--u)) rgba(255,160,40,.25))}
.ringbox svg{width:100%;height:100%}
.ringbox circle{fill:none;stroke-linecap:round;transform:rotate(-90deg);transform-origin:center;transition:stroke-dashoffset .8s cubic-bezier(.3,1.2,.4,1)}
.ctr{position:absolute;inset:0;display:grid;place-content:center;text-align:center}
.ctr b{font-size:calc(34*var(--u));letter-spacing:-.02em}.ctr span{color:#9aa0ae;font-size:calc(13*var(--u));font-weight:650}
.ctr em{font-style:normal;color:#ff9500;font-size:calc(12.5*var(--u));font-weight:700}
.modes{display:flex;gap:calc(8*var(--u));background:rgba(255,255,255,.75);padding:calc(5*var(--u));border-radius:99px;box-shadow:0 calc(10*var(--u)) calc(26*var(--u)) rgba(70,100,180,.12)}
.modes .pill{box-shadow:none;background:transparent}
.modes .pill.on{background:#fff;color:#18191e;box-shadow:0 calc(5*var(--u)) calc(14*var(--u)) rgba(70,100,180,.16)}
.dot{width:calc(8*var(--u));height:calc(8*var(--u));border-radius:50%}
</style><div class="stage"><div class="w wrapb"><div class="ringbox"><svg viewBox="0 0 240 240"></svg>
<div class="ctr"><b>$480</b><span>/ $600</span><em>● Dining</em></div></div>
<div class="modes"><button class="pill on" data-k="Dining"><i class="dot" style="background:#ff9500"></i>Dining</button><button class="pill" data-k="Travel"><i class="dot" style="background:#0a84ff"></i>Travel</button><button class="pill" data-k="Tech"><i class="dot" style="background:#30d158"></i>Tech</button></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

// ring order/colors match the pills: Dining orange, Travel blue, Tech green
const data={Dining:[480,600,'#ff9500',[.55,.68]],Travel:[320,900,'#0a84ff',[.62,.44]],Tech:[210,500,'#30d158',[.71,.38]]};
const colors=['#ff9500','#0a84ff','#30d158'],fracs=[480/600,.55,.68],svg=q('svg'),circles=[];
colors.forEach((c,i)=>{const r=104-i*27,circ=2*Math.PI*r;
 const mk=(stroke,off)=>{const el=document.createElementNS('http://www.w3.org/2000/svg','circle');
  el.setAttribute('cx',120);el.setAttribute('cy',120);el.setAttribute('r',r);
  el.setAttribute('stroke',stroke);el.setAttribute('stroke-width',19);
  if(off!=null){el.setAttribute('stroke-dasharray',circ);el.setAttribute('stroke-dashoffset',off);}
  svg.appendChild(el);return el;};
 mk(c+'26');circles.push([mk(c,circ),circ]);});
const draw=()=>circles.forEach(([el,c],i)=>el.setAttribute('stroke-dashoffset',c*(1-fracs[i])));
requestAnimationFrame(()=>requestAnimationFrame(draw));
qa('.modes .pill').forEach(b=>this.on(b,'click',()=>{qa('.modes .pill').forEach(x=>x.classList.toggle('on',x===b));
 const d=data[b.dataset.k];q('.ctr b').textContent='$'+d[0];q('.ctr span').textContent='/ $'+d[1];
 const em=q('.ctr em');em.textContent='● '+b.dataset.k;em.style.color=d[2];
 fracs[0]=d[0]/d[1];fracs[1]=d[3][0];fracs[2]=d[3][1];draw();this.emit({value:d[0],label:b.dataset.k});}));

    }
  }
  customElements.define(tag,El);
})();
