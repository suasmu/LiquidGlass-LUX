(() => {
  const tag='motion-vektor-site';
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

.site{position:absolute;inset:calc(14*var(--u));border-radius:calc(22*var(--u));background:radial-gradient(120% 90% at 50% 0%,#17191f,#050607 62%);border:1px solid rgba(255,255,255,.08);box-shadow:0 calc(22*var(--u)) calc(52*var(--u)) rgba(0,0,0,.4);overflow:hidden;display:flex;flex-direction:column;color:#f4f5f7}
.chrome{display:flex;align-items:center;padding:calc(11*var(--u)) calc(16*var(--u))}
.chrome i{width:calc(10*var(--u));height:calc(10*var(--u));border-radius:50%;background:#2c2f36;display:block;margin-right:calc(7*var(--u))}
.url{margin:0 auto;background:#17191f;border-radius:99px;padding:calc(5*var(--u)) calc(26*var(--u));font-size:calc(12.5*var(--u));color:#9aa1b1;font-weight:550}
.nav{display:flex;align-items:center;padding:calc(8*var(--u)) calc(26*var(--u));font-size:calc(12.5*var(--u));color:#9aa1b1;font-weight:550}
.nav b{color:#fff;font-size:calc(14*var(--u));letter-spacing:.14em;margin-right:auto}
.nav span{margin-left:calc(22*var(--u));cursor:pointer}
.reserve{margin-left:calc(22*var(--u));border:0;background:#fff;color:#0a0b0d;font:inherit;font-size:calc(12.5*var(--u));font-weight:700;border-radius:99px;padding:calc(7*var(--u)) calc(18*var(--u));cursor:pointer}
.hero{text-align:center;margin-top:calc(14*var(--u))}
.hero h2{font-size:calc(40*var(--u));font-weight:780;letter-spacing:-.03em;margin:0}
.hero p{font-size:calc(12.5*var(--u));color:#8a90a0;margin:calc(6*var(--u)) 0 0}
.car{flex:1;display:grid;place-items:center;min-height:0;padding:0 calc(40*var(--u))}
.car svg{width:100%;max-width:calc(520*var(--u));height:auto;overflow:visible}
.foot{display:flex;align-items:flex-end;padding:calc(6*var(--u)) calc(30*var(--u)) calc(22*var(--u))}
.stats{display:flex;gap:calc(34*var(--u));margin-right:auto}
.stat b{font-size:calc(21*var(--u));font-weight:750;font-variant-numeric:tabular-nums}
.stat span{display:block;font-size:calc(10.5*var(--u));color:#8a90a0;letter-spacing:.08em;text-transform:uppercase;margin-top:calc(2*var(--u))}
.modes{display:flex;gap:calc(6*var(--u));background:#17191f;border:1px solid rgba(255,255,255,.07);border-radius:99px;padding:calc(5*var(--u))}
.modes button{border:0;background:transparent;color:#9aa1b1;font:inherit;font-size:calc(12.5*var(--u));font-weight:650;border-radius:99px;padding:calc(7*var(--u)) calc(17*var(--u));cursor:pointer;transition:all .25s}
.modes button.on{background:#fff;color:#0a0b0d}
</style><div class="stage"><div class="site">
<div class="chrome"><i></i><i></i><span class="url">vektor.auto</span></div>
<div class="nav"><b>VEKTOR</b><span>Model</span><span>Range</span><span>Studio</span><button class="reserve">Reserve</button></div>
<div class="hero"><h2>Pure Velocity.</h2><p>Dual motor electric GT.</p></div>
<div class="car"><svg viewBox="0 0 560 170">
<defs>
<linearGradient id="body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f4f7"/><stop offset=".38" stop-color="#c9ced8"/><stop offset=".72" stop-color="#8b919e"/><stop offset="1" stop-color="#565c68"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d4656"/><stop offset="1" stop-color="#10141c"/></linearGradient>
<radialGradient id="shadow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
</defs>
<ellipse cx="280" cy="150" rx="262" ry="15" fill="url(#shadow)"/>
<path d="M28 122 C34 104 62 96 108 90 C150 84 176 60 216 46 C258 32 322 32 368 48 C404 60 428 78 470 86 C512 93 534 102 536 116 C537 128 528 134 508 135 L462 136 A46 46 0 0 0 370 136 L196 136 A46 46 0 0 0 104 136 L52 135 C34 134 25 131 28 122 Z" fill="url(#body)"/>
<path d="M196 84 C222 58 256 46 300 45 C340 44 374 56 402 80 C366 74 300 72 252 76 C228 78 208 81 196 84 Z" fill="url(#glass)"/>
<path d="M40 112 C150 96 380 92 524 108" fill="none" stroke="#ffffff" stroke-opacity=".55" stroke-width="2"/>
<path d="M120 132 C240 124 360 124 452 131" fill="none" stroke="#2c3038" stroke-opacity=".5" stroke-width="3"/>
<path d="M36 114 C52 108 70 105 86 104 L82 112 C64 114 48 115 36 114Z" fill="#dff1ff"/>
<path d="M500 104 C516 106 528 110 533 114 L502 114Z" fill="#ff5a4e"/>
<g><circle cx="150" cy="136" r="34" fill="#0b0c0f"/><circle cx="150" cy="136" r="21" fill="none" stroke="#c9ced8" stroke-width="3"/><g stroke="#9aa1b1" stroke-width="3.4" stroke-linecap="round"><path d="M150 136 150 118M150 136 167 145M150 136 133 145M150 136 164 124M150 136 136 124"/></g><circle cx="150" cy="136" r="4.5" fill="#e8eaee"/></g>
<g><circle cx="416" cy="136" r="34" fill="#0b0c0f"/><circle cx="416" cy="136" r="21" fill="none" stroke="#c9ced8" stroke-width="3"/><g stroke="#9aa1b1" stroke-width="3.4" stroke-linecap="round"><path d="M416 136 416 118M416 136 433 145M416 136 399 145M416 136 430 124M416 136 402 124"/></g><circle cx="416" cy="136" r="4.5" fill="#e8eaee"/></g>
</svg></div>
<div class="foot">
<div class="stats">
<div class="stat"><b class="s0">580</b><span>hp</span></div>
<div class="stat"><b class="s1">2.4</b><span>0–100 s</span></div>
<div class="stat"><b class="s2">920</b><span>Nm</span></div>
</div>
<div class="modes"><button class="on">Drive</button><button>Track</button><button>Range</button></div>
</div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const data={Drive:['580','2.4','920'],Track:['640','2.1','980'],Range:['420','3.6','700']};
qa('.modes button').forEach(b=>this.on(b,'click',()=>{
 qa('.modes button').forEach(x=>x.classList.toggle('on',x===b));
 const d=data[b.textContent];
 q('.s0').textContent=d[0];q('.s1').textContent=d[1];q('.s2').textContent=d[2];
 this.emit({value:b.textContent,label:'mode'});}));
this.on(q('.reserve'),'click',e=>{e.target.textContent='Reserved ✓';
 this.emit({value:'VEKTOR GT',label:'reserve'});});

    }
  }
  customElements.define(tag,El);
})();
