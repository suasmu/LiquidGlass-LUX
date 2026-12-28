(() => {
  const tag='motion-live-translate-bar';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#ffffff;overflow:hidden;user-select:none}
.seg{position:relative;display:flex;background:rgba(150,155,175,.16);border-radius:99px;padding:calc(4*var(--u))}
.seg .ind{position:absolute;top:calc(4*var(--u));bottom:calc(4*var(--u));background:#fff;border-radius:99px;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.16);transition:left .5s cubic-bezier(.3,1.25,.35,1),width .5s cubic-bezier(.3,1.25,.35,1)}
.seg button{position:relative;z-index:1;border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:550;color:#8a8f9e;padding:calc(9*var(--u)) calc(20*var(--u));border-radius:99px;cursor:pointer;transition:color .3s}

.tcard{position:absolute;left:50%;transform:translateX(-50%);width:calc(358*var(--u));height:calc(90*var(--u));border-radius:calc(20*var(--u));background:#fff;box-shadow:0 calc(16*var(--u)) calc(38*var(--u)) rgba(35,45,80,.13),inset 0 1px 0 #fff;padding:calc(15*var(--u)) calc(22*var(--u))}
.src-card{top:calc(82*var(--u))}.dst-card{top:calc(232*var(--u))}
.head{display:flex;align-items:center;gap:calc(8*var(--u));font-size:calc(12*var(--u))}
.head b{font-weight:700;letter-spacing:.04em;background:rgba(140,148,170,.14);border-radius:calc(5*var(--u));padding:calc(2*var(--u)) calc(6*var(--u));font-size:calc(10.5*var(--u))}
.dst-card .head b{background:rgba(10,132,255,.13);color:#0a6cff}
.head span{color:#8a8f9e;font-weight:550}
.dst-card .head span{color:#0a6cff}
.spk{margin-left:auto;border:0;background:transparent;cursor:pointer;padding:calc(4*var(--u));color:#b6bbc8;transition:color .25s,transform .25s}
.dst-card .spk{color:#0a84ff}
.spk:active{transform:scale(.88)}
.spk svg{width:calc(17*var(--u));height:calc(17*var(--u));fill:currentColor;display:block}
.txt{margin-top:calc(9*var(--u));font-size:calc(20*var(--u));font-weight:650;letter-spacing:-.01em;transition:opacity .25s,transform .25s}
.dst-card .txt{color:#0a6cff}
.txt.swap{opacity:0;transform:translateY(calc(6*var(--u)))}
.bars{position:absolute;top:calc(200*var(--u));transform:translateY(-50%);display:flex;align-items:center;gap:calc(3.5*var(--u))}
.bars.l{right:calc(50% + 34*var(--u))}.bars.r{left:calc(50% + 34*var(--u))}
.bars i{width:calc(3.5*var(--u));border-radius:99px;background:rgba(10,132,255,.55);animation:wv 1.1s ease-in-out infinite}
@keyframes wv{0%,100%{height:calc(6*var(--u))}50%{height:calc(15*var(--u))}}
.mic{position:absolute;left:50%;top:calc(200*var(--u));transform:translate(-50%,-50%);width:calc(54*var(--u));height:calc(54*var(--u));border-radius:50%;border:calc(3.5*var(--u)) solid #fff;background:linear-gradient(150deg,#6fc9ff,#0a9cff);box-shadow:0 calc(13*var(--u)) calc(30*var(--u)) rgba(10,140,255,.42);cursor:pointer;display:grid;place-items:center;z-index:2;padding:0;transition:transform .2s}
.mic:active{transform:translate(-50%,-50%) scale(.92)}
.mic svg{width:calc(22*var(--u));height:calc(22*var(--u));fill:#fff}
.mic:before{content:'';position:absolute;inset:calc(-9*var(--u));border-radius:50%;border:calc(2*var(--u)) solid rgba(10,156,255,.35);animation:ripple 2.1s ease-out infinite}
@keyframes ripple{0%{transform:scale(.85);opacity:.8}100%{transform:scale(1.35);opacity:0}}
</style><div class="stage"><div class="tcard src-card"><div class="head"><b>EN</b><span>English</span><button class="spk" aria-label="speak english"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a3.5 3.5 0 0 0-2-3.15v6.3a3.5 3.5 0 0 0 2-3.15z"/></svg></button></div><div class="txt src">Hello, ready?</div></div><div class="bars l"><i></i><i style="animation-delay:.12s"></i><i style="animation-delay:.24s"></i><i style="animation-delay:.36s"></i></div><button class="mic" aria-label="translate"><svg viewBox="0 0 24 24"><path d="M12 15a3.5 3.5 0 0 0 3.5-3.5v-5a3.5 3.5 0 1 0-7 0v5A3.5 3.5 0 0 0 12 15zm6-3.5a6 6 0 0 1-12 0H4a8 8 0 0 0 7 7.94V22h2v-2.56A8 8 0 0 0 20 11.5h-2z"/></svg></button><div class="bars r"><i style="animation-delay:.36s"></i><i style="animation-delay:.24s"></i><i style="animation-delay:.12s"></i><i></i></div><div class="tcard dst-card"><div class="head"><b class="code">DE</b><span class="lang">German</span><button class="spk" aria-label="speak translation"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a3.5 3.5 0 0 0-2-3.15v6.3a3.5 3.5 0 0 0 2-3.15z"/></svg></button></div><div class="txt dst">Hallo, bereit?</div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const langs=[['DE','German','Hallo, bereit?'],['FR','French','Bonjour, prêt?'],['ES','Spanish','Hola, listo?']];
let idx=0;const dst=q('.dst'),code=q('.code'),lang=q('.lang');
this.on(q('.mic'),'click',()=>{idx=(idx+1)%langs.length;
 dst.classList.add('swap');
 setTimeout(()=>{code.textContent=langs[idx][0];lang.textContent=langs[idx][1];
  dst.textContent=langs[idx][2];dst.classList.remove('swap');},230);
 this.emit({value:langs[idx][0],label:langs[idx][2]});});
qa('.spk').forEach((b,i)=>this.on(b,'click',()=>{
 b.animate([{transform:'scale(1)'},{transform:'scale(1.35)'},{transform:'scale(1)'}],{duration:380,easing:'ease-out'});
 this.emit({value:i===0?'en':langs[idx][0].toLowerCase(),label:'speak'});}));

    }
  }
  customElements.define(tag,El);
})();
