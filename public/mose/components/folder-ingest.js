(() => {
  const tag='motion-folder-ingest';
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

.file{position:absolute;left:calc(164*var(--u));top:calc(156*var(--u));width:calc(72*var(--u));height:calc(90*var(--u));border:0;border-radius:calc(12*var(--u));background:#fff;box-shadow:0 calc(13*var(--u)) calc(30*var(--u)) rgba(35,45,80,.15),inset 0 1px 0 #fff;cursor:pointer;padding:calc(10*var(--u));transition:transform .65s cubic-bezier(.35,1.2,.35,1),opacity .5s;z-index:3}
.file .thumb{display:block;height:calc(36*var(--u));border-radius:calc(7*var(--u));background:linear-gradient(150deg,#7b6cf0,#0a6cff);position:relative;overflow:hidden}
.file .thumb svg{position:absolute;left:50%;bottom:calc(4*var(--u));transform:translateX(-50%);width:calc(30*var(--u));height:calc(20*var(--u));fill:rgba(255,255,255,.92)}
.file .thumb:before{content:'';position:absolute;right:calc(7*var(--u));top:calc(6*var(--u));width:calc(8*var(--u));height:calc(8*var(--u));border-radius:50%;background:rgba(255,255,255,.9)}
.file span{display:block;height:calc(6*var(--u));border-radius:99px;background:#dde1ea;margin-top:calc(10*var(--u))}
.file .s{width:58%}
.file.fly{transform:translate(calc(212*var(--u)),calc(12*var(--u))) scale(.34);opacity:0;pointer-events:none}
.file.back{animation:back .5s cubic-bezier(.3,1.4,.4,1)}
@keyframes back{0%{transform:translateY(calc(10*var(--u))) scale(.85);opacity:0}100%{transform:none;opacity:1}}
.folder{position:absolute;left:calc(352*var(--u));top:calc(152*var(--u));width:calc(140*var(--u));height:calc(106*var(--u));cursor:pointer;transition:transform .45s cubic-bezier(.3,1.6,.4,1)}
.folder.bulge{transform:scale(1.08)}
.folder .back2{position:absolute;left:0;top:0;width:50%;height:calc(38*var(--u));background:#0a6cff;border-radius:calc(11*var(--u)) calc(15*var(--u)) 0 0}
.folder .front{position:absolute;left:0;right:0;top:calc(21*var(--u));bottom:0;background:linear-gradient(180deg,#55b6ff,#0a84ff 75%);border-radius:calc(14*var(--u));box-shadow:0 calc(18*var(--u)) calc(38*var(--u)) rgba(10,110,255,.36),inset 0 1px 0 rgba(255,255,255,.65)}
.badge{position:absolute;right:calc(-10*var(--u));top:calc(-6*var(--u));width:calc(25*var(--u));height:calc(25*var(--u));border-radius:50%;background:#1d1d1f;color:#fff;display:grid;place-items:center;font-size:calc(12.5*var(--u));font-weight:700;box-shadow:0 calc(6*var(--u)) calc(14*var(--u)) rgba(20,25,45,.32);z-index:2;transition:background .35s}
.badge.fresh{background:#34c759}
</style><div class="stage"><button class="file" aria-label="file"><i class="thumb"><svg viewBox="0 0 40 26"><path d="M2 24L14 8l7 8 5-5 12 13z"/></svg></i><span></span><span class="s"></span></button>
<div class="folder"><div class="back2"></div><div class="front"></div><span class="badge">3</span></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const file=q('.file'),folder=q('.folder'),badge=q('.badge');
let n=3,busy=false;
this.on(file,'click',()=>{if(busy)return;busy=true;file.classList.add('fly');
 setTimeout(()=>{n++;badge.textContent=n;badge.classList.add('fresh');
  folder.classList.add('bulge');setTimeout(()=>folder.classList.remove('bulge'),400);
  badge.animate([{transform:'scale(1.4)'},{transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.3,1.6,.4,1)'});
  this.emit({value:n,label:'ingested'});},520);
 setTimeout(()=>badge.classList.remove('fresh'),1900);
 setTimeout(()=>{file.style.transition='none';file.classList.remove('fly');
  void file.offsetWidth;file.style.transition='';file.classList.add('back');
  setTimeout(()=>file.classList.remove('back'),520);busy=false;},1750);});
this.on(folder,'click',()=>{folder.classList.add('bulge');
 setTimeout(()=>folder.classList.remove('bulge'),400);
 this.emit({value:n,label:'folder'});});

    }
  }
  customElements.define(tag,El);
})();
