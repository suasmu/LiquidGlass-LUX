(() => {
  const tag='motion-text-selection-loupe';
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

      const lines=`<div>Design is not just</div><div>what it looks like.</div><div>Design is <b>how it works.</b></div>`;
      root.innerHTML=`<style>
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
:host{color:#8a8e99}
.stage{touch-action:none;cursor:text}
.text{position:absolute;left:calc(150*var(--u));top:calc(152*var(--u));font-size:calc(27*var(--u));line-height:1.52;font-weight:560;letter-spacing:-.01em;white-space:nowrap}
.text b{color:#111318;font-weight:800}
.sel{position:absolute;left:calc(264*var(--u));top:calc(234*var(--u));width:calc(162*var(--u));height:calc(38*var(--u));background:rgba(10,132,255,.20);border-radius:calc(4*var(--u));opacity:0;transition:opacity .3s;pointer-events:none;transform-origin:left center}
.handle{position:absolute;width:calc(2.5*var(--u));height:calc(42*var(--u));background:#0a84ff;border-radius:99px;opacity:0;transition:opacity .3s;pointer-events:none}
.handle::after{content:'';position:absolute;left:50%;width:calc(11*var(--u));height:calc(11*var(--u));border-radius:50%;background:#0a84ff;transform:translateX(-50%)}
.h1{left:calc(264*var(--u));top:calc(228*var(--u))}.h1::after{top:calc(-9*var(--u))}
.h2{left:calc(426*var(--u));top:calc(234*var(--u))}.h2::after{bottom:calc(-9*var(--u))}
.stage.selecting .sel,.stage.menu .sel,.stage.copied .sel,
.stage.selecting .handle,.stage.menu .handle,.stage.copied .handle{opacity:1}
.loupe{position:absolute;left:calc(426*var(--u));top:calc(170*var(--u));width:calc(158*var(--u));height:calc(56*var(--u));border-radius:99px;background:rgba(255,255,255,.94);border:1px solid rgba(20,25,50,.08);box-shadow:0 calc(20*var(--u)) calc(42*var(--u)) rgba(25,35,70,.22),inset 0 1px 0 #fff;overflow:hidden;opacity:0;transform:translate(-50%,calc(8*var(--u))) scale(.75);transition:opacity .28s,transform .38s cubic-bezier(.3,1.45,.4,1);pointer-events:none;z-index:5}
.stage.selecting .loupe{opacity:1;transform:translate(-50%,0) scale(1)}
.loupe .text{left:calc(-238*var(--u));top:calc(-128*var(--u));transform:scale(1.55);transform-origin:0 0}
.menu{position:absolute;left:calc(400*var(--u));top:calc(176*var(--u));z-index:8;display:flex;align-items:center;gap:calc(2*var(--u));background:rgba(255,255,255,.94);border:1px solid rgba(20,25,50,.06);border-radius:99px;padding:calc(5*var(--u));box-shadow:0 calc(16*var(--u)) calc(36*var(--u)) rgba(20,25,50,.20),inset 0 1px 0 #fff;backdrop-filter:blur(10px);opacity:0;pointer-events:none;transform:translate(-50%,calc(8*var(--u))) scale(.8);transition:opacity .28s,transform .4s cubic-bezier(.3,1.5,.4,1)}
.stage.menu .menu{opacity:1;pointer-events:auto;transform:translate(-50%,0) scale(1)}
.menu button{border:0;background:transparent;color:#1c1e24;font:inherit;font-size:calc(13.5*var(--u));font-weight:620;padding:calc(7*var(--u)) calc(15*var(--u));border-radius:99px;cursor:pointer;white-space:nowrap;transition:all .2s}
.menu button:hover,.menu button.hot{background:#0a84ff;color:#fff}
.menu button:active{transform:scale(.94)}
.copied-pill{position:absolute;left:calc(400*var(--u));top:calc(176*var(--u));z-index:8;background:linear-gradient(140deg,#4be38a,#22c55e);color:#fff;font-size:calc(14*var(--u));font-weight:720;padding:calc(10*var(--u)) calc(22*var(--u));border-radius:99px;box-shadow:0 calc(14*var(--u)) calc(32*var(--u)) rgba(34,197,94,.4);opacity:0;pointer-events:none;transform:translate(-50%,calc(8*var(--u))) scale(.8);transition:opacity .28s,transform .4s cubic-bezier(.3,1.5,.4,1)}
.stage.copied .copied-pill{opacity:1;transform:translate(-50%,0) scale(1)}
.def{position:absolute;z-index:8;left:calc(400*var(--u));top:calc(286*var(--u));width:calc(252*var(--u));background:#fff;border:1px solid rgba(20,25,50,.07);border-radius:calc(16*var(--u));box-shadow:0 calc(18*var(--u)) calc(40*var(--u)) rgba(20,25,50,.18);padding:calc(13*var(--u)) calc(16*var(--u));color:#3c4150;font-size:calc(12.5*var(--u));line-height:1.55;opacity:0;pointer-events:none;transform:translate(-50%,calc(-6*var(--u))) scale(.92);transition:opacity .25s,transform .35s cubic-bezier(.3,1.45,.4,1)}
.def.show{opacity:1;pointer-events:auto;transform:translate(-50%,0) scale(1)}
.def b{color:#111318;font-size:calc(14*var(--u))}.def span{color:#9a9eaa;font-weight:600}
</style><div class="stage">
<div class="sel"></div>
<div class="text">${lines}</div>
<div class="handle h1"></div><div class="handle h2"></div>
<div class="loupe"><div class="text">${lines}</div></div>
<div class="menu"><button class="m-copy">Copy</button><button class="m-look">Look Up</button><button class="m-share">Share</button></div>
<div class="copied-pill">&#10003; Copied</div>
<div class="def"><b>how it works</b> <span>phrase</span><br>Design judged by function and experience, not appearance alone.</div>
</div>`;
      const q=s=>root.querySelector(s);
      const stage=q('.stage'),loupe=q('.loupe'),zoom=q('.loupe .text'),def=q('.def');
      let auto=true,idle=null,phase=0;
      const phases=['','selecting','menu','copied',''];
      const setPhase=p=>{phase=p;stage.className='stage'+(phases[p]?' '+phases[p]:'');
        q('.m-copy').classList.toggle('hot',p===2);};
      this.every(1500,()=>{ if(auto) setPhase((phase+1)%5); });
      const pause=()=>{auto=false;if(idle)clearTimeout(idle);idle=setTimeout(()=>{auto=true;},9000);this._timers.push(idle);};
      let drag=false;
      const moveLoupe=e=>{
        const r=stage.getBoundingClientRect(),u=r.width/680;
        const x=Math.max(120,Math.min(560,(e.clientX-r.left)/u));
        loupe.style.left=`calc(${x}*var(--u))`;
        zoom.style.left=`calc(${79-(x-150)*1.55}*var(--u))`;
      };
      this.on(stage,'pointerdown',e=>{
        if(e.target.closest('.menu')||e.target.closest('.def'))return;
        pause();drag=true;def.classList.remove('show');setPhase(1);moveLoupe(e);
        stage.setPointerCapture(e.pointerId);
      });
      this.on(stage,'pointermove',e=>{if(drag)moveLoupe(e);});
      this.on(stage,'pointerup',()=>{if(!drag)return;drag=false;setPhase(2);
        this.emit({value:'how it works.',label:'Selection'});});
      this.on(q('.m-copy'),'click',()=>{
        if(navigator.clipboard)navigator.clipboard.writeText('how it works.').catch(()=>{});
        setPhase(3);this.emit({value:'copy',label:'Copy'});
      });
      this.on(q('.m-look'),'click',()=>{def.classList.toggle('show');this.emit({value:'lookup',label:'Look Up'});});
      this.on(q('.m-share'),'click',()=>this.emit({value:'share',label:'Share'}));
    }
  }
  customElements.define(tag,El);
})();
