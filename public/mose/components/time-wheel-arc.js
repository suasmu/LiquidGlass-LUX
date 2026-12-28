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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fdfdfe;overflow:hidden;user-select:none}
.pill{background:#fff;border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(14*var(--u)) calc(36*var(--u)) rgba(35,45,90,.13),0 calc(2*var(--u)) calc(8*var(--u)) rgba(35,45,90,.07),inset 0 1px 0 #fff}

.wrap{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(320*var(--u));height:calc(150*var(--u))}
.pill{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);height:calc(64*var(--u));border-radius:99px;display:flex;align-items:center;justify-content:center;gap:calc(10*var(--u));cursor:ns-resize;touch-action:none}
.col{position:relative;width:calc(56*var(--u));text-align:center;font-size:calc(27*var(--u));font-weight:700;letter-spacing:.01em;font-variant-numeric:tabular-nums}
.col.ampm{width:calc(52*var(--u));font-size:calc(17*var(--u));font-weight:650;margin-left:calc(16*var(--u))}
.colon{font-size:calc(24*var(--u));font-weight:600;color:#17181d;margin:0 calc(-4*var(--u))}
.ghost{position:absolute;left:0;right:0;text-align:center;color:#c3c9d6;font-variant-numeric:tabular-nums;pointer-events:none;transition:opacity .2s}
.ghost span{display:inline-block;width:calc(56*var(--u));font-size:calc(19*var(--u));font-weight:600}
.ghost .sp{width:calc(24*var(--u))}
.ghost .ap{width:calc(52*var(--u));font-size:calc(13*var(--u));margin-left:calc(16*var(--u))}
.g1{top:calc(6*var(--u))}.g2{bottom:calc(6*var(--u));opacity:.75}
</style><div class="stage"><div class="wrap">
<div class="ghost g1"><span class="gh"></span><span class="sp"></span><span class="gm"></span><span class="ap gap"></span></div>
<div class="pill"><div class="col ch"></div><div class="colon">:</div><div class="col cm"></div><div class="col ampm ca"></div></div>
<div class="ghost g2"><span class="gh"></span><span class="sp"></span><span class="gm"></span><span class="ap gap"></span></div>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

let h=9,m=41,ap='AM';
const pad=n=>String(n).padStart(2,'0');
const render=()=>{
 q('.ch').textContent=pad(h);q('.cm').textContent=pad(m);q('.ca').textContent=ap;
 const ph=h===1?12:h-1,nh=h===12?1:h+1,pm=(m+59)%60,nm=(m+1)%60,o=ap==='AM'?'PM':'AM';
 const g=qa('.ghost');
 g[0].querySelector('.gh').textContent=pad(ph);g[0].querySelector('.gm').textContent=pad(pm);g[0].querySelector('.gap').textContent=o;
 g[1].querySelector('.gh').textContent=pad(nh);g[1].querySelector('.gm').textContent=pad(nm);g[1].querySelector('.gap').textContent=o;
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
