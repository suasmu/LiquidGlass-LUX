(() => {
  const tag='motion-quick-share-sheet';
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
.bg2{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.sheet{position:absolute;left:50%;bottom:calc(26*var(--u));transform:translateX(-50%);width:calc(470*var(--u));border-radius:calc(28*var(--u));background:rgba(255,255,255,.88);backdrop-filter:blur(20px);padding:calc(14*var(--u)) calc(24*var(--u)) calc(22*var(--u));box-shadow:0 calc(26*var(--u)) calc(54*var(--u)) rgba(30,35,70,.35);transition:transform .55s cubic-bezier(.3,1.3,.4,1)}
.sheet.closed{transform:translateX(-50%) translateY(calc(240*var(--u)))}
.grab{width:calc(52*var(--u));height:calc(6*var(--u));border-radius:99px;background:#c9cedb;margin:0 auto calc(18*var(--u));cursor:pointer}
.people{display:flex;gap:calc(18*var(--u));justify-content:center}
.person{display:grid;justify-items:center;gap:calc(7*var(--u));border:0;background:none;font:inherit;font-size:calc(13*var(--u));font-weight:600;cursor:pointer}
.person i{width:calc(58*var(--u));height:calc(58*var(--u));border-radius:50%;display:grid;place-items:center;color:#fff;font-style:normal;font-size:calc(21*var(--u));font-weight:750;transition:transform .3s cubic-bezier(.3,1.6,.4,1)}
.person:hover i{transform:scale(1.14)}
.rows{display:grid;gap:calc(2*var(--u));margin-top:calc(18*var(--u));background:rgba(255,255,255,.7);border-radius:calc(18*var(--u));overflow:hidden}
.rows button{border:0;background:none;font:inherit;font-weight:600;text-align:left;padding:calc(14*var(--u)) calc(18*var(--u));cursor:pointer}
.rows button:active{background:#eef2ff}</style><div class="stage"><img class="bg2" src="/mose/media/pink.webp" alt="">
<div class="sheet"><div class="grab"></div><div class="people"></div>
<div class="rows"><button>Copy Link</button><button>Save Image</button><button>Print</button></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const people=[['Mia','#ff9500'],['Leo','#0a84ff'],['Ava','#af52de'],['Noah','#34c759']];
const box=q('.people'),sheet=q('.sheet');
people.forEach(([n,c])=>{const b=document.createElement('button');b.className='person';
 b.innerHTML=`<i style="background:${c}">${n[0]}</i>${n}`;box.appendChild(b);
 this.on(b,'click',()=>{b.querySelector('i').textContent='✓';
  this.emit({value:n,label:'share'});});});
qa('.rows button').forEach(b=>this.on(b,'click',()=>this.emit({value:b.textContent,label:'share'})));
this.on(q('.grab'),'click',()=>{sheet.classList.toggle('closed');
 setTimeout(()=>sheet.classList.remove('closed'),900);});

    }
  }
  customElements.define(tag,El);
})();
