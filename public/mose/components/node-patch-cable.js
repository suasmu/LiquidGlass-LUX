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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#1d1d1f;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#ffffff;overflow:hidden;user-select:none}
.seg{position:relative;display:flex;background:rgba(150,155,175,.16);border-radius:99px;padding:calc(4*var(--u))}
.seg .ind{position:absolute;top:calc(4*var(--u));bottom:calc(4*var(--u));background:#fff;border-radius:99px;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.16);transition:left .5s cubic-bezier(.3,1.25,.35,1),width .5s cubic-bezier(.3,1.25,.35,1)}
.seg button{position:relative;z-index:1;border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:550;color:#8a8f9e;padding:calc(9*var(--u)) calc(20*var(--u));border-radius:99px;cursor:pointer;transition:color .3s}

.wires{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .3s}
.stage.connected .wires{opacity:1}
.cable{transition:stroke-dashoffset .65s cubic-bezier(.3,1,.35,1)}
.node{position:absolute;height:calc(72*var(--u));padding:calc(15*var(--u)) calc(17*var(--u));border-radius:calc(16*var(--u));background:rgba(255,255,255,.85);border:1px solid rgba(230,233,240,.9);box-shadow:0 calc(13*var(--u)) calc(32*var(--u)) rgba(35,45,80,.14),inset 0 1px 0 #fff;cursor:grab;touch-action:none;transition:background .45s,box-shadow .45s}
.node:active{cursor:grabbing}
.src{width:calc(132*var(--u))}.dst{width:calc(138*var(--u))}
.stage.connected .dst{background:linear-gradient(150deg,#eefaf1,#dff5e6);box-shadow:0 calc(14*var(--u)) calc(36*var(--u)) rgba(52,199,89,.3),inset 0 0 0 1px rgba(52,199,89,.35)}
.node b{font-size:calc(14.5*var(--u));margin-left:calc(7*var(--u));font-weight:650;vertical-align:middle}
.dot{display:inline-block;width:calc(9*var(--u));height:calc(9*var(--u));border-radius:50%;vertical-align:middle;transition:background .4s}
.blue{background:#0a84ff}.gray{background:#c2c2cc}
.stage.connected .dst .dot{background:#34c759}
.line{display:block;height:calc(6*var(--u));border-radius:99px;background:#cfe5fb;margin-top:calc(12*var(--u));width:78%}
.bar2{display:block;height:calc(6*var(--u));border-radius:99px;background:#e3e3e9;margin-top:calc(12*var(--u));overflow:hidden}
.bar2 i{display:block;height:100%;width:32%;background:#c2c2cc;border-radius:99px;transition:background .4s}
.stage.connected .bar2 i{background:#4cd97b}
.port{position:absolute;top:50%;width:calc(12*var(--u));height:calc(12*var(--u));border-radius:50%;transform:translateY(-50%);cursor:pointer;z-index:2}
.out{right:calc(-6*var(--u));background:#0a84ff;border:calc(2.5*var(--u)) solid #fff;box-shadow:0 calc(3*var(--u)) calc(9*var(--u)) rgba(10,132,255,.45)}
.in{left:calc(-6*var(--u));background:#fff;border:calc(2.5*var(--u)) solid #c2c2cc;transition:border-color .4s}
.stage.connected .in{border-color:#34c759}
</style><div class="stage"><svg class="wires" viewBox="0 0 680 400"><defs><linearGradient id="grad"><stop offset="0" stop-color="#0a84ff"/><stop offset="1" stop-color="#34c759"/></linearGradient></defs><path class="cable" fill="none" stroke="url(#grad)" stroke-width="3.5" stroke-linecap="round"/><circle class="ring" r="7" fill="#fff" stroke="#34c759" stroke-width="3"/><circle class="pulse" r="4" fill="#fff" stroke="#0a84ff" stroke-width="2.5"/></svg>
<div class="node src"><i class="dot blue"></i><b>Source</b><span class="line"></span><i class="port out"></i></div>
<div class="node dst"><i class="dot gray"></i><b>Render</b><span class="bar2"><i></i></span><i class="port in"></i></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const stage=q('.stage'),src=q('.src'),dst=q('.dst'),cable=q('.cable'),pulse=q('.pulse'),ring=q('.ring'),fill=q('.bar2 i');
let pos={src:[122,128],dst:[406,166]},connected=false,suppressClick=false;
const draw=()=>{const u=stage.clientWidth/680;
 src.style.left=pos.src[0]*u+'px';src.style.top=pos.src[1]*u+'px';
 dst.style.left=pos.dst[0]*u+'px';dst.style.top=pos.dst[1]*u+'px';
 const x1=pos.src[0]+132,y1=pos.src[1]+34,x2=pos.dst[0],y2=pos.dst[1]+34,dx=Math.max(40,Math.abs(x2-x1)/2);
 cable.setAttribute('d','M'+x1+' '+y1+' C '+(x1+dx)+' '+y1+', '+(x2-dx)+' '+y2+', '+x2+' '+y2);
 const rp=cable.getPointAtLength(Math.max(0,cable.getTotalLength()-14));
 ring.setAttribute('cx',rp.x);ring.setAttribute('cy',rp.y);};
draw();
let t=0;const loop=()=>{if(!connected)return;t=(t+0.007)%1;const L=cable.getTotalLength(),p=cable.getPointAtLength(L*t);
 pulse.setAttribute('cx',p.x);pulse.setAttribute('cy',p.y);
 fill.style.width=(30+t*66)+'%';this._raf=requestAnimationFrame(loop);};
this._cl.push(()=>cancelAnimationFrame(this._raf));
const toggle=()=>{if(suppressClick)return;connected=!connected;
 stage.classList.toggle('connected',connected);
 if(connected){const L=cable.getTotalLength();cable.style.strokeDasharray=L;cable.style.strokeDashoffset=L;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{cable.style.strokeDashoffset=0;}));
  setTimeout(()=>{cable.style.strokeDasharray='none';cable.style.strokeDashoffset=0;},700);
  loop();}else{cancelAnimationFrame(this._raf);fill.style.width='32%';}
 this.emit({value:connected?1:0,label:connected?'connected':'disconnected'});};
[src,dst,...qa('.port')].forEach(el=>this.on(el,'click',toggle));
[['src',src],['dst',dst]].forEach(([k,el])=>{
 this.on(el,'pointerdown',e=>{el.setPointerCapture(e.pointerId);const u=stage.clientWidth/680,sx=e.clientX/u-pos[k][0],sy=e.clientY/u-pos[k][1],ox=e.clientX,oy=e.clientY;
  const mv=ev=>{if(Math.hypot(ev.clientX-ox,ev.clientY-oy)>6)suppressClick=true;pos[k]=[Math.max(16,Math.min(520,ev.clientX/u-sx)),Math.max(24,Math.min(308,ev.clientY/u-sy))];draw();};
  const up=()=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);setTimeout(()=>suppressClick=false,0);this.emit({value:k,label:pos[k].map(Math.round).join(',')});};
  el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);});
});

    }
  }
  customElements.define(tag,El);
})();
