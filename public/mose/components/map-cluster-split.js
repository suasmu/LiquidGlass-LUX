(() => {
  const tag='motion-map-cluster-split';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#efeff5;overflow:hidden;user-select:none}
.seg{display:flex;background:rgba(150,155,175,.22);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(15*var(--u));font-weight:550;color:#5a5f6e;padding:calc(9*var(--u)) calc(21*var(--u));border-radius:99px;cursor:pointer;transition:all .35s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.18)}

.map{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(388*var(--u));height:calc(248*var(--u));border-radius:calc(24*var(--u));background:#f1f2ee;overflow:hidden;box-shadow:0 calc(18*var(--u)) calc(42*var(--u)) rgba(40,50,70,.15),inset 0 1px 0 #fff;cursor:pointer}
.park{position:absolute;left:5%;bottom:7%;width:34%;height:36%;background:#d7efdb;border-radius:calc(14*var(--u))}
.lake{position:absolute;right:4%;top:6%;width:34%;height:38%;background:#cfe7fc;border-radius:calc(14*var(--u))}
.r{position:absolute;background:#fff}
.v1{left:28%;top:0;width:calc(13*var(--u));height:100%}.v2{left:67%;top:0;width:calc(13*var(--u));height:100%}
.h1{top:34%;left:0;height:calc(13*var(--u));width:100%}.h2{top:70%;left:0;height:calc(13*var(--u));width:100%}
.pin{position:absolute;width:calc(42*var(--u));height:calc(42*var(--u));border-radius:50%;border:calc(2.5*var(--u)) solid rgba(255,255,255,.9);background:var(--c);color:#fff;display:grid;place-items:center;cursor:pointer;transform:translate(-50%,-50%);box-shadow:0 calc(8*var(--u)) calc(20*var(--u)) rgba(30,40,70,.3);transition:left .65s cubic-bezier(.3,1.35,.35,1),top .65s cubic-bezier(.3,1.35,.35,1),transform .65s cubic-bezier(.3,1.35,.35,1),opacity .4s;z-index:2;padding:0}
.pin svg{width:calc(20*var(--u));height:calc(20*var(--u));fill:#fff}
.p1{left:29.5%;top:36%}.p2{left:68.5%;top:36%}.p3{left:29.5%;top:72%}.p4{left:68.5%;top:72%}
.map.merged .pin{left:50%;top:50%;transform:translate(-50%,-50%) scale(.25);opacity:0;pointer-events:none}
.badge{position:absolute;left:50%;top:50%;width:calc(66*var(--u));height:calc(66*var(--u));border-radius:50%;border:calc(3*var(--u)) solid rgba(255,255,255,.9);background:radial-gradient(circle at 32% 28%,#7cc4ff,#0a84ff 62%,#0066d6);color:#fff;font:inherit;font-size:calc(28*var(--u));font-weight:750;cursor:pointer;transform:translate(-50%,-50%) scale(.3);opacity:0;pointer-events:none;box-shadow:0 calc(14*var(--u)) calc(32*var(--u)) rgba(10,110,255,.45);transition:all .55s cubic-bezier(.3,1.45,.35,1);z-index:3}
.map.merged .badge{transform:translate(-50%,-50%) scale(1);opacity:1;pointer-events:auto}
</style><div class="stage"><div class="map"><i class="park"></i><i class="lake"></i><i class="r v1"></i><i class="r v2"></i><i class="r h1"></i><i class="r h2"></i>
<button class="pin p1" style="--c:#1a8cff" aria-label="camera"><svg viewBox="0 0 24 24"><path d="M4 7h3l2-2h6l2 2h3v12H4z"/><circle cx="12" cy="13" r="3.2" fill="#1a8cff"/></svg></button>
<button class="pin p2" style="--c:#ff9500" aria-label="add"><svg viewBox="0 0 24 24"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg></button>
<button class="pin p3" style="--c:#34c759" aria-label="place"><svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg></button>
<button class="pin p4" style="--c:#af52de" aria-label="photo"><svg viewBox="0 0 24 24"><path d="M4 5h16v14H4z"/><circle cx="9" cy="10" r="1.8" fill="#af52de"/><path d="M6 17l4.5-4.5 3 3L16 13l2 2v2z" fill="#af52de"/></svg></button>
<button class="badge">4</button></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const map=q('.map');let merged=false;
const toggle=v=>{merged=v;map.classList.toggle('merged',merged);
 this.emit({value:merged?1:4,label:merged?'merged':'split'});};
this.on(map,'click',()=>toggle(!merged));

    }
  }
  customElements.define(tag,El);
})();
