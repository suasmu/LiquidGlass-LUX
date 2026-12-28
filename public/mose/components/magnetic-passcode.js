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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#fdfdfe;overflow:hidden;user-select:none}
.pill{background:#fff;border:1px solid rgba(20,25,50,.05);box-shadow:0 calc(14*var(--u)) calc(36*var(--u)) rgba(35,45,90,.13),0 calc(2*var(--u)) calc(8*var(--u)) rgba(35,45,90,.07),inset 0 1px 0 #fff}

.wrap{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);display:flex;gap:calc(16*var(--u));align-items:center;outline:none}
.box{width:calc(58*var(--u));height:calc(70*var(--u));border-radius:calc(16*var(--u));background:#fff;border:1.5px solid #e3e6ee;box-shadow:0 calc(8*var(--u)) calc(22*var(--u)) rgba(35,45,90,.07);display:grid;place-items:center;font-size:calc(28*var(--u));font-weight:650;cursor:pointer;transition:all .35s cubic-bezier(.3,1.4,.4,1);color:#17181d}
.box.empty{color:transparent}
.box.focus{border-color:#0a84ff;transform:scale(1.14);box-shadow:0 calc(16*var(--u)) calc(36*var(--u)) rgba(10,132,255,.22),inset 0 0 0 calc(3*var(--u)) rgba(10,132,255,.10),inset 0 1px 0 #fff;background:linear-gradient(160deg,#fff,#f2f8ff)}
.box.done{border-color:#c9d6ea}
.pad{position:absolute;left:50%;top:calc(248*var(--u));transform:translate(-50%,calc(14*var(--u)));display:grid;grid-template-columns:repeat(3,calc(58*var(--u)));gap:calc(8*var(--u));opacity:0;pointer-events:none;transition:all .35s cubic-bezier(.3,1.3,.4,1)}
.pad.show{opacity:1;pointer-events:auto;transform:translate(-50%,0)}
.pad button{height:calc(44*var(--u));border:1px solid rgba(20,25,50,.05);background:#fff;border-radius:calc(14*var(--u));font:inherit;font-size:calc(18*var(--u));font-weight:600;cursor:pointer;box-shadow:0 calc(5*var(--u)) calc(14*var(--u)) rgba(35,45,90,.08);transition:transform .15s}
.pad button:active{transform:scale(.92);background:#eef5ff}
</style><div class="stage"><div class="wrap" tabindex="0">
<div class="box done">4</div><div class="box empty focus">0</div><div class="box empty">0</div><div class="box empty">0</div>
</div><div class="pad"></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const wrap=q('.wrap'),boxes=qa('.box'),pad=q('.pad');
let digits=['4','','',''],focus=1;
const render=()=>{boxes.forEach((b,i)=>{b.textContent=digits[i]||'0';
 b.classList.toggle('empty',!digits[i]);b.classList.toggle('focus',i===focus);
 b.classList.toggle('done',!!digits[i]&&i!==focus);});};
const input=d=>{
 if(d==='del'){if(digits[focus])digits[focus]='';else if(focus>0){focus--;digits[focus]='';}}
 else{digits[focus]=d;if(focus<3)focus++;}
 render();this.emit({value:digits.join(''),label:'passcode'});};
render();
boxes.forEach((b,i)=>this.on(b,'click',()=>{focus=i;render();pad.classList.add('show');wrap.focus();}));
this.on(wrap,'keydown',e=>{if(/^[0-9]$/.test(e.key))input(e.key);
 else if(e.key==='Backspace')input('del');});
['1','2','3','4','5','6','7','8','9','','0','del'].forEach(k=>{
 const b=document.createElement('button');b.textContent=k==='del'?'⌫':k;
 if(!k)b.style.visibility='hidden';
 this.on(b,'click',()=>input(k));pad.appendChild(b);});

    }
  }
  customElements.define(tag,El);
})();
