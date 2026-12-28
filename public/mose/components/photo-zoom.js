(() => {
  const tag='motion-photo-zoom';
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
      root.innerHTML=`<style>:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181d;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fdfdfe;overflow:hidden;user-select:none}
.pill{background:#fff;border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(14*var(--u)) calc(36*var(--u)) rgba(35,45,90,.13),0 calc(2*var(--u)) calc(8*var(--u)) rgba(35,45,90,.07),inset 0 1px 0 #fff}

.wrap{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:calc(360*var(--u))}
.frame{height:calc(198*var(--u));border-radius:calc(18*var(--u));overflow:hidden;box-shadow:0 calc(18*var(--u)) calc(40*var(--u)) rgba(35,45,90,.20)}
.frame img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .7s cubic-bezier(.3,1.2,.35,1)}
.ruler{position:relative;margin-top:calc(20*var(--u));height:calc(44*var(--u))}
.ticks{position:absolute;left:calc(28*var(--u));right:calc(28*var(--u));top:0;height:calc(10*var(--u));background:repeating-linear-gradient(90deg,#cfd5e2 0 1.5px,transparent 1.5px calc(18*var(--u)))}
.zoom{position:absolute;top:calc(12*var(--u));transform:translateX(-50%);border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:600;color:#9aa1b1;cursor:pointer;padding:calc(7*var(--u)) calc(15*var(--u));border-radius:99px;transition:all .3s cubic-bezier(.3,1.4,.4,1)}
.zoom.on{background:#fff;color:#17181d;box-shadow:0 calc(6*var(--u)) calc(18*var(--u)) rgba(35,45,90,.16)}
</style><div class="stage"><div class="wrap">
<div class="frame"><img src="/mose/media/coast.webp" alt=""></div>
<div class="ruler"><div class="ticks"></div>
<button class="zoom on" data-z="0.5" style="left:12%">0.5x</button>
<button class="zoom" data-z="1" style="left:38%">1x</button>
<button class="zoom" data-z="2" style="left:64%">2x</button>
<button class="zoom" data-z="5" style="left:88%">5x</button>
</div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const img=q('img'),scale={'0.5':1,'1':1.7,'2':2.6,'5':3.8};
qa('.zoom').forEach(b=>this.on(b,'click',()=>{
 qa('.zoom').forEach(x=>x.classList.toggle('on',x===b));
 img.style.transform=`scale(${scale[b.dataset.z]})`;
 this.emit({value:b.dataset.z+'x',label:'zoom'});}));

    }
  }
  customElements.define(tag,El);
})();
