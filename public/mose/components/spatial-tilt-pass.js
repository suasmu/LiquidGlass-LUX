(() => {
  const tag='motion-spatial-tilt-pass';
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
.stage{perspective:calc(900*var(--u))}
.pass{position:absolute;left:50%;top:50%;width:calc(440*var(--u));height:calc(262*var(--u));transform:translate(-50%,-50%);border-radius:calc(28*var(--u));padding:calc(30*var(--u)) calc(34*var(--u));color:#fff;background:linear-gradient(145deg,#3b4a6b,#141a2c);box-shadow:0 calc(30*var(--u)) calc(60*var(--u)) rgba(15,25,55,.45);overflow:hidden;transition:transform .25s ease-out}
.glare2{position:absolute;inset:0;background:radial-gradient(circle at var(--gx,30%) var(--gy,20%),rgba(255,255,255,.35),transparent 55%);pointer-events:none}
.route{display:block;font-size:calc(46*var(--u));margin:calc(16*var(--u)) 0}
.meta{display:flex;gap:calc(26*var(--u));color:rgba(255,255,255,.75);font-weight:600;font-size:calc(14*var(--u))}
.barcode{position:absolute;left:calc(34*var(--u));right:calc(34*var(--u));bottom:calc(26*var(--u));height:calc(38*var(--u));border-radius:calc(8*var(--u));background:repeating-linear-gradient(90deg,#fff 0 3px,transparent 3px 7px,#fff 7px 8px,transparent 8px 14px);opacity:.9}</style><div class="stage"><div class="pass"><div class="glare2"></div><div class="lab" style="color:rgba(255,255,255,.7)">BOARDING PASS</div>
<b class="route">HKG → TYO</b><div class="meta"><span>Gate 12</span><span>Seat 8A</span><span>09:40</span></div>
<div class="barcode"></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const stage=q('.stage'),pass=q('.pass');
this.on(stage,'pointermove',e=>{const r=stage.getBoundingClientRect();
 const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 pass.style.transform=`translate(-50%,-50%) rotateY(${x*22}deg) rotateX(${-y*18}deg)`;
 pass.style.setProperty('--gx',(x+.5)*100+'%');pass.style.setProperty('--gy',(y+.5)*100+'%');});
this.on(stage,'pointerleave',()=>pass.style.transform='translate(-50%,-50%)');
this.on(pass,'click',()=>this.emit({value:'HKG-TYO',label:'pass'}));

    }
  }
  customElements.define(tag,El);
})();
