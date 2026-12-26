(() => {
  const tag = 'motion-toast-stack-v2';
  if (customElements.get(tag)) return;
  class El extends HTMLElement {
    static observedAttributes = ['label'];
    constructor(){super();this.attachShadow({mode:'open'});this._raf=0;this._cl=[];}
    connectedCallback(){this.mount();}
    disconnectedCallback(){cancelAnimationFrame(this._raf);this._cl.forEach(f=>f());this._cl=[];}
    attributeChangedCallback(n,o,v){if(n==='label'&&o!==v){const e=this.shadowRoot.querySelector('[data-label]');if(e)e.textContent=v||'Toast Stack';}}
    emit(detail){this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail}));}
    on(el,ev,fn,opt){el.addEventListener(ev,fn,opt);this._cl.push(()=>el.removeEventListener(ev,fn,opt));}
    mount(){
      const root=this.shadowRoot;
      root.innerHTML = `<style>:host{display:block;width:min(420px,100%);font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181c;-webkit-tap-highlight-color:transparent}*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}.lab{font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;opacity:.72}@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
.stage{position:relative;height:310px;border-radius:28px;background:linear-gradient(160deg,#e8eef7,#f6f0ff);padding:18px;overflow:hidden}
.lab{color:#475569}.hint{font-size:12px;color:#7a879c;margin-top:3px}
.stack{position:absolute;left:50%;top:92px;width:min(320px,86%);height:168px;transform:translateX(-50%)}
.toast{position:absolute;inset:0;background:#fff;border-radius:22px;box-shadow:0 18px 40px #3341552b,inset 0 0 0 1px #e8edf5;padding:16px;text-align:left;transition:transform .55s cubic-bezier(.25,1.25,.35,1),opacity .4s;width:100%}
.toast h3{margin:0;font-size:16px}.toast p{margin:4px 0 12px;font-size:13px;color:#718096}
.icon{float:left;width:38px;height:38px;border-radius:12px;display:grid;place-items:center;margin-right:11px;font-size:19px;color:#fff}
.dots{display:grid;grid-template-columns:repeat(14,1fr);gap:4px;margin-top:10px}.dots i{height:7px;border-radius:50%;background:#e2e8f0}.dots i.on{background:#6366f1}
.chart{display:flex;align-items:flex-end;gap:6px;height:42px;margin-top:8px}.chart i{flex:1;border-radius:6px 6px 2px 2px;background:linear-gradient(#38bdf8,#6366f1)}
.foot{position:absolute;bottom:15px;left:0;right:0;text-align:center;font-size:13px;font-weight:700;color:#475569}
</style>
<div class="stage"><div class="lab" data-label></div><div class="hint">Hover to fan out · click the front card to advance</div>
<div class="stack"></div><div class="foot"></div></div>
`;
      const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
      const le=$('[data-label]'); if(le) le.textContent=this.getAttribute('label')||'Toast Stack';
      const emit=d=>this.emit(d), on=(a,b,c,d)=>this.on(a,b,c,d), self=this;

      const stack=$('.stack'),foot=$('.foot');let order=[0,1,2,3],open=false;
      const data=[
        {icon:'✓',bg:'#10b981',t:'Build finished',p:'12 tasks done · 3 remaining',kind:'dots',v:12},
        {icon:'↗',bg:'#6366f1',t:'Weekly activity',p:'Peak on Thursday afternoon',kind:'chart',v:[35,55,42,88,64,76,50]},
        {icon:'✉',bg:'#f59e0b',t:'Inbox zero-ish',p:'4 threads waiting for a reply',kind:'dots',v:7},
        {icon:'♪',bg:'#ec4899',t:'Focus mix ready',p:'48 minutes · no lyrics',kind:'chart',v:[50,70,45,80,60,90,66]}];
      const cards=data.map((d,i)=>{const b=document.createElement('button');b.className='toast';
        let viz=d.kind==='dots'?`<div class="dots">${Array.from({length:28},(_,j)=>`<i class="${j<d.v?'on':''}"></i>`).join('')}</div>`
          :`<div class="chart">${d.v.map(v=>`<i style="height:${v}%"></i>`).join('')}</div>`;
        b.innerHTML=`<span class="icon" style="background:${d.bg}">${d.icon}</span><h3>${d.t}</h3><p>${d.p}</p>${viz}`;
        stack.appendChild(b);return b;});
      const render=()=>{order.forEach((ci,pos)=>{const c=cards[ci];
          c.style.zIndex=10-pos;c.style.opacity=pos>2&&!open?.0:1;
          c.style.transform=open?`translateY(${pos*34-18}px) scale(${1-pos*.015}) rotate(${(pos-1.5)*1.4}deg)`
            :`translateY(${pos*13}px) scale(${1-pos*.045})`;});
        foot.textContent=(order[0]+1)+' of 4 · '+data[order[0]].t;};
      render();
      on(stack,'pointerenter',()=>{open=true;render();});
      on(stack,'pointerleave',()=>{open=false;render();});
      cards.forEach(c=>on(c,'click',()=>{if(cards.indexOf(c)!==order[0])return;
        order.push(order.shift());render();emit({front:order[0],title:data[order[0]].t});}));

    }
  }
  customElements.define(tag, El);
})();
