(() => {
  const tag='motion-donut-spotlight';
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
.donut{position:absolute;left:calc(120*var(--u));top:50%;transform:translateY(-50%);width:calc(260*var(--u));height:calc(260*var(--u));border-radius:50%;background:conic-gradient(#0a84ff 0 42%,#34c759 42% 68%,#ff9500 68% 86%,#af52de 86% 100%);box-shadow:0 calc(22*var(--u)) calc(44*var(--u)) rgba(35,45,80,.22);transition:transform .5s cubic-bezier(.3,1.4,.4,1);cursor:pointer}
.center{position:absolute;inset:calc(52*var(--u));border-radius:50%;background:#f4f6fa;display:grid;place-content:center;text-align:center;box-shadow:inset 0 2px 14px rgba(35,45,80,.12)}
.center b{font-size:calc(38*var(--u))}.center span{color:#7a7f8e;font-size:calc(14*var(--u));font-weight:600}
.legend{position:absolute;right:calc(110*var(--u));top:50%;transform:translateY(-50%);display:grid;gap:calc(14*var(--u))}
.legend button{display:flex;align-items:center;gap:calc(10*var(--u));border:0;background:rgba(255,255,255,.8);border-radius:99px;padding:calc(10*var(--u)) calc(18*var(--u));font:inherit;font-weight:600;cursor:pointer;transition:all .3s}
.legend button.on{transform:scale(1.08);box-shadow:0 calc(10*var(--u)) calc(24*var(--u)) rgba(35,45,80,.16)}
.legend i{width:calc(13*var(--u));height:calc(13*var(--u));border-radius:50%}</style><div class="stage"><div class="donut"><div class="center"><b>42%</b><span>Focus</span></div></div>
<div class="legend"></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const parts=[['Focus',42,'#0a84ff'],['Move',26,'#34c759'],['Rest',18,'#ff9500'],['Play',14,'#af52de']];
const donut=q('.donut'),center=q('.center'),legend=q('.legend');let acc=0;
parts.forEach((p,i)=>{const b=document.createElement('button');
 b.innerHTML=`<i style="background:${p[2]}"></i>${p[0]} ${p[1]}%`;legend.appendChild(b);
 const mid=(acc+p[1]/2)/100*360;acc+=p[1];
 this.on(b,'click',()=>{qa('.legend button').forEach(x=>x.classList.toggle('on',x===b));
  donut.style.transform=`translateY(-50%) rotate(${-mid+90}deg) scale(1.04)`;
  center.style.transform=`rotate(${mid-90}deg)`;
  center.innerHTML=`<b>${p[1]}%</b><span>${p[0]}</span>`;
  this.emit({value:p[1],label:p[0]});});});

    }
  }
  customElements.define(tag,El);
})();
