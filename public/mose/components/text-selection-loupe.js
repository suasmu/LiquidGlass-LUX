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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#8a8e99;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none;touch-action:none;cursor:text}
.text{position:absolute;left:calc(150*var(--u));top:50%;transform:translateY(-50%);font-size:calc(27*var(--u));line-height:1.5;font-weight:560;letter-spacing:-.01em;white-space:nowrap}
.text b{color:#111318;font-weight:800}
.sel{position:absolute;background:rgba(10,132,255,.22);border-radius:calc(4*var(--u));opacity:0;transition:opacity .25s;pointer-events:none}
.handle{position:absolute;width:calc(11*var(--u));height:calc(11*var(--u));border-radius:50%;background:#0a84ff;border:2px solid #fff;box-shadow:0 2px 8px rgba(10,132,255,.5);opacity:0;transition:opacity .25s;pointer-events:none;transform:translate(-50%,-50%)}
.stage.selecting .sel,.stage.selecting .handle,.stage.selected .sel,.stage.selected .handle{opacity:1}
.loupe{position:absolute;width:calc(128*var(--u));height:calc(128*var(--u));border-radius:50%;background:#fff;border:1px solid rgba(20,25,50,.1);box-shadow:0 calc(22*var(--u)) calc(44*var(--u)) rgba(25,35,70,.24),inset 0 1px 0 #fff;overflow:hidden;opacity:0;transform:translate(-50%,-118%) scale(.7);transition:opacity .25s,transform .35s cubic-bezier(.3,1.45,.4,1);pointer-events:none;z-index:5}
.stage.selecting .loupe{opacity:1;transform:translate(-50%,-118%) scale(1)}
.loupe .text{transform-origin:0 0}
.menu{position:absolute;z-index:8;display:flex;align-items:center;gap:calc(2*var(--u));background:rgba(28,30,38,.92);border-radius:99px;padding:calc(5*var(--u));box-shadow:0 calc(16*var(--u)) calc(36*var(--u)) rgba(20,25,50,.35),inset 0 1px 0 rgba(255,255,255,.18);backdrop-filter:blur(10px);opacity:0;pointer-events:none;transform:translate(-50%,calc(6*var(--u))) scale(.8);transition:opacity .25s,transform .38s cubic-bezier(.3,1.5,.4,1)}
.stage.selected .menu{opacity:1;pointer-events:auto;transform:translate(-50%,0) scale(1)}
.menu button{border:0;background:transparent;color:#fff;font:inherit;font-size:calc(13*var(--u));font-weight:650;padding:calc(7*var(--u)) calc(15*var(--u));border-radius:99px;cursor:pointer;white-space:nowrap;transition:background .2s}
.menu button:hover{background:rgba(255,255,255,.16)}
.menu button:active{transform:scale(.94)}
.menu .sep{width:1px;height:calc(18*var(--u));background:rgba(255,255,255,.25)}
.def{position:absolute;z-index:8;width:calc(248*var(--u));background:#fff;border:1px solid rgba(20,25,50,.07);border-radius:calc(16*var(--u));box-shadow:0 calc(18*var(--u)) calc(40*var(--u)) rgba(20,25,50,.2);padding:calc(14*var(--u)) calc(16*var(--u));color:#3c4150;font-size:calc(12.5*var(--u));line-height:1.55;opacity:0;pointer-events:none;transform:translate(-50%,calc(-6*var(--u))) scale(.92);transition:opacity .25s,transform .35s cubic-bezier(.3,1.45,.4,1)}
.def.show{opacity:1;pointer-events:auto;transform:translate(-50%,0) scale(1)}
.def b{color:#111318;font-size:calc(14*var(--u))}
.def span{color:#9a9eaa;font-weight:600}
.hint{position:absolute;left:50%;bottom:calc(40*var(--u));transform:translateX(-50%);color:#b3b7c2;font-size:calc(13*var(--u));font-weight:550}
</style><div class="stage">
<div class="sel"></div>
<div class="text">${lines}</div>
<div class="handle h1"></div><div class="handle h2"></div>
<div class="loupe"><div class="text">${lines}</div></div>
<div class="menu"><button class="m-copy">Copy</button><div class="sep"></div><button class="m-look">Look Up</button></div>
<div class="def"><b>how it works</b> <span>phrase</span><br>Design judged by function and experience, not appearance alone.</div>
<div class="hint">Drag to select</div>
</div>`;
      const q=s=>root.querySelector(s);
      const stage=q('.stage'),text=q('.text'),sel=q('.sel'),loupe=q('.loupe'),zoom=q('.loupe .text'),menu=q('.menu'),def=q('.def');
      let start=null;
      const pos=e=>{
        const r=stage.getBoundingClientRect(),u=r.width/680;
        return {x:(e.clientX-r.left)/u,y:(e.clientY-r.top)/u,u};
      };
      const update=e=>{
        const p=pos(e);
        const x1=Math.min(start.x,p.x),x2=Math.max(start.x,p.x);
        const tr=text.getBoundingClientRect(),sr=stage.getBoundingClientRect();
        const top=(tr.top-sr.top)/p.u,height=tr.height/p.u;
        sel.style.left=`calc(${x1}*var(--u))`;sel.style.width=`calc(${Math.max(4,x2-x1)}*var(--u))`;
        sel.style.top=`calc(${top}*var(--u))`;sel.style.height=`calc(${height}*var(--u))`;
        q('.h1').style.left=`calc(${x1}*var(--u))`;q('.h1').style.top=`calc(${top}*var(--u))`;
        q('.h2').style.left=`calc(${x2}*var(--u))`;q('.h2').style.top=`calc(${top+height}*var(--u))`;
        loupe.style.left=`calc(${p.x}*var(--u))`;loupe.style.top=`calc(${p.y}*var(--u))`;
        const scale=1.9,tx=150,ty=200-(27*1.5*1.5);
        zoom.style.left='0';zoom.style.top='0';
        zoom.style.transform=`translate(calc(${(64-(p.x-tx)*scale)}*var(--u)),calc(${(64-(p.y-ty)*scale)}*var(--u))) scale(${scale})`;
      };
      this.on(stage,'pointerdown',e=>{start=pos(e);stage.classList.add('selecting');
        stage.classList.remove('selected');def.classList.remove('show');
        stage.setPointerCapture(e.pointerId);update(e);});
      this.on(stage,'pointermove',e=>{if(start)update(e);});
      this.on(stage,'pointerup',e=>{
        if(!start)return;
        const p=pos(e),w=Math.abs(p.x-start.x),mid=(p.x+start.x)/2;
        start=null;
        stage.classList.remove('selecting');
        if(w>=14){
          // keep selection, pop the floating capsule menu above it
          stage.classList.add('selected');
          const tr=text.getBoundingClientRect(),sr=stage.getBoundingClientRect();
          const top=(tr.top-sr.top)/p.u;
          menu.style.left=`calc(${Math.max(96,Math.min(584,mid))}*var(--u))`;
          menu.style.top=`calc(${top-58}*var(--u))`;
          def.style.left=menu.style.left;
          def.style.top=`calc(${top+tr.height/p.u+22}*var(--u))`;
        }
        this.emit({value:Math.round(w),label:'Selection'});
      });
      this.on(menu,'pointerdown',e=>e.stopPropagation());
      this.on(def,'pointerdown',e=>e.stopPropagation());
      this.on(q('.m-copy'),'click',()=>{
        const btn=q('.m-copy');
        if(navigator.clipboard)navigator.clipboard.writeText('Design is how it works.').catch(()=>{});
        btn.textContent='Copied ✓';
        const t=setTimeout(()=>{btn.textContent='Copy';},1400);this._timers.push(t);
        this.emit({value:'copy',label:'Copy'});
      });
      this.on(q('.m-look'),'click',()=>{
        def.classList.toggle('show');
        this.emit({value:'lookup',label:'Look Up'});
      });
    }
  }
  customElements.define(tag,El);
})();
