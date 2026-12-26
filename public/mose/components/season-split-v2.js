(() => {
  const tag = 'motion-season-split-v2';
  if (customElements.get(tag)) return;
  class El extends HTMLElement {
    static observedAttributes = ['label'];
    constructor(){super();this.attachShadow({mode:'open'});this._raf=0;this._cl=[];}
    connectedCallback(){this.mount();}
    disconnectedCallback(){cancelAnimationFrame(this._raf);this._cl.forEach(f=>f());this._cl=[];}
    attributeChangedCallback(n,o,v){if(n==='label'&&o!==v){const e=this.shadowRoot.querySelector('[data-label]');if(e)e.textContent=v||'Season Split';}}
    emit(detail){this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail}));}
    on(el,ev,fn,opt){el.addEventListener(ev,fn,opt);this._cl.push(()=>el.removeEventListener(ev,fn,opt));}
    mount(){
      const root=this.shadowRoot;
      root.innerHTML = `<style>:host{display:block;width:min(420px,100%);font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181c;-webkit-tap-highlight-color:transparent}*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}.lab{font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;opacity:.72}@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
.stage{position:relative;height:300px;border-radius:28px;overflow:hidden;padding:18px;touch-action:none;user-select:none}
.lab{position:relative;z-index:5;color:#fff;text-shadow:0 1px 10px #0007}
.scene{position:absolute;inset:0}
.night{background:linear-gradient(180deg,#0b1030,#27406e 62%,#dbeafe)}
.day{background:linear-gradient(180deg,#7dd3fc,#bae6fd 55%,#fef3c7)}
.orb{position:absolute;top:52px;width:58px;height:58px;border-radius:50%}
.night .orb{left:44px;background:#f8fafc;box-shadow:18px 6px 0 #0b1030 inset,0 0 34px #dbeafe}
.day .orb{right:44px;background:radial-gradient(circle,#fff7cc,#fbbf24);box-shadow:0 0 44px #fbbf24}
.hill{position:absolute;left:-12%;right:-12%;bottom:-74px;height:168px;border-radius:50%}
.night .hill{background:#eef4ff}.day .hill{background:#4ade80}
.tree{position:absolute;bottom:52px;font-size:42px}
.divider{position:absolute;top:0;bottom:0;width:5px;margin-left:-2.5px;background:#fff;z-index:6;cursor:ew-resize;box-shadow:0 0 18px #0006}
.handle{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:46px;height:46px;border-radius:50%;background:#fff;display:grid;place-items:center;font-weight:900;color:#334155;box-shadow:0 10px 26px #0005;border:3px solid var(--hc,#94a3b8)}
.read{position:absolute;z-index:6;bottom:14px;left:0;right:0;text-align:center;color:#fff;font-weight:800;text-shadow:0 1px 10px #0009}
</style>
<div class="stage"><div class="scene night"><div class="orb"></div><div class="hill"></div><div class="tree" style="left:12%">🌲</div></div>
<div class="scene day"><div class="orb"></div><div class="hill"></div><div class="tree" style="right:12%">🌳</div></div>
<div class="lab" data-label></div>
<div class="divider"><div class="handle">⇔</div></div><div class="read">Drag the divide · release to spring back</div></div>
`;
      const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
      const le=$('[data-label]'); if(le) le.textContent=this.getAttribute('label')||'Season Split';
      const emit=d=>this.emit(d), on=(a,b,c,d)=>this.on(a,b,c,d), self=this;

      const stage=$('.stage'),day=$('.day'),div=$('.divider'),read=$('.read');
      let pos=.5,vel=0,drag=false,lastX=0,lastT=0,speed=0;
      const render=()=>{day.style.clipPath=`inset(0 0 0 ${pos*100}%)`;div.style.left=(pos*100)+'%';
        const hue=Math.max(0,Math.min(320,Math.abs(speed)*900));
        div.style.setProperty('--hc',drag?`hsl(${hue} 90% 55%)`:'#94a3b8');
        div.style.background=drag?`hsl(${hue} 90% 60%)`:'#fff';};
      render();
      const loop=()=>{if(!drag&&(Math.abs(pos-.5)>.001||Math.abs(vel)>.0004)){
          vel+=(.5-pos)*.045;vel*=.82;pos+=vel;render();}
        self._raf=requestAnimationFrame(loop);};
      loop();
      const move=e=>{const r=stage.getBoundingClientRect(),now=performance.now();
        const np=Math.max(.06,Math.min(.94,(e.clientX-r.left)/r.width));
        speed=(np-pos)/Math.max(1,now-lastT)*16;pos=np;lastT=now;render();
        read.textContent='Night '+Math.round(pos*100)+'% · Day '+Math.round((1-pos)*100)+'%';};
      on(stage,'pointerdown',e=>{drag=true;vel=0;lastT=performance.now();stage.setPointerCapture(e.pointerId);move(e);});
      on(stage,'pointermove',e=>{if(drag)move(e);});
      on(stage,'pointerup',()=>{drag=false;vel=speed*.35;
        emit({position:+pos.toFixed(3),velocity:+speed.toFixed(3)});});

    }
  }
  customElements.define(tag, El);
})();
