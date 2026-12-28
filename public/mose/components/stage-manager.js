(() => {
  const tag='motion-stage-manager';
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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#1d1d1f;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#f0f0f4;overflow:hidden;user-select:none}
.seg{position:relative;display:flex;background:rgba(150,155,175,.16);border-radius:99px;padding:calc(4*var(--u))}
.seg .ind{position:absolute;top:calc(4*var(--u));bottom:calc(4*var(--u));background:#fff;border-radius:99px;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.16);transition:left .5s cubic-bezier(.3,1.25,.35,1),width .5s cubic-bezier(.3,1.25,.35,1)}
.seg button{position:relative;z-index:1;border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:550;color:#8a8f9e;padding:calc(9*var(--u)) calc(20*var(--u));border-radius:99px;cursor:pointer;transition:color .3s}

.panel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(384*var(--u));height:calc(212*var(--u));border-radius:calc(22*var(--u));background:linear-gradient(150deg,rgba(255,255,255,.55),rgba(235,242,238,.45));box-shadow:0 calc(18*var(--u)) calc(42*var(--u)) rgba(45,50,90,.12),inset 0 1px 0 rgba(255,255,255,.85)}
.rail{position:absolute;left:calc(24*var(--u));top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:calc(14*var(--u))}
.thumb{width:calc(76*var(--u));height:calc(54*var(--u));border:0;border-radius:calc(11*var(--u));background:rgba(255,255,255,.92);box-shadow:0 calc(8*var(--u)) calc(20*var(--u)) rgba(35,45,80,.13);cursor:pointer;padding:calc(8*var(--u)) calc(10*var(--u));text-align:left;transition:transform .35s cubic-bezier(.3,1.4,.4,1)}
.thumb:hover{transform:scale(1.05)}
.thumb .dots{display:flex;gap:calc(3*var(--u));margin-bottom:calc(7*var(--u))}
.thumb .dots i{width:calc(5*var(--u));height:calc(5*var(--u));border-radius:50%}
.thumb .tp{display:flex;align-items:center;gap:calc(5*var(--u));height:calc(15*var(--u));border-radius:calc(5*var(--u));padding:0 calc(6*var(--u))}
.thumb .tp i{width:calc(7*var(--u));height:calc(7*var(--u));border-radius:50%;flex:none}
.thumb .tp em{display:block;height:calc(4.5*var(--u));flex:1;border-radius:99px}
.thumb .tl{display:block;height:calc(4.5*var(--u));width:64%;border-radius:99px;background:#dde1ea;margin-top:calc(7*var(--u))}
.win{position:absolute;right:calc(24*var(--u));top:50%;transform:translateY(-50%);width:calc(230*var(--u));height:calc(150*var(--u));border-radius:calc(16*var(--u));background:rgba(255,255,255,.97);box-shadow:0 calc(20*var(--u)) calc(44*var(--u)) rgba(35,45,80,.16),inset 0 1px 0 #fff;overflow:hidden;cursor:pointer}
.win.swap{animation:swap .55s cubic-bezier(.25,1.3,.3,1)}
@keyframes swap{0%{transform:translateY(-50%) translateX(calc(-34*var(--u))) scale(.9);opacity:.35}100%{transform:translateY(-50%) translateX(0) scale(1);opacity:1}}
.titlebar{display:flex;gap:calc(5*var(--u));padding:calc(13*var(--u)) calc(15*var(--u)) 0}
.titlebar i{width:calc(8*var(--u));height:calc(8*var(--u));border-radius:50%}
.r{background:#ff5f57}.y{background:#febc2e}.g{background:#28c840}
.winbody{padding:calc(15*var(--u)) calc(17*var(--u))}
.pill{display:flex;align-items:center;gap:calc(11*var(--u));height:calc(38*var(--u));border-radius:calc(11*var(--u));padding:0 calc(14*var(--u));transition:background .4s}
.pill i{width:calc(16*var(--u));height:calc(16*var(--u));border-radius:50%;flex:none;transition:background .4s}
.pill em{display:block;height:calc(8*var(--u));width:58%;border-radius:99px;transition:background .4s}
.wl{display:block;height:calc(7*var(--u));width:72%;border-radius:99px;background:#dde1ea;margin-top:calc(14*var(--u))}
.wl.s{width:52%;margin-top:calc(9*var(--u))}
</style><div class="stage"><div class="panel"><div class="rail"></div>
<div class="win"><div class="titlebar"><i class="r"></i><i class="y"></i><i class="g"></i></div>
<div class="winbody"><div class="pill"><i></i><em></em></div><span class="wl"></span><span class="wl s"></span></div></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const win=q('.win'),pill=q('.pill'),dot=q('.pill i'),bar=q('.pill em'),rail=q('.rail');
const themes=[['#e3f0ff','#0a84ff','#5ea9ff'],['#e4f6ea','#34c759','#4cd97b'],['#f3e8fd','#af52de','#c98bf0']];
let order=[0,1,2]; // main, rail top, rail bottom
const render=()=>{const t=themes[order[0]];
 pill.style.background=t[0];dot.style.background=t[1];bar.style.background=t[2];
 rail.innerHTML='';
 order.slice(1).forEach(i=>{const th=themes[i];const b=document.createElement('button');
  b.className='thumb';b.setAttribute('aria-label','window '+(i+1));
  b.innerHTML='<span class="dots"><i class="r"></i><i class="y"></i><i class="g"></i></span>'+
   '<span class="tp" style="background:'+th[0]+'"><i style="background:'+th[1]+'"></i><em style="background:'+th[2]+'"></em></span><span class="tl"></span>';
  b.addEventListener('click',()=>pick(i));rail.appendChild(b);});};
const pick=i=>{order=[i,...order.filter(x=>x!==i)];render();
 win.classList.remove('swap');void win.offsetWidth;win.classList.add('swap');
 this.emit({value:i,label:'window '+(i+1)});};
render();
this.on(win,'click',()=>pick(order[1]));

    }
  }
  customElements.define(tag,El);
})();
