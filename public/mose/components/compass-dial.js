(() => {
  const tag='motion-compass-dial';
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
.compass{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(310*var(--u));height:calc(310*var(--u));border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#e8ecf4);box-shadow:0 calc(26*var(--u)) calc(54*var(--u)) rgba(35,45,80,.22);touch-action:none;cursor:grab}
.rose{position:absolute;inset:0;transition:transform .5s cubic-bezier(.3,1.3,.4,1)}
.rose i{position:absolute;left:50%;top:calc(16*var(--u));transform:translateX(-50%);font-style:normal;font-weight:780;font-size:calc(19*var(--u))}
.rose i.n{color:#ff3b30}
.pin2{position:absolute;left:50%;top:calc(8*var(--u));transform:translateX(-50%);width:0;height:0;border-left:calc(9*var(--u)) solid transparent;border-right:calc(9*var(--u)) solid transparent;border-top:calc(16*var(--u)) solid #ff3b30;z-index:2}
.read4{position:absolute;inset:0;display:grid;place-content:center;text-align:center}
.read4 b{font-size:calc(44*var(--u))}.read4 span{color:#7a7f8e;font-weight:700;letter-spacing:.14em}</style><div class="stage"><div class="compass"><div class="rose"></div><div class="pin2"></div><div class="read4"><b>42°</b><span>NE</span></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const rose=q('.rose');['N','E','S','W'].forEach((d,i)=>{const el=document.createElement('i');
 el.textContent=d;if(d==='N')el.className='n';
 el.style.transform=`translateX(-50%) rotate(${i*90}deg)`;
 el.style.transformOrigin=`50% calc(139*var(--u))`;rose.appendChild(el);});
let heading=42;const read=q('.read4 b'),dir=q('.read4 span');
const dirs=['N','NE','E','SE','S','SW','W','NW'];
const set=h=>{heading=((h%360)+360)%360;rose.style.transform=`rotate(${-heading}deg)`;
 read.textContent=Math.round(heading)+'°';dir.textContent=dirs[Math.round(heading/45)%8];};
set(42);
const comp=q('.compass');
this.on(comp,'pointerdown',e=>{comp.setPointerCapture(e.pointerId);rose.style.transition='none';
 const r=comp.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 const mv=ev=>set(Math.atan2(ev.clientX-cx,-(ev.clientY-cy))*180/Math.PI);
 const up=()=>{comp.removeEventListener('pointermove',mv);comp.removeEventListener('pointerup',up);
  rose.style.transition='';this.emit({value:Math.round(heading),label:dir.textContent});};
 comp.addEventListener('pointermove',mv);comp.addEventListener('pointerup',up);mv(e);});

    }
  }
  customElements.define(tag,El);
})();
