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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#18191e;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
.seg{display:flex;background:rgba(150,155,175,.22);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(15*var(--u));font-weight:550;color:#5a5f6e;padding:calc(9*var(--u)) calc(21*var(--u));border-radius:99px;cursor:pointer;transition:all .35s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.18)}

.orbit{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(292*var(--u));height:calc(292*var(--u));border-radius:50%;border:calc(1.5*var(--u)) solid rgba(140,148,170,.28)}
.orbit:before,.orbit:after{content:'';position:absolute;background:rgba(140,148,170,.45)}
.orbit:before{left:50%;top:calc(-7*var(--u));width:calc(1.6*var(--u));height:calc(14*var(--u))}
.orbit:after{left:50%;bottom:calc(-7*var(--u));width:calc(1.6*var(--u));height:calc(14*var(--u))}
.card2{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(186*var(--u));height:calc(182*var(--u));border-radius:calc(28*var(--u));background:linear-gradient(140deg,#fff,#f2f4f9);box-shadow:0 calc(22*var(--u)) calc(48*var(--u)) rgba(35,45,80,.17),inset 0 1px 0 #fff;overflow:hidden}
.glare{position:absolute;width:calc(190*var(--u));height:calc(190*var(--u));border-radius:50%;background:radial-gradient(circle,rgba(255,214,120,.34),rgba(255,214,120,0) 68%);transform:translate(-50%,-50%);pointer-events:none}
.core{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);width:calc(46*var(--u));height:calc(46*var(--u));border-radius:50%;border:calc(2*var(--u)) solid rgba(150,158,180,.4);background:radial-gradient(circle at 35% 30%,#fff,#e8ecf4)}
.core i{position:absolute;inset:calc(-2*var(--u));border-radius:50%;border:calc(3*var(--u)) solid transparent;border-top-color:#ffb340;transform:rotate(-38deg)}
.lab2{position:absolute;left:0;right:0;bottom:calc(26*var(--u));text-align:center;font-size:calc(15*var(--u));font-weight:600;color:#3c4152;font-variant-numeric:tabular-nums}
.lab2 span{color:#8a8f9e;font-weight:550}
.sun{position:absolute;width:calc(44*var(--u));height:calc(44*var(--u));border-radius:50%;border:0;background:radial-gradient(circle at 38% 34%,#fff6cf,#ffd94d 58%,#ffb340);box-shadow:0 0 calc(34*var(--u)) rgba(255,190,60,.75),0 calc(8*var(--u)) calc(20*var(--u)) rgba(200,140,20,.35);cursor:grab;touch-action:none;transform:translate(-50%,-50%);z-index:3;display:grid;place-items:center;padding:0}
.sun svg{width:calc(24*var(--u));height:calc(24*var(--u));stroke:#a86e00;stroke-width:2;fill:none;stroke-linecap:round}
.sun:active{cursor:grabbing}
</style><div class="stage"><div class="orbit"></div><div class="card2"><div class="glare"></div><div class="core"><i></i></div><div class="lab2"><b>45°</b> <span>· Key Light</span></div></div>
<button class="sun" aria-label="light"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2"/></svg></button></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const stage=q('.stage'),sun=q('.sun'),glare=q('.glare'),deg=q('.lab2 b'),kind=q('.lab2 span');
let theta=-135;
const set=th=>{theta=th;const u=stage.clientWidth/680,R=146;
 const x=340+R*Math.cos(th*Math.PI/180),y=200+R*Math.sin(th*Math.PI/180);
 sun.style.left=x*u+'px';sun.style.top=y*u+'px';
 const gx=93+58*Math.cos(th*Math.PI/180),gy=76+58*Math.sin(th*Math.PI/180);
 glare.style.left=gx*u+'px';glare.style.top=gy*u+'px';
 let d=Math.round(((th+180)%360+360)%360);if(d>180)d=360-d;
 deg.textContent=d+'°';
 kind.textContent='· '+(d>72?'Top Light':'Key Light');};
set(-135);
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
