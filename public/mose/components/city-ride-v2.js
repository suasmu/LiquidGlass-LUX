(() => {
  const tag = 'motion-city-ride-v2';
  if (customElements.get(tag)) return;
  class El extends HTMLElement {
    static observedAttributes = ['label'];
    constructor(){super();this.attachShadow({mode:'open'});this._raf=0;this._cl=[];}
    connectedCallback(){this.mount();}
    disconnectedCallback(){cancelAnimationFrame(this._raf);this._cl.forEach(f=>f());this._cl=[];}
    attributeChangedCallback(n,o,v){if(n==='label'&&o!==v){const e=this.shadowRoot.querySelector('[data-label]');if(e)e.textContent=v||'City Ride';}}
    emit(detail){this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail}));}
    on(el,ev,fn,opt){el.addEventListener(ev,fn,opt);this._cl.push(()=>el.removeEventListener(ev,fn,opt));}
    mount(){
      const root=this.shadowRoot;
      root.innerHTML = `<style>:host{display:block;width:min(420px,100%);font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181c;-webkit-tap-highlight-color:transparent}*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}.lab{font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;opacity:.72}@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
.card{position:relative;height:320px;border-radius:28px;background:#f3ead8;padding:18px;overflow:hidden;box-shadow:inset 0 0 0 1px #e2d5ba}
.lab{color:#7c5a2e}.hint{font-size:12px;color:#97835f;margin-top:3px}
.map{position:absolute;left:16px;right:16px;top:66px;height:184px;border-radius:18px;overflow:hidden;background:#eaf2df;box-shadow:0 14px 30px #7c5a2e2b}
.fold{position:absolute;top:0;bottom:0;width:33.34%;pointer-events:none}
.fold:nth-child(2){left:33.33%;background:linear-gradient(90deg,#00000014,transparent 22%,transparent 78%,#ffffff55)}
.fold:nth-child(3){left:66.66%;background:linear-gradient(90deg,#ffffff55,transparent 22%,transparent 78%,#00000014)}
svg{width:100%;height:100%;display:block}
.modes{position:absolute;left:16px;right:16px;bottom:16px;display:flex;gap:8px}
.modes button{flex:1;padding:11px 2px;border-radius:99px;background:#fffdf6;font-weight:750;font-size:13px;color:#6b532e;box-shadow:inset 0 0 0 1px #e2d5ba}
.modes button.on{background:#173f35;color:#fff}
.info{position:absolute;left:20px;bottom:64px;font-weight:800;color:#173f35;font-size:14px}
</style>
<div class="card"><div class="lab" data-label></div><div class="hint">A folded paper map · switch how you travel</div>
<div class="map"><svg viewBox="0 0 360 184" preserveAspectRatio="none">
<path d="M0 52 H360 M0 118 H360 M70 0 V184 M160 0 V184 M252 0 V184" stroke="#ffffff" stroke-width="13"/>
<path d="M0 160 C90 130 150 176 240 146 S340 120 360 132" stroke="#9fd3e8" stroke-width="16" fill="none"/>
<rect x="176" y="14" width="58" height="34" rx="10" fill="#bfe3b4"/><rect x="18" y="126" width="44" height="30" rx="9" fill="#f6d8a8"/>
<path class="route" fill="none" stroke="#e4572e" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 10"/>
<g class="stops"></g><circle class="veh" r="9" fill="#173f35" stroke="#fff" stroke-width="3"/>
</svg><div class="fold"></div><div class="fold"></div></div>
<div class="info"></div>
<div class="modes"><button data-m="walk">🚶 Walk</button><button data-m="bike" class="on">🚲 Bike</button><button data-m="bus">🚌 Bus</button><button data-m="car">🚗 Car</button></div></div>
`;
      const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
      const le=$('[data-label]'); if(le) le.textContent=this.getAttribute('label')||'City Ride';
      const emit=d=>this.emit(d), on=(a,b,c,d)=>this.on(a,b,c,d), self=this;

      const route=$('.route'),veh=$('.veh'),stops=$('.stops'),info=$('.info'),btns=$$('.modes button');
      const modes={
        walk:{d:'M28 148 C80 148 84 92 132 92 S214 58 252 58 S318 40 334 34',stops:[[28,148],[132,92],[252,58],[334,34]],info:'🚶 24 min · riverside shortcut',sp:.0016},
        bike:{d:'M28 148 C96 138 110 118 160 118 S252 92 286 66 S326 42 334 34',stops:[[28,148],[160,118],[286,66],[334,34]],info:'🚲 11 min · cycle lane all the way',sp:.0032},
        bus:{d:'M28 148 H160 V52 H334',stops:[[28,148],[94,148],[160,148],[160,100],[160,52],[247,52],[334,52]],info:'🚌 16 min · 5 stops, one seat',sp:.0024},
        car:{d:'M28 148 H252 V34 H334',stops:[[28,148],[252,148],[252,34],[334,34]],info:'🚗 8 min · main roads, some traffic',sp:.0046}};
      let cur='bike',prog=0;
      const set=m=>{cur=m;prog=0;route.setAttribute('d',modes[m].d);info.textContent=modes[m].info;
        stops.innerHTML=modes[m].stops.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#fff" stroke="#e4572e" stroke-width="3"/>`).join('');
        btns.forEach(b=>b.classList.toggle('on',b.dataset.m===m));emit({mode:m,info:modes[m].info});};
      route.setAttribute('d',modes.bike.d);info.textContent=modes.bike.info;
      stops.innerHTML=modes.bike.stops.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#fff" stroke="#e4572e" stroke-width="3"/>`).join('');
      const loop=()=>{prog=(prog+modes[cur].sp)%1;const L=route.getTotalLength(),p=route.getPointAtLength(prog*L);
        veh.setAttribute('cx',p.x);veh.setAttribute('cy',p.y);self._raf=requestAnimationFrame(loop);};
      loop();
      btns.forEach(b=>on(b,'click',()=>set(b.dataset.m)));

    }
  }
  customElements.define(tag, El);
})();
