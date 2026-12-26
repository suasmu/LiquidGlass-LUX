(() => {
  const tag = 'motion-task-card-v2';
  if (customElements.get(tag)) return;
  class El extends HTMLElement {
    static observedAttributes = ['label'];
    constructor(){super();this.attachShadow({mode:'open'});this._raf=0;this._cl=[];}
    connectedCallback(){this.mount();}
    disconnectedCallback(){cancelAnimationFrame(this._raf);this._cl.forEach(f=>f());this._cl=[];}
    attributeChangedCallback(n,o,v){if(n==='label'&&o!==v){const e=this.shadowRoot.querySelector('[data-label]');if(e)e.textContent=v||'Dusk Tasks';}}
    emit(detail){this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail}));}
    on(el,ev,fn,opt){el.addEventListener(ev,fn,opt);this._cl.push(()=>el.removeEventListener(ev,fn,opt));}
    mount(){
      const root=this.shadowRoot;
      root.innerHTML = `<style>:host{display:block;width:min(420px,100%);font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181c;-webkit-tap-highlight-color:transparent}*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}.lab{font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;opacity:.72}@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
.card{position:relative;height:310px;border-radius:28px;overflow:hidden;padding:20px;color:#fff;
 background:linear-gradient(180deg,#2b2350 0%,#6d2b5e 46%,#e76f51 82%,#f4a261 100%)}
.sun{position:absolute;right:34px;top:38px;width:56px;height:56px;border-radius:50%;background:radial-gradient(circle,#ffe8b3,#ffb35c);box-shadow:0 0 44px #ffb35caa;transition:transform .8s}
.hills{position:absolute;left:-10%;right:-10%;bottom:-58px;height:120px;border-radius:50%;background:#1d1838;opacity:.85}
.lab{color:#ffd9a8;position:relative;z-index:2}.title{position:relative;z-index:2;font-size:22px;font-weight:800;margin-top:5px}
.view{position:relative;z-index:2;margin-top:16px;height:158px;overflow:hidden;mask-image:linear-gradient(transparent,#000 14%,#000 86%,transparent)}
.list{transition:transform .65s cubic-bezier(.25,1,.3,1);padding:34px 2px}
.item{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:11px 14px;margin:7px 0;border-radius:16px;background:#ffffff1c;backdrop-filter:blur(8px);color:#fff;font-weight:650;opacity:.55;transform:scale(.96);transition:all .45s}
.item.focus{opacity:1;transform:scale(1.02);background:#ffffff33;box-shadow:0 10px 28px #0004}
.box{width:24px;height:24px;flex:none;border-radius:8px;border:2px solid #ffffffbb;display:grid;place-items:center;font-size:15px}
.item.done .box{background:#2ee6a8;border-color:#2ee6a8;color:#073b2a}
.item.done .txt{text-decoration:line-through;opacity:.65}
.foot{position:absolute;z-index:2;left:20px;right:20px;bottom:16px;display:flex;align-items:center;gap:12px}
.bar{flex:1;height:8px;border-radius:99px;background:#ffffff33;overflow:hidden}.bar i{display:block;height:100%;width:0;background:#2ee6a8;border-radius:99px;transition:width .5s}
.reset{color:#fff;font-weight:700;background:#ffffff2b;padding:8px 14px;border-radius:99px}
</style>
<div class="card"><div class="sun"></div><div class="hills"></div><div class="lab" data-label></div><div class="title">Tonight, one by one</div>
<div class="view"><div class="list"></div></div>
<div class="foot"><div class="bar"><i></i></div><span class="count">0 / 5</span><button class="reset">Reset</button></div></div>
`;
      const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
      const le=$('[data-label]'); if(le) le.textContent=this.getAttribute('label')||'Dusk Tasks';
      const emit=d=>this.emit(d), on=(a,b,c,d)=>this.on(a,b,c,d), self=this;

      const list=$('.list'),items=['Water the balcony plants','Reply to Maya about Friday','Pack the camera bag','Stretch for ten minutes','Lights out by eleven'];
      let focus=0;const done=new Set();
      items.forEach((t,i)=>{const b=document.createElement('button');b.className='item';
        b.innerHTML=`<span class="box"></span><span class="txt">${t}</span>`;b.dataset.i=i;list.appendChild(b);});
      const els=$$('.item');
      const render=()=>{els.forEach((el,i)=>{el.classList.toggle('focus',i===focus);el.classList.toggle('done',done.has(i));
          el.querySelector('.box').textContent=done.has(i)?'✓':'';});
        list.style.transform=`translateY(${-focus*58}px)`;
        $('.bar i').style.width=(done.size/items.length*100)+'%';
        $('.count').textContent=done.size+' / '+items.length;
        $('.sun').style.transform=`translateY(${done.size*9}px)`;};
      render();
      els.forEach(el=>on(el,'click',()=>{const i=+el.dataset.i;focus=i;
        done.has(i)?done.delete(i):done.add(i);
        if(done.has(i)){const next=items.findIndex((_,j)=>j>i&&!done.has(j));if(next>-1)setTimeout(()=>{focus=next;render();},260);}
        render();emit({index:i,task:items[i],done:done.has(i),completed:done.size,total:items.length});}));
      on($('.reset'),'click',()=>{done.clear();focus=0;render();emit({reset:true,completed:0,total:items.length});});

    }
  }
  customElements.define(tag, El);
})();
