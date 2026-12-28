(() => {
  const tag='motion-parametric-eq';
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
.eq{position:absolute;left:50%;top:calc(184*var(--u));transform:translate(-50%,-50%);width:calc(502*var(--u));height:calc(232*var(--u))}
.eq svg{width:100%;height:100%;display:block;overflow:visible}.bars{opacity:.85}
.knob{position:absolute;width:calc(40*var(--u));height:calc(40*var(--u));border-radius:50%;background:radial-gradient(circle at 38% 32%,#ffffff,var(--c) 72%);border:calc(3*var(--u)) solid var(--c);box-shadow:0 calc(8*var(--u)) calc(20*var(--u)) rgba(30,50,110,.22),inset 0 1px 0 #fff;transform:translate(-50%,-50%);cursor:grab;touch-action:none;display:grid;place-items:center}
.knob::after{content:'\u2194';color:#fff;font-size:calc(15*var(--u));font-weight:800;line-height:1}
.knob:active{cursor:grabbing}
.db{display:none;position:absolute;transform:translate(-50%,-190%);background:rgba(28,30,38,.88);color:#fff;font-size:calc(11*var(--u));font-weight:700;font-variant-numeric:tabular-nums;padding:calc(3*var(--u)) calc(8*var(--u));border-radius:99px;pointer-events:none;white-space:nowrap}
.seg{position:absolute;left:50%;bottom:calc(40*var(--u));transform:translateX(-50%);display:flex;background:rgba(120,125,145,.13);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(13.5*var(--u));font-weight:560;color:#8a8e99;padding:calc(9*var(--u)) calc(30*var(--u));border-radius:99px;cursor:pointer;transition:all .35s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#1c1e24;box-shadow:0 calc(4*var(--u)) calc(14*var(--u)) rgba(30,35,60,.15)}
</style><div class="stage">
<div class="eq">
<svg viewBox="0 0 502 232">
<defs><linearGradient id="eqg" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#2f9df0"/><stop offset=".55" stop-color="#5e7cf5"/><stop offset="1" stop-color="#c05df0"/>
</linearGradient></defs>
<g class="bars"></g>
<path class="curve" fill="none" stroke="url(#eqg)" stroke-width="3.5" stroke-linecap="round"/>
</svg>
</div>
<div class="seg"><button>Flat</button><button class="on">Warm</button><button>Studio</button></div>
</div>`;
      const q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)];
      const eq=q('.eq'),barsG=q('.bars'),curve=q('.curve');
      const W=502,H=232,base=220;
      const nodeX=[108,251,394];
      const nodeC=['#2f9df0','#5e7cf5','#c05df0'];
      let gains=[.65,.18,-.3],target=[.65,.18,-.3]; // -1..1, Flat initial; gains ease toward target
      const barCount=44,bars=[];
      for(let i=0;i<barCount;i++){
        const r=document.createElementNS('http://www.w3.org/2000/svg','rect');
        const x=8+i*(W-16)/(barCount-1);
        r.setAttribute('x',x-4);r.setAttribute('width',8);r.setAttribute('rx',4);
        r.setAttribute('fill',i<barCount/2?'#7cc7f5':'#c99bf5');
        r.setAttribute('opacity','.75');
        barsG.appendChild(r);bars.push(r);
      }
      const gainAt=x=>{
        // smooth interpolation through three nodes, flat at edges
        const pts=[[0,0],[nodeX[0],gains[0]],[nodeX[1],gains[1]],[nodeX[2],gains[2]],[W,0]];
        for(let i=0;i<pts.length-1;i++){
          const [x1,g1]=pts[i],[x2,g2]=pts[i+1];
          if(x>=x1&&x<=x2){const t=(x-x1)/(x2-x1),s=t*t*(3-2*t);return g1+(g2-g1)*s;}
        }
        return 0;
      };
      const knobs=nodeX.map((x,i)=>{
        const k=document.createElement('div');
        k.className='knob';k.style.setProperty('--c',nodeC[i]);
        eq.appendChild(k);return k;
      });
      const dbs=nodeX.map(()=>{const d=document.createElement('div');
        d.className='db';eq.appendChild(d);return d;});
      let t0=performance.now();
      const draw=()=>{
        const t=(performance.now()-t0)/1000;
        let d='';
        for(let x=0;x<=W;x+=8){
          const y=96-gainAt(x)*58;
          d+=(x===0?'M':'L')+x+' '+y.toFixed(1)+' ';
        }
        curve.setAttribute('d',d);
        bars.forEach((r,i)=>{
          const x=8+i*(W-16)/(barCount-1);
          // live spectrum: bars dance, amplitude scaled by band gain,
          // so dragging a node grows/shrinks its bars in real time
          const g=gainAt(x);
          const dance=.55+.45*Math.sin(i*.62+t*3.1)*Math.sin(i*.23-t*1.7);
          const h=Math.max(10,(118+g*58)*(0.92+0.08*dance));
          r.setAttribute('y',base-h);r.setAttribute('height',h);
          r.setAttribute('opacity',(.45+Math.max(0,g)*.5).toFixed(2));
        });
        knobs.forEach((k,i)=>{
          k.style.left=`calc(${nodeX[i]}*var(--u))`;
          k.style.top=`calc(${96-gains[i]*58}*var(--u))`;
          dbs[i].style.left=k.style.left;dbs[i].style.top=k.style.top;
          const db=gains[i]*12;
          dbs[i].textContent=(db>0?'+':'')+db.toFixed(1)+' dB';
        });
      };
      draw();
      // realtime loop: ease gains to target (presets glide) + redraw bars
      this.every(50,()=>{
        let moving=false;
        gains=gains.map((g,i)=>{const d=target[i]-g;
          if(Math.abs(d)>.002)moving=true;return g+d*.2;});
        draw();
      });

      let auto=true,idle=null,pi=1;const order=['Flat','Warm','Studio'];
      const pauseAuto=()=>{auto=false;if(idle)clearTimeout(idle);
        idle=setTimeout(()=>{auto=true;},9000);this._timers.push(idle);};
      this.every(2600,()=>{
        if(!auto)return;pi=(pi+1)%3;const name=order[pi];
        target=[...presets[name]];
        qa('.seg button').forEach(b=>b.classList.toggle('on',b.textContent===name));
      });
      knobs.forEach((k,i)=>{
        let drag=false;
        this.on(k,'pointerdown',e=>{pauseAuto();drag=true;k.setPointerCapture(e.pointerId);});
        this.on(k,'pointermove',e=>{
          if(!drag)return;
          const r=eq.getBoundingClientRect(),u=r.width/W;
          const y=(e.clientY-r.top)/u;
          gains[i]=target[i]=Math.max(-1,Math.min(1,(96-y)/58));
          qa('.seg button').forEach(b=>b.classList.remove('on'));
          draw();
        });
        this.on(k,'pointerup',()=>{drag=false;this.emit({value:Math.round(gains[i]*12),label:'Band '+(i+1)});});
      });
      const presets={Flat:[0,0,0],Warm:[.65,.18,-.3],Studio:[-.25,.4,.7]};
      qa('.seg button').forEach(btn=>this.on(btn,'click',()=>{pauseAuto();pi=order.indexOf(btn.textContent);
        qa('.seg button').forEach(b=>b.classList.toggle('on',b===btn));
        target=[...presets[btn.textContent]]; // bars glide via realtime loop
        this.emit({value:target[0],label:btn.textContent});
      }));
    }
  }
  customElements.define(tag,El);
})();
