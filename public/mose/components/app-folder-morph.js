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
.icon{position:absolute;width:calc(56*var(--u));height:calc(56*var(--u));border-radius:calc(15*var(--u));display:grid;place-items:center;color:#fff;box-shadow:0 calc(14*var(--u)) calc(28*var(--u)) rgba(40,50,90,.2),inset 0 1px 0 rgba(255,255,255,.55);transition:all .7s cubic-bezier(.28,1.25,.36,1)}
.icon svg,.mini svg{width:62%;height:62%;display:block;filter:drop-shadow(0 1px 2px rgba(0,0,0,.18))}
.i-green{left:calc(196*var(--u));top:calc(86*var(--u));background:linear-gradient(150deg,#4ade80,#16a34a)}
.i-orange{right:calc(196*var(--u));top:calc(98*var(--u));background:linear-gradient(150deg,#fbbf24,#f97316)}
.i-purple{left:calc(208*var(--u));bottom:calc(82*var(--u));background:linear-gradient(150deg,#a78bfa,#6d28d9)}
.i-red{right:calc(204*var(--u));bottom:calc(88*var(--u));background:linear-gradient(150deg,#fb7185,#e11d48)}
.stage.open .icon{opacity:.22;transform:scale(.8);filter:blur(2px) saturate(.7)}
/* continuous morph: same 3x3 grid of 9 apps in both states, only
   folder size / radius / gap / padding / label visibility animate */
.folder{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(112*var(--u));height:calc(112*var(--u));border-radius:calc(28*var(--u));background:rgba(255,255,255,.72);border:1px solid rgba(255,255,255,.95);box-shadow:0 calc(24*var(--u)) calc(48*var(--u)) rgba(40,50,90,.2);backdrop-filter:blur(14px);display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:calc(7*var(--u));padding:calc(13*var(--u));transition:all .72s cubic-bezier(.28,1.22,.36,1);z-index:3}
.stage.open .folder{width:calc(252*var(--u));height:calc(252*var(--u));border-radius:calc(40*var(--u));gap:calc(20*var(--u)) calc(16*var(--u));padding:calc(26*var(--u)) calc(24*var(--u)) calc(34*var(--u));background:rgba(255,255,255,.86)}
.mini{position:relative;border-radius:24%;display:grid;place-items:center;color:#fff;box-shadow:0 calc(6*var(--u)) calc(14*var(--u)) rgba(40,50,90,.18),inset 0 1px 0 rgba(255,255,255,.55);transition:all .72s cubic-bezier(.28,1.22,.36,1)}
.mini .lab{position:absolute;left:50%;bottom:calc(-17*var(--u));transform:translateX(-50%) translateY(calc(-4*var(--u))) scale(.7);font-size:calc(11*var(--u));font-weight:650;color:#4a4f5e;white-space:nowrap;opacity:0;transition:all .5s cubic-bezier(.3,1.3,.4,1)}
.stage.open .mini .lab{opacity:1;transform:translateX(-50%) translateY(0) scale(1)}
.mini:active{transform:scale(.9)}
.hint{position:absolute;left:50%;bottom:calc(30*var(--u));transform:translateX(-50%);color:#9a9eaa;font-size:calc(13*var(--u));font-weight:560;z-index:4}
</style><div class="stage">
<div class="blob"></div>
<div class="icon i-green"><svg viewBox="0 0 24 24" fill="#fff"><path d="M12 3C6.5 3 2 6.9 2 11.7c0 2.7 1.5 5.1 3.8 6.6-.2 1.2-.8 2.6-1.8 3.7 2.2-.2 4.3-1.1 5.7-2.1.7.2 1.5.3 2.3.3 5.5 0 10-3.9 10-8.7S17.5 3 12 3z"/></svg></div>
<div class="icon i-orange"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4" fill="#fff" stroke="none"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2"/></svg></div>
<div class="icon i-purple"><svg viewBox="0 0 24 24" fill="#fff"><path d="M9 18.5A3.5 3.5 0 1 1 5.5 15c.5 0 1 .1 1.5.3V5l11-2.2V15a3.5 3.5 0 1 1-2-3.2V6L9 7.6z"/></svg></div>
<div class="icon i-red"><svg viewBox="0 0 24 24" fill="#fff"><path d="M12 21s-7.5-4.7-10-9.3C.4 8.6 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.4h4C15 6.1 16.4 5 18.3 5c3.4 0 5.3 3.6 3.7 6.7C19.5 16.3 12 21 12 21z" transform="scale(.92) translate(1,0)"/></svg></div>
<div class="folder"></div>
<div class="hint">Tap folder to open</div>
</div>`;
      const q=s=>root.querySelector(s);
      const S=(inner)=>`<svg viewBox="0 0 24 24">${inner}</svg>`;
      const apps=[
        ['Camera','linear-gradient(150deg,#5b6472,#23272f)',S('<rect x="2.5" y="7" width="19" height="13" rx="3" fill="#e8ecf2"/><rect x="8" y="4" width="8" height="3.5" rx="1.5" fill="#c6cdd8"/><circle cx="12" cy="13.5" r="4" fill="#3a4150"/><circle cx="12" cy="13.5" r="2.2" fill="#7cc7f5"/>')],
        ['Music','linear-gradient(150deg,#fc6a85,#e8324f)',S('<path d="M9 18.5A3.5 3.5 0 1 1 5.5 15c.5 0 1 .1 1.5.3V5l11-2.2V15a3.5 3.5 0 1 1-2-3.2V6L9 7.6z" fill="#fff"/>')],
        ['Messages','linear-gradient(150deg,#67e07a,#12b76a)',S('<path d="M12 3C6.5 3 2 6.9 2 11.7c0 2.7 1.5 5.1 3.8 6.6-.2 1.2-.8 2.6-1.8 3.7 2.2-.2 4.3-1.1 5.7-2.1.7.2 1.5.3 2.3.3 5.5 0 10-3.9 10-8.7S17.5 3 12 3z" fill="#fff"/>')],
        ['Photos','linear-gradient(150deg,#ffffff,#eef1f6)',S('<g opacity=".92"><ellipse cx="12" cy="6.5" rx="2.6" ry="4" fill="#ff9500"/><ellipse cx="12" cy="17.5" rx="2.6" ry="4" fill="#34c759"/><ellipse cx="6.5" cy="12" rx="4" ry="2.6" fill="#ff4d6d"/><ellipse cx="17.5" cy="12" rx="4" ry="2.6" fill="#2f9df0"/><ellipse cx="8.2" cy="8.2" rx="3.4" ry="2.3" transform="rotate(-45 8.2 8.2)" fill="#ffcc02"/><ellipse cx="15.8" cy="15.8" rx="3.4" ry="2.3" transform="rotate(-45 15.8 15.8)" fill="#af52de"/></g>')],
        ['Maps','linear-gradient(150deg,#8fe388,#3fae5a)',S('<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z" fill="#dff5d8"/><path d="M9 3v16M15 5v16" stroke="#9fd08f" stroke-width="1.6"/><path d="M12 20s-4.5-4.2-4.5-8A4.5 4.5 0 0 1 12 7.5 4.5 4.5 0 0 1 16.5 12c0 3.8-4.5 8-4.5 8z" fill="#ff3b30"/><circle cx="12" cy="12" r="1.8" fill="#fff"/>')],
        ['Clock','linear-gradient(150deg,#3a3f4a,#111318)',S('<circle cx="12" cy="12" r="9" fill="#fff"/><path d="M12 7v5l3.5 2" stroke="#111318" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M12 5.5v1.6M12 16.9v1.6M5.5 12h1.6M16.9 12h1.6" stroke="#ff9500" stroke-width="1.8" stroke-linecap="round"/>')],
        ['Weather','linear-gradient(150deg,#4da3ff,#1c5fd6)',S('<circle cx="8.5" cy="8.5" r="3.6" fill="#ffcc02"/><path d="M7 19a4 4 0 1 1 .8-7.9A5 5 0 0 1 17.4 13 3.4 3.4 0 0 1 16.5 19z" fill="#fff"/>')],
        ['Notes','linear-gradient(150deg,#ffffff,#f2f3f7)',S('<path d="M3 3h18v6H3z" fill="#ffcc02"/><path d="M6 13h12M6 16.5h12M6 20h7" stroke="#c9cdd6" stroke-width="1.9" stroke-linecap="round"/>')],
        ['Health','linear-gradient(150deg,#ffffff,#f6f0f2)',S('<path d="M12 20.5S4.7 15.9 3 11.4C1.7 8 3.9 5 6.9 5c1.9 0 3.5 1 4.4 2.5h1.4C13.6 6 15.2 5 17.1 5c3 0 5.2 3 3.9 6.4-1.7 4.5-9 9.1-9 9.1z" fill="#ff2d55"/>')],
      ];
      const folder=q('.folder');
      apps.forEach(([name,bg,glyph])=>{
        const m=document.createElement('div');
        m.className='mini';m.title=name;
        m.style.background=bg;
        m.innerHTML=glyph+'<span class="lab">'+name+'</span>';
        folder.appendChild(m);
        this.on(m,'click',e=>{
          if(open){e.stopPropagation();this.emit({value:name,label:'App'});}
        });
      });
      let open=false; // referenced by mini click handlers above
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
