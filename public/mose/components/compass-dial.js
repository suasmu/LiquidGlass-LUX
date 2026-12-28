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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#efeff4;overflow:hidden;user-select:none}
.dial{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(270*var(--u));height:calc(270*var(--u));border-radius:50%;background:radial-gradient(circle at 50% 38%,#fff,#f2f4f9);border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(24*var(--u)) calc(54*var(--u)) rgba(35,45,90,.17),inset 0 1px 0 #fff;cursor:grab;touch-action:none}
.dial:active{cursor:grabbing}
.dial svg.face{position:absolute;inset:0;width:100%;height:100%}
.center{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;pointer-events:none}
.deg{font-size:calc(30*var(--u));font-weight:800;letter-spacing:-.01em;font-variant-numeric:tabular-nums}
.deg sup{font-size:calc(16*var(--u));color:#8a90a0;font-weight:700}
.pillind{position:absolute;left:50%;top:calc(-9*var(--u));transform:translateX(-50%);width:calc(58*var(--u));height:calc(30*var(--u));border-radius:99px;background:#fff;box-shadow:0 calc(8*var(--u)) calc(20*var(--u)) rgba(35,45,90,.18);display:grid;place-items:center;pointer-events:none;z-index:2}
.pillind svg{width:calc(34*var(--u));height:calc(20*var(--u))}
</style><div class="stage"><div class="dial">
<svg class="face" viewBox="0 0 256 256"></svg>
<div class="pillind"><svg viewBox="0 0 34 20"><path d="M17 1 20 11 17 8.5 14 11Z" fill="#ff3b30"/><path d="M6 14v4M12 15v3M17 15v3M22 15v3M28 14v4" stroke="#c3c9d6" stroke-width="1.6" stroke-linecap="round"/></svg></div>
<div class="center"><div class="deg">42&deg;<sup> NE</sup></div></div>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const face=q('.face'),dial=q('.dial');
let rot=-42;
let ticks='';
for(let i=0;i<72;i++){const a=i*5,major=i%6===0,mid=i%2===0;
 const r1=major?102:mid?109:114,r2=121,rad=a*Math.PI/180;
 ticks+=`<line x1="${128+r1*Math.sin(rad)}" y1="${128-r1*Math.cos(rad)}" x2="${128+r2*Math.sin(rad)}" y2="${128-r2*Math.cos(rad)}" stroke="${a===0?'#ff3b30':'#3c4150'}" stroke-width="${major?2.6:1.3}" opacity="${major?1:.45}"/>`;}
const card=(t,a,color)=>{const rad=a*Math.PI/180;
 return `<text x="${128+82*Math.sin(rad)}" y="${128-82*Math.cos(rad)+6}" text-anchor="middle" font-size="16" font-weight="700" fill="${color}">${t}</text>`;};
face.innerHTML=`<circle cx="128" cy="128" r="62" fill="none" stroke="#e3e7f0" stroke-width="1.4"/><g class="rotor">${ticks}${card('N',0,'#ff3b30')}${card('E',90,'#3c4150')}${card('S',180,'#3c4150')}${card('W',270,'#3c4150')}</g>`;
const rotor=q('.rotor');
const dirs=['N','NE','E','SE','S','SW','W','NW'];
const render=()=>{rotor.setAttribute('transform',`rotate(${rot} 128 128)`);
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
