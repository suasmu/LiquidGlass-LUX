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

.wires{position:absolute;inset:0;width:100%;height:100%}
.node{position:absolute;padding:calc(15*var(--u)) calc(17*var(--u));border-radius:calc(17*var(--u));background:rgba(255,255,255,.92);box-shadow:0 calc(14*var(--u)) calc(34*var(--u)) rgba(35,45,80,.15),inset 0 1px 0 #fff;cursor:grab;touch-action:none}
.node:active{cursor:grabbing}
.src{width:calc(148*var(--u))}.dst{width:calc(162*var(--u));background:rgba(226,248,233,.94)}
.node b{font-size:calc(16*var(--u));margin-left:calc(8*var(--u));font-weight:650}
.dot{display:inline-block;width:calc(10*var(--u));height:calc(10*var(--u));border-radius:50%}
.blue{background:#0a84ff}.green{background:#2fbf5a}
.line{display:block;height:calc(7*var(--u));border-radius:99px;background:#dbe7f5;margin-top:calc(13*var(--u));width:76%}
.bar2{display:block;height:calc(8*var(--u));border-radius:99px;background:#c9ecd6;margin-top:calc(13*var(--u));overflow:hidden}
.bar2 i{display:block;height:100%;width:32%;background:#34c759;border-radius:99px}
.port{position:absolute;top:50%;width:calc(11*var(--u));height:calc(11*var(--u));border-radius:50%;background:#fff;transform:translateY(-50%)}
.out{right:calc(-5*var(--u));border:calc(3*var(--u)) solid #0a84ff}
.in{left:calc(-5*var(--u));border:calc(3*var(--u)) solid #34c759}
</style><div class="stage"><svg class="wires" viewBox="0 0 680 400"><defs><linearGradient id="grad"><stop offset="0" stop-color="#0a84ff"/><stop offset="1" stop-color="#34c759"/></linearGradient></defs><path class="cable" fill="none" stroke="url(#grad)" stroke-width="4" stroke-linecap="round"/><circle class="ring" r="8" fill="#fff" stroke="#34c759" stroke-width="3"/><circle class="pulse" r="4" fill="#fff" stroke="#0a84ff" stroke-width="2.5"/></svg>
<div class="node src"><i class="dot blue"></i><b>Source</b><span class="line"></span><i class="port out"></i></div>
<div class="node dst"><i class="dot green"></i><b>Render</b><span class="bar2"><i></i></span><i class="port in"></i></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const stage=q('.stage'),src=q('.src'),dst=q('.dst'),cable=q('.cable'),pulse=q('.pulse'),ring=q('.ring'),fill=q('.bar2 i');
let pos={src:[158,150],dst:[402,184]};
const draw=()=>{const u=stage.clientWidth/680;
 src.style.left=pos.src[0]*u+'px';src.style.top=pos.src[1]*u+'px';
 dst.style.left=pos.dst[0]*u+'px';dst.style.top=pos.dst[1]*u+'px';
 const x1=pos.src[0]+148,y1=pos.src[1]+38,x2=pos.dst[0],y2=pos.dst[1]+38,dx=Math.max(44,Math.abs(x2-x1)/2);
 cable.setAttribute('d','M'+x1+' '+y1+' C '+(x1+dx)+' '+y1+', '+(x2-dx)+' '+y2+', '+x2+' '+y2);
 const rp=cable.getPointAtLength(Math.max(0,cable.getTotalLength()-16));
 ring.setAttribute('cx',rp.x);ring.setAttribute('cy',rp.y);};
draw();
let t=0;const loop=()=>{t=(t+0.006)%1;const L=cable.getTotalLength(),p=cable.getPointAtLength(L*t);
 pulse.setAttribute('cx',p.x);pulse.setAttribute('cy',p.y);
 fill.style.width=(28+t*62)+'%';this._raf=requestAnimationFrame(loop);};
loop();this._cl.push(()=>cancelAnimationFrame(this._raf));
[['src',src],['dst',dst]].forEach(([k,el])=>{
 this.on(el,'pointerdown',e=>{el.setPointerCapture(e.pointerId);const u=stage.clientWidth/680,sx=e.clientX/u-pos[k][0],sy=e.clientY/u-pos[k][1];
  const mv=ev=>{pos[k]=[Math.max(16,Math.min(500,ev.clientX/u-sx)),Math.max(24,Math.min(300,ev.clientY/u-sy))];draw();};
  const up=()=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);this.emit({value:k,label:pos[k].map(Math.round).join(',')});};
  el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);});
});

    }
  }
  customElements.define(tag,El);
})();
