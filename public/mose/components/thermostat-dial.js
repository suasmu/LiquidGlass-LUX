(() => {
  const tag='motion-thermostat-dial';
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

.wrapt{display:flex;align-items:center;gap:calc(22*var(--u))}
.pm{width:calc(48*var(--u));height:calc(48*var(--u));border-radius:50%;background:#fff;font-size:calc(24*var(--u));font-weight:600;color:#3c4150;box-shadow:0 calc(12*var(--u)) calc(28*var(--u)) rgba(70,100,180,.16);transition:transform .2s}
.pm:active{transform:scale(.9)}
.cth{width:calc(330*var(--u));padding:calc(24*var(--u)) calc(30*var(--u)) calc(22*var(--u));text-align:center;border-radius:calc(28*var(--u))}
.mode{color:#0a84ff;font-size:calc(14*var(--u));font-weight:700}
.temp{font-size:calc(72*var(--u));font-weight:750;letter-spacing:-.03em;line-height:1.12}
.temp sup{font-size:calc(30*var(--u));color:#0a84ff}
.slider{position:relative;height:calc(5*var(--u));border-radius:99px;background:#e6ebf5;margin:calc(10*var(--u)) calc(38*var(--u)) calc(22*var(--u));touch-action:none;cursor:ew-resize}
.fill{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:#0a84ff}
.sknob{position:absolute;top:50%;width:calc(17*var(--u));height:calc(17*var(--u));border-radius:50%;background:#0a84ff;border:calc(3*var(--u)) solid #fff;transform:translate(-50%,-50%);box-shadow:0 calc(4*var(--u)) calc(12*var(--u)) rgba(10,132,255,.45)}
.seg{display:flex;background:#f1f4fa;border-radius:99px;padding:calc(4*var(--u))}
.seg button{flex:1;padding:calc(9*var(--u)) 0;border-radius:99px;font-size:calc(14*var(--u));font-weight:650;color:#8a8f9d;transition:all .3s}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 calc(5*var(--u)) calc(14*var(--u)) rgba(70,100,180,.18)}
</style><div class="stage"><div class="w wrapt"><button class="pm" data-d="-1">−</button>
<div class="card cth"><div class="mode">❄ Cool · <span class="mt">22°</span></div><div class="temp"><span class="tv">22</span><sup>°</sup></div>
<div class="slider"><div class="fill"></div><div class="sknob"></div></div>
<div class="seg"><button class="on" data-m="Cool">Cool</button><button data-m="Heat">Heat</button><button data-m="Auto">Auto</button></div></div>
<button class="pm" data-d="1">+</button></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

let temp=22,mode='Cool';const slider=q('.slider');
const cols={Cool:'#0a84ff',Heat:'#ff6a3d',Auto:'#30b158'},icons={Cool:'❄',Heat:'☀',Auto:'◐'};
const render=()=>{q('.tv').textContent=temp;q('.mt').textContent=temp+'°';
 const p=(temp-16)/14*100;q('.fill').style.width=p+'%';q('.sknob').style.left=p+'%';
 q('.fill').style.background=cols[mode];q('.sknob').style.background=cols[mode];
 q('.mode').style.color=cols[mode];q('.mode').firstChild.textContent=icons[mode]+' '+mode+' · ';
 q('.temp sup').style.color=cols[mode];};
render();
qa('.pm').forEach(b=>this.on(b,'click',()=>{temp=Math.max(16,Math.min(30,temp+ +b.dataset.d));render();
 this.emit({value:temp,label:mode});}));
qa('.seg button').forEach(b=>this.on(b,'click',()=>{mode=b.dataset.m;
 qa('.seg button').forEach(x=>x.classList.toggle('on',x===b));render();
 this.emit({value:temp,label:mode});}));
const drag=e=>{const r=slider.getBoundingClientRect();
 temp=Math.round(16+Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*14);render();};
this.on(slider,'pointerdown',e=>{slider.setPointerCapture(e.pointerId);drag(e);
 const mv=ev=>drag(ev),up=()=>{slider.removeEventListener('pointermove',mv);slider.removeEventListener('pointerup',up);
  this.emit({value:temp,label:mode});};
 slider.addEventListener('pointermove',mv);slider.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
