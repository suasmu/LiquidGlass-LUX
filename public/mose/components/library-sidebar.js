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
.lib{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(560*var(--u));height:calc(320*var(--u));display:flex;border-radius:calc(24*var(--u));background:#fff;overflow:hidden;box-shadow:0 calc(24*var(--u)) calc(52*var(--u)) rgba(35,45,80,.18)}
.side{width:calc(168*var(--u));padding:calc(20*var(--u)) calc(14*var(--u));background:#f5f6f9;display:grid;align-content:start;gap:calc(6*var(--u))}
.side button{display:flex;justify-content:space-between;border:0;background:transparent;font:inherit;font-size:calc(13.5*var(--u));font-weight:600;color:#555a68;padding:calc(9*var(--u)) calc(12*var(--u));border-radius:calc(11*var(--u));cursor:pointer;text-align:left;transition:all .25s}
.side button.on{background:#18191e;color:#fff}.side button span{opacity:.55}
.main{flex:1;padding:calc(20*var(--u))}
.search{background:#f0f1f5;border-radius:99px;padding:calc(10*var(--u)) calc(18*var(--u));color:#8a8f9e;font-size:calc(13.5*var(--u));font-weight:550}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:calc(14*var(--u));margin-top:calc(18*var(--u))}
.mini{height:calc(96*var(--u));border-radius:calc(16*var(--u));display:grid;place-items:center;font-size:calc(26*var(--u));animation:pop2 .45s cubic-bezier(.3,1.5,.4,1)}
@keyframes pop2{from{transform:scale(.8);opacity:0}}</style><div class="stage"><div class="lib"><aside class="side"></aside><div class="main"><div class="search">Search components</div><div class="cards"></div></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const cats=[['Liquid Glass',140,'✦','#e3f0ff'],['Motion',408,'◎','#f3e8fd'],['App Kits',8,'▣','#e4f6ea'],['Landing',4,'⌂','#fff3e0']];
const side=q('.side'),cards=q('.cards');
const render=i=>{cards.innerHTML='';for(let k=0;k<4;k++){const d=document.createElement('div');
 d.className='mini';d.style.background=cats[i][3];d.style.animationDelay=(k*60)+'ms';
 d.textContent=cats[i][2];cards.appendChild(d);}};
cats.forEach((c,i)=>{const b=document.createElement('button');
 b.innerHTML=`${c[0]}<span>${c[1]}</span>`;if(i===0)b.classList.add('on');side.appendChild(b);
 this.on(b,'click',()=>{qa('.side button').forEach(x=>x.classList.toggle('on',x===b));render(i);
  this.emit({value:c[1],label:c[0]});});});
render(0);

    }
  }
  customElements.define(tag,El);
})();
