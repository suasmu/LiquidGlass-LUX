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

.stage{background:radial-gradient(58% 68% at 50% 44%,#f8f5f1,#efeff4 74%,#e9e9f0)}
.card{background:linear-gradient(165deg,rgba(255,255,255,.97),rgba(248,248,251,.93));border:1px solid rgba(255,255,255,.9);
 box-shadow:0 calc(28*var(--u)) calc(56*var(--u)) rgba(110,100,140,.22),0 calc(4*var(--u)) calc(14*var(--u)) rgba(110,100,140,.12),inset 0 1px 0 #fff}
.cardw{width:calc(440*var(--u));top:47%;padding:calc(20*var(--u)) calc(26*var(--u)) calc(14*var(--u));border-radius:calc(26*var(--u))}
.head{display:flex;align-items:center;gap:calc(8*var(--u));padding-bottom:calc(13*var(--u));border-bottom:1px solid rgba(30,40,80,.07)}
.head b{font-size:calc(26*var(--u));font-weight:750;letter-spacing:-.02em}
.head span{font-size:calc(15.5*var(--u));font-weight:600;color:#33363f}
.head em{font-style:normal;font-size:calc(15.5*var(--u));color:#9aa0ae;font-weight:550}
.head .wic{margin-left:auto;font-size:calc(21*var(--u))}
.plot{position:relative;margin-top:calc(6*var(--u))}
.plot>svg{width:100%;display:block;touch-action:none;cursor:ew-resize}
.loupe{position:absolute;width:calc(56*var(--u));height:calc(56*var(--u));border-radius:50%;pointer-events:none;z-index:3;
 transform:translate(-50%,-50%);
 background:radial-gradient(circle at 34% 28%,rgba(255,255,255,.95),rgba(255,246,228,.55) 52%,rgba(210,230,255,.45));
 border:calc(2*var(--u)) solid rgba(255,255,255,.95);
 box-shadow:0 calc(14*var(--u)) calc(30*var(--u)) rgba(220,150,60,.35),inset 0 0 0 1px rgba(255,190,110,.5),inset calc(-9*var(--u)) calc(-7*var(--u)) calc(16*var(--u)) rgba(150,200,255,.35);
 overflow:hidden;transition:left .55s cubic-bezier(.3,1.25,.4,1),top .55s cubic-bezier(.3,1.25,.4,1)}
.loupe.drag{transition:none}
.loupe svg{position:absolute;inset:0;width:100%;height:100%}
.loupe .cdot{position:absolute;left:50%;top:50%;width:calc(15*var(--u));height:calc(15*var(--u));z-index:2;border-radius:50%;
 transform:translate(-50%,-50%);background:#ff9500;border:calc(2.5*var(--u)) solid #fff;box-shadow:0 calc(3*var(--u)) calc(8*var(--u)) rgba(240,140,20,.5)}
.sunrow{display:flex;justify-content:space-between;margin-top:calc(4*var(--u));text-align:center}
.sunrow div{width:calc(44*var(--u));font-size:calc(12.5*var(--u));color:#8a8f9d;font-weight:600;line-height:1.65}
.sunrow b{display:block;font-size:calc(17*var(--u));font-weight:400}
.sunrow .act{color:#33363f}
.sunrow .act span{background:#fdeeda;border-radius:99px;padding:calc(2*var(--u)) calc(9*var(--u));font-weight:750}
</style><div class="stage"><div class="w card cardw">
<div class="head"><b class="ht">23°</b><span>·</span><span class="hc">Partly Cloudy</span><em class="hh">· 3 PM</em><span class="wic">⛅</span></div>
<div class="plot"><svg viewBox="0 0 388 118">
<defs><linearGradient id="wg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb340" stop-opacity=".34"/><stop offset=".55" stop-color="#ffd9a0" stop-opacity=".22"/><stop offset="1" stop-color="#7ec3ff" stop-opacity=".3"/></linearGradient>
<linearGradient id="wl" x1="0" x2="1"><stop offset="0" stop-color="#ff9f0a"/><stop offset=".52" stop-color="#ffb340"/><stop offset=".72" stop-color="#5aa9c9"/><stop offset="1" stop-color="#0a84ff"/></linearGradient></defs>
<g stroke="rgba(30,40,80,.08)" stroke-dasharray="3 5"><line x1="0" y1="30" x2="388" y2="30"/><line x1="0" y1="62" x2="388" y2="62"/><line x1="0" y1="94" x2="388" y2="94"/></g>
<path class="area" fill="url(#wg)"/>
<path class="curve" fill="none" stroke="url(#wl)" stroke-width="3.2" stroke-linecap="round"/>
<g class="pts"></g></svg>
<div class="loupe"><svg viewBox="0 0 56 56"><g class="zoomg"><path class="zcurve" fill="none" stroke="#ff9f0a" stroke-width="2.6" stroke-linecap="round"/></g></svg><i class="cdot"></i></div></div>
<div class="sunrow"></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const hours=['12P','1P','2P','3P','4P','5P','6P'],temps=[21,22,22,23,22,21,20];
const cond=['Sunny','Sunny','Partly Cloudy','Partly Cloudy','Partly Cloudy','Cloudy','Cloudy'];
const icons=['☀️','☀️','⛅','⛅','⛅','☁️','☁️'];
const X=i=>14+i*60, Y=i=>88-(temps[i]-19)*13;
const pts=hours.map((h,i)=>[X(i),Y(i)]);
const path='M'+pts.map(p=>p.join(' ')).join(' L');
q('.curve').setAttribute('d',path);
q('.area').setAttribute('d',path+' L374 118 L14 118 Z');
q('.zcurve').setAttribute('d',path);
q('.pts').innerHTML=pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.6" fill="#fff" stroke="${i<4?'#ff9f0a':'#0a84ff'}" stroke-width="2.6"/>`).join('');
q('.sunrow').innerHTML=hours.map((h,i)=>`<div><b>${icons[i]}</b><span>${h}</span></div>`).join('');
const svg=q('.plot>svg'),loupe=q('.loupe');let cur=3;
const set=i=>{cur=Math.max(0,Math.min(6,i));const[x,y]=pts[cur];
 /* plot width 388u maps to svg viewBox 388 */
 loupe.style.left=`calc(${x}*var(--u))`;loupe.style.top=`calc(${y}*var(--u))`;
 q('.zoomg').setAttribute('transform',`translate(${28-x*1.7} ${28-y*1.7}) scale(1.7)`);
 q('.ht').textContent=temps[cur]+'°';q('.hc').textContent=cond[cur];
 q('.hh').textContent='· '+(cur===0?'12 PM':cur+' PM');q('.wic').textContent=icons[cur];
 qa('.sunrow div').forEach((d,j)=>d.classList.toggle('act',j===cur));return cur;};
set(3);
const pick=e=>{const r=svg.getBoundingClientRect();
 return set(Math.round((e.clientX-r.left)/r.width*388/60-.23));};
this.on(svg,'pointermove',e=>{if(e.pointerType==='mouse'&&e.buttons===0)pick(e);});
this.on(svg,'pointerdown',e=>{svg.setPointerCapture(e.pointerId);loupe.classList.add('drag');pick(e);
 const mv=ev=>pick(ev),up=()=>{svg.removeEventListener('pointermove',mv);svg.removeEventListener('pointerup',up);
  loupe.classList.remove('drag');this.emit({value:temps[cur],label:hours[cur]});};
 svg.addEventListener('pointermove',mv);svg.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
