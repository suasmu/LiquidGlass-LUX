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
      root.innerHTML=`<style>:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181d;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fdfdfe;overflow:hidden;user-select:none}
.pill{background:#fff;border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(14*var(--u)) calc(36*var(--u)) rgba(35,45,90,.13),0 calc(2*var(--u)) calc(8*var(--u)) rgba(35,45,90,.07),inset 0 1px 0 #fff}

.site{position:absolute;inset:calc(14*var(--u));border-radius:calc(22*var(--u));background:#fdfcf9;border:1px solid rgba(20,25,50,.06);box-shadow:0 calc(22*var(--u)) calc(52*var(--u)) rgba(60,50,30,.14);overflow:hidden;display:flex;flex-direction:column}
.chrome{display:flex;align-items:center;padding:calc(11*var(--u)) calc(16*var(--u));border-bottom:1px solid #f0ede4}
.chrome i{width:calc(10*var(--u));height:calc(10*var(--u));border-radius:50%;background:#e3e0d5;display:block;margin-right:calc(7*var(--u))}
.url{margin:0 auto;background:#f4f1e8;border-radius:99px;padding:calc(5*var(--u)) calc(26*var(--u));font-size:calc(12.5*var(--u));color:#8a8574;font-weight:550}
.nav{display:flex;align-items:center;padding:calc(14*var(--u)) calc(26*var(--u));font-size:calc(12.5*var(--u));color:#8a8574;font-weight:550}
.nav b{color:#17181d;font-size:calc(15*var(--u));margin-right:auto}
.nav span{margin-left:calc(22*var(--u));cursor:pointer}
.body{flex:1;display:flex;min-height:0}
.left{width:52%;padding:calc(26*var(--u)) calc(8*var(--u)) calc(20*var(--u)) calc(34*var(--u));display:flex;flex-direction:column;justify-content:center}
.left h2{font-size:calc(42*var(--u));font-weight:780;letter-spacing:-.03em;margin:0}
.left p{font-size:calc(13*var(--u));color:#9a9584;margin:calc(8*var(--u)) 0 calc(24*var(--u))}
.chips{display:flex;gap:calc(6*var(--u));margin-bottom:calc(16*var(--u))}
.chips button{border:1px solid #e8e4d8;background:#fff;font:inherit;font-size:calc(12*var(--u));font-weight:600;color:#8a8574;border-radius:99px;padding:calc(6*var(--u)) calc(14*var(--u));cursor:pointer;transition:all .25s}
.chips button.on{background:#17181d;color:#fff;border-color:#17181d}
.sliderow{display:flex;align-items:center;gap:calc(12*var(--u));margin-bottom:calc(24*var(--u))}
.sliderow input{flex:1;-webkit-appearance:none;appearance:none;height:calc(22*var(--u));border-radius:99px;background:linear-gradient(90deg,#17181d 60%,#ece8db 60%);outline:none;cursor:pointer}
.sliderow input::-webkit-slider-thumb{-webkit-appearance:none;width:calc(20*var(--u));height:calc(20*var(--u));border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.25);border:1px solid rgba(0,0,0,.08)}
.pctv{font-size:calc(12.5*var(--u));font-weight:700;font-variant-numeric:tabular-nums}
.buyrow{display:flex;align-items:center;gap:calc(14*var(--u))}
.buy{border:0;background:#17181d;color:#fff;font:inherit;font-size:calc(13.5*var(--u));font-weight:650;border-radius:99px;padding:calc(11*var(--u)) calc(24*var(--u));cursor:pointer;transition:transform .18s}
.buy:active{transform:scale(.95)}
.price{font-size:calc(13.5*var(--u));font-weight:650;color:#8a8574}
.right{flex:1;position:relative;background:linear-gradient(170deg,#fff8ec,#fdf1dc);margin:calc(6*var(--u)) calc(18*var(--u)) calc(18*var(--u)) 0;border-radius:calc(18*var(--u));overflow:hidden}
.glow{position:absolute;left:50%;top:34%;width:calc(250*var(--u));height:calc(250*var(--u));transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(255,214,150,.95),rgba(255,214,150,0) 65%);transition:opacity .3s}
.lamp{position:absolute;left:50%;bottom:calc(30*var(--u));transform:translateX(-50%);display:flex;flex-direction:column;align-items:center}
.shade{width:calc(118*var(--u));height:calc(82*var(--u));border-radius:calc(59*var(--u)) calc(59*var(--u)) calc(26*var(--u)) calc(26*var(--u));background:radial-gradient(ellipse at 50% 88%,#fffdf4,#ffedb8 55%,#f5d78e);box-shadow:0 calc(14*var(--u)) calc(34*var(--u)) rgba(240,190,90,.55),inset 0 calc(-10*var(--u)) calc(18*var(--u)) rgba(255,255,255,.9);position:relative;z-index:2}
.stem{width:calc(46*var(--u));height:calc(104*var(--u));margin-top:calc(-6*var(--u));border-radius:calc(10*var(--u));background:linear-gradient(90deg,#8f939c,#e8eaee 32%,#c3c7cf 58%,#7d818a);box-shadow:inset 0 calc(-14*var(--u)) calc(18*var(--u)) rgba(0,0,0,.18)}
.base{width:calc(86*var(--u));height:calc(14*var(--u));border-radius:50%;background:radial-gradient(ellipse,#b9bec8,#7d818a);margin-top:calc(-4*var(--u))}
.floor{position:absolute;left:50%;bottom:calc(18*var(--u));transform:translateX(-50%);width:calc(180*var(--u));height:calc(22*var(--u));border-radius:50%;background:radial-gradient(ellipse,rgba(160,120,50,.28),transparent 70%)}
</style><div class="stage"><div class="site">
<div class="chrome"><i></i><i></i><span class="url">atelier.objects</span></div>
<div class="nav"><b>atelier.</b><span>Lamp 01</span><span>Objects</span><span>Bag (0)</span></div>
<div class="body">
<div class="left"><h2>Quiet Light.</h2><p>Opal glass, milled aluminium.</p>
<div class="chips"><button class="on">Warm</button><button>Natural</button><button>Cool</button></div>
<div class="sliderow"><input type="range" min="0" max="100" value="60"><span class="pctv">60%</span></div>
<div class="buyrow"><button class="buy">Add to bag</button><span class="price">$640</span></div>
</div>
<div class="right"><div class="glow"></div><div class="floor"></div>
<div class="lamp"><div class="shade"></div><div class="stem"></div><div class="base"></div></div>
</div></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const range=q('input'),glow=q('.glow'),shade=q('.shade');
const tints={Warm:['rgba(255,214,150,.95)','#ffedb8'],Natural:['rgba(255,240,205,.9)','#fff3d6'],Cool:['rgba(205,228,255,.9)','#e3f0ff']};
let mode='Warm';
const render=()=>{const v=+range.value;
 q('.pctv').textContent=v+'%';
 range.style.background=`linear-gradient(90deg,#17181d ${v}%,#ece8db ${v}%)`;
 glow.style.opacity=.25+v/100*.75;
 glow.style.background=`radial-gradient(circle,${tints[mode][0]},transparent 65%)`;
 shade.style.background=`radial-gradient(ellipse at 50% 88%,#fffdf4,${tints[mode][1]} 55%,#e8d9b0)`;};
render();
this.on(range,'input',()=>{render();this.emit({value:+range.value,label:'brightness'});});
qa('.chips button').forEach(b=>this.on(b,'click',()=>{
 qa('.chips button').forEach(x=>x.classList.toggle('on',x===b));
 mode=b.textContent;render();this.emit({value:mode,label:'kelvin'});}));
this.on(q('.buy'),'click',e=>{e.target.textContent='Added ✓';
 q('.nav span:last-child').textContent='Bag (1)';
 this.emit({value:'Lamp 01',label:'bag'});});

    }
  }
  customElements.define(tag,El);
})();
