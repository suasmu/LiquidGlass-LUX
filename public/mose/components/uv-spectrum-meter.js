(() => {
  const tag='motion-uv-spectrum-meter';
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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#18191e;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:radial-gradient(60% 70% at 50% 45%,#fff,#fbfbfd 70%,#f6f7fa);overflow:hidden;user-select:none}
.w{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}
.card{background:#fff;border:1px solid rgba(20,30,60,.05);box-shadow:0 calc(24*var(--u)) calc(50*var(--u)) rgba(70,100,180,.16),0 calc(4*var(--u)) calc(14*var(--u)) rgba(70,100,180,.08);border-radius:calc(24*var(--u))}
button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
.pill{display:inline-flex;align-items:center;gap:calc(6*var(--u));padding:calc(8*var(--u)) calc(16*var(--u));border-radius:99px;font-size:calc(14*var(--u));font-weight:600;color:#5b6070;background:#fff;box-shadow:0 calc(6*var(--u)) calc(18*var(--u)) rgba(70,100,180,.12);transition:all .3s cubic-bezier(.3,1.4,.4,1)}
.pill.on{color:#0a6cff;box-shadow:0 0 0 calc(1.5*var(--u)) #7db8ff,0 calc(8*var(--u)) calc(20*var(--u)) rgba(10,108,255,.18)}
.pill:active{transform:scale(.94)}

.stage{background:radial-gradient(55% 65% at 50% 44%,#fffaf2,#fff 72%,#f7f7fa)}
.card{background:linear-gradient(165deg,rgba(255,255,255,.97),rgba(250,248,246,.93));border:1px solid rgba(255,255,255,.9);
 box-shadow:0 calc(28*var(--u)) calc(56*var(--u)) rgba(190,150,90,.2),0 calc(4*var(--u)) calc(14*var(--u)) rgba(150,130,110,.1),inset 0 1px 0 #fff}
.cardu{width:calc(404*var(--u));padding:calc(24*var(--u)) calc(28*var(--u)) calc(20*var(--u));border-radius:calc(26*var(--u))}
.top{display:flex;align-items:center;gap:calc(16*var(--u))}
.sun{width:calc(48*var(--u));height:calc(48*var(--u));flex:none;border-radius:50%;display:grid;place-content:center;
 background:radial-gradient(circle at 40% 35%,#fff3e0,#ffe7c7);color:#ff9500;font-size:calc(27*var(--u))}
.top .tt{line-height:1.25}
.top b{font-size:calc(27*var(--u));font-weight:750;letter-spacing:-.01em}
.top b em{font-style:normal;color:#ff9500}
.top .note{display:block;color:#8a8f9d;font-size:calc(14.5*var(--u));font-weight:550;margin-top:calc(2*var(--u))}
.badge{margin-left:auto;background:#fff0dd;color:#f08c00;font-size:calc(13*var(--u));font-weight:700;
 padding:calc(6*var(--u)) calc(12*var(--u));border-radius:99px;font-variant-numeric:tabular-nums}
.spec{position:relative;height:calc(14*var(--u));border-radius:99px;margin:calc(30*var(--u)) 0 calc(14*var(--u));
 background:linear-gradient(90deg,#34c759,#a6e22e 24%,#ffd60a 42%,#ff9500 60%,#ff3b30 79%,#bf5af2);
 touch-action:none;cursor:ew-resize;box-shadow:inset 0 calc(2*var(--u)) calc(5*var(--u)) rgba(120,60,0,.18)}
.knob{position:absolute;top:50%;width:calc(44*var(--u));height:calc(44*var(--u));border-radius:50%;
 background:radial-gradient(circle at 36% 30%,#ffe98a,#ffb340 58%,#ff9500);
 border:calc(3*var(--u)) solid #fff;transform:translate(-50%,-50%);
 box-shadow:0 calc(10*var(--u)) calc(24*var(--u)) rgba(240,150,20,.45),0 0 calc(26*var(--u)) rgba(255,190,60,.5);
 transition:left .18s ease-out}
.spec.drag .knob{transition:none;transform:translate(-50%,-50%) scale(1.1)}
.scale{position:relative;height:calc(18*var(--u));color:#9aa0ae;font-size:calc(12.5*var(--u));font-weight:600}
.scale span{position:absolute;transform:translateX(-50%)}
.scale span.act{color:#22242c;font-weight:800}
</style><div class="stage"><div class="w card cardu">
<div class="top"><div class="sun">☀</div><div class="tt"><b>UV <span class="v">6</span> <span style="color:#c9ccd6;font-weight:400">·</span> <em class="lvl">High</em></b>
<span class="note">Use Sun Protection</span></div><span class="badge">6 / 11</span></div>
<div class="spec"><div class="knob"></div></div>
<div class="scale"><span style="left:0">0</span><span style="left:27.3%">3</span><span style="left:54.5%">6</span><span style="left:81.8%">9</span><span style="left:100%">11</span></div>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const spec=q('.spec'),knob=q('.knob');
const levels=[[2,'Low','#34c759','No Protection Needed'],[5,'Moderate','#f08c00','Seek Shade Near Midday'],[7,'High','#ff9500','Use Sun Protection'],[10,'Very High','#ff3b30','Extra Protection'],[99,'Extreme','#bf5af2','Avoid Sun']];
const set=v=>{v=Math.max(0,Math.min(11,v));const r=Math.round(v);
 knob.style.left=(v/11*100)+'%';q('.v').textContent=r;q('.badge').textContent=r+' / 11';
 const L=levels.find(n=>r<=n[0]);q('.lvl').textContent=L[1];q('.lvl').style.color=L[2];
 q('.note').textContent=L[3];
 qa('.scale span').forEach(s=>s.classList.toggle('act',Math.abs(+s.textContent-r)<1.6));
 return v;};
set(6);
const drag=e=>{const r=spec.getBoundingClientRect();return set((e.clientX-r.left)/r.width*11);};
this.on(spec,'pointerdown',e=>{spec.setPointerCapture(e.pointerId);spec.classList.add('drag');let v=drag(e);
 const mv=ev=>v=drag(ev),up=()=>{spec.removeEventListener('pointermove',mv);spec.removeEventListener('pointerup',up);
  spec.classList.remove('drag');set(Math.round(v));
  this.emit({value:Math.round(v),label:q('.lvl').textContent});};
 spec.addEventListener('pointermove',mv);spec.addEventListener('pointerup',up);});

    }
  }
  customElements.define(tag,El);
})();
