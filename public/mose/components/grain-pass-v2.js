(() => {
  const tag = 'motion-grain-pass-v2';
  if (customElements.get(tag)) return;
  class El extends HTMLElement {
    static observedAttributes = ['label'];
    constructor(){super();this.attachShadow({mode:'open'});this._raf=0;this._cl=[];}
    connectedCallback(){this.mount();}
    disconnectedCallback(){cancelAnimationFrame(this._raf);this._cl.forEach(f=>f());this._cl=[];}
    attributeChangedCallback(n,o,v){if(n==='label'&&o!==v){const e=this.shadowRoot.querySelector('[data-label]');if(e)e.textContent=v||'Grain Pass';}}
    emit(detail){this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail}));}
    on(el,ev,fn,opt){el.addEventListener(ev,fn,opt);this._cl.push(()=>el.removeEventListener(ev,fn,opt));}
    mount(){
      const root=this.shadowRoot;
      root.innerHTML = `<style>:host{display:block;width:min(420px,100%);font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181c;-webkit-tap-highlight-color:transparent}*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}.lab{font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;opacity:.72}@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
.stage{position:relative;height:300px;border-radius:28px;background:linear-gradient(170deg,#17122b,#2b1b4d);padding:18px;overflow:hidden}
.lab{color:#c4b5fd}.hint{color:#ffffff88;font-size:12px;margin-top:3px}
canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.ticket{position:absolute;left:50%;top:54%;width:min(330px,88%);transform:translate(-50%,-50%);display:flex;background:linear-gradient(120deg,#fff7e6,#ffe3c2);border-radius:20px;overflow:hidden;box-shadow:0 24px 48px #0008;transition:opacity .3s}
.main{flex:1;padding:18px}.main b{font-size:19px;display:block}.main span{font-size:13px;color:#8a6a45}
.stub{width:92px;flex:none;padding:16px 10px;text-align:center;background:#ffb35c;color:#5b3410;font-weight:800;cursor:grab;touch-action:none;user-select:none;
 border-left:3px dashed #b97a2e;transition:transform .12s}
.stub small{display:block;font-weight:650;margin-top:6px}
.notch{position:absolute;width:24px;height:24px;border-radius:50%;background:#241840;right:80px}
.reset{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);background:#ffffff22;color:#fff;font-weight:750;padding:10px 20px;border-radius:99px;opacity:0;pointer-events:none;transition:opacity .3s}
.reset.show{opacity:1;pointer-events:auto}
</style>
<div class="stage"><div class="lab" data-label></div><div class="hint">Drag the stub sideways to tear the ticket</div>
<div class="ticket"><div class="main"><b>STARLIGHT EXPRESS</b><span>Platform 9 · Seat 14A<br>One way, upward only</span></div>
<div class="stub">TEAR<small>drag →</small></div></div><canvas width="840" height="600"></canvas>
<button class="reset">↺ New ticket</button></div>
`;
      const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
      const le=$('[data-label]'); if(le) le.textContent=this.getAttribute('label')||'Grain Pass';
      const emit=d=>this.emit(d), on=(a,b,c,d)=>this.on(a,b,c,d), self=this;

      const stage=$('.stage'),ticket=$('.ticket'),stub=$('.stub'),cv=$('canvas'),ctx=cv.getContext('2d'),reset=$('.reset');
      let drag=false,sx=0,torn=false,ps=[];
      const cols=['#fff7e6','#ffb35c','#ff5f9e','#c4b5fd','#54d8ff'];
      const burst=()=>{const sr=stage.getBoundingClientRect(),tr=ticket.getBoundingClientRect();
        const x0=(tr.left-sr.left)/sr.width*840,y0=(tr.top-sr.top)/sr.height*600;
        const w=tr.width/sr.width*840,h=tr.height/sr.height*600;ps=[];
        for(let x=0;x<w;x+=9)for(let y=0;y<h;y+=9)ps.push({x:x0+x,y:y0+y,
          vx:(Math.random()-.5)*2.4,vy:-1-Math.random()*3.2,r:2+Math.random()*3.4,c:cols[(Math.random()*cols.length)|0],life:1});
        ticket.style.opacity='0';reset.classList.add('show');};
      const loop=()=>{ctx.clearRect(0,0,840,600);
        ps=ps.filter(p=>p.life>0);ps.forEach(p=>{p.x+=p.vx+Math.sin(p.y*.03)*.8;p.y+=p.vy;p.vy*=.992;p.life-=.006;
          ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.29);ctx.fill();});
        ctx.globalAlpha=1;self._raf=requestAnimationFrame(loop);};
      loop();
      on(stub,'pointerdown',e=>{if(torn)return;drag=true;sx=e.clientX;stub.setPointerCapture(e.pointerId);});
      on(stub,'pointermove',e=>{if(!drag)return;const dx=Math.max(0,e.clientX-sx);
        stub.style.transform=`translateX(${dx}px) rotate(${dx*.06}deg)`;
        if(dx>72){drag=false;torn=true;burst();emit({torn:true});}});
      on(stub,'pointerup',()=>{if(!torn){drag=false;stub.style.transform='';}});
      on(reset,'click',()=>{torn=false;ps=[];ticket.style.opacity='1';stub.style.transform='';
        reset.classList.remove('show');emit({torn:false,reset:true});});

    }
  }
  customElements.define(tag, El);
})();
