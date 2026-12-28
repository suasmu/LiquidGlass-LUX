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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fdfdfe;overflow:hidden;user-select:none;transition:background .6s}
.pill{background:#fff;border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(14*var(--u)) calc(36*var(--u)) rgba(35,45,90,.13),0 calc(2*var(--u)) calc(8*var(--u)) rgba(35,45,90,.07),inset 0 1px 0 #fff}

.sky{position:absolute;inset:0;pointer-events:none}
.sky svg{position:absolute;inset:0;width:100%;height:100%}
.stars{position:absolute;inset:0;transition:opacity .6s}
.stars i{position:absolute;width:calc(3*var(--u));height:calc(3*var(--u));border-radius:50%;background:#fff;box-shadow:0 0 calc(6*var(--u)) rgba(255,255,255,.9)}
.sun{position:absolute;width:calc(34*var(--u));height:calc(34*var(--u));border-radius:50%;transform:translate(-50%,-50%);
 background:radial-gradient(circle at 38% 35%,#fff8d6,#ffd34d 55%,#ff9d2e);
 box-shadow:0 0 calc(26*var(--u)) calc(8*var(--u)) rgba(255,190,60,.55),0 0 calc(70*var(--u)) calc(26*var(--u)) rgba(255,160,60,.28);
 transition:left .45s cubic-bezier(.3,1.2,.4,1),top .45s cubic-bezier(.3,1.2,.4,1),opacity .45s}
.horizon{position:absolute;left:6%;right:6%;top:62%;height:1px;background:linear-gradient(90deg,transparent,rgba(120,140,190,.45),transparent)}
.phase{position:absolute;left:50%;top:calc(26*var(--u));transform:translateX(-50%);font-size:calc(13*var(--u));font-weight:650;letter-spacing:.14em;text-transform:uppercase;color:rgba(90,105,145,.85);transition:color .6s}
.wrap{position:absolute;left:50%;top:64%;transform:translate(-50%,-50%);width:calc(320*var(--u));height:calc(150*var(--u))}
.pill{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);height:calc(64*var(--u));border-radius:99px;display:flex;align-items:center;justify-content:center;gap:calc(10*var(--u));cursor:ns-resize;touch-action:none}
.col{position:relative;width:calc(56*var(--u));text-align:center;font-size:calc(27*var(--u));font-weight:700;letter-spacing:.01em;font-variant-numeric:tabular-nums}
.col.ampm{width:calc(52*var(--u));font-size:calc(17*var(--u));font-weight:650;margin-left:calc(16*var(--u))}
.colon{font-size:calc(24*var(--u));font-weight:600;color:#17181d;margin:0 calc(-4*var(--u))}
.ghost{position:absolute;left:0;right:0;text-align:center;color:#c3c9d6;font-variant-numeric:tabular-nums;pointer-events:none;transition:opacity .2s,color .6s}
.ghost span{display:inline-block;width:calc(56*var(--u));font-size:calc(19*var(--u));font-weight:600}
.ghost .sp{width:calc(24*var(--u))}
.ghost .ap{width:calc(52*var(--u));font-size:calc(13*var(--u));margin-left:calc(16*var(--u))}
.g1{top:calc(6*var(--u))}.g2{bottom:calc(6*var(--u));opacity:.75}
</style><div class="stage">
<div class="sky"><div class="stars"></div>
<svg viewBox="0 0 680 400" preserveAspectRatio="none"><path d="M70 248 A 290 190 0 0 1 610 248" fill="none" stroke="rgba(130,150,200,.4)" stroke-width="1.6" stroke-dasharray="3 7" stroke-linecap="round"/></svg>
<div class="horizon"></div><div class="sun"></div><div class="phase"></div></div>
<div class="wrap">
<div class="ghost g1"><span class="gh"></span><span class="sp"></span><span class="gm"></span><span class="ap gap"></span></div>
<div class="pill"><div class="col ch"></div><div class="colon">:</div><div class="col cm"></div><div class="col ampm ca"></div></div>
<div class="ghost g2"><span class="gh"></span><span class="sp"></span><span class="gm"></span><span class="ap gap"></span></div>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

let h=9,m=41,ap='AM';
const pad=n=>String(n).padStart(2,'0');
/* 星星固定散布，夜里显形 */
q('.stars').innerHTML=[[8,14],[18,30],[30,10],[44,22],[58,12],[70,28],[82,16],[92,34],[14,44],[88,46],[38,38],[64,42]]
 .map(p=>`<i style="left:${p[0]}%;top:${p[1]}%"></i>`).join('');
/* 昼夜关键帧：[小时, 天顶色, 地平色]，其间线性插值 */
const KEYS=[[0,'#0a1030','#1c2a52'],[4.5,'#0a1030','#24335e'],[6,'#3a4a8a','#ff9d5c'],[7.5,'#6fb7f2','#ffe3b3'],
 [12,'#7ec8f7','#e8f7ff'],[16.5,'#6fb2ee','#ffe9c4'],[18,'#4a5aa8','#ff8f52'],[19.5,'#1a2450','#5a3a6e'],[21,'#0a1030','#1c2a52'],[24,'#0a1030','#1c2a52']];
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
const mix=(a,b,t)=>'rgb('+rgb(a).map((v,i)=>Math.round(v+(rgb(b)[i]-v)*t)).join(',')+')';
const skyAt=t=>{for(let i=0;i<KEYS.length-1;i++){const a=KEYS[i],b=KEYS[i+1];
  if(t>=a[0]&&t<=b[0]){const k=(t-a[0])/(b[0]-a[0]||1);return[mix(a[1],b[1],k),mix(a[2],b[2],k)];}}return[KEYS[0][1],KEYS[0][2]];};
const renderSky=()=>{
 const t24=(h%12)+(ap==='PM'?12:0)+m/60;
 const [top,bot]=skyAt(t24);
 q('.stage').style.background=`linear-gradient(180deg,${top} 0%,${bot} 62%,${bot} 100%)`;
 /* 太阳沿天弧：6:00 东升(左地平) → 12:00 最高 → 18:00 西落(右地平)，夜里沉到地平下 */
 const dayT=(t24-6)/12, ang=Math.PI*(1-dayT);
 const x=50+40*Math.cos(ang), y=62-44*Math.sin(ang);
 const sun=q('.sun');sun.style.left=x+'%';sun.style.top=y+'%';
 sun.style.opacity=(dayT<-0.06||dayT>1.06)?'0':'1';
 const night=(t24<5.2||t24>19.6)?1:(t24<6.6||t24>18.4)?.45:0;
 q('.stars').style.opacity=night;
 q('.phase').textContent=t24<5?'Night':t24<7.5?'Sunrise':t24<11?'Morning':t24<14?'Midday':t24<17.5?'Afternoon':t24<19.5?'Sunset':'Night';
 q('.phase').style.color=night?'rgba(200,212,245,.9)':'rgba(70,90,135,.85)';
 qa('.ghost').forEach(g=>g.style.color=night?'rgba(190,202,235,.75)':'#c3c9d6');
};
const render=()=>{
 q('.ch').textContent=pad(h);q('.cm').textContent=pad(m);q('.ca').textContent=ap;
 const ph=h===1?12:h-1,nh=h===12?1:h+1,pm=(m+59)%60,nm=(m+1)%60,o=ap==='AM'?'PM':'AM';
 const g=qa('.ghost');
 g[0].querySelector('.gh').textContent=pad(ph);g[0].querySelector('.gm').textContent=pad(pm);g[0].querySelector('.gap').textContent=o;
 g[1].querySelector('.gh').textContent=pad(nh);g[1].querySelector('.gm').textContent=pad(nm);g[1].querySelector('.gap').textContent=o;
 renderSky();
};
const step=(col,d)=>{
 if(col===0){h=((h-1+d+12)%12)+1;}
 else if(col===1){m=(m+d+60)%60;}
 else{ap=ap==='AM'?'PM':'AM';}
 render();this.emit({value:pad(h)+':'+pad(m)+' '+ap,label:'time'});
};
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
