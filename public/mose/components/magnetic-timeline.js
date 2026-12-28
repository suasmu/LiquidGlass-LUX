(() => {
  const tag='motion-magnetic-timeline';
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
      const bars=(n,seed)=>Array.from({length:n},(_,i)=>{
        const h=8+Math.abs(Math.sin(i*1.7+seed)*20)+((i*7+seed)%5);
        return `<i style="height:calc(${h.toFixed(0)}*var(--u))"></i>`;
      }).join('');
      root.innerHTML=`<style>
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#1c1e24;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
.card{position:absolute;left:50%;top:50%;transform:translate(-50%,-48%);width:calc(504*var(--u));padding:calc(30*var(--u)) calc(24*var(--u)) calc(24*var(--u));border-radius:calc(26*var(--u));background:#fff;box-shadow:0 calc(24*var(--u)) calc(52*var(--u)) rgba(30,40,80,.13);border:1px solid #eef0f4}
.track{position:relative}.track::before{content:'';position:absolute;left:0;right:0;top:calc(-20*var(--u));height:calc(9*var(--u));background:repeating-linear-gradient(90deg,#d8dbe3 0 1.5px,transparent 1.5px calc(62*var(--u)))}
.clips{position:relative;height:calc(80*var(--u))}
.clip{height:calc(80*var(--u));border-radius:calc(14*var(--u));overflow:hidden;position:absolute;top:0;transition:left .8s cubic-bezier(.28,1.2,.36,1),width .8s cubic-bezier(.28,1.2,.36,1)}
.clip svg{position:absolute;inset:0;width:100%;height:100%}
.c1{background:linear-gradient(150deg,#8fd0f8,#45aef2)}
.c2{background:linear-gradient(150deg,#ffd08a,#ffa04f)}
.c3{background:linear-gradient(150deg,#d8b4f8,#a87ef0)}
.clip .tag{display:none;position:absolute;left:calc(10*var(--u));bottom:calc(8*var(--u));color:rgba(255,255,255,.95);font-size:calc(11*var(--u));font-weight:700;text-shadow:0 1px 6px rgba(0,0,0,.25);pointer-events:none}
.trim{position:absolute;right:0;top:0;bottom:0;width:calc(16*var(--u));cursor:ew-resize;touch-action:none;z-index:3;display:grid;place-items:center}
.trim i{width:calc(4*var(--u));height:calc(30*var(--u));border-radius:99px;background:rgba(255,255,255,.0);transition:all .2s}
.clip:hover .trim i,.trim.drag i{background:rgba(255,255,255,.95);height:calc(44*var(--u));box-shadow:0 0 0 calc(3*var(--u)) rgba(255,255,255,.35)}
.xfade{position:absolute;top:0;height:calc(80*var(--u));width:calc(44*var(--u));border-radius:calc(12*var(--u));z-index:2;pointer-events:none;opacity:0;transition:opacity .25s;box-shadow:inset 0 0 0 calc(1.5*var(--u)) rgba(255,255,255,.8)}
.xfade.show{opacity:1}
.xfade span{position:absolute;left:50%;top:calc(-24*var(--u));transform:translateX(-50%);background:rgba(28,30,38,.9);color:#fff;font-size:calc(10.5*var(--u));font-weight:650;padding:calc(4*var(--u)) calc(9*var(--u));border-radius:99px;white-space:nowrap}
.audio{position:relative;height:calc(42*var(--u));margin-top:calc(10*var(--u))}
.wave{position:absolute;top:0;height:calc(42*var(--u));border-radius:calc(10*var(--u));display:flex;align-items:center;gap:calc(3*var(--u));padding:0 calc(10*var(--u));overflow:hidden;transition:left .8s cubic-bezier(.28,1.2,.36,1),width .8s cubic-bezier(.28,1.2,.36,1)}
.wave i{width:calc(3*var(--u));border-radius:99px;flex:none}
.w1{background:#eef7ee}.w1 i{background:#34c759}
.w2{background:#eef7ee}.w2 i{background:#2fbf71}
.w3{background:#e8f4fc}.w3 i{background:#3aa0e8}
.hint{display:none;position:absolute;left:50%;bottom:calc(26*var(--u));transform:translateX(-50%);color:#a8adb9;font-size:calc(13*var(--u));font-weight:560;white-space:nowrap}
.playhead{transition:left .8s cubic-bezier(.28,1.2,.36,1);position:absolute;top:calc(-24*var(--u));bottom:calc(-10*var(--u));width:calc(26*var(--u));background:rgba(255,255,255,.38);border:1px solid rgba(140,200,255,.65);backdrop-filter:blur(6px);border-radius:99px;transform:translateX(-50%);cursor:ew-resize;touch-action:none;z-index:4;box-shadow:0 calc(10*var(--u)) calc(26*var(--u)) rgba(10,108,255,.22)}
.playhead::before{content:'';position:absolute;left:50%;top:calc(5*var(--u));transform:translateX(-50%);width:calc(13*var(--u));height:calc(13*var(--u));border-radius:50%;background:#38b6f6;box-shadow:inset 0 0 0 calc(3*var(--u)) #fff,0 calc(3*var(--u)) calc(9*var(--u)) rgba(10,132,255,.5)}
.playhead.snapped::before{transform:translateX(-50%) scale(1.25)}.playhead::after{content:'';position:absolute;left:50%;top:calc(22*var(--u));bottom:calc(8*var(--u));width:calc(2.5*var(--u));transform:translateX(-50%);background:#0a84ff;border-radius:99px}
.time{display:none;position:absolute;right:calc(26*var(--u));top:calc(14*var(--u));font-size:calc(12*var(--u));font-weight:650;color:#9a9eaa;font-variant-numeric:tabular-nums}
</style><div class="stage"><div class="card">
<div class="time">00:03.2</div>
<div class="track">
<div class="clips">
<div class="clip c1"><svg viewBox="0 0 140 74" preserveAspectRatio="none"><path d="M0 52 C 30 30, 55 58, 85 40 S 125 26, 140 34 L140 74 L0 74Z" fill="rgba(255,255,255,.35)"/></svg><div class="tag"></div><div class="trim" data-i="0"><i></i></div></div>
<div class="clip c2"><svg viewBox="0 0 190 74" preserveAspectRatio="none"><path d="M0 46 C 45 18, 80 60, 120 36 S 170 22, 190 30 L190 74 L0 74Z" fill="rgba(255,255,255,.35)"/></svg><div class="tag"></div><div class="trim" data-i="1"><i></i></div></div>
<div class="clip c3"><svg viewBox="0 0 160 74" preserveAspectRatio="none"><path d="M0 50 C 40 28, 75 56, 110 38 S 145 26, 160 32 L160 74 L0 74Z" fill="rgba(255,255,255,.35)"/></svg><div class="tag"></div><div class="trim" data-i="2"><i></i></div></div>
<div class="xfade"><span>Crossfade</span></div>
</div>
<div class="audio">
<div class="wave w1">${bars(16,2)}</div>
<div class="wave w2">${bars(24,5)}</div>
<div class="wave w3">${bars(20,9)}</div>
</div>
<div class="playhead"></div>
</div></div><div class="hint">Drag a clip edge · ripple trim</div></div>`;
      const q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)];
      const track=q('.track'),head=q('.playhead'),time=q('.time'),xfade=q('.xfade');
      // ripple trim state: clip widths in design units, gap 8, track 460
      const GAP=8,TRACK=456,names=['A','B','C'];
      const grads=[['#7cc7f5','#2f9df0'],['#ffc46b','#ff8a3c'],['#c99bf5','#8b5cf6']];
      let widths=[118,162,160],snaps=[0,.26,.62,1],frac=.16,drag=false,trimming=false;
      const layout=()=>{
        let x=0;const bounds=[0];
        widths.forEach((w,i)=>{
          const clip=qa('.clip')[i],wave=qa('.wave')[i];
          clip.style.left=`calc(${x}*var(--u))`;clip.style.width=`calc(${w}*var(--u))`;
          wave.style.left=`calc(${x}*var(--u))`;wave.style.width=`calc(${w}*var(--u))`;
          clip.querySelector('.tag').textContent=names[i]+' · '+(w/TRACK*20).toFixed(1)+'s';
          x+=w+GAP;bounds.push(Math.min(1,(x-GAP)/TRACK));
        });
        snaps=bounds;
      };
      const render=()=>{
        head.style.left=(frac*100)+'%';
        const total=widths.reduce((a,b)=>a+b,0)+GAP*2;
        const sec=frac*(total/TRACK*20);
        time.textContent='00:'+String(Math.floor(sec)).padStart(2,'0')+'.'+Math.floor((sec%1)*10);
      };
      layout();render();
      // drag a clip's right edge: this clip resizes, every later clip
      // ripples along with it, crossfade preview blends at the junction
      qa('.trim').forEach(handle=>{
        const i=+handle.dataset.i;
        this.on(handle,'pointerdown',e=>{
          e.stopPropagation();trimming=true;handle.classList.add('drag');
          handle.setPointerCapture(e.pointerId);
          const x0=e.clientX,w0=widths[i];
          const u=track.getBoundingClientRect().width/TRACK;
          const mv=ev=>{
            const others=widths.reduce((a,b,j)=>a+(j===i?0:b),0)+GAP*2;
            widths[i]=Math.max(56,Math.min(TRACK-others,w0+(ev.clientX-x0)/u));
            layout();render();
            if(i<2){
              const jx=widths.slice(0,i+1).reduce((a,b)=>a+b,0)+GAP*i;
              xfade.style.left=`calc(${jx-22}*var(--u))`;
              xfade.style.background=`linear-gradient(90deg,${grads[i][1]},${grads[i+1][0]})`;
              xfade.querySelector('span').textContent=
                'Crossfade '+Math.min(.9,Math.abs(widths[i]-w0)/60).toFixed(1)+'s';
              xfade.classList.add('show');
            }
          };
          const up=()=>{trimming=false;handle.classList.remove('drag');
            xfade.classList.remove('show');
            handle.removeEventListener('pointermove',mv);
            handle.removeEventListener('pointerup',up);
            this.emit({value:Math.round(widths[i]/TRACK*200)/10,label:'Clip '+names[i]+' trim'});};
          handle.addEventListener('pointermove',mv);
          handle.addEventListener('pointerup',up);
        });
      });
      const move=e=>{
        const r=track.getBoundingClientRect();
        let f=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
        let snapped=false;
        for(const s of snaps){if(Math.abs(f-s)<.035){f=s;snapped=true;break;}}
        frac=f;head.classList.toggle('snapped',snapped);render();
        return snapped;
      };
      this.on(head,'pointerdown',e=>{drag=true;head.setPointerCapture(e.pointerId);move(e);});
      this.on(track,'pointerdown',e=>{if(e.target!==head&&!trimming&&!e.target.closest('.trim')){drag=true;move(e);}});
      this.on(head,'pointermove',e=>{if(drag)move(e);});
      this.on(track,'pointermove',e=>{if(drag)move(e);});
      const up=()=>{if(!drag)return;drag=false;this.emit({value:Math.round(frac*200)/10,label:'Playhead'});};
      this.on(head,'pointerup',up);this.on(track,'pointerup',up);
      // preview choreography: ripple-trim B, crossfade at junction, playhead sweeps
      let auto=true,idle=null,step=0;
      const pauseAuto=()=>{auto=false;if(idle)clearTimeout(idle);
        idle=setTimeout(()=>{auto=true;},9000);this._timers.push(idle);};
      this.on(track,'pointerdown',pauseAuto);
      const seq=[[118,162,160,.62],[96,200,144,.60],[96,200,144,.14],[118,162,160,.62]];
      this.every(2100,()=>{
        if(!auto||drag||trimming)return;
        step=(step+1)%seq.length;
        const [a,b,c,f]=seq[step];
        widths=[a,b,c];frac=f;layout();render();
        if(step===1||step===3){
          const jx=a+GAP+b;
          xfade.style.left=`calc(${jx-22}*var(--u))`;
          xfade.style.background='linear-gradient(90deg,#ff8a3c,#c99bf5)';
          xfade.querySelector('span').textContent='Crossfade 0.6s';
          xfade.classList.add('show');
        }else xfade.classList.remove('show');
      });

    }
  }
  customElements.define(tag,El);
})();
