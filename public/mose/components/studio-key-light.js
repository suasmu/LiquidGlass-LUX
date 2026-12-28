(() => {
  const tag='motion-studio-key-light';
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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#2b2620;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
.scene{position:absolute;left:50%;top:calc(24*var(--u));transform:translateX(-50%);width:calc(392*var(--u));height:calc(272*var(--u));border-radius:calc(18*var(--u));overflow:hidden;background:linear-gradient(180deg,#efe9e0 0%,#e6ded2 68%,#d9cfc0 100%);box-shadow:0 calc(22*var(--u)) calc(44*var(--u)) rgba(90,75,55,.18);transition:background .7s}
.scene::after{content:'';position:absolute;left:0;right:0;bottom:0;height:calc(52*var(--u));background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(120,100,75,.16));border-top:1px solid rgba(255,255,255,.5)}
.glow{position:absolute;width:calc(300*var(--u));height:calc(300*var(--u));border-radius:50%;background:radial-gradient(circle,rgba(255,252,240,.95),rgba(255,252,240,0) 65%);transform:translate(-50%,-50%);transition:left .7s cubic-bezier(.3,1,.3,1),top .7s cubic-bezier(.3,1,.3,1);pointer-events:none}
.arc{position:absolute;inset:0;width:100%;height:100%}
.knob{position:absolute;width:calc(34*var(--u));height:calc(34*var(--u));border-radius:50%;background:#fff;box-shadow:0 calc(6*var(--u)) calc(18*var(--u)) rgba(90,75,55,.3);transform:translate(-50%,-50%);cursor:grab;touch-action:none;z-index:3;transition:left .7s cubic-bezier(.3,1,.3,1),top .7s cubic-bezier(.3,1,.3,1)}
.knob.drag{transition:none}
.pedestal{position:absolute;left:50%;bottom:calc(36*var(--u));transform:translateX(-50%);width:calc(104*var(--u));height:calc(20*var(--u));border-radius:50%;background:linear-gradient(180deg,#f4ede1,#cfc2ae);box-shadow:0 calc(8*var(--u)) calc(16*var(--u)) rgba(90,75,55,.25)}
.vase{position:absolute;left:50%;bottom:calc(50*var(--u));transform:translateX(-50%);width:calc(52*var(--u));height:calc(84*var(--u));border-radius:calc(14*var(--u)) calc(14*var(--u)) calc(20*var(--u)) calc(20*var(--u))/calc(8*var(--u)) calc(8*var(--u)) calc(24*var(--u)) calc(24*var(--u));background:repeating-linear-gradient(180deg,#c99b7d 0 calc(9*var(--u)),#e8d9c8 calc(9*var(--u)) calc(15*var(--u)));box-shadow:inset calc(-10*var(--u)) 0 calc(16*var(--u)) rgba(110,70,45,.35),inset calc(8*var(--u)) 0 calc(12*var(--u)) rgba(255,255,255,.55)}
.vase::before{content:'';position:absolute;left:50%;top:calc(-7*var(--u));transform:translateX(-50%);width:calc(26*var(--u));height:calc(12*var(--u));border-radius:50%;background:#a97c5f}
.stems{position:absolute;left:50%;bottom:calc(126*var(--u));transform:translateX(-50%);width:calc(120*var(--u));height:calc(120*var(--u))}
.seg{position:absolute;left:50%;bottom:calc(38*var(--u));transform:translateX(-50%);display:flex;gap:calc(6*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(13.5*var(--u));font-weight:560;color:#8a8e99;padding:calc(8*var(--u)) calc(18*var(--u));border-radius:99px;cursor:pointer;transition:all .35s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#1c1e24;box-shadow:0 calc(4*var(--u)) calc(16*var(--u)) rgba(30,35,60,.16)}
</style><div class="stage"><div class="scene">
<div class="glow"></div>
<svg class="arc" viewBox="0 0 392 272"><path d="M44 100 A 190 190 0 0 1 348 100" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="1.6"/></svg>
<svg class="stems" viewBox="0 0 120 120">
<path d="M60 120 C 56 84, 48 52, 34 22" fill="none" stroke="#8b9a86" stroke-width="2"/>
<path d="M60 120 C 62 82, 70 48, 86 18" fill="none" stroke="#7d8f78" stroke-width="2"/>
<path d="M60 120 C 60 88, 60 56, 60 28" fill="none" stroke="#93a48c" stroke-width="2"/>
<g fill="#a7b8a0"><ellipse cx="34" cy="20" rx="9" ry="5" transform="rotate(-38 34 20)"/><ellipse cx="44" cy="42" rx="9" ry="5" transform="rotate(-30 44 42)"/><ellipse cx="86" cy="16" rx="9" ry="5" transform="rotate(34 86 16)"/><ellipse cx="76" cy="40" rx="9" ry="5" transform="rotate(28 76 40)"/><ellipse cx="60" cy="24" rx="8" ry="5"/><ellipse cx="52" cy="58" rx="8" ry="4.5" transform="rotate(-24 52 58)"/><ellipse cx="69" cy="62" rx="8" ry="4.5" transform="rotate(22 69 62)"/></g></svg>
<div class="pedestal"></div><div class="vase"></div><div class="knob"></div>
</div>
<div class="seg"><button class="on">Daylight</button><button>Golden</button><button>Studio</button></div>
</div>`;
      const q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)];
      const scene=q('.scene'),knob=q('.knob'),glow=q('.glow');
      let ang=-118;
      const place=()=>{
        const a=ang*Math.PI/180,x=196+190*Math.cos(a),y=196+190*Math.sin(a);
        knob.style.left=`calc(${x}*var(--u))`;knob.style.top=`calc(${y}*var(--u))`;
        glow.style.left=`calc(${x}*var(--u))`;glow.style.top=`calc(${y}*var(--u))`;
      };
      place();
      const presets={
        Daylight:{bg:'linear-gradient(180deg,#efe9e0 0%,#e6ded2 68%,#d9cfc0 100%)',ang:-118,glow:'radial-gradient(circle,rgba(255,252,240,.95),rgba(255,252,240,0) 65%)'},
        Golden:{bg:'linear-gradient(180deg,#f3dfc2 0%,#eacfa8 68%,#d9b98c 100%)',ang:-70,glow:'radial-gradient(circle,rgba(255,196,110,.95),rgba(255,196,110,0) 65%)'},
        Studio:{bg:'linear-gradient(180deg,#e8e8ec 0%,#d7d7de 68%,#bcbcc6 100%)',ang:-90,glow:'radial-gradient(circle,rgba(255,255,255,1),rgba(255,255,255,0) 60%)'},
      };
      qa('.seg button').forEach(btn=>this.on(btn,'click',()=>{
        qa('.seg button').forEach(b=>b.classList.toggle('on',b===btn));
        const p=presets[btn.textContent];
        scene.style.background=p.bg;glow.style.background=p.glow;ang=p.ang;place();
        this.emit({value:ang,label:btn.textContent});
      }));
      let drag=false;
      this.on(knob,'pointerdown',e=>{drag=true;knob.classList.add('drag');knob.setPointerCapture(e.pointerId);});
      this.on(knob,'pointermove',e=>{
        if(!drag)return;
        const r=scene.getBoundingClientRect(),u=r.width/392;
        const x=(e.clientX-r.left)/u-196,y=(e.clientY-r.top)/u-196;
        ang=Math.max(-132,Math.min(-48,Math.atan2(y,x)*180/Math.PI));place();
      });
      this.on(knob,'pointerup',()=>{drag=false;knob.classList.remove('drag');this.emit({value:Math.round(ang),label:'Key light'});});
    }
  }
  customElements.define(tag,El);
})();
