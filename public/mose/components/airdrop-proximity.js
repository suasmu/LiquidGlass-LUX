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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#1c1e24;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none;cursor:pointer}
.phone{position:absolute;top:50%;width:calc(128*var(--u));height:calc(216*var(--u));border-radius:calc(30*var(--u));background:linear-gradient(160deg,#ffffff,#eef0f4);border:1px solid #e3e6ec;box-shadow:0 calc(24*var(--u)) calc(48*var(--u)) rgba(30,40,75,.15),inset 0 1px 0 #fff;transition:transform .7s cubic-bezier(.28,1.35,.36,1)}
.phone.left{left:calc(132*var(--u));transform:translateY(-54%)}
.phone.right{right:calc(132*var(--u));transform:translateY(-54%)}
.stage.sending .phone.left{transform:translateY(-54%) translateX(calc(14*var(--u)))}
.stage.sending .phone.right{transform:translateY(-54%) translateX(calc(-14*var(--u)))}
.notch{position:absolute;left:50%;top:calc(13*var(--u));transform:translateX(-50%);width:calc(40*var(--u));height:calc(9*var(--u));border-radius:99px;background:#2b2e38}
.photo{position:absolute;left:50%;top:calc(74*var(--u));transform:translateX(-50%);width:calc(64*var(--u));height:calc(64*var(--u));border-radius:calc(17*var(--u));background:linear-gradient(150deg,#3f9bf0,#0a6cff);display:grid;place-items:center;box-shadow:0 calc(12*var(--u)) calc(24*var(--u)) rgba(10,108,255,.35);transition:all .7s cubic-bezier(.3,1.3,.36,1)}
.stage.sent .photo{transform:translateX(-50%) scale(.86)}
.photo svg{width:calc(36*var(--u));height:calc(36*var(--u))}
.ringwrap{position:absolute;left:50%;top:calc(74*var(--u));transform:translateX(-50%);width:calc(64*var(--u));height:calc(64*var(--u))}
.ringwrap svg{width:100%;height:100%;transform:rotate(-90deg)}
.ringwrap .track{fill:none;stroke:#e6e9f0;stroke-width:5;stroke-dasharray:4 7;stroke-linecap:round}
.ringwrap .prog{fill:none;stroke:#0a84ff;stroke-width:5;stroke-linecap:round;stroke-dasharray:176;stroke-dashoffset:176;transition:stroke-dashoffset .1s linear}
.check{position:absolute;inset:0;display:grid;place-items:center;font-size:calc(28*var(--u));font-weight:800;color:#30a84f;opacity:0;transform:scale(.5);transition:all .5s cubic-bezier(.3,1.6,.4,1)}
.stage.sent .check{opacity:1;transform:scale(1)}
.name{position:absolute;left:0;right:0;bottom:calc(30*var(--u));text-align:center;font-size:calc(12.5*var(--u));font-weight:620;color:#8a8e99}
.waves{position:absolute;left:50%;top:calc(172*var(--u));transform:translate(-50%,-50%);width:calc(120*var(--u));height:calc(120*var(--u))}
.waves i{position:absolute;left:50%;top:50%;border:calc(2.5*var(--u)) solid rgba(10,132,255,.4);border-radius:50%;transform:translate(-50%,-50%)}
.waves i:nth-child(1){width:calc(34*var(--u));height:calc(34*var(--u));opacity:.85}
.waves i:nth-child(2){width:calc(66*var(--u));height:calc(66*var(--u));opacity:.5}
.waves i:nth-child(3){width:calc(100*var(--u));height:calc(100*var(--u));opacity:.28}
.stage.sending .waves i{animation:pulse 1.15s ease-out infinite}
.stage.sending .waves i:nth-child(2){animation-delay:.2s}
.stage.sending .waves i:nth-child(3){animation-delay:.4s}
@keyframes pulse{0%{transform:translate(-50%,-50%) scale(.72);opacity:.9}100%{transform:translate(-50%,-50%) scale(1.18);opacity:.12}}
.hint{position:absolute;left:50%;bottom:calc(42*var(--u));transform:translateX(-50%);color:#9a9eaa;font-size:calc(13.5*var(--u));font-weight:560}
.stage.sent .hint{color:#30a84f;font-weight:700}
</style><div class="stage">
<div class="waves"><i></i><i></i><i></i></div>
<div class="phone left"><div class="notch"></div>
<div class="photo"><svg viewBox="0 0 24 24" fill="none"><circle cx="8.5" cy="8" r="2.4" fill="#fff"/><path d="M3 19l5.5-6 3.5 4L16 12l5 7z" fill="#fff"/></svg></div>
<div class="name">iPhone</div></div>
<div class="phone right"><div class="notch"></div>
<div class="ringwrap"><svg viewBox="0 0 64 64"><circle class="track" cx="32" cy="32" r="28"/><circle class="prog" cx="32" cy="32" r="28"/></svg><div class="check">&#10003;</div></div>
<div class="name">MacBook</div></div>
<div class="hint">Tap to send</div>
</div>`;
      const q=s=>root.querySelector(s);
      let busy=false,done=false,timer=null;
      this.on(q('.stage'),'click',()=>{
        if(busy)return;
        if(done){
          done=false;q('.stage').classList.remove('sent');
          q('.prog').style.strokeDashoffset='176';
          q('.hint').textContent='Tap to send';
          this.emit({value:0,label:'Reset'});return;
        }
        busy=true;
        const st=q('.stage');st.classList.add('sending');
        let p=0;
        timer=setInterval(()=>{
          p=Math.min(100,p+3);
          q('.prog').style.strokeDashoffset=String(176*(1-p/100));
          q('.hint').textContent='Sending '+p+'%';
          if(p>=100){
            clearInterval(timer);timer=null;busy=false;done=true;
            st.classList.remove('sending');st.classList.add('sent');
            q('.hint').textContent='Sent \u00b7 tap to reset';
            this.emit({value:100,label:'Sent'});
          }
        },42);
        this._timers.push(timer);
        this.emit({value:0,label:'Sending'});
      });
    }
  }
  customElements.define(tag,El);
})();
