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
.dots2{position:absolute;left:50%;top:calc(48*var(--u));transform:translateX(-50%);display:flex;gap:calc(18*var(--u))}
.dots2 i{width:calc(16*var(--u));height:calc(16*var(--u));border-radius:50%;border:calc(2.5*var(--u)) solid #b9bfce;transition:all .3s cubic-bezier(.3,1.6,.4,1)}
.dots2 i.on{background:#18191e;border-color:#18191e;transform:scale(1.25)}
.keys{position:absolute;left:50%;top:calc(104*var(--u));transform:translateX(-50%);display:grid;grid-template-columns:repeat(3,calc(68*var(--u)));gap:calc(14*var(--u))}
.keys button{height:calc(68*var(--u));border-radius:50%;border:0;background:rgba(255,255,255,.85);font:inherit;font-size:calc(24*var(--u));font-weight:650;cursor:pointer;box-shadow:0 calc(8*var(--u)) calc(20*var(--u)) rgba(35,45,80,.12);transition:transform .25s cubic-bezier(.3,1.6,.4,1)}
.keys button:hover{transform:scale(1.22);background:#fff}
.keys button:active{transform:scale(.94)}</style><div class="stage"><div class="dots2"><i></i><i></i><i></i><i></i></div><div class="keys"></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const keys=q('.keys'),dots=qa('.dots2 i');let code='';
['1','2','3','4','5','6','7','8','9','','0','⌫'].forEach(k=>{
 const b=document.createElement('button');b.textContent=k;if(!k)b.style.visibility='hidden';keys.appendChild(b);
 this.on(b,'click',()=>{if(k==='⌫')code=code.slice(0,-1);
  else if(code.length<4)code+=k;
  dots.forEach((d,i)=>d.classList.toggle('on',i<code.length));
  if(code.length===4){this.emit({value:'complete',label:'passcode'});
   setTimeout(()=>{code='';dots.forEach(d=>d.classList.remove('on'));},700);}});});

    }
  }
  customElements.define(tag,El);
})();
