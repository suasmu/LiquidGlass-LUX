(() => {
  const tag='motion-donut-spotlight';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
.seg{display:flex;background:rgba(150,155,175,.22);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(15*var(--u));font-weight:550;color:#5a5f6e;padding:calc(9*var(--u)) calc(21*var(--u));border-radius:99px;cursor:pointer;transition:all .35s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.18)}

.donut{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(228*var(--u));height:calc(228*var(--u))}
.donut svg{width:100%;height:100%;overflow:visible;filter:drop-shadow(0 calc(14*var(--u)) calc(24*var(--u)) rgba(60,50,110,.18))}
.segarc{fill:none;stroke-linecap:round;cursor:pointer;transition:stroke-width .4s cubic-bezier(.3,1.4,.4,1),opacity .4s}
.center{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(124*var(--u));height:calc(124*var(--u));border-radius:50%;background:#fff;box-shadow:0 calc(12*var(--u)) calc(30*var(--u)) rgba(35,45,80,.14),inset 0 1px 0 #fff;display:grid;place-content:center;text-align:center}
.center b{font-size:calc(36*var(--u));font-weight:780;letter-spacing:-.02em;line-height:1.05}
.center span{font-size:calc(15*var(--u));font-weight:600;color:#af52de;transition:color .3s}
</style><div class="stage"><div class="donut"><svg viewBox="0 0 228 228"></svg><div class="center"><b>31%</b><span>Photos</span></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const parts=[['Photos',31,'#af52de','#b45ce8'],['Videos',36,'#0a84ff','#8fc9fb'],['Audio',33,'#d9a514','#f7d98b']]; // 31+36+33=100
const svg=q('svg'),C=2*Math.PI*86,GAP=12;let acc=0;
parts.forEach((p,i)=>{const el=document.createElementNS('http://www.w3.org/2000/svg','circle');
 const len=p[1]/100*C-GAP;
 el.setAttribute('class','segarc');el.dataset.i=i;
 el.setAttribute('cx',114);el.setAttribute('cy',114);el.setAttribute('r',86);
 el.setAttribute('stroke',p[3]);el.setAttribute('stroke-width',27);
 el.setAttribute('stroke-dasharray',len+' '+(C-len));
 el.setAttribute('transform','rotate('+(-90+acc*3.6+GAP/C*180)+' 114 114)');
 svg.appendChild(el);acc+=p[1];});
const center=q('.center');
qa('.segarc').forEach(c=>this.on(c,'click',()=>{
 const p=parts[+c.dataset.i];
 qa('.segarc').forEach(x=>{const on=x===c;
  x.setAttribute('stroke-width',on?36:27);x.style.opacity=on?1:.38;});
 center.innerHTML='<b>'+p[1]+'%</b><span style="color:'+p[2]+'">'+p[0]+'</span>';
 center.animate([{transform:'translate(-50%,-50%) scale(.92)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:420,easing:'cubic-bezier(.3,1.5,.4,1)'});
 this.emit({value:p[1],label:p[0]});}));

    }
  }
  customElements.define(tag,El);
})();
