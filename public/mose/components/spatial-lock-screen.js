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
.screen{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(404*var(--u));height:calc(278*var(--u));border-radius:calc(30*var(--u));overflow:hidden;box-shadow:0 calc(28*var(--u)) calc(54*var(--u)) rgba(25,45,85,.32)}
.screen img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1s cubic-bezier(.3,1,.3,1),filter 1s}
.stage.unlocked .screen img{transform:scale(1.08);filter:brightness(1.12)}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,30,60,.24),rgba(10,30,60,0) 42%,rgba(10,30,60,.3))}
.lock{position:absolute;left:50%;top:calc(30*var(--u));transform:translateX(-50%);width:calc(20*var(--u));height:calc(20*var(--u));transition:all .6s cubic-bezier(.3,1.4,.4,1)}
.stage.unlocked .lock{transform:translateX(-50%) translateY(calc(-8*var(--u))) scale(.8);opacity:0}
.time{position:absolute;left:0;right:0;top:calc(52*var(--u));text-align:center;font-size:calc(76*var(--u));font-weight:780;letter-spacing:-.02em;line-height:1;text-shadow:0 calc(4*var(--u)) calc(24*var(--u)) rgba(10,30,60,.35);transition:all .7s cubic-bezier(.3,1,.3,1)}
.stage.unlocked .time{transform:translateY(calc(-16*var(--u))) scale(.92);opacity:.0}
.date{position:absolute;left:0;right:0;top:calc(138*var(--u));text-align:center;font-size:calc(14*var(--u));font-weight:600;color:rgba(255,255,255,.92);transition:opacity .5s}
.stage.unlocked .date{opacity:0}
.hello{position:absolute;left:0;right:0;top:calc(104*var(--u));text-align:center;font-size:calc(30*var(--u));font-weight:740;opacity:0;transform:translateY(calc(14*var(--u)));transition:all .7s cubic-bezier(.3,1.3,.4,1)}
.stage.unlocked .hello{opacity:1;transform:none}
.slide{position:absolute;left:50%;bottom:calc(26*var(--u));transform:translateX(-50%);width:calc(216*var(--u));height:calc(42*var(--u));border-radius:99px;background:rgba(255,255,255,.28);border:1px solid rgba(255,255,255,.55);backdrop-filter:blur(12px);touch-action:none}
.slide .fill{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:99px;background:rgba(255,255,255,.45)}
.slide .label{position:absolute;inset:0;display:grid;place-items:center;font-size:calc(12.5*var(--u));font-weight:620;color:rgba(255,255,255,.95);pointer-events:none}
.knob{position:absolute;left:calc(4*var(--u));top:50%;width:calc(52*var(--u));height:calc(34*var(--u));border-radius:99px;background:rgba(255,255,255,.92);box-shadow:0 calc(4*var(--u)) calc(14*var(--u)) rgba(10,30,60,.3);transform:translateY(-50%);cursor:grab;display:grid;place-items:center;color:#5a6b80;font-size:calc(15*var(--u));font-weight:700}
.knob.snap{transition:left .55s cubic-bezier(.28,1.45,.36,1)}
</style><div class="stage"><div class="screen">
<img src="/mose/media/alpine.webp" alt="">
<div class="shade"></div>
<svg class="lock" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><rect x="5" y="10" width="14" height="10" rx="3" fill="#fff" stroke="none"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
<div class="time">9:41</div>
<div class="date">Tuesday, September 9</div>
<div class="hello">Welcome back</div>
<div class="slide"><div class="fill"></div><div class="label">slide to unlock</div><div class="knob">&rsaquo;</div></div>
</div></div>`;
      const q=s=>root.querySelector(s);
      const stage=q('.stage'),slide=q('.slide'),knob=q('.knob'),fill=q('.fill');
      const max=216-52-8;
      let drag=false,startX=0,startLeft=4,left=4,unlocked=false;
      const setLeft=v=>{
        left=Math.max(4,Math.min(4+max,v));
        knob.style.left=`calc(${left}*var(--u))`;
        fill.style.width=`calc(${left+26}*var(--u))`;
      };
      setLeft(4);
      this.on(knob,'pointerdown',e=>{drag=true;knob.classList.remove('snap');startX=e.clientX;startLeft=left;knob.setPointerCapture(e.pointerId);});
      this.on(knob,'pointermove',e=>{
        if(!drag)return;
        const u=stage.getBoundingClientRect().width/680;
        setLeft(startLeft+(e.clientX-startX)/u);
      });
      this.on(knob,'pointerup',()=>{
        drag=false;knob.classList.add('snap');
        const ratio=(left-4)/max;
        if(ratio>.68&&!unlocked){
          unlocked=true;setLeft(4+max);stage.classList.add('unlocked');
          q('.label').textContent='unlocked';
          this.emit({value:1,label:'Unlocked'});
          const t=setTimeout(()=>{unlocked=false;stage.classList.remove('unlocked');q('.label').textContent='slide to unlock';setLeft(4);},2600);
          this._timers.push(t);
        }else if(!unlocked){setLeft(4);this.emit({value:Math.round(ratio*100),label:'Slide'});}
      });
    }
  }
  customElements.define(tag,El);
})();
