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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#18191e;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
.seg{display:flex;background:rgba(150,155,175,.22);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(15*var(--u));font-weight:550;color:#5a5f6e;padding:calc(9*var(--u)) calc(21*var(--u));border-radius:99px;cursor:pointer;transition:all .35s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.18)}

.cardL{position:absolute;left:calc(178*var(--u));top:calc(98*var(--u));width:calc(218*var(--u));height:calc(152*var(--u));border-radius:calc(22*var(--u));background:#fff;box-shadow:0 calc(18*var(--u)) calc(42*var(--u)) rgba(35,45,80,.14);overflow:hidden}
.cardL i{position:absolute;left:calc(58*var(--u));top:calc(24*var(--u));width:calc(106*var(--u));height:calc(106*var(--u));border-radius:50%;background:radial-gradient(circle at 36% 32%,#4db2ff,#0a6cff 70%)}
.cardR{position:absolute;left:calc(312*var(--u));top:calc(84*var(--u));width:calc(228*var(--u));height:calc(158*var(--u));border-radius:calc(22*var(--u));background:rgba(255,255,255,.62);backdrop-filter:blur(calc(13*var(--u)));box-shadow:0 calc(22*var(--u)) calc(48*var(--u)) rgba(35,45,80,.18),inset 0 1px 0 #fff;overflow:hidden}
.shapes{position:absolute;inset:0;filter:blur(calc(13*var(--u))) saturate(1.25)}
.shapes .g{position:absolute;left:calc(-16*var(--u));top:calc(16*var(--u));width:calc(168*var(--u));height:calc(42*var(--u));border-radius:99px;background:linear-gradient(90deg,#2fe07a,#7be495);transform:rotate(-14deg)}
.shapes .t{position:absolute;right:calc(34*var(--u));bottom:calc(30*var(--u));width:0;height:0;border-left:calc(38*var(--u)) solid transparent;border-right:calc(38*var(--u)) solid transparent;border-bottom:calc(64*var(--u)) solid #ffc93d}
.blab{position:absolute;left:0;right:0;bottom:calc(15*var(--u));text-align:center;font-size:calc(14*var(--u));font-weight:600;color:#3c4152;font-variant-numeric:tabular-nums}
.blab i{display:inline-block;width:calc(8*var(--u));height:calc(8*var(--u));border-radius:50%;background:#0a84ff;margin-right:calc(8*var(--u))}
.slider{position:absolute;left:50%;top:calc(284*var(--u));transform:translateX(-50%);width:calc(394*var(--u));height:calc(54*var(--u));border-radius:99px;background:#fff;box-shadow:0 calc(12*var(--u)) calc(30*var(--u)) rgba(35,45,80,.14);display:flex;align-items:center;gap:calc(16*var(--u));padding:0 calc(22*var(--u))}
.slider span{font-size:calc(13*var(--u));color:#8a8f9e;font-weight:600;font-variant-numeric:tabular-nums}
.slider input{flex:1;-webkit-appearance:none;appearance:none;height:calc(7*var(--u));border-radius:99px;background:linear-gradient(90deg,#0a84ff 54%,rgba(140,148,170,.25) 54%);outline:none;cursor:pointer}
.slider input::-webkit-slider-thumb{-webkit-appearance:none;width:calc(30*var(--u));height:calc(30*var(--u));border-radius:50%;background:radial-gradient(circle at 38% 34%,#fff,#dff2ff);border:calc(1.5*var(--u)) solid rgba(10,132,255,.35);box-shadow:0 calc(5*var(--u)) calc(16*var(--u)) rgba(10,110,255,.35);cursor:grab}
.slider input::-moz-range-thumb{width:calc(30*var(--u));height:calc(30*var(--u));border-radius:50%;background:#fff;border:calc(1.5*var(--u)) solid rgba(10,132,255,.35);box-shadow:0 calc(5*var(--u)) calc(16*var(--u)) rgba(10,110,255,.35);cursor:grab}
</style><div class="stage"><div class="cardL"><i></i></div>
<div class="cardR"><div class="shapes"><i class="g"></i><i class="t"></i></div><div class="blab"><i></i>Blur · <b>13px</b></div></div>
<div class="slider"><span>0px</span><input type="range" min="0" max="24" value="13"><span>24px</span></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const shapes=q('.shapes'),range=q('input'),num=q('.blab b'),cardR=q('.cardR');
// applied blur is exactly the labelled value (scaled by --u like everything else)
const apply=v=>{const u=q('.stage').clientWidth/680;
 if(u>0){shapes.style.filter='blur('+(v*u)+'px) saturate(1.25)';
 cardR.style.backdropFilter='blur('+(v*u)+'px)';} // else CSS calc(13*var(--u)) already matches
 range.style.background='linear-gradient(90deg,#0a84ff '+(v/24*100)+'%,rgba(140,148,170,.25) '+(v/24*100)+'%)';
 num.textContent=v+'px';};
apply(+range.value);
this.on(range,'input',()=>{const v=+range.value;apply(v);
 this.emit({value:v,label:'blur '+v+'px'});});

    }
  }
  customElements.define(tag,El);
})();
