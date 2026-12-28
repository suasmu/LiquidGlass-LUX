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

      root.innerHTML=`<style>:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181d;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#efeff4;overflow:hidden;user-select:none}
.pill{background:#fff;border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(14*var(--u)) calc(36*var(--u)) rgba(35,45,90,.13),0 calc(2*var(--u)) calc(8*var(--u)) rgba(35,45,90,.07),inset 0 1px 0 #fff}
.wrap{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(528*var(--u));height:calc(94*var(--u))}
.actions{position:absolute;right:calc(2*var(--u));top:50%;transform:translateY(-50%);display:flex;gap:calc(14*var(--u));align-items:center}
.act{width:calc(58*var(--u));height:calc(58*var(--u));border:0;border-radius:50%;color:#fff;cursor:pointer;display:grid;place-items:center;box-shadow:0 calc(10*var(--u)) calc(22*var(--u)) rgba(35,45,90,.20),inset 0 1px 0 rgba(255,255,255,.55);transition:all .35s cubic-bezier(.3,1.3,.4,1);overflow:hidden;white-space:nowrap;font:inherit;font-weight:700;font-size:calc(15*var(--u))}
.act svg{width:calc(24*var(--u));height:calc(24*var(--u));flex:none}
.act .tx{display:none;margin-left:calc(8*var(--u))}
.wrap.deep .act[data-a=flag]{opacity:0;transform:scale(.5);width:0}
.wrap.deep .act[data-a=archive]{width:calc(150*var(--u));border-radius:99px}
.wrap.deep .act .tx{display:inline}
.mail{position:absolute;left:0;top:0;width:calc(362*var(--u));height:calc(94*var(--u));border-radius:calc(28*var(--u));display:flex;align-items:center;gap:calc(14*var(--u));padding:0 calc(22*var(--u));cursor:grab;touch-action:pan-y;will-change:transform;z-index:2}
.mail:active{cursor:grabbing}
.ico{flex:none;width:calc(44*var(--u));height:calc(44*var(--u));border-radius:50%;background:linear-gradient(145deg,#35a7ff,#0a6cff);display:grid;place-items:center;color:#fff;box-shadow:0 calc(6*var(--u)) calc(14*var(--u)) rgba(10,108,255,.35)}
.ico svg{width:calc(22*var(--u));height:calc(22*var(--u))}
.tt{font-size:calc(17.5*var(--u));font-weight:700}
.ss{font-size:calc(13.5*var(--u));color:#8a90a0;margin-top:calc(3*var(--u))}
</style><div class="stage"><div class="wrap">
<div class="actions">
<button class="act" data-a="flag" style="background:linear-gradient(145deg,#ffb340,#ff9500)" aria-label="flag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 21V4h11l-2.5 4L16 12H7v9z"/></svg></button>
<button class="act" data-a="archive" style="background:linear-gradient(145deg,#35a7ff,#0a6cff)" aria-label="archive"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v10a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V9M10 14h4"/></svg><span class="tx">Archive</span></button>
</div>
<div class="mail pill"><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg></div>
<div><div class="tt">Design Review</div><div class="ss">Ready to ship</div></div></div>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const mail=q('.mail'),wrap=q('.wrap');let x=0,startX=null,base=0;
const u=()=>mail.offsetWidth/362;
const set=(v,anim)=>{x=Math.max(-90,Math.min(83,v));
 mail.style.transition=anim?'transform .45s cubic-bezier(.3,1.3,.4,1)':'none';
 mail.style.transform=`translateX(calc(${x}*var(--u)))`;
 wrap.classList.toggle('deep',x<-55);};
set(0,false);
this.on(mail,'pointerdown',e=>{startX=e.clientX;base=x;mail.setPointerCapture(e.pointerId);});
this.on(mail,'pointermove',e=>{if(startX===null)return;set(base+(e.clientX-startX)/u(),false);});
const end=()=>{if(startX===null)return;startX=null;
 const deep=x<-55,open=x<42;set(deep?-70:open?0:83,true);
 this.emit({value:deep?'archive-snap':open?'open':'closed',label:'swipe'});};
this.on(mail,'pointerup',end);this.on(mail,'pointercancel',end);
qa('.act').forEach(b=>this.on(b,'click',()=>{
 mail.querySelector('.ss').textContent=b.dataset.a==='flag'?'Flagged':'Archived';
 set(83,true);this.emit({value:b.dataset.a,label:'mail'});}));

    }
  }
  customElements.define(tag,El);
})();
