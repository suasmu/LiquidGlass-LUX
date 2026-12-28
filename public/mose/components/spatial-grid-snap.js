(() => {
  const tag='motion-spatial-grid-snap';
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
.grid{position:absolute;left:50%;top:calc(44*var(--u));transform:translateX(-50%);width:calc(448*var(--u));height:calc(280*var(--u));border-radius:calc(22*var(--u));background:rgba(255,255,255,.65);background-image:linear-gradient(rgba(90,100,130,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(90,100,130,.16) 1px,transparent 1px);background-size:calc(56*var(--u)) calc(56*var(--u));box-shadow:inset 0 0 0 1px rgba(90,100,130,.14)}
.tile{position:absolute;width:calc(104*var(--u));height:calc(104*var(--u));border-radius:calc(24*var(--u));background:linear-gradient(145deg,#6fc3ff,#0a84ff);color:#fff;display:grid;place-items:center;font-size:calc(40*var(--u));box-shadow:0 calc(18*var(--u)) calc(36*var(--u)) rgba(10,110,255,.4);cursor:grab;touch-action:none;z-index:2;transition:box-shadow .2s}
.tile.drag{cursor:grabbing;box-shadow:0 calc(30*var(--u)) calc(54*var(--u)) rgba(10,110,255,.5)}
.ghost{position:absolute;width:calc(104*var(--u));height:calc(104*var(--u));border-radius:calc(24*var(--u));border:calc(2.5*var(--u)) dashed rgba(10,132,255,.55);background:rgba(10,132,255,.08);opacity:0;transition:opacity .2s}
.tip{position:absolute;left:50%;bottom:calc(28*var(--u));transform:translateX(-50%)}</style><div class="stage"><div class="grid"><div class="tile">✦</div><div class="ghost"></div></div><div class="lab tip">Drag the tile — it snaps to the grid</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const grid=q('.grid'),tile=q('.tile'),ghost=q('.ghost');let cell=[1,1];
const place=(el,c)=>{const u=grid.clientWidth/448;el.style.left=(c[0]*56+4)*u+'px';el.style.top=(c[1]*56+4)*u+'px';};
place(tile,cell);place(ghost,cell);
this.on(tile,'pointerdown',e=>{tile.setPointerCapture(e.pointerId);tile.classList.add('drag');ghost.style.opacity=1;
 tile.style.transition='none';const u=grid.clientWidth/448,r=grid.getBoundingClientRect();
 const mv=ev=>{const x=(ev.clientX-r.left)/u-52,y=(ev.clientY-r.top)/u-52;
  tile.style.left=x+'px';tile.style.top=y+'px';
  cell=[Math.max(0,Math.min(6,Math.round((x-4)/56))),Math.max(0,Math.min(3,Math.round((y-4)/56)))];
  place(ghost,cell);};
 const up=()=>{tile.removeEventListener('pointermove',mv);tile.removeEventListener('pointerup',up);
  tile.classList.remove('drag');ghost.style.opacity=0;
  tile.style.transition='all .45s cubic-bezier(.3,1.5,.4,1)';place(tile,cell);
  this.emit({value:cell.join(','),label:'cell '+cell.join('×')});};
 tile.addEventListener('pointermove',mv);tile.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
