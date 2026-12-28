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
      root.innerHTML=`<style>:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181d;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fdfdfe;overflow:hidden;user-select:none}
.pill{background:#fff;border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(14*var(--u)) calc(36*var(--u)) rgba(35,45,90,.13),0 calc(2*var(--u)) calc(8*var(--u)) rgba(35,45,90,.07),inset 0 1px 0 #fff}

.card{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(400*var(--u));height:calc(252*var(--u));border-radius:calc(24*var(--u));padding:calc(20*var(--u)) calc(24*var(--u))}
.labels{display:flex;gap:calc(26*var(--u));font-size:calc(13.5*var(--u));font-weight:600}
.labels span{cursor:pointer;color:#b9becb;display:flex;align-items:center;gap:calc(6*var(--u));transition:color .25s}
.labels i{width:calc(7*var(--u));height:calc(7*var(--u));border-radius:50%;display:block}
.labels span.on{color:#17181d}
svg{width:100%;height:calc(196*var(--u));display:block;overflow:visible}
.handle{cursor:grab;touch-action:none}
.handle:active{cursor:grabbing}
</style><div class="stage"><div class="card pill">
<div class="labels">
<span class="on" data-p="0"><i style="background:#0a6cff"></i>Spring</span>
<span data-p="1"><i style="background:#a855f7"></i>Snappy</span>
<span data-p="2"><i style="background:#22c55e"></i>Silky</span>
</div>
<svg viewBox="0 0 352 196">
<defs><linearGradient id="bg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#0a6cff"/><stop offset="1" stop-color="#a855f7"/></linearGradient></defs>
<line class="l1" stroke="#d7dce8" stroke-width="1.5" stroke-dasharray="3 4"/>
<line class="l2" stroke="#d7dce8" stroke-width="1.5" stroke-dasharray="3 4"/>
<path class="curve" fill="none" stroke="url(#bg)" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="36" cy="172" r="6" fill="#0a6cff"/>
<circle cx="316" cy="34" r="11" fill="#0a84ff" opacity=".18"/><circle cx="316" cy="34" r="6.5" fill="#0a84ff"/>
<g class="handle h1"><circle r="15" fill="#fff" stroke="#e2e6f0" stroke-width="1.5" style="filter:drop-shadow(0 4px 8px rgba(35,45,90,.18))"/><circle r="4.5" fill="#0a6cff"/></g>
<g class="handle h2"><circle r="15" fill="#fff" stroke="#e2e6f0" stroke-width="1.5" style="filter:drop-shadow(0 4px 8px rgba(35,45,90,.18))"/><circle r="4.5" fill="#a855f7"/></g>
</svg></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const svg=q('svg'),curve=q('.curve'),l1=q('.l1'),l2=q('.l2');
const P0=[36,172],P3=[316,34];
let c1=[72,64],c2=[150,30];
const render=()=>{
 curve.setAttribute('d',`M${P0[0]} ${P0[1]} C${c1[0]} ${c1[1]},${c2[0]} ${c2[1]},${P3[0]} ${P3[1]}`);
 [[l1,P0,c1],[l2,P3,c2]].forEach(([l,a,b])=>{l.setAttribute('x1',a[0]);l.setAttribute('y1',a[1]);l.setAttribute('x2',b[0]);l.setAttribute('y2',b[1]);});
 q('.h1').setAttribute('transform',`translate(${c1[0]},${c1[1]})`);
 q('.h2').setAttribute('transform',`translate(${c2[0]},${c2[1]})`);};
render();
const toSVG=e=>{const r=svg.getBoundingClientRect();
 return [(e.clientX-r.left)/r.width*352,(e.clientY-r.top)/r.height*196];};
[['.h1',()=>c1,v=>c1=v],['.h2',()=>c2,v=>c2=v]].forEach(([sel,get,set])=>{
 const el=q(sel);let drag=false;
 this.on(el,'pointerdown',e=>{drag=true;el.setPointerCapture(e.pointerId);});
 this.on(el,'pointermove',e=>{if(!drag)return;const [x,y]=toSVG(e);
   set([Math.max(8,Math.min(344,x)),Math.max(6,Math.min(190,y))]);render();});
 this.on(el,'pointerup',()=>{drag=false;
   const f=v=>((v[0]-36)/280).toFixed(2)+','+((172-v[1])/138).toFixed(2);
   this.emit({value:'cubic-bezier('+f(c1)+','+f(c2)+')',label:'bezier'});});
});
const presets=[[[72,64],[150,30]],[[60,120],[120,20]],[[110,150],[240,60]]];
qa('.labels span').forEach(s=>this.on(s,'click',()=>{
 qa('.labels span').forEach(x=>x.classList.toggle('on',x===s));
 [c1,c2]=presets[+s.dataset.p].map(p=>[...p]);render();
 this.emit({value:s.textContent.trim(),label:'preset'});}));

    }
  }
  customElements.define(tag,El);
})();
