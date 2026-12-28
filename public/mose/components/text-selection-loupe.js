(() => {
  const tag='motion-text-selection-loupe';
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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:linear-gradient(180deg,#f5f6fa,#eceef4);overflow:hidden;user-select:none}
.card{position:absolute;background:rgba(255,255,255,.82);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.9);box-shadow:0 calc(18*var(--u)) calc(40*var(--u)) rgba(35,40,70,.14),inset 0 1px 0 #fff;border-radius:calc(22*var(--u))}
.btn{border:0;cursor:pointer;font:inherit;font-weight:600;background:#18191e;color:#fff;border-radius:99px;padding:calc(10*var(--u)) calc(20*var(--u));font-size:calc(15*var(--u));transition:transform .18s}
.btn:active{transform:scale(.95)}
.seg{display:flex;background:rgba(120,125,145,.16);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(14*var(--u));font-weight:550;color:#555a68;padding:calc(8*var(--u)) calc(18*var(--u));border-radius:99px;cursor:pointer;transition:all .3s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 2px 10px rgba(30,35,60,.16)}
input[type=range]{-webkit-appearance:none;width:100%;height:calc(8*var(--u));border-radius:99px;background:rgba(120,125,145,.25);outline:none}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:calc(30*var(--u));height:calc(30*var(--u));border-radius:50%;background:rgba(255,255,255,.92);border:1px solid rgba(0,0,0,.06);box-shadow:0 3px 12px rgba(30,35,60,.25),inset 0 1px 0 #fff;cursor:grab}
.lab{font-size:calc(13*var(--u));color:#7a7f8e;font-weight:550;letter-spacing:.04em}
.big{font-size:calc(44*var(--u));font-weight:750;letter-spacing:-.02em}
.text{position:absolute;left:50%;top:calc(84*var(--u));transform:translateX(-50%);width:calc(470*var(--u));font-size:calc(25*var(--u));line-height:1.55;font-weight:550;cursor:text;user-select:none}
.text mark{background:rgba(10,132,255,.24);border-radius:calc(6*var(--u));padding:0 calc(2*var(--u))}
.loupe2{position:absolute;width:calc(150*var(--u));height:calc(96*var(--u));border-radius:calc(48*var(--u));background:rgba(255,255,255,.72);backdrop-filter:blur(4px);border:calc(2.5*var(--u)) solid rgba(255,255,255,.95);box-shadow:0 calc(18*var(--u)) calc(40*var(--u)) rgba(35,45,80,.28);display:grid;place-items:center;transform:translate(-50%,-130%);pointer-events:none;opacity:0;transition:opacity .25s}
.loupe2 span{font-size:calc(30*var(--u));font-weight:700}
.handles i{position:absolute;width:calc(20*var(--u));height:calc(20*var(--u));border-radius:50%;background:#0a84ff;border:calc(3*var(--u)) solid #fff;box-shadow:0 4px 12px rgba(10,110,255,.45);transform:translate(-50%,-50%);opacity:0}</style><div class="stage"><p class="text">Liquid glass bends light at the edge of every surface, so text underneath stays readable while the interface feels alive.</p>
<div class="loupe2"><span></span></div><div class="handles"><i class="h-start"></i><i class="h-end"></i></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const text=q('.text'),loupe=q('.loupe2'),word=loupe.querySelector('span');
const words=text.textContent.split(' ');
text.innerHTML=words.map(w=>`<span class="w">${w}</span>`).join(' ');
qa('.w').forEach(w=>this.on(w,'click',e=>{
 qa('.w').forEach(x=>x.innerHTML=x.textContent);
 w.innerHTML=`<mark>${w.textContent}</mark>`;
 const stage=q('.stage'),sr=stage.getBoundingClientRect(),r=w.getBoundingClientRect();
 loupe.style.left=(r.left-sr.left+r.width/2)+'px';
 loupe.style.top=(r.top-sr.top)+'px';loupe.style.opacity=1;
 word.textContent=w.textContent.replace(/[^A-Za-z]/g,'');
 this.emit({value:word.textContent,label:'selected'});}));

    }
  }
  customElements.define(tag,El);
})();
