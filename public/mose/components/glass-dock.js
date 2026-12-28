(() => {
  const tag='motion-glass-dock';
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

      root.innerHTML=`<style>:host{display:block;width:min(680px,100%);container-type:inline-size;font-family:Inter,system-ui,-apple-system,'PingFang SC',sans-serif;color:#17181d;-webkit-tap-highlight-color:transparent;--u:calc(100cqw/680)}
*{box-sizing:border-box}
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#ffffff;overflow:hidden;user-select:none}
.glow{position:absolute;left:50%;top:50%;width:calc(300*var(--u));height:calc(190*var(--u));transform:translate(-50%,-56%);background:radial-gradient(ellipse,rgba(255,90,120,.20),rgba(255,90,120,0) 65%);pointer-events:none}
.dock{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;gap:calc(18*var(--u));align-items:flex-end;padding:calc(16*var(--u)) calc(20*var(--u));border-radius:calc(34*var(--u));background:linear-gradient(160deg,rgba(255,255,255,.82),rgba(240,244,252,.58));backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.9);box-shadow:0 calc(22*var(--u)) calc(48*var(--u)) rgba(35,45,90,.17),inset 0 1px 0 #fff}
.app{width:calc(72*var(--u));height:calc(72*var(--u));border:0;border-radius:calc(18*var(--u));cursor:pointer;display:grid;place-items:center;color:#fff;box-shadow:0 calc(9*var(--u)) calc(20*var(--u)) rgba(35,45,90,.22),inset 0 1px 0 rgba(255,255,255,.55);transform-origin:50% 100%;transition:transform .28s cubic-bezier(.3,1.4,.4,1);padding:0}
.app svg{width:calc(36*var(--u));height:calc(36*var(--u))}
</style><div class="stage"><div class="glow"></div><div class="dock">
<button class="app" data-n="Messages" style="background:linear-gradient(160deg,#5ee06e,#17b83a)"><svg viewBox="0 0 24 24" fill="#fff"><path d="M12 3C6.5 3 2 6.9 2 11.7c0 2.7 1.5 5.1 3.8 6.6-.2 1.2-.8 2.6-1.8 3.7 2.2-.2 4.3-1.1 5.7-2.1.7.2 1.5.3 2.3.3 5.5 0 10-3.9 10-8.7S17.5 3 12 3z"/></svg></button>
<button class="app" data-n="Safari" style="background:linear-gradient(160deg,#3db2ff,#0a5cff)"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="#fff"/><path d="M16.5 7.5 14 14l-6.5 2.5L10 10z" fill="#0a84ff"/><path d="M16.5 7.5 14 14l-4-4z" fill="#ff5a4e"/></svg></button>
<button class="app" data-n="Music" style="background:linear-gradient(160deg,#ff7a6e,#f51f3d)"><svg viewBox="0 0 24 24" fill="#fff"><path d="M9 18.5V6l10-2v11.5a3.5 3.5 0 1 1-2-3.16V7.2L11 8.8v9.7a3.5 3.5 0 1 1-2-3.16z" transform="translate(-.5,1)"/></svg></button>
<button class="app" data-n="Notes" style="background:linear-gradient(160deg,#ffd94d,#ffb340)"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M6 7h12M6 12h12M6 17h7"/></svg></button>
<button class="app" data-n="Photos" style="background:linear-gradient(160deg,#c084fc,#9333ea)"><svg viewBox="0 0 24 24"><g fill="#fff" opacity=".95"><ellipse cx="12" cy="6.2" rx="2.1" ry="3.4"/><ellipse cx="12" cy="17.8" rx="2.1" ry="3.4"/><ellipse cx="6.2" cy="12" rx="3.4" ry="2.1"/><ellipse cx="17.8" cy="12" rx="3.4" ry="2.1"/><ellipse cx="7.9" cy="7.9" rx="2.1" ry="3.2" transform="rotate(-45 7.9 7.9)"/><ellipse cx="16.1" cy="16.1" rx="2.1" ry="3.2" transform="rotate(-45 16.1 16.1)"/><ellipse cx="16.1" cy="7.9" rx="3.2" ry="2.1" transform="rotate(-45 16.1 7.9)"/><ellipse cx="7.9" cy="16.1" rx="3.2" ry="2.1" transform="rotate(-45 7.9 16.1)"/></g></svg></button>
</div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const apps=qa('.app'),dock=q('.dock');
const applyScale=fn=>apps.forEach((a,i)=>{const s=fn(i);a.style.transform=`scale(${s}) translateY(${-((s-1)*30)}px)`;});
const rest=()=>applyScale(i=>[1,1.10,1.30,1.12,1][i]);
rest();
const magnify=e=>{apps.forEach(a=>{const r=a.getBoundingClientRect(),cx=r.left+r.width/2;
  const d=Math.abs(e.clientX-cx),s=1+Math.max(0,1-d/(r.width*1.7))*.42;
  a.style.transform=`scale(${s}) translateY(${-((s-1)*30)}px)`;});};
this.on(dock,'pointermove',magnify);
this.on(dock,'pointerleave',rest);
apps.forEach(a=>this.on(a,'click',()=>this.emit({value:a.dataset.n,label:'app'})));

    }
  }
  customElements.define(tag,El);
})();
