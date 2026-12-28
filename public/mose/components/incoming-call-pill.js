(() => {
  const tag='motion-incoming-call-pill';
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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#1d1d1f;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#f0f0f4;overflow:hidden;user-select:none}
.seg{position:relative;display:flex;background:rgba(150,155,175,.16);border-radius:99px;padding:calc(4*var(--u))}
.seg .ind{position:absolute;top:calc(4*var(--u));bottom:calc(4*var(--u));background:#fff;border-radius:99px;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.16);transition:left .5s cubic-bezier(.3,1.25,.35,1),width .5s cubic-bezier(.3,1.25,.35,1)}
.seg button{position:relative;z-index:1;border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:550;color:#8a8f9e;padding:calc(9*var(--u)) calc(20*var(--u));border-radius:99px;cursor:pointer;transition:color .3s}

.glow{position:absolute;top:50%;width:calc(150*var(--u));height:calc(110*var(--u));border-radius:50%;filter:blur(calc(36*var(--u)));transform:translateY(-50%);pointer-events:none;transition:opacity .5s}
.gl{left:calc(120*var(--u));background:rgba(255,80,70,.26)}
.gr{right:calc(120*var(--u));background:rgba(60,210,110,.3)}
.pill{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(376*var(--u));height:calc(74*var(--u));border-radius:99px;background:rgba(255,255,255,.97);box-shadow:0 calc(20*var(--u)) calc(46*var(--u)) rgba(35,45,80,.16),inset 0 1px 0 #fff;display:flex;align-items:center;padding:0 calc(13*var(--u));gap:calc(16*var(--u));transition:width .55s cubic-bezier(.3,1.3,.35,1),height .55s cubic-bezier(.3,1.3,.35,1)}
.stage.live .gl{opacity:0}
.pill.live{width:calc(304*var(--u));height:calc(64*var(--u))}
.act{width:calc(50*var(--u));height:calc(50*var(--u));border-radius:50%;border:0;color:#fff;cursor:pointer;display:grid;place-items:center;flex:none;position:relative;transition:all .45s cubic-bezier(.3,1.3,.35,1);padding:0}
.act:active{transform:scale(.9)}
.act svg{width:calc(23*var(--u));height:calc(23*var(--u));fill:#fff}
.decline{background:linear-gradient(150deg,#ff8a7e,#ff453a);box-shadow:0 calc(9*var(--u)) calc(22*var(--u)) rgba(255,69,58,.42)}
.decline svg{transform:rotate(135deg)}
.accept{background:linear-gradient(150deg,#63e08c,#28c759);box-shadow:0 calc(9*var(--u)) calc(22*var(--u)) rgba(40,199,89,.42)}
.accept:before,.accept:after{content:'';position:absolute;inset:calc(-6*var(--u));border-radius:50%;border:calc(2*var(--u)) solid rgba(52,199,89,.5);animation:ripple 2s ease-out infinite}
.accept:after{animation-delay:1s}
@keyframes ripple{0%{transform:scale(.85);opacity:.8}100%{transform:scale(1.55);opacity:0}}
.pill.live .decline{display:none}
.pill.live .accept{order:-1;width:calc(38*var(--u));height:calc(38*var(--u))}
.pill.live .accept:before,.pill.live .accept:after{animation:none;opacity:0}
.pill.live .accept svg{width:calc(18*var(--u));height:calc(18*var(--u))}
.who{flex:none;width:calc(176*var(--u));margin:0 auto;text-align:center;background:rgba(52,199,89,.09);border-radius:99px;padding:calc(8*var(--u)) calc(10*var(--u));transition:all .45s}
.pill.live .who{background:transparent;text-align:left;padding:0}
.who b{display:block;font-size:calc(14.5*var(--u));font-weight:700}
.who b em{font-style:normal;color:#28c759;font-weight:650}
.who span{display:block;margin-top:calc(3*var(--u));font-size:calc(11.5*var(--u));color:#8a8f9e;font-weight:550;font-variant-numeric:tabular-nums}
.who span i{display:inline-block;width:calc(7*var(--u));height:calc(7*var(--u));border-radius:50%;background:#34c759;margin-right:calc(6*var(--u))}
.wave{display:none;align-items:center;gap:calc(3*var(--u));cursor:pointer;padding:calc(6*var(--u))}
.pill.live .wave{display:flex}
.wave i{width:calc(3.5*var(--u));border-radius:99px;background:#28c759;animation:wv 1s ease-in-out infinite}
@keyframes wv{0%,100%{height:calc(7*var(--u))}50%{height:calc(17*var(--u))}}
</style><div class="stage"><i class="glow gl"></i><i class="glow gr"></i><div class="pill"><button class="act decline" aria-label="decline"><svg viewBox="0 0 24 24"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg></button><div class="who"><b class="name">MR · Maya Lin</b><span class="sub"><i></i>Incoming Call</span></div><button class="act accept" aria-label="accept"><svg viewBox="0 0 24 24"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg></button><div class="wave" aria-label="end call"><i></i><i style="animation-delay:.15s"></i><i style="animation-delay:.3s"></i><i style="animation-delay:.45s"></i><i style="animation-delay:.6s"></i></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const pill=q('.pill'),sub=q('.sub'),name=q('.name');let sec=12,timer=null;
const fmt=()=>String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
const reset=()=>{if(timer){clearInterval(timer);timer=null;}
 pill.classList.remove('live');q('.stage').classList.remove('live');name.textContent='MR · Maya Lin';
 sub.innerHTML='<i></i>Incoming Call';};
this.on(q('.accept'),'click',()=>{if(timer)return;pill.classList.add('live');q('.stage').classList.add('live');sec=12;
 name.innerHTML=fmt()+' · <em>Connected</em>';sub.textContent='Maya Lin';
 timer=this.every(1000,()=>{sec++;
  name.innerHTML=fmt()+' · <em>Connected</em>';});
 this.emit({value:'answered',label:'Maya Lin'});});
const end=()=>{reset();
 pill.animate([{transform:'translate(-50%,-50%)',opacity:1},{transform:'translate(-50%,-78%) scale(.92)',opacity:0}],{duration:400,easing:'ease-in',fill:'forwards'});
 this.emit({value:'declined',label:'Maya Lin'});
 setTimeout(()=>{pill.animate([{transform:'translate(-50%,-24%) scale(.92)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1}],{duration:500,easing:'cubic-bezier(.3,1.4,.4,1)',fill:'forwards'});},1150);};
this.on(q('.decline'),'click',end);
this.on(q('.wave'),'click',end);

    }
  }
  customElements.define(tag,El);
})();
