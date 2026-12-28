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
.tools{position:absolute;left:50%;bottom:calc(24*var(--u));transform:translateX(-62%) translateY(calc(18*var(--u))) scale(.55);transform-origin:88% 120%;display:flex;align-items:center;gap:calc(16*var(--u));background:rgba(255,255,255,.92);border:1px solid #eceef3;box-shadow:0 calc(14*var(--u)) calc(32*var(--u)) rgba(30,40,80,.16);border-radius:99px;padding:calc(12*var(--u)) calc(22*var(--u));backdrop-filter:blur(10px);opacity:0;pointer-events:none;transition:opacity .28s,transform .45s cubic-bezier(.28,1.55,.36,1)}
.card.open .tools{opacity:1;pointer-events:auto;transform:translateX(-62%) translateY(0) scale(1)}
.pencil-btn{position:absolute;right:calc(34*var(--u));bottom:calc(22*var(--u));width:calc(52*var(--u));height:calc(52*var(--u));border-radius:50%;border:1px solid #eceef3;background:rgba(255,255,255,.95);box-shadow:0 calc(14*var(--u)) calc(30*var(--u)) rgba(30,40,80,.2);display:grid;place-items:center;cursor:pointer;transition:transform .35s cubic-bezier(.3,1.6,.4,1),background .3s;z-index:4}
.pencil-btn svg{width:calc(24*var(--u));height:calc(24*var(--u))}
.pencil-btn:active{transform:scale(.88)}
.card.open .pencil-btn{background:#0a84ff;transform:rotate(-14deg)}
.card.open .pencil-btn svg{stroke:#fff}
.thick{display:flex;align-items:center;gap:calc(9*var(--u));padding-left:calc(14*var(--u));border-left:1px solid #e8eaf0}
.thick input{width:calc(74*var(--u));accent-color:#0a84ff;cursor:pointer}
.thick .dot{border-radius:50%;background:var(--c,#0a84ff);flex:none;transition:all .2s}
.hint{position:absolute;left:calc(22*var(--u));top:calc(18*var(--u));color:#a8adb9;font-size:calc(13*var(--u));font-weight:560;white-space:nowrap}
.pen{width:calc(24*var(--u));height:calc(30*var(--u));cursor:pointer;position:relative;transition:transform .3s cubic-bezier(.3,1.5,.4,1)}
.pen::before{content:'';position:absolute;left:50%;top:0;transform:translateX(-50%);border-left:calc(7*var(--u)) solid transparent;border-right:calc(7*var(--u)) solid transparent;border-bottom:calc(16*var(--u)) solid var(--c)}
.pen::after{content:'';position:absolute;left:50%;bottom:calc(2*var(--u));transform:translateX(-50%);width:calc(9*var(--u));height:calc(9*var(--u));border-radius:50%;background:var(--c)}
.pen.on{transform:translateY(calc(-7*var(--u))) scale(1.14)}
.ball{position:absolute;right:calc(30*var(--u));top:calc(26*var(--u));width:calc(38*var(--u));height:calc(38*var(--u));border-radius:50%;background:radial-gradient(circle at 34% 28%,#bfe3ff,#2f9df0 55%,#0a6cff);box-shadow:0 calc(12*var(--u)) calc(24*var(--u)) rgba(10,108,255,.4);transition:background .4s}
</style><div class="stage"><div class="card">
<svg class="canvas" viewBox="0 0 480 300">
<path d="M64 168 C 140 84, 216 66, 286 104 C 340 134, 378 178, 414 196" stroke="#0a84ff" stroke-width="7"/>
<circle cx="424" cy="200" r="7" fill="#0a84ff"/>
</svg>
<div class="tools"></div>
<button class="pencil-btn" title="Squeeze to summon palette"><svg viewBox="0 0 24 24" fill="none" stroke="#1c1e24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg></button>
<div class="ball"></div>
<div class="hint">Tap the pencil to summon the palette</div>
</div></div>`;
      const q=s=>root.querySelector(s);
      const svg=q('.canvas'),tools=q('.tools'),ball=q('.ball');
      const colors=[['Blue','#0a84ff'],['Orange','#ff8a3c'],['Yellow','#ffc93c'],['Red','#ff4d6d']];
      let color='#0a84ff',drawing=null,thickness=7;
      colors.forEach(([name,hex],i)=>{
        const pen=document.createElement('div');
        pen.className='pen'+(i===0?' on':'');
        pen.style.setProperty('--c',hex);
        pen.title=name;
        tools.appendChild(pen);
        this.on(pen,'click',()=>{
          color=hex;
          [...tools.children].forEach(p=>p.classList.toggle('on',p===pen));
          ball.style.background=`radial-gradient(circle at 34% 28%,#ffffff88,${hex} 58%,${hex})`;paintDot();
          this.emit({value:i,label:name});
        });
      });
      // brush thickness control inside the palette
      const thick=document.createElement('div');thick.className='thick';
      thick.innerHTML='<span class="dot"></span><input type="range" min="2" max="18" step="1" value="7">';
      tools.appendChild(thick);
      const dot=thick.querySelector('.dot'),range=thick.querySelector('input');
      const paintDot=()=>{const s=Math.max(4,thickness*1.15);
        dot.style.width=`calc(${s}*var(--u))`;dot.style.height=`calc(${s}*var(--u))`;
        dot.style.background=color;};
      paintDot();
      this.on(range,'input',()=>{thickness=+range.value;paintDot();
        this.emit({value:thickness,label:'Brush size'});});
      // squeeze-to-summon: tap pencil, palette pops / stows
      const card=q('.card'),pencilBtn=q('.pencil-btn');
      this.on(pencilBtn,'click',()=>{
        const open=card.classList.toggle('open');
        q('.hint').textContent=open?'Tap again to stow':'Tap the pencil to summon the palette';
        this.emit({value:open?1:0,label:open?'Palette open':'Palette closed'});
      });
      const auto=setTimeout(()=>{card.classList.add('open');
        q('.hint').textContent='Tap again to stow';},850);
      this._timers.push(auto);
      const pt=e=>{
        const r=svg.getBoundingClientRect();
        return {x:(e.clientX-r.left)/r.width*480,y:(e.clientY-r.top)/r.height*300};
      };
      this.on(svg,'pointerdown',e=>{
        const p=pt(e);
        drawing=document.createElementNS('http://www.w3.org/2000/svg','path');
        drawing.setAttribute('stroke',color);
        drawing.setAttribute('stroke-width',String(thickness));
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
