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
.v1{left:31%;top:0;width:calc(13*var(--u));height:100%;transform:translateX(-50%)}.v2{left:73%;top:0;width:calc(13*var(--u));height:100%;transform:translateX(-50%)}
.h1{top:42%;left:0;height:calc(13*var(--u));width:100%;transform:translateY(-50%)}.h2{top:68%;left:0;height:calc(13*var(--u));width:100%;transform:translateY(-50%)}
.pin{position:absolute;width:11.2%;aspect-ratio:1;border-radius:50%;border:calc(2.5*var(--u)) solid rgba(255,255,255,.9);background:var(--c);color:#fff;display:grid;place-items:center;cursor:pointer;transform:translate(-50%,-50%);box-shadow:0 calc(8*var(--u)) calc(20*var(--u)) rgba(30,40,70,.3);transition:left .65s cubic-bezier(.3,1.35,.35,1),top .65s cubic-bezier(.3,1.35,.35,1),transform .65s cubic-bezier(.3,1.35,.35,1),opacity .4s;z-index:2;padding:0}
.pin svg{width:52%;height:52%;fill:#fff}
.bridge{position:absolute;left:50%;top:50%;width:calc(var(--l)*var(--u));height:calc(15*var(--u));border-radius:99px;background:var(--c);opacity:0;pointer-events:none;transform-origin:0 50%;transform:translateY(-50%) rotate(var(--a)) scaleX(0);z-index:1}
.map:not(.merged) .bridge{animation:bridge .7s cubic-bezier(.3,1.2,.35,1) both}
@keyframes bridge{0%{opacity:.85;transform:translateY(-50%) rotate(var(--a)) scaleX(.08)}55%{opacity:.75;transform:translateY(-50%) rotate(var(--a)) scaleX(1)}100%{opacity:0;transform:translateY(-50%) rotate(var(--a)) scaleX(1)}}
.p1{left:28%;top:31.5%}.p2{left:71.4%;top:31.5%}.p3{left:28%;top:71%}.p4{left:71.4%;top:71%}
.map.merged .pin{left:50%;top:50%;transform:translate(-50%,-50%) scale(.25);opacity:0;pointer-events:none}
.badge{position:absolute;left:50%;top:50%;width:14.6%;aspect-ratio:1;border-radius:50%;border:calc(3*var(--u)) solid rgba(255,255,255,.9);background:radial-gradient(circle at 32% 28%,#7cc4ff,#0a84ff 62%,#0066d6);color:#fff;font:inherit;font-size:calc(25*var(--u));font-weight:750;cursor:pointer;transform:translate(-50%,-50%) scale(.3);opacity:0;pointer-events:none;box-shadow:0 calc(14*var(--u)) calc(32*var(--u)) rgba(10,110,255,.45);transition:all .55s cubic-bezier(.3,1.45,.35,1);z-index:3}
.map.merged .badge{transform:translate(-50%,-50%) scale(1);opacity:1;pointer-events:auto}
</style><div class="stage"><div class="map merged"><i class="park"></i><i class="lake"></i><i class="r v1"></i><i class="r v2"></i><i class="r h1"></i><i class="r h2"></i>
<i class="bridge" style="--c:#1a8cff;--l:96.9;--a:-151.7deg"></i><i class="bridge" style="--c:#ff9500;--l:94.9;--a:-28.9deg"></i><i class="bridge" style="--c:#34c759;--l:100;--a:148.6deg"></i><i class="bridge" style="--c:#af52de;--l:98;--a:32.1deg"></i>
<button class="pin p1" style="--c:#1a8cff" aria-label="coffee"><svg viewBox="0 0 24 24"><path d="M4 9h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a3.5 3.5 0 0 1 0 7H16v-2.2h1.5a1.3 1.3 0 0 0 0-2.6H16z"/><path d="M7.5 3.2c-.9 1.2.9 1.9 0 3.1M11.5 3.2c-.9 1.2.9 1.9 0 3.1" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/></svg></button>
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
