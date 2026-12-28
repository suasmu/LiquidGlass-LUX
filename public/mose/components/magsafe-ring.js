(() => {
  const tag='motion-magsafe-ring';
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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#1c1e24;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none;cursor:pointer}
.phone{position:absolute;left:50%;top:50%;width:calc(172*var(--u));height:calc(300*var(--u));transform:translate(-58%,-50%);border-radius:calc(38*var(--u));background:linear-gradient(155deg,#ffffff,#eef0f4);border:1px solid #e3e6ec;box-shadow:0 calc(28*var(--u)) calc(52*var(--u)) rgba(30,40,75,.16),inset 0 1px 0 #fff;transition:transform .55s cubic-bezier(.28,1.4,.36,1)}
.stage.snap .phone{transform:translate(-58%,-50%) scale(1.025)}
.cam{position:absolute;left:calc(20*var(--u));top:calc(20*var(--u));width:calc(62*var(--u));height:calc(62*var(--u));border-radius:calc(20*var(--u));background:rgba(240,242,246,.9);box-shadow:inset 0 0 0 1px #e6e9ef}
.lens{position:absolute;width:calc(21*var(--u));height:calc(21*var(--u));border-radius:50%;background:radial-gradient(circle at 38% 34%,#9aa3b2,#4a5160 58%,#23272f);box-shadow:inset 0 0 0 calc(3*var(--u)) #d8dce4}
.l1{left:calc(8*var(--u));top:calc(8*var(--u))}.l2{right:calc(8*var(--u));top:calc(8*var(--u))}.l3{left:calc(8*var(--u));bottom:calc(8*var(--u))}
.ring{position:absolute;left:50%;top:calc(158*var(--u));width:calc(104*var(--u));height:calc(104*var(--u));transform:translate(-50%,-50%)}
.ring .track{fill:none;stroke:#e2e5ec;stroke-width:7}
.ring .prog{fill:none;stroke:#30d158;stroke-width:7;stroke-linecap:round;stroke-dasharray:289;stroke-dashoffset:289;transform:rotate(-90deg);transform-origin:center;transition:stroke-dashoffset .12s linear}
.ring .inner{fill:none;stroke:#eceef3;stroke-width:2}
.pill{position:absolute;left:50%;bottom:calc(34*var(--u));transform:translateX(-50%);width:calc(34*var(--u));height:calc(7*var(--u));border-radius:99px;background:#e2e5ec}
.badge{position:absolute;left:calc(408*var(--u));top:calc(238*var(--u));width:calc(72*var(--u));height:calc(72*var(--u));border-radius:50%;background:#fff;box-shadow:0 calc(16*var(--u)) calc(34*var(--u)) rgba(30,40,75,.18);display:grid;place-items:center;transition:all .55s cubic-bezier(.28,1.45,.36,1)}
.stage.snap .badge{left:calc(386*var(--u));top:calc(222*var(--u));background:#30d158}
.badge svg{width:calc(30*var(--u));height:calc(30*var(--u))}
.badge path{fill:#30d158;transition:fill .4s}
.stage.snap .badge path{fill:#fff}
.pct{position:absolute;left:50%;top:calc(158*var(--u));transform:translate(-50%,-50%);font-size:calc(21*var(--u));font-weight:730;color:#30a84f;opacity:0;transition:opacity .4s}
.stage.snap .pct{opacity:1}
.hint{position:absolute;left:50%;bottom:calc(34*var(--u));transform:translateX(-50%);color:#9a9eaa;font-size:calc(13.5*var(--u));font-weight:560}
</style><div class="stage">
<div class="phone">
<div class="cam"><span class="lens l1"></span><span class="lens l2"></span><span class="lens l3"></span></div>
<svg class="ring" viewBox="0 0 104 104"><circle class="inner" cx="52" cy="52" r="38"/><circle class="track" cx="52" cy="52" r="46"/><circle class="prog" cx="52" cy="52" r="46"/></svg>
<div class="pct">0%</div>
<div class="pill"></div>
</div>
<div class="badge"><svg viewBox="0 0 24 24"><path d="M13.2 2 4.6 13.4h5.2L8.6 22l8.8-11.6h-5.4L13.2 2z"/></svg></div>
<div class="hint">Tap to snap &amp; charge</div>
</div>`;
      const q=s=>root.querySelector(s);
      let on=false,pct=0,timer=null;
      this.on(q('.stage'),'click',()=>{
        on=!on;
        q('.stage').classList.toggle('snap',on);
        q('.hint').textContent=on?'Charging':'Tap to snap & charge';
        if(timer){clearInterval(timer);timer=null;}
        if(on){
          pct=0;
          timer=setInterval(()=>{
            pct=Math.min(100,pct+2);
            q('.pct').textContent=pct+'%';
            q('.prog').style.strokeDashoffset=String(289*(1-pct/100));
            if(pct>=100){clearInterval(timer);timer=null;q('.hint').textContent='Fully charged';}
          },55);
          this._timers.push(timer);
        }else{
          pct=0;q('.pct').textContent='0%';q('.prog').style.strokeDashoffset='289';
        }
        this.emit({value:on?1:0,label:on?'Charging':'Detached'});
      });
    }
  }
  customElements.define(tag,El);
})();
