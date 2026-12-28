(() => {
  const tag='motion-smart-blinds';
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

.cbl{width:calc(272*var(--u));padding:calc(16*var(--u)) calc(16*var(--u)) calc(14*var(--u));border-radius:calc(26*var(--u))}
.win{position:relative;height:calc(196*var(--u));border-radius:calc(16*var(--u));overflow:hidden;touch-action:none;cursor:ns-resize;box-shadow:inset 0 0 0 1px rgba(120,100,70,.12)}
/* 窗外景色：蓝天太阳云朵、远山、绿丘、树木，叶片收起后露出 */
.scene{position:absolute;inset:0}
.scene svg{width:100%;height:100%;display:block}
.sunrays{position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,214,120,.5),rgba(255,214,120,0) 65%);pointer-events:none;transition:opacity .3s}
.slats{position:absolute;inset:0;pointer-events:none}
.slats i{position:absolute;left:calc(12*var(--u));right:calc(12*var(--u));height:calc(11*var(--u));border-radius:calc(5*var(--u));background:linear-gradient(180deg,#fff,#e9e4da);box-shadow:0 calc(3*var(--u)) calc(6*var(--u)) rgba(120,100,70,.22);transition:top .18s ease-out,transform .18s ease-out}
.cord{position:absolute;top:0;bottom:0;width:1.5px;background:rgba(150,135,110,.55);pointer-events:none}
.rail{position:absolute;left:calc(22*var(--u));right:calc(22*var(--u));height:calc(9*var(--u));border-radius:99px;background:linear-gradient(180deg,#fff,#ddd6ca);box-shadow:0 calc(4*var(--u)) calc(10*var(--u)) rgba(120,100,70,.3);transition:top .18s ease-out;pointer-events:none}
.foot{display:flex;justify-content:space-between;align-items:center;margin-top:calc(14*var(--u));font-size:calc(14*var(--u));font-weight:650;color:#3c4150}
.foot span{color:#8a8f9d;font-weight:600}
</style><div class="stage"><div class="w card cbl"><div class="win">
<div class="scene"><svg viewBox="0 0 240 196" preserveAspectRatio="xMidYMid slice"><defs>
<linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ec8f7"/><stop offset=".62" stop-color="#cdeffd"/><stop offset="1" stop-color="#fef3d8"/></linearGradient>
</defs>
<rect width="240" height="196" fill="url(#bsky)"/>
<circle cx="188" cy="42" r="17" fill="#ffd34d"/><circle cx="188" cy="42" r="26" fill="#ffd34d" opacity=".28"/>
<g fill="#fff" opacity=".92"><ellipse cx="52" cy="38" rx="26" ry="10"/><ellipse cx="70" cy="32" rx="18" ry="9"/>
<ellipse cx="128" cy="58" rx="20" ry="8"/><ellipse cx="142" cy="53" rx="13" ry="7"/></g>
<polygon points="0,132 58,84 108,132" fill="#8fb6d9"/><polygon points="70,132 132,74 196,132" fill="#6f9fc9"/>
<polygon points="132,74 146,90 132,86 120,92" fill="#fff" opacity=".9"/>
<path d="M0 140 Q60 118 124 136 T240 132 L240 196 L0 196 Z" fill="#7ed491"/>
<path d="M0 162 Q70 142 140 158 T240 156 L240 196 L0 196 Z" fill="#4cb96e"/>
<g><rect x="34" y="150" width="5" height="16" fill="#8a5a33"/><circle cx="36" cy="142" r="13" fill="#2f9e5f"/><circle cx="27" cy="150" r="9" fill="#3cb56e"/>
<rect x="196" y="146" width="5" height="18" fill="#8a5a33"/><circle cx="198" cy="136" r="15" fill="#2f9e5f"/><circle cx="188" cy="146" r="10" fill="#3cb56e"/>
<rect x="104" y="158" width="4" height="12" fill="#8a5a33"/><circle cx="106" cy="152" r="10" fill="#35a866"/></g>
</svg></div>
<div class="sunrays"></div>
<div class="cord" style="left:calc(34*var(--u))"></div><div class="cord" style="right:calc(34*var(--u))"></div>
<div class="slats"></div><div class="rail"></div></div>
<div class="foot"><b>☰ Blinds</b><span class="pct">35% Open</span></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const slats=q('.slats');for(let i=0;i<9;i++)slats.appendChild(document.createElement('i'));
const win=q('.win');let open=35;
const lerp=(a,b,t)=>a+(b-a)*t;
const render=()=>{q('.pct').textContent=Math.round(open)+'% Open';
 const t=open/100;
 /* 叶片收起：关闭时均匀铺满窗面，打开时逐片向上堆叠到顶部，露出窗外景色 */
 qa('.slats i').forEach((s,i)=>{
  s.style.top=`calc(${lerp(10+i*20,7+i*3.6,t)}*var(--u))`;
  s.style.transform=`rotateX(${lerp(38,0,t)}deg)`;});
 /* 底轨随收起上移 */
 q('.rail').style.top=`calc(${lerp(176,42,t)}*var(--u))`;
 q('.sunrays').style.opacity=t*.9;};
render();
const drag=e=>{const r=win.getBoundingClientRect();
 open=Math.max(0,Math.min(100,(1-(e.clientY-r.top)/r.height)*100));render();};
this.on(win,'pointerdown',e=>{win.setPointerCapture(e.pointerId);drag(e);
 const mv=ev=>drag(ev),up=()=>{win.removeEventListener('pointermove',mv);win.removeEventListener('pointerup',up);
  this.emit({value:Math.round(open),label:'blinds'});};
 win.addEventListener('pointermove',mv);win.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
