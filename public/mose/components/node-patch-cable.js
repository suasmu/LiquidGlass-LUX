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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:linear-gradient(180deg,#f5f6fa,#eceef4);overflow:hidden;user-select:none}
.card{position:absolute;background:rgba(255,255,255,.82);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.9);box-shadow:0 calc(18*var(--u)) calc(40*var(--u)) rgba(35,40,70,.14),inset 0 1px 0 #fff;border-radius:calc(22*var(--u))}
.btn{border:0;cursor:pointer;font:inherit;font-weight:600;background:#18191e;color:#fff;border-radius:99px;padding:calc(10*var(--u)) calc(20*var(--u));font-size:calc(15*var(--u));transition:transform .18s}
.btn:active{transform:scale(.95)}
.seg{display:flex;background:rgba(120,125,145,.16);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:550;color:#555a68;padding:calc(8*var(--u)) calc(18*var(--u));border-radius:99px;cursor:pointer;transition:all .3s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 2px 10px rgba(30,35,60,.16)}
input[type=range]{-webkit-appearance:none;width:100%;height:calc(8*var(--u));border-radius:99px;background:rgba(120,125,145,.25);outline:none}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:calc(30*var(--u));height:calc(30*var(--u));border-radius:50%;background:rgba(255,255,255,.92);border:1px solid rgba(0,0,0,.06);box-shadow:0 3px 12px rgba(30,35,60,.25),inset 0 1px 0 #fff;cursor:grab}
.lab{font-size:calc(13*var(--u));color:#7a7f8e;font-weight:550;letter-spacing:.04em}
.big{font-size:calc(44*var(--u));font-weight:750;letter-spacing:-.02em}
.wires{position:absolute;inset:0;width:100%;height:100%}
.node{position:absolute;width:calc(172*var(--u));padding:calc(16*var(--u)) calc(18*var(--u));border-radius:calc(20*var(--u));background:rgba(255,255,255,.88);backdrop-filter:blur(12px);box-shadow:0 calc(16*var(--u)) calc(36*var(--u)) rgba(35,45,80,.16),inset 0 1px 0 #fff;cursor:grab;touch-action:none}
.node:active{cursor:grabbing}.src{left:calc(90*var(--u));top:calc(150*var(--u))}.dst{left:calc(440*var(--u));top:calc(190*var(--u));background:rgba(225,248,232,.9)}
.node b{font-size:calc(17*var(--u));margin-left:calc(8*var(--u))}
.dot{display:inline-block;width:calc(11*var(--u));height:calc(11*var(--u));border-radius:50%}.blue{background:#0a84ff}.green{background:#34c759}
.line{display:block;height:calc(8*var(--u));border-radius:99px;background:#dbe7f5;margin-top:calc(14*var(--u));width:78%}
.bar2{display:block;height:calc(10*var(--u));border-radius:99px;background:#cdeeda;margin-top:calc(14*var(--u));overflow:hidden}
.bar2 i{display:block;height:100%;width:30%;background:#34c759;border-radius:99px;transition:width .5s}
.port{position:absolute;top:50%;width:calc(18*var(--u));height:calc(18*var(--u));margin-top:calc(-9*var(--u));border-radius:50%;background:#fff;border:calc(4*var(--u)) solid #34c759}
.out{right:calc(-10*var(--u));border-color:#0a84ff}.in{left:calc(-10*var(--u))}</style><div class="stage"><svg class="wires" viewBox="0 0 680 400"><path class="cable" fill="none" stroke="url(#grad)" stroke-width="5" stroke-linecap="round"/><defs><linearGradient id="grad"><stop offset="0" stop-color="#0a84ff"/><stop offset="1" stop-color="#34c759"/></linearGradient></defs><circle class="pulse" r="7" fill="#fff" stroke="#34c759" stroke-width="3"/></svg>
<div class="node src"><i class="dot blue"></i><b>Source</b><span class="line"></span><i class="port out"></i></div>
<div class="node dst"><i class="dot green"></i><b>Render</b><span class="bar2"><i></i></span><i class="port in"></i></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const stage=q('.stage'),src=q('.src'),dst=q('.dst'),cable=q('.cable'),pulse=q('.pulse'),fill=q('.bar2 i');
let pos={src:[70,145],dst:[438,195]};
const draw=()=>{const u=stage.clientWidth/680;
 src.style.left=pos.src[0]*u+'px';src.style.top=pos.src[1]*u+'px';
 dst.style.left=pos.dst[0]*u+'px';dst.style.top=pos.dst[1]*u+'px';
 const x1=pos.src[0]+172,y1=pos.src[1]+34,x2=pos.dst[0],y2=pos.dst[1]+34,dx=Math.max(60,Math.abs(x2-x1)/2);
 cable.setAttribute('d',`M${x1} ${y1} C ${x1+dx} ${y1}, ${x2-dx} ${y2}, ${x2} ${y2}`);};
draw();
let t=0;const loop=()=>{t=(t+0.008)%1;const L=cable.getTotalLength(),p=cable.getPointAtLength(L*t);
 pulse.setAttribute('cx',p.x);pulse.setAttribute('cy',p.y);
 fill.style.width=(25+t*70)+'%';this._raf=requestAnimationFrame(loop);};
loop();this._cl.push(()=>cancelAnimationFrame(this._raf));
[['src',src],['dst',dst]].forEach(([k,el])=>{
 this.on(el,'pointerdown',e=>{el.setPointerCapture(e.pointerId);const u=stage.clientWidth/680,sx=e.clientX/u-pos[k][0],sy=e.clientY/u-pos[k][1];
  const mv=ev=>{pos[k]=[Math.max(10,Math.min(520,ev.clientX/u-sx)),Math.max(20,Math.min(300,ev.clientY/u-sy))];draw();};
  const up=()=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);this.emit({value:k,label:pos[k].join(',')});};
  el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);});
});

    }
  }
  customElements.define(tag,El);
})();
