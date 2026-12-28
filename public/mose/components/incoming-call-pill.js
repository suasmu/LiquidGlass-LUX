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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#18191e;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
.seg{display:flex;background:rgba(150,155,175,.22);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(15*var(--u));font-weight:550;color:#5a5f6e;padding:calc(9*var(--u)) calc(21*var(--u));border-radius:99px;cursor:pointer;transition:all .35s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.18)}

.glow{position:absolute;top:50%;width:calc(150*var(--u));height:calc(110*var(--u));border-radius:50%;filter:blur(calc(34*var(--u)));transform:translateY(-50%);pointer-events:none}
.gl{left:calc(96*var(--u));background:rgba(255,80,70,.32)}
.gr{right:calc(96*var(--u));background:rgba(60,210,110,.34)}
.pill{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(434*var(--u));height:calc(94*var(--u));border-radius:99px;background:rgba(255,255,255,.96);box-shadow:0 calc(22*var(--u)) calc(50*var(--u)) rgba(35,45,80,.18),inset 0 1px 0 #fff;display:flex;align-items:center;padding:0 calc(15*var(--u));gap:calc(18*var(--u))}
.act{width:calc(64*var(--u));height:calc(64*var(--u));border-radius:50%;border:0;color:#fff;cursor:pointer;display:grid;place-items:center;flex:none;position:relative;transition:transform .2s;padding:0}
.act:active{transform:scale(.9)}
.act svg{width:calc(28*var(--u));height:calc(28*var(--u));fill:#fff}
.decline{background:linear-gradient(150deg,#ff7a6e,#ff3b30);box-shadow:0 calc(10*var(--u)) calc(26*var(--u)) rgba(255,59,48,.45)}
.decline svg{transform:rotate(135deg)}
.accept{background:linear-gradient(150deg,#5fe08a,#22b84f);box-shadow:0 calc(10*var(--u)) calc(26*var(--u)) rgba(34,184,79,.45)}
.accept:before,.accept:after{content:'';position:absolute;inset:calc(-7*var(--u));border-radius:50%;border:calc(2.5*var(--u)) solid rgba(52,199,89,.55);animation:ripple 1.9s ease-out infinite}
.accept:after{animation-delay:.95s}
.pill.live .accept:before,.pill.live .accept:after{animation:none;opacity:0}
@keyframes ripple{0%{transform:scale(.82);opacity:.85}100%{transform:scale(1.5);opacity:0}}
.who{flex:1;text-align:center}
.who b{display:block;font-size:calc(18*var(--u));font-weight:700;letter-spacing:.01em}
.who span{display:block;margin-top:calc(5*var(--u));font-size:calc(14*var(--u));color:#8a8f9e;font-weight:550;font-variant-numeric:tabular-nums}
.who span i{display:inline-block;width:calc(8*var(--u));height:calc(8*var(--u));border-radius:50%;background:#34c759;margin-right:calc(7*var(--u))}
</style><div class="stage"><i class="glow gl"></i><i class="glow gr"></i><div class="pill"><button class="act decline" aria-label="decline"><svg viewBox="0 0 24 24"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg></button><div class="who"><b>MR · Maya Lin</b><span class="sub"><i></i>Incoming Call</span></div><button class="act accept" aria-label="accept"><svg viewBox="0 0 24 24"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg></button></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const pill=q('.pill'),sub=q('.sub');let sec=0,timer=null;
this.on(q('.accept'),'click',()=>{if(timer)return;pill.classList.add('live');sec=0;
 sub.innerHTML='<i></i>00:00';
 timer=this.every(1000,()=>{sec++;
  sub.innerHTML='<i></i>'+String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');});
 this.emit({value:'answered',label:'Maya Lin'});});
this.on(q('.decline'),'click',()=>{if(timer){clearInterval(timer);timer=null;}
 pill.classList.remove('live');sub.innerHTML='<i></i>Call ended';
 pill.animate([{transform:'translate(-50%,-50%)',opacity:1},{transform:'translate(-50%,-72%) scale(.92)',opacity:0}],{duration:430,easing:'ease-in',fill:'forwards'});
 this.emit({value:'declined',label:'Maya Lin'});
 setTimeout(()=>{sub.innerHTML='<i></i>Incoming Call';
  pill.animate([{transform:'translate(-50%,-30%) scale(.92)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1}],{duration:520,easing:'cubic-bezier(.3,1.4,.4,1)',fill:'forwards'});},1250);});

    }
  }
  customElements.define(tag,El);
})();
