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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#ffffff;overflow:hidden;user-select:none}
.pill{background:#fff;border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(14*var(--u)) calc(36*var(--u)) rgba(35,45,90,.13),0 calc(2*var(--u)) calc(8*var(--u)) rgba(35,45,90,.07),inset 0 1px 0 #fff}
.ambient{position:absolute;left:50%;top:46%;width:calc(560*var(--u));height:calc(300*var(--u));transform:translate(-50%,-50%);background:radial-gradient(ellipse at 50% 40%,rgba(80,220,150,.18),transparent 60%);pointer-events:none}
.wrap{position:absolute;left:50%;top:calc(180*var(--u));transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:calc(26*var(--u));z-index:2}
.sheet{border-radius:99px;display:flex;gap:calc(8*var(--u));padding:calc(12*var(--u)) calc(18*var(--u));background:rgba(255,255,255,.92);backdrop-filter:blur(16px) saturate(1.5)}
.item{border:0;background:transparent;font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:calc(7*var(--u));width:calc(94*var(--u));padding:calc(10*var(--u)) 0 calc(8*var(--u));border-radius:99px;color:#6b707c;transition:all .3s cubic-bezier(.3,1.4,.4,1)}
.item svg{width:calc(27*var(--u));height:calc(27*var(--u))}
.item span{font-size:calc(13*var(--u));font-weight:600}
.item.on{background:#e9f9ef;color:#16a34a;transform:scale(1.05);box-shadow:inset 0 0 0 1px rgba(34,197,94,.25)}
.ready{border-radius:99px;background:rgba(255,255,255,.92);backdrop-filter:blur(14px);padding:calc(12*var(--u)) calc(26*var(--u));font-size:calc(15*var(--u));font-weight:700;color:#16a34a;display:flex;align-items:center;gap:calc(9*var(--u));transition:color .3s}
.ready svg{width:calc(19*var(--u));height:calc(19*var(--u))}
</style><div class="stage"><div class="ambient"></div><div class="wrap">
<div class="sheet pill">
<button class="item on" data-n="Copy"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.5 1.5M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.5-1.5"/></svg><span>Copy</span></button>
<button class="item" data-n="AirDrop"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5.6 15.5a9 9 0 0 1 12.8 0M8.3 18.2a5.4 5.4 0 0 1 7.4 0"/><circle cx="12" cy="20.4" r="1.4" fill="currentColor" stroke="none"/><path d="M12 3v8M8.8 7.8 12 4.6l3.2 3.2" transform="translate(0,1.5)"/></svg><span>AirDrop</span></button>
<button class="item" data-n="Messages"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C6.5 3 2 6.9 2 11.7c0 2.7 1.5 5.1 3.8 6.6-.2 1.2-.8 2.6-1.8 3.7 2.2-.2 4.3-1.1 5.7-2.1.7.2 1.5.3 2.3.3 5.5 0 10-3.9 10-8.7S17.5 3 12 3z"/></svg><span>Messages</span></button>
<button class="item" data-n="Mail"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg><span>Mail</span></button>
</div>
<div class="ready pill"><svg viewBox="0 0 24 24" fill="#22c55e"><circle cx="12" cy="12" r="10"/><path d="m8 12.5 2.6 2.6L16 9.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="rt">Link Copied</span></div>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const labels={Copy:'Link Copied',AirDrop:'AirDrop Ready',Messages:'Messages Ready',Mail:'Mail Ready'};
qa('.item').forEach(b=>this.on(b,'click',()=>{
 qa('.item').forEach(x=>x.classList.toggle('on',x===b));
 q('.rt').textContent=labels[b.dataset.n];
 this.emit({value:b.dataset.n,label:'share'});}));

    }
  }
  customElements.define(tag,El);
})();
