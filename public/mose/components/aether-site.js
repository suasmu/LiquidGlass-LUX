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
nav{position:absolute;top:0;left:0;right:0;display:flex;align-items:center;padding:calc(18*var(--u)) calc(30*var(--u));font-size:calc(12*var(--u));color:rgba(255,255,255,.55);transition:background .35s,box-shadow .35s}
.stage.scrolled nav{background:rgba(4,10,22,.74);backdrop-filter:blur(14px);box-shadow:0 1px 0 rgba(110,170,255,.14),0 calc(14*var(--u)) calc(30*var(--u)) rgba(0,0,0,.35)}
nav .sp span{cursor:pointer;transition:color .25s}
nav .sp span:hover,nav .sp span.act{color:#fff}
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

.scroll{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;scroll-behavior:smooth;scrollbar-width:none}
.scroll::-webkit-scrollbar{display:none}
.sec{position:relative}
.hero-sec{height:100%;overflow:hidden}
.page{min-height:100%;padding:calc(72*var(--u)) calc(44*var(--u)) calc(24*var(--u));display:flex;flex-direction:column;background:linear-gradient(180deg,#04101f 0%,#02050d 55%);border-top:1px solid rgba(110,170,255,.12)}
.rv{opacity:0;transform:translateY(calc(16*var(--u)));transition:opacity .65s ease,transform .65s cubic-bezier(.22,.8,.3,1)}
.sec.in .rv{opacity:1;transform:none}
.sec.in .rv.d1{transition-delay:.08s}.sec.in .rv.d2{transition-delay:.16s}.sec.in .rv.d3{transition-delay:.24s}
.kick{font-size:calc(10.5*var(--u));font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#5ea9ff}
.page h3{font-size:calc(27*var(--u));font-weight:760;letter-spacing:-.03em;margin:calc(7*var(--u)) 0 calc(5*var(--u))}
.page .sub{font-size:calc(12.5*var(--u));color:rgba(255,255,255,.52);margin:0}
.bench{margin-top:calc(15*var(--u));border:1px solid rgba(110,170,255,.16);border-radius:calc(16*var(--u));overflow:hidden;background:rgba(10,24,48,.4)}
.brow{display:grid;grid-template-columns:1.5fr 1.2fr .8fr .8fr;align-items:center;gap:calc(14*var(--u));padding:calc(8*var(--u)) calc(18*var(--u));border-top:1px solid rgba(110,170,255,.09);font-size:calc(12.5*var(--u))}
.brow:first-child{border-top:0}
.brow.head-row{font-size:calc(10.5*var(--u));font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.45);background:rgba(16,42,84,.35)}
.brow .bname{font-weight:620;color:rgba(255,255,255,.88)}
.brow .bname small{display:block;font-size:calc(10.5*var(--u));color:rgba(255,255,255,.4);font-weight:550;margin-top:calc(1*var(--u))}
.bscore{font-variant-numeric:tabular-nums;color:rgba(255,255,255,.55)}
.bscore.me{color:#fff;font-weight:750}
.bbar{display:block;height:calc(4*var(--u));border-radius:99px;background:rgba(110,170,255,.16);margin-top:calc(6*var(--u));overflow:hidden}
.bbar i{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,#2f7fe0,#7cc0ff);transition:width 1s cubic-bezier(.22,.8,.3,1) .2s}
.sec.in .bbar i{width:var(--w)}
.bench-note{margin:calc(11*var(--u)) 0 0;font-size:calc(11*var(--u));color:rgba(255,255,255,.38)}
.api-wrap{display:flex;gap:calc(16*var(--u));margin-top:calc(15*var(--u));flex:1;min-height:0}
.codecard{flex:1.05;background:rgba(6,14,30,.75);border:1px solid rgba(110,170,255,.16);border-radius:calc(16*var(--u));padding:calc(16*var(--u)) calc(18*var(--u));display:flex;flex-direction:column;min-width:0}
.codecard .cc-head{display:flex;align-items:center;font-size:calc(11*var(--u));font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:rgba(255,255,255,.45)}
.codecard .cc-head span:last-child{margin-left:auto;color:#5ea9ff;letter-spacing:0;text-transform:none;font-family:ui-monospace,Menlo,monospace;font-weight:600}
.codecard pre{margin:calc(11*var(--u)) 0 0;font-family:ui-monospace,Menlo,monospace;font-size:calc(11.5*var(--u));line-height:1.75;color:rgba(190,218,255,.88);white-space:pre-wrap;word-break:break-word}
.codecard pre .k{color:#7cc0ff}.codecard pre .str{color:#9fe8c0}.codecard pre .cm{color:rgba(255,255,255,.35)}
.streamcard{flex:1;background:rgba(10,24,48,.5);border:1px solid rgba(110,170,255,.16);border-radius:calc(16*var(--u));padding:calc(16*var(--u)) calc(18*var(--u));display:flex;flex-direction:column;min-width:0}
.stream-out{flex:1;font-size:calc(13*var(--u));line-height:1.75;color:rgba(255,255,255,.88);min-height:calc(96*var(--u))}
.stream-out .placeholder{color:rgba(255,255,255,.35)}
.cursor{display:inline-block;width:calc(7*var(--u));height:calc(14*var(--u));background:#5ea9ff;border-radius:calc(2*var(--u));vertical-align:calc(-2*var(--u));margin-left:calc(3*var(--u));animation:blink 1s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.stream-foot{display:flex;align-items:center;gap:calc(14*var(--u));margin-top:calc(14*var(--u))}
.run-btn{border:0;background:rgba(255,255,255,.94);color:#071224;font:inherit;font-weight:680;font-size:calc(12.5*var(--u));padding:calc(9*var(--u)) calc(19*var(--u));border-radius:99px;cursor:pointer;transition:transform .18s}
.run-btn:active{transform:scale(.94)}
.stream-meta{margin-left:auto;font-size:calc(11.5*var(--u));color:rgba(255,255,255,.5);font-variant-numeric:tabular-nums;text-align:right}
.stream-meta b{color:#fff}
.models{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(12*var(--u));margin-top:calc(15*var(--u))}
.model{text-align:left;font:inherit;color:#fff;background:rgba(10,24,48,.5);border:1px solid rgba(110,170,255,.16);border-radius:calc(16*var(--u));padding:calc(16*var(--u)) calc(17*var(--u));cursor:pointer;transition:border-color .3s,background .3s,transform .3s}
.model:hover{transform:translateY(calc(-3*var(--u)))}
.model.on{background:rgba(22,52,102,.65);border-color:rgba(140,195,255,.75)}
.model h4{margin:0;font-size:calc(14.5*var(--u));font-weight:730;display:flex;align-items:center}
.model h4 i{margin-left:auto;width:calc(8*var(--u));height:calc(8*var(--u));border-radius:50%;background:rgba(255,255,255,.2);transition:all .3s}
.model.on h4 i{background:#7cc0ff;box-shadow:0 0 calc(10*var(--u)) rgba(124,192,255,.9)}
.model p{margin:calc(4*var(--u)) 0 calc(10*var(--u));font-size:calc(11.5*var(--u));color:rgba(255,255,255,.5);line-height:1.5}
.tok-row{display:flex;justify-content:space-between;font-size:calc(12*var(--u));color:rgba(255,255,255,.55);padding:calc(6*var(--u)) 0;border-top:1px solid rgba(110,170,255,.1);font-variant-numeric:tabular-nums}
.tok-row b{color:#fff}
.calc{margin-top:calc(13*var(--u));background:rgba(10,24,48,.5);border:1px solid rgba(110,170,255,.16);border-radius:calc(16*var(--u));padding:calc(16*var(--u)) calc(19*var(--u));display:flex;align-items:center;gap:calc(20*var(--u))}
.calc .calc-lab{font-size:calc(11*var(--u));font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:rgba(255,255,255,.45);flex:none}
.calc input{flex:1;-webkit-appearance:none;appearance:none;height:calc(22*var(--u));border-radius:99px;background:linear-gradient(90deg,#5ea9ff 20%,rgba(110,170,255,.18) 20%);outline:none;cursor:pointer;min-width:0}
.calc input::-webkit-slider-thumb{-webkit-appearance:none;width:calc(20*var(--u));height:calc(20*var(--u));border-radius:50%;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.5);border:1px solid rgba(0,0,0,.15)}
.calc-read{flex:none;text-align:right;min-width:calc(148*var(--u))}
.calc-read b{font-size:calc(21*var(--u));font-weight:770;font-variant-numeric:tabular-nums}
.calc-read small{display:block;font-size:calc(10.5*var(--u));color:rgba(255,255,255,.5);margin-top:calc(2*var(--u));font-variant-numeric:tabular-nums}
@media(prefers-reduced-motion:reduce){.scroll{scroll-behavior:auto}.rv{transition:none;opacity:1;transform:none}.cursor{animation:none}.bbar i{transition:none}}
</style><div class="stage">
<div class="scroll"><section class="sec hero-sec" data-sec="0">
<svg class="waves" viewBox="0 0 560 400" preserveAspectRatio="none">${waves}</svg>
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
</div>
</section>
<section class="sec page" data-sec="1">
<div class="rv"><span class="kick">Model</span><h3>Benchmarks</h3><p class="sub">Aether-3 against the current frontier, same harness, same prompts.</p></div>
<div class="bench rv d1">
<div class="brow head-row"><span>Benchmark</span><span>Aether-3</span><span>Frontier A</span><span>Frontier B</span></div>
<div class="brow"><span class="bname">MMLU-Pro<small>Knowledge &amp; reasoning</small></span><span class="bscore me">88.4<span class="bbar"><i style="--w:88%"></i></span></span><span class="bscore">85.1</span><span class="bscore">83.7</span></div>
<div class="brow"><span class="bname">GPQA Diamond<small>Graduate science</small></span><span class="bscore me">76.2<span class="bbar"><i style="--w:76%"></i></span></span><span class="bscore">71.5</span><span class="bscore">69.8</span></div>
<div class="brow"><span class="bname">SWE-bench Verified<small>Real-world coding</small></span><span class="bscore me">71.8<span class="bbar"><i style="--w:72%"></i></span></span><span class="bscore">66.4</span><span class="bscore">63.1</span></div>
<div class="brow"><span class="bname">MMMU<small>Multimodal understanding</small></span><span class="bscore me">74.6<span class="bbar"><i style="--w:75%"></i></span></span><span class="bscore">70.2</span><span class="bscore">68.9</span></div>
<div class="brow"><span class="bname">AIME 2025<small>Competition math</small></span><span class="bscore me">92.0<span class="bbar"><i style="--w:92%"></i></span></span><span class="bscore">86.7</span><span class="bscore">81.3</span></div>
</div>
<p class="bench-note rv d2">Internal evaluation, January 2026 · pass@1, temperature 0 · full methodology in Docs.</p>
</section>
<section class="sec page" data-sec="2">
<div class="rv"><span class="kick">API</span><h3>Streaming, first token in 18 ms.</h3><p class="sub">Server-sent events, structured outputs, tool calls mid-stream.</p></div>
<div class="api-wrap">
<div class="codecard rv d1"><div class="cc-head"><span>Request</span><span>POST /v1/reason</span></div>
<pre><span class="k">const</span> stream = <span class="k">await</span> aether.reason({
  model: <span class="str">"aether-3"</span>,
  input: <span class="str">"Explain tides in two sentences."</span>,
  stream: <span class="k">true</span>,
});
<span class="k">for await</span> (<span class="k">const</span> tok <span class="k">of</span> stream)
  process.stdout.write(tok.text);</pre></div>
<div class="streamcard rv d2"><div class="stream-out"><span class="placeholder">Response will stream here, token by token.</span></div>
<div class="stream-foot"><button class="run-btn">Run stream</button>
<div class="stream-meta"><b class="tok-count">0</b> tokens · <b class="tok-rate">—</b> tok/s</div></div></div>
</div>
</section>
<section class="sec page" data-sec="3">
<div class="rv"><span class="kick">Docs · Pricing</span><h3>Pay per token.</h3><p class="sub">No seats, no minimums. Pick a model and drag your volume.</p></div>
<div class="models">
<button class="model on rv d1" data-model="Aether-3" data-in="3" data-out="15"><h4>Aether-3<i></i></h4><p>Frontier reasoning, 1M context, multimodal.</p>
<div class="tok-row"><span>Input / 1M</span><b>$3.00</b></div><div class="tok-row"><span>Output / 1M</span><b>$15.00</b></div></button>
<button class="model rv d2" data-model="Aether-3 mini" data-in="0.6" data-out="2.4"><h4>Aether-3 mini<i></i></h4><p>Fast everyday reasoning, 400K context.</p>
<div class="tok-row"><span>Input / 1M</span><b>$0.60</b></div><div class="tok-row"><span>Output / 1M</span><b>$2.40</b></div></button>
<button class="model rv d3" data-model="Aether-3 nano" data-in="0.12" data-out="0.5"><h4>Aether-3 nano<i></i></h4><p>Classification &amp; extraction at scale.</p>
<div class="tok-row"><span>Input / 1M</span><b>$0.12</b></div><div class="tok-row"><span>Output / 1M</span><b>$0.50</b></div></button>
</div>
<div class="calc rv d2"><span class="calc-lab">Monthly volume</span>
<input class="vol" type="range" min="1" max="500" value="100" aria-label="Monthly token volume in millions">
<div class="calc-read"><b class="calc-cost">$660</b><small class="calc-sub">100M tokens · Aether-3 · 70/30 in/out</small></div></div>
</section>
</div>
<nav><div class="dots"><i></i><i></i><i></i></div><span class="addr">aether.research</span><div class="sp"><span data-go="1">Model</span><span data-go="2">API</span><span data-go="3">Docs</span></div></nav>
</div>`;
      const q=s=>root.querySelector(s);
      let live=false;
      this.on(q('.play'),'click',()=>{live=!live;q('.stage').classList.toggle('live',live);q('.play').textContent=live?'Playground Live':'Open Playground';this.emit({value:live?1:0,label:'Open Playground'});});
      this.on(q('.panel'),'click',()=>this.emit({value:18,label:'18ms'}));
      const qa=s=>[...root.querySelectorAll(s)];
      const stage=q('.stage'),scroller=q('.scroll'),secs=qa('.sec'),navGo=qa('nav .sp span[data-go]');
      const secNames=['Overview','Benchmarks','Streaming API','Token pricing'];
      navGo.forEach(sp=>this.on(sp,'click',()=>{
        scroller.scrollTo({top:secs[+sp.dataset.go].offsetTop,behavior:'smooth'});
        this.emit({value:secNames[+sp.dataset.go],label:'section'});}));
      this.on(scroller,'scroll',()=>{
        stage.classList.toggle('scrolled',scroller.scrollTop>8);
        let cur=0;secs.forEach((sec,i)=>{if(sec.offsetTop<=scroller.scrollTop+scroller.clientHeight*.45)cur=i;});
        navGo.forEach(sp=>sp.classList.toggle('act',+sp.dataset.go===cur));
      },{passive:true});
      if('IntersectionObserver' in window){
        const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');}),{root:scroller,threshold:.18});
        secs.forEach(sec=>io.observe(sec));this._cl.push(()=>io.disconnect());
      }else secs.forEach(sec=>sec.classList.add('in'));
      const answer='The Moon’s gravity pulls Earth’s oceans into two bulges, and as the planet rotates through them, coastlines pass through high and low tide roughly twice a day. The Sun adds a smaller pull that strengthens or softens the effect across the month.';
      const words=answer.split(' ');
      const out=q('.stream-out'),runBtn=q('.run-btn');
      let streamTimer=null,streamIdx=0,streamStart=0;
      const stopStream=done=>{
        if(streamTimer){clearInterval(streamTimer);streamTimer=null;}
        runBtn.textContent=done?'Run again':'Run stream';
        const cur=out.querySelector('.cursor');if(cur)cur.remove();};
      this.on(runBtn,'click',()=>{
        if(streamTimer){stopStream(false);this.emit({value:streamIdx,label:'stream-stop'});return;}
        streamIdx=0;streamStart=Date.now();
        out.innerHTML='<span class="stream-text"></span><span class="cursor"></span>';
        const textEl=out.querySelector('.stream-text');
        runBtn.textContent='Stop';
        q('.tok-count').textContent='0';q('.tok-rate').textContent='—';
        streamTimer=this.every(64,()=>{
          streamIdx++;
          textEl.textContent=words.slice(0,streamIdx).join(' ');
          const secsElapsed=(Date.now()-streamStart)/1000;
          q('.tok-count').textContent=String(streamIdx);
          q('.tok-rate').textContent=String(Math.round(streamIdx/Math.max(secsElapsed,.1)));
          if(streamIdx>=words.length){stopStream(true);this.emit({value:streamIdx,label:'stream-done'});}
        });
        this.emit({value:1,label:'stream-start'});});
      let curModel={name:'Aether-3',in:3,out:15};
      const vol=q('.vol');
      const renderCalc=()=>{
        const m=+vol.value;
        vol.style.background='linear-gradient(90deg,#5ea9ff '+(m/500*100)+'%,rgba(110,170,255,.18) '+(m/500*100)+'%)';
        const cost=m*(.7*curModel.in+.3*curModel.out);
        q('.calc-cost').textContent='$'+(cost>=100?Math.round(cost).toLocaleString('en-US'):cost.toFixed(2));
        q('.calc-sub').textContent=m+'M tokens · '+curModel.name+' · 70/30 in/out';};
      renderCalc();
      qa('.model').forEach(card=>this.on(card,'click',()=>{
        qa('.model').forEach(x=>x.classList.toggle('on',x===card));
        curModel={name:card.dataset.model,in:+card.dataset.in,out:+card.dataset.out};
        renderCalc();
        this.emit({value:curModel.name,label:'model'});}));
      this.on(vol,'input',()=>{renderCalc();this.emit({value:+vol.value,label:'token-volume'});});

    }
  }
  customElements.define(tag,El);
})();
