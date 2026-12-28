(() => {
  const tag='motion-aether-site';
  if(customElements.get(tag)) return;
  class El extends HTMLElement {
    constructor(){super();this.attachShadow({mode:'open'});this._cl=[];}
    connectedCallback(){this.mount();}
    disconnectedCallback(){this._cl.forEach(f=>f());this._cl=[];}
    emit(d){this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:d}));}
    on(el,ev,fn,opt){el.addEventListener(ev,fn,opt);this._cl.push(()=>el.removeEventListener(ev,fn,opt));}
    mount(){
      const root=this.shadowRoot;
      // 光带:30 条贝塞尔线,左端收拢于一点,中段张开成扇面,右端再收拢上扬
      let waves='';
      const N=30;
      for(let i=0;i<N;i++){
        const s=(i-(N-1)/2)/((N-1)/2); // -1..1
        const a=(0.045+0.34*Math.pow(1-Math.abs(s),0.65)).toFixed(3);
        const y0=228+s*7, y1=196+s*86, y2=92+s*92, y3=64+s*16;
        waves+=`<path d="M-16 ${y0.toFixed(1)} C 118 ${y1.toFixed(1)}, 292 ${y2.toFixed(1)}, 478 ${y3.toFixed(1)}" fill="none" stroke="rgba(145,208,255,${a})" stroke-width="1"/>`;
      }
      root.innerHTML=`<style>
:host{display:block;border-radius:calc(26*var(--u));overflow:hidden;width:100%;container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/800);color:#fff}
*{box-sizing:border-box}
.stage{position:relative;width:100%;height:calc(500*var(--u));border-radius:calc(26*var(--u));clip-path:inset(0 round calc(26*var(--u)));background:#01030a;overflow:hidden;user-select:none;display:flex;flex-direction:column}
.chrome{flex:none;height:calc(26*var(--u));display:flex;align-items:center;padding:0 calc(20*var(--u));background:#050a14;border-bottom:1px solid rgba(255,255,255,.07);position:relative;z-index:7}
.chrome i{width:calc(11*var(--u));height:calc(11*var(--u));border-radius:50%;background:rgba(255,255,255,.22);margin-right:calc(8*var(--u))}
.chrome .url{position:absolute;left:50%;transform:translateX(-50%);background:rgba(255,255,255,.09);color:rgba(255,255,255,.78);font-size:calc(12.5*var(--u));padding:calc(5*var(--u)) calc(44*var(--u));border-radius:99px;font-family:ui-monospace,Menlo,monospace}
nav{flex:none;display:flex;align-items:center;padding:calc(13*var(--u)) calc(26*var(--u));font-size:calc(12*var(--u));color:rgba(255,255,255,.55);background:radial-gradient(110% 300% at 22% 0%,#050f1e,#01030a);z-index:6}
nav b{color:#fff;font-size:calc(13*var(--u));letter-spacing:.22em;margin-right:auto}
nav b i{display:inline-block;width:calc(7*var(--u));height:calc(7*var(--u));border-radius:50%;background:#38b6f6;margin-right:calc(9*var(--u))}
nav .links{display:flex;gap:calc(26*var(--u));margin-right:calc(30*var(--u))}
nav span{cursor:pointer;transition:color .25s}nav span:hover{color:#fff}nav span.act{color:#fff;font-weight:650}
.try{border:0;background:#fff;color:#0a0f1c;font:inherit;font-weight:680;font-size:calc(12.5*var(--u));padding:calc(7*var(--u)) calc(16*var(--u));border-radius:99px;cursor:pointer}
.scroll{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;scroll-behavior:smooth;scrollbar-width:none;scroll-snap-type:y mandatory;background:radial-gradient(115% 125% at 20% 0%,#07142a 0%,#02060f 55%,#000208 100%)}
.scroll::-webkit-scrollbar{display:none}
.sec{height:100%;padding:calc(24*var(--u)) calc(26*var(--u)) calc(26*var(--u));position:relative;overflow:hidden;scroll-snap-align:start;scroll-snap-stop:always;display:flex;flex-direction:column}
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:calc(26*var(--u));height:100%;min-height:0}
.hero-l{position:relative;display:flex;flex-direction:column;min-height:0}
.hero-l h2{margin:calc(14*var(--u)) 0 0;font-size:calc(42*var(--u));font-weight:780;letter-spacing:-.035em;line-height:1.03;position:relative;z-index:2}
.hero-l p{margin:calc(13*var(--u)) 0 0;color:rgba(255,255,255,.55);font-size:calc(13.5*var(--u));position:relative;z-index:2}
.waves{position:absolute;left:calc(-40*var(--u));right:calc(-30*var(--u));bottom:calc(30*var(--u));height:calc(262*var(--u));pointer-events:none}
.waves::before{content:'';position:absolute;inset:8% 4% 0;background:radial-gradient(58% 62% at 56% 44%,rgba(38,120,220,.30),rgba(20,70,150,.12) 55%,transparent 75%);filter:blur(calc(10*var(--u)))}
.waves svg{position:relative;width:100%;height:100%}
.hero-btns{margin-top:auto;display:flex;align-items:center;gap:calc(14*var(--u));position:relative;z-index:2}
.play{white-space:nowrap;border:0;background:#fff;color:#0a0f1c;font:inherit;font-weight:680;font-size:calc(13*var(--u));padding:calc(11*var(--u)) calc(16*var(--u));border-radius:99px;cursor:pointer}
.play:active,.try:active{transform:scale(.94)}
.modes{margin-left:auto;display:flex;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.09);border-radius:99px;padding:calc(3*var(--u))}
.modes button{white-space:nowrap;border:0;background:transparent;color:rgba(255,255,255,.55);font:inherit;font-size:calc(12*var(--u));font-weight:600;padding:calc(7*var(--u)) calc(11*var(--u));border-radius:99px;cursor:pointer;transition:background .25s,color .25s}
.modes button.on{background:#fff;color:#0a0f1c}
.hero-r{display:flex;flex-direction:column;gap:calc(12*var(--u));min-height:0}
.card{background:rgba(255,255,255,.035);border:1px solid rgba(140,200,255,.14);border-radius:calc(18*var(--u));padding:calc(12*var(--u)) calc(16*var(--u))}
.card .lab{display:flex;align-items:baseline;font-size:calc(11.5*var(--u));color:rgba(255,255,255,.45)}
.card .lab b{margin-left:auto;color:#38b6f6;font-weight:600;font-family:ui-monospace,Menlo,monospace}
.big-num{color:#fff;font-size:calc(26*var(--u));white-space:nowrap;font-weight:780;letter-spacing:-.03em;line-height:1.05}
.spark{width:100%;height:calc(30*var(--u));margin-top:calc(6*var(--u));display:block}
.code{font-family:ui-monospace,Menlo,monospace;font-size:calc(10*var(--u));line-height:1.6;color:rgba(255,255,255,.8);white-space:pre-wrap;word-break:break-word;margin:calc(8*var(--u)) 0}
.code .dim{color:rgba(255,255,255,.4)}
.run{border:0;background:rgba(255,255,255,.12);color:#fff;font:inherit;font-size:calc(11*var(--u));font-weight:650;padding:calc(4*var(--u)) calc(12*var(--u));border-radius:99px;cursor:pointer}
.stats{display:grid;grid-template-columns:1.15fr .85fr;gap:calc(12*var(--u));flex:1;min-height:0}
.stats .card{display:flex;flex-direction:column}
.stats .sub{margin-top:auto;font-size:calc(11.5*var(--u));color:rgba(255,255,255,.45)}
.meter{height:calc(3*var(--u));border-radius:99px;background:rgba(255,255,255,.14);margin-top:calc(10*var(--u));overflow:hidden}
.meter i{display:block;height:100%;width:94.2%;background:linear-gradient(90deg,#fff,#38b6f6);border-radius:99px}
h2.big{font-size:calc(40*var(--u));font-weight:780;letter-spacing:-.03em;line-height:1.05;margin:calc(8*var(--u)) 0 calc(18*var(--u))}
.sec-head{display:flex;align-items:flex-start}
.sec-head .modes{margin-top:calc(14*var(--u))}
.bench{display:flex;flex-direction:column;gap:calc(16*var(--u));flex:1;justify-content:center}
.brow{display:flex;align-items:center;gap:calc(22*var(--u));background:rgba(255,255,255,.03);border:1px solid rgba(140,200,255,.12);border-radius:calc(16*var(--u));padding:calc(27*var(--u)) calc(24*var(--u));font-size:calc(14*var(--u))}
.brow.pro{background:linear-gradient(90deg,rgba(56,140,246,.13),rgba(255,255,255,.03) 60%);border-color:rgba(56,182,246,.35)}
.brow .nm{width:calc(128*var(--u));flex:none;color:rgba(255,255,255,.72)}
.brow.pro .nm{color:#fff;font-weight:680}
.brow .bar{flex:1;height:calc(5*var(--u));border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden}
.brow .bar i{display:block;height:100%;border-radius:99px;background:rgba(255,255,255,.45);transition:width .9s cubic-bezier(.22,.8,.3,1)}
.brow.pro .bar i{background:linear-gradient(90deg,#fff,#38b6f6)}
.brow .val{width:calc(60*var(--u));text-align:right;font-variant-numeric:tabular-nums;color:rgba(255,255,255,.85)}
.call{display:grid;grid-template-columns:.88fr 1.12fr;gap:calc(26*var(--u));height:100%;min-height:0}
.call-l{display:flex;flex-direction:column}
.task{display:flex;align-items:center;padding:calc(17*var(--u)) calc(18*var(--u));font-size:calc(14*var(--u));color:rgba(255,255,255,.55);border:1px solid transparent;border-radius:calc(14*var(--u));cursor:pointer;margin-bottom:calc(8*var(--u));transition:border-color .25s,background .25s,color .25s}
.task b{margin-left:auto;color:#38b6f6;font-family:ui-monospace,Menlo,monospace;font-weight:600;font-size:calc(11.5*var(--u))}
.task.on{color:#fff;border-color:rgba(56,182,246,.45);background:rgba(56,182,246,.06)}
.call .card{display:flex;flex-direction:column}
.call .code{font-size:calc(12*var(--u));line-height:1.85;margin-top:calc(18*var(--u))}
.tiers{display:grid;grid-template-columns:1fr 1fr;gap:calc(20*var(--u));flex:1;min-height:0}
.tier{background:rgba(255,255,255,.03);border:1px solid rgba(140,200,255,.13);border-radius:calc(20*var(--u));padding:calc(20*var(--u)) calc(24*var(--u));display:flex;flex-direction:column}
.tier.pro{background:linear-gradient(170deg,rgba(56,140,246,.17),rgba(255,255,255,.03) 55%);border-color:rgba(56,182,246,.42)}
.tier h4{margin:0;font-size:calc(14*var(--u))}
.price{font-size:calc(38*var(--u));font-weight:780;letter-spacing:-.03em;margin:calc(8*var(--u)) 0}
.price small{font-size:calc(12*var(--u));color:rgba(255,255,255,.45);font-weight:550}
.tier ul{list-style:none;margin:0;padding:0;font-size:calc(12.5*var(--u));line-height:1.95;color:rgba(255,255,255,.55)}
.tier .cta2{margin-top:auto;width:100%;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#fff;font:inherit;font-weight:650;font-size:calc(13.5*var(--u));padding:calc(11*var(--u));border-radius:99px;cursor:pointer}
.tier.pro .cta2{background:#fff;color:#0a0f1c;border-color:#fff}
.foot{display:flex;justify-content:space-between;margin-top:calc(14*var(--u));font-size:calc(11*var(--u));letter-spacing:.18em;color:rgba(255,255,255,.4)}
.rv{opacity:0;transform:translateY(calc(14*var(--u)));transition:opacity .6s,transform .6s cubic-bezier(.22,.8,.3,1)}
.sec.in .rv{opacity:1;transform:none}
</style><div class="stage">
<div class="chrome"><i></i><i></i><i></i><span class="url">aether.research</span></div>
<nav><b><i></i>AETHER</b><div class="links"><span data-go="0" class="act">Aether-3</span><span data-go="1">Benchmarks</span><span data-go="2">Live API</span><span data-go="3">Pricing</span></div><button class="try">Try Aether</button></nav>
<div class="scroll">
<section class="sec in" data-sec="0"><div class="hero">
<div class="hero-l rv"><h2>Intelligence,<br>distilled.</h2><p>Aether-3 multimodal frontier model.</p>
<div class="waves"><svg viewBox="0 0 462 262" preserveAspectRatio="none">${waves}</svg></div>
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
<div class="modes"><button class="on">Reasoning</button><button>Code</button><button>Math</button></div></div>
<div class="bench rv">
<div class="brow pro"><span class="nm">Aether-3 Pro</span><span class="bar"><i style="width:94.2%"></i></span><span class="val">94.2%</span></div>
<div class="brow"><span class="nm">Aether-3 Flash</span><span class="bar"><i style="width:87.6%"></i></span><span class="val">87.6%</span></div>
<div class="brow"><span class="nm">Aether-2.5</span><span class="bar"><i style="width:79.4%"></i></span><span class="val">79.4%</span></div>
</div></section>
<section class="sec" data-sec="2"><div class="call">
<div class="call-l rv"><h2 class="big">One call.<br>Any modality.</h2>
<div class="task on">Verify formal proof<b>reason</b></div>
<div class="task">Synthesize shader<b>code</b></div>
<div class="task">Live audio stream<b>audio</b></div></div>
<div class="card rv"><div class="lab"><span style="font-family:ui-monospace,Menlo,monospace">aether-3-pro</span><b>168 tok/s&nbsp; <button class="run">Run</button></b></div>
<div class="code"><span class="dim">&rsaquo; Verify convergence of harmonic damping ratio &zeta; = 0.86</span>

&zeta; = 0.86 &isin; (0, 1) &rarr; underdamped stable pole pair.
Peak overshoot M_p = exp(-&pi;&zeta; / &radic;(1 - &zeta;&sup2;)) = 0.51%.
Settling time (2% band) = 4 / (&zeta; &middot; &omega;_n). Verified. <span style="color:#38b6f6">&#9612;</span></div></div>
</div></section>
<section class="sec" data-sec="3">
<div class="sec-head rv"><h2 class="big">Predictable scale.</h2>
<div class="modes"><button class="on">Standard</button><button>Batch &middot; -50%</button></div></div>
<div class="tiers">
<div class="tier rv"><h4>Aether-3 Flash</h4><div class="price"><span class="p1">$0.40</span> <small>/1M tokens</small></div>
<ul><li>18 ms median first-token latency</li><li>256K unified multimodal context</li><li>Native low-latency voice streaming</li></ul>
<button class="cta2">Get Flash Key</button></div>
<div class="tier pro rv"><h4>Aether-3 Pro</h4><div class="price"><span class="p2">$2.50</span> <small>/1M tokens</small></div>
<ul><li>Frontier adaptive deep reasoning</li><li>1M token persistent context cache</li><li>Zero-retention enterprise SLA</li></ul>
<button class="cta2">Start Building</button></div></div>
<div class="foot"><span>AETHER</span><span>London &middot; San Francisco</span></div></section>
</div></div>`;
      const q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)];
      const scroller=q('.scroll'),secs=qa('.sec'),navGo=qa('nav span[data-go]');
      const names=['Aether-3','Benchmarks','Live API','Pricing'];
      // 只靠导航点击 / 手动滚动切换屏幕,不自动滚动
      const go=i=>{scroller.scrollTo({top:secs[i].offsetTop-scroller.offsetTop,behavior:'smooth'});};
      navGo.forEach(sp=>this.on(sp,'click',()=>{go(+sp.dataset.go);
        this.emit({value:names[+sp.dataset.go],label:'section'});}));
      this.on(scroller,'scroll',()=>{
        let c=0;secs.forEach((sec,i)=>{if(sec.offsetTop-scroller.offsetTop<=scroller.scrollTop+scroller.clientHeight*.45)c=i;});
        navGo.forEach(sp=>sp.classList.toggle('act',+sp.dataset.go===c));
      },{passive:true});
      if('IntersectionObserver' in window){
        const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');}),{root:scroller,threshold:.15});
        secs.forEach(sec=>io.observe(sec));this._cl.push(()=>io.disconnect());
      }else secs.forEach(sec=>sec.classList.add('in'));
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
