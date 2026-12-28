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
.pad{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(500*var(--u));height:calc(300*var(--u));border-radius:calc(28*var(--u));background:linear-gradient(150deg,#2b2f3a,#14161d);overflow:hidden;cursor:none;box-shadow:0 calc(26*var(--u)) calc(54*var(--u)) rgba(20,25,45,.4)}
.glare{position:absolute;left:50%;top:44%;width:calc(340*var(--u));height:calc(340*var(--u));border-radius:50%;background:radial-gradient(circle,rgba(160,210,255,.55),rgba(120,160,255,.14) 45%,transparent 68%);transform:translate(-50%,-50%);pointer-events:none}
.ring{position:absolute;left:50%;top:44%;width:calc(54*var(--u));height:calc(54*var(--u));border-radius:50%;border:calc(2.5*var(--u)) solid rgba(255,255,255,.85);transform:translate(-50%,-50%);pointer-events:none;box-shadow:0 0 calc(24*var(--u)) rgba(140,200,255,.7)}
.coord{position:absolute;left:50%;bottom:calc(20*var(--u));transform:translateX(-50%);color:rgba(255,255,255,.65);font-size:calc(13*var(--u));font-weight:600;white-space:nowrap}</style><div class="stage"><div class="pad"><div class="glare"></div><div class="ring"></div><span class="coord">Move across the glass</span></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const pad=q('.pad'),glare=q('.glare'),ring=q('.ring'),coord=q('.coord');
const move=e=>{const r=pad.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 glare.style.left=x+'px';glare.style.top=y+'px';ring.style.left=x+'px';ring.style.top=y+'px';
 coord.textContent=Math.round(x/r.width*100)+' · '+Math.round(y/r.height*100);};
this.on(pad,'pointermove',move);
this.on(pad,'pointerdown',e=>{move(e);ring.animate([{transform:'translate(-50%,-50%) scale(1)'},{transform:'translate(-50%,-50%) scale(1.7)',opacity:.3}],{duration:480,easing:'ease-out'});
 this.emit({value:coord.textContent,label:'tap'});});

    }
  }
  customElements.define(tag,El);
})();
