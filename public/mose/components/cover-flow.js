(() => {
  const tag='motion-cover-flow';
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
.flow{position:absolute;left:50%;top:calc(126*var(--u));width:0;height:0;perspective:calc(760*var(--u));transform-style:preserve-3d}
.tile{position:absolute;left:calc(-76*var(--u));top:calc(-76*var(--u));width:calc(152*var(--u));height:calc(152*var(--u));border-radius:calc(28*var(--u));cursor:pointer;overflow:hidden;box-shadow:0 calc(22*var(--u)) calc(42*var(--u)) rgba(40,55,110,.18),inset 0 1px 0 rgba(255,255,255,.75),inset 0 0 0 1px rgba(255,255,255,.5);transition:transform .75s cubic-bezier(.28,1.22,.36,1),opacity .75s}
.tile::before{content:'';position:absolute;border-radius:50%;background:rgba(255,255,255,.42)}
.tile::after{content:'';position:absolute;inset:0;background:linear-gradient(130deg,rgba(255,255,255,.45),rgba(255,255,255,0) 48%)}
.t-yellow{background:linear-gradient(150deg,#fff0bc,#ffd98a)}
.t-yellow::before{width:calc(104*var(--u));height:calc(104*var(--u));left:calc(-28*var(--u));bottom:calc(-34*var(--u))}
.t-blue{background:linear-gradient(150deg,#a5e7fc,#5cc8f8)}
.t-blue::before{width:calc(92*var(--u));height:calc(92*var(--u));right:calc(-22*var(--u));top:calc(-28*var(--u));background:rgba(255,255,255,.55)}
.t-blue .bubble{position:absolute;left:calc(26*var(--u));bottom:calc(24*var(--u));width:calc(62*var(--u));height:calc(62*var(--u));border-radius:50%;background:rgba(255,255,255,.4)}
.t-purple{background:linear-gradient(150deg,#e6c8fc,#bb8ff0)}
.t-purple::before{width:calc(86*var(--u));height:calc(86*var(--u));left:50%;top:50%;transform:translate(-50%,-50%);background:transparent;border:calc(16*var(--u)) solid rgba(255,255,255,.55)}
.t-pink{background:radial-gradient(80% 80% at 82% 92%,rgba(255,90,90,.75),rgba(255,90,90,0) 60%),linear-gradient(150deg,#ffd9c4,#ffb59d)}
.t-pink::before{width:calc(96*var(--u));height:calc(96*var(--u));right:calc(-32*var(--u));bottom:calc(-28*var(--u))}
.t-green{background:linear-gradient(150deg,#bdf3dc,#74e2bc)}
.t-green::before{width:calc(98*var(--u));height:calc(98*var(--u));left:calc(-30*var(--u));top:calc(-26*var(--u))}
.t-green .bubble{position:absolute;right:calc(26*var(--u));bottom:calc(30*var(--u));width:calc(48*var(--u));height:calc(48*var(--u));border-radius:50%;background:rgba(255,255,255,.45)}
.dots{position:absolute;left:50%;bottom:calc(60*var(--u));transform:translateX(-50%);display:flex;gap:calc(9*var(--u));align-items:center}
.dots i{width:calc(7*var(--u));height:calc(7*var(--u));border-radius:99px;background:#d4d7e0;cursor:pointer;transition:all .45s cubic-bezier(.3,1.4,.4,1)}
.dots i.on{width:calc(26*var(--u));background:#38b6f6}
</style><div class="stage">
<div class="flow">
<div class="tile t-yellow"></div>
<div class="tile t-blue"><span class="bubble"></span></div>
<div class="tile t-purple"></div>
<div class="tile t-pink"></div>
<div class="tile t-green"><span class="bubble"></span></div>
</div>
<div class="dots"><i></i><i></i><i></i><i></i><i></i></div>
</div>`;
      const qa=s=>[...root.querySelectorAll(s)];
      const tiles=qa('.tile'),dots=qa('.dots i');
      const names=['Yellow','Blue','Purple','Pink','Green'];
      let active=2,auto=true,idle=null;
      const render=()=>{
        tiles.forEach((t,i)=>{
          const d=i-active,ad=Math.abs(d);
          const x=Math.sign(d)*(ad*106-Math.max(0,ad-1)*14);
          const ry=d===0?0:(d<0?52:-52),sc=d===0?1.08:Math.max(.66,.94-ad*.12);
          t.style.transform=`translateX(calc(${x}*var(--u))) rotateY(${ry}deg) scale(${sc})`;
          t.style.zIndex=String(10-ad);
          t.style.opacity=ad>2?'.75':'1';
        });
        dots.forEach((dot,i)=>dot.classList.toggle('on',i===active));
      };
      render();
      const go=i=>{if(i===active)return;active=i;render();};
      // preview choreography: centre tile steps through neighbours
      const seq=[2,3,2,1,2,3,4,3,2,1,0,1];let si=0;
      this.every(1900,()=>{ if(auto){ si=(si+1)%seq.length; go(seq[si]); } });
      const pause=()=>{auto=false;if(idle)clearTimeout(idle);idle=setTimeout(()=>{auto=true;},8000);this._timers.push(idle);};
      tiles.forEach((t,i)=>this.on(t,'click',()=>{pause();go(i);this.emit({value:active,label:names[active]});}));
      dots.forEach((dot,i)=>this.on(dot,'click',()=>{pause();go(i);this.emit({value:active,label:names[active]});}));
    }
  }
  customElements.define(tag,El);
})();
