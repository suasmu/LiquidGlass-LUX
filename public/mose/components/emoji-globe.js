(() => {
  const tag = 'motion-emoji-globe';
  if (customElements.get(tag)) return;
  class El extends HTMLElement {
    static observedAttributes = ['label'];
    constructor(){super();this.attachShadow({mode:'open'});this._raf=0;this._cl=[];}
    connectedCallback(){this.mount();}
    disconnectedCallback(){cancelAnimationFrame(this._raf);this._cl.forEach(f=>f());this._cl=[];}
    attributeChangedCallback(n,o,v){if(n==='label'&&o!==v){const e=this.shadowRoot.querySelector('[data-label]');if(e)e.textContent=v||'Emoji Globe';}}
    emit(detail){this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail}));}
    on(el,ev,fn,opt){el.addEventListener(ev,fn,opt);this._cl.push(()=>el.removeEventListener(ev,fn,opt));}
    mount(){
      const root=this.shadowRoot;
      root.innerHTML = `<style>:host{display:block;width:min(420px,100%);font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181c;-webkit-tap-highlight-color:transparent}*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}.lab{font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;opacity:.72}@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
.stage{position:relative;height:300px;border-radius:28px;background:radial-gradient(90% 100% at 50% 0%,#fff7d6,#ffe3ec 55%,#e3ecff);padding:18px;overflow:hidden;touch-action:none;cursor:grab}
.stage:active{cursor:grabbing}.lab{color:#7a3b2e}.hint{font-size:12px;color:#8a6a5f;margin-top:3px}
.scene{position:absolute;inset:58px 0 34px;perspective:760px;display:grid;place-items:center}
.cyl{position:relative;width:60px;height:196px;transform-style:preserve-3d}
.cell{position:absolute;left:0;width:60px;height:44px;display:grid;place-items:center;font-size:34px;background:#ffffffb8;border:1px solid #ffffff;border-radius:14px;box-shadow:0 6px 16px #b06a3b22;backface-visibility:hidden;transition:background .2s,box-shadow .2s}
.cell.sel{background:#17181c;box-shadow:0 0 0 3px #ffb35c}
.axis{position:absolute;left:50%;top:52px;bottom:28px;width:2px;background:repeating-linear-gradient(#0002 0 5px,transparent 5px 11px)}
.pick{position:absolute;bottom:14px;left:0;right:0;text-align:center;font-weight:700;color:#5b3428}
</style>
<div class="stage"><div class="lab" data-label></div><div class="hint">Drag to spin · flick it · tap a face</div><div class="axis"></div>
<div class="scene"><div class="cyl"></div></div><div class="pick">😀 selected</div></div>
`;
      const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
      const le=$('[data-label]'); if(le) le.textContent=this.getAttribute('label')||'Emoji Globe';
      const emit=d=>this.emit(d), on=(a,b,c,d)=>this.on(a,b,c,d), self=this;

      const stage=$('.stage'),cyl=$('.cyl'),pick=$('.pick');
      const rows=[['😀','😎','🥳','😴','🤠','😇','🙃','😍'],['🍓','🍋','🍇','🍑','🥝','🍒','🍍','🫐'],['🚀','🎈','🎧','⚽','🎨','🧩','🪁','🎸'],['🌸','🌻','🍀','⭐','🌙','☀️','🌈','❄️']];
      let cells=[];
      rows.forEach((row,r)=>row.forEach((e,i)=>{const d=document.createElement('button');d.className='cell';d.textContent=e;
        d.dataset.emoji=e;d.dataset.row=r;d.style.top=(r*50)+'px';
        d.style.transform=`rotateY(${i*45+r*14}deg) translateZ(138px)`;cyl.appendChild(d);cells.push(d);}));
      let ang=0,vel=.35,drag=false,lx=0,moved=0;
      const loop=()=>{if(!drag){ang+=vel;vel*=.965;if(Math.abs(vel)<.18)vel+=Math.sign(vel||1)*.004;}
        cyl.style.transform=`rotateX(-6deg) rotateY(${ang}deg)`;self._raf=requestAnimationFrame(loop);};
      loop();
      on(stage,'pointerdown',e=>{drag=true;moved=0;lx=e.clientX;stage.setPointerCapture(e.pointerId);});
      on(stage,'pointermove',e=>{if(!drag)return;const dx=e.clientX-lx;lx=e.clientX;moved+=Math.abs(dx);ang+=dx*.45;vel=dx*.45;});
      on(stage,'pointerup',()=>{drag=false;emit({angle:Math.round(((ang%360)+360)%360),velocity:+vel.toFixed(2)});});
      cells.forEach(c=>on(c,'click',()=>{if(moved>8)return;cells.forEach(o=>o.classList.toggle('sel',o===c));
        pick.textContent=c.dataset.emoji+' selected';emit({selected:c.dataset.emoji,row:+c.dataset.row});}));

    }
  }
  customElements.define(tag, El);
})();
