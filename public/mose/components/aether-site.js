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

      const waves=`<path d="M-10 190 C 90 120, 190 180, 330 104" fill="none" stroke="rgba(120,190,255,0.34)" stroke-width="1.1"/><path d="M-10 197 C 90 127, 190 187, 330 111" fill="none" stroke="rgba(120,190,255,0.32)" stroke-width="1.1"/><path d="M-10 204 C 90 134, 190 194, 330 118" fill="none" stroke="rgba(120,190,255,0.31)" stroke-width="1.1"/><path d="M-10 211 C 90 141, 190 201, 330 125" fill="none" stroke="rgba(120,190,255,0.29)" stroke-width="1.1"/><path d="M-10 218 C 90 148, 190 208, 330 132" fill="none" stroke="rgba(120,190,255,0.28)" stroke-width="1.1"/><path d="M-10 225 C 90 155, 190 215, 330 139" fill="none" stroke="rgba(120,190,255,0.26)" stroke-width="1.1"/><path d="M-10 232 C 90 162, 190 222, 330 146" fill="none" stroke="rgba(120,190,255,0.24)" stroke-width="1.1"/><path d="M-10 239 C 90 169, 190 229, 330 153" fill="none" stroke="rgba(120,190,255,0.23)" stroke-width="1.1"/><path d="M-10 246 C 90 176, 190 236, 330 160" fill="none" stroke="rgba(120,190,255,0.21)" stroke-width="1.1"/><path d="M-10 253 C 90 183, 190 243, 330 167" fill="none" stroke="rgba(120,190,255,0.20)" stroke-width="1.1"/><path d="M-10 260 C 90 190, 190 250, 330 174" fill="none" stroke="rgba(120,190,255,0.18)" stroke-width="1.1"/><path d="M-10 267 C 90 197, 190 257, 330 181" fill="none" stroke="rgba(120,190,255,0.16)" stroke-width="1.1"/><path d="M-10 274 C 90 204, 190 264, 330 188" fill="none" stroke="rgba(120,190,255,0.15)" stroke-width="1.1"/><path d="M-10 281 C 90 211, 190 271, 330 195" fill="none" stroke="rgba(120,190,255,0.13)" stroke-width="1.1"/><path d="M-10 288 C 90 218, 190 278, 330 202" fill="none" stroke="rgba(120,190,255,0.12)" stroke-width="1.1"/><path d="M-10 295 C 90 225, 190 285, 330 209" fill="none" stroke="rgba(120,190,255,0.10)" stroke-width="1.1"/>`;
      root.innerHTML=`<style>
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
:host{color:#fff}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#f0f0f3;overflow:hidden;user-select:none;display:flex;flex-direction:column;padding:calc(28*var(--u))}.chrome{background:#050a14;border-radius:calc(18*var(--u)) calc(18*var(--u)) 0 0}nav{background:radial-gradient(110% 300% at 22% 0%,#050f1e,#01030a)}.scroll{background:radial-gradient(110% 120% at 22% 0%,#061222 0%,#02060f 55%,#000208 100%);border-radius:0 0 calc(18*var(--u)) calc(18*var(--u))}
.chrome{flex:none;height:calc(30*var(--u));display:flex;align-items:center;padding:0 calc(18*var(--u));background:#050a14;border-bottom:1px solid rgba(255,255,255,.07);position:relative;z-index:7}
.chrome i{width:calc(10*var(--u));height:calc(10*var(--u));border-radius:50%;background:rgba(255,255,255,.22);margin-right:calc(7*var(--u))}
.chrome .url{position:absolute;left:50%;transform:translateX(-50%);background:rgba(255,255,255,.09);color:rgba(255,255,255,.75);font-size:calc(11.5*var(--u));padding:calc(4*var(--u)) calc(34*var(--u));border-radius:99px;font-family:ui-monospace,Menlo,monospace}
nav{flex:none;display:flex;align-items:center;padding:calc(10*var(--u)) calc(24*var(--u));font-size:calc(10.5*var(--u));color:rgba(255,255,255,.55);z-index:6}
nav b{color:#fff;font-size:calc(12*var(--u));letter-spacing:.22em;margin-right:auto}
nav b i{display:inline-block;width:calc(7*var(--u));height:calc(7*var(--u));border-radius:50%;background:#38b6f6;margin-right:calc(8*var(--u))}
nav .links{display:flex;gap:calc(22*var(--u));margin-right:calc(26*var(--u))}
nav span{cursor:pointer}nav span.act{color:#fff;font-weight:650}
.try{border:0;background:#fff;color:#0a0f1c;font:inherit;font-weight:680;font-size:calc(11.5*var(--u));padding:calc(6*var(--u)) calc(14*var(--u));border-radius:99px;cursor:pointer}
.scroll{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;scroll-behavior:smooth;scrollbar-width:none}
.scroll::-webkit-scrollbar{display:none}
.sec{min-height:100%;padding:calc(14*var(--u)) calc(28*var(--u));position:relative}
.hero{display:grid;grid-template-columns:1.05fr .95fr;gap:calc(18*var(--u));height:100%}
.hero-l{position:relative;display:flex;flex-direction:column}
.hero-l h2{margin:calc(8*var(--u)) 0 0;font-size:calc(32*var(--u));font-weight:780;letter-spacing:-.035em;line-height:1.04}
.hero-l p{margin:calc(10*var(--u)) 0 0;color:rgba(255,255,255,.55);font-size:calc(12.5*var(--u))}
.waves{position:absolute;left:calc(-36*var(--u));right:0;bottom:calc(38*var(--u));height:calc(170*var(--u));pointer-events:none}
.waves svg{width:100%;height:100%}
.hero-btns{margin-top:auto;display:flex;align-items:center;gap:calc(14*var(--u));padding-bottom:calc(6*var(--u));position:relative;z-index:2}
.play{border:0;background:#fff;color:#0a0f1c;font:inherit;font-weight:680;font-size:calc(12.5*var(--u));padding:calc(10*var(--u)) calc(18*var(--u));border-radius:99px;cursor:pointer}
.play:active,.try:active{transform:scale(.94)}
.modes{margin-left:auto;display:flex;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.09);border-radius:99px;padding:calc(3*var(--u))}
.modes button{border:0;background:transparent;color:rgba(255,255,255,.55);font:inherit;font-size:calc(11.5*var(--u));font-weight:600;padding:calc(6*var(--u)) calc(13*var(--u));border-radius:99px;cursor:pointer}
.modes button.on{background:#fff;color:#0a0f1c}
.hero-r{display:flex;flex-direction:column;gap:calc(10*var(--u))}
.card{background:rgba(255,255,255,.035);border:1px solid rgba(140,200,255,.14);border-radius:calc(16*var(--u));padding:calc(11*var(--u)) calc(15*var(--u))}
.card .lab{display:flex;align-items:baseline;font-size:calc(10.5*var(--u));color:rgba(255,255,255,.45)}
.card .lab b{margin-left:auto;color:#38b6f6;font-weight:600;font-family:ui-monospace,Menlo,monospace}
.big-num{color:#fff;font-size:calc(23*var(--u));white-space:nowrap;font-weight:780;letter-spacing:-.03em;line-height:1.05}
.spark{width:100%;height:calc(32*var(--u));margin-top:calc(6*var(--u))}
.code{font-family:ui-monospace,Menlo,monospace;font-size:calc(8.5*var(--u));line-height:1.65;color:rgba(255,255,255,.78);white-space:pre-wrap;word-break:break-word}
.code .dim{color:rgba(255,255,255,.4)}
.run{border:0;background:rgba(255,255,255,.12);color:#fff;font:inherit;font-size:calc(10.5*var(--u));font-weight:650;padding:calc(3*var(--u)) calc(10*var(--u));border-radius:99px;cursor:pointer}
.stats{display:grid;grid-template-columns:1.15fr .85fr;gap:calc(12*var(--u))}
.stats .card{min-height:calc(70*var(--u));display:flex;flex-direction:column}
.stats .sub{margin-top:auto;font-size:calc(10.5*var(--u));color:rgba(255,255,255,.45)}
.meter{height:calc(3*var(--u));border-radius:99px;background:rgba(255,255,255,.14);margin-top:calc(8*var(--u));overflow:hidden}
.meter i{display:block;height:100%;width:94.2%;background:linear-gradient(90deg,#fff,#38b6f6);border-radius:99px}
h2.big{font-size:calc(28*var(--u));font-weight:780;letter-spacing:-.03em;margin:calc(10*var(--u)) 0 calc(20*var(--u))}
.sec-head{display:flex;align-items:flex-end}
.sec-head .modes{margin-bottom:calc(20*var(--u))}
.bench{display:flex;flex-direction:column;gap:calc(10*var(--u))}
.brow{display:flex;align-items:center;gap:calc(18*var(--u));background:rgba(255,255,255,.03);border:1px solid rgba(140,200,255,.12);border-radius:calc(14*var(--u));padding:calc(15*var(--u)) calc(18*var(--u));font-size:calc(12.5*var(--u))}
.brow .nm{width:calc(104*var(--u));flex:none;color:rgba(255,255,255,.75)}
.brow.pro .nm{color:#fff;font-weight:680}
.brow .bar{flex:1;height:calc(4*var(--u));border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden}
.brow .bar i{display:block;height:100%;border-radius:99px;background:rgba(255,255,255,.45);transition:width .9s cubic-bezier(.22,.8,.3,1)}
.brow.pro .bar i{background:linear-gradient(90deg,#fff,#38b6f6)}
.brow .val{width:calc(52*var(--u));text-align:right;font-variant-numeric:tabular-nums;color:rgba(255,255,255,.8)}
.call{display:grid;grid-template-columns:.9fr 1.1fr;gap:calc(30*var(--u))}
.task{display:flex;padding:calc(12*var(--u)) calc(14*var(--u));font-size:calc(12.5*var(--u));color:rgba(255,255,255,.55);border:1px solid transparent;border-radius:calc(12*var(--u));cursor:pointer;margin-bottom:calc(6*var(--u))}
.task b{margin-left:auto;color:#38b6f6;font-family:ui-monospace,Menlo,monospace;font-weight:600;font-size:calc(10.5*var(--u))}
.task.on{color:#fff;border-color:rgba(56,182,246,.45);background:rgba(56,182,246,.06)}
.tiers{display:grid;grid-template-columns:1fr 1fr;gap:calc(18*var(--u));margin-top:calc(6*var(--u))}
.tier{background:rgba(255,255,255,.03);border:1px solid rgba(140,200,255,.13);border-radius:calc(18*var(--u));padding:calc(20*var(--u)) calc(22*var(--u))}
.tier.pro{background:linear-gradient(170deg,rgba(56,140,246,.16),rgba(255,255,255,.03) 55%);border-color:rgba(56,182,246,.4)}
.tier h4{margin:0;font-size:calc(13*var(--u))}
.price{font-size:calc(34*var(--u));font-weight:780;letter-spacing:-.03em;margin:calc(8*var(--u)) 0}
.price small{font-size:calc(11*var(--u));color:rgba(255,255,255,.45);font-weight:550}
.tier ul{list-style:none;margin:0 0 calc(18*var(--u));padding:0;font-size:calc(11.5*var(--u));line-height:2;color:rgba(255,255,255,.55)}
.tier .cta2{width:100%;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#fff;font:inherit;font-weight:650;font-size:calc(12.5*var(--u));padding:calc(11*var(--u));border-radius:99px;cursor:pointer}
.tier.pro .cta2{background:#fff;color:#0a0f1c;border-color:#fff}
.rv{opacity:0;transform:translateY(calc(14*var(--u)));transition:opacity .6s,transform .6s cubic-bezier(.22,.8,.3,1)}
.sec.in .rv{opacity:1;transform:none}
</style><div class="stage">
<div class="chrome"><i></i><i></i><i></i><span class="url">aether.research</span></div>
<nav><b><i></i>AETHER</b><div class="links"><span data-go="0" class="act">Aether-3</span><span data-go="1">Benchmarks</span><span data-go="2">Live API</span><span data-go="3">Pricing</span></div><button class="try">Try Aether</button></nav>
<div class="scroll">
<section class="sec" data-sec="0"><div class="hero">
<div class="hero-l rv"><h2>Intelligence,<br>distilled.</h2><p>Aether-3 multimodal frontier model.</p>
<div class="waves"><svg viewBox="0 0 330 270" preserveAspectRatio="none">${waves}</svg></div>
<div class="hero-btns"><button class="play">Open Playground</button>
<div class="modes"><button class="on">Reasoning</button><button>Vision</button><button>Audio</button></div></div></div>
<div class="hero-r">
<div class="card rv"><div class="lab"><span class="big-num">18 ms</span><b>&#9679; aether-3-pro</b></div>
<div class="lab">Median first token</div>
<svg class="spark" viewBox="0 0 260 44" preserveAspectRatio="none"><path d="M0 38 C 50 34, 80 14, 130 16 C 180 18, 220 10, 260 12 L260 44 L0 44Z" fill="rgba(56,182,246,.22)"/><path d="M0 38 C 50 34, 80 14, 130 16 C 180 18, 220 10, 260 12" fill="none" stroke="#38b6f6" stroke-width="2"/></svg></div>
<div class="card rv"><div class="lab"><span style="font-family:ui-monospace,Menlo,monospace">synthesis.ts</span><b><button class="run">Run &#9656;</button></b></div>
<div class="code">const res = await aether.reason({
  model: "aether-3-pro",
  input: "Verify damping &zeta; = 0.86"
});
<span class="dim">// &rarr; M_p = 0.51% &middot; Stable. Verified.</span></div>
<div class="lab"><span>0 external deps</span><b>168 tok/s</b></div></div>
<div class="stats">
<div class="card rv"><div class="big-num">94.2%</div><div class="meter"><i></i></div><div class="sub">Reasoning SOTA</div></div>
<div class="card rv"><div class="big-num">1M</div><div class="sub">Token context</div></div>
</div></div></div></section>
<section class="sec" data-sec="1"><div class="sec-head rv"><h2 class="big">Measured leap.</h2>
<div class="modes" style="margin-left:auto"><button class="on">Reasoning</button><button>Code</button><button>Math</button></div></div>
<div class="bench rv">
<div class="brow pro"><span class="nm">Aether-3 Pro</span><span class="bar"><i style="width:94.2%"></i></span><span class="val">94.2%</span></div>
<div class="brow"><span class="nm">Aether-3 Flash</span><span class="bar"><i style="width:87.6%"></i></span><span class="val">87.6%</span></div>
<div class="brow"><span class="nm">Aether-2.5</span><span class="bar"><i style="width:79.4%"></i></span><span class="val">79.4%</span></div>
</div></section>
<section class="sec" data-sec="2"><div class="call">
<div class="rv"><h2 class="big">One call.<br>Any modality.</h2>
<div class="task on">Verify formal proof<b>reason</b></div>
<div class="task">Synthesize shader<b>code</b></div>
<div class="task">Live audio stream<b>audio</b></div></div>
<div class="card rv"><div class="lab"><span style="font-family:ui-monospace,Menlo,monospace">aether-3-pro</span><b>168 tok/s&nbsp; <button class="run">Run</button></b></div>
<div class="code" style="margin-top:calc(12*var(--u))"><span class="dim">&rsaquo; Verify convergence of harmonic damping ratio &zeta; = 0.86</span>

&zeta; = 0.86 &isin; (0, 1) &rarr; underdamped stable pole pair.
Peak overshoot M_p = exp(-&pi;&zeta; / &radic;(1 - &zeta;&sup2;)) = 0.51%.
Settling time (2% band) = 4 / (&zeta; &middot; &omega;_n). Verified. <span style="color:#38b6f6">&#9612;</span></div></div>
</div></section>
<section class="sec" data-sec="3">
<div class="sec-head rv"><h2 class="big">Predictable scale.</h2>
<div class="modes" style="margin-left:auto"><button class="on">Standard</button><button>Batch &middot; -50%</button></div></div>
<div class="tiers">
<div class="tier rv"><h4>Aether-3 Flash</h4><div class="price"><span class="p1">$0.40</span> <small>/1M tokens</small></div>
<ul><li>18 ms median first-token latency</li><li>256K unified multimodal context</li><li>Native low-latency voice streaming</li></ul>
<button class="cta2">Get Flash Key</button></div>
<div class="tier pro rv"><h4>Aether-3 Pro</h4><div class="price"><span class="p2">$2.50</span> <small>/1M tokens</small></div>
<ul><li>Frontier adaptive deep reasoning</li><li>1M token persistent context cache</li><li>Zero-retention enterprise SLA</li></ul>
<button class="cta2">Start Building</button></div></div></section>
</div></div>`;
      const q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)];
      const scroller=q('.scroll'),secs=qa('.sec'),navGo=qa('nav span[data-go]');
      const names=['Aether-3','Benchmarks','Live API','Pricing'];
      let cur=0,auto=true,idle=null;
      const go=i=>{cur=i;scroller.scrollTo({top:secs[i].offsetTop,behavior:'smooth'});};
      const pause=()=>{auto=false;if(idle)clearTimeout(idle);
        idle=setTimeout(()=>{auto=true;},10000);this._timers.push(idle);};
      navGo.forEach(sp=>this.on(sp,'click',()=>{pause();go(+sp.dataset.go);
        this.emit({value:names[+sp.dataset.go],label:'section'});}));
      this.on(scroller,'scroll',()=>{
        let c=0;secs.forEach((sec,i)=>{if(sec.offsetTop<=scroller.scrollTop+scroller.clientHeight*.45)c=i;});
        cur=c;navGo.forEach(sp=>sp.classList.toggle('act',+sp.dataset.go===c));
      },{passive:true});
      this.on(scroller,'pointerdown',pause);
      this.every(3400,()=>{ if(auto) go((cur+1)%4); });
      if('IntersectionObserver' in window){
        const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');}),{root:scroller,threshold:.15});
        secs.forEach(sec=>io.observe(sec));this._cl.push(()=>io.disconnect());
      }else secs.forEach(sec=>sec.classList.add('in'));
      qa('.modes').forEach(m=>qa('button',m).forEach(()=>{}));
      root.querySelectorAll('.modes button').forEach(btn=>this.on(btn,'click',()=>{
        [...btn.parentElement.children].forEach(x=>x.classList.toggle('on',x===btn));
        if(btn.textContent.includes('Batch')){q('.p1').textContent='$0.20';q('.p2').textContent='$1.25';}
        if(btn.textContent==='Standard'){q('.p1').textContent='$0.40';q('.p2').textContent='$2.50';}
        this.emit({value:btn.textContent,label:'mode'});}));
      qa('.task').forEach(t=>this.on(t,'click',()=>{
        qa('.task').forEach(x=>x.classList.toggle('on',x===t));
        this.emit({value:t.textContent.trim(),label:'task'});}));
      qa('.run').forEach(r=>this.on(r,'click',()=>this.emit({value:1,label:'Run'})));
      this.on(q('.play'),'click',()=>this.emit({value:1,label:'Open Playground'}));
      this.on(q('.try'),'click',()=>this.emit({value:1,label:'Try Aether'}));
      qa('.tier .cta2').forEach(b=>this.on(b,'click',()=>this.emit({value:b.textContent,label:'pricing'})));

    }
  }
  customElements.define(tag,El);
})();
