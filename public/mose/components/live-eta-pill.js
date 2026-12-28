(() => {
  const tag='motion-live-eta-pill';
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

.wrap{width:calc(390*var(--u));display:grid;justify-items:center;gap:calc(20*var(--u))}
.route{width:100%;padding:calc(22*var(--u)) calc(28*var(--u)) calc(20*var(--u));border-radius:calc(28*var(--u))}
.route b{font-size:calc(34*var(--u));letter-spacing:-.02em}.route span{font-size:calc(16*var(--u));color:#8a8f9d;font-weight:600;margin-left:calc(8*var(--u))}
.line{position:relative;margin-top:calc(18*var(--u));height:calc(4*var(--u));border-radius:99px;background:repeating-linear-gradient(90deg,#0a84ff 0 calc(9*var(--u)),transparent calc(9*var(--u)) calc(15*var(--u)))}
.line:after{content:'';position:absolute;right:calc(26*var(--u));top:50%;width:calc(9*var(--u));height:calc(9*var(--u));border-top:calc(3*var(--u)) solid #0a84ff;border-right:calc(3*var(--u)) solid #0a84ff;transform:translateY(-50%) rotate(45deg)}
.line i{position:absolute;left:0;top:50%;width:calc(13*var(--u));height:calc(13*var(--u));border-radius:50%;background:#fff;border:calc(3.5*var(--u)) solid #0a84ff;transform:translate(-50%,-50%)}
.line em{position:absolute;right:calc(-4*var(--u));top:50%;width:calc(11*var(--u));height:calc(11*var(--u));border-radius:50%;background:#30d158;transform:translateY(-50%);box-shadow:0 0 0 calc(5*var(--u)) rgba(48,209,88,.18)}
.modes{display:flex;gap:calc(10*var(--u))}
</style><div class="stage"><div class="w wrap"><div class="card route"><b class="t">25 min</b><span class="d">· 8 km</span><div class="line"><i></i><em></em></div></div>
<div class="modes"><button class="pill" data-m="Drive">🚗 Drive</button><button class="pill" data-m="Walk">🚶 Walk</button><button class="pill on" data-m="Transit">🚌 Transit</button></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const data={Drive:['12 min','· 8 km'],Walk:['96 min','· 8 km'],Transit:['25 min','· 8 km']};
qa('.modes .pill').forEach(b=>this.on(b,'click',()=>{qa('.modes .pill').forEach(x=>x.classList.toggle('on',x===b));
 q('.t').textContent=data[b.dataset.m][0];q('.d').textContent=data[b.dataset.m][1];
 this.emit({value:b.dataset.m,label:data[b.dataset.m][0]});}));

    }
  }
  customElements.define(tag,El);
})();
