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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#1d1d1f;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#ffffff;overflow:hidden;user-select:none}
.seg{position:relative;display:flex;background:rgba(150,155,175,.16);border-radius:99px;padding:calc(4*var(--u))}
.seg .ind{position:absolute;top:calc(4*var(--u));bottom:calc(4*var(--u));background:#fff;border-radius:99px;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.16);transition:left .5s cubic-bezier(.3,1.25,.35,1),width .5s cubic-bezier(.3,1.25,.35,1)}
.seg button{position:relative;z-index:1;border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:550;color:#8a8f9e;padding:calc(9*var(--u)) calc(20*var(--u));border-radius:99px;cursor:pointer;transition:color .3s}

.donut{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(194*var(--u));height:calc(194*var(--u))}
.donut svg{width:100%;height:100%;overflow:visible}
.segarc{fill:none;stroke-linecap:round;cursor:pointer;transition:stroke-width .45s cubic-bezier(.3,1.4,.4,1),stroke .45s,filter .45s}
.center{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(98*var(--u));height:calc(98*var(--u));border-radius:50%;background:#fff;box-shadow:0 calc(10*var(--u)) calc(26*var(--u)) rgba(35,45,80,.13),inset 0 1px 0 #fff;display:grid;place-content:center;text-align:center}
.center b{font-size:calc(27*var(--u));font-weight:750;letter-spacing:-.02em;line-height:1.1;font-variant-numeric:tabular-nums}
.center span{font-size:calc(12.5*var(--u));font-weight:600;transition:color .3s}
</style><div class="stage"><div class="donut"><svg viewBox="0 0 198 198"></svg><div class="center"><b>31%</b><span style="color:#af52de">Photos</span></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const parts=[['Apps',48,'#0a84ff','#a9d6fc'],['Photos',31,'#a83ee0','#dcb8f2'],['Docs',21,'#f08c00','#f8d29b']];
const svg=q('svg'),C=2*Math.PI*78,GAP=15;let acc=0,shown=31,raf;
parts.forEach((p,i)=>{const el=document.createElementNS('http://www.w3.org/2000/svg','circle');
 const len=p[1]/100*C-GAP;
 el.setAttribute('class','segarc');el.dataset.i=i;
 el.setAttribute('cx',99);el.setAttribute('cy',99);el.setAttribute('r',78);
 el.setAttribute('stroke-dasharray',len+' '+(C-len));
 el.setAttribute('transform','rotate('+(-90+acc*3.6+GAP/C*180)+' 99 99)');
 svg.appendChild(el);acc+=p[1];});
const center=q('.center'),num=q('.center b'),lab=q('.center span');
const select=i=>{const p=parts[i];
 qa('.segarc').forEach((x,j)=>{const on=j===i;
  x.setAttribute('stroke',on?parts[j][2]:parts[j][3]);
  x.setAttribute('stroke-width',on?27:20);
  x.style.filter=on?'drop-shadow(0 8px 16px '+parts[j][2]+'55)':'none';});
 lab.textContent=p[0];lab.style.color=p[2];
 const from=shown,t0=performance.now();cancelAnimationFrame(raf);
 const step=t=>{const k=Math.min(1,(t-t0)/550),e=1-Math.pow(1-k,3);
  shown=Math.round(from+(p[1]-from)*e);num.textContent=shown+'%';
  if(k<1)raf=requestAnimationFrame(step);};
 raf=requestAnimationFrame(step);
 center.animate([{transform:'translate(-50%,-50%) scale(.94)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:420,easing:'cubic-bezier(.3,1.5,.4,1)'});};
select(1);
qa('.segarc').forEach(c=>this.on(c,'click',()=>{select(+c.dataset.i);
 this.emit({value:parts[+c.dataset.i][1],label:parts[+c.dataset.i][0]});}));

    }
  }
  customElements.define(tag,El);
})();
