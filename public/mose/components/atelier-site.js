(() => {
  const tag='motion-atelier-site';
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
.site{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(580*var(--u));height:calc(330*var(--u));border-radius:calc(24*var(--u));overflow:hidden;box-shadow:0 calc(26*var(--u)) calc(56*var(--u)) rgba(25,30,60,.3);color:#fff}
.site nav{display:flex;align-items:center;gap:calc(22*var(--u));padding:calc(18*var(--u)) calc(26*var(--u));font-size:calc(13.5*var(--u));font-weight:600}
.site nav b{font-size:calc(17*var(--u));letter-spacing:.06em;margin-right:auto}
.site nav span{opacity:.75;cursor:pointer}
.cta{border:0;border-radius:99px;padding:calc(9*var(--u)) calc(18*var(--u));font:inherit;font-weight:700;cursor:pointer;color:#fff}
.hero{display:flex;gap:calc(26*var(--u));align-items:center;padding:calc(16*var(--u)) calc(34*var(--u))}
.hero h2{font-size:calc(40*var(--u));line-height:1.08;margin:0 0 calc(14*var(--u));letter-spacing:-.02em}
.hero p{opacity:.78;line-height:1.55;margin:0 0 calc(22*var(--u));font-size:calc(14.5*var(--u))}
.hero img{width:calc(210*var(--u));height:calc(190*var(--u));object-fit:cover;border-radius:calc(20*var(--u));box-shadow:0 calc(18*var(--u)) calc(40*var(--u)) rgba(0,0,0,.35)}
.big-cta{font-size:calc(15*var(--u));padding:calc(12*var(--u)) calc(26*var(--u))}</style><div class="stage"><div class="site" style="background:linear-gradient(150deg,#4a4238,#211c16)">
<nav><b>ATELIER</b><span>Work</span><span>Studio</span><span>Contact</span><button class="cta">Explore</button></nav>
<div class="hero"><div><h2>Objects in<br>quiet space</h2><p>Spatial pieces for calm interiors, made in small batches.</p><button class="cta big-cta">Explore</button></div>
<img src="/mose/media/pearl.webp" alt=""></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
qa('.cta').forEach(b=>{b.style.background='#c98f4e';
 this.on(b,'click',()=>{b.textContent='✓ Done';this.emit({value:'ATELIER',label:'cta'});});});
qa('.site nav span').forEach(s=>this.on(s,'click',()=>{
 qa('.site nav span').forEach(x=>x.style.opacity=.75);s.style.opacity=1;
 this.emit({value:s.textContent,label:'ATELIER'});}));

    }
  }
  customElements.define(tag,El);
})();
