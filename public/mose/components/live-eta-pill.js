(() => {
  const tag='motion-live-eta-pill';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:radial-gradient(60% 70% at 50% 45%,#fff,#fbfbfd 70%,#f6f7fa);overflow:hidden;user-select:none}
.w{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}
.card{background:#fff;border:1px solid rgba(20,30,60,.05);box-shadow:0 calc(24*var(--u)) calc(50*var(--u)) rgba(70,100,180,.16),0 calc(4*var(--u)) calc(14*var(--u)) rgba(70,100,180,.08);border-radius:calc(24*var(--u))}
button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
.pill{display:inline-flex;align-items:center;gap:calc(6*var(--u));padding:calc(8*var(--u)) calc(16*var(--u));border-radius:99px;font-size:calc(14*var(--u));font-weight:600;color:#5b6070;background:#fff;box-shadow:0 calc(6*var(--u)) calc(18*var(--u)) rgba(70,100,180,.12);transition:all .3s cubic-bezier(.3,1.4,.4,1)}
.pill.on{color:#0a6cff;box-shadow:0 0 0 calc(1.5*var(--u)) #7db8ff,0 calc(8*var(--u)) calc(20*var(--u)) rgba(10,108,255,.18)}
.pill:active{transform:scale(.94)}

.stage{background:radial-gradient(55% 65% at 50% 46%,#fff,#fbfbfd 75%,#f4f6fa)}
.card{background:linear-gradient(165deg,rgba(255,255,255,.97),rgba(244,247,252,.92));border:1px solid rgba(255,255,255,.9);
 box-shadow:0 calc(26*var(--u)) calc(52*var(--u)) rgba(80,110,180,.18),0 calc(4*var(--u)) calc(14*var(--u)) rgba(80,110,180,.1),inset 0 1px 0 #fff,inset 0 calc(-10*var(--u)) calc(20*var(--u)) rgba(180,205,245,.18)}
.wrap{width:calc(404*var(--u));top:47%;display:grid;gap:calc(16*var(--u))}
.route{position:relative;padding:calc(18*var(--u)) calc(24*var(--u)) calc(20*var(--u));border-radius:calc(26*var(--u));overflow:hidden}
.route:before{content:'';position:absolute;inset:0;background:
 radial-gradient(70% 90% at 85% 0%,rgba(190,220,255,.35),transparent 60%),
 linear-gradient(115deg,transparent 55%,rgba(170,205,250,.16) 72%,transparent 88%);pointer-events:none}
.head{position:relative;display:flex;align-items:center;gap:calc(6*var(--u));font-size:calc(15*var(--u));font-weight:650}
.pin{color:#0a84ff;font-size:calc(15*var(--u))}
.badge{margin-left:auto;background:#e2efff;color:#0a74e8;font-size:calc(12*var(--u));font-weight:650;
 padding:calc(5*var(--u)) calc(11*var(--u));border-radius:99px;transition:all .35s}
.eta{position:relative;margin-top:calc(8*var(--u));display:flex;align-items:baseline;gap:calc(10*var(--u))}
.eta b{font-size:calc(34*var(--u));font-weight:750;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.eta span{font-size:calc(15*var(--u));color:#8a8f9d;font-weight:550}
.line{position:relative;margin-top:calc(18*var(--u));height:calc(5*var(--u))}
.line .track,.line .prog{position:absolute;left:0;top:50%;height:calc(4*var(--u));transform:translateY(-50%);border-radius:99px}
.line .track{right:0;background:repeating-linear-gradient(90deg,#d6dbe6 0 calc(8*var(--u)),transparent calc(8*var(--u)) calc(14*var(--u)))}
.line .prog{background:repeating-linear-gradient(90deg,#0a84ff 0 calc(8*var(--u)),transparent calc(8*var(--u)) calc(14*var(--u)));
 transition:width 1.1s cubic-bezier(.3,.9,.3,1)}
.line .prog:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent 55%,rgba(20,200,170,.75));
 -webkit-mask:repeating-linear-gradient(90deg,#000 0 calc(8*var(--u)),transparent calc(8*var(--u)) calc(14*var(--u)));
 mask:repeating-linear-gradient(90deg,#000 0 calc(8*var(--u)),transparent calc(8*var(--u)) calc(14*var(--u)))}
.dot0,.dot1{position:absolute;top:50%;width:calc(11*var(--u));height:calc(11*var(--u));border-radius:50%;
 background:#fff;transform:translate(-50%,-50%);z-index:2}
.dot0{left:0;border:calc(3*var(--u)) solid #0a84ff}
.dot1{left:100%;border:calc(3*var(--u)) solid #30c759}
.chev{position:absolute;top:50%;width:calc(30*var(--u));height:calc(30*var(--u));border-radius:50%;z-index:3;
 background:radial-gradient(circle at 35% 30%,#fff,#eaf3ff);border:1px solid rgba(120,180,255,.55);
 box-shadow:0 calc(7*var(--u)) calc(16*var(--u)) rgba(10,110,255,.3),inset 0 1px 0 #fff;
 transform:translate(-50%,-50%);display:grid;place-content:center;color:#0a74e8;font-size:calc(13*var(--u));
 transition:left 1.1s cubic-bezier(.3,.9,.3,1)}
.modes{display:flex;background:rgba(238,240,246,.92);border:1px solid rgba(255,255,255,.85);border-radius:99px;
 padding:calc(5*var(--u));box-shadow:inset 0 calc(2*var(--u)) calc(7*var(--u)) rgba(90,110,160,.14),0 calc(14*var(--u)) calc(30*var(--u)) rgba(80,110,180,.14)}
.modes button{flex:1;display:flex;align-items:center;justify-content:center;gap:calc(7*var(--u));
 padding:calc(10*var(--u)) 0;border-radius:99px;font-size:calc(14.5*var(--u));font-weight:600;color:#6d7280;
 transition:all .4s cubic-bezier(.3,1.35,.4,1)}
.modes button svg{width:calc(18*var(--u));height:calc(18*var(--u))}
.modes button.on{background:linear-gradient(165deg,#fff,#eef5ff);color:#0a74e8;
 box-shadow:0 calc(7*var(--u)) calc(18*var(--u)) rgba(80,130,220,.25),inset 0 1px 0 #fff;transform:scale(1.03)}
.modes button:active{transform:scale(.95)}
</style><div class="stage"><div class="w wrap"><div class="card route">
<div class="head"><svg width="15" height="15" viewBox="0 0 24 24" fill="#0a84ff"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>Apple Park<span class="badge">Fastest · I-280</span></div>
<div class="eta"><b class="t">14 min</b><span class="d">· 6.4 km</span></div>
<div class="line"><div class="track"></div><div class="prog"></div><i class="dot0"></i><i class="dot1"></i><div class="chev">▶</div></div></div>
<div class="modes">
<button class="on" data-m="Drive"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 11l1.7-4.2A2 2 0 0 1 8.6 5.5h6.8a2 2 0 0 1 1.9 1.3L19 11h.5A1.5 1.5 0 0 1 21 12.5V17a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4.5A1.5 1.5 0 0 1 4.5 11H5zm2.2 0h9.6l-1.2-3H8.4l-1.2 3zM7 15.2A1.3 1.3 0 1 0 7 12.6a1.3 1.3 0 0 0 0 2.6zm10 0a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6z"/></svg>Drive</button>
<button data-m="Walk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="13.5" cy="4" r="1.8" fill="currentColor" stroke="none"/><path d="M12.5 8 10 11l2 2.5.8 4.5M10 11l-2.2 2.6M12 13.5l-3 3.2-1 3.3M12.5 8l2.3 1.8 2.7.7M12.5 8l-1 3"/></svg>Walk</button>
<button data-m="Transit"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 3h12a2 2 0 0 1 2 2v9.5a2.5 2.5 0 0 1-2.5 2.5H17l1.6 2.6a1 1 0 0 1-1.7 1L15.2 18H8.8l-1.7 2.6a1 1 0 0 1-1.7-1L7 17h-.5A2.5 2.5 0 0 1 4 14.5V5a2 2 0 0 1 2-2zm0 2v6h12V5H6zm1.5 9.5A1.4 1.4 0 1 0 7.5 11.7a1.4 1.4 0 0 0 0 2.8zm9 0a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8z"/></svg>Transit</button>
</div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const data={Drive:['14 min','· 6.4 km','Fastest · I-280',62],Walk:['78 min','· 6.1 km','Mostly Flat',34],Transit:['26 min','· 6.8 km','Line 53 · 2 stops',46]};
const setMode=m=>{qa('.modes button').forEach(x=>x.classList.toggle('on',x.dataset.m===m));
 q('.t').textContent=data[m][0];q('.d').textContent=data[m][1];q('.badge').textContent=data[m][2];
 q('.prog').style.width=data[m][3]+'%';q('.chev').style.left=data[m][3]+'%';};
q('.prog').style.width='8%';q('.chev').style.left='8%';
requestAnimationFrame(()=>requestAnimationFrame(()=>setMode('Drive')));
qa('.modes button').forEach(b=>this.on(b,'click',()=>{setMode(b.dataset.m);
 this.emit({value:b.dataset.m,label:data[b.dataset.m][0]});}));
this.on(q('.route'),'click',()=>{const order=['Drive','Walk','Transit'];
 const cur=qa('.modes button').find(x=>x.classList.contains('on')).dataset.m;
 const next=order[(order.indexOf(cur)+1)%3];setMode(next);
 this.emit({value:next,label:data[next][0]});});

    }
  }
  customElements.define(tag,El);
})();
