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
:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fbfbfc;overflow:hidden;user-select:none}
:host{color:#1c1e24}
.stage{cursor:pointer}
.blob{position:absolute;left:50%;top:50%;transform:translate(-50%,-48%);opacity:.42;width:calc(470*var(--u));height:calc(330*var(--u));border-radius:calc(48*var(--u));background:
 radial-gradient(46% 52% at 14% 20%,rgba(120,220,255,.55),rgba(120,220,255,0) 70%),
 radial-gradient(48% 54% at 86% 16%,rgba(255,190,220,.6),rgba(255,190,220,0) 70%),
 radial-gradient(52% 56% at 84% 88%,rgba(255,190,170,.55),rgba(255,190,170,0) 70%),
 radial-gradient(50% 54% at 14% 88%,rgba(170,200,255,.5),rgba(170,200,255,0) 70%),
 linear-gradient(150deg,#f4f8ff,#fdf3f7)}
.icon{position:absolute;width:calc(52*var(--u));height:calc(52*var(--u));border-radius:calc(15*var(--u));display:grid;place-items:center;color:#fff;box-shadow:0 calc(14*var(--u)) calc(28*var(--u)) rgba(40,50,90,.2),inset 0 1px 0 rgba(255,255,255,.55);transition:all .75s cubic-bezier(.28,1.25,.36,1)}
.icon svg,.mini svg{width:60%;height:60%;display:block}
.i-green{left:calc(186*var(--u));top:calc(104*var(--u));background:linear-gradient(150deg,#4ade80,#16a34a)}
.i-orange{right:calc(186*var(--u));top:calc(116*var(--u));background:linear-gradient(150deg,#fbbf24,#f97316)}
.i-purple{left:calc(198*var(--u));bottom:calc(92*var(--u));background:linear-gradient(150deg,#a78bfa,#6d28d9)}
.i-red{right:calc(194*var(--u));bottom:calc(98*var(--u));background:linear-gradient(150deg,#fb7185,#e11d48)}
.stage.open .icon{opacity:.18;transform:scale(.78);filter:blur(2px) saturate(.7)}
.folder{position:absolute;left:50%;top:50%;transform:translate(-50%,-48%);width:calc(104*var(--u));height:calc(104*var(--u));border-radius:calc(26*var(--u));background:rgba(255,255,255,.78);border:1px solid rgba(255,255,255,.95);box-shadow:0 calc(24*var(--u)) calc(48*var(--u)) rgba(40,50,90,.2);backdrop-filter:blur(14px);display:grid;grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(2,1fr);gap:calc(8*var(--u));padding:calc(12*var(--u));transition:all .78s cubic-bezier(.28,1.22,.36,1);z-index:3}
.stage.open .folder{width:calc(234*var(--u));height:calc(234*var(--u));border-radius:calc(42*var(--u));grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:calc(14*var(--u));padding:calc(22*var(--u));background:rgba(255,255,255,.9)}
.mini{border-radius:26%;display:grid;place-items:center;color:#fff;box-shadow:0 calc(7*var(--u)) calc(15*var(--u)) rgba(40,50,90,.18),inset 0 1px 0 rgba(255,255,255,.55);transition:all .78s cubic-bezier(.28,1.22,.36,1)}
.folder .mini:nth-child(n+5){display:none}
.stage.open .folder .mini:nth-child(n+5){display:grid}
.mini:active{transform:scale(.9)}
</style><div class="stage open">
<div class="blob"></div>
<div class="icon i-green"><svg viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="12" r="5"/></svg></div>
<div class="icon i-orange"><svg viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="12" r="5"/></svg></div>
<div class="icon i-purple"><svg viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="12" r="5"/></svg></div>
<div class="icon i-red"><svg viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="12" r="5"/></svg></div>
<div class="folder"></div>
</div>`;
      const q=s=>root.querySelector(s);
      const S=inner=>`<svg viewBox="0 0 24 24">${inner}</svg>`;
      const apps=[
        ['Camera','linear-gradient(150deg,#38b6f6,#0a6cff)',S('<circle cx="12" cy="12" r="6.5" fill="none" stroke="#fff" stroke-width="2.6"/>')],
        ['Music','linear-gradient(150deg,#fc6a85,#e8324f)',S('<path d="M9 18.5A3.5 3.5 0 1 1 5.5 15c.5 0 1 .1 1.5.3V5l11-2.2V15a3.5 3.5 0 1 1-2-3.2V6L9 7.6z" fill="#fff"/>')],
        ['Messages','linear-gradient(150deg,#67e07a,#12b76a)',S('<path d="M12 3C6.5 3 2 6.9 2 11.7c0 2.7 1.5 5.1 3.8 6.6-.2 1.2-.8 2.6-1.8 3.7 2.2-.2 4.3-1.1 5.7-2.1.7.2 1.5.3 2.3.3 5.5 0 10-3.9 10-8.7S17.5 3 12 3z" fill="#fff"/>')],
        ['Sparkle','linear-gradient(150deg,#a78bfa,#7c3aed)',S('<path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill="#fff"/>')],
        ['Sun','linear-gradient(150deg,#fbbf24,#f59e0b)',S('<circle cx="12" cy="12" r="5" fill="#fff"/>')],
        ['Bolt','linear-gradient(150deg,#2dd4bf,#0d9488)',S('<path d="M13.2 2 4.6 13.4h5.2L8.6 22l8.8-11.6h-5.4L13.2 2z" fill="#fff"/>')],
        ['Cloud','linear-gradient(150deg,#60c8fa,#2563eb)',S('<path d="M7 19a4 4 0 1 1 .8-7.9A5 5 0 0 1 17.4 13 3.4 3.4 0 0 1 16.5 19z" fill="#fff"/>')],
        ['Health','linear-gradient(150deg,#fb923c,#ea580c)',S('<path d="M12 20.5S4.7 15.9 3 11.4C1.7 8 3.9 5 6.9 5c1.9 0 3.5 1 4.4 2.5h1.4C13.6 6 15.2 5 17.1 5c3 0 5.2 3 3.9 6.4-1.7 4.5-9 9.1-9 9.1z" fill="#fff"/>')],
        ['Moon','linear-gradient(150deg,#818cf8,#4338ca)',S('<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" fill="#fff"/>')],
      ];
      const folder=q('.folder');
      let open=true;
      apps.forEach(([name,bg,glyph])=>{
        const m=document.createElement('div');
        m.className='mini';m.title=name;m.style.background=bg;m.innerHTML=glyph;
        folder.appendChild(m);
        this.on(m,'click',e=>{
          if(open){e.stopPropagation();this.emit({value:name,label:'App'});}
        });
      });
      let auto=true,idle=null;
      const set=v=>{open=v;q('.stage').classList.toggle('open',open);};
      this.every(3000,()=>{ if(auto) set(!open); });
      this.on(q('.stage'),'click',()=>{
        auto=false;set(!open);
        this.emit({value:open?9:4,label:open?'Folder open':'Folder closed'});
        if(idle)clearTimeout(idle);
        idle=setTimeout(()=>{auto=true;},9000);this._timers.push(idle);
      });

    }
  }
  customElements.define(tag,El);
})();
