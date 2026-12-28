(() => {
  const tag='motion-volume-capsule';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:radial-gradient(60% 70% at 50% 45%,#fff,#fbfbfd 70%,#f6f7fa);overflow:hidden;user-select:none}
.w{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}
.card{background:#fff;border:1px solid rgba(20,30,60,.05);box-shadow:0 calc(24*var(--u)) calc(50*var(--u)) rgba(70,100,180,.16),0 calc(4*var(--u)) calc(14*var(--u)) rgba(70,100,180,.08);border-radius:calc(24*var(--u))}
button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
.pill{display:inline-flex;align-items:center;gap:calc(6*var(--u));padding:calc(8*var(--u)) calc(16*var(--u));border-radius:99px;font-size:calc(14*var(--u));font-weight:600;color:#5b6070;background:#fff;box-shadow:0 calc(6*var(--u)) calc(18*var(--u)) rgba(70,100,180,.12);transition:all .3s cubic-bezier(.3,1.4,.4,1)}
.pill.on{color:#0a6cff;box-shadow:0 0 0 calc(1.5*var(--u)) #7db8ff,0 calc(8*var(--u)) calc(20*var(--u)) rgba(10,108,255,.18)}
.pill:active{transform:scale(.94)}

.stage{background:radial-gradient(58% 68% at 50% 46%,#f6f7fb,#efeff4 74%,#e9eaf1)}
.volwrap{}
.arcs{position:absolute;left:calc(-64*var(--u));top:50%;transform:translateY(-50%);pointer-events:none;
 transition:opacity .3s}
.vol{position:relative;width:calc(380*var(--u));height:calc(66*var(--u));border-radius:99px;background:#fff;
 box-shadow:0 calc(26*var(--u)) calc(52*var(--u)) rgba(90,130,210,.26),inset 0 0 0 1px rgba(210,228,252,.8),inset 0 1px 0 #fff;
 overflow:hidden;touch-action:none;cursor:ew-resize;will-change:transform}
.vfill{position:absolute;left:0;top:0;bottom:0;
 background:linear-gradient(90deg,#0a84ff,#2fb9ff 62%,#6fe3ff);
 border-radius:99px 0 0 99px}
.vfill:after{content:'';position:absolute;right:calc(-9*var(--u));top:-12%;bottom:-12%;width:calc(18*var(--u));
 background:radial-gradient(ellipse 60% 50% at 30% 50%,#6fe3ff 62%,transparent 68%)}
.vfill:before{content:'';position:absolute;inset:0;border-radius:inherit;
 background:linear-gradient(180deg,rgba(255,255,255,.5),transparent 42%,rgba(0,90,220,.14))}
.spk{position:absolute;left:calc(24*var(--u));top:50%;transform:translateY(-50%);color:#fff;z-index:2;
 display:grid;place-content:center}
.spk svg{width:calc(27*var(--u));height:calc(27*var(--u))}
.pctv{position:absolute;right:calc(26*var(--u));top:50%;transform:translateY(-50%);
 font-size:calc(16*var(--u));font-weight:750;color:#22242c;z-index:2;font-variant-numeric:tabular-nums}
</style><div class="stage"><div class="w volwrap">
<svg class="arcs" style="width:calc(70*var(--u));height:calc(170*var(--u))" viewBox="0 0 70 170" fill="none">
<path d="M62 38 A62 62 0 0 0 62 132" stroke="rgba(110,170,250,.5)" stroke-width="2.4" stroke-linecap="round"/>
<path d="M46 22 A82 82 0 0 0 46 148" stroke="rgba(110,170,250,.34)" stroke-width="2.4" stroke-linecap="round"/>
<path d="M28 4 A104 104 0 0 0 28 166" stroke="rgba(110,170,250,.18)" stroke-width="2.4" stroke-linecap="round"/></svg>
<div class="vol"><div class="vfill"></div>
<div class="spk"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9.5v5h3.5L13 19V5L7.5 9.5H4z"/><path d="M15.5 9.2a4 4 0 0 1 0 5.6M18 6.8a7.4 7.4 0 0 1 0 10.4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg></div>
<div class="pctv">76%</div></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const vol=q('.vol');let v=76;
const render=()=>{q('.vfill').style.width=v+'%';q('.pctv').textContent=Math.round(v)+'%';
 q('.arcs').style.opacity=.25+v/100*.75;};
render();
const drag=e=>{const r=vol.getBoundingClientRect();
 const raw=(e.clientX-r.left)/r.width*100;
 v=Math.max(0,Math.min(100,raw));render();
 const over=raw>100?(raw-100)/100:raw<0?raw/100:0;
 const damped=Math.sign(over)*(1-Math.exp(-Math.abs(over)*3))*.14;
 vol.style.transformOrigin=over>0?'left center':'right center';
 vol.style.transform=`scaleX(${1+Math.abs(damped)}) scaleY(${1-Math.abs(damped)*.35})`;};
this.on(vol,'pointerdown',e=>{vol.setPointerCapture(e.pointerId);
 vol.style.transition='none';drag(e);
 const mv=ev=>drag(ev),up=()=>{vol.removeEventListener('pointermove',mv);vol.removeEventListener('pointerup',up);
  vol.style.transition='transform .6s cubic-bezier(.2,1.7,.3,1)';
  vol.style.transform='';this.emit({value:Math.round(v),label:'volume'});};
 vol.addEventListener('pointermove',mv);vol.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
