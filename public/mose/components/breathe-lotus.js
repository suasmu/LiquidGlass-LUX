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

.wrapbr{display:grid;justify-items:center;gap:calc(20*var(--u))}
.orb{position:relative;width:calc(248*var(--u));height:calc(248*var(--u));border-radius:50%;background:radial-gradient(circle at 50% 42%,#fff,#fdf3f7 72%);display:grid;place-content:center;box-shadow:0 calc(28*var(--u)) calc(56*var(--u)) rgba(230,140,180,.24),inset 0 0 0 1px rgba(20,30,60,.04);cursor:pointer}
.ripple{position:absolute;left:50%;bottom:calc(38*var(--u));width:calc(120*var(--u));height:calc(26*var(--u));border-radius:50%;border:calc(2*var(--u)) solid rgba(120,190,220,.5);transform:translateX(-50%);animation:rip 4s ease-in-out infinite alternate;pointer-events:none}
.ripple.r2{width:calc(168*var(--u));height:calc(36*var(--u));bottom:calc(30*var(--u));border-color:rgba(120,190,220,.3);animation-delay:.35s}
@keyframes rip{from{transform:translateX(-50%) scale(.82);opacity:.45}to{transform:translateX(-50%) scale(1.12);opacity:1}}
.lotus{width:calc(216*var(--u));height:calc(216*var(--u));display:block;animation:br 4s ease-in-out infinite alternate}
@keyframes br{from{transform:scale(.88) translateY(calc(5*var(--u)))}to{transform:scale(1.07) translateY(calc(-3*var(--u)))}}
/* 花瓣绕基部(100,136 / 200视图 = 50% 68%)开合：吸气张开、呼气收拢 */
.petal{transform-box:view-box;transform-origin:50% 68%;animation:open 4s ease-in-out infinite alternate}
@keyframes open{from{transform:rotate(calc(var(--r)*.48)) scale(calc(var(--s)*.9))}
 to{transform:rotate(var(--r)) scale(var(--s))}}
.pod{transform-box:view-box;transform-origin:50% 68%;animation:pod 4s ease-in-out infinite alternate}
@keyframes pod{from{transform:scale(.85)}to{transform:scale(1.1)}}
.lab2{color:#c98aa8;font-size:calc(14*var(--u));font-weight:600;letter-spacing:.04em}
</style><div class="stage"><div class="w wrapbr"><div class="orb"><div class="ripple"></div><div class="ripple r2"></div>
<svg class="lotus" viewBox="0 0 200 200"><defs>
<linearGradient id="pb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff0f5"/><stop offset=".55" stop-color="#ffc7da"/><stop offset="1" stop-color="#ff8fb5"/></linearGradient>
<linearGradient id="pm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff7fa"/><stop offset=".55" stop-color="#ffd9e6"/><stop offset="1" stop-color="#ffa8c4"/></linearGradient>
<linearGradient id="pf" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#ffe6ee"/><stop offset="1" stop-color="#ffb9d0"/></linearGradient>
<linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fe3b0"/><stop offset="1" stop-color="#2fae6e"/></linearGradient>
</defs>
<path d="M100 140 C62 128 34 136 22 158 C48 168 82 160 100 146 Z" fill="url(#leaf)" opacity=".9"/>
<path d="M100 140 C138 128 166 136 178 158 C152 168 118 160 100 146 Z" fill="url(#leaf)" opacity=".9"/>
${petal(-68,1.02,'url(#pb)',.92)}${petal(68,1.02,'url(#pb)',.92)}
${petal(-42,1.06,'url(#pb)',.96)}${petal(42,1.06,'url(#pb)',.96)}
${petal(0,1.08,'url(#pb)',1)}
${petal(-26,.88,'url(#pm)',1)}${petal(26,.88,'url(#pm)',1)}${petal(0,.9,'url(#pm)',1)}
${petal(-13,.68,'url(#pf)',1)}${petal(13,.68,'url(#pf)',1)}
<g class="pod"><ellipse cx="100" cy="126" rx="15" ry="11" fill="#ffd34d" stroke="#e8a81c" stroke-width="1.2"/>
<circle cx="92" cy="123" r="2.2" fill="#c47f0a"/><circle cx="100" cy="120" r="2.2" fill="#c47f0a"/><circle cx="108" cy="123" r="2.2" fill="#c47f0a"/>
<circle cx="96" cy="129" r="2" fill="#c47f0a"/><circle cx="104" cy="129" r="2" fill="#c47f0a"/></g>
</svg></div><div class="lab2">• Inhale</div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

let inh=true;const lab=q('.lab2');
this.every(4000,()=>{inh=!inh;lab.textContent=inh?'• Inhale':'• Exhale';
 this.emit({value:inh?'inhale':'exhale',label:'breathe'});});
this.on(q('.orb'),'click',()=>this.emit({value:inh?'inhale':'exhale',label:'breathe'}));

    }
  }
  customElements.define(tag,El);
})();
