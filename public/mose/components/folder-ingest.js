(() => {
  const tag='motion-folder-ingest';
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
.files{position:absolute;left:calc(90*var(--u));top:50%;transform:translateY(-50%);display:grid;gap:calc(14*var(--u))}
.file{width:calc(150*var(--u));padding:calc(13*var(--u)) calc(16*var(--u));border-radius:calc(14*var(--u));background:#fff;box-shadow:0 calc(10*var(--u)) calc(24*var(--u)) rgba(35,45,80,.13);font-weight:600;font-size:calc(14*var(--u));cursor:pointer;border:0;text-align:left;transition:all .65s cubic-bezier(.3,1.3,.4,1)}
.file i{display:inline-block;width:calc(11*var(--u));height:calc(11*var(--u));border-radius:3px;margin-right:calc(9*var(--u))}
.file.gone{transform:translate(calc(300*var(--u)),calc(10*var(--u))) scale(.25) rotate(8deg);opacity:0;pointer-events:none}
.folder{position:absolute;right:calc(110*var(--u));top:50%;transform:translateY(-50%);width:calc(230*var(--u));height:calc(170*var(--u))}
.folder .back{position:absolute;inset:0;background:linear-gradient(180deg,#5db2ff,#0a84ff);border-radius:calc(20*var(--u))}
.folder .back:before{content:'';position:absolute;left:0;top:calc(-16*var(--u));width:42%;height:calc(26*var(--u));background:#5db2ff;border-radius:calc(12*var(--u)) calc(16*var(--u)) 0 0}
.folder .front{position:absolute;left:0;right:0;bottom:0;height:78%;background:linear-gradient(180deg,rgba(140,205,255,.92),rgba(70,165,255,.95));border-radius:calc(20*var(--u));padding:calc(22*var(--u));color:#fff;transform-origin:bottom;transition:transform .5s cubic-bezier(.3,1.6,.4,1)}
.folder.bulge .front{transform:perspective(calc(500*var(--u))) rotateX(-14deg) scale(1.04)}
.folder b{display:block;font-size:calc(21*var(--u))}.folder span{opacity:.85;font-size:calc(14*var(--u))}</style><div class="stage"><div class="files"></div><div class="folder"><div class="back"></div><div class="front"><b>Design</b><span>0 files</span></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const names=[['Hero.png','#ff9500'],['Icons.svg','#af52de'],['Notes.md','#34c759'],['Deck.key','#0a84ff']];
const box=q('.files'),folder=q('.folder'),count=q('.folder span');let n=0;
names.forEach(([name,c])=>{const b=document.createElement('button');b.className='file';
 b.innerHTML=`<i style="background:${c}"></i>${name}`;box.appendChild(b);
 this.on(b,'click',()=>{b.classList.add('gone');n++;count.textContent=n+' files';
  folder.classList.add('bulge');setTimeout(()=>folder.classList.remove('bulge'),420);
  this.emit({value:n,label:name});});});

    }
  }
  customElements.define(tag,El);
})();
