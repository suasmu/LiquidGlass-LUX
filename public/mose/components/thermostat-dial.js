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

.cth{width:calc(330*var(--u));padding:calc(18*var(--u)) calc(30*var(--u)) calc(20*var(--u));text-align:center;border-radius:calc(28*var(--u))}
.dial{position:relative;width:calc(226*var(--u));height:calc(226*var(--u));margin:0 auto;cursor:grab;touch-action:none}
.dial.drag{cursor:grabbing}
.dial svg{width:100%;height:100%;display:block;overflow:visible}
.center{position:absolute;inset:0;display:grid;place-content:center;pointer-events:none}
.mode{color:#0a84ff;font-size:calc(14*var(--u));font-weight:700}
.temp{font-size:calc(64*var(--u));font-weight:750;letter-spacing:-.03em;line-height:1.08}
.temp sup{font-size:calc(27*var(--u));color:#0a84ff}
.range{display:flex;justify-content:space-between;width:calc(226*var(--u));margin:calc(-16*var(--u)) auto calc(12*var(--u));font-size:calc(12*var(--u));font-weight:650;color:#9aa1b1}
.seg{display:flex;background:#f1f4fa;border-radius:99px;padding:calc(4*var(--u))}
.seg button{flex:1;padding:calc(9*var(--u)) 0;border-radius:99px;font-size:calc(14*var(--u));font-weight:650;color:#8a8f9d;transition:all .3s}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 calc(5*var(--u)) calc(14*var(--u)) rgba(70,100,180,.18)}
</style><div class="stage"><div class="w card cth">
<div class="dial"><svg viewBox="0 0 226 226">
<g class="ticks"></g>
<path class="track" fill="none" stroke="#e6ebf5" stroke-width="13" stroke-linecap="round"/>
<path class="prog" fill="none" stroke="#0a84ff" stroke-width="13" stroke-linecap="round"/>
<circle class="knob" r="14" fill="#fff" stroke="#0a84ff" stroke-width="4"/>
</svg>
<div class="center"><div class="mode">❄ Cool · <span class="mt">22°</span></div>
<div class="temp"><span class="tv">22</span><sup>°</sup></div></div></div>
<div class="range"><span>16°</span><span>30°</span></div>
<div class="seg"><button class="on" data-m="Cool">Cool</button><button data-m="Heat">Heat</button><button data-m="Auto">Auto</button></div>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

let temp=22,mode='Cool';const dial=q('.dial');
const cols={Cool:'#0a84ff',Heat:'#ff6a3d',Auto:'#30b158'},icons={Cool:'❄',Heat:'☀',Auto:'◐'};
/* 圆环拨盘：270°弧，起于左下135°、顺时针经左/上/右、止于右下45°，底部90°为缺口 */
const C=113,R=92,START=135,SWEEP=270;
const ptAt=f=>{const a=(START+SWEEP*f)*Math.PI/180;return[C+R*Math.cos(a),C+R*Math.sin(a)];};
const arc=(f0,f1)=>{const[x0,y0]=ptAt(f0),[x1,y1]=ptAt(f1);
 return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 ${SWEEP*(f1-f0)>180?1:0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;};
q('.track').setAttribute('d',arc(0,1));
/* 刻度：每1°一小格、每5°一长格（16–30 共15档） */
q('.ticks').innerHTML=Array.from({length:29},(_,i)=>{const f=i/28,a=(START+SWEEP*f)*Math.PI/180;
 const r1=R+13,r2=R+(i%10===0?24:19);
 return `<line x1="${(C+r1*Math.cos(a)).toFixed(1)}" y1="${(C+r1*Math.sin(a)).toFixed(1)}" x2="${(C+r2*Math.cos(a)).toFixed(1)}" y2="${(C+r2*Math.sin(a)).toFixed(1)}" stroke="#c9d2e4" stroke-width="${i%10===0?2.4:1.6}" stroke-linecap="round"/>`;}).join('');
const render=()=>{q('.tv').textContent=temp;q('.mt').textContent=temp+'°';
 const f=(temp-16)/14;
 q('.prog').setAttribute('d',f<=0?arc(0,.0001):arc(0,f));
 q('.prog').setAttribute('stroke',cols[mode]);
 const[kx,ky]=ptAt(f),knob=q('.knob');
 knob.setAttribute('cx',kx);knob.setAttribute('cy',ky);knob.setAttribute('stroke',cols[mode]);
 q('.mode').style.color=cols[mode];q('.mode').firstChild.textContent=icons[mode]+' '+mode+' · ';
 q('.temp sup').style.color=cols[mode];};
render();
qa('.seg button').forEach(b=>this.on(b,'click',()=>{mode=b.dataset.m;
 qa('.seg button').forEach(x=>x.classList.toggle('on',x===b));render();
 this.emit({value:temp,label:mode});}));
/* 拖动圆环调温：指针角度 → 弧上比例，缺口区吸附到最近端 */
const drag=e=>{const r=dial.getBoundingClientRect();
 const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
 let rel=(Math.atan2(dy,dx)*180/Math.PI-START+360)%360;
 const f=rel<=SWEEP?rel/SWEEP:(rel>SWEEP+45?0:1);
 temp=Math.round(16+f*14);render();};
this.on(dial,'pointerdown',e=>{dial.setPointerCapture(e.pointerId);dial.classList.add('drag');drag(e);
 const mv=ev=>drag(ev),up=()=>{dial.removeEventListener('pointermove',mv);dial.removeEventListener('pointerup',up);
  dial.classList.remove('drag');this.emit({value:temp,label:mode});};
 dial.addEventListener('pointermove',mv);dial.addEventListener('pointerup',up);});
this.on(dial,'wheel',e=>{e.preventDefault();
 temp=Math.max(16,Math.min(30,temp+(e.deltaY<0?1:-1)));render();
 this.emit({value:temp,label:mode});},{passive:false});

    }
  }
  customElements.define(tag,El);
})();
