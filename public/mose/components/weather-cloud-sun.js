(() => {
  const tag='motion-weather-cloud-sun';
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
.stage.sky{background:linear-gradient(180deg,#8fb6d9,#d7e6f2);transition:background 1s}
.stage.sky.clear{background:linear-gradient(180deg,#3d9be9,#bfe6ff)}
.sun2{position:absolute;left:50%;top:calc(150*var(--u));width:calc(120*var(--u));height:calc(120*var(--u));transform:translate(-50%,-50%) scale(.55);border-radius:50%;background:radial-gradient(circle,#fff3b0,#ffb340 68%);box-shadow:0 0 calc(70*var(--u)) rgba(255,190,60,.85);transition:transform 1.1s cubic-bezier(.3,1.35,.4,1)}
.stage.clear .sun2{transform:translate(-50%,-50%) scale(1.25)}
.cloud{position:absolute;left:50%;top:calc(168*var(--u));transform:translate(-50%,-50%);transition:all 1.1s cubic-bezier(.3,1.2,.4,1)}
.cloud i{position:absolute;background:rgba(255,255,255,.96);border-radius:50%}
.cloud i:nth-child(1){width:calc(150*var(--u));height:calc(86*var(--u));left:calc(-75*var(--u));top:calc(-30*var(--u));border-radius:99px}
.cloud i:nth-child(2){width:calc(96*var(--u));height:calc(96*var(--u));left:calc(-70*var(--u));top:calc(-72*var(--u))}
.cloud i:nth-child(3){width:calc(76*var(--u));height:calc(76*var(--u));left:calc(2*var(--u));top:calc(-58*var(--u))}
.stage.clear .cloud{transform:translate(calc(-50% + 190*var(--u)),-50%) scale(.55);opacity:.55}
.temp{position:absolute;left:50%;bottom:calc(104*var(--u));transform:translateX(-50%);font-size:calc(46*var(--u));font-weight:780;color:#173a5e;text-align:center}
.temp span{display:block;font-size:calc(15*var(--u));font-weight:650;opacity:.7}
.toggle2{position:absolute;left:50%;bottom:calc(36*var(--u));transform:translateX(-50%)}.toggle2:active{transform:translateX(-50%) scale(.95)}</style><div class="stage sky"><div class="sun2"></div><div class="cloud"><i></i><i></i><i></i></div>
<div class="temp">18°<span>Cloudy</span></div><button class="btn toggle2">Clear sky</button></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const stage=q('.stage'),temp=q('.temp'),btn=q('.toggle2');let clear=false;
this.on(btn,'click',()=>{clear=!clear;stage.classList.toggle('clear',clear);
 temp.innerHTML=clear?'26°<span>Sunny</span>':'18°<span>Cloudy</span>';
 btn.textContent=clear?'Bring clouds':'Clear sky';
 this.emit({value:clear?'sunny':'cloudy',label:'weather'});});

    }
  }
  customElements.define(tag,El);
})();
