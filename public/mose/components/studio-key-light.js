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
      // eucalyptus: one leaning stem, round leaves alternating
      let leaves='';
      const leafPts=[[224,58,-30],[238,44,24],[232,76,-38],[248,64,30],[244,96,-34],[256,86,26],[252,116,-28],[262,108,20],[266,34,14]];
      for(const [x,y,r] of leafPts)
        leaves+=`<ellipse cx="${x}" cy="${y}" rx="8.5" ry="5.5" transform="rotate(${r} ${x} ${y})"/>`;
      root.innerHTML=`<style>
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#2b2620;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
.scene{position:absolute;left:50%;top:calc(36*var(--u));transform:translateX(-50%);width:calc(440*var(--u));height:calc(252*var(--u));border-radius:calc(20*var(--u));overflow:hidden;box-shadow:0 calc(24*var(--u)) calc(48*var(--u)) rgba(90,75,55,.20);transition:background .9s ease}
.floor{position:absolute;left:0;right:0;bottom:0;height:calc(54*var(--u));background:linear-gradient(180deg,rgba(255,255,255,.20),rgba(110,92,70,.14));border-top:1px solid rgba(255,255,255,.55)}
.glow{position:absolute;width:calc(340*var(--u));height:calc(340*var(--u));border-radius:50%;transform:translate(-50%,-50%);pointer-events:none;transition:left .9s cubic-bezier(.3,1,.3,1),top .9s cubic-bezier(.3,1,.3,1),background .9s}
.arc{position:absolute;inset:0;width:100%;height:100%}
.knob{position:absolute;width:calc(42*var(--u));height:calc(42*var(--u));border-radius:50%;transform:translate(-50%,-50%);cursor:grab;touch-action:none;z-index:4;transition:left .9s cubic-bezier(.3,1,.3,1),top .9s cubic-bezier(.3,1,.3,1),background .9s,box-shadow .9s}
.knob.drag{transition:none;cursor:grabbing}
.pedestal{position:absolute;left:50%;bottom:calc(34*var(--u));transform:translateX(-50%);width:calc(118*var(--u));height:calc(34*var(--u));border-radius:calc(10*var(--u));background:linear-gradient(180deg,#f6efe3,#d8cbb6);box-shadow:0 calc(14*var(--u)) calc(22*var(--u)) rgba(90,70,45,.30),inset 0 calc(-8*var(--u)) calc(10*var(--u)) rgba(120,95,65,.35)}
.vase{position:absolute;left:50%;bottom:calc(52*var(--u));transform:translateX(-50%);width:calc(50*var(--u));height:calc(78*var(--u));border-radius:calc(16*var(--u)) calc(16*var(--u)) calc(22*var(--u)) calc(22*var(--u))/calc(10*var(--u)) calc(10*var(--u)) calc(26*var(--u)) calc(26*var(--u));background:repeating-linear-gradient(90deg,rgba(120,70,45,.14) 0 2px,transparent 2px 6px),linear-gradient(180deg,#d8a37e 0 34%,#f2e7d8 34% 52%,#cf9470 52% 100%);transition:box-shadow .9s}
.vase::before{content:'';position:absolute;left:50%;top:calc(-6*var(--u));transform:translateX(-50%);width:calc(30*var(--u));height:calc(11*var(--u));border-radius:50%;background:#b57f5e}
.stem{position:absolute;inset:0;width:100%;height:100%;z-index:2}
.seg{position:absolute;left:50%;bottom:calc(36*var(--u));transform:translateX(-50%);display:flex;gap:calc(4*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:560;color:#9a9eaa;padding:calc(9*var(--u)) calc(20*var(--u));border-radius:99px;cursor:pointer;transition:all .4s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#1c1e24;font-weight:650;box-shadow:0 calc(5*var(--u)) calc(18*var(--u)) rgba(30,35,60,.16)}
</style><div class="stage"><div class="scene">
<div class="glow"></div>
<svg class="arc" viewBox="0 0 448 268"><path d="M42 128 A 196 118 0 0 1 406 128" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="1.6"/></svg>
<svg class="stem" viewBox="0 0 448 268">
<path d="M224 150 C 228 116, 240 78, 262 40" fill="none" stroke="#7d8f78" stroke-width="2.4"/>
<g fill="#a9baa5">${leaves}</g></svg>
<div class="floor"></div><div class="pedestal"></div><div class="vase"></div><div class="knob"></div>
</div>
<div class="seg"><button class="on">Daylight</button><button>Golden</button><button>Studio</button></div>
</div>`;
      const q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)];
      const scene=q('.scene'),knob=q('.knob'),glow=q('.glow'),vase=q('.vase');
      const presets={
        Daylight:{ang:-118,bg:'linear-gradient(100deg,#e9e1d3 0%,#f4eee2 46%,#ddd2bf 100%)',
          glow:'radial-gradient(circle,rgba(255,250,235,.95),rgba(255,250,235,0) 65%)',
          knob:'radial-gradient(circle at 38% 34%,#ffffff,#f3ead9)',shadow:'inset calc(-12*var(--u)) 0 calc(18*var(--u)) rgba(110,70,45,.34),inset calc(9*var(--u)) 0 calc(13*var(--u)) rgba(255,255,255,.55)'},
        Golden:{ang:-34,bg:'linear-gradient(100deg,#cbb79b 0%,#ecd9b8 55%,#f7e3ba 100%)',
          glow:'radial-gradient(circle,rgba(255,196,105,.98),rgba(255,196,105,0) 66%)',
          knob:'radial-gradient(circle at 38% 34%,#fff6d8,#ffd98a)',shadow:'inset calc(13*var(--u)) 0 calc(18*var(--u)) rgba(110,70,45,.38),inset calc(-9*var(--u)) 0 calc(13*var(--u)) rgba(255,220,160,.65)'},
        Studio:{ang:-146,bg:'linear-gradient(100deg,#eef0f2 0%,#cfd3da 52%,#8f96a3 100%)',
          glow:'radial-gradient(circle,rgba(255,255,255,1),rgba(255,255,255,0) 62%)',
          knob:'radial-gradient(circle at 38% 34%,#ffffff,#e8eaef)',shadow:'inset calc(-14*var(--u)) 0 calc(20*var(--u)) rgba(45,52,68,.45),inset calc(9*var(--u)) 0 calc(13*var(--u)) rgba(255,255,255,.6)'},
      };
      const names=['Daylight','Golden','Studio'];
      let ang=-118,idx=0,auto=true,idle=null;
      const place=()=>{
        const a=ang*Math.PI/180,x=224+196*Math.cos(a),y=150+118*Math.sin(a);
        knob.style.left=`calc(${x.toFixed(1)}*var(--u))`;knob.style.top=`calc(${y.toFixed(1)}*var(--u))`;
        glow.style.left=knob.style.left;glow.style.top=knob.style.top;
      };
      const apply=name=>{
        const p=presets[name];ang=p.ang;
        scene.style.background=p.bg;glow.style.background=p.glow;
        knob.style.background=p.knob;
        knob.style.boxShadow='0 calc(8*var(--u)) calc(24*var(--u)) rgba(90,75,55,.35),0 0 calc(34*var(--u)) rgba(255,244,214,.8)';
        vase.style.boxShadow=p.shadow;
        qa('.seg button').forEach(b=>b.classList.toggle('on',b.textContent===name));
        place();
      };
      apply('Daylight');
      this.every(2600,()=>{ if(auto){ idx=(idx+1)%3; apply(names[idx]); } });
      const pause=()=>{auto=false;if(idle)clearTimeout(idle);idle=setTimeout(()=>{auto=true;},8000);this._timers.push(idle);};
      qa('.seg button').forEach(btn=>this.on(btn,'click',()=>{
        pause();idx=names.indexOf(btn.textContent);apply(btn.textContent);
        this.emit({value:ang,label:btn.textContent});
      }));
      let drag=false;
      this.on(knob,'pointerdown',e=>{drag=true;pause();knob.classList.add('drag');knob.setPointerCapture(e.pointerId);});
      this.on(knob,'pointermove',e=>{
        if(!drag)return;
        const r=scene.getBoundingClientRect(),u=r.width/448;
        const x=((e.clientX-r.left)/u-224)/196,y=((e.clientY-r.top)/u-150)/118;
        ang=Math.max(-162,Math.min(-18,Math.atan2(y,x)*180/Math.PI));place();
      });
      this.on(knob,'pointerup',()=>{drag=false;knob.classList.remove('drag');this.emit({value:Math.round(ang),label:'Key light'});});
    }
  }
  customElements.define(tag,El);
})();
