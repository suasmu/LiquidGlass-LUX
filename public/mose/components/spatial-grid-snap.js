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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
.seg{display:flex;background:rgba(150,155,175,.22);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(15*var(--u));font-weight:550;color:#5a5f6e;padding:calc(9*var(--u)) calc(21*var(--u));border-radius:99px;cursor:pointer;transition:all .35s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.18)}

.pad{position:absolute;left:50%;top:calc(64*var(--u));transform:translateX(-50%);width:calc(362*var(--u));height:calc(218*var(--u));border-radius:calc(24*var(--u));background:#fff;background-image:radial-gradient(rgba(120,130,155,.32) calc(1.8*var(--u)),transparent calc(2.2*var(--u)));background-size:calc(48*var(--u)) calc(42*var(--u));background-position:center;box-shadow:0 calc(18*var(--u)) calc(42*var(--u)) rgba(35,45,80,.14),inset 0 1px 0 #fff}
.axis{position:absolute;background:rgba(10,132,255,.75);pointer-events:none;transition:left .45s cubic-bezier(.3,1.4,.4,1),top .45s cubic-bezier(.3,1.4,.4,1)}
.axv{top:calc(12*var(--u));bottom:calc(12*var(--u));width:calc(2*var(--u));left:50%}
.axh{left:calc(12*var(--u));right:calc(12*var(--u));height:calc(2*var(--u));top:50%}
.tile{position:absolute;left:50%;top:50%;width:calc(80*var(--u));height:calc(80*var(--u));transform:translate(-50%,-50%);border-radius:calc(20*var(--u));background:linear-gradient(145deg,rgba(255,255,255,.88),rgba(190,228,255,.55));backdrop-filter:blur(8px);border:calc(1.5*var(--u)) solid rgba(110,190,255,.85);box-shadow:0 calc(16*var(--u)) calc(34*var(--u)) rgba(10,110,255,.28),inset 0 1px 0 #fff;cursor:grab;touch-action:none;transition:left .45s cubic-bezier(.3,1.5,.4,1),top .45s cubic-bezier(.3,1.5,.4,1);z-index:2}
.tile:before,.tile:after{content:'';position:absolute;background:rgba(10,132,255,.5)}
.tile:before{left:50%;top:calc(8*var(--u));bottom:calc(8*var(--u));width:calc(1.6*var(--u))}
.tile:after{top:50%;left:calc(8*var(--u));right:calc(8*var(--u));height:calc(1.6*var(--u))}
.tile i{position:absolute;left:50%;top:50%;width:calc(11*var(--u));height:calc(11*var(--u));transform:translate(-50%,-50%);border-radius:50%;background:#0a84ff;box-shadow:0 0 0 calc(4*var(--u)) rgba(10,132,255,.22)}
.tile.drag{cursor:grabbing;transition:none}
.coord{position:absolute;left:50%;top:calc(304*var(--u));transform:translateX(-50%);background:#fff;border-radius:99px;padding:calc(9*var(--u)) calc(22*var(--u));font-size:calc(15*var(--u));font-weight:650;box-shadow:0 calc(10*var(--u)) calc(26*var(--u)) rgba(35,45,80,.15);font-variant-numeric:tabular-nums}
.coord i{display:inline-block;width:calc(8*var(--u));height:calc(8*var(--u));border-radius:50%;background:#0a84ff;margin-right:calc(9*var(--u))}
</style><div class="stage"><div class="pad"><i class="axis axv"></i><i class="axis axh"></i><div class="tile"><i></i></div></div>
<div class="coord"><i></i><span>X 3 · Y 2</span></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const pad=q('.pad'),tile=q('.tile'),axv=q('.axv'),axh=q('.axh'),lab=q('.coord span');
let cell=[3,2];
const place=()=>{const x=50+(cell[0]-3)*13.26,y=50+(cell[1]-2)*19.27;
 tile.style.left=x+'%';tile.style.top=y+'%';axv.style.left=x+'%';axh.style.top=y+'%';
 lab.textContent='X '+cell[0]+' · Y '+cell[1];};
place();
this.on(tile,'pointerdown',e=>{tile.setPointerCapture(e.pointerId);tile.classList.add('drag');
 const r=pad.getBoundingClientRect();
 const mv=ev=>{const px=(ev.clientX-r.left)/r.width*100,py=(ev.clientY-r.top)/r.height*100;
  tile.style.left=px+'%';tile.style.top=py+'%';
  cell=[Math.max(0,Math.min(6,Math.round(3+(px-50)/13.26))),
        Math.max(0,Math.min(4,Math.round(2+(py-50)/19.27)))];
  axv.style.left=(50+(cell[0]-3)*13.26)+'%';axh.style.top=(50+(cell[1]-2)*19.27)+'%';
  lab.textContent='X '+cell[0]+' · Y '+cell[1];};
 const up=()=>{tile.removeEventListener('pointermove',mv);tile.removeEventListener('pointerup',up);
  tile.classList.remove('drag');place();
  this.emit({value:cell.join(','),label:'X '+cell[0]+' · Y '+cell[1]});};
 tile.addEventListener('pointermove',mv);tile.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
