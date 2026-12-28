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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:linear-gradient(180deg,#f5f6fa,#eceef4);overflow:hidden;user-select:none}
.card{position:absolute;background:rgba(255,255,255,.82);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.9);box-shadow:0 calc(18*var(--u)) calc(40*var(--u)) rgba(35,40,70,.14),inset 0 1px 0 #fff;border-radius:calc(22*var(--u))}
.btn{border:0;cursor:pointer;font:inherit;font-weight:600;background:#18191e;color:#fff;border-radius:99px;padding:calc(10*var(--u)) calc(20*var(--u));font-size:calc(15*var(--u));transition:transform .18s}
.btn:active{transform:scale(.95)}
.seg{display:flex;background:rgba(120,125,145,.16);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:550;color:#555a68;padding:calc(8*var(--u)) calc(18*var(--u));border-radius:99px;cursor:pointer;transition:all .3s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 2px 10px rgba(30,35,60,.16)}
input[type=range]{-webkit-appearance:none;width:100%;height:calc(8*var(--u));border-radius:99px;background:rgba(120,125,145,.25);outline:none}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:calc(30*var(--u));height:calc(30*var(--u));border-radius:50%;background:rgba(255,255,255,.92);border:1px solid rgba(0,0,0,.06);box-shadow:0 3px 12px rgba(30,35,60,.25),inset 0 1px 0 #fff;cursor:grab}
.lab{font-size:calc(13*var(--u));color:#7a7f8e;font-weight:550;letter-spacing:.04em}
.big{font-size:calc(44*var(--u));font-weight:750;letter-spacing:-.02em}
.board{position:absolute;left:50%;top:calc(26*var(--u));transform:translateX(-50%);width:calc(440*var(--u))}
.row{position:absolute;left:0;width:100%;height:calc(52*var(--u));display:flex;align-items:center;gap:calc(14*var(--u));padding:0 calc(18*var(--u));background:rgba(255,255,255,.88);border-radius:calc(16*var(--u));box-shadow:0 calc(8*var(--u)) calc(20*var(--u)) rgba(35,45,80,.1);transition:transform .7s cubic-bezier(.3,1.25,.35,1)}
.rank{width:calc(30*var(--u));height:calc(30*var(--u));border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:750;font-size:calc(14*var(--u))}
.row b{flex:1;font-size:calc(16*var(--u))}.score{font-weight:750;font-variant-numeric:tabular-nums}
.shuffle{position:absolute;left:50%;bottom:calc(20*var(--u));transform:translateX(-50%)}.shuffle:active{transform:translateX(-50%) scale(.95)}</style><div class="stage"><div class="board"></div><button class="btn shuffle">Shuffle scores</button></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const data=[['Mia',982,'#ff9500'],['Leo',914,'#0a84ff'],['Ava',876,'#af52de'],['Noah',801,'#34c759'],['Ivy',744,'#ff2d55']];
const board=q('.board');const rows=data.map(d=>{const r=document.createElement('div');r.className='row';
 r.innerHTML=`<span class="rank" style="background:${d[2]}"></span><b>${d[0]}</b><span class="score"></span>`;board.appendChild(r);return r;});
let scores=data.map(d=>d[1]);
const render=()=>{const order=[...scores.keys()].sort((a,b)=>scores[b]-scores[a]);
 order.forEach((idx,rank)=>{const r=rows[idx];r.style.transform=`translateY(${rank*60* (board.clientWidth/440)}px)`;
  r.querySelector('.rank').textContent=rank+1;r.querySelector('.score').textContent=scores[idx];});};
render();
this.on(q('.shuffle'),'click',()=>{scores=scores.map(s=>Math.max(600,Math.min(999,s+Math.round((Math.random()-.42)*260))));render();
 this.emit({value:Math.max(...scores),label:data[scores.indexOf(Math.max(...scores))][0]});});

    }
  }
  customElements.define(tag,El);
})();
