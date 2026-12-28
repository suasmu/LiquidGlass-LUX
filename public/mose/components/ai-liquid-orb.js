(() => {
  const tag='motion-ai-liquid-orb';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:linear-gradient(180deg,#f5f6fa,#eceef4);overflow:hidden;user-select:none}
.card{position:absolute;background:rgba(255,255,255,.82);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.9);box-shadow:0 calc(18*var(--u)) calc(40*var(--u)) rgba(35,40,70,.14),inset 0 1px 0 #fff;border-radius:calc(22*var(--u))}
.btn{border:0;cursor:pointer;font:inherit;font-weight:600;background:#18191e;color:#fff;border-radius:99px;padding:calc(10*var(--u)) calc(20*var(--u));font-size:calc(15*var(--u));transition:transform .18s}
.btn:active{transform:scale(.95)}
.seg{display:flex;background:rgba(120,125,145,.16);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:550;color:#555a68;padding:calc(8*var(--u)) calc(18*var(--u));border-radius:99px;cursor:pointer;transition:all .3s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 2px 10px rgba(30,35,60,.16)}
input[type=range]{-webkit-appearance:none;width:100%;height:calc(8*var(--u));border-radius:99px;background:rgba(120,125,145,.25);outline:none}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:calc(30*var(--u));height:calc(30*var(--u));border-radius:50%;background:rgba(255,255,255,.92);border:1px solid rgba(0,0,0,.06);box-shadow:0 3px 12px rgba(30,35,60,.25),inset 0 1px 0 #fff;cursor:grab}
.lab{font-size:calc(13*var(--u));color:#7a7f8e;font-weight:550;letter-spacing:.04em}
.big{font-size:calc(44*var(--u));font-weight:750;letter-spacing:-.02em}
.stage.dark{background:radial-gradient(circle at 50% 42%,#2a2f4a,#10121f 72%)}
.orb{position:absolute;left:50%;top:calc(178*var(--u));width:calc(190*var(--u));height:calc(190*var(--u));transform:translate(-50%,-50%);border-radius:50%;overflow:hidden;cursor:pointer;box-shadow:0 0 calc(70*var(--u)) rgba(120,140,255,.65),inset 0 0 calc(50*var(--u)) rgba(255,255,255,.35);animation:breathe2 3.4s ease-in-out infinite}
@keyframes breathe2{50%{transform:translate(-50%,-50%) scale(1.07)}}
.swirl{position:absolute;inset:-30%;border-radius:42% 58% 63% 37%/45% 42% 58% 55%;mix-blend-mode:screen;animation:spin 7s linear infinite}
.s1{background:radial-gradient(circle at 32% 30%,#7cc4ff,transparent 62%)}
.s2{background:radial-gradient(circle at 70% 66%,#ff7ad9,transparent 62%);animation-duration:9s;animation-direction:reverse}
.s3{background:radial-gradient(circle at 55% 85%,#ffd60a,transparent 58%);animation-duration:11s}
@keyframes spin{to{transform:rotate(360deg)}}
.ask{position:absolute;left:50%;bottom:calc(52*var(--u));transform:translateX(-50%);color:rgba(255,255,255,.85);background:rgba(255,255,255,.13);border:1px solid rgba(255,255,255,.25);border-radius:99px;padding:calc(13*var(--u)) calc(28*var(--u));font-weight:600;backdrop-filter:blur(10px)}</style><div class="stage dark"><div class="orb"><i class="swirl s1"></i><i class="swirl s2"></i><i class="swirl s3"></i></div>
<div class="ask">Ask anything…</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const orb=q('.orb'),ask=q('.ask');const states=['Listening…','Thinking…','Here is what I found ✦','Ask anything…'];let i=0;
this.on(orb,'click',()=>{i=(i+1)%states.length;ask.textContent=states[i];
 orb.animate([{transform:'translate(-50%,-50%) scale(1)'},{transform:'translate(-50%,-50%) scale(1.18)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:620,easing:'ease-out'});
 this.emit({value:states[i],label:'orb'});});

    }
  }
  customElements.define(tag,El);
})();
