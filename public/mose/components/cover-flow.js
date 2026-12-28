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
.flow{position:absolute;left:50%;top:calc(172*var(--u));width:0;height:0;perspective:calc(900*var(--u));transform-style:preserve-3d}
.tile{position:absolute;left:calc(-84*var(--u));top:calc(-84*var(--u));width:calc(168*var(--u));height:calc(168*var(--u));border-radius:calc(30*var(--u));cursor:pointer;overflow:hidden;box-shadow:0 calc(24*var(--u)) calc(44*var(--u)) rgba(30,40,80,.2),inset 0 1px 0 rgba(255,255,255,.65);transition:transform .7s cubic-bezier(.28,1.25,.36,1),opacity .7s}
.tile::before{content:'';position:absolute;border-radius:50%;background:rgba(255,255,255,.38)}
.tile::after{content:'';position:absolute;inset:0;background:linear-gradient(130deg,rgba(255,255,255,.4),rgba(255,255,255,0) 48%)}
.t-yellow{background:linear-gradient(150deg,#ffe066,#ffc93c)}
.t-yellow::before{width:calc(110*var(--u));height:calc(110*var(--u));left:calc(-30*var(--u));bottom:calc(-36*var(--u))}
.t-blue{background:linear-gradient(150deg,#6fd3f7,#2fa8f0)}
.t-blue::before{width:calc(96*var(--u));height:calc(96*var(--u));right:calc(-24*var(--u));top:calc(-30*var(--u));background:rgba(255,255,255,.5)}
.t-blue .bubble{position:absolute;left:calc(34*var(--u));top:calc(58*var(--u));width:calc(58*var(--u));height:calc(58*var(--u));border-radius:50%;background:rgba(255,255,255,.42)}
.t-purple{background:linear-gradient(150deg,#c99bf5,#9b5de5)}
.t-purple::before{width:calc(92*var(--u));height:calc(92*var(--u));left:50%;top:50%;transform:translate(-50%,-50%);background:transparent;border:calc(17*var(--u)) solid rgba(255,255,255,.4)}
.t-pink{background:linear-gradient(150deg,#ffc2b8,#ff9d94)}
.t-pink::before{width:calc(100*var(--u));height:calc(100*var(--u));right:calc(-36*var(--u));bottom:calc(-30*var(--u))}
.t-green{background:linear-gradient(150deg,#8bf0c0,#2ec98a)}
.t-green::before{width:calc(104*var(--u));height:calc(104*var(--u));left:calc(-34*var(--u));top:calc(-30*var(--u))}
.t-green .bubble{position:absolute;right:calc(30*var(--u));bottom:calc(34*var(--u));width:calc(46*var(--u));height:calc(46*var(--u));border-radius:50%;background:rgba(255,255,255,.45)}
.dots{position:absolute;left:50%;bottom:calc(58*var(--u));transform:translateX(-50%);display:flex;gap:calc(9*var(--u));align-items:center}
.dots i{width:calc(7*var(--u));height:calc(7*var(--u));border-radius:99px;background:#d4d7e0;cursor:pointer;transition:all .45s cubic-bezier(.3,1.4,.4,1)}
.dots i.on{width:calc(26*var(--u));background:#2fa8f0}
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
      let active=2; /* 五张居中起步 */
      const render=()=>{
        tiles.forEach((t,i)=>{
          const d=i-active,ad=Math.abs(d);
          /* 五张排布：近距118，远端收拢避免出界 */
          const x=Math.sign(d)*(ad*118-Math.max(0,ad-2)*34);
          const ry=d===0?0:(d<0?42:-42),sc=d===0?1.14:Math.max(.68,1-ad*.13);
          t.style.transform=`translateX(calc(${x}*var(--u))) rotateY(${ry}deg) scale(${sc})`;
          t.style.zIndex=String(10-ad);
          t.style.opacity=ad>3?'.4':ad>2?'.65':'1';
        });
        dots.forEach((dot,i)=>dot.classList.toggle('on',i===active));
      };
      render();
      const go=i=>{if(i===active)return;active=i;render();this.emit({value:active,label:names[active]});};
      tiles.forEach((t,i)=>this.on(t,'click',()=>go(i)));
      dots.forEach((dot,i)=>this.on(dot,'click',()=>go(i)));
    }
  }
  customElements.define(tag,El);
})();
