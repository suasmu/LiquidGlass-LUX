(() => {
  const tag='motion-node-patch-cable';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:linear-gradient(180deg,#f4f4f8,#eeeef4);overflow:hidden;user-select:none}
.seg{display:flex;background:rgba(150,155,175,.22);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(15*var(--u));font-weight:550;color:#5a5f6e;padding:calc(9*var(--u)) calc(21*var(--u));border-radius:99px;cursor:pointer;transition:all .35s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.18)}

.wires{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .35s}
.stage.connected .wires{opacity:1}
.cable{transition:stroke-dashoffset .7s cubic-bezier(.3,1,.35,1)}
.node{position:absolute;height:calc(98*var(--u));padding:calc(21*var(--u)) calc(23*var(--u));border-radius:calc(20*var(--u));background:rgba(255,255,255,.78);backdrop-filter:blur(calc(14*var(--u))) saturate(1.4);border:1px solid rgba(255,255,255,.9);box-shadow:0 calc(16*var(--u)) calc(38*var(--u)) rgba(35,45,80,.15),inset 0 1px 0 #fff;cursor:grab;touch-action:none}
.node:active{cursor:grabbing}
.src{width:calc(196*var(--u))}.dst{width:calc(204*var(--u))}
.node b{font-size:calc(20*var(--u));margin-left:calc(9*var(--u));font-weight:650;vertical-align:middle}
.dot{display:inline-block;width:calc(11*var(--u));height:calc(11*var(--u));border-radius:50%;vertical-align:middle}
.blue{background:#0a84ff}.gray{background:#aeaeb8}
.line{display:block;height:calc(8*var(--u));border-radius:99px;background:#dbe7f5;margin-top:calc(16*var(--u));width:76%}
.bar2{display:block;height:calc(8*var(--u));border-radius:99px;background:#e3e3e9;margin-top:calc(16*var(--u));overflow:hidden}
.bar2 i{display:block;height:100%;width:32%;background:#aeaeb8;border-radius:99px}
.port{position:absolute;top:50%;width:calc(15*var(--u));height:calc(15*var(--u));border-radius:50%;transform:translateY(-50%);cursor:pointer;z-index:2}
.out{right:calc(-7.5*var(--u));background:#0a84ff;border:calc(2.5*var(--u)) solid #fff;box-shadow:0 calc(3*var(--u)) calc(9*var(--u)) rgba(10,132,255,.45)}
.in{left:calc(-7.5*var(--u));background:rgba(255,255,255,.65);border:calc(3*var(--u)) solid #aeaeb8}
</style><div class="stage"><svg class="wires" viewBox="0 0 680 400"><defs><linearGradient id="grad"><stop offset="0" stop-color="#0a84ff"/><stop offset="1" stop-color="#aeaeb8"/></linearGradient></defs><path class="cable" fill="none" stroke="url(#grad)" stroke-width="4" stroke-linecap="round"/><circle class="ring" r="8" fill="#fff" stroke="#aeaeb8" stroke-width="3"/><circle class="pulse" r="4" fill="#fff" stroke="#0a84ff" stroke-width="2.5"/></svg>
<div class="node src"><i class="dot blue"></i><b>Source</b><span class="line"></span><i class="port out"></i></div>
<div class="node dst"><i class="dot gray"></i><b>Render</b><span class="bar2"><i></i></span><i class="port in"></i></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const stage=q('.stage'),src=q('.src'),dst=q('.dst'),cable=q('.cable'),pulse=q('.pulse'),ring=q('.ring'),fill=q('.bar2 i');
let pos={src:[64,142],dst:[416,176]},connected=false,suppressClick=false;
const draw=()=>{const u=stage.clientWidth/680;
 src.style.left=pos.src[0]*u+'px';src.style.top=pos.src[1]*u+'px';
 dst.style.left=pos.dst[0]*u+'px';dst.style.top=pos.dst[1]*u+'px';
 const x1=pos.src[0]+196,y1=pos.src[1]+49,x2=pos.dst[0],y2=pos.dst[1]+49,dx=Math.max(44,Math.abs(x2-x1)/2);
 cable.setAttribute('d','M'+x1+' '+y1+' C '+(x1+dx)+' '+y1+', '+(x2-dx)+' '+y2+', '+x2+' '+y2);
 const rp=cable.getPointAtLength(Math.max(0,cable.getTotalLength()-16));
 ring.setAttribute('cx',rp.x);ring.setAttribute('cy',rp.y);};
draw();
let t=0;const loop=()=>{if(!connected)return;t=(t+0.006)%1;const L=cable.getTotalLength(),p=cable.getPointAtLength(L*t);
 pulse.setAttribute('cx',p.x);pulse.setAttribute('cy',p.y);
 fill.style.width=(28+t*62)+'%';this._raf=requestAnimationFrame(loop);};
this._cl.push(()=>cancelAnimationFrame(this._raf));
const connect=()=>{if(connected||suppressClick)return;connected=true;stage.classList.add('connected');
 const L=cable.getTotalLength();cable.style.strokeDasharray=L;cable.style.strokeDashoffset=L;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{cable.style.strokeDashoffset=0;}));
 setTimeout(()=>{cable.style.strokeDasharray='none';cable.style.strokeDashoffset=0;},760);
 loop();this.emit({value:1,label:'connected'});};
[src,dst,...qa('.port')].forEach(el=>this.on(el,'click',connect));
[['src',src],['dst',dst]].forEach(([k,el])=>{
 this.on(el,'pointerdown',e=>{el.setPointerCapture(e.pointerId);const u=stage.clientWidth/680,sx=e.clientX/u-pos[k][0],sy=e.clientY/u-pos[k][1],ox=e.clientX,oy=e.clientY;
  const mv=ev=>{if(Math.hypot(ev.clientX-ox,ev.clientY-oy)>6)suppressClick=true;pos[k]=[Math.max(16,Math.min(460,ev.clientX/u-sx)),Math.max(24,Math.min(282,ev.clientY/u-sy))];draw();};
  const up=()=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);setTimeout(()=>suppressClick=false,0);this.emit({value:k,label:pos[k].map(Math.round).join(',')});};
  el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);});
});

    }
  }
  customElements.define(tag,El);
})();
