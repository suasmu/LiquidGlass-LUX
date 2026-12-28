(() => {
  const tag='motion-airdrop-proximity';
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
.waves{position:absolute;left:50%;top:51%;width:0;height:0}
.waves i{position:absolute;left:0;top:0;border-radius:50%;transform:translate(-50%,-50%);border:calc(1.6*var(--u)) solid rgba(10,132,255,.38);opacity:0}
.waves .core{border:0;background:radial-gradient(circle,rgba(140,205,255,.55),rgba(140,205,255,0) 68%)}
.stage.sending .waves i,.stage.sent .waves i{animation:pulse 2.1s ease-out infinite}
.stage.sent .waves i{border-color:rgba(34,197,94,.4)}
.waves i:nth-child(2){animation-delay:.55s!important}.waves i:nth-child(3){animation-delay:1.1s!important}
@keyframes pulse{0%{width:calc(110*var(--u));height:calc(110*var(--u));opacity:.9}100%{width:calc(340*var(--u));height:calc(340*var(--u));opacity:0}}
.phone{position:absolute;top:50%;width:calc(108*var(--u));height:calc(240*var(--u));border-radius:calc(30*var(--u));background:linear-gradient(160deg,#ffffff,#eef0f4);border:1px solid #e3e6ec;box-shadow:0 calc(26*var(--u)) calc(50*var(--u)) rgba(30,40,75,.17),inset 0 1px 0 #fff;transition:all .75s cubic-bezier(.28,1.3,.36,1);z-index:2}
.phone.left{left:calc(132*var(--u));transform:translateY(-49%)}
.phone.right{right:calc(132*var(--u));transform:translateY(-49%)}
.stage.sending .phone.left{transform:translateY(-49%) translateX(calc(16*var(--u)))}
.stage.sending .phone.right,.stage.sent .phone.right{transform:translateY(-49%) translateX(calc(-16*var(--u)))}
.stage.sent .phone.right{background:linear-gradient(160deg,#5eead4,#22c55e 70%);border-color:rgba(255,255,255,.4);box-shadow:0 calc(26*var(--u)) calc(54*var(--u)) rgba(34,197,94,.42)}
.notch{position:absolute;left:50%;top:calc(13*var(--u));transform:translateX(-50%);width:calc(38*var(--u));height:calc(9*var(--u));border-radius:99px;background:#2b2e38}
.photo{position:absolute;left:50%;top:calc(68*var(--u));transform:translateX(-50%);width:calc(52*var(--u));height:calc(52*var(--u));border-radius:calc(16*var(--u));background:linear-gradient(150deg,#3f9bf0,#0a6cff);display:grid;place-items:center;box-shadow:0 calc(12*var(--u)) calc(24*var(--u)) rgba(10,108,255,.35);transition:opacity .6s}
.stage.sending .photo,.stage.sent .photo{opacity:.35}
.photo svg{width:calc(34*var(--u));height:calc(34*var(--u))}
.fly{position:absolute;left:calc(165*var(--u));top:calc(184*var(--u));width:calc(52*var(--u));height:calc(52*var(--u));border-radius:calc(16*var(--u));background:linear-gradient(150deg,#7dd3fc,#0a84ff);display:grid;place-items:center;box-shadow:0 calc(16*var(--u)) calc(34*var(--u)) rgba(10,108,255,.4);opacity:0;z-index:4;transition:all .95s cubic-bezier(.35,.9,.3,1)}
.fly svg{width:calc(32*var(--u));height:calc(32*var(--u))}
.stage.sending .fly{opacity:1;left:calc(304*var(--u));width:calc(72*var(--u));height:calc(46*var(--u));border-radius:99px;top:calc(189*var(--u))}
.stage.sent .fly{opacity:0;left:calc(463*var(--u));width:calc(52*var(--u));height:calc(52*var(--u));border-radius:calc(16*var(--u));top:calc(184*var(--u))}
.ringwrap{position:absolute;left:50%;top:calc(68*var(--u));transform:translateX(-50%);width:calc(52*var(--u));height:calc(52*var(--u))}
.ringwrap svg{width:100%;height:100%;transform:rotate(-90deg)}
.ringwrap .track{fill:none;stroke:#e6e9f0;stroke-width:4;stroke-dasharray:3 6;stroke-linecap:round}
.ringwrap .prog{fill:none;stroke:#0a84ff;stroke-width:4.5;stroke-linecap:round;stroke-dasharray:160;stroke-dashoffset:160;transition:stroke-dashoffset .1s linear}
.stage.sent .ringwrap{opacity:0}
.sent-mark{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(4*var(--u));color:#fff;opacity:0;transform:scale(.7);transition:all .55s cubic-bezier(.3,1.55,.4,1)}
.stage.sent .sent-mark{opacity:1;transform:scale(1)}
.sent-mark .ck{font-size:calc(34*var(--u));font-weight:800;line-height:1}
.sent-mark .tx{font-size:calc(13*var(--u));font-weight:700}
</style><div class="stage">
<div class="waves"><i class="core"></i><i></i><i></i></div>
<div class="phone left"><div class="notch"></div>
<div class="photo"><svg viewBox="0 0 24 24" fill="none"><circle cx="8.5" cy="8" r="2.4" fill="#fff"/><path d="M3 19l5.5-6 3.5 4L16 12l5 7z" fill="#fff"/></svg></div></div>
<div class="phone right"><div class="notch"></div>
<div class="ringwrap"><svg viewBox="0 0 58 58"><circle class="track" cx="29" cy="29" r="25.5"/><circle class="prog" cx="29" cy="29" r="25.5"/></svg></div>
<div class="sent-mark"><span class="ck">&#10003;</span><span class="tx">Sent</span></div></div>
<div class="fly"><svg viewBox="0 0 24 24" fill="none"><circle cx="8.5" cy="8" r="2.4" fill="#fff"/><path d="M3 19l5.5-6 3.5 4L16 12l5 7z" fill="#fff"/></svg></div>
</div>`;
      const q=s=>root.querySelector(s);
      let phase=0,auto=true,idle=null,timer=null;
      const set=p=>{
        phase=p;const st=q('.stage');
        st.classList.toggle('sending',p===1);
        st.classList.toggle('sent',p===2);
        if(timer){clearInterval(timer);timer=null;}
        if(p===1){
          let v=0;
          timer=setInterval(()=>{v=Math.min(100,v+4);
            q('.prog').style.strokeDashoffset=String(160*(1-v/100));
            if(v>=100){clearInterval(timer);timer=null;}},36);
          this._timers.push(timer);
        }else if(p===0){q('.prog').style.strokeDashoffset='160';}
      };
      this.every(1900,()=>{ if(auto) set((phase+1)%4===3?0:(phase+1)%4); });
      this.on(q('.stage'),'click',()=>{
        auto=false;set((phase+1)%3);
        this.emit({value:phase===2?100:phase,label:['Ready','Sending','Sent'][phase]});
        if(idle)clearTimeout(idle);
        idle=setTimeout(()=>{auto=true;},8000);this._timers.push(idle);
      });
    }
  }
  customElements.define(tag,El);
})();
