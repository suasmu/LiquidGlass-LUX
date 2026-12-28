(() => {
  const tag='motion-horizon-dial';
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
.dial{position:absolute;left:50%;top:50%;transform:translate(-50%,-54%);width:calc(300*var(--u));height:calc(300*var(--u));border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#e6eaf2);box-shadow:0 calc(24*var(--u)) calc(48*var(--u)) rgba(35,45,80,.2),inset 0 0 0 calc(10*var(--u)) rgba(255,255,255,.7);overflow:hidden;cursor:grab;touch-action:none}
.horizon{position:absolute;left:-30%;right:-30%;top:50%;height:50%;background:linear-gradient(180deg,#8fd0ff,#2f8fe8);transform-origin:50% 0;transition:transform .5s cubic-bezier(.3,1.4,.4,1)}
.horizon i{position:absolute;left:0;right:0;top:0;height:calc(3*var(--u));background:#fff}
.needle{position:absolute;left:50%;top:calc(18*var(--u));width:calc(4*var(--u));height:calc(34*var(--u));margin-left:calc(-2*var(--u));background:#ff9500;border-radius:99px}
.hub{position:absolute;left:50%;top:50%;width:calc(22*var(--u));height:calc(22*var(--u));transform:translate(-50%,-50%);border-radius:50%;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.25)}
.deg{position:absolute;left:50%;bottom:calc(34*var(--u));transform:translateX(-50%);font-size:calc(26*var(--u));font-weight:750}
.tip{position:absolute;left:50%;bottom:calc(28*var(--u));transform:translateX(-50%);white-space:nowrap}</style><div class="stage"><div class="dial"><div class="horizon"><i></i></div><div class="needle"></div><div class="hub"></div>
${''}<span class="deg">0°</span></div><div class="lab tip">Drag to tilt · release near level to snap</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const dial=q('.dial'),hor=q('.horizon'),deg=q('.deg');let angle=0;
const set=a=>{angle=a;hor.style.transform=`rotate(${-a}deg)`;deg.textContent=Math.round(a)+'°';deg.style.color=Math.abs(a)<1?'#34c759':'#18191e';};
this.on(dial,'pointerdown',e=>{dial.setPointerCapture(e.pointerId);hor.style.transition='none';
 const r=dial.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 const mv=ev=>set(Math.max(-45,Math.min(45,(Math.atan2(ev.clientY-cy,ev.clientX-cx)*180/Math.PI+90+540)%360-180)));
 const up=()=>{dial.removeEventListener('pointermove',mv);dial.removeEventListener('pointerup',up);
  hor.style.transition='';if(Math.abs(angle)<7)set(0);this.emit({value:Math.round(angle),label:deg.textContent});};
 dial.addEventListener('pointermove',mv);dial.addEventListener('pointerup',up);mv(e);});

    }
  }
  customElements.define(tag,El);
})();
