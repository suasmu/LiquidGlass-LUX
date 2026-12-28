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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#18191e;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
.seg{display:flex;background:rgba(150,155,175,.22);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(15*var(--u));font-weight:550;color:#5a5f6e;padding:calc(9*var(--u)) calc(21*var(--u));border-radius:99px;cursor:pointer;transition:all .35s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.18)}

.tabs{position:absolute;left:50%;top:calc(44*var(--u));transform:translateX(-50%);background:rgba(150,155,175,.14)}
.board{position:absolute;left:50%;top:calc(122*var(--u));transform:translateX(-50%);width:calc(412*var(--u));height:calc(204*var(--u))}
.row{position:absolute;left:0;width:100%;height:calc(54*var(--u));display:flex;align-items:center;gap:calc(15*var(--u));padding:0 calc(20*var(--u));background:#fff;border-radius:calc(16*var(--u));box-shadow:0 calc(8*var(--u)) calc(22*var(--u)) rgba(35,45,80,.1);transition:transform .7s cubic-bezier(.3,1.25,.35,1)}
.rank{width:calc(30*var(--u));height:calc(30*var(--u));border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:calc(15*var(--u));color:#8a8f9e;flex:none;transition:all .4s}
.rank.first{background:#0a84ff;color:#fff;box-shadow:0 calc(6*var(--u)) calc(16*var(--u)) rgba(10,132,255,.4)}
.row b{width:calc(66*var(--u));font-size:calc(16*var(--u));font-weight:600}
.track{flex:1;height:calc(8*var(--u));border-radius:99px;background:rgba(140,148,170,.14);overflow:hidden}
.track i{display:block;height:100%;border-radius:99px;transition:width .7s cubic-bezier(.3,1.2,.35,1)}
.score{font-weight:750;font-size:calc(16*var(--u));font-variant-numeric:tabular-nums;width:calc(34*var(--u));text-align:right}
</style><div class="stage"><div class="seg tabs"><button data-t="0" class="on">Speed</button><button data-t="1">Optics</button><button data-t="2">Fluid</button></div><div class="board"></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const names=[['Metal','#0a84ff'],['Swift','#af52de'],['Glass','#22b84f']];
const sets=[[98,91,85],[88,82,96],[84,95,90]];
const board=q('.board');
const rows=names.map(d=>{const r=document.createElement('div');r.className='row';
 r.innerHTML='<span class="rank"></span><b>'+d[0]+'</b><span class="track"><i style="background:'+d[1]+'"></i></span><span class="score"></span>';
 board.appendChild(r);return r;});
const render=ti=>{const scores=sets[ti];
 const order=[0,1,2].sort((a,b)=>scores[b]-scores[a]);
 order.forEach((idx,rank)=>{const r=rows[idx],u=board.clientWidth/412;
  r.style.transform='translateY('+(rank*68*u)+'px)';
  const rk=r.querySelector('.rank');rk.textContent=rank+1;rk.classList.toggle('first',rank===0);
  r.querySelector('.track i').style.width=scores[idx]+'%';
  r.querySelector('.score').textContent=scores[idx];});};
render(0);
qa('.tabs button').forEach(b=>this.on(b,'click',()=>{
 qa('.tabs button').forEach(x=>x.classList.toggle('on',x===b));
 render(+b.dataset.t);this.emit({value:+b.dataset.t,label:b.textContent});}));

    }
  }
  customElements.define(tag,El);
})();
