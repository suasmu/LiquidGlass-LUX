(() => {
  const tag='motion-leaderboard-flip';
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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#1d1d1f;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#ffffff;overflow:hidden;user-select:none}
.seg{position:relative;display:flex;background:rgba(150,155,175,.16);border-radius:99px;padding:calc(4*var(--u))}
.seg .ind{position:absolute;top:calc(4*var(--u));bottom:calc(4*var(--u));background:#fff;border-radius:99px;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.16);transition:left .5s cubic-bezier(.3,1.25,.35,1),width .5s cubic-bezier(.3,1.25,.35,1)}
.seg button{position:relative;z-index:1;border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:550;color:#8a8f9e;padding:calc(9*var(--u)) calc(20*var(--u));border-radius:99px;cursor:pointer;transition:color .3s}

.tabs{position:absolute;left:50%;top:calc(58*var(--u));transform:translateX(-50%)}
.tabs button.on{color:#0a84ff}
.board{position:absolute;left:50%;top:calc(124*var(--u));transform:translateX(-50%);width:calc(338*var(--u));height:calc(168*var(--u))}
.row{position:absolute;left:0;width:100%;height:calc(48*var(--u));display:flex;align-items:center;gap:calc(13*var(--u));padding:0 calc(17*var(--u));background:#fff;border-radius:calc(14*var(--u));box-shadow:0 calc(7*var(--u)) calc(20*var(--u)) rgba(35,45,80,.1);transition:transform .7s cubic-bezier(.3,1.25,.35,1)}
.rank{width:calc(24*var(--u));height:calc(24*var(--u));border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:calc(12.5*var(--u));color:#8a8f9e;flex:none;transition:all .4s}
.rank.first{color:#fff}
.row b{width:calc(52*var(--u));font-size:calc(14.5*var(--u));font-weight:600}
.track{flex:1;height:calc(7*var(--u));border-radius:99px;background:rgba(140,148,170,.13);overflow:hidden}
.track i{display:block;height:100%;border-radius:99px;transition:width .7s cubic-bezier(.3,1.2,.35,1)}
.score{font-weight:700;font-size:calc(14.5*var(--u));font-variant-numeric:tabular-nums;width:calc(28*var(--u));text-align:right}
</style><div class="stage"><div class="seg tabs"><i class="ind"></i><button data-t="0" class="on">Speed</button><button data-t="1">Optics</button><button data-t="2">Fluid</button></div><div class="board"></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const names=[['Metal','#0a84ff'],['Swift','#af52de'],['Glass','#22b84f']];
const sets=[[98,91,85],[84,97,93],[92,86,99]];
const board=q('.board'),ind=q('.ind');
const rows=names.map(d=>{const r=document.createElement('div');r.className='row';
 r.innerHTML='<span class="rank"></span><b>'+d[0]+'</b><span class="track"><i style="background:'+d[1]+'"></i></span><span class="score"></span>';
 board.appendChild(r);return r;});
let shown=[0,0,0],raf;
const render=(ti,anim)=>{const scores=sets[ti];
 const order=[0,1,2].sort((a,b)=>scores[b]-scores[a]);
 order.forEach((idx,rank)=>{const r=rows[idx],u=board.clientWidth/338;
  r.style.transform='translateY('+(rank*60*u)+'px)';
  const rk=r.querySelector('.rank');rk.textContent=rank+1;
  rk.classList.toggle('first',rank===0);
  rk.style.background=rank===0?names[idx][1]:'transparent';
  rk.style.boxShadow=rank===0?'0 5px 14px '+names[idx][1]+'66':'none';
  r.querySelector('.track i').style.width=Math.max(8,(scores[idx]-55)/45*100)+'%';});
 const from=[...shown],t0=performance.now();cancelAnimationFrame(raf);
 const step=t=>{const p=anim?Math.min(1,(t-t0)/650):1,e=1-Math.pow(1-p,3);
  scores.forEach((s,i)=>{shown[i]=Math.round(from[i]+(s-from[i])*e);
   rows[i].querySelector('.score').textContent=shown[i];});
  if(p<1)raf=requestAnimationFrame(step);};
 raf=requestAnimationFrame(step);};
render(0,false);
const moveInd=b=>{ind.style.left=b.offsetLeft+'px';ind.style.width=b.offsetWidth+'px';};
requestAnimationFrame(()=>moveInd(q('.tabs .on')));
qa('.tabs button').forEach(b=>this.on(b,'click',()=>{
 qa('.tabs button').forEach(x=>x.classList.toggle('on',x===b));moveInd(b);
 render(+b.dataset.t,true);this.emit({value:+b.dataset.t,label:b.textContent});}));

    }
  }
  customElements.define(tag,El);
})();
