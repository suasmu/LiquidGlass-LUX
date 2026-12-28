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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fdfdfe;overflow:hidden;user-select:none;border:1px solid #ececf1}
nav{display:flex;align-items:center;padding:calc(20*var(--u)) calc(34*var(--u));font-size:calc(12.5*var(--u));color:#6b6f7a}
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
.cmdk{position:absolute;right:calc(30*var(--u));bottom:calc(24*var(--u));background:#111318;color:#fff;font-size:calc(11*var(--u));font-weight:650;padding:calc(5*var(--u)) calc(9*var(--u));border-radius:calc(7*var(--u))}
</style><div class="stage">
<nav><b>forma.</b><div class="links"><span>Workspace</span><span>Craft</span><span>Flow</span><span>Pricing</span></div><button class="dl">Download</button></nav>
<div class="hero"><h2>Think at keyboard speed.</h2><p>Local-first notes and tasks</p>
<div class="cta"><button class="big-dl">Download for Mac</button><span class="try">Try Keyboard &rarr;</span></div></div>
<div class="tasks"><h3>Today</h3></div>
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
    }
  }
  customElements.define(tag,El);
})();
