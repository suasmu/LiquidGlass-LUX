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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#1d1d1f;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#f0f0f4;overflow:hidden;user-select:none}
.seg{position:relative;display:flex;background:rgba(150,155,175,.16);border-radius:99px;padding:calc(4*var(--u))}
.seg .ind{position:absolute;top:calc(4*var(--u));bottom:calc(4*var(--u));background:#fff;border-radius:99px;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.16);transition:left .5s cubic-bezier(.3,1.25,.35,1),width .5s cubic-bezier(.3,1.25,.35,1)}
.seg button{position:relative;z-index:1;border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:550;color:#8a8f9e;padding:calc(9*var(--u)) calc(20*var(--u));border-radius:99px;cursor:pointer;transition:color .3s}

.map{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(350*var(--u));height:calc(216*var(--u));border-radius:calc(20*var(--u));background:#f4f5f1;overflow:hidden;box-shadow:0 calc(16*var(--u)) calc(38*var(--u)) rgba(40,50,70,.13),inset 0 1px 0 #fff;cursor:pointer}
.park{position:absolute;left:5%;bottom:8%;width:32%;height:34%;background:#def2e1;border-radius:calc(12*var(--u))}
.lake{position:absolute;right:5%;top:7%;width:32%;height:36%;background:#d8ecfd;border-radius:calc(12*var(--u))}
.r{position:absolute;background:#fff}
.v1{left:29%;top:0;width:calc(11*var(--u));height:100%;transform:translateX(-50%)}.v2{left:71%;top:0;width:calc(11*var(--u));height:100%;transform:translateX(-50%)}
.h1{top:33%;left:0;height:calc(11*var(--u));width:100%;transform:translateY(-50%)}.h2{top:68%;left:0;height:calc(11*var(--u));width:100%;transform:translateY(-50%)}
.pin{position:absolute;width:calc(36*var(--u));height:calc(36*var(--u));border-radius:50%;border:calc(2.5*var(--u)) solid rgba(255,255,255,.95);background:radial-gradient(circle at 34% 28%,rgba(255,255,255,.45),transparent 55%),var(--c);color:#fff;display:grid;place-items:center;cursor:pointer;transform:translate(-50%,-50%);box-shadow:0 calc(7*var(--u)) calc(17*var(--u)) rgba(30,40,70,.28);transition:left .65s cubic-bezier(.3,1.35,.35,1),top .65s cubic-bezier(.3,1.35,.35,1),transform .65s cubic-bezier(.3,1.35,.35,1),opacity .4s;z-index:2;padding:0}
.pin svg{width:54%;height:54%;fill:#fff}
.bridge{position:absolute;left:50%;top:50%;width:calc(var(--l)*var(--u));height:calc(13*var(--u));border-radius:99px;background:var(--c);opacity:0;pointer-events:none;transform-origin:0 50%;transform:translateY(-50%) rotate(var(--a)) scaleX(0);z-index:1}
.map:not(.merged) .bridge{animation:bridge .7s cubic-bezier(.3,1.2,.35,1) both}
@keyframes bridge{0%{opacity:.8;transform:translateY(-50%) rotate(var(--a)) scaleX(.08)}55%{opacity:.65;transform:translateY(-50%) rotate(var(--a)) scaleX(1)}100%{opacity:0;transform:translateY(-50%) rotate(var(--a)) scaleX(1)}}
.p1{left:29%;top:33%}.p2{left:71%;top:33%}.p3{left:29%;top:68%}.p4{left:71%;top:68%}
.map.merged .pin{left:50%;top:50%;transform:translate(-50%,-50%) scale(.25);opacity:0;pointer-events:none}
.badge{position:absolute;left:50%;top:50%;width:calc(47*var(--u));height:calc(47*var(--u));border-radius:50%;border:calc(3*var(--u)) solid rgba(255,255,255,.95);background:radial-gradient(circle at 32% 28%,#7cc4ff,#0a84ff 62%,#0066d6);color:#fff;font:inherit;font-size:calc(20*var(--u));font-weight:700;cursor:pointer;transform:translate(-50%,-50%) scale(.3);opacity:0;pointer-events:none;box-shadow:0 calc(12*var(--u)) calc(28*var(--u)) rgba(10,110,255,.42);transition:all .55s cubic-bezier(.3,1.45,.35,1);z-index:3}
.map.merged .badge{transform:translate(-50%,-50%) scale(1);opacity:1;pointer-events:auto}
</style><div class="stage"><div class="map merged"><i class="park"></i><i class="lake"></i><i class="r v1"></i><i class="r v2"></i><i class="r h1"></i><i class="r h2"></i>
<i class="bridge" style="--c:#1a8cff;--l:86;--a:-159deg"></i><i class="bridge" style="--c:#ff9500;--l:86;--a:-21deg"></i><i class="bridge" style="--c:#34c759;--l:86;--a:159deg"></i><i class="bridge" style="--c:#af52de;--l:86;--a:21deg"></i>
<button class="pin p1" style="--c:#1a8cff" aria-label="camera"><svg viewBox="0 0 24 24"><path d="M4 7h3l2-2.5h6L17 7h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zm8 11a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0-2a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg></button>
<button class="pin p2" style="--c:#ff9500" aria-label="sparkles"><svg viewBox="0 0 24 24"><path d="M11 2l1.7 6.3L19 10l-6.3 1.7L11 18l-1.7-6.3L3 10l6.3-1.7z"/><path d="M18.6 14.6l.8 2.8 2.8.8-2.8.8-.8 2.8-.8-2.8-2.8-.8 2.8-.8z"/></svg></button>
<button class="pin p3" style="--c:#34c759" aria-label="location"><svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg></button>
<button class="pin p4" style="--c:#af52de" aria-label="video"><svg viewBox="0 0 24 24"><rect x="2.5" y="6" width="13" height="12" rx="3"/><path d="M15.5 10.8l6-3.8v10l-6-3.8z"/></svg></button>
<button class="badge">4</button></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const map=q('.map');let merged=true;
const toggle=v=>{merged=v;map.classList.toggle('merged',merged);
 this.emit({value:merged?1:4,label:merged?'merged':'split'});};
this.on(map,'click',()=>toggle(!merged));

    }
  }
  customElements.define(tag,El);
})();
