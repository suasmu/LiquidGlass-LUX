(() => {
  const tag='motion-quick-share-sheet';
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

.photo{position:absolute;left:50%;top:47%;width:calc(452*var(--u));height:calc(300*var(--u));transform:translate(-50%,-50%) rotate(-1.6deg);border-radius:calc(30*var(--u));overflow:hidden;box-shadow:0 calc(30*var(--u)) calc(60*var(--u)) rgba(30,45,90,.28)}
.photo.back{transform:translate(-52%,-49%) rotate(2.6deg);opacity:.55;filter:saturate(.8)}
.photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.photo .scrim{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,25,50,.28),transparent 34%,transparent 52%,rgba(10,25,50,.42))}
.photo .cap{position:absolute;left:calc(20*var(--u));top:calc(16*var(--u));color:#fff;font-size:calc(13*var(--u));font-weight:700;text-shadow:0 2px 10px rgba(0,0,0,.45)}
.photo .cap span{display:block;font-size:calc(11*var(--u));font-weight:600;color:rgba(255,255,255,.85);margin-top:calc(2*var(--u))}
.wrap{position:absolute;left:50%;top:63%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:calc(16*var(--u));z-index:2}
.sheet{border-radius:99px;display:flex;gap:calc(6*var(--u));padding:calc(12*var(--u)) calc(16*var(--u));background:rgba(255,255,255,.84);backdrop-filter:blur(16px) saturate(1.5)}
.item{border:0;background:transparent;font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:calc(6*var(--u));width:calc(76*var(--u));padding:calc(8*var(--u)) 0 calc(6*var(--u));border-radius:calc(24*var(--u));color:#555a68;transition:all .3s cubic-bezier(.3,1.4,.4,1)}
.item svg{width:calc(25*var(--u));height:calc(25*var(--u))}
.item span{font-size:calc(12*var(--u));font-weight:600}
.item.on{background:#eaf3ff;color:#0a6cff;transform:scale(1.06)}
.ready{border-radius:99px;background:rgba(255,255,255,.88);backdrop-filter:blur(14px);padding:calc(10*var(--u)) calc(22*var(--u));font-size:calc(14*var(--u));font-weight:650;display:flex;align-items:center;gap:calc(8*var(--u))}
.ready i{width:calc(8*var(--u));height:calc(8*var(--u));border-radius:50%;background:#0a84ff;display:block;box-shadow:0 0 0 calc(4*var(--u)) rgba(10,132,255,.15)}
</style><div class="stage">
<div class="photo back"><img src="/mose/media/alpine.webp" alt=""></div>
<div class="photo"><img src="/mose/media/coast.webp" alt=""><div class="scrim"></div>
<div class="cap">IMG_2041<span>Coast · Shared Album</span></div></div>
<div class="wrap">
<div class="sheet pill">
<button class="item" data-n="Copy"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.5 1.5M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.5-1.5"/></svg><span>Copy</span></button>
<button class="item on" data-n="AirDrop"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5.6 15.5a9 9 0 0 1 12.8 0M8.3 18.2a5.4 5.4 0 0 1 7.4 0"/><circle cx="12" cy="20.4" r="1.4" fill="currentColor" stroke="none"/><path d="M12 3v8M8.8 7.8 12 4.6l3.2 3.2" transform="translate(0,1.5)"/></svg><span>AirDrop</span></button>
<button class="item" data-n="Messages"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C6.5 3 2 6.9 2 11.7c0 2.7 1.5 5.1 3.8 6.6-.2 1.2-.8 2.6-1.8 3.7 2.2-.2 4.3-1.1 5.7-2.1.7.2 1.5.3 2.3.3 5.5 0 10-3.9 10-8.7S17.5 3 12 3z"/></svg><span>Messages</span></button>
<button class="item" data-n="Mail"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg><span>Mail</span></button>
</div>
<div class="ready pill"><i></i><span class="rt">AirDrop Ready</span></div>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

qa('.item').forEach(b=>this.on(b,'click',()=>{
 qa('.item').forEach(x=>x.classList.toggle('on',x===b));
 q('.rt').textContent=b.dataset.n+' Ready';
 this.emit({value:b.dataset.n,label:'share'});}));

    }
  }
  customElements.define(tag,El);
})();
