(() => {
  const tag = 'motion-sound-island-v2';
  if (customElements.get(tag)) return;
  class El extends HTMLElement {
    static observedAttributes = ['label'];
    constructor(){super();this.attachShadow({mode:'open'});this._raf=0;this._cl=[];}
    connectedCallback(){this.mount();}
    disconnectedCallback(){cancelAnimationFrame(this._raf);this._cl.forEach(f=>f());this._cl=[];}
    attributeChangedCallback(n,o,v){if(n==='label'&&o!==v){const e=this.shadowRoot.querySelector('[data-label]');if(e)e.textContent=v||'Sound Island';}}
    emit(detail){this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail}));}
    on(el,ev,fn,opt){el.addEventListener(ev,fn,opt);this._cl.push(()=>el.removeEventListener(ev,fn,opt));}
    mount(){
      const root=this.shadowRoot;
      root.innerHTML = `<style>:host{display:block;width:min(420px,100%);font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181c;-webkit-tap-highlight-color:transparent}*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}.lab{font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;opacity:.72}@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
.stage{position:relative;height:290px;border-radius:28px;background:linear-gradient(170deg,#101827,#1b1035);padding:18px;overflow:hidden;touch-action:none}
.lab{color:#a5b4fc}.hint{color:#ffffff88;font-size:12px;margin-top:3px}
canvas{position:absolute;inset:0;width:100%;height:100%}
.island{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);display:flex;align-items:center;gap:14px;background:#ffffff14;border:1px solid #ffffff2e;backdrop-filter:blur(14px);border-radius:99px;padding:10px 18px 10px 10px;color:#fff;box-shadow:0 18px 40px #0007}
.play{width:52px;height:52px;border-radius:50%;background:linear-gradient(145deg,#ff5f9e,#7c3aed);color:#fff;font-size:19px;display:grid;place-items:center;box-shadow:0 10px 24px #ec489966}
.meta b{display:block;font-size:14px}.meta span{font-size:12px;color:#ffffff99}
.eq{display:flex;gap:3px;align-items:flex-end;height:22px}.eq i{width:4px;background:#54ffb0;border-radius:9px;display:block}
</style>
<div class="stage"><canvas width="840" height="580"></canvas><div class="lab" data-label></div><div class="hint">Particles chase your pointer · tap play</div>
<div class="island"><button class="play" aria-label="Play or pause">▶</button><div class="meta"><b>Neon Tide</b><span class="st">Paused</span></div>
<div class="eq"><i></i><i></i><i></i><i></i><i></i></div></div></div>
`;
      const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
      const le=$('[data-label]'); if(le) le.textContent=this.getAttribute('label')||'Sound Island';
      const emit=d=>this.emit(d), on=(a,b,c,d)=>this.on(a,b,c,d), self=this;

      const stage=$('.stage'),cv=$('canvas'),ctx=cv.getContext('2d'),play=$('.play'),st=$('.st'),eq=$$('.eq i');
      const cols=['#ff5f9e','#ffb35c','#f7ff7a','#54ffb0','#4cc9ff','#9b6bff'];
      let playing=false,t=0,mx=420,my=260,hasP=false;
      const ps=Array.from({length:90},(_,i)=>({x:Math.random()*840,y:90+Math.random()*360,vx:0,vy:0,r:3+Math.random()*7,c:cols[i%6],p:Math.random()*6.28}));
      const loop=()=>{t+=playing?.055:.012;ctx.clearRect(0,0,840,580);
        const beat=playing?Math.pow(Math.max(0,Math.sin(t*3.2)),3):0;
        ps.forEach((p,i)=>{const hx=60+(i%15)*52,hy=150+Math.floor(i/15)*58+Math.sin(t*2+p.p)*(10+beat*26);
          p.vx+=(hx-p.x)*.012;p.vy+=(hy-p.y)*.012;
          if(hasP){const dx=mx-p.x,dy=my-p.y,d=Math.hypot(dx,dy)||1;if(d<230){p.vx+=dx/d*1.5;p.vy+=dy/d*1.5;}}
          p.vx*=.86;p.vy*=.86;p.x+=p.vx;p.y+=p.vy;
          ctx.globalAlpha=.55+beat*.45;ctx.fillStyle=p.c;ctx.beginPath();
          ctx.arc(p.x,p.y,p.r*(1+beat*.7),0,6.29);ctx.fill();});
        ctx.globalAlpha=1;
        eq.forEach((e,i)=>e.style.height=(5+Math.abs(Math.sin(t*3+i))*17*(playing?1:.25))+'px');
        self._raf=requestAnimationFrame(loop);};
      loop();
      on(stage,'pointermove',e=>{const r=stage.getBoundingClientRect();mx=(e.clientX-r.left)/r.width*840;my=(e.clientY-r.top)/r.height*580;hasP=true;});
      on(stage,'pointerleave',()=>hasP=false);
      on(play,'click',()=>{playing=!playing;play.textContent=playing?'❚❚':'▶';st.textContent=playing?'Playing · 112 BPM':'Paused';emit({playing});});

    }
  }
  customElements.define(tag, El);
})();
