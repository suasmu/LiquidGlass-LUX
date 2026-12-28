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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fdfdfe;overflow:hidden;user-select:none}
.pill{background:#fff;border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(14*var(--u)) calc(36*var(--u)) rgba(35,45,90,.13),0 calc(2*var(--u)) calc(8*var(--u)) rgba(35,45,90,.07),inset 0 1px 0 #fff}

.wrap{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(230*var(--u));height:calc(230*var(--u))}
.guide{position:absolute;border:1.5px dashed #c9d4ea;pointer-events:none}
.gv{left:0;top:calc(-34*var(--u));bottom:calc(-34*var(--u));border-top:0;border-bottom:0;border-right:0}
.gv2{right:0;left:auto}
.gh{top:0;left:calc(-34*var(--u));right:calc(-34*var(--u));border-left:0;border-right:0;border-bottom:0}
.gh2{bottom:0;top:auto}
.sq{position:absolute;inset:0;background:#fff;border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(18*var(--u)) calc(42*var(--u)) rgba(35,45,90,.13);display:grid;place-items:center}
.lab{font-size:calc(14.5*var(--u));font-weight:600;color:#3c4150;font-variant-numeric:tabular-nums}
.lab b{color:#17181d}
.handle{position:absolute;left:0;top:0;transform:translate(-50%,-50%);width:calc(26*var(--u));height:calc(26*var(--u));border-radius:50%;background:#fff;border:1.5px solid #dbe4f5;box-shadow:0 calc(6*var(--u)) calc(16*var(--u)) rgba(10,108,255,.25);display:grid;place-items:center;cursor:nwse-resize;touch-action:none;z-index:2}
.handle i{width:calc(9*var(--u));height:calc(9*var(--u));border-radius:50%;background:#0a6cff;display:block}
</style><div class="stage"><div class="wrap">
<div class="guide gv"></div><div class="guide gv gv2"></div>
<div class="guide gh"></div><div class="guide gh gh2"></div>
<div class="sq"><div class="lab"><b class="rv">R 8px</b> &middot; <span class="sv">41% Smooth</span></div></div>
<div class="handle"><i></i></div>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const sq=q('.sq'),handle=q('.handle'),wrap=q('.wrap');
let r=8;
const render=()=>{sq.style.borderRadius=`calc(${r}*var(--u))`;
 const off=r*0.72;
 handle.style.left=`calc(${off}*var(--u))`;handle.style.top=`calc(${off}*var(--u))`;
 q('.rv').textContent='R '+Math.round(r)+'px';
 q('.sv').textContent=Math.round(37+r*0.5)+'% Smooth';};
render();
let drag=false;
this.on(handle,'pointerdown',e=>{drag=true;handle.setPointerCapture(e.pointerId);});
this.on(handle,'pointermove',e=>{if(!drag)return;
 const rect=wrap.getBoundingClientRect(),u=rect.width/230;
 const dx=(e.clientX-rect.left)/u,dy=(e.clientY-rect.top)/u;
 r=Math.max(0,Math.min(115,((dx+dy)/2)/0.72));render();});
this.on(handle,'pointerup',()=>{drag=false;
 this.emit({value:Math.round(r),label:'radius'});});

    }
  }
  customElements.define(tag,El);
})();
