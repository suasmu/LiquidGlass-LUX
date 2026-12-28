(() => {
  const tag='motion-library-sidebar';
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

.clib{width:calc(410*var(--u));height:calc(238*var(--u));display:flex;border-radius:calc(22*var(--u));overflow:hidden}
.side{width:calc(62*var(--u));flex:none;background:#f7f9fd;border-right:1px solid rgba(20,30,60,.06);padding:calc(16*var(--u)) 0;display:flex;flex-direction:column;align-items:center;gap:calc(14*var(--u))}
.dots{display:flex;gap:calc(5*var(--u));margin-bottom:calc(8*var(--u))}
.dots i{width:calc(9*var(--u));height:calc(9*var(--u));border-radius:50%}
.sic{width:calc(38*var(--u));height:calc(38*var(--u));border-radius:calc(11*var(--u));display:grid;place-content:center;font-size:calc(17*var(--u));color:#8a93a8;transition:all .3s}
.sic.on{background:#0a84ff;color:#fff;box-shadow:0 calc(8*var(--u)) calc(18*var(--u)) rgba(10,132,255,.4)}
.main{flex:1;padding:calc(20*var(--u)) calc(22*var(--u))}
.head{display:flex;justify-content:space-between;align-items:center;font-size:calc(15*var(--u));font-weight:750}
.head span{color:#0a84ff;font-size:calc(12*var(--u));font-weight:700}
.hero{display:flex;gap:calc(14*var(--u));align-items:center;margin:calc(20*var(--u)) 0}
.blk{width:calc(44*var(--u));height:calc(44*var(--u));flex:none;border-radius:calc(13*var(--u));background:linear-gradient(145deg,#3da9ff,#0a6cff);color:#fff;display:grid;place-content:center;font-size:calc(20*var(--u));box-shadow:0 calc(10*var(--u)) calc(20*var(--u)) rgba(10,108,255,.35)}
.bars{flex:1;display:grid;gap:calc(9*var(--u))}
.bars i{display:block;height:calc(9*var(--u));border-radius:99px;background:#dfe6f2}
.bars i:first-child{background:#2b2f3a;width:72%}
.bars i:last-child{width:52%;background:#bcd7ff}
.mini{display:flex;gap:calc(12*var(--u))}
.mini div{flex:1;background:#f4f8fe;border-radius:calc(13*var(--u));padding:calc(13*var(--u)) calc(12*var(--u));display:grid;gap:calc(8*var(--u))}
.mini i{width:calc(8*var(--u));height:calc(8*var(--u));border-radius:50%;background:#0a84ff}
.mini b{display:block;height:calc(7*var(--u));border-radius:99px;background:#d3deee}
.mini b:last-child{width:60%}
</style><div class="stage"><div class="w card clib"><div class="side"><div class="dots"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i></div>
<button class="sic" data-t="Recent">◷</button><button class="sic on" data-t="Design Library">▦</button><button class="sic" data-t="Folders">▭</button><button class="sic" data-t="Archive">▤</button></div>
<div class="main"><div class="head"><b class="title">Design Library</b><span>Synced</span></div>
<div class="hero"><div class="blk">◆</div><div class="bars"><i></i><i></i></div></div>
<div class="mini"><div><i></i><b></b><b></b></div><div><i></i><b></b><b></b></div><div><i></i><b></b><b></b></div></div></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

qa('.sic').forEach(b=>this.on(b,'click',()=>{qa('.sic').forEach(x=>x.classList.toggle('on',x===b));
 q('.title').textContent=b.dataset.t;this.emit({value:b.dataset.t,label:'library'});}));

    }
  }
  customElements.define(tag,El);
})();
