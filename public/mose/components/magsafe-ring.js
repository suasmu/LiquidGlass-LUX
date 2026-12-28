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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
:host{color:#1c1e24}
.stage{cursor:pointer}
.rings{position:absolute;left:50%;top:calc(214*var(--u));width:0;height:0}
.rings i{position:absolute;left:0;top:0;border-radius:50%;transform:translate(-50%,-50%);border:calc(1.6*var(--u)) solid rgba(48,209,88,.4);opacity:0}
.stage.snap .rings i{animation:ring 1.9s ease-out infinite}
.rings i:nth-child(2){animation-delay:.6s!important}.rings i:nth-child(3){animation-delay:1.2s!important}
@keyframes ring{0%{width:calc(120*var(--u));height:calc(120*var(--u));opacity:.8}100%{width:calc(330*var(--u));height:calc(330*var(--u));opacity:0}}
.phone{position:absolute;left:50%;top:50%;width:calc(152*var(--u));height:calc(248*var(--u));transform:translate(-50%,-49%);border-radius:calc(40*var(--u));background:linear-gradient(155deg,#ffffff,#eef0f4);border:1px solid #e3e6ec;box-shadow:0 calc(30*var(--u)) calc(56*var(--u)) rgba(30,40,75,.17),inset 0 1px 0 #fff;transition:transform .55s cubic-bezier(.28,1.4,.36,1),box-shadow .55s}
.stage.snap .phone{transform:translate(-50%,-49%) scale(1.03);box-shadow:0 calc(30*var(--u)) calc(60*var(--u)) rgba(30,140,90,.24),0 0 calc(60*var(--u)) rgba(120,220,255,.35),inset 0 1px 0 #fff}
.lens{position:absolute;width:calc(15*var(--u));height:calc(15*var(--u));border-radius:50%;background:radial-gradient(circle at 38% 34%,#aab2c0,#565e6c 58%,#2a2e36);box-shadow:inset 0 0 0 calc(2.5*var(--u)) #dde1e8}
.l1{left:calc(20*var(--u));top:calc(20*var(--u))}.l2{left:calc(40*var(--u));top:calc(30*var(--u))}.l3{left:calc(20*var(--u));top:calc(42*var(--u))}
.ring{position:absolute;left:50%;top:calc(172*var(--u));width:calc(108*var(--u));height:calc(108*var(--u));transform:translate(-50%,-50%)}
.ring .track{fill:none;stroke:#e7eaf0;stroke-width:6}
.ring .prog{fill:none;stroke:#22c55e;stroke-width:6;stroke-linecap:round;stroke-dasharray:302;stroke-dashoffset:302;transform:rotate(-90deg);transform-origin:center;transition:stroke-dashoffset .1s linear}
.disc{position:absolute;left:50%;top:calc(172*var(--u));width:calc(82*var(--u));height:calc(82*var(--u));transform:translate(-50%,-50%) scale(.7);border-radius:50%;background:radial-gradient(circle at 38% 30%,#8ff0b2,#34d399 58%,#22c55e);box-shadow:0 calc(14*var(--u)) calc(30*var(--u)) rgba(34,197,94,.4),inset 0 1px 0 rgba(255,255,255,.65);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;opacity:0;transition:all .55s cubic-bezier(.3,1.45,.4,1)}
.stage.snap .disc{opacity:1;transform:translate(-50%,-50%) scale(1)}
.disc svg{width:calc(24*var(--u));height:calc(24*var(--u))}
.disc .pct{font-size:calc(14*var(--u));font-weight:750;font-variant-numeric:tabular-nums}
.badge{position:absolute;left:calc(420*var(--u));top:calc(228*var(--u));width:calc(58*var(--u));height:calc(58*var(--u));border-radius:50%;background:#fff;box-shadow:0 calc(16*var(--u)) calc(34*var(--u)) rgba(30,40,75,.18);display:grid;place-items:center;transition:all .6s cubic-bezier(.3,1.45,.4,1);z-index:3}
.stage.snap .badge{left:calc(340*var(--u));top:calc(214*var(--u));transform:translate(-50%,-50%) scale(.4);opacity:0}
.badge svg{width:calc(24*var(--u));height:calc(24*var(--u))}
.badge path{fill:#22c55e}
</style><div class="stage">
<div class="rings"><i></i><i></i><i></i></div>
<div class="phone">
<span class="lens l1"></span><span class="lens l2"></span><span class="lens l3"></span>
<svg class="ring" viewBox="0 0 108 108"><circle class="track" cx="54" cy="54" r="48"/><circle class="prog" cx="54" cy="54" r="48"/></svg>
<div class="disc"><svg viewBox="0 0 24 24"><path d="M13.2 2 4.6 13.4h5.2L8.6 22l8.8-11.6h-5.4L13.2 2z" fill="#fff"/></svg><span class="pct">68%</span></div>
</div>
<div class="badge"><svg viewBox="0 0 24 24"><path d="M13.2 2 4.6 13.4h5.2L8.6 22l8.8-11.6h-5.4L13.2 2z"/></svg></div>
</div>`;
      const q=s=>root.querySelector(s);
      let on=false,pct=68,timer=null,auto=true,idle=null;
      const render=()=>{q('.pct').textContent=pct+'%';
        q('.prog').style.strokeDashoffset=String(302*(1-pct/100));};
      const set=v=>{
        on=v;q('.stage').classList.toggle('snap',on);
        if(timer){clearInterval(timer);timer=null;}
        if(on){
          pct=68;render();
          timer=setInterval(()=>{
            pct=Math.min(100,pct+1);render();
            if(pct>=100){clearInterval(timer);timer=null;}
          },62);
          this._timers.push(timer);
        }
      };
      render();
      this.every(3600,()=>{ if(auto) set(!on); });
      this.on(q('.stage'),'click',()=>{
        auto=false;set(!on);
        this.emit({value:on?1:0,label:on?'Charging':'Detached'});
        if(idle)clearTimeout(idle);
        idle=setTimeout(()=>{auto=true;},8000);this._timers.push(idle);
      });
    }
  }
  customElements.define(tag,El);
})();
