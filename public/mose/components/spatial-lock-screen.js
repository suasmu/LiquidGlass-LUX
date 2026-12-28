(() => {
  const tag='motion-spatial-lock-screen';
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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#fff;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
.screen{position:absolute;left:50%;top:50%;transform:translate(-50%,-49%);width:calc(410*var(--u));height:calc(262*var(--u));border-radius:calc(32*var(--u));overflow:hidden;box-shadow:0 calc(30*var(--u)) calc(58*var(--u)) rgba(25,45,85,.34)}
.screen img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:74% 50%;transform:scale(1.16);transition:transform .5s cubic-bezier(.25,1,.35,1),filter .8s;will-change:transform}
.screen img.peak{z-index:3;clip-path:polygon(40% 58%,48% 26%,53% 18%,58% 32%,65% 58%);filter:brightness(1.04)}
.stage.unlocked .screen img{filter:brightness(1.14)}
.shade{position:absolute;inset:0;z-index:2;background:linear-gradient(180deg,rgba(10,30,60,.16),rgba(10,30,60,0) 42%,rgba(10,30,60,.22))}
.lock{position:absolute;z-index:4;left:50%;top:calc(16*var(--u));transform:translateX(-50%);width:calc(15*var(--u));height:calc(15*var(--u));transition:transform .5s cubic-bezier(.25,1,.35,1),opacity .5s}
.stage.unlocked .lock{opacity:0}
.time{position:absolute;z-index:2;left:0;right:0;top:calc(26*var(--u));text-align:center;font-size:calc(86*var(--u));font-weight:780;letter-spacing:-.02em;line-height:1;text-shadow:0 calc(4*var(--u)) calc(26*var(--u)) rgba(10,30,60,.35);transition:transform .5s cubic-bezier(.25,1,.35,1),opacity .55s}
.stage.unlocked .time{opacity:0}
.hello{position:absolute;z-index:4;left:0;right:0;top:calc(96*var(--u));text-align:center;font-size:calc(32*var(--u));font-weight:740;opacity:0;transform:translateY(calc(14*var(--u)));transition:transform .5s cubic-bezier(.25,1,.35,1),opacity .55s;text-shadow:0 calc(3*var(--u)) calc(18*var(--u)) rgba(10,30,60,.4)}
.stage.unlocked .hello{opacity:1}
.slide{position:absolute;z-index:4;left:50%;bottom:calc(18*var(--u));transform:translateX(-50%);width:calc(210*var(--u));height:calc(44*var(--u));border-radius:99px;background:rgba(255,255,255,.24);border:1px solid rgba(255,255,255,.6);backdrop-filter:blur(12px);touch-action:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 calc(10*var(--u)) calc(26*var(--u)) rgba(10,30,60,.25)}
.slide .fill{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:99px;background:rgba(255,255,255,.4)}
.knob{position:absolute;left:calc(5*var(--u));top:50%;width:calc(58*var(--u));height:calc(36*var(--u));border-radius:99px;background:rgba(255,255,255,.55);border:1px solid rgba(255,255,255,.75);backdrop-filter:blur(8px);box-shadow:0 calc(4*var(--u)) calc(14*var(--u)) rgba(10,30,60,.3),inset 0 1px 0 #fff;transform:translateY(-50%);cursor:grab;display:grid;place-items:center;color:rgba(255,255,255,.95);font-size:calc(16*var(--u));font-weight:700}
.knob.snap{transition:left .6s cubic-bezier(.28,1.35,.36,1)}
</style><div class="stage"><div class="screen">
<img class="bg" src="/mose/media/alpine.webp" alt="">
<div class="shade"></div>
<div class="time">9:41</div>
<img class="peak" src="/mose/media/alpine.webp" alt="">
<svg class="lock" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><rect x="5" y="10" width="14" height="10" rx="3" fill="#fff" stroke="none"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
<div class="hello">Welcome back</div>
<div class="slide"><div class="fill"></div><div class="knob">&rsaquo;</div></div>
</div></div>`;
      const q=s=>root.querySelector(s);
      const stage=q('.stage'),slide=q('.slide'),knob=q('.knob'),fill=q('.fill');
      const max=210-58-10;
      let drag=false,startX=0,startLeft=5,left=5,unlocked=false,auto=true,idle=null;
      const setLeft=v=>{
        left=Math.max(5,Math.min(5+max,v));
        knob.style.left=`calc(${left}*var(--u))`;
        fill.style.width=`calc(${left+29}*var(--u))`;
      };
      setLeft(5);
      const img=q('.screen img.bg'),peak=q('.screen img.peak'),lockEl=q('.lock'),
            timeEl=q('.time'),helloEl=q('.hello');
      let px=0,py=0;
      const applyParallax=()=>{
        const T=(x,y)=>`translate(calc(${x.toFixed(1)}*var(--u)),calc(${y.toFixed(1)}*var(--u)))`;
        img.style.transform=`${T(-px*16,-py*11)} scale(1.16)`;
        peak.style.transform=`${T(-px*16,-py*11)} scale(1.16)`;
        lockEl.style.transform=`translateX(-50%) ${T(px*12,py*8)}`;
        timeEl.style.transform=`${T(px*9,py*6+(unlocked?-16:0))} scale(${unlocked?.92:1})`;
        helloEl.style.transform=T(px*8,py*6+(unlocked?0:14));
        slide.style.transform=`translateX(-50%) ${T(px*4,py*3)}`;
      };
      applyParallax();
      // idle choreography: gentle depth sway + knob sweep, as in preview
      let t0=performance.now();
      this.every(50,()=>{
        if(!auto||drag)return;
        const t=(performance.now()-t0)/1000;
        px=Math.sin(t*.7)*.55;py=Math.cos(t*.55)*.35;applyParallax();
        const cyc=(t%4.4)/4.4;
        const sweep=cyc<.42?cyc/.42:cyc<.58?1:1-(cyc-.58)/.42;
        knob.classList.remove('snap');
        setLeft(5+max*.72*(sweep*sweep*(3-2*sweep)));
      });
      const pause=()=>{auto=false;if(idle)clearTimeout(idle);
        idle=setTimeout(()=>{auto=true;t0=performance.now();},9000);this._timers.push(idle);};
      this.on(stage,'pointermove',e=>{
        if(drag)return;pause();
        const r=stage.getBoundingClientRect();
        px=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2));
        py=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.5)*2));
        applyParallax();
      });
      this.on(stage,'pointerleave',()=>{px=0;py=0;applyParallax();});
      this.on(knob,'pointerdown',e=>{drag=true;pause();knob.classList.remove('snap');startX=e.clientX;startLeft=left;knob.setPointerCapture(e.pointerId);});
      this.on(knob,'pointermove',e=>{
        if(!drag)return;
        const u=stage.getBoundingClientRect().width/680;
        setLeft(startLeft+(e.clientX-startX)/u);
      });
      this.on(knob,'pointerup',()=>{
        drag=false;knob.classList.add('snap');
        const ratio=(left-5)/max;
        if(ratio>.68&&!unlocked){
          unlocked=true;setLeft(5+max);stage.classList.add('unlocked');applyParallax();
          this.emit({value:1,label:'Unlocked'});
          const t=setTimeout(()=>{unlocked=false;stage.classList.remove('unlocked');setLeft(5);applyParallax();},2600);
          this._timers.push(t);
        }else if(!unlocked){setLeft(5);this.emit({value:Math.round(ratio*100),label:'Slide'});}
      });
    }
  }
  customElements.define(tag,El);
})();
