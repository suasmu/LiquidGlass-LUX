(() => {
  const tag='motion-mail-swipe';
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
.mailwrap{position:absolute;left:50%;top:calc(130*var(--u));transform:translateX(-50%);width:calc(480*var(--u));height:calc(96*var(--u));border-radius:calc(22*var(--u));overflow:hidden;box-shadow:0 calc(18*var(--u)) calc(40*var(--u)) rgba(35,45,80,.16)}
.actions{position:absolute;right:0;top:0;bottom:0;display:flex}
.actions button{border:0;color:#fff;font:inherit;font-weight:700;width:calc(96*var(--u));cursor:pointer}
.arch{background:#ff9500}.del{background:#ff3b30}
.mail{position:absolute;inset:0;display:flex;align-items:center;gap:calc(16*var(--u));padding:0 calc(22*var(--u));background:#fff;cursor:grab;touch-action:none;transition:transform .45s cubic-bezier(.3,1.4,.4,1)}
.mail b{font-size:calc(16.5*var(--u))}.mail p{margin:calc(4*var(--u)) 0 0;color:#7a7f8e;font-size:calc(14*var(--u))}
.mail span{margin-left:auto;color:#9aa1b5;font-size:calc(13*var(--u));font-weight:600}
.ava2{width:calc(50*var(--u));height:calc(50*var(--u));border-radius:50%;background:linear-gradient(145deg,#5ac8fa,#0a84ff);color:#fff;display:grid;place-items:center;font-weight:750;font-size:calc(20*var(--u))}
.tip{position:absolute;left:50%;bottom:calc(80*var(--u));transform:translateX(-50%)}</style><div class="stage"><div class="mailwrap"><div class="actions"><button class="arch">Archive</button><button class="del">Delete</button></div>
<div class="mail"><div class="ava2">S</div><div><b>Studio Weekly</b><p>Your design digest is ready…</p></div><span>9:41</span></div></div>
<div class="lab tip">Swipe the mail left</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const mail=q('.mail');let dx=0;
this.on(mail,'pointerdown',e=>{mail.setPointerCapture(e.pointerId);mail.style.transition='none';
 const sx=e.clientX-dx;
 const mv=ev=>{dx=Math.max(-192,Math.min(0,ev.clientX-sx));mail.style.transform=`translateX(${dx}px)`;};
 const up=()=>{mail.removeEventListener('pointermove',mv);mail.removeEventListener('pointerup',up);
  mail.style.transition='';dx=dx<-90?-192:0;mail.style.transform=`translateX(${dx}px)`;
  this.emit({value:dx?'open':'closed',label:'mail'});};
 mail.addEventListener('pointermove',mv);mail.addEventListener('pointerup',up);});
qa('.actions button').forEach(b=>this.on(b,'click',()=>{
 mail.style.transform='translateX(-110%)';this.emit({value:b.textContent,label:'mail'});}));

    }
  }
  customElements.define(tag,El);
})();
