(() => {
  const tag = 'motion-track-lab-v2';
  if (customElements.get(tag)) return;
  // Ten portrait works on a horizontal ring. Per card angle a (36deg apart):
  // tx = 43*sin(a) % of stage, rotateY = -70*sin(a) deg, scale = .84+.16*cos(a).
  // Cards are 29% wide so side cards clear the centre card (their labels
  // were covered/clipped) while their outer edge stays inside the stage.
  // All fixed sizes scale with container width (--u), narrow screens included.
  // Snap/inertia settle lerps 27.4% of the remaining angle per 60fps frame.
  const photos = ['amber','coast','alpine','den','flower','mono','pearl','pink','sage','cover'];
  const names = ['Amber','Coast','Alpine','Den','Bloom','Mono','Pearl','Pink','Sage','Cover'];
  const STEP = 36, LERP = 0.274;
  class El extends HTMLElement {
    static observedAttributes = ['label'];
    constructor(){super();this.attachShadow({mode:'open'});this._cl=[];this._raf=0;}
    connectedCallback(){this.mount();}
    disconnectedCallback(){this._cl.forEach(f=>f());this._cl=[];cancelAnimationFrame(this._raf);}
    emit(d){this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:d}));}
    mount(){
      const root=this.shadowRoot, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      root.innerHTML=`<style>
:host{display:block;width:min(560px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,sans-serif;color:#18191e;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/560)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(330*var(--u));perspective:calc(900*var(--u));overflow:hidden;border-radius:calc(20*var(--u));background:linear-gradient(180deg,#f4f6fa,#e9edf4);cursor:grab;touch-action:none;user-select:none}
.stage:active{cursor:grabbing}
.stage:focus{outline:none}.stage:focus-visible{outline:2px solid #5883ff;outline-offset:3px}
.card{position:absolute;left:50%;top:50%;width:29%;aspect-ratio:3/4.6;border-radius:calc(14*var(--u));overflow:hidden;background:#dfe3ea;box-shadow:0 calc(18*var(--u)) calc(36*var(--u)) rgba(30,35,55,.20);will-change:transform;pointer-events:none}
.card img{width:100%;height:100%;object-fit:cover;display:block;-webkit-user-drag:none}
.cap{position:absolute;left:0;right:0;bottom:0;padding:calc(22*var(--u)) calc(12*var(--u)) calc(10*var(--u));color:#fff;font-size:calc(13*var(--u));white-space:nowrap;font-weight:650;letter-spacing:.02em;background:linear-gradient(transparent,rgba(10,12,20,.55))}
.dots{display:none}
.dots i{width:calc(6*var(--u));height:calc(6*var(--u));border-radius:99px;background:#c9cedb;transition:all .3s}
.dots i.on{width:calc(18*var(--u));background:#18191e}
@media(prefers-reduced-motion:reduce){.dots i{transition:none}}
</style>
<div class="stage" tabindex="0" role="listbox" aria-label="Track Lab, drag or use arrow keys">
${photos.map((p,i)=>`<div class="card" role="option" aria-label="${names[i]}"><img src="/mose/media/${p}.webp" alt="${names[i]}" draggable="false"><div class="cap">${names[i]}</div></div>`).join('')}
</div>
<div class="dots">${photos.map(()=>'<i></i>').join('')}</div>`;
      const stage=root.querySelector('.stage');
      const cards=[...root.querySelectorAll('.card')], dots=[...root.querySelectorAll('.dots i')];
      let base=0, target=0, vel=0, dragging=false, moved=0, lastX=0, lastT=0, downX=0, idx=0, tilt=0;
      const wrap180=a=>((a+180)%360+360)%360-180;
      const render=()=>{
        const w=stage.clientWidth||560;
        cards.forEach((c,i)=>{
          const a=(i*STEP+base)*Math.PI/180, s=Math.sin(a), co=Math.cos(a);
          const tx=0.43*s*w, ry=-70*s+tilt*9, rz=tilt*1.1*(1-Math.abs(s)*0.4), sc=0.84+0.16*co;
          c.style.transform=`translate(-50%,-50%) translateX(${tx.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
          c.style.zIndex=String(100+Math.round(co*50));
          const back=Math.max(0,-co);
          // No blur(): a per-frame blur filter on ten large cards (times the
          // live-thumb + expanded copies) could take the whole page white
          // under load (batch5). Brightness/saturate carry the depth alone.
          c.style.filter=`brightness(${(0.72+0.28*((co+1)/2)).toFixed(3)}) saturate(${(1-back*0.45).toFixed(3)})`;
          c.setAttribute('aria-selected', i===idx?'true':'false');
        });
        dots.forEach((d,i)=>d.classList.toggle('on',i===idx));
      };
      const settleIdx=()=>{
        const n=((Math.round(-target/STEP)%10)+10)%10;
        if(n!==idx){idx=n;this.emit({value:idx,label:names[idx]});}
      };
      // The loop only runs while something is moving. The old version
      // re-rendered ten filtered cards on every rAF forever (live thumb +
      // expanded copy at once), which under load ended in a white page.
      let prev=0, running=false;
      const loop=now=>{
        const dt=prev?Math.min(50,now-prev):16.7; prev=now;
        if(!dragging){
          if(Math.abs(vel)>0.02){ // inertia, then hand over to snap
            base+=vel*(dt/16.7); vel*=Math.pow(0.94,dt/16.7);
            target=Math.round(base/STEP)*STEP;
          }else vel=0;
          const k=reduced?1:1-Math.pow(1-LERP,dt/16.7); // 27.4%/frame lerp
          base+=(target-base)*k;
          if(Math.abs(target-base)<0.01){base=target;}
        }
        tilt+=(((dragging?vel*0.12:wrap180(target-base)*0.06))-tilt)*Math.min(1,dt/90);
        if(Math.abs(tilt)<0.001)tilt=0;
        render(); settleIdx();
        if(dragging||vel!==0||base!==target||tilt!==0){
          this._raf=requestAnimationFrame(loop);
        }else{ running=false; prev=0; this._raf=0; }
      };
      const kick=()=>{ if(!running){ running=true; prev=0; this._raf=requestAnimationFrame(loop); } };
      const on=(el,ev,f,o)=>{el.addEventListener(ev,f,o);this._cl.push(()=>el.removeEventListener(ev,f,o));};
      on(stage,'pointerdown',e=>{
        dragging=true;moved=0;downX=lastX=e.clientX;lastT=performance.now();vel=0;
        stage.setPointerCapture(e.pointerId); kick();
      });
      on(stage,'pointermove',e=>{
        if(!dragging)return;
        const dx=e.clientX-lastX, now=performance.now(), dt=Math.max(1,now-lastT);
        moved+=Math.abs(dx);
        const deg=dx*(STEP/(150*(stage.clientWidth||560)/560)); // 150u drag = one card, scales with width
        base+=deg; target=base;
        vel=vel*0.7+(deg/(dt/16.7))*0.3;
        lastX=e.clientX;lastT=now; kick();
      });
      const up=e=>{
        if(!dragging)return; dragging=false;
        if(moved<6){ // click left/right half steps one card
          const r=stage.getBoundingClientRect();
          target=Math.round(base/STEP)*STEP+((e.clientX-r.left)<r.width/2?STEP:-STEP);
          vel=0;
        }else if(Math.abs(vel)<=0.02){
          target=Math.round(base/STEP)*STEP;
        } // else inertia carries, loop snaps
        kick();
      };
      on(stage,'pointerup',up); on(stage,'pointercancel',up);
      on(stage,'wheel',e=>{
        e.preventDefault();
        target=Math.round(target/STEP)*STEP+(e.deltaY+e.deltaX>0?-STEP:STEP); vel=0; kick();
      },{passive:false});
      on(stage,'keydown',e=>{
        if(e.key==='ArrowRight'){target=Math.round(target/STEP)*STEP-STEP;vel=0;e.preventDefault();kick();}
        if(e.key==='ArrowLeft'){target=Math.round(target/STEP)*STEP+STEP;vel=0;e.preventDefault();kick();}
      });
      render();
    }
  }
  customElements.define(tag,El);
})();
