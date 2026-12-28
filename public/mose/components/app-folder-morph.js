(() => {
  const tag='motion-app-folder-morph';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none;cursor:pointer}
.blob{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(400*var(--u));height:calc(320*var(--u));border-radius:calc(44*var(--u));background:
 radial-gradient(46% 52% at 18% 22%,rgba(120,220,200,.5),rgba(120,220,200,0) 70%),
 radial-gradient(48% 54% at 84% 18%,rgba(255,190,170,.55),rgba(255,190,170,0) 70%),
 radial-gradient(52% 56% at 82% 86%,rgba(255,170,200,.5),rgba(255,170,200,0) 70%),
 radial-gradient(50% 54% at 16% 86%,rgba(170,180,255,.5),rgba(170,180,255,0) 70%),
 linear-gradient(150deg,#f4f8ff,#fdf3f7)}
.icon{position:absolute;width:calc(56*var(--u));height:calc(56*var(--u));border-radius:calc(15*var(--u));display:grid;place-items:center;color:#fff;font-weight:750;font-size:calc(22*var(--u));box-shadow:0 calc(14*var(--u)) calc(28*var(--u)) rgba(40,50,90,.2),inset 0 1px 0 rgba(255,255,255,.55);transition:all .65s cubic-bezier(.28,1.3,.36,1)}
.i-green{left:calc(196*var(--u));top:calc(86*var(--u));background:linear-gradient(150deg,#4ade80,#16a34a)}
.i-orange{right:calc(196*var(--u));top:calc(98*var(--u));background:linear-gradient(150deg,#fbbf24,#f97316)}
.i-purple{left:calc(208*var(--u));bottom:calc(82*var(--u));background:linear-gradient(150deg,#a78bfa,#6d28d9)}
.i-red{right:calc(204*var(--u));bottom:calc(88*var(--u));background:linear-gradient(150deg,#fb7185,#e11d48)}
.stage.open .icon{opacity:.25;transform:scale(.82)}
.folder{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(108*var(--u));height:calc(108*var(--u));border-radius:calc(28*var(--u));background:rgba(255,255,255,.78);border:1px solid rgba(255,255,255,.95);box-shadow:0 calc(24*var(--u)) calc(48*var(--u)) rgba(40,50,90,.2);backdrop-filter:blur(14px);display:grid;grid-template-columns:repeat(2,1fr);gap:calc(10*var(--u));padding:calc(16*var(--u));transition:all .65s cubic-bezier(.28,1.3,.36,1);z-index:3}
.stage.open .folder{width:calc(236*var(--u));height:calc(236*var(--u));border-radius:calc(38*var(--u));grid-template-columns:repeat(3,1fr);gap:calc(16*var(--u));padding:calc(24*var(--u))}
.mini{border-radius:22%;display:grid;place-items:center;color:#fff;font-weight:750;font-size:calc(15*var(--u));box-shadow:inset 0 1px 0 rgba(255,255,255,.55);transition:all .5s}
.mini.extra{display:none}
.stage.open .mini{font-size:calc(21*var(--u))}
.stage.open .mini.extra{display:grid}
.hint{position:absolute;left:50%;bottom:calc(30*var(--u));transform:translateX(-50%);color:#9a9eaa;font-size:calc(13*var(--u));font-weight:560;z-index:4}
</style><div class="stage">
<div class="blob"></div>
<div class="icon i-green">&#9679;</div>
<div class="icon i-orange">&#9733;</div>
<div class="icon i-purple">&#9836;</div>
<div class="icon i-red">&#9829;</div>
<div class="folder"></div>
<div class="hint">Tap folder to open</div>
</div>`;
      const q=s=>root.querySelector(s);
      const apps=[
        ['#2f9df0','&#9719;'],['#ff4d6d','&#9836;'],['#34c759','&#10003;'],
        ['#af52de','&#10022;'],['#ff9500','&#9728;'],['#5e5ce6','&#9789;'],
        ['#ffcc02','&#9889;'],['#64d2ff','&#9729;'],['#ff6482','&#9829;'],
      ];
      const folder=q('.folder');
      apps.forEach(([bg,glyph],i)=>{
        const m=document.createElement('div');
        m.className='mini'+(i>=4?' extra':'');
        m.style.background=bg;m.innerHTML=glyph;
        folder.appendChild(m);
      });
      let open=false;
      this.on(q('.stage'),'click',()=>{
        open=!open;
        q('.stage').classList.toggle('open',open);
        q('.hint').textContent=open?'Tap to close':'Tap folder to open';
        this.emit({value:open?9:4,label:open?'Folder open':'Folder closed'});
      });
    }
  }
  customElements.define(tag,El);
})();
