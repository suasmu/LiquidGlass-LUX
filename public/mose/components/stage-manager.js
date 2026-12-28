(() => {
  const tag='motion-stage-manager';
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
.rail{position:absolute;left:calc(56*var(--u));top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:calc(18*var(--u))}
.thumb{width:calc(118*var(--u));height:calc(82*var(--u));border:0;border-radius:calc(16*var(--u));background:rgba(255,255,255,.75);box-shadow:0 calc(10*var(--u)) calc(24*var(--u)) rgba(35,45,80,.13);cursor:pointer;padding:calc(14*var(--u));text-align:left;transition:all .45s cubic-bezier(.3,1.4,.4,1);opacity:.75}
.thumb i{display:block;width:calc(34*var(--u));height:calc(8*var(--u));border-radius:99px;margin-bottom:calc(10*var(--u))}
.thumb span{display:block;height:calc(7*var(--u));border-radius:99px;background:#d8dce6;margin-top:calc(7*var(--u))}
.thumb .s{width:60%}.thumb.on{opacity:1;transform:scale(1.06);background:#fff}
.win{position:absolute;left:calc(225*var(--u));top:50%;transform:translateY(-50%);width:calc(380*var(--u));height:calc(250*var(--u));border-radius:calc(24*var(--u));background:rgba(255,255,255,.92);box-shadow:0 calc(26*var(--u)) calc(54*var(--u)) rgba(35,45,80,.2),inset 0 1px 0 #fff;overflow:hidden}
.win.swap{animation:swap .55s cubic-bezier(.25,1.3,.35,1)}
@keyframes swap{0%{transform:translateY(-50%) translateX(calc(-70*var(--u))) scale(.86);opacity:.35}100%{transform:translateY(-50%);opacity:1}}
.titlebar{display:flex;gap:calc(8*var(--u));padding:calc(16*var(--u)) calc(18*var(--u))}
.titlebar i{width:calc(13*var(--u));height:calc(13*var(--u));border-radius:50%}.r{background:#ff5f57}.y{background:#febc2e}.g{background:#28c840}
.winbody{padding:calc(14*var(--u)) calc(30*var(--u))}
.pill{height:calc(44*var(--u));border-radius:99px;background:#e4f6ea;display:flex;align-items:center;padding:0 calc(16*var(--u))}
.pill i{width:calc(18*var(--u));height:calc(18*var(--u));border-radius:50%;background:#34c759;transition:all .4s}
.wl{display:block;height:calc(11*var(--u));border-radius:99px;background:#e2e5ee;margin-top:calc(22*var(--u))}
.wl.s{width:55%}</style><div class="stage"><div class="rail">
<button class="thumb" data-i="0"><i style="background:#af52de"></i><span></span><span class="s"></span></button>
<button class="thumb" data-i="1"><i style="background:#0a84ff"></i><span></span><span class="s"></span></button>
<button class="thumb on" data-i="2"><i style="background:#34c759"></i><span></span><span class="s"></span></button></div>
<div class="win"><div class="titlebar"><i class="r"></i><i class="y"></i><i class="g"></i></div>
<div class="winbody"><div class="pill"><i></i></div><span class="wl"></span><span class="wl s"></span></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];
      
const win=q('.win'),pill=q('.pill'),dot=q('.pill i');
const themes=[['#f3e8fd','#af52de'],['#e3f0ff','#0a84ff'],['#e4f6ea','#34c759']];
qa('.thumb').forEach(b=>this.on(b,'click',()=>{
 qa('.thumb').forEach(x=>x.classList.toggle('on',x===b));
 const t=themes[+b.dataset.i];pill.style.background=t[0];dot.style.background=t[1];
 win.classList.remove('swap');void win.offsetWidth;win.classList.add('swap');
 this.emit({value:+b.dataset.i,label:'window '+(+b.dataset.i+1)});
}));

    }
  }
  customElements.define(tag,El);
})();
