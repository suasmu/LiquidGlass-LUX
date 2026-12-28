(() => {
  const tag='motion-specular-trackpad';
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

.orbit{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(272*var(--u));height:calc(272*var(--u));border-radius:50%;border:calc(1.2*var(--u)) solid rgba(140,148,170,.3)}
.orbit i{position:absolute;left:50%;top:50%;width:calc(1.4*var(--u));height:calc(11*var(--u));background:rgba(140,148,170,.5);transform-origin:50% 0}
.card2{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(174*var(--u));height:calc(174*var(--u));border-radius:calc(26*var(--u));background:linear-gradient(140deg,#fff,#f4f6fa);box-shadow:0 calc(20*var(--u)) calc(44*var(--u)) rgba(35,45,80,.15),inset 0 1px 0 #fff;overflow:hidden}
.glare{position:absolute;width:calc(170*var(--u));height:calc(170*var(--u));border-radius:50%;background:radial-gradient(circle,rgba(255,220,130,.32),rgba(255,220,130,0) 68%);transform:translate(-50%,-50%);pointer-events:none}
.core{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);width:calc(42*var(--u));height:calc(42*var(--u));border-radius:50%;border:calc(1.5*var(--u)) solid rgba(150,158,180,.35);background:radial-gradient(circle at 36% 30%,#fff,#e6ebf3 78%)}
.core i{position:absolute;inset:calc(-2*var(--u));border-radius:50%;border:calc(3*var(--u)) solid transparent;border-top-color:#ffb340}
.lab2{position:absolute;left:50%;bottom:calc(20*var(--u));transform:translateX(-50%);white-space:nowrap;border:calc(1.2*var(--u)) solid rgba(150,158,180,.3);border-radius:99px;padding:calc(5*var(--u)) calc(13*var(--u));font-size:calc(11.5*var(--u));font-weight:650;color:#1d1d1f;font-variant-numeric:tabular-nums;background:rgba(255,255,255,.7)}
.lab2 span{color:#8a8f9e;font-weight:550}
.sun{position:absolute;width:calc(31*var(--u));height:calc(31*var(--u));border-radius:50%;border:calc(1.5*var(--u)) solid rgba(255,205,80,.7);background:radial-gradient(circle at 40% 36%,#fffef4,#ffedb0 55%,#ffd94d);box-shadow:0 0 calc(52*var(--u)) calc(14*var(--u)) rgba(255,205,80,.5),0 calc(6*var(--u)) calc(16*var(--u)) rgba(200,140,20,.3);cursor:grab;touch-action:none;transform:translate(-50%,-50%);z-index:3;display:grid;place-items:center;padding:0}
.sun svg{width:calc(17*var(--u));height:calc(17*var(--u));stroke:#c98a00;stroke-width:2;fill:none;stroke-linecap:round}
.sun:active{cursor:grabbing}
</style><div class="stage"><div class="orbit"></div><div class="card2"><div class="glare"></div><div class="core"><i></i></div><div class="lab2"><b>135°</b> <span>· Fill Light</span></div></div>
<button class="sun" aria-label="light"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2"/></svg></button></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const stage=q('.stage'),sun=q('.sun'),glare=q('.glare'),deg=q('.lab2 b'),kind=q('.lab2 span'),arc=q('.core i'),card=q('.card2'),orbit=q('.orbit');
for(let k=0;k<8;k++){const t=document.createElement('i');
 t.style.transform='translate(-50%,0) rotate('+(k*45)+'deg) translateY(calc(-141*var(--u)))';
 orbit.appendChild(t);}
let phi=-45;
const set=p=>{phi=p;const u=stage.clientWidth/680,R=136,rad=p*Math.PI/180;
 sun.style.left=(340+R*Math.cos(rad))*u+'px';sun.style.top=(200+R*Math.sin(rad))*u+'px';
 glare.style.left=(80+52*Math.cos(rad))*u+'px';glare.style.top=(64+52*Math.sin(rad))*u+'px';
 arc.style.transform='rotate('+(p+90)+'deg)';
 card.style.boxShadow=(-14*Math.cos(rad)*u)+'px '+(20-10*Math.sin(rad))*u+'px '+(44*u)+'px rgba(35,45,80,.15),inset 0 1px 0 #fff';
 const d=Math.round(((p+180)%360+360)%360);
 deg.textContent=d+'°';
 kind.textContent='· '+(d<68?'Key Light':d<113?'Top Light':d<158?'Fill Light':d<248?'Rim Light':'Underlight');};
set(-45);
this.on(sun,'pointerdown',e=>{sun.setPointerCapture(e.pointerId);
 const r=stage.getBoundingClientRect();
 const mv=ev=>{const x=(ev.clientX-r.left)/r.width*680-340,y=(ev.clientY-r.top)/r.height*400-200;
  set(Math.atan2(y,x)*180/Math.PI);};
 const up=()=>{sun.removeEventListener('pointermove',mv);sun.removeEventListener('pointerup',up);
  this.emit({value:parseInt(deg.textContent),label:deg.textContent+' '+kind.textContent});};
 sun.addEventListener('pointermove',mv);sun.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
