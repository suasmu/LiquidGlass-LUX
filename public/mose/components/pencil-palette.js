(() => {
  const tag='motion-pencil-palette';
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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#1c1e24;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
.card{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(480*var(--u));height:calc(300*var(--u));border-radius:calc(26*var(--u));background:#fff;box-shadow:0 calc(24*var(--u)) calc(52*var(--u)) rgba(30,40,80,.12);border:1px solid #eef0f4;overflow:hidden}
.canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
.canvas path{fill:none;stroke-linecap:round;stroke-linejoin:round}
.tools{position:absolute;left:50%;bottom:calc(24*var(--u));transform:translateX(-62%);display:flex;align-items:center;gap:calc(16*var(--u));background:rgba(255,255,255,.92);border:1px solid #eceef3;box-shadow:0 calc(14*var(--u)) calc(32*var(--u)) rgba(30,40,80,.16);border-radius:99px;padding:calc(12*var(--u)) calc(22*var(--u));backdrop-filter:blur(10px)}
.pen{width:calc(24*var(--u));height:calc(30*var(--u));cursor:pointer;position:relative;transition:transform .3s cubic-bezier(.3,1.5,.4,1)}
.pen::before{content:'';position:absolute;left:50%;top:0;transform:translateX(-50%);border-left:calc(7*var(--u)) solid transparent;border-right:calc(7*var(--u)) solid transparent;border-bottom:calc(16*var(--u)) solid var(--c)}
.pen::after{content:'';position:absolute;left:50%;bottom:calc(2*var(--u));transform:translateX(-50%);width:calc(9*var(--u));height:calc(9*var(--u));border-radius:50%;background:var(--c)}
.pen.on{transform:translateY(calc(-7*var(--u))) scale(1.14)}
.ball{position:absolute;right:calc(52*var(--u));bottom:calc(26*var(--u));width:calc(38*var(--u));height:calc(38*var(--u));border-radius:50%;background:radial-gradient(circle at 34% 28%,#bfe3ff,#2f9df0 55%,#0a6cff);box-shadow:0 calc(12*var(--u)) calc(24*var(--u)) rgba(10,108,255,.4);transition:background .4s}
</style><div class="stage"><div class="card">
<svg class="canvas" viewBox="0 0 480 300">
<path d="M64 168 C 140 84, 216 66, 286 104 C 340 134, 378 178, 414 196" stroke="#0a84ff" stroke-width="7"/>
<circle cx="424" cy="200" r="7" fill="#0a84ff"/>
</svg>
<div class="tools"></div>
<div class="ball"></div>
</div></div>`;
      const q=s=>root.querySelector(s);
      const svg=q('.canvas'),tools=q('.tools'),ball=q('.ball');
      const colors=[['Blue','#0a84ff'],['Orange','#ff8a3c'],['Yellow','#ffc93c'],['Red','#ff4d6d']];
      let color='#0a84ff',drawing=null;
      colors.forEach(([name,hex],i)=>{
        const pen=document.createElement('div');
        pen.className='pen'+(i===0?' on':'');
        pen.style.setProperty('--c',hex);
        pen.title=name;
        tools.appendChild(pen);
        this.on(pen,'click',()=>{
          color=hex;
          [...tools.children].forEach(p=>p.classList.toggle('on',p===pen));
          ball.style.background=`radial-gradient(circle at 34% 28%,#ffffff88,${hex} 58%,${hex})`;
          this.emit({value:i,label:name});
        });
      });
      const pt=e=>{
        const r=svg.getBoundingClientRect();
        return {x:(e.clientX-r.left)/r.width*480,y:(e.clientY-r.top)/r.height*300};
      };
      this.on(svg,'pointerdown',e=>{
        const p=pt(e);
        drawing=document.createElementNS('http://www.w3.org/2000/svg','path');
        drawing.setAttribute('stroke',color);
        drawing.setAttribute('stroke-width','7');
        drawing.setAttribute('d',`M${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
        svg.appendChild(drawing);
        svg.setPointerCapture(e.pointerId);
      });
      this.on(svg,'pointermove',e=>{
        if(!drawing)return;
        const p=pt(e);
        drawing.setAttribute('d',drawing.getAttribute('d')+` L${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
      });
      this.on(svg,'pointerup',()=>{if(drawing){drawing=null;this.emit({value:1,label:'Stroke'});}});
    }
  }
  customElements.define(tag,El);
})();
