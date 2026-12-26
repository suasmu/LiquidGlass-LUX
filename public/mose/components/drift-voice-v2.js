(() => {
  const tag = 'motion-drift-voice-v2';
  if (customElements.get(tag)) return;
  class El extends HTMLElement {
    static observedAttributes = ['label'];
    constructor(){super();this.attachShadow({mode:'open'});this._raf=0;this._cl=[];}
    connectedCallback(){this.mount();}
    disconnectedCallback(){cancelAnimationFrame(this._raf);this._cl.forEach(f=>f());this._cl=[];}
    attributeChangedCallback(n,o,v){if(n==='label'&&o!==v){const e=this.shadowRoot.querySelector('[data-label]');if(e)e.textContent=v||'Drift Voice';}}
    emit(detail){this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail}));}
    on(el,ev,fn,opt){el.addEventListener(ev,fn,opt);this._cl.push(()=>el.removeEventListener(ev,fn,opt));}
    mount(){
      const root=this.shadowRoot;
      root.innerHTML = `<style>:host{display:block;width:min(420px,100%);font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181c;-webkit-tap-highlight-color:transparent}*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}.lab{font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;opacity:.72}@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
.card{position:relative;height:290px;border-radius:28px;background:#fff;box-shadow:0 18px 44px #10312a1c,inset 0 0 0 1px #e7efec;padding:20px;overflow:hidden}
.lab{color:#0b6b52}.state{font-size:22px;font-weight:800;margin-top:6px;color:#10201b}
.sub{font-size:13px;color:#6d7f78;margin-top:2px}
.orb{position:absolute;left:50%;top:54%;width:132px;height:132px;transform:translate(-50%,-50%);border-radius:50%;display:grid;place-items:center;
 background:radial-gradient(circle at 34% 28%,#b9ffe2,#10b981 42%,#047857 78%);box-shadow:0 22px 44px #05966955,inset 0 3px 8px #fff9,inset 0 -18px 30px #064e3b66;transition:transform .35s cubic-bezier(.2,1.4,.3,1)}
.ring{position:absolute;inset:-14px;border-radius:50%;border:2px solid #10b98155;animation:pulse 2.2s ease-out infinite}
@keyframes pulse{0%{transform:scale(.86);opacity:.9}100%{transform:scale(1.28);opacity:0}}
.dot{width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 0 22px #fff}
.bars{display:none;align-items:center;gap:5px;height:44px}.bars i{width:6px;border-radius:99px;background:#fff;display:block;transition:height .09s}
.card[data-s="1"] .dot,.card[data-s="2"] .dot{display:none}
.card[data-s="1"] .bars,.card[data-s="3"] .bars{display:flex}
.card[data-s="3"] .dot{display:none}
.btns{position:absolute;left:16px;right:16px;bottom:16px;display:flex;gap:8px}
.btns button{flex:1;padding:10px 4px;border-radius:99px;background:#eef6f2;font-weight:700;font-size:13px;color:#33524a}
.btns button.on{background:#0b6b52;color:#fff}
</style>
<div class="card" data-s="0"><div class="lab" data-label></div><div class="state">Tap to talk</div><div class="sub">Emerald voice orb · four states</div>
<button class="orb" aria-label="Toggle voice state"><span class="ring"></span><span class="dot"></span><span class="bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></button>
<div class="btns"><button data-i="0" class="on">Idle</button><button data-i="1">Listening</button><button data-i="2">Thinking</button><button data-i="3">Speaking</button></div></div>
`;
      const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
      const le=$('[data-label]'); if(le) le.textContent=this.getAttribute('label')||'Drift Voice';
      const emit=d=>this.emit(d), on=(a,b,c,d)=>this.on(a,b,c,d), self=this;

      const card=$('.card'),orb=$('.orb'),stateEl=$('.state'),btns=$$('.btns button'),bars=$$('.bars i');
      const states=[['idle','Tap to talk'],['listening','Listening…'],['thinking','Thinking…'],['speaking','Speaking']];
      let s=0,t=0,near=1;
      const set=i=>{s=i;card.dataset.s=i;stateEl.textContent=states[i][1];btns.forEach(b=>b.classList.toggle('on',+b.dataset.i===i));emit({state:states[i][0],index:i});};
      const loop=()=>{t+=.09;const amp=s===0?0:s===2?.35:1;
        bars.forEach((b,i)=>{b.style.height=(8+Math.abs(Math.sin(t*2.1+i*1.15))*34*amp)+'px';});
        const sc=near*(s===2?1+Math.sin(t*1.4)*.045:1);
        orb.style.transform=`translate(-50%,-50%) scale(${sc})`;self._raf=requestAnimationFrame(loop);};
      loop();
      on(orb,'click',()=>set((s+1)%4));
      btns.forEach(b=>on(b,'click',()=>set(+b.dataset.i)));
      on(card,'pointermove',e=>{const r=orb.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
        near=Math.hypot(dx,dy)<110?1.1:1;});

    }
  }
  customElements.define(tag, El);
})();
