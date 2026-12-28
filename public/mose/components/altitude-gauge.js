(() => {
  const tag='motion-altitude-gauge';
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

.stage{background:radial-gradient(58% 68% at 50% 44%,#f4f6fb,#efeff4 74%,#e8eaf1)}
.card{background:linear-gradient(165deg,rgba(255,255,255,.97),rgba(244,247,253,.94));border:1px solid rgba(255,255,255,.9);
 box-shadow:0 calc(28*var(--u)) calc(56*var(--u)) rgba(90,110,180,.22),0 calc(4*var(--u)) calc(14*var(--u)) rgba(90,110,180,.12),inset 0 1px 0 #fff}
.carda{width:calc(448*var(--u));height:calc(248*var(--u));top:47%;border-radius:calc(26*var(--u));overflow:hidden}
.carda svg{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:ew-resize}
.head{position:absolute;left:calc(24*var(--u));right:calc(84*var(--u));top:calc(18*var(--u));display:flex;justify-content:space-between;
 align-items:center;pointer-events:none;z-index:3}
.head .el{font-size:calc(13*var(--u));font-weight:700;letter-spacing:.14em;color:#6d7280}
.head .el i{font-style:normal;color:#4a4fd8;letter-spacing:0}
.head .gr{font-size:calc(13.5*var(--u));font-weight:750;color:#ff9500;letter-spacing:.04em}
.axis{position:absolute;right:calc(16*var(--u));top:calc(48*var(--u));bottom:calc(24*var(--u));display:flex;flex-direction:column;
 justify-content:space-between;color:#8a93a8;font-size:calc(11.5*var(--u));font-weight:600;text-align:left;pointer-events:none;z-index:3}
.tagpill{position:absolute;top:calc(86*var(--u));transform:translateX(-50%);background:rgba(255,255,255,.96);border-radius:99px;
 padding:calc(9*var(--u)) calc(18*var(--u));font-size:calc(16*var(--u));font-weight:750;white-space:nowrap;z-index:4;
 box-shadow:0 calc(14*var(--u)) calc(32*var(--u)) rgba(80,110,190,.25),inset 0 1px 0 #fff;pointer-events:none;
 transition:left .2s ease-out}
.tagpill i{font-style:normal;color:#ff9500;font-size:calc(12*var(--u));margin-right:calc(6*var(--u))}
.tagpill span{color:#ff9500;font-weight:700;font-size:calc(14*var(--u))}
.tagpill span:before{content:'· ';color:#c9ccd6}
.stem{position:absolute;width:calc(2*var(--u));background:linear-gradient(180deg,rgba(255,149,0,.0),#ff9500);z-index:3;pointer-events:none;transition:left .2s ease-out}
</style><div class="stage"><div class="w card carda">
<svg viewBox="0 0 448 248" preserveAspectRatio="none"><defs>
<linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c8ff" stop-opacity=".5"/><stop offset="1" stop-color="#dbe9ff" stop-opacity=".18"/></linearGradient></defs>
<path d="M0 118 C70 96,120 78,190 84 S320 52,448 96 L448 248 L0 248 Z" fill="rgba(150,175,240,.13)"/>
<path d="M0 140 C80 118,140 104,210 110 S340 76,448 118 L448 248 L0 248 Z" fill="rgba(130,165,245,.14)"/>
<path class="area" fill="url(#ag)"/>
<g fill="none" stroke="rgba(110,140,220,.28)" stroke-width="1.2">
<path d="M0 168 C90 150,170 158,250 146 S390 128,448 142"/>
<path d="M0 192 C90 176,180 184,260 172 S390 156,448 168"/>
<path d="M0 216 C100 202,190 210,280 198 S400 186,448 194"/></g>
<line class="horizon" x1="18" x2="392" stroke="#ffb340" stroke-width="1.6" stroke-dasharray="5 6"/>
<path class="curve" fill="none" stroke="#2f8bff" stroke-width="3.2" stroke-linecap="round"/>
<circle class="halo" r="13" fill="rgba(255,160,40,.25)"/>
<circle class="pt" r="7" fill="#ff9500" stroke="#fff" stroke-width="3"/>
<path class="tri" d="M392 0 l11 6 l-11 6 Z" fill="#ff9500"/></svg>
<div class="head"><span class="el"><i>▲▲</i>&nbsp; ELEVATION</span><span class="gr">+10.3° GRADE</span></div>
<div class="stem"></div>
<div class="tagpill"><i>▲</i><b class="v">1,842 m</b><span class="gain">+124 m Gain</span></div>
<div class="axis"><span>2,200m</span><span>2,000m</span><span>1,800m</span><span>1,600m</span></div>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const svg=q('svg'),curve=q('.curve');
curve.setAttribute('d','M0 186 C60 184,96 172,140 174 C180 176,202 150,226 146 C256 141,292 144,330 132 C368 118,420 128,448 152');
q('.area').setAttribute('d',curve.getAttribute('d')+' L448 248 L0 248 Z');
const L=curve.getTotalLength();
/* y 62..196 maps to 2200..1600 */
const set=fx=>{let lo=0,hi=1,p;
 for(let i=0;i<24;i++){const mid=(lo+hi)/2;p=curve.getPointAtLength(L*mid);
  if(p.x<fx*448)lo=mid;else hi=mid;}
 p=curve.getPointAtLength(L*(lo+hi)/2);
 const alt=Math.round(1842+(146-p.y)*4.5);
 q('.pt').setAttribute('cx',p.x);q('.pt').setAttribute('cy',p.y);
 const halo=q('.halo');halo.setAttribute('cx',p.x);halo.setAttribute('cy',p.y);
 const hz=q('.horizon');hz.setAttribute('y1',p.y);hz.setAttribute('y2',p.y);
 q('.tri').setAttribute('transform',`translate(0 ${p.y-6})`);
 q('.v').textContent=alt.toLocaleString()+' m';
 q('.gain').textContent=(alt-1718>=0?'+':'')+(alt-1718)+' m Gain';
 const p2=curve.getPointAtLength(Math.min(L,L*(lo+hi)/2+14));
 const grade=(p.y-p2.y)/Math.max(1,p2.x-p.x)*68;
 q('.gr').textContent=(grade>=0?'+':'')+grade.toFixed(1)+'° GRADE';
 const tag=q('.tagpill');tag.style.left=Math.max(24,Math.min(76,p.x/448*100))+'%';
 const stem=q('.stem');stem.style.left=`calc(${p.x}*var(--u))`;
 stem.style.top=`calc(128*var(--u))`;stem.style.height=`calc(${Math.max(0,p.y-128)}*var(--u))`;
 return alt;};
let cur=set(.585);
const drag=e=>{const r=svg.getBoundingClientRect();cur=set(Math.max(.02,Math.min(.87,(e.clientX-r.left)/r.width)));};
this.on(svg,'pointerdown',e=>{svg.setPointerCapture(e.pointerId);drag(e);
 const mv=ev=>drag(ev),up=()=>{svg.removeEventListener('pointermove',mv);svg.removeEventListener('pointerup',up);
  this.emit({value:cur,label:'altitude'});};
 svg.addEventListener('pointermove',mv);svg.addEventListener('pointerup',up);});
this.on(svg,'pointermove',e=>{if(e.pointerType==='mouse'&&e.buttons===0)drag(e);});

    }
  }
  customElements.define(tag,El);
})();
