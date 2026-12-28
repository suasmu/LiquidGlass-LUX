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
      root.innerHTML=`<style>:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181d;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fdfdfe;overflow:hidden;user-select:none}
.pill{background:#fff;border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(14*var(--u)) calc(36*var(--u)) rgba(35,45,90,.13),0 calc(2*var(--u)) calc(8*var(--u)) rgba(35,45,90,.07),inset 0 1px 0 #fff}

.dial{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(238*var(--u));height:calc(238*var(--u));border-radius:50%;background:radial-gradient(circle at 50% 38%,#fff,#f4f6fa);border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(22*var(--u)) calc(50*var(--u)) rgba(35,45,90,.16),inset 0 1px 0 #fff;cursor:grab;touch-action:none}
.dial:active{cursor:grabbing}
.dial svg{position:absolute;inset:0;width:100%;height:100%}
.center{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;pointer-events:none}
.deg{font-size:calc(27*var(--u));font-weight:780;letter-spacing:-.01em;font-variant-numeric:tabular-nums}
.deg sup{font-size:calc(15*var(--u));color:#ff3b30;font-weight:750}
.needle{position:absolute;left:50%;top:calc(20*var(--u));transform:translateX(-50%);pointer-events:none}
</style><div class="stage"><div class="dial">
<svg class="face" viewBox="0 0 238 238"></svg>
<svg class="needle" width="18" height="34" viewBox="0 0 18 34" style="width:calc(18*var(--u));height:calc(34*var(--u))"><path d="M9 0 14 20 9 15 4 20Z" fill="#ff3b30"/></svg>
<div class="center"><div class="deg">350&deg;<sup> N</sup></div></div>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const face=q('.face'),dial=q('.dial');
let rot=10; // N sits 10deg clockwise -> heading 350
let ticks='';
for(let i=0;i<72;i++){const a=i*5,major=i%6===0,mid=i%2===0;
 const r1=major?96:mid?102:106,r2=112,rad=a*Math.PI/180;
 ticks+=`<line x1="${119+r1*Math.sin(rad)}" y1="${119-r1*Math.cos(rad)}" x2="${119+r2*Math.sin(rad)}" y2="${119-r2*Math.cos(rad)}" stroke="${a===0?'#ff3b30':'#3c4150'}" stroke-width="${major?2.4:1.2}" opacity="${major?1:.45}"/>`;}
const card=(t,a,color,op)=>{const rad=a*Math.PI/180;
 return `<text x="${119+76*Math.sin(rad)}" y="${119-76*Math.cos(rad)+5}" text-anchor="middle" font-size="15" font-weight="700" fill="${color}" opacity="${op}">${t}</text>`;};
face.innerHTML=`<g class="rotor">${ticks}${card('N',0,'#ff3b30',1)}${card('E',90,'#9aa1b1',.8)}${card('S',180,'#3c4150',1)}${card('W',270,'#3c4150',1)}</g>`;
const rotor=q('.rotor');
const dirs=['N','NE','E','SE','S','SW','W','NW'];
const render=()=>{rotor.setAttribute('transform',`rotate(${rot} 119 119)`);
 const heading=((360-rot)%360+360)%360;
 q('.deg').innerHTML=Math.round(heading)+'&deg;<sup> '+dirs[Math.round(heading/45)%8]+'</sup>';};
render();
let drag=null,lastA=0;
const ang=e=>{const r=dial.getBoundingClientRect();
 return Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))*180/Math.PI;};
this.on(dial,'pointerdown',e=>{drag=true;lastA=ang(e);dial.setPointerCapture(e.pointerId);});
this.on(dial,'pointermove',e=>{if(!drag)return;const a=ang(e);
 let d=a-lastA;if(d>180)d-=360;if(d<-180)d+=360;lastA=a;rot+=d;render();});
this.on(dial,'pointerup',()=>{drag=false;
 this.emit({value:Math.round(((360-rot)%360+360)%360),label:'heading'});});

    }
  }
  customElements.define(tag,El);
})();
