(() => {
  const tag = 'motion-glass-star-v2';
  if (customElements.get(tag)) return;
  class El extends HTMLElement {
    static observedAttributes = ['label'];
    constructor(){super();this.attachShadow({mode:'open'});this._raf=0;this._cl=[];}
    connectedCallback(){this.mount();}
    disconnectedCallback(){cancelAnimationFrame(this._raf);this._cl.forEach(f=>f());this._cl=[];}
    attributeChangedCallback(n,o,v){if(n==='label'&&o!==v){const e=this.shadowRoot.querySelector('[data-label]');if(e)e.textContent=v||'Unboxing';}}
    emit(detail){this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail}));}
    on(el,ev,fn,opt){el.addEventListener(ev,fn,opt);this._cl.push(()=>el.removeEventListener(ev,fn,opt));}
    mount(){
      const root=this.shadowRoot;
      root.innerHTML = `<style>:host{display:block;width:min(420px,100%);font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181c;-webkit-tap-highlight-color:transparent}*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}.lab{font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;opacity:.72}@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
.stage{position:relative;height:310px;border-radius:28px;background:linear-gradient(170deg,#fdf3e3,#fde8ec);padding:18px;overflow:hidden}
.lab{color:#8a5a2b}.hint{font-size:12px;color:#a07a4e;margin-top:3px}
.boxwrap{position:absolute;left:50%;bottom:34px;transform:translateX(-50%);width:250px;height:196px}
.char{position:absolute;left:50%;bottom:104px;transform:translate(-50%,46px) scale(.4);font-size:88px;opacity:0;transition:all .7s cubic-bezier(.2,1.5,.3,1);z-index:1;filter:drop-shadow(0 14px 16px #b4530933)}
.boxwrap.open .char{transform:translate(-50%,0) scale(1);opacity:1}
.lid{position:absolute;left:-8px;right:-8px;top:52px;height:44px;background:linear-gradient(#d9a05b,#c98a42);border-radius:10px;z-index:3;transform-origin:left bottom;transition:transform .7s cubic-bezier(.25,1.2,.35,1);box-shadow:0 8px 18px #8a5a2b33}
.boxwrap.open .lid{transform:rotate(-64deg) translate(-26px,-10px)}
.body{position:absolute;left:0;right:0;top:92px;bottom:0;background:linear-gradient(160deg,#e3ac67,#c98a42);border-radius:8px 8px 16px 16px;z-index:2;box-shadow:inset 0 0 0 1px #a96f2e66}
.body:after{content:"FRAGILE · WITH LOVE";position:absolute;left:0;right:0;bottom:16px;text-align:center;font-size:11px;letter-spacing:.18em;color:#7c4a16;font-weight:800}
.seal{position:absolute;top:48px;width:52px;height:118px;z-index:4;background:repeating-linear-gradient(45deg,#fff7e6 0 9px,#ffd9a8 9px 18px);border:1px dashed #b97a2e;color:#8a5a2b;font-weight:900;font-size:12px;writing-mode:vertical-rl;transition:all .5s;touch-action:none}
.seal:nth-of-type(1){left:22px}.seal:nth-of-type(2){left:99px}.seal:nth-of-type(3){right:22px}
.seal.torn{transform:translateY(-58px) rotate(24deg);opacity:0;pointer-events:none}
.confetti{position:absolute;inset:0;pointer-events:none;z-index:5}
.confetti i{position:absolute;width:9px;height:14px;border-radius:3px;opacity:0}
.reset{position:absolute;right:16px;bottom:16px;background:#fff;font-weight:750;padding:9px 16px;border-radius:99px;box-shadow:0 8px 20px #8a5a2b2b;opacity:0;pointer-events:none;transition:opacity .3s;z-index:6}
.reset.show{opacity:1;pointer-events:auto}
</style>
<div class="stage"><div class="lab" data-label></div><div class="hint">Tear all three seals to open the box</div>
<div class="boxwrap"><div class="char">⭐</div><div class="lid"></div><div class="body"></div>
<button class="seal" data-i="0">TEAR</button><button class="seal" data-i="1">TEAR</button><button class="seal" data-i="2">TEAR</button></div>
<div class="confetti"></div><button class="reset">↺ Pack it again</button></div>
`;
      const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
      const le=$('[data-label]'); if(le) le.textContent=this.getAttribute('label')||'Unboxing';
      const emit=d=>this.emit(d), on=(a,b,c,d)=>this.on(a,b,c,d), self=this;

      const wrapEl=$('.boxwrap'),seals=$$('.seal'),reset=$('.reset'),conf=$('.confetti'),charEl=$('.char');
      const pals=['⭐','🦊','🐙','🌈'];let torn=new Set(),round=0;
      const burst=()=>{conf.innerHTML='';const cols=['#ff5f9e','#ffb35c','#54d8ff','#7CFFCB','#9b6bff'];
        for(let i=0;i<36;i++){const p=document.createElement('i');p.style.background=cols[i%5];
          p.style.left=(38+Math.random()*24)+'%';p.style.top='34%';conf.appendChild(p);
          p.animate([{transform:'translate(0,0) rotate(0)',opacity:1},
            {transform:`translate(${(Math.random()-.5)*280}px,${60+Math.random()*170}px) rotate(${Math.random()*540-270}deg)`,opacity:0}],
            {duration:950+Math.random()*650,easing:'cubic-bezier(.2,.8,.3,1)'});}};
      seals.forEach(s=>on(s,'click',()=>{const i=+s.dataset.i;if(torn.has(i))return;
        torn.add(i);s.classList.add('torn');
        if(torn.size===3){wrapEl.classList.add('open');charEl.textContent=pals[round%pals.length];
          burst();reset.classList.add('show');emit({opened:true,seals:3,surprise:charEl.textContent});}
        else emit({opened:false,seals:torn.size});}));
      on(reset,'click',()=>{round++;torn.clear();wrapEl.classList.remove('open');
        seals.forEach(s=>s.classList.remove('torn'));reset.classList.remove('show');
        emit({opened:false,seals:0,reset:true});});

    }
  }
  customElements.define(tag, El);
})();
