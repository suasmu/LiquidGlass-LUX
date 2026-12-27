(() => {
  const tag = 'motion-sky-forecast-v2';
  if (customElements.get(tag)) return;
  const clothes = {
    raincoat: `<img src="/mose/media/cloth-raincoat.webp" alt="Raincoat">`,
    tee: `<img src="/mose/media/cloth-tee.webp?v=20261227c" alt="Cotton tee">`,
    down: `<img src="/mose/media/cloth-down.webp" alt="Down jacket">`
  };
  class El extends HTMLElement {
    static observedAttributes = ['label'];
    constructor(){super();this.attachShadow({mode:'open'});this._cl=[];}
    connectedCallback(){this.mount();}
    disconnectedCallback(){this._cl.forEach(f=>f());this._cl=[];}
    emit(d){this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:d}));}
    mount(){
      const root=this.shadowRoot;
      root.innerHTML=`<style>
:host{display:block;width:min(390px,100%);font-family:Inter,system-ui,-apple-system,sans-serif;color:#191a1e;-webkit-tap-highlight-color:transparent}
*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0}
.wrap{display:flex;flex-direction:column;align-items:center;gap:20px;padding:8px 2px}
.ticket{display:flex;width:100%;background:#f7f4ec;border-radius:16px;transform:rotate(-3deg);box-shadow:0 24px 48px rgba(60,55,40,.18);overflow:hidden}
.left{flex:1.25;padding:14px 16px 16px}
.photo{height:118px;border-radius:10px;background:url(/mose/media/coast.webp) center/cover}
.temp{font-size:26px;font-weight:800;margin-top:12px;letter-spacing:-.02em}
.city{color:#6d6a61;font-size:15px;margin-top:2px}
.right{width:152px;flex:none;border-left:2px dashed #cfc9b8;padding:14px 8px 12px;text-align:center;cursor:pointer;background:transparent;color:inherit}
.admit{font-family:ui-monospace,monospace;font-size:11px;letter-spacing:.18em;color:#3a382f}
.wheel{height:138px;display:grid;place-items:center;perspective:600px}
.cloth{height:130px;display:grid;place-items:center}
.cloth.flip{animation:flip 1s cubic-bezier(.18,.78,.21,1)}
@keyframes flip{0%{transform:rotateY(0) scale(1);opacity:1}18%{transform:rotateY(-92deg) scale(.72);opacity:.3}52%{transform:rotateY(-92deg) scale(.72);opacity:.3}78%{transform:rotateY(4deg) scale(1.02);opacity:.92}100%{transform:rotateY(0) scale(1);opacity:1}}
.cloth img{height:130px;width:auto;display:block;filter:drop-shadow(0 10px 12px rgba(60,55,40,.25))}
.oname{font-family:ui-monospace,monospace;font-size:13px;color:#3a382f}
.btns{display:flex;gap:10px}
.btns button{width:45px;height:35px;border-radius:999px;background:#fff;box-shadow:0 6px 18px rgba(40,40,50,.14);display:grid;place-items:center;color:#222;transition:background .25s,color .25s,transform .15s}
.btns button:active{transform:scale(.94)}
.btns button.on{background:#17181c;color:#fff}
.btns svg{width:17px;height:17px}
button:focus{outline:none}button:focus-visible{outline:2px solid #9aa3ad;outline-offset:2px}
@media(pers-reduced-motion:reduce){*{animation-duration:.01ms!important}}
</style>
<div class="wrap">
  <div class="ticket">
    <div class="left"><div class="photo"></div><div class="temp">14° Rain</div><div class="city">Copenhagen</div></div>
    <button class="right" aria-label="Rotate outfit"><div class="admit">ADMIT ONE</div>
      <div class="wheel"><div class="cloth"></div></div><div class="oname">Raincoat</div></button>
  </div>
  <div class="btns">
    <button data-i="0" class="on" aria-label="cloud-rain"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 15a5 5 0 1 1 .9-9.92A6 6 0 0 1 19.5 8 4 4 0 0 1 18 15H7Z"/><path d="M8 19v2M12 18v2M16 19v2"/></svg></button>
    <button data-i="1" aria-label="sun"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg></button>
    <button data-i="2" aria-label="snowflake"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v20M4 6l16 12M20 6L4 18M12 2l-2 3M12 2l2 3M12 22l-2-3M12 22l2-3"/></svg></button>
  </div>
</div>`;
      const $=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)];
      const items=[
        {key:'raincoat',name:'Raincoat',temp:'14° Rain',photo:'coast'},
        {key:'tee',name:'Cotton tee',temp:'26° Clear',photo:'amber'},
        {key:'down',name:'Down jacket',temp:'\u22124° Snow',photo:'alpine'}];
      let i=0;
      const cloth=$('.cloth');
      cloth.innerHTML=clothes.raincoat;
      const set=n=>{
        i=((n%3)+3)%3;
        $('.temp').textContent=items[i].temp;
        $('.photo').style.backgroundImage=`url(/mose/media/${items[i].photo}.webp)`;
        cloth.classList.remove('flip');void cloth.offsetWidth;cloth.classList.add('flip');
        setTimeout(()=>{cloth.innerHTML=clothes[items[i].key];$('.oname').textContent=items[i].name;},300);
        $$('.btns button').forEach((b,j)=>b.classList.toggle('on',j===i));
        this.emit({value:items[i].key,label:items[i].name,temperature:items[i].temp});
      };
      $$('.btns button').forEach(b=>{const f=()=>set(+b.dataset.i);b.addEventListener('click',f);this._cl.push(()=>b.removeEventListener('click',f));});
      const right=$('.right'),f=()=>set(i+1);
      right.addEventListener('click',f);this._cl.push(()=>right.removeEventListener('click',f));
    }
  }
  customElements.define(tag,El);
})();
