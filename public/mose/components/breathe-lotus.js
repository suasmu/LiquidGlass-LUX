(() => {
  const tag='motion-breathe-lotus';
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
      /* 真莲花瓣形：基部(100,136)收窄、瓣身饱满、瓣尖(100,42)收尖；多层多瓣绕基部呼吸开合 */
      const petal=(r,s,fill,op)=>`<g class="petal" style="--r:${r}deg;--s:${s}" opacity="${op}">
        <path d="M100 136 C79 112 80 72 100 42 C120 72 121 112 100 136 Z" fill="${fill}" stroke="rgba(214,90,140,.45)" stroke-width="1.2"/>
        <path d="M100 130 C100 104 100 76 100 52" fill="none" stroke="rgba(214,90,140,.4)" stroke-width="1.1" stroke-linecap="round"/></g>`;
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

.stage{background:radial-gradient(58% 68% at 50% 44%,#f2f6fc,#efeff4 74%,#e8eaf1)}
.wrapbr{display:grid;justify-items:center;gap:calc(16*var(--u));top:47%}
.orb{position:relative;width:calc(262*var(--u));height:calc(262*var(--u));border-radius:50%;cursor:pointer;overflow:hidden;
 background:radial-gradient(circle at 42% 34%,rgba(255,255,255,.98),rgba(224,242,255,.75) 55%,rgba(190,228,255,.55));
 box-shadow:0 calc(32*var(--u)) calc(64*var(--u)) rgba(90,150,220,.3),inset 0 0 0 calc(2*var(--u)) rgba(255,255,255,.85),
 inset calc(-18*var(--u)) calc(-14*var(--u)) calc(36*var(--u)) rgba(120,210,240,.35),inset calc(14*var(--u)) calc(16*var(--u)) calc(30*var(--u)) rgba(255,255,255,.9);
 animation:br 4s ease-in-out infinite alternate}
@keyframes br{from{transform:scale(.93)}to{transform:scale(1.04)}}
.flower{position:absolute;inset:calc(30*var(--u));animation:spin 36s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.petal{position:absolute;left:50%;top:50%;width:52%;height:52%;border-radius:50%;
 background:radial-gradient(circle at 50% 50%,rgba(170,230,255,.42),rgba(90,185,255,.28) 70%,rgba(90,185,255,.08));
 border:calc(1.5*var(--u)) solid rgba(255,255,255,.75);mix-blend-mode:multiply;
 transform-origin:0 0;animation:open 4s ease-in-out infinite alternate}
@keyframes open{from{scale:.86}to{scale:1.05}}
.core{position:absolute;left:50%;top:50%;width:calc(12*var(--u));height:calc(12*var(--u));border-radius:50%;
 transform:translate(-50%,-50%);background:#fff;
 box-shadow:0 0 calc(24*var(--u)) calc(10*var(--u)) rgba(190,235,255,.95)}
.lab2{color:#4a4f5c;font-size:calc(15*var(--u));font-weight:600;display:flex;align-items:center;gap:calc(8*var(--u))}
.lab2 i{width:calc(9*var(--u));height:calc(9*var(--u));border-radius:50%;background:#0a9bdc}
.orb.paused,.orb.paused .flower,.orb.paused .petal{animation-play-state:paused}
</style><div class="stage"><div class="w wrapbr"><div class="orb"><div class="flower"></div><div class="core"></div></div>
<div class="lab2"><i></i><span>Inhale</span></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const flower=q('.flower');
for(let i=0;i<6;i++){const p=document.createElement('div');p.className='petal';
 p.style.transform=`rotate(${i*60}deg) translate(0,-100%)`;flower.appendChild(p);}
let inh=true,paused=false;const lab=q('.lab2 span'),orb=q('.orb');
this.every(4000,()=>{if(paused)return;inh=!inh;lab.textContent=inh?'Inhale':'Exhale';
 this.emit({value:inh?'inhale':'exhale',label:'breathe'});});
this.on(orb,'click',()=>{paused=!paused;orb.classList.toggle('paused',paused);
 lab.textContent=paused?'Paused':(inh?'Inhale':'Exhale');
 this.emit({value:paused?'paused':(inh?'inhale':'exhale'),label:'breathe'});});

    }
  }
  customElements.define(tag,El);
})();
