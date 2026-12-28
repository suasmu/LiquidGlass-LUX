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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#efeff4;overflow:hidden;user-select:none}
.pill{background:#fff;border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(14*var(--u)) calc(36*var(--u)) rgba(35,45,90,.13),0 calc(2*var(--u)) calc(8*var(--u)) rgba(35,45,90,.07),inset 0 1px 0 #fff}
.card{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(404*var(--u));height:calc(264*var(--u));border-radius:calc(26*var(--u));padding:calc(20*var(--u)) calc(24*var(--u))}
.labels{display:flex;gap:calc(10*var(--u));font-size:calc(13.5*var(--u));font-weight:600;align-items:center}
.labels span{cursor:pointer;color:#a7adbb;display:flex;align-items:center;gap:calc(6*var(--u));padding:calc(5*var(--u)) calc(11*var(--u));border-radius:99px;transition:all .25s}
.labels i{width:calc(7*var(--u));height:calc(7*var(--u));border-radius:50%;display:block}
.labels span.on{color:#17181d;background:#f0f1f6}
.body{display:flex;gap:calc(26*var(--u));margin-top:calc(16*var(--u))}
.plot{position:relative;width:calc(256*var(--u));height:calc(178*var(--u));background:#f7f7fa;border-radius:calc(18*var(--u));flex:none}
.plot svg{width:100%;height:100%;display:block;overflow:visible}
.handle{cursor:grab;touch-action:none}
.vslider{position:relative;width:calc(40*var(--u));height:calc(178*var(--u));touch-action:none;cursor:ns-resize}
.vtrack{position:absolute;left:50%;top:calc(14*var(--u));bottom:calc(14*var(--u));width:calc(5*var(--u));transform:translateX(-50%);border-radius:99px;background:#e6e8f0}
.vfill{position:absolute;left:50%;bottom:calc(14*var(--u));width:calc(5*var(--u));transform:translateX(-50%);border-radius:99px;background:#0a84ff}
.vknob{position:absolute;left:50%;width:calc(28*var(--u));height:calc(28*var(--u));border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(circle at 35% 30%,#6fc3ff,#0a84ff 65%);box-shadow:0 calc(8*var(--u)) calc(18*var(--u)) rgba(10,132,255,.45),inset 0 1px 0 rgba(255,255,255,.7)}
</style><div class="stage"><div class="card pill">
<div class="labels">
<span data-p="0"><i style="background:#7dd3fc"></i>Spring</span>
<span class="on" data-p="1"><i style="background:#a855f7"></i>Snappy</span>
<span data-p="2"><i style="background:#86efac"></i>Silky</span>
</div>
<div class="body"><div class="plot">
<svg viewBox="0 0 256 178">
<defs><linearGradient id="bg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#0a6cff"/><stop offset="1" stop-color="#a855f7"/></linearGradient></defs>
<line x1="24" y1="154" x2="232" y2="24" stroke="#d7dce8" stroke-width="1.4" stroke-dasharray="3 5"/>
<line class="l1" stroke="#93c5fd" stroke-width="1.6"/>
<line class="l2" stroke="#d8b4fe" stroke-width="1.6"/>
<path class="curve" fill="none" stroke="url(#bg)" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="24" cy="154" r="5.5" fill="#0a6cff"/>
<circle cx="232" cy="24" r="5.5" fill="#a855f7"/>
<circle class="dot" r="6" fill="#fff" stroke="#0a84ff" stroke-width="3"/>
<g class="handle h1"><circle r="15" fill="#fff" stroke="#e2e6f0" stroke-width="1.5" style="filter:drop-shadow(0 4px 8px rgba(35,45,90,.18))"/><circle r="4.5" fill="#0a6cff"/></g>
<g class="handle h2"><circle r="15" fill="#fff" stroke="#e2e6f0" stroke-width="1.5" style="filter:drop-shadow(0 4px 8px rgba(35,45,90,.18))"/><circle r="4.5" fill="#a855f7"/></g>
</svg></div>
<div class="vslider"><div class="vtrack"></div><div class="vfill"></div><div class="vknob"></div></div>
</div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const svg=q('svg'),curve=q('.curve'),l1=q('.l1'),l2=q('.l2'),dot=q('.dot');
const P0=[24,154],P3=[232,24];
let c1=[178,154],c2=[78,24],t=1;
const cubic=t=>{const u=1-t;return [u*u*u*P0[0]+3*u*u*t*c1[0]+3*u*t*t*c2[0]+t*t*t*P3[0],u*u*u*P0[1]+3*u*u*t*c1[1]+3*u*t*t*c2[1]+t*t*t*P3[1]];};
const render=()=>{
 curve.setAttribute('d',`M${P0[0]} ${P0[1]} C${c1[0]} ${c1[1]},${c2[0]} ${c2[1]},${P3[0]} ${P3[1]}`);
 [[l1,P0,c1],[l2,P3,c2]].forEach(([l,a,b])=>{l.setAttribute('x1',a[0]);l.setAttribute('y1',a[1]);l.setAttribute('x2',b[0]);l.setAttribute('y2',b[1]);});
 q('.h1').setAttribute('transform',`translate(${c1[0]},${c1[1]})`);
 q('.h2').setAttribute('transform',`translate(${c2[0]},${c2[1]})`);
 const [dx,dy]=cubic(t);dot.setAttribute('cx',dx);dot.setAttribute('cy',dy);
 dot.style.opacity=t>0.02&&t<0.98?'1':'0';
 const vs=q('.vslider'),knob=q('.vknob'),fill=q('.vfill');
 knob.style.top=`calc(${14+(1-t)*150}*var(--u))`;
 fill.style.height=`calc(${t*150}*var(--u))`;
};
render();
const toSVG=e=>{const r=svg.getBoundingClientRect();return [(e.clientX-r.left)/r.width*256,(e.clientY-r.top)/r.height*178];};
[['.h1',v=>c1=v],['.h2',v=>c2=v]].forEach(([sel,set])=>{
 const el=q(sel);let drag=false;
 this.on(el,'pointerdown',e=>{drag=true;el.setPointerCapture(e.pointerId);});
 this.on(el,'pointermove',e=>{if(!drag)return;const [x,y]=toSVG(e);set([Math.max(8,Math.min(248,x)),Math.max(6,Math.min(172,y))]);render();});
 this.on(el,'pointerup',()=>{drag=false;
   const f=v=>((v[0]-24)/208).toFixed(2)+','+((154-v[1])/130).toFixed(2);
   this.emit({value:'cubic-bezier('+f(c1)+','+f(c2)+')',label:'bezier'});});
});
const vs=q('.vslider');let vdrag=false;
const vset=e=>{const r=vs.getBoundingClientRect();t=Math.max(0,Math.min(1,1-((e.clientY-r.top)/r.height*178-14)/150));render();};
this.on(vs,'pointerdown',e=>{vdrag=true;vs.setPointerCapture(e.pointerId);vset(e);});
this.on(vs,'pointermove',e=>{if(vdrag)vset(e);});
this.on(vs,'pointerup',()=>{vdrag=false;this.emit({value:Math.round(t*100)+'%',label:'preview'});});
const presets=[[[70,60],[150,20]],[[178,154],[78,24]],[[110,140],[180,40]]];
qa('.labels span').forEach(s=>this.on(s,'click',()=>{
 qa('.labels span').forEach(x=>x.classList.toggle('on',x===s));
 [c1,c2]=presets[+s.dataset.p].map(p=>[...p]);render();
 this.emit({value:s.textContent.trim(),label:'preset'});}));

    }
  }
  customElements.define(tag,El);
})();
