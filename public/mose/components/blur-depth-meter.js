(() => {
  const tag='motion-blur-depth-meter';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#f0f0f4;overflow:hidden;user-select:none}
.seg{position:relative;display:flex;background:rgba(150,155,175,.16);border-radius:99px;padding:calc(4*var(--u))}
.seg .ind{position:absolute;top:calc(4*var(--u));bottom:calc(4*var(--u));background:#fff;border-radius:99px;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.16);transition:left .5s cubic-bezier(.3,1.25,.35,1),width .5s cubic-bezier(.3,1.25,.35,1)}
.seg button{position:relative;z-index:1;border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:550;color:#8a8f9e;padding:calc(9*var(--u)) calc(20*var(--u));border-radius:99px;cursor:pointer;transition:color .3s}

.cardL{position:absolute;left:calc(146*var(--u));top:calc(98*var(--u));width:calc(202*var(--u));height:calc(146*var(--u));border-radius:calc(20*var(--u));background:#fff;background-image:linear-gradient(rgba(140,148,170,.13) 1px,transparent 1px),linear-gradient(90deg,rgba(140,148,170,.13) 1px,transparent 1px);background-size:calc(19*var(--u)) calc(19*var(--u));box-shadow:0 calc(16*var(--u)) calc(38*var(--u)) rgba(35,45,80,.13);overflow:hidden}
.cardL i{position:absolute;left:calc(62*var(--u));top:calc(22*var(--u));width:calc(94*var(--u));height:calc(94*var(--u));border-radius:50%;background:radial-gradient(circle at 36% 32%,#4db2ff,#0a6cff 72%)}
.cardR{position:absolute;left:calc(320*var(--u));top:calc(86*var(--u));width:calc(214*var(--u));height:calc(154*var(--u));border-radius:calc(20*var(--u));background:rgba(255,255,255,.66);box-shadow:0 calc(20*var(--u)) calc(44*var(--u)) rgba(35,45,80,.17),inset 0 1px 0 #fff;overflow:hidden}
.shapes{position:absolute;inset:0}
.shapes .g{position:absolute;left:calc(-14*var(--u));top:calc(18*var(--u));width:calc(150*var(--u));height:calc(38*var(--u));border-radius:99px;background:linear-gradient(90deg,#2fe07a,#7be495);transform:rotate(-13deg)}
.shapes .t{position:absolute;right:calc(30*var(--u));bottom:calc(26*var(--u));width:0;height:0;border-left:calc(34*var(--u)) solid transparent;border-right:calc(34*var(--u)) solid transparent;border-bottom:calc(56*var(--u)) solid #ffab2e}
.shapes .c{position:absolute;right:calc(58*var(--u));top:calc(-8*var(--u));width:0;height:0;border-left:calc(17*var(--u)) solid transparent;border-right:calc(17*var(--u)) solid transparent;border-top:calc(24*var(--u)) solid #2fd4c4}
.blab{position:absolute;left:50%;bottom:calc(13*var(--u));transform:translateX(-50%);white-space:nowrap;background:rgba(255,255,255,.82);border-radius:99px;padding:calc(4*var(--u)) calc(12*var(--u));font-size:calc(12*var(--u));font-weight:600;color:#8a8f9e;font-variant-numeric:tabular-nums}
.blab b{color:#1d1d1f}
.blab i{display:inline-block;width:calc(7*var(--u));height:calc(7*var(--u));border-radius:50%;background:#0a84ff;margin-right:calc(7*var(--u))}
.slider{position:absolute;left:50%;top:calc(272*var(--u));transform:translateX(-50%);width:calc(378*var(--u));height:calc(50*var(--u));border-radius:99px;background:#fff;box-shadow:0 calc(11*var(--u)) calc(28*var(--u)) rgba(35,45,80,.13);display:flex;align-items:center;gap:calc(15*var(--u));padding:0 calc(20*var(--u))}
.slider span{font-size:calc(12*var(--u));color:#8a8f9e;font-weight:600;font-variant-numeric:tabular-nums}
.slider input{flex:1;-webkit-appearance:none;appearance:none;height:calc(6*var(--u));border-radius:99px;background:rgba(140,148,170,.25);outline:none;cursor:pointer}
.slider input::-webkit-slider-thumb{-webkit-appearance:none;width:calc(27*var(--u));height:calc(27*var(--u));border-radius:50%;background:radial-gradient(circle,#0a84ff 0 22%,#fff 30%);border:1px solid rgba(140,148,170,.25);box-shadow:0 calc(4*var(--u)) calc(14*var(--u)) rgba(35,45,80,.22);cursor:grab}
.slider input::-moz-range-thumb{width:calc(27*var(--u));height:calc(27*var(--u));border-radius:50%;background:radial-gradient(circle,#0a84ff 0 22%,#fff 30%);border:1px solid rgba(140,148,170,.25);box-shadow:0 calc(4*var(--u)) calc(14*var(--u)) rgba(35,45,80,.22);cursor:grab}
</style><div class="stage"><div class="cardL"><i></i></div>
<div class="cardR"><div class="shapes"><i class="g"></i><i class="t"></i><i class="c"></i></div><div class="blab"><i></i>Blur · <b>0px</b></div></div>
<div class="slider"><span>0px</span><input type="range" min="0" max="24" value="0"><span>24px</span></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const shapes=q('.shapes'),range=q('input'),num=q('.blab b'),cardR=q('.cardR');
const apply=v=>{const u=q('.stage').clientWidth/680;
 shapes.style.filter=v?'blur('+(v*u)+'px) saturate(1.25)':'none';
 cardR.style.backdropFilter=v?'blur('+(v*u)+'px)':'none';
 range.style.background='linear-gradient(90deg,#0a84ff '+(v/24*100)+'%,rgba(140,148,170,.25) '+(v/24*100)+'%)';
 num.textContent=v+'px';};
apply(0);
this.on(range,'input',()=>{const v=+range.value;apply(v);
 this.emit({value:v,label:'blur '+v+'px'});});

    }
  }
  customElements.define(tag,El);
})();
