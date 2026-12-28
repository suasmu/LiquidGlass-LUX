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
.stage{position:relative;height:calc(400*var(--u));border-radius:calc(24*var(--u));background:#efeff5;overflow:hidden;user-select:none}
.seg{display:flex;background:rgba(150,155,175,.22);border-radius:99px;padding:calc(4*var(--u));gap:calc(2*var(--u))}
.seg button{border:0;background:transparent;font:inherit;font-size:calc(15*var(--u));font-weight:550;color:#5a5f6e;padding:calc(9*var(--u)) calc(21*var(--u));border-radius:99px;cursor:pointer;transition:all .35s cubic-bezier(.3,1.4,.4,1)}
.seg button.on{background:#fff;color:#0a6cff;box-shadow:0 calc(3*var(--u)) calc(12*var(--u)) rgba(30,35,60,.18)}

.panel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(508*var(--u));height:calc(272*var(--u));border-radius:calc(26*var(--u));background:rgba(255,255,255,.42);box-shadow:0 calc(20*var(--u)) calc(46*var(--u)) rgba(45,50,90,.13),inset 0 1px 0 rgba(255,255,255,.8)}
.rail{position:absolute;left:calc(30*var(--u));top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:calc(16*var(--u))}
.thumb{width:calc(94*var(--u));height:calc(66*var(--u));border:0;border-radius:calc(14*var(--u));background:rgba(255,255,255,.88);box-shadow:0 calc(10*var(--u)) calc(24*var(--u)) rgba(35,45,80,.14);cursor:pointer;padding:calc(11*var(--u)) calc(14*var(--u));text-align:left;transition:all .45s cubic-bezier(.3,1.4,.4,1);opacity:.82}
.thumb i{display:block;width:calc(30*var(--u));height:calc(7*var(--u));border-radius:99px;margin-bottom:calc(9*var(--u));background:var(--c)}
.thumb span{display:block;height:calc(6*var(--u));border-radius:99px;background:#d8dce6;margin-top:calc(7*var(--u))}
.thumb .s{width:58%}.thumb.on{opacity:1;transform:scale(1.05);background:#fff;box-shadow:0 0 0 calc(2.5*var(--u)) var(--c),0 calc(12*var(--u)) calc(26*var(--u)) rgba(35,45,80,.18)}
.win{position:absolute;right:calc(30*var(--u));top:50%;transform:translateY(-50%);width:calc(302*var(--u));height:calc(198*var(--u));border-radius:calc(20*var(--u));background:rgba(255,255,255,.96);box-shadow:0 calc(24*var(--u)) calc(50*var(--u)) rgba(35,45,80,.18),inset 0 1px 0 #fff;overflow:hidden;cursor:pointer}
.win.swap{animation:swap .55s cubic-bezier(.25,1.3,.3,1)}
@keyframes swap{0%{transform:translateY(-50%) translateX(calc(26*var(--u))) scale(.96);opacity:.4}100%{transform:translateY(-50%) translateX(0) scale(1);opacity:1}}
.titlebar{display:flex;gap:calc(6*var(--u));padding:calc(15*var(--u)) calc(17*var(--u)) 0}
.titlebar i{width:calc(10*var(--u));height:calc(10*var(--u));border-radius:50%}
.r{background:#ff5f57}.y{background:#febc2e}.g{background:#28c840}
.winbody{padding:calc(20*var(--u)) calc(22*var(--u))}
.pill{display:flex;align-items:center;gap:calc(13*var(--u));height:calc(46*var(--u));border-radius:calc(13*var(--u));background:#e4f6ea;padding:0 calc(16*var(--u));transition:background .4s}
.pill i{width:calc(20*var(--u));height:calc(20*var(--u));border-radius:50%;background:#34c759;flex:none;transition:background .4s}
.pill em{display:block;height:calc(10*var(--u));flex:1;border-radius:99px;background:#63d68a;transition:background .4s}
.wl{display:block;height:calc(8*var(--u));border-radius:99px;background:#dde1ea;margin-top:calc(17*var(--u))}
.wl.s{width:62%}
</style><div class="stage"><div class="panel"><div class="rail">
<button class="thumb" data-i="0" style="--c:#af52de"><i></i><span></span><span class="s"></span></button>
<button class="thumb" data-i="1" style="--c:#0a84ff"><i></i><span></span><span class="s"></span></button>
<button class="thumb on" data-i="2" style="--c:#34c759"><i></i><span></span><span class="s"></span></button></div>
<div class="win"><div class="titlebar"><i class="r"></i><i class="y"></i><i class="g"></i></div>
<div class="winbody"><div class="pill"><i></i><em></em></div><span class="wl"></span><span class="wl s"></span></div></div></div></div>`;
      const q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)];

const win=q('.win'),pill=q('.pill'),dot=q('.pill i'),bar=q('.pill em');
const themes=[['#f3e8fd','#af52de','#c98bf0'],['#e3f0ff','#0a84ff','#6cb2ff'],['#e4f6ea','#34c759','#63d68a']];
let cur=2; // initial window theme is green, matching the 3rd (selected) thumb
const apply=i=>{cur=i;const t=themes[i];pill.style.background=t[0];dot.style.background=t[1];bar.style.background=t[2];
 qa('.thumb').forEach(x=>x.classList.toggle('on',+x.dataset.i===i));};
const swap=()=>{win.classList.remove('swap');void win.offsetWidth;win.classList.add('swap');};
qa('.thumb').forEach(b=>this.on(b,'click',()=>{
 const i=+b.dataset.i;apply(i);swap();
 this.emit({value:i,label:'window '+(i+1)});}));
this.on(win,'click',()=>{const i=(cur+1)%themes.length;apply(i);swap();
 this.emit({value:i,label:'window '+(i+1)});});

    }
  }
  customElements.define(tag,El);
})();
