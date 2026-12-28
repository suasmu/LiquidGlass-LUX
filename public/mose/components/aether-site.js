(() => {
  const tag='motion-aether-site';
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
      const waves=Array.from({length:16},(_,i)=>{
        const y=248+i*8,amp=34-i*1.4;
        return `<path d="M-10 ${y} C 90 ${y-amp}, 170 ${y+amp}, 300 ${y-amp*.6} S 470 ${y+10}, 560 ${y-16}" fill="none" stroke="rgba(64,156,255,${.5-i*.028})" stroke-width="1.3"/>`;
      }).join('');
      root.innerHTML=`<style>
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#fff;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:radial-gradient(120% 130% at 18% 0%,#0b1e3a 0%,#050b18 52%,#02050d 100%);overflow:hidden;user-select:none}
.waves{position:absolute;left:0;bottom:0;width:calc(560*var(--u));height:calc(400*var(--u));transition:transform 1.1s cubic-bezier(.3,1,.3,1)}
.stage.live .waves{transform:translateX(calc(26*var(--u))) scale(1.04)}
nav{position:relative;display:flex;align-items:center;padding:calc(18*var(--u)) calc(30*var(--u));font-size:calc(12*var(--u));color:rgba(255,255,255,.55)}
nav .dots{display:flex;gap:calc(6*var(--u));margin-right:auto}
nav .dots i{width:calc(8*var(--u));height:calc(8*var(--u));border-radius:50%;background:rgba(255,255,255,.22)}
nav .addr{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.1);padding:calc(5*var(--u)) calc(16*var(--u));border-radius:99px;color:rgba(255,255,255,.75)}
nav .sp{margin-left:auto;display:flex;gap:calc(22*var(--u))}
.left{position:absolute;left:calc(44*var(--u));top:calc(88*var(--u));width:calc(300*var(--u))}
.left h2{margin:0;font-size:calc(40*var(--u));line-height:1.06;font-weight:760;letter-spacing:-.03em}
.left p{margin:calc(13*var(--u)) 0 0;color:rgba(255,255,255,.52);font-size:calc(13*var(--u));line-height:1.55}
.play{position:absolute;left:calc(44*var(--u));bottom:calc(34*var(--u));border:0;background:rgba(255,255,255,.94);color:#071224;font:inherit;font-weight:650;font-size:calc(12.5*var(--u));padding:calc(9*var(--u)) calc(18*var(--u));border-radius:99px;cursor:pointer;transition:transform .18s}
.play:active{transform:scale(.94)}
.panel{position:absolute;right:calc(36*var(--u));top:calc(72*var(--u));width:calc(252*var(--u));background:rgba(10,24,48,.55);border:1px solid rgba(110,170,255,.18);border-radius:calc(18*var(--u));padding:calc(20*var(--u)) calc(22*var(--u));backdrop-filter:blur(10px)}
.ms{font-size:calc(27*var(--u));font-weight:760;letter-spacing:-.02em}
.ms small{font-size:calc(14*var(--u));color:rgba(255,255,255,.6);font-weight:600}
.curve{width:100%;height:calc(52*var(--u));margin:calc(8*var(--u)) 0 calc(12*var(--u));display:block}
.code{font-family:ui-monospace,Menlo,monospace;font-size:calc(10.5*var(--u));line-height:1.75;color:rgba(160,200,255,.78);border-top:1px solid rgba(110,170,255,.14);padding-top:calc(11*var(--u));white-space:pre}
.stats{display:flex;gap:calc(12*var(--u));margin-top:calc(14*var(--u))}
.stat{flex:1;border:1px solid rgba(110,170,255,.2);border-radius:calc(12*var(--u));padding:calc(10*var(--u)) calc(13*var(--u));background:rgba(16,42,84,.45)}
.stat b{font-size:calc(19*var(--u))}
.stat span{display:block;color:rgba(255,255,255,.48);font-size:calc(10.5*var(--u));margin-top:calc(2*var(--u))}
</style><div class="stage">
<svg class="waves" viewBox="0 0 560 400" preserveAspectRatio="none">${waves}</svg>
<nav><div class="dots"><i></i><i></i><i></i></div><span class="addr">aether.research</span><div class="sp"><span>Model</span><span>API</span><span>Docs</span></div></nav>
<div class="left"><h2>Intelligence,<br>distilled.</h2><p>Aether-3 multimodal frontier model,<br>built for real-time reasoning.</p></div>
<button class="play">Open Playground</button>
<div class="panel"><div class="ms">18<small> ms</small></div>
<svg class="curve" viewBox="0 0 208 52"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#409cff" stop-opacity=".45"/><stop offset="1" stop-color="#409cff" stop-opacity="0"/></linearGradient></defs>
<path d="M0 40 C 40 38, 62 20, 104 24 S 172 12, 208 16 L208 52 L0 52 Z" fill="url(#g)"/>
<path d="M0 40 C 40 38, 62 20, 104 24 S 172 12, 208 16" fill="none" stroke="#5ea9ff" stroke-width="2"/></svg>
<div class="code">const aether = new Aether();
await aether.reason({
  input: stream, mode: "live"
});</div>
<div class="stats"><div class="stat"><b>94.2%</b><span>accuracy</span></div><div class="stat"><b>1M</b><span>context</span></div></div>
</div></div>`;
      const q=s=>root.querySelector(s);
      let live=false;
      this.on(q('.play'),'click',()=>{live=!live;q('.stage').classList.toggle('live',live);q('.play').textContent=live?'Playground Live':'Open Playground';this.emit({value:live?1:0,label:'Open Playground'});});
      this.on(q('.panel'),'click',()=>this.emit({value:18,label:'18ms'}));
    }
  }
  customElements.define(tag,El);
})();
