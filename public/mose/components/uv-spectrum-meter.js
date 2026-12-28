(() => {
  const tag='motion-uv-spectrum-meter';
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
.card4{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(470*var(--u));padding:calc(30*var(--u)) calc(34*var(--u));border-radius:calc(28*var(--u));background:rgba(255,255,255,.9);box-shadow:0 calc(22*var(--u)) calc(48*var(--u)) rgba(35,45,80,.16)}
.big small{font-size:calc(19*var(--u));color:#ff9500;margin-left:calc(12*var(--u))}
.spec{position:relative;height:calc(16*var(--u));border-radius:99px;background:linear-gradient(90deg,#34c759,#ffd60a 35%,#ff9500 58%,#ff3b30 80%,#af52de);margin:calc(22*var(--u)) 0 calc(20*var(--u))}
.marker{position:absolute;top:50%;width:calc(28*var(--u));height:calc(28*var(--u));border-radius:50%;background:#fff;border:calc(3*var(--u)) solid rgba(0,0,0,.12);transform:translate(-50%,-50%);box-shadow:0 4px 14px rgba(0,0,0,.22);transition:left .25s}
.scale{display:flex;justify-content:space-between;color:#7a7f8e;font-size:calc(12*var(--u));font-weight:600;margin-top:calc(9*var(--u))}</style><div class="stage"><div class="card4"><div class="lab">UV INDEX</div><div class="big"><span class="num">6</span><small class="lvl">High</small></div>
<div class="spec"><div class="marker"></div></div><input type="range" min="0" max="11" value="6">
<div class="scale"><span>0</span><span>3</span><span>6</span><span>8</span><span>11+</span></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const range=q('input'),num=q('.num'),lvl=q('.lvl'),marker=q('.marker');
const levels=[[2,'Low','#34c759'],[5,'Moderate','#e6b800'],[7,'High','#ff9500'],[10,'Very High','#ff3b30'],[99,'Extreme','#af52de']];
const set=()=>{const v=+range.value;num.textContent=v;marker.style.left=(v/11*100)+'%';
 const l=levels.find(x=>v<=x[0]);lvl.textContent=l[1];lvl.style.color=l[2];};
set();this.on(range,'input',()=>{set();this.emit({value:+range.value,label:lvl.textContent});});

    }
  }
  customElements.define(tag,El);
})();
