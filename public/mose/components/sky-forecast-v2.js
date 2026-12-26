(() => {
  const tag = 'motion-sky-forecast-v2';
  if (customElements.get(tag)) return;
  class El extends HTMLElement {
    static observedAttributes = ['label'];
    constructor(){super();this.attachShadow({mode:'open'});this._raf=0;this._cl=[];}
    connectedCallback(){this.mount();}
    disconnectedCallback(){cancelAnimationFrame(this._raf);this._cl.forEach(f=>f());this._cl=[];}
    attributeChangedCallback(n,o,v){if(n==='label'&&o!==v){const e=this.shadowRoot.querySelector('[data-label]');if(e)e.textContent=v||'Sky Forecast';}}
    emit(detail){this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail}));}
    on(el,ev,fn,opt){el.addEventListener(ev,fn,opt);this._cl.push(()=>el.removeEventListener(ev,fn,opt));}
    mount(){
      const root=this.shadowRoot;
      root.innerHTML = `<style>:host{display:block;width:min(420px,100%);font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181c;-webkit-tap-highlight-color:transparent}*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}.lab{font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;opacity:.72}@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
.stage{position:relative;height:300px;border-radius:28px;background:linear-gradient(165deg,#dbeafe,#fef9c3);padding:18px;overflow:hidden}
.lab{color:#33506e}
.ticket{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);width:min(340px,90%);display:flex;background:#fffdf7;border-radius:22px;overflow:hidden;box-shadow:0 22px 44px #33506e33}
.left{flex:1.15;padding:18px}.temp{font-size:44px;font-weight:850;line-height:1}.cond{font-weight:750;margin-top:6px}
.rows{margin-top:12px;font-size:13px;color:#68798c;line-height:1.75}
.right{width:138px;flex:none;background:linear-gradient(170deg,#e0f2fe,#fef3c7);border-left:3px dashed #d8c9a3;padding:14px 8px;text-align:center;cursor:pointer;touch-action:none}
.wheel{height:128px;perspective:620px;display:grid;place-items:center}
.outfit{font-size:76px;transition:transform .55s cubic-bezier(.25,1.3,.35,1);filter:drop-shadow(0 12px 14px #33506e33)}
.oname{font-weight:850}.osub{font-size:12px;color:#68798c;margin-top:2px}
.dots{display:flex;gap:6px;justify-content:center;margin-top:10px}.dots i{width:8px;height:8px;border-radius:50%;background:#cbd5e1}.dots i.on{background:#f59e0b}
.hint{position:absolute;bottom:14px;left:0;right:0;text-align:center;font-size:12px;color:#68798c;font-weight:650}
</style>
<div class="stage"><div class="lab" data-label></div>
<div class="ticket"><div class="left"><div class="temp">18°</div><div class="cond">☁️ Cloudy, light rain later</div>
<div class="rows">Wind&nbsp;&nbsp;14 km/h<br>Humidity&nbsp;&nbsp;72%<br>Feels like&nbsp;&nbsp;16°</div></div>
<button class="right" aria-label="Rotate outfit"><div class="wheel"><div class="outfit">🧥</div></div>
<div class="oname">Raincoat</div><div class="osub">tap / drag to rotate</div><div class="dots"><i class="on"></i><i></i><i></i></div></button></div>
<div class="hint">Weather stub on the left · outfit wheel on the right</div></div>
`;
      const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
      const le=$('[data-label]'); if(le) le.textContent=this.getAttribute('label')||'Sky Forecast';
      const emit=d=>this.emit(d), on=(a,b,c,d)=>this.on(a,b,c,d), self=this;

      const right=$('.right'),outfit=$('.outfit'),oname=$('.oname'),dots=$$('.dots i');
      const items=[['🧥','Raincoat','18°','☁️ Cloudy, light rain later'],['👕','T-shirt','29°','☀️ Sunny all afternoon'],['🧣','Down jacket','-3°','❄️ Snow showers, icy wind']];
      let i=0,turns=0,dragX=null,moved=false;
      const set=n=>{i=((n%3)+3)%3;turns++;outfit.textContent=items[i][0];oname.textContent=items[i][1];
        $('.temp').textContent=items[i][2];$('.cond').textContent=items[i][3];
        outfit.style.transform=`rotateY(${turns*360}deg) scale(1.06)`;
        setTimeout(()=>outfit.style.transform=`rotateY(${turns*360}deg)`,180);
        dots.forEach((d,j)=>d.classList.toggle('on',j===i));
        emit({outfit:items[i][1],index:i,temperature:items[i][2]});};
      on(right,'pointerdown',e=>{dragX=e.clientX;moved=false;});
      on(right,'pointermove',e=>{if(dragX===null)return;const dx=e.clientX-dragX;
        if(Math.abs(dx)>36){moved=true;set(i+(dx<0?1:-1));dragX=e.clientX;}});
      on(right,'pointerup',()=>{dragX=null;});
      on(right,'click',()=>{if(!moved)set(i+1);moved=false;});

    }
  }
  customElements.define(tag, El);
})();
