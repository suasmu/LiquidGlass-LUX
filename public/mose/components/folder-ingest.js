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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#18191e;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
.seg{display:flex;background:rgba(150,155,175,.22);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(15*var(--u));font-weight:550;color:#5a5f6e;padding:calc(9*var(--u)) calc(21*var(--u));border-radius:99px;cursor:pointer;transition:all .35s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.18)}

.file{position:absolute;left:calc(208*var(--u));top:calc(142*var(--u));width:calc(94*var(--u));height:calc(118*var(--u));border:0;border-radius:calc(16*var(--u));background:#fff;box-shadow:0 calc(16*var(--u)) calc(36*var(--u)) rgba(35,45,80,.16),inset 0 1px 0 #fff;cursor:pointer;padding:calc(14*var(--u));transition:transform .7s cubic-bezier(.35,1.25,.35,1),opacity .55s;z-index:3}
.file .thumb{display:block;height:calc(48*var(--u));border-radius:calc(9*var(--u));background:linear-gradient(150deg,#6fc3ff,#0a6cff);position:relative;overflow:hidden;transition:background .4s}
.file .thumb svg{position:absolute;left:50%;bottom:calc(5*var(--u));transform:translateX(-50%);width:calc(38*var(--u));height:calc(26*var(--u));fill:rgba(255,255,255,.92)}
.file .thumb:before{content:'';position:absolute;right:calc(9*var(--u));top:calc(8*var(--u));width:calc(11*var(--u));height:calc(11*var(--u));border-radius:50%;background:rgba(255,255,255,.9)}
.file span{display:block;height:calc(7*var(--u));border-radius:99px;background:#dde1ea;margin-top:calc(12*var(--u))}
.file .s{width:58%}
.file.fly{transform:translate(calc(196*var(--u)),calc(16*var(--u))) scale(.22) rotate(10deg);opacity:0;pointer-events:none}
.folder{position:absolute;left:calc(392*var(--u));top:calc(148*var(--u));width:calc(152*var(--u));height:calc(114*var(--u));cursor:pointer;transition:transform .45s cubic-bezier(.3,1.6,.4,1)}
.folder.bulge{transform:scale(1.09)}
.folder .back{position:absolute;left:0;top:calc(0*var(--u));width:52%;height:calc(42*var(--u));background:#0a6cff;border-radius:calc(13*var(--u)) calc(17*var(--u)) 0 0}
.folder .front{position:absolute;left:0;right:0;top:calc(24*var(--u));bottom:0;background:linear-gradient(180deg,#4db2ff,#0a84ff 72%);border-radius:calc(16*var(--u));box-shadow:0 calc(20*var(--u)) calc(42*var(--u)) rgba(10,110,255,.38),inset 0 1px 0 rgba(255,255,255,.65)}
.badge{position:absolute;right:calc(-13*var(--u));top:calc(-4*var(--u));width:calc(36*var(--u));height:calc(36*var(--u));border-radius:50%;background:#18191e;color:#fff;display:grid;place-items:center;font-size:calc(17*var(--u));font-weight:700;box-shadow:0 calc(8*var(--u)) calc(18*var(--u)) rgba(20,25,45,.35);z-index:2}
</style><div class="stage"><button class="file" aria-label="file"><i class="thumb"><svg viewBox="0 0 40 26"><path d="M2 24L14 8l7 8 5-5 12 13z"/></svg></i><span></span><span class="s"></span></button>
<div class="folder"><div class="back"></div><div class="front"></div><span class="badge">3</span></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const file=q('.file'),folder=q('.folder'),badge=q('.badge'),thumb=q('.thumb');
const hues=['linear-gradient(150deg,#6fc3ff,#0a6cff)','linear-gradient(150deg,#ffb340,#ff7a1a)','linear-gradient(150deg,#c98bf0,#8e44d8)','linear-gradient(150deg,#5fe08a,#18b84f)'];
let n=3,idx=0,busy=false;
this.on(file,'click',()=>{if(busy)return;busy=true;file.classList.add('fly');
 setTimeout(()=>{n++;badge.textContent=n;
  folder.classList.add('bulge');setTimeout(()=>folder.classList.remove('bulge'),380);
  badge.animate([{transform:'scale(1.45)'},{transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.3,1.6,.4,1)'});
  this.emit({value:n,label:'ingested'});},520);
 setTimeout(()=>{idx=(idx+1)%hues.length;thumb.style.background=hues[idx];
  file.style.transition='none';file.classList.remove('fly');void file.offsetWidth;
  file.style.transition='';busy=false;},820);});
this.on(folder,'click',()=>{folder.classList.add('bulge');
 setTimeout(()=>folder.classList.remove('bulge'),380);
 this.emit({value:n,label:'folder'});});

    }
  }
  customElements.define(tag,El);
})();
