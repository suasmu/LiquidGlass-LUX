(() => {
  const tag='motion-variable-font-scrubber';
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

.card2{position:absolute;left:50%;top:calc(72*var(--u));transform:translateX(-50%);width:calc(388*var(--u));height:calc(152*var(--u));border-radius:calc(24*var(--u));background:#fff;box-shadow:0 calc(20*var(--u)) calc(46*var(--u)) rgba(35,45,80,.15),inset 0 1px 0 #fff;display:grid;place-content:center;text-align:center;cursor:ew-resize;touch-action:none}
.aa{font-size:calc(74*var(--u));font-weight:300;line-height:1;letter-spacing:-.02em;transition:font-weight .25s}
.meta{margin-top:calc(14*var(--u));font-size:calc(15*var(--u));color:#7a7f8e;font-weight:550;font-variant-numeric:tabular-nums}
.meta i{display:inline-block;width:calc(8*var(--u));height:calc(8*var(--u));border-radius:50%;background:#0a84ff;margin-right:calc(8*var(--u))}
.bar{position:absolute;left:50%;top:calc(252*var(--u));transform:translateX(-50%);width:calc(388*var(--u));justify-content:space-between;background:rgba(150,155,175,.16)}
.bar button{flex:1;padding:calc(10*var(--u)) 0}
</style><div class="stage"><div class="card2"><div class="aa">Aa</div><div class="meta"><i></i><span>300 · Light</span></div></div>
<div class="seg bar"><button data-w="300" class="on">300</button><button data-w="500">500</button><button data-w="600">600</button><button data-w="800">800</button></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const aa=q('.aa'),meta=q('.meta span'),card=q('.card2');
const names={300:'Light',500:'Medium',600:'SemiBold',800:'ExtraBold'};
let weight=300;
const set=w=>{weight=w;aa.style.fontWeight=w;
 aa.style.fontVariationSettings="'wght' "+w;
 meta.textContent=w+' · '+(names[w]||'Custom');
 qa('.bar button').forEach(x=>x.classList.toggle('on',+x.dataset.w===w));};
qa('.bar button').forEach(b=>this.on(b,'click',()=>{set(+b.dataset.w);
 this.emit({value:weight,label:names[weight]});}));
this.on(card,'pointerdown',e=>{card.setPointerCapture(e.pointerId);
 const sx=e.clientX,sw=weight,u=q('.stage').clientWidth/680;
 const mv=ev=>{const w=Math.round(Math.max(300,Math.min(800,sw+(ev.clientX-sx)/u*2.2))/10)*10;set(w);};
 const up=()=>{card.removeEventListener('pointermove',mv);card.removeEventListener('pointerup',up);
  const snap=[300,500,600,800].reduce((a,b)=>Math.abs(b-weight)<Math.abs(a-weight)?b:a);
  set(snap);this.emit({value:weight,label:names[weight]});};
 card.addEventListener('pointermove',mv);card.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
