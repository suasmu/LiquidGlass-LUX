(() => {
  const tag='motion-weather-hourly-loupe';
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

.cardw{width:calc(400*var(--u));padding:calc(24*var(--u)) calc(26*var(--u)) calc(18*var(--u));border-radius:calc(26*var(--u))}
.cardw>svg{width:100%;display:block;touch-action:none;cursor:ew-resize}
.sunrow{display:flex;justify-content:space-between;margin-top:calc(8*var(--u));text-align:center}
.sunrow div{font-size:calc(12*var(--u));color:#8a8f9d;font-weight:650;line-height:1.5}
.sunrow b{display:block;font-size:calc(16*var(--u))}
/* 放大镜透镜：跟随曲线点，镜内是放大1.9倍的局部曲线 + 大读数 */
.loupe{position:absolute;width:calc(92*var(--u));height:calc(92*var(--u));border-radius:50%;pointer-events:none;z-index:3;
 transform:translate(-50%,-118%) scale(1);
 background:radial-gradient(circle at 34% 28%,rgba(255,255,255,.92),rgba(255,244,224,.55) 55%,rgba(255,214,150,.35));
 border:calc(3*var(--u)) solid #ff9500;
 box-shadow:0 calc(18*var(--u)) calc(36*var(--u)) rgba(240,140,20,.35),inset 0 1px 0 #fff,inset calc(-12*var(--u)) calc(-8*var(--u)) calc(22*var(--u)) rgba(255,180,80,.25);
 overflow:hidden;transition:transform .3s cubic-bezier(.3,1.5,.4,1)}
.loupe::after{content:'';position:absolute;left:16%;top:9%;width:42%;height:26%;border-radius:50%;background:radial-gradient(ellipse at center,rgba(255,255,255,.95),rgba(255,255,255,0) 70%);transform:rotate(-20deg)}
.loupe.drag{transform:translate(-50%,-118%) scale(1.12)}
.loupe svg{position:absolute;inset:0;width:100%;height:100%}
.loupe .big{position:absolute;left:0;right:0;top:52%;text-align:center;font-size:calc(27*var(--u));font-weight:800;letter-spacing:-.02em;color:#8a4d00;text-shadow:0 1px 0 rgba(255,255,255,.8)}
.loupe .hr{position:absolute;left:0;right:0;top:78%;text-align:center;font-size:calc(12*var(--u));font-weight:700;color:#c47a12}
.handle{position:absolute;width:calc(7*var(--u));height:calc(30*var(--u));border-radius:99px;background:linear-gradient(180deg,#ffb340,#f07f00);pointer-events:none;z-index:2;
 transform-origin:50% 0;box-shadow:0 calc(6*var(--u)) calc(14*var(--u)) rgba(240,140,20,.35)}
</style><div class="stage"><div class="w card cardw"><svg viewBox="0 0 348 110"><defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb340" stop-opacity=".38"/><stop offset="1" stop-color="#ffb340" stop-opacity="0"/></linearGradient><linearGradient id="wl" x1="0" x2="1"><stop offset="0" stop-color="#ff9500"/><stop offset=".62" stop-color="#ffb340"/><stop offset="1" stop-color="#0a84ff"/></linearGradient></defs>
<path d="M8 62 C50 34,80 26,118 22 S196 18,232 38 S312 78,340 84 L340 110 L8 110 Z" fill="url(#wg)"/>
<path class="curve" d="M8 62 C50 34,80 26,118 22 S196 18,232 38 S312 78,340 84" fill="none" stroke="url(#wl)" stroke-width="3.5" stroke-linecap="round"/>
<circle class="pt" r="7" fill="#fff" stroke="#ff9500" stroke-width="3"/></svg>
<div class="handle"></div>
<div class="loupe"><svg viewBox="0 0 92 92"><g class="zoomg">
<path d="M8 62 C50 34,80 26,118 22 S196 18,232 38 S312 78,340 84" fill="none" stroke="#ff9500" stroke-width="2.4" stroke-linecap="round" opacity=".65"/>
<circle class="zpt" r="4.5" fill="#fff" stroke="#ff9500" stroke-width="2.4"/></g></svg>
<div class="big">26°</div><div class="hr">1P</div></div>
<div class="sunrow"></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const hours=['12P','1P','2P','3P','4P','5P','6P'],temps=[24,26,27,26,24,22,20];
q('.sunrow').innerHTML=hours.map((h,i)=>`<div><b>${i<5?'☀️':'⛅'}</b>${h}</div>`).join('');
const svg=q('.cardw>svg'),curve=q('.curve'),pt=q('.pt'),loupe=q('.loupe'),handle=q('.handle'),L=curve.getTotalLength();
const MAG=1.9;
const set=t=>{const p=curve.getPointAtLength(L*t);pt.setAttribute('cx',p.x);pt.setAttribute('cy',p.y);
 const i=Math.round(t*6);
 /* 卡片内坐标：左内边距26 + 曲线x，上内边距24 + 曲线y（单位均为设计u） */
 const cx=26+p.x, cy=24+p.y;
 loupe.style.left=`calc(${cx}*var(--u))`;loupe.style.top=`calc(${cy}*var(--u))`;
 /* 手柄从镜底斜连到曲线点 */
 handle.style.left=`calc(${cx+30}*var(--u))`;handle.style.top=`calc(${cy-34}*var(--u))`;
 handle.style.transform='rotate(38deg)';
 /* 镜内局部曲线放大：把当前点映射到镜心偏上(46,38) */
 q('.zoomg').setAttribute('transform',`translate(${46-p.x*MAG} ${38-p.y*MAG}) scale(${MAG})`);
 const zp=q('.zpt');zp.setAttribute('cx',p.x);zp.setAttribute('cy',p.y);
 q('.big').textContent=temps[i]+'°';q('.hr').textContent=hours[i];
 return i;};
let cur=set(.18);
const drag=e=>{const r=svg.getBoundingClientRect();return set(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)));};
this.on(svg,'pointermove',e=>{if(e.pointerType==='mouse'&&e.buttons===0)cur=drag(e);});
this.on(svg,'pointerdown',e=>{svg.setPointerCapture(e.pointerId);loupe.classList.add('drag');cur=drag(e);
 const mv=ev=>cur=drag(ev),up=()=>{svg.removeEventListener('pointermove',mv);svg.removeEventListener('pointerup',up);
  loupe.classList.remove('drag');this.emit({value:temps[cur],label:hours[cur]});};
 svg.addEventListener('pointermove',mv);svg.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
