(() => {
  const tag='motion-magnetic-timeline';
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
      const bars=(n,seed)=>Array.from({length:n},(_,i)=>{
        const h=8+Math.abs(Math.sin(i*1.7+seed)*20)+((i*7+seed)%5);
        return `<i style="height:calc(${h.toFixed(0)}*var(--u))"></i>`;
      }).join('');
      root.innerHTML=`<style>
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#1c1e24;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
.card{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(512*var(--u));padding:calc(30*var(--u)) calc(26*var(--u)) calc(26*var(--u));border-radius:calc(26*var(--u));background:#fff;box-shadow:0 calc(24*var(--u)) calc(52*var(--u)) rgba(30,40,80,.13);border:1px solid #eef0f4}
.track{position:relative}
.clips{display:flex;gap:calc(8*var(--u))}
.clip{height:calc(74*var(--u));border-radius:calc(14*var(--u));overflow:hidden;position:relative}
.clip svg{position:absolute;inset:0;width:100%;height:100%}
.c1{flex:1.05;background:linear-gradient(150deg,#7cc7f5,#2f9df0)}
.c2{flex:1.5;background:linear-gradient(150deg,#ffc46b,#ff8a3c)}
.c3{flex:1.25;background:linear-gradient(150deg,#c99bf5,#8b5cf6)}
.audio{display:flex;gap:calc(8*var(--u));margin-top:calc(10*var(--u))}
.wave{height:calc(42*var(--u));border-radius:calc(10*var(--u));display:flex;align-items:center;gap:calc(3*var(--u));padding:0 calc(10*var(--u));overflow:hidden}
.wave i{width:calc(3*var(--u));border-radius:99px;flex:none}
.w1{flex:1.05;background:#eef7ee}.w1 i{background:#34c759}
.w2{flex:1.5;background:#eef7ee}.w2 i{background:#2fbf71}
.w3{flex:1.25;background:#e8f4fc}.w3 i{background:#3aa0e8}
.playhead{position:absolute;top:calc(-16*var(--u));bottom:calc(-8*var(--u));width:calc(2.5*var(--u));background:#0a84ff;border-radius:99px;transform:translateX(-50%);cursor:ew-resize;touch-action:none;z-index:4}
.playhead::before{content:'';position:absolute;left:50%;top:calc(-4*var(--u));transform:translateX(-50%);width:calc(20*var(--u));height:calc(20*var(--u));border-radius:50%;background:#0a84ff;box-shadow:0 calc(4*var(--u)) calc(12*var(--u)) rgba(10,132,255,.45),inset 0 0 0 calc(3*var(--u)) #fff}
.playhead.snapped::before{transform:translateX(-50%) scale(1.22)}
.time{position:absolute;right:calc(26*var(--u));top:calc(14*var(--u));font-size:calc(12*var(--u));font-weight:650;color:#9a9eaa;font-variant-numeric:tabular-nums}
</style><div class="stage"><div class="card">
<div class="time">00:03.2</div>
<div class="track">
<div class="clips">
<div class="clip c1"><svg viewBox="0 0 140 74" preserveAspectRatio="none"><path d="M0 52 C 30 30, 55 58, 85 40 S 125 26, 140 34 L140 74 L0 74Z" fill="rgba(255,255,255,.35)"/></svg></div>
<div class="clip c2"><svg viewBox="0 0 190 74" preserveAspectRatio="none"><path d="M0 46 C 45 18, 80 60, 120 36 S 170 22, 190 30 L190 74 L0 74Z" fill="rgba(255,255,255,.35)"/></svg></div>
<div class="clip c3"><svg viewBox="0 0 160 74" preserveAspectRatio="none"><path d="M0 50 C 40 28, 75 56, 110 38 S 145 26, 160 32 L160 74 L0 74Z" fill="rgba(255,255,255,.35)"/></svg></div>
</div>
<div class="audio">
<div class="wave w1">${bars(16,2)}</div>
<div class="wave w2">${bars(24,5)}</div>
<div class="wave w3">${bars(20,9)}</div>
</div>
<div class="playhead"></div>
</div></div></div>`;
      const q=s=>root.querySelector(s);
      const track=q('.track'),head=q('.playhead'),time=q('.time');
      // clip boundaries as fractions of track width (flex 1.05/1.5/1.25 + gaps approx)
      const snaps=[0,.272,.665,1];
      let frac=.16,drag=false;
      const render=()=>{
        head.style.left=(frac*100)+'%';
        const sec=frac*20;
        time.textContent='00:'+String(Math.floor(sec)).padStart(2,'0')+'.'+Math.floor((sec%1)*10);
      };
      render();
      const move=e=>{
        const r=track.getBoundingClientRect();
        let f=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
        let snapped=false;
        for(const s of snaps){if(Math.abs(f-s)<.035){f=s;snapped=true;break;}}
        frac=f;head.classList.toggle('snapped',snapped);render();
        return snapped;
      };
      this.on(head,'pointerdown',e=>{drag=true;head.setPointerCapture(e.pointerId);move(e);});
      this.on(track,'pointerdown',e=>{if(e.target!==head){drag=true;move(e);}});
      this.on(head,'pointermove',e=>{if(drag)move(e);});
      this.on(track,'pointermove',e=>{if(drag)move(e);});
      const up=()=>{if(!drag)return;drag=false;this.emit({value:Math.round(frac*200)/10,label:'Playhead'});};
      this.on(head,'pointerup',up);this.on(track,'pointerup',up);
    }
  }
  customElements.define(tag,El);
})();
