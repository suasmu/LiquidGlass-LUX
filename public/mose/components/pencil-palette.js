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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
:host{color:#1c1e24}
.card{position:absolute;left:50%;top:50%;transform:translate(-50%,-48%);width:calc(470*var(--u));height:calc(280*var(--u));border-radius:calc(26*var(--u));background:#fff;box-shadow:0 calc(24*var(--u)) calc(52*var(--u)) rgba(30,40,80,.12);border:1px solid #eef0f4;overflow:hidden}
.canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
.canvas path{fill:none;stroke-linecap:round;stroke-linejoin:round}
.tools{position:absolute;left:calc(30*var(--u));bottom:calc(20*var(--u));display:flex;align-items:center;gap:calc(20*var(--u));background:rgba(255,255,255,.94);border:1px solid #eceef3;box-shadow:0 calc(14*var(--u)) calc(32*var(--u)) rgba(30,40,80,.16);border-radius:99px;padding:calc(14*var(--u)) calc(26*var(--u));backdrop-filter:blur(10px);transition:opacity .3s,transform .45s cubic-bezier(.28,1.55,.36,1)}
.card:not(.open) .tools{opacity:0;transform:translateY(calc(16*var(--u))) scale(.8);pointer-events:none}
.pen{width:calc(22*var(--u));height:calc(30*var(--u));cursor:pointer;position:relative;transition:transform .3s cubic-bezier(.3,1.5,.4,1)}
.pen::before{content:'';position:absolute;left:50%;top:0;transform:translateX(-50%);border-left:calc(7*var(--u)) solid transparent;border-right:calc(7*var(--u)) solid transparent;border-bottom:calc(16*var(--u)) solid var(--c)}
.pen::after{content:'';position:absolute;left:50%;bottom:calc(2*var(--u));transform:translateX(-50%);width:calc(9*var(--u));height:calc(9*var(--u));border-radius:50%;background:var(--c)}
.pen.on{transform:translateY(calc(-7*var(--u))) scale(1.16)}
.ball{position:absolute;left:calc(272*var(--u));bottom:calc(24*var(--u));width:calc(40*var(--u));height:calc(40*var(--u));border-radius:50%;box-shadow:0 calc(12*var(--u)) calc(24*var(--u)) rgba(30,40,80,.28);transition:background .4s,opacity .3s,transform .45s cubic-bezier(.28,1.55,.36,1)}
.card:not(.open) .ball{opacity:0;transform:scale(.6)}
.pencil-btn{position:absolute;right:calc(30*var(--u));bottom:calc(24*var(--u));width:calc(50*var(--u));height:calc(50*var(--u));border-radius:50%;border:1px solid #eceef3;background:rgba(255,255,255,.95);box-shadow:0 calc(14*var(--u)) calc(30*var(--u)) rgba(30,40,80,.18);display:grid;place-items:center;cursor:pointer;transition:all .35s cubic-bezier(.3,1.6,.4,1);z-index:4;opacity:0}
.card:not(.open) .pencil-btn{opacity:1}
.pencil-btn svg{width:calc(23*var(--u));height:calc(23*var(--u))}
</style><div class="stage"><div class="card open">
<svg class="canvas" viewBox="0 0 512 300">
<path class="s-yellow" d="M52 178 C 150 108, 300 96, 452 176" stroke="#ffc93c" stroke-width="17" opacity=".55"/>
<path class="s-blue" d="M52 176 C 130 84, 220 72, 300 128 C 366 174, 416 186, 452 158" stroke="#0a84ff" stroke-width="8"/>
<path class="s-orange" d="M52 176 C 150 238, 300 244, 452 140" stroke="#ff7a1a" stroke-width="8"/>
<circle class="tip" cx="452" cy="140" r="8" fill="#ff7a1a"/>
</svg>
<div class="tools"></div><div class="ball"></div>
<button class="pencil-btn" title="Squeeze to summon palette"><svg viewBox="0 0 24 24" fill="none" stroke="#1c1e24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg></button>
</div></div>`;
      const q=s=>root.querySelector(s);
      const svg=q('.canvas'),tools=q('.tools'),ball=q('.ball'),card=q('.card');
      const colors=[['Blue','#0a84ff'],['Orange','#ff7a1a'],['Yellow','#ffc93c'],['Red','#ff4d6d']];
      let color='#0a84ff',drawing=null;
      const paintBall=hex=>{ball.style.background=
        `radial-gradient(circle at 34% 28%,rgba(255,255,255,.85),${hex} 58%,${hex})`;};
      paintBall('#ffc93c');
      colors.forEach(([name,hex],i)=>{
        const pen=document.createElement('div');
        pen.className='pen'+(i===2?' on':'');
        pen.style.setProperty('--c',hex);pen.title=name;
        tools.appendChild(pen);
        this.on(pen,'click',()=>{
          color=hex;pauseAuto();
          [...tools.children].forEach(p=>p.classList.toggle('on',p===pen));
          paintBall(hex);this.emit({value:i,label:name});
        });
      });
      this.on(q('.pencil-btn'),'click',()=>{
        card.classList.add('open');this.emit({value:1,label:'Palette open'});});
      // squeeze: double-tap card toggles palette
      let lastTap=0;
      this.on(card,'pointerdown',e=>{
        const now=performance.now();
        if(now-lastTap<320 && !e.target.closest('.tools')){
          card.classList.toggle('open');
          this.emit({value:card.classList.contains('open')?1:0,label:'Palette'});
        }
        lastTap=now;
      });
      // ink choreography: blue, orange, yellow strokes draw in, fade, repeat
      const strokes=[q('.s-blue'),q('.s-orange'),q('.s-yellow')];
      const lens=strokes.map(p=>p.getTotalLength());
      strokes.forEach((p,i)=>{p.style.strokeDasharray=lens[i];p.style.strokeDashoffset=lens[i];});
      const tip=q('.tip');
      let auto=true,idle=null,t0=performance.now();
      const pauseAuto=()=>{auto=false;strokes.forEach(p=>p.style.strokeDashoffset=0);
        tip.style.opacity=0;
        if(idle)clearTimeout(idle);
        idle=setTimeout(()=>{auto=true;t0=performance.now();},10000);this._timers.push(idle);};
      this.every(50,()=>{
        if(!auto)return;
        const t=((performance.now()-t0)/1000)%7.2;
        const spans=[[0,1.5],[1.6,3.1],[3.2,4.4]];
        strokes.forEach((p,i)=>{
          const [a,b]=spans[i];
          let f=t<a?0:t>b?1:(t-a)/(b-a);
          f=f*f*(3-2*f);
          p.style.strokeDashoffset=String(lens[i]*(1-f));
          p.style.opacity=(i===2?.55:1)*(t>6.2?Math.max(0,1-(t-6.2)/.7):1);
          if(t>=a&&t<=b){
            const pt=p.getPointAtLength(lens[i]*f);
            tip.setAttribute('cx',pt.x);tip.setAttribute('cy',pt.y);
            tip.setAttribute('fill',colors[[0,1,2][i]][1]);tip.style.opacity=1;
            [...tools.children].forEach((pen,j)=>pen.classList.toggle('on',j===i));
            paintBall(colors[i][1]);
          }
        });
        if(t>4.4)tip.style.opacity=0;
      });
      const pt=e=>{
        const r=svg.getBoundingClientRect();
        return {x:(e.clientX-r.left)/r.width*512,y:(e.clientY-r.top)/r.height*300};
      };
      this.on(svg,'pointerdown',e=>{
        pauseAuto();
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
