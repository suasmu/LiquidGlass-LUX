(() => {
  const tag = 'motion-sky-forecast-v2';
  if (customElements.get(tag)) return;
  const clothes = {
    raincoat: `<svg viewBox="0 0 120 140"><path d="M60 8c14 0 22 10 23 24l14 58c1 6-4 10-9 8l-7-3v34c0 4-3 6-7 6H46c-4 0-7-2-7-6V95l-7 3c-5 2-10-2-9-8l14-58C38 18 46 8 60 8Z" fill="#e8a812"/><path d="M60 8c-9 0-15 7-16 18h32C75 15 69 8 60 8Z" fill="#c98d0a"/><path d="M60 26v109" stroke="#b57f08" stroke-width="3"/><circle cx="60" cy="48" r="3" fill="#8a5f06"/><circle cx="60" cy="72" r="3" fill="#8a5f06"/><path d="M42 104h14v18H42zM64 104h14v18H64z" fill="#d99a0e"/></svg>`,
    tee: `<svg viewBox="0 0 120 140"><path d="M42 22 14 48l16 20 12-9v62c0 5 4 8 9 8h18c5 0 9-3 9-8V59l12 9 16-20-28-26c-4 8-10 12-18 12S46 30 42 22Z" fill="#f2f4f6" stroke="#d4d9de" stroke-width="3"/><path d="M42 22c4 8 10 12 18 12s14-4 18-12" fill="none" stroke="#c3cad1" stroke-width="4"/></svg>`,
    down: `<svg viewBox="0 0 120 140"><path d="M60 10c13 0 21 9 22 22l13 52c1 6-4 10-9 8l-6-3v36c0 5-4 8-9 8H49c-5 0-9-3-9-8V89l-6 3c-5 2-10-2-9-8l13-52c1-13 9-22 22-22Z" fill="#3c5a78"/><path d="M38 52h44M38 76h44M40 100h40M60 32v101" stroke="#2d465e" stroke-width="4"/><path d="M60 10c-8 0-14 6-15 16h30C74 16 68 10 60 10Z" fill="#2d465e"/></svg>`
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
.cloth{width:100px}
.cloth.flip{animation:flip 1s cubic-bezier(.18,.78,.21,1)}
@keyframes flip{0%{transform:rotateY(0) scale(1);opacity:1}18%{transform:rotateY(-92deg) scale(.72);opacity:.3}52%{transform:rotateY(-92deg) scale(.72);opacity:.3}78%{transform:rotateY(4deg) scale(1.02);opacity:.92}100%{transform:rotateY(0) scale(1);opacity:1}}
.cloth svg{width:100%;display:block;filter:drop-shadow(0 10px 12px rgba(60,55,40,.25))}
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
