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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#1d1d1f;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#ffffff;overflow:hidden;user-select:none}
.seg{position:relative;display:flex;background:rgba(150,155,175,.16);border-radius:99px;padding:calc(4*var(--u))}
.seg .ind{position:absolute;top:calc(4*var(--u));bottom:calc(4*var(--u));background:#fff;border-radius:99px;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.16);transition:left .5s cubic-bezier(.3,1.25,.35,1),width .5s cubic-bezier(.3,1.25,.35,1)}
.seg button{position:relative;z-index:1;border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:550;color:#8a8f9e;padding:calc(9*var(--u)) calc(20*var(--u));border-radius:99px;cursor:pointer;transition:color .3s}

.pad{position:absolute;left:50%;top:calc(54*var(--u));transform:translateX(-50%);width:calc(402*var(--u));height:calc(234*var(--u));border-radius:calc(22*var(--u));background:#fff;background-image:radial-gradient(rgba(120,130,155,.4) calc(1.7*var(--u)),transparent calc(2.1*var(--u)));background-size:calc(68.4*var(--u)) calc(64.8*var(--u));background-position:calc(19*var(--u)) calc(11*var(--u));box-shadow:0 calc(16*var(--u)) calc(38*var(--u)) rgba(35,45,80,.13),inset 0 1px 0 #fff,inset 0 0 0 1px rgba(230,233,240,.8)}
.axis{position:absolute;background:rgba(10,132,255,.8);pointer-events:none;transition:left .4s cubic-bezier(.3,1.4,.4,1),top .4s cubic-bezier(.3,1.4,.4,1)}
.axv{top:calc(10*var(--u));bottom:calc(10*var(--u));width:calc(1.8*var(--u))}
.axh{left:calc(10*var(--u));right:calc(10*var(--u));height:calc(1.8*var(--u))}
.tile{position:absolute;width:calc(52*var(--u));height:calc(52*var(--u));transform:translate(-50%,-50%);border-radius:calc(13*var(--u));background:linear-gradient(145deg,rgba(255,255,255,.92),rgba(190,228,255,.55));border:calc(1.5*var(--u)) solid rgba(110,190,255,.85);box-shadow:0 calc(12*var(--u)) calc(26*var(--u)) rgba(10,110,255,.26),inset 0 1px 0 #fff;cursor:grab;touch-action:none;transition:left .45s cubic-bezier(.3,1.5,.4,1),top .45s cubic-bezier(.3,1.5,.4,1);z-index:2}
.tile:before,.tile:after{content:'';position:absolute;background:rgba(10,132,255,.45)}
.tile:before{left:50%;top:calc(6*var(--u));bottom:calc(6*var(--u));width:calc(1.4*var(--u))}
.tile:after{top:50%;left:calc(6*var(--u));right:calc(6*var(--u));height:calc(1.4*var(--u))}
.tile i{position:absolute;left:50%;top:50%;width:calc(9*var(--u));height:calc(9*var(--u));transform:translate(-50%,-50%);border-radius:50%;background:#0a84ff;box-shadow:0 0 0 calc(3.5*var(--u)) rgba(10,132,255,.2)}
.tile.drag{cursor:grabbing;transition:none}
.coord{position:absolute;left:50%;top:calc(306*var(--u));transform:translateX(-50%);background:#fff;border-radius:99px;padding:calc(7*var(--u)) calc(17*var(--u));font-size:calc(12.5*var(--u));font-weight:650;box-shadow:0 calc(8*var(--u)) calc(20*var(--u)) rgba(35,45,80,.14);font-variant-numeric:tabular-nums}
.coord i{display:inline-block;width:calc(7*var(--u));height:calc(7*var(--u));border-radius:50%;background:#0a84ff;margin-right:calc(8*var(--u))}
</style><div class="stage"><div class="pad"><i class="axis axv"></i><i class="axis axh"></i><div class="tile"><i></i></div></div>
<div class="coord"><i></i><span>X 1 · Y 1</span></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const pad=q('.pad'),tile=q('.tile'),axv=q('.axv'),axh=q('.axh'),lab=q('.coord span');
let cell=[1,1];
const cx=x=>14+(x-1)*18, cy=y=>20+(y-1)*30;
const place=()=>{tile.style.left=cx(cell[0])+'%';tile.style.top=cy(cell[1])+'%';
 tile.style.transform='translate(-50%,-50%)';
 axv.style.left=cx(cell[0])+'%';axh.style.top=cy(cell[1])+'%';
 lab.textContent='X '+cell[0]+' · Y '+cell[1];};
place();
this.on(tile,'pointerdown',e=>{tile.setPointerCapture(e.pointerId);tile.classList.add('drag');
 const r=pad.getBoundingClientRect();let lx=e.clientX;
 const mv=ev=>{const px=(ev.clientX-r.left)/r.width*100,py=(ev.clientY-r.top)/r.height*100;
  tile.style.left=px+'%';tile.style.top=py+'%';
  const rot=Math.max(-14,Math.min(14,(ev.clientX-lx)*.9));lx=ev.clientX;
  tile.style.transform='translate(-50%,-50%) rotate('+rot+'deg) scale(1.06)';
  cell=[Math.max(1,Math.min(5,Math.round(1+(px-14)/18))),
        Math.max(1,Math.min(3,Math.round(1+(py-20)/30)))];
  axv.style.left=cx(cell[0])+'%';axh.style.top=cy(cell[1])+'%';
  lab.textContent='X '+cell[0]+' · Y '+cell[1];};
 const up=()=>{tile.removeEventListener('pointermove',mv);tile.removeEventListener('pointerup',up);
  tile.classList.remove('drag');place();
  this.emit({value:cell.join(','),label:'X '+cell[0]+' · Y '+cell[1]});};
 tile.addEventListener('pointermove',mv);tile.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
