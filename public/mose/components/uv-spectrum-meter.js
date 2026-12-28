(() => {
  const tag='motion-uv-spectrum-meter';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:radial-gradient(60% 70% at 50% 45%,#fff,#fbfbfd 70%,#f6f7fa);overflow:hidden;user-select:none}
.w{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}
.card{background:#fff;border:1px solid rgba(20,30,60,.05);box-shadow:0 calc(24*var(--u)) calc(50*var(--u)) rgba(70,100,180,.16),0 calc(4*var(--u)) calc(14*var(--u)) rgba(70,100,180,.08);border-radius:calc(24*var(--u))}
button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
.pill{display:inline-flex;align-items:center;gap:calc(6*var(--u));padding:calc(8*var(--u)) calc(16*var(--u));border-radius:99px;font-size:calc(14*var(--u));font-weight:600;color:#5b6070;background:#fff;box-shadow:0 calc(6*var(--u)) calc(18*var(--u)) rgba(70,100,180,.12);transition:all .3s cubic-bezier(.3,1.4,.4,1)}
.pill.on{color:#0a6cff;box-shadow:0 0 0 calc(1.5*var(--u)) #7db8ff,0 calc(8*var(--u)) calc(20*var(--u)) rgba(10,108,255,.18)}
.pill:active{transform:scale(.94)}

.cardu{width:calc(380*var(--u));padding:calc(26*var(--u)) calc(30*var(--u)) calc(22*var(--u));border-radius:calc(26*var(--u))}
.top{display:flex;align-items:center;gap:calc(8*var(--u));color:#8a8f9d;font-size:calc(13*var(--u));font-weight:600}
.top b{color:#18191e;font-size:calc(17*var(--u))}
.spec{position:relative;height:calc(13*var(--u));border-radius:99px;margin:calc(26*var(--u)) 0 calc(12*var(--u));background:linear-gradient(90deg,#30d158,#a6e22e 22%,#ffd60a 40%,#ff9500 58%,#ff3b30 78%,#bf5af2);touch-action:none;cursor:ew-resize}
.knob{position:absolute;top:50%;width:calc(34*var(--u));height:calc(34*var(--u));border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff6a0,#ffd60a);border:calc(3*var(--u)) solid #fff;transform:translate(-50%,-50%);box-shadow:0 calc(8*var(--u)) calc(20*var(--u)) rgba(220,170,0,.4)}
.scale{display:flex;justify-content:space-between;color:#9aa0ae;font-size:calc(12*var(--u));font-weight:650}
</style><div class="stage"><div class="w card cardu"><div class="top"><span>☀️</span><b class="v">2</b><span class="note">No Protection Needed</span></div>
<div class="spec"><div class="knob"></div></div><div class="scale"><span>0</span><span>3</span><span>6</span><span>8</span><span>11+</span></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const spec=q('.spec'),knob=q('.knob');
const notes=[[2,'No Protection Needed'],[5,'Protection Advised'],[7,'Protection Needed'],[10,'Extra Protection'],[99,'Avoid Sun']];
const set=v=>{v=Math.max(0,Math.min(11,v));knob.style.left=(v/11*100)+'%';
 q('.v').textContent=Math.round(v);q('.note').textContent=notes.find(n=>v<=n[0])[1];return v;};
set(2);
const drag=e=>{const r=spec.getBoundingClientRect();return set((e.clientX-r.left)/r.width*11);};
this.on(spec,'pointerdown',e=>{spec.setPointerCapture(e.pointerId);let v=drag(e);
 const mv=ev=>v=drag(ev),up=()=>{spec.removeEventListener('pointermove',mv);spec.removeEventListener('pointerup',up);
  this.emit({value:Math.round(v),label:q('.note').textContent});};
 spec.addEventListener('pointermove',mv);spec.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
