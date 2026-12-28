(() => {
  const tag='motion-pencil-palette';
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
.draw{position:absolute;left:50%;top:calc(34*var(--u));transform:translateX(-50%);width:calc(520*var(--u));height:calc(280*var(--u));border-radius:calc(22*var(--u));background:#fff;box-shadow:0 calc(20*var(--u)) calc(44*var(--u)) rgba(35,45,80,.16);touch-action:none;cursor:crosshair}
.palette{position:absolute;left:50%;bottom:calc(34*var(--u));transform:translateX(-50%);display:flex;gap:calc(12*var(--u));padding:calc(12*var(--u)) calc(16*var(--u));border-radius:99px;background:rgba(255,255,255,.85);backdrop-filter:blur(14px);box-shadow:0 calc(16*var(--u)) calc(36*var(--u)) rgba(35,45,80,.2)}
.palette button{width:calc(38*var(--u));height:calc(38*var(--u));border-radius:50%;border:calc(3*var(--u)) solid transparent;cursor:pointer;transition:transform .3s cubic-bezier(.3,1.6,.4,1)}
.palette button.on{border-color:#fff;transform:scale(1.22);box-shadow:0 6px 18px rgba(0,0,0,.25)}</style><div class="stage"><canvas class="draw" width="1040" height="560"></canvas>
<div class="palette"></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const canvas=q('.draw'),ctx=canvas.getContext('2d');
ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=9;
let color='#0a84ff';
const colors=['#18191e','#ff3b30','#ff9500','#34c759','#0a84ff','#af52de'];
const pal=q('.palette');
colors.forEach((c,i)=>{const b=document.createElement('button');b.style.background=c;
 if(i===4)b.classList.add('on');pal.appendChild(b);
 this.on(b,'click',()=>{color=c;qa('.palette button').forEach(x=>x.classList.toggle('on',x===b));
  this.emit({value:c,label:'ink'});});});
let drawing=false;
const pos=e=>{const r=canvas.getBoundingClientRect();
 return [(e.clientX-r.left)/r.width*1040,(e.clientY-r.top)/r.height*560];};
this.on(canvas,'pointerdown',e=>{canvas.setPointerCapture(e.pointerId);drawing=true;
 const [x,y]=pos(e);ctx.strokeStyle=color;ctx.beginPath();ctx.moveTo(x,y);});
this.on(canvas,'pointermove',e=>{if(!drawing)return;const [x,y]=pos(e);
 ctx.lineTo(x,y);ctx.stroke();});
this.on(canvas,'pointerup',()=>drawing=false);

    }
  }
  customElements.define(tag,El);
})();
