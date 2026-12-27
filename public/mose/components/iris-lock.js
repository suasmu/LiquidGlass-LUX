(() => {
  const tag = 'motion-iris-lock';
  if (customElements.get(tag)) return;
  // 368px password card. A 100x25 pixel dachshund stretches with length:
  // 0 SNOOZE / 1-5 AWAKE / 6-11 STRETCH / 12+ BIG STRETCH!, 5 progress segments.
  class El extends HTMLElement {
    static observedAttributes = ['label','target'];
    constructor(){super();this.attachShadow({mode:'open'});this._cl=[];this._raf=0;}
    connectedCallback(){this.mount();}
    disconnectedCallback(){this._cl.forEach(f=>f());this._cl=[];cancelAnimationFrame(this._raf);}
    emit(d){this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:d}));this.dispatchEvent(new CustomEvent('visibility-change',{bubbles:true,composed:true,detail:{visible:d.visible}}));}
    mount(){
      const root=this.shadowRoot, target=Math.min(24,Math.max(4,Number(this.getAttribute('target'))||12)), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const eye=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></svg>`;
      const eyeOff=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 4l16 16"/><path d="M9.9 6.2A9.6 9.6 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-3.3 3.7M6 8.4A16.4 16.4 0 0 0 2.5 12S6 18 12 18c1.2 0 2.3-.3 3.3-.7"/></svg>`;
      root.innerHTML=`<style>
:host{display:block;width:min(368px,100%);font-family:Inter,system-ui,-apple-system,sans-serif;color:#20211f;-webkit-tap-highlight-color:transparent}
*{box-sizing:border-box}button{font:inherit;cursor:pointer;border:0;background:none}
.card{background:linear-gradient(180deg,#f6f5f2,#eceae6);border-radius:28px;padding:16px;box-shadow:0 24px 48px rgba(40,40,50,.16),inset 0 1px 0 #fff}
.yard{position:relative;height:140.5px;border-radius:18px;background:#17171c;background-image:radial-gradient(rgba(255,255,255,.055) 1px,transparent 1.4px);background-size:5px 5px;overflow:hidden;box-shadow:inset 0 2px 10px rgba(0,0,0,.55)}
.word{position:absolute;left:20px;top:16px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:24px;font-weight:800;letter-spacing:.06em;color:transparent;background-image:radial-gradient(#f2f0ea 1.6px,rgba(242,240,234,.25) 1.7px);background-size:4.5px 4.5px;-webkit-background-clip:text;background-clip:text}
.yard canvas{position:absolute;left:12px;right:12px;bottom:12px;width:calc(100% - 24px);height:auto;image-rendering:pixelated}
.field{display:flex;align-items:center;gap:8px;margin-top:14px;height:56px;padding:0 8px 0 18px;background:#fff;border:1px solid #dadbdd;border-radius:16px;box-shadow:0 3px 5px rgba(0,0,0,.13);transition:border-color .2s,box-shadow .2s}
.field:focus-within{border-color:#222;box-shadow:0 0 0 4px rgba(0,0,0,.067)}
.field input{flex:1;min-width:0;border:0;outline:none;background:none;font:inherit;font-size:16px;color:#20211f}
.field input::placeholder{color:#a7a7ad}
.eye{width:40px;height:40px;display:grid;place-items:center;color:#5c5c63;border-radius:12px}
.eye svg{width:22px;height:22px}
.eye:focus-visible{outline:2px solid #5883ff;outline-offset:2px}
.foot{display:flex;align-items:center;justify-content:space-between;margin-top:14px;padding:0 4px 2px}
.hint{font-size:14.5px;color:#4e4e53;transition:color .25s}
.foot.ok .hint{color:#1e9563}
.track{display:flex;gap:6px}
.track b{width:27px;height:5px;border-radius:99px;background:#eeeef0;transition:background .25s}
.track b.lit{background:#fb9c4f}
.foot.ok .track b.lit{background:#36b982}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style>
<div class="card">
  <div class="yard"><div class="word">SNOOZE</div><canvas width="100" height="25" aria-hidden="true"></canvas></div>
  <div class="field"><input type="password" placeholder="Enter a password" autocomplete="new-password" aria-label="Password">
    <button class="eye" type="button" aria-label="显示密码">${eye}</button></div>
  <div class="foot"><span class="hint">At least ${target} characters</span>
    <span class="track"><b></b><b></b><b></b><b></b><b></b></span></div>
</div>`;
      const $=s=>root.querySelector(s);
      const input=$('input'), word=$('.word'), hint=$('.hint'), foot=$('.foot'),
            segs=[...root.querySelectorAll('.track b')], eyeBtn=$('.eye'),
            ctx=$('canvas').getContext('2d');
      const C={body:'#eeece8',shade:'#bcbcbf',line:'#313135',white:'#fff',collar:'#ff6338',tongue:'#ff99ad'};
      let shift=0, shiftTarget=0, len=0, visible=false;
      const px=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w*0.86,h*0.86);};
      const rect=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)px(x+i,y+j,1,1,c);};
      const draw=()=>{
        ctx.clearRect(0,0,100,25);
        const s=shift/59, hx=Math.round(shift), hy=-Math.round(3*s); // head rises as it stretches
        // ground dotted line
        for(let x=2;x<98;x+=2)px(x,24,1,1,'#4a4a52');
        // tail
        rect(2,14,3,1,C.body); px(5,15,2,1,C.shade);
        // body: rear fixed, front follows head
        const bx=6, bw=16+hx;
        rect(bx,13,bw,1,C.line); rect(bx,14,bw,6,C.body); rect(bx,20,bw,1,C.shade); rect(bx,21,bw,1,C.line);
        px(bx,13,1,9,C.line);
        // legs: rear pair fixed, front pair travels
        const leg=x=>{rect(x,22,1,2,C.body);rect(x+2,22,1,2,C.body);px(x,24,2,1,C.line);px(x+2,24,2,1,C.line);};
        leg(8); leg(15+hx);
        // collar at neck
        rect(16+hx,13,7,3,C.collar);
        // head sprite (origin x=12+hx, top y=4+hy)
        const X=11+hx, Y=2+hy;
        rect(X+3,Y,10,1,C.line); rect(X+2,Y+1,12,1,C.body);
        rect(X+1,Y+2,13,7,C.body); rect(X+1,Y+9,13,2,C.body);
        rect(X+13,Y+7,5,3,C.body); rect(X+13,Y+10,4,1,C.shade); // snout
        px(X+17,Y+7,2,2,C.line); // nose
        rect(X+5,Y+2,2,8,C.line); // ear slit
        px(X+2,Y+2,1,8,C.shade);
        if(len===0){rect(X+10,Y+7,3,1,C.line);} // sleeping eye
        else{rect(X+10,Y+6,3,3,C.line);} // awake eye
        rect(X+3,Y+11,11,1,C.shade);
        if(len>=target)rect(X+14,Y+11,2,2,C.tongue); // tongue out at full stretch
      };
      const tick=()=>{
        const d=shiftTarget-shift;
        if(Math.abs(d)>0.05){shift+=reduced?d:d*0.16;draw();this._raf=requestAnimationFrame(tick);}
        else{shift=shiftTarget;draw();}
      };
      const update=()=>{
        len=input.value.length;
        const complete=len>=target;
        word.textContent=len===0?'SNOOZE':len<6?'AWAKE':len<target?'STRETCH':'BIG STRETCH!';
        hint.textContent=complete?'Length reached':'At least '+target+' characters';
        foot.classList.toggle('ok',complete);
        const lit=Math.min(5,Math.ceil(len/target*5));
        segs.forEach((b,i)=>b.classList.toggle('lit',i<lit));
        shiftTarget=Math.min(len,target)/target*59;
        cancelAnimationFrame(this._raf); this._raf=requestAnimationFrame(tick);
        this.emit({value:{length:len,complete},visible});
      };
      const on=(el,ev,f)=>{el.addEventListener(ev,f);this._cl.push(()=>el.removeEventListener(ev,f));};
      on(input,'input',update);
      on(eyeBtn,'click',()=>{
        visible=!visible;
        const a=input.selectionStart,b=input.selectionEnd;
        input.type=visible?'text':'password';
        eyeBtn.innerHTML=visible?eyeOff:eye;
        eyeBtn.setAttribute('aria-label',visible?'隐藏密码':'显示密码');
        input.focus(); try{input.setSelectionRange(a,b);}catch(e){}
        this.emit({value:{length:len,complete:len>=target},visible});
      });
      draw();
    }
  }
  customElements.define(tag,El);
})();
