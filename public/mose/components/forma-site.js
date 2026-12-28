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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
:host{color:#111318}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#f0f0f3;overflow:hidden;user-select:none;display:flex;flex-direction:column;padding:calc(28*var(--u))}.chrome{border-radius:calc(18*var(--u)) calc(18*var(--u)) 0 0;box-shadow:0 calc(18*var(--u)) calc(40*var(--u)) rgba(17,19,24,.08)}nav{border-left:1px solid #ececf1;border-right:1px solid #ececf1}.scroll{background:#fdfdfe;border:1px solid #ececf1;border-top:0;border-radius:0 0 calc(18*var(--u)) calc(18*var(--u))}
.chrome{flex:none;height:calc(30*var(--u));display:flex;align-items:center;padding:0 calc(18*var(--u));background:#f7f7f9;border-bottom:1px solid #eeeef2;position:relative;z-index:7}
.chrome i{width:calc(10*var(--u));height:calc(10*var(--u));border-radius:50%;background:#d8d8de;margin-right:calc(7*var(--u))}
.chrome .url{position:absolute;left:50%;transform:translateX(-50%);background:#eeeef1;color:#555a66;font-size:calc(11.5*var(--u));padding:calc(4*var(--u)) calc(34*var(--u));border-radius:99px;font-family:ui-monospace,Menlo,monospace}
nav{flex:none;display:flex;align-items:center;padding:calc(10*var(--u)) calc(24*var(--u));font-size:calc(10.5*var(--u));color:#8a8e99;background:rgba(253,253,254,.92);z-index:6}
nav b{color:#111318;font-size:calc(13.5*var(--u));margin-right:auto}
nav .links{display:flex;gap:calc(22*var(--u));margin-right:calc(26*var(--u))}
nav span{cursor:pointer}nav span.act{color:#111318;font-weight:650}
.dl{border:0;background:#111318;color:#fff;font:inherit;font-weight:620;font-size:calc(11.5*var(--u));padding:calc(6*var(--u)) calc(14*var(--u));border-radius:99px;cursor:pointer}
.dl:active,.big-dl:active{transform:scale(.94)}
.scroll{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;scroll-behavior:smooth;scrollbar-width:none}
.scroll::-webkit-scrollbar{display:none}
.sec{min-height:100%;padding:calc(14*var(--u)) calc(36*var(--u));position:relative}
.hero{text-align:center;margin-top:calc(8*var(--u))}
.hero h2{margin:0;font-size:calc(30*var(--u));font-weight:770;letter-spacing:-.035em}
.hero p{margin:calc(7*var(--u)) 0 calc(13*var(--u));color:#8a8e99;font-size:calc(12.5*var(--u))}
.cta{display:flex;gap:calc(16*var(--u));justify-content:center;align-items:center}
.big-dl{border:0;background:#111318;color:#fff;font:inherit;font-weight:650;font-size:calc(12.5*var(--u));padding:calc(9*var(--u)) calc(18*var(--u));border-radius:99px;cursor:pointer;box-shadow:0 calc(10*var(--u)) calc(24*var(--u)) rgba(17,19,24,.2);transition:transform .18s}
.try{font-size:calc(12*var(--u));color:#555a66;cursor:pointer}.try small{color:#a6aab6}
.app{margin:calc(12*var(--u)) auto 0;width:calc(500*var(--u));background:#fff;border:1px solid #f0f0f4;border-radius:calc(16*var(--u));box-shadow:0 calc(20*var(--u)) calc(44*var(--u)) rgba(17,19,24,.07);display:flex;text-align:left;overflow:hidden}
.side{width:calc(138*var(--u));flex:none;padding:calc(16*var(--u)) calc(16*var(--u));border-right:1px solid #f4f4f7;font-size:calc(11.5*var(--u));color:#8a8e99}
.side .dots{display:flex;gap:calc(4*var(--u));margin-bottom:calc(16*var(--u))}
.side .dots i{width:calc(6*var(--u));height:calc(6*var(--u));border-radius:50%;background:#e4e4ea}
.side .it{display:flex;align-items:center;gap:calc(7*var(--u));padding:calc(6*var(--u)) 0;cursor:pointer}
.side .it b{margin-left:auto;font-weight:500;color:#b4b8c4}
.side .it.on{color:#111318;font-weight:650}
.side .it i{width:calc(6*var(--u));height:calc(6*var(--u));border-radius:50%;background:#d4d7e0}
.side .it.on i{background:#0a84ff}
.side .sync{margin-top:calc(30*var(--u));font-size:calc(10.5*var(--u));color:#a6aab6}
.side .sync i{display:inline-block;width:calc(7*var(--u));height:calc(7*var(--u));border-radius:50%;background:#30c46a;margin-right:calc(6*var(--u))}
.main{flex:1;padding:calc(16*var(--u)) calc(20*var(--u))}
.main .head{display:flex;align-items:baseline}
.main h3{margin:0;font-size:calc(15*var(--u));font-weight:720}
.main .qs{margin-left:auto;font-size:calc(10.5*var(--u));color:#a6aab6}
.row{display:flex;align-items:center;gap:calc(10*var(--u));padding:calc(7*var(--u)) 0;font-size:calc(12*var(--u));color:#3c404a;cursor:pointer}
.box{width:calc(16*var(--u));height:calc(16*var(--u));border-radius:calc(5*var(--u));border:1.5px solid #d9dbe3;display:grid;place-items:center;color:#fff;font-size:calc(11*var(--u));flex:none;transition:all .25s}
.row.done .box{background:#0a84ff;border-color:#0a84ff}
.row.done .txt{color:#a6aab6;text-decoration:line-through}
.row .tag{margin-left:auto;color:#a6aab6;font-size:calc(11*var(--u))}
.addrow{display:flex;align-items:center;margin-top:calc(18*var(--u))}
.addrow input{flex:1;border:0;outline:none;font:inherit;font-size:calc(12*var(--u));color:#111318;background:transparent}
.addrow input::placeholder{color:#b4b8c4}
.add{border:0;background:#111318;color:#fff;font:inherit;font-weight:620;font-size:calc(11.5*var(--u));padding:calc(6*var(--u)) calc(13*var(--u));border-radius:calc(8*var(--u));cursor:pointer}
h2.big{font-size:calc(30*var(--u));font-weight:770;letter-spacing:-.03em;margin:calc(16*var(--u)) 0 calc(24*var(--u))}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:calc(26*var(--u)) calc(44*var(--u))}
.cell h4{margin:0 0 calc(3*var(--u));font-size:calc(13.5*var(--u));font-weight:720}
.cell p{margin:0 0 calc(14*var(--u));font-size:calc(11.5*var(--u));color:#8a8e99}
.cmd{display:flex;padding:calc(7*var(--u)) calc(9*var(--u));font-size:calc(11.5*var(--u));color:#8a8e99;border-radius:calc(8*var(--u));cursor:pointer}
.cmd b{margin-left:auto;color:#0a84ff;font-family:ui-monospace,Menlo,monospace;font-weight:600;font-size:calc(10.5*var(--u))}
.cmd.on{background:#f2f9ff;color:#111318;font-weight:620}
.ms{font-size:calc(38*var(--u));font-weight:770;letter-spacing:-.03em}
.pills{display:flex;gap:calc(14*var(--u));align-items:center;margin-top:calc(8*var(--u));font-size:calc(11.5*var(--u));color:#8a8e99}
.pills b{background:#111318;color:#fff;padding:calc(5*var(--u)) calc(12*var(--u));border-radius:99px;font-weight:620;cursor:pointer}
.pills span{cursor:pointer}
.keycaps{display:flex;gap:calc(9*var(--u));align-items:center}
.keycap{width:calc(38*var(--u));height:calc(34*var(--u));background:#fff;border:1px solid #eeeef3;border-bottom-width:calc(3*var(--u));border-radius:calc(9*var(--u));display:grid;place-items:center;font-size:calc(12*var(--u));font-weight:700;cursor:pointer;transition:all .15s}
.keycap:active,.keycap.hit{transform:translateY(calc(2*var(--u)));background:#f2f9ff;border-color:#bfe0ff}
.keycaps .press{color:#0a84ff;font-size:calc(11.5*var(--u));font-weight:620;margin-left:calc(6*var(--u))}
.file{display:flex;padding:calc(7*var(--u)) calc(9*var(--u));font-size:calc(11px*var(--u));font-family:ui-monospace,Menlo,monospace;color:#8a8e99;border-radius:calc(8*var(--u))}
.file.on{background:#f2f9ff;color:#111318}
.file b{margin-left:auto;color:#0a84ff;font-weight:600}
.beats{display:grid;grid-template-columns:1fr 1fr;gap:calc(44*var(--u))}
.beat{display:flex;gap:calc(14*var(--u));padding:calc(11*var(--u)) 0;cursor:pointer}
.beat .no{color:#0a84ff;font-size:calc(10.5*var(--u));font-weight:700;padding-top:calc(3*var(--u));font-family:ui-monospace,Menlo,monospace}
.beat h4{margin:0 0 calc(2*var(--u));font-size:calc(13.5*var(--u))}
.beat p{margin:0;font-size:calc(11.5*var(--u));color:#8a8e99}
.qc h4{margin:calc(11*var(--u)) 0 calc(8*var(--u));font-size:calc(13*var(--u))}
.qc .cmd{padding-left:0}
.price-head{display:flex;align-items:flex-end}
.bill{margin-left:auto;display:flex;gap:calc(16*var(--u));font-size:calc(12*var(--u));color:#a6aab6}
.bill span{cursor:pointer}.bill span.on{color:#111318;font-weight:700}
.tiers{display:grid;grid-template-columns:1fr 1.15fr;gap:calc(40*var(--u));margin-top:calc(22*var(--u));align-items:start}
.tier{padding:calc(6*var(--u)) calc(4*var(--u))}
.tier h4{margin:0;font-size:calc(13.5*var(--u))}
.price{font-size:calc(36*var(--u));font-weight:770;letter-spacing:-.03em;margin:calc(8*var(--u)) 0}
.price small{font-size:calc(11.5*var(--u));color:#8a8e99;font-weight:550}
.tier ul{list-style:none;margin:0 0 calc(20*var(--u));padding:0;font-size:calc(12*var(--u));line-height:2;color:#8a8e99}
.tier .cta2{font-size:calc(12.5*var(--u));font-weight:700;cursor:pointer;text-align:right}
.tier.pro{background:#0a0a0c;color:#fff;border-radius:calc(18*var(--u));padding:calc(22*var(--u)) calc(24*var(--u))}
.tier.pro ul{color:rgba(255,255,255,.72)}
.tier.pro .price small{color:rgba(255,255,255,.5)}
.trial{width:100%;border:0;background:#fff;color:#111318;font:inherit;font-weight:680;font-size:calc(12.5*var(--u));padding:calc(11*var(--u));border-radius:99px;cursor:pointer}
.foot{display:flex;margin-top:calc(26*var(--u));font-size:calc(11.5*var(--u));color:#a6aab6}
.foot b{color:#555a66;margin-right:auto}
.rv{opacity:0;transform:translateY(calc(14*var(--u)));transition:opacity .6s,transform .6s cubic-bezier(.22,.8,.3,1)}
.sec.in .rv{opacity:1;transform:none}
</style><div class="stage">
<div class="chrome"><i></i><i></i><span class="url">forma.app</span></div>
<nav><b>forma.</b><div class="links"><span data-go="0" class="act">Workspace</span><span data-go="1">Craft</span><span data-go="2">Flow</span><span data-go="3">Pricing</span></div><button class="dl">Download</button></nav>
<div class="scroll">
<section class="sec" data-sec="0"><div class="hero rv">
<h2>Think at keyboard speed.</h2><p>Local-first notes and tasks.</p>
<div class="cta"><button class="big-dl">Download for Mac</button><span class="try">Try Command <small>&#8984;K</small></span></div></div>
<div class="app rv"><div class="side"><div class="dots"><i></i><i></i><i></i></div>
<div class="it on"><i></i>Today<b>2</b></div><div class="it"><i></i>Inbox<b>2</b></div><div class="it"><i></i>Roadmap<b>2</b></div>
<div class="sync"><i></i>Synced &middot; 0 ms</div></div>
<div class="main"><div class="head"><h3>Today</h3><span class="qs">Quick Switch&nbsp; &#8984;K</span></div>
<div class="rows"></div>
<div class="addrow"><input placeholder="Add a note or task&hellip;"><button class="add">Add</button></div>
</div></div></section>
<section class="sec" data-sec="1"><h2 class="big rv">Built for flow.</h2>
<div class="grid2">
<div class="cell rv"><h4>Instant Command</h4><p>Jump anywhere in two keystrokes.</p>
<div class="cmd on">Switch to Today<b>2.1 ms</b></div><div class="cmd">Create Daily Note<b>1.4 ms</b></div><div class="cmd">Export Markdown<b>3.2 ms</b></div></div>
<div class="cell rv"><h4>Local-First Engine</h4><p>Zero spinner waits.</p>
<div class="ms">0 ms</div><div class="pills"><b>Local Write</b><span>Cloud Sync</span></div></div>
<div class="cell rv"><h4>Tactile Shortcuts</h4><p>Every action under your fingers.</p>
<div class="keycaps"><span class="keycap">&#8984;K</span><span class="keycap">&#8984;N</span><span class="keycap">&#8984;.</span><span class="press">Press any keycap</span></div></div>
<div class="cell rv"><h4>Plain Markdown</h4><p>Your files live on your disk forever.</p>
<div class="file on">~/forma/2026-12-16.md<b>4.2 KB</b></div><div class="file">~/forma/roadmap.md<b>6.8 KB</b></div></div>
</div></section>
<section class="sec" data-sec="2"><h2 class="big rv">Three beats.<br>Zero clutter.</h2>
<div class="beats"><div>
<div class="beat rv"><span class="no">01</span><div><h4>Capture</h4><p>Drop thoughts globally without switching apps.</p></div></div>
<div class="beat rv"><span class="no">02</span><div><h4>Focus</h4><p>Pull three priorities into Today.</p></div></div>
<div class="beat rv"><span class="no">03</span><div><h4>Share</h4><p>One clean link when a note is ready.</p></div></div></div>
<div class="qc rv"><h4>Quick Capture</h4>
<div class="cmd">Ship typography polish before Friday<b>Inbox</b></div>
<div class="cmd">Draft Q1 design review agenda<b>Today</b></div></div></div></section>
<section class="sec" data-sec="3">
<div class="price-head rv"><h2 class="big" style="margin:0">Simple pricing.</h2>
<div class="bill"><span class="on" data-bill="yearly">Yearly</span><span data-bill="monthly">Monthly</span></div></div>
<div class="tiers">
<div class="tier rv"><h4>Personal</h4><div class="price">$0 <small>/forever</small></div>
<ul><li>Unlimited local Markdown notes</li><li>Native macOS &amp; iOS apps</li><li>Full keyboard command palette</li></ul>
<div class="cta2">Download Free</div></div>
<div class="tier pro rv"><h4>Pro Sync</h4><div class="price"><span class="pnum">$6</span> <small>/mo</small></div>
<ul><li>End-to-end encrypted multi-device sync</li><li>Instant read-only web publishing</li><li>90-day snapshot history</li></ul>
<button class="trial">Start 14-Day Trial</button></div></div>
<div class="foot"><b>forma.</b><span>San Francisco &middot; Copenhagen</span></div></section>
</div></div>`;
      const q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)];
      const data=[['Refine spring easing on command palette','Design',true],
        ['Verify offline CRDT merge latency under 5ms','Engine',false],
        ['Write crisp 3-line release note for v2.4','Launch',false]];
      const rows=q('.rows');
      const addRow=(txt,tag,done)=>{
        const row=document.createElement('div');row.className='row'+(done?' done':'');
        row.innerHTML=`<span class="box">${done?'&#10003;':''}</span><span class="txt"></span><span class="tag">${tag}</span>`;
        row.querySelector('.txt').textContent=txt;
        rows.appendChild(row);
        this.on(row,'click',()=>{const d=row.classList.toggle('done');
          row.querySelector('.box').innerHTML=d?'&#10003;':'';
          this.emit({value:d?1:0,label:txt});});
      };
      data.forEach(d=>addRow(...d));
      const doAdd=()=>{const inp=q('.addrow input');const v=inp.value.trim();
        if(!v)return;addRow(v,'Inbox',false);inp.value='';this.emit({value:v,label:'Add task'});};
      this.on(q('.add'),'click',doAdd);
      this.on(q('.addrow input'),'keydown',e=>{if(e.key==='Enter')doAdd();});
      const scroller=q('.scroll'),secs=qa('.sec'),navGo=qa('nav span[data-go]');
      const names=['Workspace','Craft','Flow','Pricing'];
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
      qa('.cmd').forEach(c=>this.on(c,'click',()=>{
        qa('.cmd').forEach(x=>x.classList.toggle('on',x===c));
        this.emit({value:c.textContent.trim(),label:'command'});}));
      qa('.keycap').forEach(k=>this.on(k,'click',()=>{
        k.classList.add('hit');const t=setTimeout(()=>k.classList.remove('hit'),260);
        this._timers.push(t);this.emit({value:k.textContent,label:'keycap'});}));
      qa('.side .it').forEach(it=>this.on(it,'click',()=>{
        qa('.side .it').forEach(x=>x.classList.toggle('on',x===it));}));
      qa('.bill span').forEach(sp=>this.on(sp,'click',()=>{
        qa('.bill span').forEach(x=>x.classList.toggle('on',x===sp));
        q('.pnum').textContent=sp.dataset.bill==='yearly'?'$6':'$8';
        this.emit({value:sp.dataset.bill,label:'billing'});}));
      this.on(q('.big-dl'),'click',()=>this.emit({value:1,label:'Download for Mac'}));
      this.on(q('.dl'),'click',()=>this.emit({value:1,label:'Download'}));
      this.on(q('.trial'),'click',()=>this.emit({value:1,label:'Start 14-Day Trial'}));
      this.on(q('.try'),'click',()=>{pause();go(1);});

    }
  }
  customElements.define(tag,El);
})();
