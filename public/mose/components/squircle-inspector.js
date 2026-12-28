(() => {
  const tag='motion-squircle-inspector';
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
.wrap{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(208*var(--u));height:calc(208*var(--u))}
.guide{position:absolute;border:1.5px dashed #c3d2ee;pointer-events:none}
.gv{left:0;top:calc(-42*var(--u));bottom:calc(-42*var(--u));border-top:0;border-bottom:0;border-right:0}
.gv2{right:0;left:auto}
.gh{top:0;left:calc(-42*var(--u));right:calc(-42*var(--u));border-left:0;border-right:0;border-bottom:0}
.gh2{bottom:0;top:auto}
.plus{position:absolute;color:#93b4e8;font-size:calc(15*var(--u));font-weight:300;transform:translate(-50%,-50%);pointer-events:none}
.sq{position:absolute;inset:0;background:linear-gradient(155deg,#fff,#f4f7fd);border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(20*var(--u)) calc(46*var(--u)) rgba(35,45,90,.14);display:flex;align-items:center}
.lab{margin-left:calc(30*var(--u));font-size:calc(14.5*var(--u));font-weight:600;color:#6b7280;font-variant-numeric:tabular-nums}
.lab b{color:#17181d}
.ring{position:absolute;border:1.5px dashed #93b4e8;border-radius:50%;pointer-events:none;transform:translate(-50%,-50%)}
.arc{position:absolute;pointer-events:none;overflow:visible}
.handle{position:absolute;transform:translate(-50%,-50%);width:calc(30*var(--u));height:calc(30*var(--u));border-radius:50%;background:#fff;border:1.5px solid #dbe4f5;box-shadow:0 calc(6*var(--u)) calc(16*var(--u)) rgba(10,108,255,.28);display:grid;place-items:center;cursor:nwse-resize;touch-action:none;z-index:2}
.handle i{width:calc(9*var(--u));height:calc(9*var(--u));border-radius:50%;background:#0a6cff;display:block}
</style><div class="stage"><div class="wrap">
<div class="guide gv"></div><div class="guide gv gv2"></div>
<div class="guide gh"></div><div class="guide gh gh2"></div>
<span class="plus" style="left:0;top:0">+</span><span class="plus" style="left:100%;top:0">+</span>
<span class="plus" style="left:0;top:100%">+</span><span class="plus" style="left:100%;top:100%">+</span>
<div class="sq"><div class="lab"><b class="rv">R 36px</b> &middot; <span class="sv">60% Smooth</span></div></div>
<div class="ring"></div>
<svg class="arc" width="120" height="120" viewBox="0 0 120 120"><path class="arcpath" fill="none" stroke="#0a6cff" stroke-width="2.4" stroke-linecap="round"/></svg>
<div class="handle"><i></i></div>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const sq=q('.sq'),handle=q('.handle'),wrap=q('.wrap'),ring=q('.ring'),arc=q('.arc');
let r=36;
const render=()=>{sq.style.borderRadius=`calc(${r}*var(--u))`;
 const off=r*0.72;
 handle.style.left=`calc(${off}*var(--u))`;handle.style.top=`calc(${off}*var(--u))`;
 ring.style.width=`calc(${r*2}*var(--u))`;ring.style.height=`calc(${r*2}*var(--u))`;
 ring.style.left=`calc(${r}*var(--u))`;ring.style.top=`calc(${r}*var(--u))`;
 arc.style.left=`calc(${r-60}*var(--u))`;arc.style.top=`calc(${r-60}*var(--u))`;
 arc.style.width=`calc(120*var(--u))`;arc.style.height=`calc(120*var(--u))`;
 q('.arcpath').setAttribute('d',`M ${60-r} 60 A ${r} ${r} 0 0 1 60 ${60-r}`);
 q('.rv').textContent='R '+Math.round(r)+'px';
 q('.sv').textContent=Math.min(98,Math.round(42+r*0.5))+'% Smooth';};
render();
let drag=false;
this.on(handle,'pointerdown',e=>{drag=true;handle.setPointerCapture(e.pointerId);});
this.on(handle,'pointermove',e=>{if(!drag)return;
 const rect=wrap.getBoundingClientRect(),u=rect.width/208;
 const dx=(e.clientX-rect.left)/u,dy=(e.clientY-rect.top)/u;
 r=Math.max(0,Math.min(98,((dx+dy)/2)/0.72));render();});
this.on(handle,'pointerup',()=>{drag=false;this.emit({value:Math.round(r),label:'radius'});});

    }
  }
  customElements.define(tag,El);
})();
