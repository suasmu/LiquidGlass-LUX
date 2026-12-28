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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:radial-gradient(60% 70% at 50% 45%,#fff,#fbfbfd 70%,#f6f7fa);overflow:hidden;user-select:none}
.w{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}
.card{background:#fff;border:1px solid rgba(20,30,60,.05);box-shadow:0 calc(24*var(--u)) calc(50*var(--u)) rgba(70,100,180,.16),0 calc(4*var(--u)) calc(14*var(--u)) rgba(70,100,180,.08);border-radius:calc(24*var(--u))}
button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
.pill{display:inline-flex;align-items:center;gap:calc(6*var(--u));padding:calc(8*var(--u)) calc(16*var(--u));border-radius:99px;font-size:calc(14*var(--u));font-weight:600;color:#5b6070;background:#fff;box-shadow:0 calc(6*var(--u)) calc(18*var(--u)) rgba(70,100,180,.12);transition:all .3s cubic-bezier(.3,1.4,.4,1)}
.pill.on{color:#0a6cff;box-shadow:0 0 0 calc(1.5*var(--u)) #7db8ff,0 calc(8*var(--u)) calc(20*var(--u)) rgba(10,108,255,.18)}
.pill:active{transform:scale(.94)}

.stage{background:radial-gradient(55% 65% at 50% 46%,#fff,#fbfbfd 75%,#f4f6fa)}
.card{background:linear-gradient(165deg,rgba(255,255,255,.97),rgba(246,248,252,.93));border:1px solid rgba(255,255,255,.9);
 box-shadow:0 calc(28*var(--u)) calc(56*var(--u)) rgba(90,110,170,.18),0 calc(4*var(--u)) calc(14*var(--u)) rgba(90,110,170,.1),inset 0 1px 0 #fff}
.cact{width:calc(392*var(--u));padding:calc(26*var(--u)) calc(30*var(--u));display:flex;align-items:center;
 gap:calc(28*var(--u));border-radius:calc(30*var(--u))}
.rings{width:calc(158*var(--u));height:calc(158*var(--u));flex:none}
.rings circle{fill:none;stroke-linecap:round;transform:rotate(-90deg);transform-origin:center;cursor:pointer;
 transition:stroke-dashoffset .9s cubic-bezier(.3,1.1,.35,1),opacity .35s}
.stats{display:grid;gap:calc(6*var(--u));flex:1}
.stat{cursor:pointer;text-align:left;padding:calc(8*var(--u)) calc(14*var(--u));border-radius:calc(16*var(--u));
 transition:all .4s cubic-bezier(.3,1.3,.4,1)}
.stat small{display:block;font-size:calc(11*var(--u));font-weight:800;letter-spacing:.09em;color:#8a8f9d}
.stat small i{font-style:normal}
.stat b{font-size:calc(22*var(--u));font-weight:750}
.stat span{color:#9aa0ae;font-size:calc(12.5*var(--u));font-weight:650}
.stat.on{background:linear-gradient(165deg,#fff,#f2fbf4);
 box-shadow:0 calc(10*var(--u)) calc(24*var(--u)) rgba(70,180,110,.18),inset 0 0 0 1px rgba(120,220,160,.35);transform:scale(1.03)}
.stat.on small{color:inherit}
.dim{opacity:.3}
</style><div class="stage"><div class="w card cact"><svg class="rings" viewBox="0 0 160 160"></svg><div class="stats">
<button class="stat"><small><i style="color:#fa114f">●</i> MOVE</small><b>480</b> <span>/ 600 KCAL</span></button>
<button class="stat on" style="color:#1db954"><small><i style="color:#2ed573">●</i> EXERCISE</small><b style="color:#22242c">32</b> <span>/ 30 <b style="font-size:calc(12.5*var(--u));color:#1db954">MIN</b></span></button>
<button class="stat"><small><i style="color:#04c7dd">●</i> STAND</small><b>10</b> <span>/ 12 HRS</span></button>
</div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const colors=['#fa114f','#2ed573','#04c7dd'],fracs=[.8,1.0,.83],labels=['MOVE','EXERCISE','STAND'];
const svg=q('.rings'),rings=[];
colors.forEach((c,i)=>{const r=68-i*19,circ=2*Math.PI*r;
 const mk=(stroke,off,op)=>{const el=document.createElementNS('http://www.w3.org/2000/svg','circle');
  el.setAttribute('cx',80);el.setAttribute('cy',80);el.setAttribute('r',r);
  el.setAttribute('stroke',stroke);el.setAttribute('stroke-width',15);
  el.setAttribute('stroke-dasharray',circ);el.setAttribute('stroke-dashoffset',off);
  if(op)el.setAttribute('opacity',op);svg.appendChild(el);return el;};
 mk(c,0,.14);const fg=mk(c,circ);fg.dataset.target=circ*(1-Math.min(fracs[i],1));rings.push(fg);
 this.on(fg,'click',()=>sel(i));});
requestAnimationFrame(()=>requestAnimationFrame(()=>
 rings.forEach(r=>r.setAttribute('stroke-dashoffset',r.dataset.target))));
const sel=i=>{qa('.stat').forEach((s,j)=>s.classList.toggle('on',j===i));
 rings.forEach((r,j)=>r.classList.toggle('dim',j!==i));
 this.emit({value:labels[i],label:'activity'});};
qa('.stat').forEach((s,i)=>this.on(s,'click',()=>sel(i)));

    }
  }
  customElements.define(tag,El);
})();
