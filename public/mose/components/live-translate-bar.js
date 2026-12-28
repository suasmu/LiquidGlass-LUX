(() => {
  const tag='motion-live-translate-bar';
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
.card2{position:absolute;left:50%;top:calc(64*var(--u));transform:translateX(-50%);width:calc(470*var(--u));padding:calc(26*var(--u)) calc(30*var(--u));border-radius:calc(26*var(--u));background:rgba(255,255,255,.9);box-shadow:0 calc(22*var(--u)) calc(48*var(--u)) rgba(35,45,80,.16)}
.langs{display:flex;align-items:center;gap:calc(16*var(--u));font-size:calc(15*var(--u))}
.swap{margin-left:auto;width:calc(40*var(--u));height:calc(40*var(--u));border-radius:50%;border:0;background:#eef2ff;color:#0a6cff;font-size:calc(18*var(--u));cursor:pointer;transition:transform .45s cubic-bezier(.3,1.5,.4,1)}
.swap:active{transform:rotate(180deg)}
.src{font-size:calc(24*var(--u));font-weight:650;margin:calc(22*var(--u)) 0 calc(8*var(--u))}
.dst{font-size:calc(24*var(--u));font-weight:650;color:#0a6cff;margin:0}
.bar{position:absolute;left:50%;bottom:calc(44*var(--u));transform:translateX(-50%)}</style><div class="stage"><div class="card2"><div class="langs"><b class="from">English</b><button class="swap">⇄</button><b class="to">中文</b></div>
<p class="src">Where is the nearest station?</p><p class="dst">最近的车站在哪里？</p></div>
<div class="seg bar"><button data-i="0" class="on">Station</button><button data-i="1">Coffee</button><button data-i="2">Thanks</button></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const pairs=[['Where is the nearest station?','最近的车站在哪里？'],['One coffee, please.','请给我一杯咖啡。'],['Thank you so much!','非常感谢你！']];
let idx=0,flipped=false;const src=q('.src'),dst=q('.dst');
const render=()=>{src.textContent=flipped?pairs[idx][1]:pairs[idx][0];
 dst.textContent=flipped?pairs[idx][0]:pairs[idx][1];
 q('.from').textContent=flipped?'中文':'English';q('.to').textContent=flipped?'English':'中文';};
qa('.bar button').forEach(b=>this.on(b,'click',()=>{idx=+b.dataset.i;
 qa('.bar button').forEach(x=>x.classList.toggle('on',x===b));render();
 this.emit({value:idx,label:b.textContent});}));
this.on(q('.swap'),'click',()=>{flipped=!flipped;render();this.emit({value:flipped?'zh-en':'en-zh',label:'swap'});});

    }
  }
  customElements.define(tag,El);
})();
