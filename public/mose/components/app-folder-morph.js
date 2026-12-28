(() => {
  const tag='motion-app-folder-morph';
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
.folder2{position:absolute;left:50%;top:calc(196*var(--u));transform:translate(-50%,-50%);display:grid;grid-template-columns:repeat(2,calc(64*var(--u)));gap:calc(14*var(--u));padding:calc(20*var(--u));border-radius:calc(34*var(--u));background:rgba(255,255,255,.55);backdrop-filter:blur(16px);box-shadow:0 calc(24*var(--u)) calc(50*var(--u)) rgba(35,45,80,.2);cursor:pointer;transition:all .6s cubic-bezier(.3,1.3,.4,1)}
.folder2.open{grid-template-columns:repeat(3,calc(64*var(--u)))}
.fapp{width:calc(64*var(--u));height:calc(64*var(--u));border-radius:calc(16*var(--u));display:grid;place-items:center;color:#fff;font-size:calc(26*var(--u));transition:all .55s cubic-bezier(.3,1.4,.4,1)}
.folder2:not(.open) .fapp:nth-child(n+5){width:0;height:0;opacity:0;transform:scale(.3)}
.tip{position:absolute;left:50%;bottom:calc(40*var(--u));transform:translateX(-50%)}</style><div class="stage"><div class="folder2"></div><div class="lab tip">Tap the folder</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const apps=[['✉','#0a84ff'],['♪','#fa2d48'],['◎','#34c759'],['✦','#af52de'],['⌂','#ff9500'],['⚙','#5e5ce6'],['☁','#5ac8fa'],['♥','#ff2d55'],['★','#ffd60a']];
const box=q('.folder2');
apps.forEach(([g,c])=>{const d=document.createElement('div');d.className='fapp';
 d.textContent=g;d.style.background=`linear-gradient(150deg,${c},${c}bb)`;box.appendChild(d);});
this.on(box,'click',()=>{box.classList.toggle('open');
 this.emit({value:box.classList.contains('open')?'3x3':'2x2',label:'folder'});});

    }
  }
  customElements.define(tag,El);
})();
