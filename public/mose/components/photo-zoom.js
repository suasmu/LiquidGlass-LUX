(() => {
  const tag='motion-photo-zoom';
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

.wrap{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:calc(360*var(--u))}
.frame{position:relative;height:calc(198*var(--u));border-radius:calc(18*var(--u));overflow:hidden;box-shadow:0 calc(18*var(--u)) calc(40*var(--u)) rgba(35,45,90,.20);cursor:ew-resize;touch-action:none}
.frame img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .45s cubic-bezier(.3,1.2,.35,1)}
.frame.dragging img{transition:none}
.badge{position:absolute;top:calc(10*var(--u));right:calc(10*var(--u));padding:calc(4*var(--u)) calc(11*var(--u));border-radius:99px;background:rgba(15,20,35,.55);color:#fff;font-size:calc(13*var(--u));font-weight:700;font-variant-numeric:tabular-nums;backdrop-filter:blur(6px);pointer-events:none}
.ruler{position:relative;margin-top:calc(20*var(--u));height:calc(52*var(--u));touch-action:none;cursor:ew-resize}
.ticks{position:absolute;left:calc(28*var(--u));right:calc(28*var(--u));top:0;height:calc(10*var(--u));background:repeating-linear-gradient(90deg,#cfd5e2 0 1.5px,transparent 1.5px calc(18*var(--u)))}
.track{position:absolute;left:12%;right:12%;top:calc(13*var(--u));height:calc(4*var(--u));border-radius:99px;background:#e4e8f1}
.fill{position:absolute;left:12%;top:calc(13*var(--u));height:calc(4*var(--u));border-radius:99px;background:#0a84ff;transition:width .45s cubic-bezier(.3,1.2,.35,1)}
.knob{position:absolute;top:calc(15*var(--u));width:calc(26*var(--u));height:calc(26*var(--u));border-radius:50%;transform:translate(-50%,-50%);background:#fff;border:calc(2.5*var(--u)) solid #0a84ff;box-shadow:0 calc(6*var(--u)) calc(16*var(--u)) rgba(10,132,255,.35),inset 0 1px 0 #fff;cursor:grab;transition:left .45s cubic-bezier(.3,1.2,.35,1),transform .2s;z-index:2}
.knob::before,.knob::after{content:'';position:absolute;top:50%;width:calc(5*var(--u));height:calc(5*var(--u));border-top:calc(2*var(--u)) solid #0a84ff;border-right:calc(2*var(--u)) solid #0a84ff}
.knob::before{left:calc(3*var(--u));transform:translateY(-50%) rotate(-135deg)}
.knob::after{right:calc(3*var(--u));transform:translateY(-50%) rotate(45deg)}
.ruler.dragging .knob{transition:transform .2s;transform:translate(-50%,-50%) scale(1.18);cursor:grabbing}
.ruler.dragging .fill{transition:none}
.zoom{position:absolute;top:calc(24*var(--u));transform:translateX(-50%);border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:600;color:#9aa1b1;cursor:pointer;padding:calc(5*var(--u)) calc(13*var(--u));border-radius:99px;transition:all .3s cubic-bezier(.3,1.4,.4,1)}
.zoom.on{background:#fff;color:#17181d;box-shadow:0 calc(6*var(--u)) calc(18*var(--u)) rgba(35,45,90,.16)}
</style><div class="stage"><div class="wrap">
<div class="frame"><img src="/mose/media/coast.webp" alt=""><div class="badge">0.5x</div></div>
<div class="ruler"><div class="ticks"></div><div class="track"></div><div class="fill"></div><div class="knob"></div>
<button class="zoom on" data-z="0.5" style="left:12%">0.5x</button>
<button class="zoom" data-z="1" style="left:38%">1x</button>
<button class="zoom" data-z="2" style="left:64%">2x</button>
<button class="zoom" data-z="5" style="left:88%">5x</button>
</div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

/* 分段锚点：变焦值 ↔ 标尺位置(%) ↔ 图片缩放；锚点之间按 log 连续插值 */
const STOPS=[{z:.5,p:12,s:1},{z:1,p:38,s:1.7},{z:2,p:64,s:2.6},{z:5,p:88,s:3.8}];
const img=q('img'),frame=q('.frame'),ruler=q('.ruler'),knob=q('.knob'),fill=q('.fill'),badge=q('.badge');
let zoom=.5;
const segOf=z=>{for(let i=0;i<STOPS.length-1;i++)
  if(z>=STOPS[i].z&&z<=STOPS[i+1].z)return[STOPS[i],STOPS[i+1]];
 return z<STOPS[0].z?[STOPS[0],STOPS[0]]:[STOPS.at(-1),STOPS.at(-1)];};
const lerpLog=(z,a,b,va,vb)=>{const la=Math.log(a.z),lb=Math.log(b.z);
 return va+(vb-va)*(lb===la?0:(Math.log(z)-la)/(lb-la));};
const posOf=z=>{const[a,b]=segOf(z);return lerpLog(z,a,b,a.p,b.p);};
const scaleOf=z=>{const[a,b]=segOf(z);return lerpLog(z,a,b,a.s,b.s);};
const zoomOf=p=>{for(let i=0;i<STOPS.length-1;i++){const a=STOPS[i],b=STOPS[i+1];
  if(p>=a.p&&p<=b.p)return Math.exp(Math.log(a.z)+(Math.log(b.z)-Math.log(a.z))*(p-a.p)/(b.p-a.p));}
 return p<STOPS[0].p?STOPS[0].z:STOPS.at(-1).z;};
const fmt=z=>{const v=Math.round(z*100)/100;
 return (Number.isInteger(v)?v.toFixed(z<1?1:0):v.toFixed(2).replace(/0$/,''))+'x';};
const render=()=>{
 const p=posOf(zoom);
 knob.style.left=p+'%';fill.style.width=(p-12)+'%';
 img.style.transform=`scale(${scaleOf(zoom)})`;
 badge.textContent=fmt(zoom);
 qa('.zoom').forEach(b=>b.classList.toggle('on',Math.abs(+b.dataset.z-zoom)<.02));
};
const setZoom=(z,emitIt)=>{zoom=Math.max(.5,Math.min(5,z));render();
 if(emitIt)this.emit({value:fmt(zoom),label:'zoom'});};
render();
/* 分段快捷：点击吸附到锚点（带过渡动画） */
qa('.zoom').forEach(b=>this.on(b,'click',e=>{e.stopPropagation();setZoom(+b.dataset.z,true);}));
/* 连续变焦轮：拖动标尺任意处 / 旋钮 */
const dragTo=e=>{const r=ruler.getBoundingClientRect();
 setZoom(zoomOf(Math.max(12,Math.min(88,(e.clientX-r.left)/r.width*100))));};
this.on(ruler,'pointerdown',e=>{if(e.target.closest('.zoom'))return;
 ruler.setPointerCapture(e.pointerId);ruler.classList.add('dragging');frame.classList.add('dragging');dragTo(e);
 const mv=ev=>dragTo(ev),up=()=>{ruler.removeEventListener('pointermove',mv);ruler.removeEventListener('pointerup',up);
  ruler.classList.remove('dragging');frame.classList.remove('dragging');setZoom(zoom,true);};
 ruler.addEventListener('pointermove',mv);ruler.addEventListener('pointerup',up);});
/* 照片上横拖 / 滚轮也连续变焦 */
this.on(frame,'wheel',e=>{e.preventDefault();setZoom(zoom*Math.exp(-e.deltaY*.0016),true);},{passive:false});
this.on(frame,'pointerdown',e=>{frame.setPointerCapture(e.pointerId);frame.classList.add('dragging');
 let x=e.clientX;
 const mv=ev=>{setZoom(zoom*Math.exp((ev.clientX-x)*.006));x=ev.clientX;},
 up=()=>{frame.removeEventListener('pointermove',mv);frame.removeEventListener('pointerup',up);
  frame.classList.remove('dragging');setZoom(zoom,true);};
 frame.addEventListener('pointermove',mv);frame.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
