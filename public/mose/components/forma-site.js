(() => {
  const tag='motion-forma-site';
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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#111318;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fdfdfe;overflow:hidden;user-select:none;border:1px solid #ececf1;display:flex;flex-direction:column}
nav{flex:none;position:relative;z-index:6;display:flex;align-items:center;padding:calc(20*var(--u)) calc(34*var(--u));font-size:calc(12.5*var(--u));color:#6b6f7a;transition:background .35s,box-shadow .35s}
nav b{color:#111318;font-size:calc(14*var(--u));margin-right:auto}
nav .links{display:flex;gap:calc(26*var(--u));margin-right:calc(30*var(--u))}
nav span{cursor:pointer}nav span:hover{color:#111318}
.dl{border:0;background:#111318;color:#fff;font:inherit;font-weight:600;font-size:calc(12*var(--u));padding:calc(7*var(--u)) calc(15*var(--u));border-radius:99px;cursor:pointer;transition:transform .18s}
.dl:active{transform:scale(.94)}
.hero{text-align:center;margin-top:calc(14*var(--u))}
.hero h2{margin:0;font-size:calc(41*var(--u));font-weight:760;letter-spacing:-.035em}
.hero p{margin:calc(9*var(--u)) 0 calc(17*var(--u));color:#8a8e99;font-size:calc(13.5*var(--u))}
.cta{display:flex;gap:calc(18*var(--u));justify-content:center;align-items:center}
.big-dl{border:0;background:#111318;color:#fff;font:inherit;font-weight:650;font-size:calc(13.5*var(--u));padding:calc(10*var(--u)) calc(20*var(--u));border-radius:99px;cursor:pointer;box-shadow:0 calc(10*var(--u)) calc(24*var(--u)) rgba(17,19,24,.22);transition:transform .18s cubic-bezier(.3,1.5,.4,1)}
.big-dl:active{transform:scale(.93)}
.try{font-size:calc(13*var(--u));color:#555a66;cursor:pointer}
.tasks{width:calc(452*var(--u));margin:calc(28*var(--u)) auto 0}
.tasks h3{margin:0 0 calc(6*var(--u));font-size:calc(13.5*var(--u));font-weight:700}
.row{display:flex;align-items:center;gap:calc(11*var(--u));padding:calc(9*var(--u)) calc(2*var(--u));border-bottom:1px solid #f0f0f4;font-size:calc(12.5*var(--u));color:#3c404a;cursor:pointer}
.box{width:calc(16*var(--u));height:calc(16*var(--u));border-radius:calc(5*var(--u));border:1.5px solid #c9ccd6;display:grid;place-items:center;color:#fff;font-size:calc(11*var(--u));flex:none;transition:all .25s}
.row.done .box{background:#111318;border-color:#111318}
.row.done .txt{color:#a6aab6;text-decoration:line-through}
.row .tag{margin-left:auto;color:#a6aab6;font-size:calc(11*var(--u))}
.dot{width:calc(6*var(--u));height:calc(6*var(--u));border-radius:50%;flex:none}
.cmdk{position:absolute;right:calc(30*var(--u));bottom:calc(24*var(--u));background:#111318;color:#fff;font-size:calc(11*var(--u));font-weight:650;padding:calc(5*var(--u)) calc(9*var(--u));border-radius:calc(7*var(--u));z-index:6;transition:opacity .35s,transform .35s}
.stage.scrolled .cmdk{opacity:0;transform:translateY(calc(8*var(--u)));pointer-events:none}

nav.scrolled{background:rgba(253,253,254,.86);backdrop-filter:blur(14px);box-shadow:0 1px 0 #f0f0f4,0 calc(12*var(--u)) calc(26*var(--u)) rgba(17,19,24,.06)}
nav span.act{color:#111318;font-weight:650}
.scroll{flex:1;min-height:0;position:relative;overflow-y:auto;overflow-x:hidden;scroll-behavior:smooth;scrollbar-width:none}
.scroll::-webkit-scrollbar{display:none}
.sec{position:relative}
.hero-sec{min-height:100%;display:flow-root}
.page{min-height:100%;padding:calc(22*var(--u)) calc(34*var(--u)) calc(24*var(--u));display:flex;flex-direction:column;border-top:1px solid #f0f0f4}
.rv{opacity:0;transform:translateY(calc(16*var(--u)));transition:opacity .65s ease,transform .65s cubic-bezier(.22,.8,.3,1)}
.sec.in .rv{opacity:1;transform:none}
.sec.in .rv.d1{transition-delay:.08s}.sec.in .rv.d2{transition-delay:.16s}.sec.in .rv.d3{transition-delay:.24s}
.kick{font-size:calc(10.5*var(--u));font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:#a6aab6}
.page h3{font-size:calc(26*var(--u));font-weight:760;letter-spacing:-.03em;margin:calc(6*var(--u)) 0 calc(4*var(--u))}
.page .sub{font-size:calc(12.5*var(--u));color:#8a8e99;margin:0}
.bento{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(12*var(--u));margin-top:calc(14*var(--u));flex:1}
.bcard{background:#f7f7fa;border:1px solid #eeeef3;border-radius:calc(18*var(--u));padding:calc(14*var(--u)) calc(16*var(--u));transition:transform .3s,box-shadow .3s,background .3s}
.bcard:hover{transform:translateY(calc(-3*var(--u)));box-shadow:0 calc(14*var(--u)) calc(30*var(--u)) rgba(17,19,24,.08);background:#fff}
.bcard.wide{grid-column:span 2}
.bcard h4{margin:0 0 calc(4*var(--u));font-size:calc(14.5*var(--u));font-weight:720}
.bcard p{margin:0;font-size:calc(11.5*var(--u));line-height:1.55;color:#8a8e99}
.palette{margin-top:calc(10*var(--u));background:#fff;border:1px solid #e8e8ef;border-radius:calc(12*var(--u));box-shadow:0 calc(10*var(--u)) calc(26*var(--u)) rgba(17,19,24,.08);overflow:hidden}
.palette input{width:100%;border:0;outline:none;font:inherit;font-size:calc(12.5*var(--u));padding:calc(9*var(--u)) calc(13*var(--u));color:#111318;background:transparent;border-bottom:1px solid #f2f2f6}
.pal-items{display:flex;flex-wrap:wrap;gap:calc(6*var(--u));padding:calc(9*var(--u)) calc(11*var(--u))}
.palette input::placeholder{color:#b4b8c4}
.pal-item{display:flex;align-items:center;gap:calc(7*var(--u));padding:calc(6*var(--u)) calc(10*var(--u));font-size:calc(11.5*var(--u));color:#3c404a;background:#f5f5f9;border-radius:99px;cursor:pointer}
.pal-item:hover{background:#f5f5f9}
.pal-item kbd{font-family:inherit;font-size:calc(10.5*var(--u));color:#a6aab6;background:#f0f0f4;border-radius:calc(5*var(--u));padding:calc(2*var(--u)) calc(6*var(--u))}
.pal-item.hide{display:none}
.sync-row{display:flex;align-items:center;margin-top:calc(14*var(--u));font-size:calc(12*var(--u));font-weight:620;color:#3c404a}
.sw{margin-left:auto;width:calc(42*var(--u));height:calc(25*var(--u));border-radius:99px;border:0;background:#d9dbe3;position:relative;cursor:pointer;padding:0;flex:none;transition:background .3s}
.sw i{position:absolute;top:calc(2*var(--u));left:calc(2*var(--u));width:calc(21*var(--u));height:calc(21*var(--u));border-radius:50%;background:#fff;box-shadow:0 calc(2*var(--u)) calc(7*var(--u)) rgba(17,19,24,.25);transition:transform .3s cubic-bezier(.3,1.4,.4,1)}
.sw.on{background:#111318}
.sw.on i{transform:translateX(calc(17*var(--u)))}
.focus-time{font-size:calc(24*var(--u));font-weight:760;letter-spacing:-.02em;font-variant-numeric:tabular-nums;margin-top:calc(10*var(--u))}
.focus-btn{margin-top:calc(9*var(--u));border:0;background:#111318;color:#fff;font:inherit;font-size:calc(12*var(--u));font-weight:650;border-radius:99px;padding:calc(7*var(--u)) calc(16*var(--u));cursor:pointer;transition:transform .18s}
.focus-btn:active{transform:scale(.94)}
.mini-code{margin-top:calc(11*var(--u));font-family:ui-monospace,Menlo,monospace;font-size:calc(11*var(--u));line-height:1.8;color:#6b6f7a;white-space:pre}
.mini-code b{color:#111318}
.offline-dot{display:inline-block;width:calc(8*var(--u));height:calc(8*var(--u));border-radius:50%;background:#30c46a;margin-right:calc(7*var(--u));box-shadow:0 0 calc(0*var(--u)) rgba(48,196,106,.5);animation:offlinepulse 2.2s ease-out infinite}
@keyframes offlinepulse{0%{box-shadow:0 0 0 0 rgba(48,196,106,.45)}100%{box-shadow:0 0 0 calc(9*var(--u)) rgba(48,196,106,0)}}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(12*var(--u));margin-top:calc(16*var(--u))}
.step{text-align:left;font:inherit;color:#111318;background:#fff;border:1px solid #eeeef3;border-radius:calc(18*var(--u));padding:calc(18*var(--u));cursor:pointer;transition:border-color .3s,box-shadow .3s,transform .3s}
.step:hover{transform:translateY(calc(-3*var(--u)))}
.step.on{border-color:#111318;box-shadow:0 calc(16*var(--u)) calc(34*var(--u)) rgba(17,19,24,.10)}
.step .num{width:calc(30*var(--u));height:calc(30*var(--u));border-radius:50%;background:#f0f0f4;color:#6b6f7a;display:grid;place-items:center;font-size:calc(13*var(--u));font-weight:750;transition:all .3s}
.step.on .num{background:#111318;color:#fff}
.step h4{margin:calc(13*var(--u)) 0 calc(4*var(--u));font-size:calc(16*var(--u));font-weight:730}
.step p{margin:0;font-size:calc(11.5*var(--u));line-height:1.55;color:#8a8e99}
.flow-track{height:calc(4*var(--u));border-radius:99px;background:#eeeef3;margin-top:calc(18*var(--u));overflow:hidden}
.flow-fill{display:block;height:100%;width:33.3%;border-radius:99px;background:#111318;transition:width .6s cubic-bezier(.22,.8,.3,1)}
.flow-detail{margin-top:calc(14*var(--u));background:#f7f7fa;border:1px solid #eeeef3;border-radius:calc(14*var(--u));padding:calc(14*var(--u)) calc(17*var(--u));font-size:calc(12.5*var(--u));color:#3c404a;line-height:1.6}
.flow-detail b{color:#111318}
.bill-head{display:flex;align-items:flex-end}
.bill-toggle{margin-left:auto;display:flex;gap:calc(4*var(--u));background:#f0f0f4;border-radius:99px;padding:calc(4*var(--u));flex:none}
.bill-toggle button{border:0;background:transparent;font:inherit;font-size:calc(12.5*var(--u));font-weight:650;color:#6b6f7a;border-radius:99px;padding:calc(7*var(--u)) calc(16*var(--u));cursor:pointer;transition:all .25s}
.bill-toggle button.on{background:#111318;color:#fff}
.bill-toggle button small{color:#30c46a;font-weight:750}
.bill-toggle button.on small{color:#5ee08d}
.tiers{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(12*var(--u));margin-top:calc(14*var(--u));flex:1}
.tier{border:1px solid #eeeef3;border-radius:calc(18*var(--u));padding:calc(16*var(--u));display:flex;flex-direction:column;background:#fff;transition:transform .3s,box-shadow .3s}
.tier:hover{transform:translateY(calc(-3*var(--u)));box-shadow:0 calc(16*var(--u)) calc(34*var(--u)) rgba(17,19,24,.08)}
.tier.pro{background:#111318;color:#fff;border-color:#111318}
.tier h4{margin:0;font-size:calc(14*var(--u));font-weight:720;display:flex;align-items:center}
.tier h4 span{margin-left:auto;font-size:calc(10*var(--u));font-weight:700;letter-spacing:.07em;text-transform:uppercase;background:rgba(255,255,255,.16);border-radius:99px;padding:calc(3*var(--u)) calc(8*var(--u))}
.price-line{margin-top:calc(12*var(--u));display:flex;align-items:baseline;gap:calc(5*var(--u))}
.price-num{font-size:calc(28*var(--u));font-weight:780;letter-spacing:-.03em;font-variant-numeric:tabular-nums;display:inline-block}
.price-num.flip{animation:priceflip .45s cubic-bezier(.22,.8,.3,1)}
@keyframes priceflip{0%{transform:translateY(calc(9*var(--u)));opacity:0}100%{transform:none;opacity:1}}
.price-per{font-size:calc(11.5*var(--u));color:#8a8e99}
.tier.pro .price-per{color:rgba(255,255,255,.55)}
.tier ul{list-style:none;margin:calc(11*var(--u)) 0 calc(14*var(--u));padding:0;font-size:calc(12*var(--u));line-height:1.85;color:#555a66}
.tier.pro ul{color:rgba(255,255,255,.75)}
.tier li::before{content:'✓ ';font-weight:750;color:#111318}
.tier.pro li::before{color:#5ee08d}
.tier-cta{margin-top:auto;border:1px solid #e2e2ea;background:#fff;font:inherit;font-size:calc(12.5*var(--u));font-weight:680;color:#111318;border-radius:99px;padding:calc(9*var(--u)) calc(16*var(--u));cursor:pointer;transition:all .25s}
.tier-cta:hover{background:#111318;color:#fff}
.tier.pro .tier-cta{background:#fff;color:#111318;border-color:#fff}
.bill-note{margin:calc(12*var(--u)) 0 0;font-size:calc(11.5*var(--u));color:#a6aab6;text-align:center}
@media(prefers-reduced-motion:reduce){.scroll{scroll-behavior:auto}.rv{transition:none;opacity:1;transform:none}.offline-dot{animation:none}.price-num.flip{animation:none}}
</style><div class="stage">
<nav><b>forma.</b><div class="links"><span data-go="0">Workspace</span><span data-go="1">Craft</span><span data-go="2">Flow</span><span data-go="3">Pricing</span></div><button class="dl">Download</button></nav>
<div class="scroll"><section class="sec hero-sec" data-sec="0">
<div class="hero"><h2>Think at keyboard speed.</h2><p>Local-first notes and tasks</p>
<div class="cta"><button class="big-dl">Download for Mac</button><span class="try">Try Keyboard &rarr;</span></div></div>
<div class="tasks"><h3>Today</h3></div>
</section>
<section class="sec page" data-sec="1">
<div class="rv"><span class="kick">Craft</span><h3>Small tools, sharp edges.</h3><p class="sub">Everything in Forma is one keystroke away.</p></div>
<div class="bento">
<div class="bcard wide rv d1"><h4>Keyboard-first</h4><p>Press ⌘K anywhere. Type to filter — try it:</p>
<div class="palette"><input class="pal-input" type="text" placeholder="Type a command…" aria-label="Filter commands">
<div class="pal-items"><div class="pal-item" data-cmd="New note"><span>New note</span><kbd>⌘N</kbd></div>
<div class="pal-item" data-cmd="New task"><span>New task</span><kbd>⌘T</kbd></div>
<div class="pal-item" data-cmd="Focus session"><span>Focus session</span><kbd>⌘F</kbd></div></div></div></div>
<div class="bcard rv d2"><h4>Local-first</h4><p>Your data lives on your Mac. Sync is optional, end-to-end encrypted.</p>
<div class="sync-row"><span class="sync-lab">Sync on</span><button class="sw on" role="switch" aria-checked="true" aria-label="Sync"><i></i></button></div></div>
<div class="bcard rv d1"><h4>Focus</h4><p>One task, one timer, nothing else.</p>
<div class="focus-time">25:00</div><button class="focus-btn">Start focus</button></div>
<div class="bcard rv d2"><h4>Plain Markdown</h4><p>Files you own, forever readable.</p>
<div class="mini-code"><b># Today</b>
- [x] Ship v2
- [ ] Write notes</div></div>
<div class="bcard rv d3"><h4><span class="offline-dot"></span>Works offline</h4><p>Planes, tunnels, cabins. Forma never waits on a network.</p></div>
</div>
</section>
<section class="sec page" data-sec="2">
<div class="rv"><span class="kick">Flow</span><h3>Capture. Organize. Ship.</h3><p class="sub">A three-step loop that keeps the day honest.</p></div>
<div class="steps">
<button class="step rv d1 on" data-step="0"><span class="num">1</span><h4>Capture</h4><p>⌘K from anywhere — a thought lands in the inbox in under a second.</p></button>
<button class="step rv d2" data-step="1"><span class="num">2</span><h4>Organize</h4><p>Keyboard triage sorts inbox into projects, tags and today.</p></button>
<button class="step rv d3" data-step="2"><span class="num">3</span><h4>Ship</h4><p>Focus mode shows one task. Check it off, watch the day close.</p></button>
</div>
<div class="flow-track rv d2"><i class="flow-fill"></i></div>
<div class="flow-detail rv d3"><b>Capture</b> — global hotkey, natural-language dates (“tomorrow 9am”), zero forms. Nothing waits for a dialog.</div>
</section>
<section class="sec page" data-sec="3">
<div class="bill-head rv"><div><span class="kick">Pricing</span><h3>Free to think.</h3><p class="sub">Pay when Forma earns it.</p></div>
<div class="bill-toggle"><button class="on" data-bill="monthly">Monthly</button><button data-bill="yearly">Yearly <small>−20%</small></button></div></div>
<div class="tiers">
<div class="tier rv d1"><h4>Free</h4><div class="price-line"><span class="price-num" data-m="$0" data-y="$0">$0</span><span class="price-per">forever</span></div>
<ul><li>Unlimited notes &amp; tasks</li><li>Keyboard-first UI</li><li>Local storage</li></ul>
<button class="tier-cta" data-plan="Free">Download</button></div>
<div class="tier pro rv d2"><h4>Pro<span>Popular</span></h4><div class="price-line"><span class="price-num" data-m="$9" data-y="$7">$9</span><span class="price-per">/ month</span></div>
<ul><li>Encrypted sync</li><li>Focus analytics</li><li>Unlimited devices</li></ul>
<button class="tier-cta" data-plan="Pro">Go Pro</button></div>
<div class="tier rv d3"><h4>Team</h4><div class="price-line"><span class="price-num" data-m="$18" data-y="$14">$18</span><span class="price-per">/ seat / month</span></div>
<ul><li>Shared workspaces</li><li>Admin console</li><li>Priority support</li></ul>
<button class="tier-cta" data-plan="Team">Start Team</button></div>
</div>
<p class="bill-note rv d3">Yearly plans are billed annually. Cancel anytime — your files stay yours.</p>
</section>
</div>
<div class="cmdk">&#8984;K</div></div>`;
      const q=s=>root.querySelector(s);
      const data=[['Review the Q3 craft notes','Design','#0a84ff'],['Ship onboarding flow v2','Product','#af52de'],['Write up keyboard shortcuts','Docs','#ff9500']];
      const wrap=q('.tasks');
      data.forEach(([txt,tagName,color])=>{
        const row=document.createElement('div');row.className='row';
        row.innerHTML=`<span class="box"></span><span class="dot" style="background:${color}"></span><span class="txt">${txt}</span><span class="tag">${tagName}</span>`;
        wrap.appendChild(row);
        this.on(row,'click',()=>{const done=row.classList.toggle('done');row.querySelector('.box').textContent=done?'\u2713':'';this.emit({value:done?1:0,label:txt});});
      });
      this.on(q('.big-dl'),'click',()=>this.emit({value:1,label:'Download for Mac'}));
      this.on(q('.dl'),'click',()=>this.emit({value:1,label:'Download'}));
      const qa=s=>[...root.querySelectorAll(s)];
      const stage=q('.stage'),navEl=q('nav'),scroller=q('.scroll'),secs=qa('.sec'),navGo=qa('nav span[data-go]');
      const secNames=['Workspace','Craft','Flow','Pricing'];
      navGo.forEach(sp=>this.on(sp,'click',()=>{
        scroller.scrollTo({top:secs[+sp.dataset.go].offsetTop,behavior:'smooth'});
        this.emit({value:secNames[+sp.dataset.go],label:'section'});}));
      this.on(scroller,'scroll',()=>{
        const sc=scroller.scrollTop>8;
        navEl.classList.toggle('scrolled',sc);
        stage.classList.toggle('scrolled',sc);
        let cur=0;secs.forEach((sec,i)=>{if(sec.offsetTop<=scroller.scrollTop+scroller.clientHeight*.45)cur=i;});
        navGo.forEach(sp=>sp.classList.toggle('act',+sp.dataset.go===cur));
      },{passive:true});
      if('IntersectionObserver' in window){
        const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');}),{root:scroller,threshold:.18});
        secs.forEach(sec=>io.observe(sec));this._cl.push(()=>io.disconnect());
      }else secs.forEach(sec=>sec.classList.add('in'));
      this.on(q('.pal-input'),'input',e=>{
        const v=e.target.value.trim().toLowerCase();
        qa('.pal-item').forEach(it=>it.classList.toggle('hide',!!v&&!it.dataset.cmd.toLowerCase().includes(v)));});
      qa('.pal-item').forEach(it=>this.on(it,'click',()=>this.emit({value:it.dataset.cmd,label:'command'})));
      const syncSw=q('.sw');
      this.on(syncSw,'click',()=>{
        const on=syncSw.classList.toggle('on');
        syncSw.setAttribute('aria-checked',String(on));
        q('.sync-lab').textContent=on?'Sync on':'Sync off';
        this.emit({value:on?1:0,label:'sync'});});
      let focusLeft=25*60,focusTimer=null;
      const focusBtn=q('.focus-btn'),focusTime=q('.focus-time');
      const renderFocus=()=>{focusTime.textContent=String(Math.floor(focusLeft/60)).padStart(2,'0')+':'+String(focusLeft%60).padStart(2,'0');};
      this.on(focusBtn,'click',()=>{
        if(focusTimer){clearInterval(focusTimer);focusTimer=null;focusBtn.textContent='Resume focus';}
        else{
          if(focusLeft<=0)focusLeft=25*60;
          focusBtn.textContent='Pause';
          focusTimer=this.every(1000,()=>{
            focusLeft--;renderFocus();
            if(focusLeft<=0){clearInterval(focusTimer);focusTimer=null;focusBtn.textContent='Start focus';this.emit({value:25,label:'focus-done'});}
          });
        }
        renderFocus();
        this.emit({value:focusTimer?1:0,label:'focus'});});
      const flowText=[
        '<b>Capture</b> — global hotkey, natural-language dates (“tomorrow 9am”), zero forms. Nothing waits for a dialog.',
        '<b>Organize</b> — J/K to move, E to file, T for today. A full inbox triages in about a minute.',
        '<b>Ship</b> — focus mode hides everything but the current task and its timer. Done means done.'];
      qa('.step').forEach(st=>this.on(st,'click',()=>{
        qa('.step').forEach(x=>x.classList.toggle('on',x===st));
        const i=+st.dataset.step;
        q('.flow-fill').style.width=((i+1)/3*100)+'%';
        q('.flow-detail').innerHTML=flowText[i];
        this.emit({value:i+1,label:'flow-step'});}));
      qa('.bill-toggle button').forEach(b=>this.on(b,'click',()=>{
        qa('.bill-toggle button').forEach(x=>x.classList.toggle('on',x===b));
        const yearly=b.dataset.bill==='yearly';
        qa('.price-num').forEach(n=>{
          n.textContent=yearly?n.dataset.y:n.dataset.m;
          n.classList.remove('flip');void n.offsetWidth;n.classList.add('flip');});
        q('.bill-note').textContent=yearly
          ?'Billed annually — two months on us. Cancel anytime, your files stay yours.'
          :'Yearly plans are billed annually. Cancel anytime — your files stay yours.';
        this.emit({value:b.dataset.bill,label:'billing'});}));
      qa('.tier-cta').forEach(b=>this.on(b,'click',()=>this.emit({value:b.dataset.plan,label:'plan'})));

    }
  }
  customElements.define(tag,El);
})();
