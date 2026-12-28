(() => {
  const tag='motion-time-wheel-arc';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#ffffff;overflow:hidden;user-select:none}
.pill{background:#fff;border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(14*var(--u)) calc(36*var(--u)) rgba(35,45,90,.13),0 calc(2*var(--u)) calc(8*var(--u)) rgba(35,45,90,.07),inset 0 1px 0 #fff}
.arc{position:absolute;left:50%;top:calc(8*var(--u));transform:translateX(-50%);width:calc(330*var(--u));height:calc(185*var(--u));pointer-events:none}
.wrap{position:absolute;left:50%;top:calc(250*var(--u));transform:translate(-50%,-50%);width:calc(344*var(--u));height:calc(210*var(--u))}
.pill{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);height:calc(68*var(--u));border-radius:99px;display:flex;align-items:center;justify-content:center;gap:calc(8*var(--u));cursor:ns-resize;touch-action:none;background:linear-gradient(180deg,#fff,#fbfcfe)}
.col{position:relative;width:calc(58*var(--u));text-align:center;font-size:calc(30*var(--u));font-weight:750;letter-spacing:.01em;font-variant-numeric:tabular-nums}
.col.ampm{width:calc(58*var(--u));font-size:calc(19*var(--u));font-weight:750;margin-left:calc(26*var(--u));color:#ff9500;transition:color .4s}
.colon{font-size:calc(24*var(--u));font-weight:700;margin:0 calc(-6*var(--u))}
.ghost{position:absolute;left:0;right:0;display:flex;justify-content:center;gap:calc(8*var(--u));color:#c6cbd6;font-variant-numeric:tabular-nums;pointer-events:none}
.ghost span{width:calc(58*var(--u));text-align:center;font-size:calc(25*var(--u));font-weight:650}
.ghost .sp{width:calc(12*var(--u))}
.ghost .ap{font-size:calc(15*var(--u));margin-left:calc(26*var(--u));padding-top:calc(6*var(--u))}
.g1{top:calc(38*var(--u))}.g2{bottom:calc(38*var(--u))}
.g0{top:calc(8*var(--u));opacity:.45;transform:scale(.86)}.g3{bottom:calc(8*var(--u));opacity:.45;transform:scale(.86)}
</style><div class="stage">
<svg class="arc" viewBox="0 0 330 185"><path class="track" d="M25 175 A150 150 0 0 1 305 175" fill="none" stroke="#d8dce6" stroke-width="2.4" stroke-dasharray="2 8" stroke-linecap="round"/><path class="prog" fill="none" stroke="#ff9500" stroke-width="3" stroke-linecap="round"/><circle class="halo" r="26" fill="rgba(255,170,40,.20)"/><circle class="sun" r="11" fill="#ff9f0a"/></svg>
<div class="wrap">
<div class="ghost g0"><span class="gh"></span><span class="sp"></span><span class="gm"></span><span class="ap"></span></div>
<div class="ghost g1"><span class="gh"></span><span class="sp"></span><span class="gm"></span><span class="ap gap"></span></div>
<div class="pill"><div class="col ch"></div><div class="colon">:</div><div class="col cm"></div><div class="col ampm ca"></div></div>
<div class="ghost g2"><span class="gh"></span><span class="sp"></span><span class="gm"></span><span class="ap gap"></span></div>
<div class="ghost g3"><span class="gh"></span><span class="sp"></span><span class="gm"></span><span class="ap"></span></div>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
let h=9,m=41,ap='AM';
const pad=n=>String(n).padStart(2,'0');
const render=()=>{
 q('.ch').textContent=pad(h);q('.cm').textContent=pad(m);
 const ca=q('.ca');ca.textContent=ap;ca.style.color=ap==='AM'?'#ff9500':'#4f46e5';
 const rows=[[-2],[ -1],[1],[2]],gs=qa('.ghost');
 rows.forEach(([d],i)=>{const hh=((h-1+d)%12+12)%12+1,mm=((m+d)%60+60)%60;
   gs[i].querySelector('.gh').textContent=pad(hh);gs[i].querySelector('.gm').textContent=pad(mm);
   const g=gs[i].querySelector('.gap');if(g)g.textContent=ap==='AM'?'PM':'AM';});
 const t24=(h%12)+(ap==='PM'?12:0)+m/60;
 const frac=Math.max(0,Math.min(1,(t24-6)/12)),ang=Math.PI*(1-frac);
 const cx=165+150*Math.cos(ang),cy=175-150*Math.sin(ang);
 const sun=q('.sun'),halo=q('.halo');
 sun.setAttribute('cx',cx);sun.setAttribute('cy',cy);halo.setAttribute('cx',cx);halo.setAttribute('cy',cy);
 const night=t24<6||t24>18;
 sun.setAttribute('fill',night?'#5b6ee1':'#ff9f0a');
 q('.prog').setAttribute('d',`M25 175 A150 150 0 0 1 ${cx} ${cy}`);
 q('.prog').setAttribute('stroke',night?'#5b6ee1':'#ff9500');
};
const step=(col,d)=>{if(col===0)h=((h-1+d)%12+12)%12+1;else if(col===1)m=((m+d)%60+60)%60;else ap=ap==='AM'?'PM':'AM';
 render();this.emit({value:pad(h)+':'+pad(m)+' '+ap,label:'time'});};
render();
qa('.col').forEach((c,i)=>{
 this.on(c,'wheel',e=>{e.preventDefault();step(i,e.deltaY>0?1:-1);},{passive:false});
 let y=null,acc=0;
 this.on(c,'pointerdown',e=>{y=e.clientY;acc=0;c.setPointerCapture(e.pointerId);});
 this.on(c,'pointermove',e=>{if(y===null)return;acc+=y-e.clientY;y=e.clientY;
   while(acc>16){step(i,1);acc-=16;}while(acc<-16){step(i,-1);acc+=16;}});
 this.on(c,'pointerup',()=>y=null);this.on(c,'pointercancel',()=>y=null);
});

    }
  }
  customElements.define(tag,El);
})();
