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

.stage{background:radial-gradient(55% 65% at 50% 46%,#fff,#fbfbfd 75%,#f4f6fa)}
.card{background:linear-gradient(165deg,rgba(255,255,255,.97),rgba(242,246,253,.93));border:1px solid rgba(255,255,255,.9);
 box-shadow:0 calc(28*var(--u)) calc(56*var(--u)) rgba(90,120,190,.2),0 calc(4*var(--u)) calc(14*var(--u)) rgba(90,120,190,.1),inset 0 1px 0 #fff,inset 0 calc(-12*var(--u)) calc(24*var(--u)) rgba(180,205,245,.2)}
.wrapth{}
.cth{width:calc(392*var(--u));padding:calc(22*var(--u)) calc(30*var(--u)) calc(24*var(--u));text-align:center;border-radius:calc(30*var(--u))}
.mode{color:#0a74e8;font-size:calc(15*var(--u));font-weight:700}
.mode span{color:#9aa0ae;font-weight:600}
.temp{font-size:calc(72*var(--u));font-weight:340;letter-spacing:-.03em;line-height:1.12}
.temp sup{font-size:calc(30*var(--u));color:#0a74e8;font-weight:500}
.slider{position:relative;width:calc(230*var(--u));height:calc(22*var(--u));margin:calc(2*var(--u)) auto calc(16*var(--u));
 touch-action:none;cursor:ew-resize}
.slider .trk,.slider .fil{position:absolute;left:0;top:50%;height:calc(4.5*var(--u));transform:translateY(-50%);border-radius:99px}
.slider .trk{right:0;background:#e3e8f2}
.slider .fil{background:#0a84ff;transition:width .25s ease-out}
.slider .knob{position:absolute;top:50%;width:calc(16*var(--u));height:calc(16*var(--u));border-radius:50%;
 background:#fff;border:calc(3.5*var(--u)) solid #0a84ff;transform:translate(-50%,-50%);
 box-shadow:0 calc(4*var(--u)) calc(10*var(--u)) rgba(10,110,255,.35);transition:left .25s ease-out}
.slider.drag .fil,.slider.drag .knob{transition:none}
.seg{display:flex;background:rgba(238,240,246,.92);border-radius:99px;padding:calc(5*var(--u));
 box-shadow:inset 0 calc(2*var(--u)) calc(7*var(--u)) rgba(90,110,160,.14)}
.seg button{flex:1;padding:calc(10*var(--u)) 0;border-radius:99px;font-size:calc(14.5*var(--u));font-weight:600;
 color:#6d7280;transition:all .4s cubic-bezier(.3,1.35,.4,1)}
.seg button.on{background:linear-gradient(165deg,#fff,#eef5ff);color:#0a74e8;
 box-shadow:0 calc(7*var(--u)) calc(18*var(--u)) rgba(80,130,220,.25),inset 0 1px 0 #fff;transform:scale(1.03)}
.pm{position:absolute;top:50%;transform:translateY(-50%);width:calc(46*var(--u));height:calc(46*var(--u));
 border-radius:50%;background:radial-gradient(circle at 38% 30%,#fff,#eef2fa);font-size:calc(22*var(--u));
 font-weight:450;color:#33363f;display:grid;place-content:center;z-index:3;
 box-shadow:0 calc(14*var(--u)) calc(30*var(--u)) rgba(90,120,190,.22),inset 0 1px 0 #fff;transition:transform .2s}
.pm:active{transform:translateY(-50%) scale(.9)}
.pm.minus{left:calc(-66*var(--u))}.pm.plus{right:calc(-66*var(--u))}
</style><div class="stage"><div class="w wrapth"><div class="card cth">
<div class="mode">✳ Cool <span>· <span class="mt">21°</span></span></div>
<div class="temp"><span class="tv">21</span><sup>°</sup></div>
<div class="slider"><div class="trk"></div><div class="fil"></div><div class="knob"></div></div>
<div class="seg"><button class="on" data-m="Cool">Cool</button><button data-m="Heat">Heat</button><button data-m="Auto">Auto</button></div>
</div><button class="pm minus" aria-label="minus">−</button><button class="pm plus" aria-label="plus">+</button></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
let temp=21,mode='Cool';
const cols={Cool:'#0a74e8',Heat:'#ff6a3d',Auto:'#1db954'},icons={Cool:'✳',Heat:'☀',Auto:'◐'};
const render=()=>{q('.tv').textContent=temp;q('.mt').textContent=temp+'°';
 const f=(temp-16)/14*100;
 q('.fil').style.width=f+'%';q('.fil').style.background=cols[mode];
 const k=q('.knob');k.style.left=f+'%';k.style.borderColor=cols[mode];
 q('.mode').style.color=cols[mode];
 q('.mode').firstChild.textContent=icons[mode]+' '+mode+' ';
 q('.temp sup').style.color=cols[mode];
 qa('.seg button').forEach(b=>{b.style.color=b.dataset.m===mode?cols[mode]:'';});};
render();
const setT=v=>{temp=Math.max(16,Math.min(30,Math.round(v)));render();};
qa('.seg button').forEach(b=>this.on(b,'click',()=>{mode=b.dataset.m;
 qa('.seg button').forEach(x=>x.classList.toggle('on',x===b));render();
 this.emit({value:temp,label:mode});}));
this.on(q('.minus'),'click',()=>{setT(temp-1);this.emit({value:temp,label:mode});});
this.on(q('.plus'),'click',()=>{setT(temp+1);this.emit({value:temp,label:mode});});
const slider=q('.slider');
const drag=e=>{const r=slider.getBoundingClientRect();
 setT(16+(e.clientX-r.left)/r.width*14);};
this.on(slider,'pointerdown',e=>{slider.setPointerCapture(e.pointerId);slider.classList.add('drag');drag(e);
 const mv=ev=>drag(ev),up=()=>{slider.removeEventListener('pointermove',mv);slider.removeEventListener('pointerup',up);
  slider.classList.remove('drag');this.emit({value:temp,label:mode});};
 slider.addEventListener('pointermove',mv);slider.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
