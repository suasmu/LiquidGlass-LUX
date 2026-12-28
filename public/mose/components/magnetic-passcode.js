(() => {
  const tag='motion-magnetic-passcode';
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
.wrap{position:absolute;left:50%;top:calc(190*var(--u));transform:translate(-50%,-50%);display:flex;gap:calc(13*var(--u));align-items:center;outline:none}
.box{position:relative;width:calc(56*var(--u));height:calc(66*var(--u));border-radius:calc(15*var(--u));background:#fbfcfe;border:1.5px solid #d7e5fb;box-shadow:0 calc(8*var(--u)) calc(22*var(--u)) rgba(35,45,90,.07);display:grid;place-items:center;font-size:calc(26*var(--u));font-weight:700;cursor:pointer;transition:all .45s cubic-bezier(.3,1.45,.35,1);color:#17181d}
.box.focus{width:calc(60*var(--u));height:calc(70*var(--u));border:2px solid #0a84ff;background:#fff;box-shadow:0 calc(14*var(--u)) calc(32*var(--u)) rgba(10,132,255,.22);z-index:2}
.pad{position:absolute;left:50%;top:calc(262*var(--u));transform:translate(-50%,calc(14*var(--u)));display:grid;grid-template-columns:repeat(3,calc(58*var(--u)));gap:calc(8*var(--u));opacity:0;pointer-events:none;transition:all .35s cubic-bezier(.3,1.3,.4,1)}
.pad.show{opacity:1;pointer-events:auto;transform:translate(-50%,0)}
.pad button{height:calc(42*var(--u));border:1px solid rgba(20,25,50,.05);background:#fff;border-radius:calc(14*var(--u));font:inherit;font-size:calc(18*var(--u));font-weight:600;cursor:pointer;box-shadow:0 calc(5*var(--u)) calc(14*var(--u)) rgba(35,45,90,.08);transition:transform .15s}
.pad button:active{transform:scale(.92);background:#eef5ff}
</style><div class="stage"><div class="wrap" tabindex="0">
<div class="box"><span></span></div><div class="box"><span></span></div><div class="box"><span></span></div><div class="box"><span></span></div><div class="box"><span></span></div><div class="box"><span></span></div>
</div><div class="pad"></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
const wrap=q('.wrap'),boxes=qa('.box'),pad=q('.pad');
let digits=['4','8','2','9','1',''],focus=5;
const render=()=>boxes.forEach((b,i)=>{b.querySelector('span').textContent=digits[i];b.classList.toggle('focus',i===focus);});
const input=d=>{if(d==='del'){if(digits[focus])digits[focus]='';else if(focus>0){focus--;digits[focus]='';}}
 else{digits[focus]=d;if(focus<5)focus++;}
 render();this.emit({value:digits.join(''),label:'passcode'});};
render();
boxes.forEach((b,i)=>this.on(b,'click',()=>{focus=i;render();pad.classList.add('show');wrap.focus();}));
this.on(wrap,'keydown',e=>{if(/^[0-9]$/.test(e.key))input(e.key);
 else if(e.key==='Backspace')input('del');
 else if(e.key==='ArrowLeft'&&focus>0){focus--;render();}
 else if(e.key==='ArrowRight'&&focus<5){focus++;render();}});
['1','2','3','4','5','6','7','8','9','','0','del'].forEach(k=>{
 const b=document.createElement('button');b.textContent=k==='del'?'\u232b':k;
 if(!k)b.style.visibility='hidden';
 this.on(b,'click',()=>input(k));pad.appendChild(b);});

    }
  }
  customElements.define(tag,El);
})();
