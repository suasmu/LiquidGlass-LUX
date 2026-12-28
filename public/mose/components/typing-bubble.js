(() => {
  const tag='motion-typing-bubble';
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
.chat{position:absolute;left:50%;top:calc(70*var(--u));transform:translateX(-50%);width:calc(420*var(--u));display:grid;gap:calc(16*var(--u));justify-items:start}
.msg{padding:calc(14*var(--u)) calc(20*var(--u));border-radius:calc(22*var(--u));font-size:calc(16*var(--u));background:#e9e9ee;animation:pop .45s cubic-bezier(.3,1.5,.4,1)}
.msg.me{justify-self:end;background:#0a84ff;color:#fff}
@keyframes pop{from{transform:scale(.7) translateY(14px);opacity:0}}
.bubble{display:flex;gap:calc(7*var(--u));padding:calc(16*var(--u)) calc(20*var(--u));background:#e9e9ee;border-radius:calc(22*var(--u))}
.bubble i{width:calc(11*var(--u));height:calc(11*var(--u));border-radius:50%;background:#9a9daa;animation:bounce 1.15s infinite}
.bubble i:nth-child(2){animation-delay:.16s}.bubble i:nth-child(3){animation-delay:.32s}
@keyframes bounce{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(calc(-8*var(--u)));opacity:1}}
.send{position:absolute;left:50%;bottom:calc(44*var(--u));transform:translateX(-50%)}.send:active{transform:translateX(-50%) scale(.95)}</style><div class="stage"><div class="chat"><div class="msg them">Are we still on for tonight?</div>
<div class="bubble"><i></i><i></i><i></i></div></div>
<button class="btn send">Send reply</button></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const chat=q('.chat'),bubble=q('.bubble');let sent=false;
this.on(q('.send'),'click',()=>{if(sent)return;sent=true;bubble.remove();
 const m=document.createElement('div');m.className='msg me';m.textContent='Yes! See you at 7 ✦';chat.appendChild(m);
 setTimeout(()=>{const b=document.createElement('div');b.className='bubble';b.innerHTML='<i></i><i></i><i></i>';chat.appendChild(b);
  setTimeout(()=>{b.outerHTML='<div class="msg them">Perfect, booking now.</div>';},1600);},700);
 this.emit({value:'sent',label:'reply'});});

    }
  }
  customElements.define(tag,El);
})();
