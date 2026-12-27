(() => {
  const tag = 'motion-glass-star-v2';
  if (customElements.get(tag)) return;
  // Isometric cardboard box on a 1120x824 canvas (host 632px). Three orange
  // pull-tabs tear the top seal strip by strip; each strip pops out 6 characters
  // that land in a ring around the box. Enter retrieves them one by one.
  const W=1120,H=824,BACK=[503,108],L=[373,201],S=[-264,157],DEPTH=171;
  const P=(u,v)=>[BACK[0]+u*L[0]+v*S[0],BACK[1]+u*L[1]+v*S[1]];
  const PALETTE=[['#ff6b57',0],['#4a7dff',1],['#ffb02e',0],['#6a4dff',1],['#1fae6b',0],['#ff7eb0',1],
                 ['#23262b',0],['#f04438',1],['#ff6b57',0],['#4a7dff',1],['#ffb02e',0],['#6a4dff',1],
                 ['#1fae6b',0],['#ff7eb0',1],['#23262b',0],['#f04438',1],['#ffb02e',0],['#ff6b57',1]];
  class El extends HTMLElement {
    static observedAttributes = ['label'];
    constructor(){super();this.attachShadow({mode:'open'});this._cl=[];this._raf=0;}
    connectedCallback(){this.mount();}
    disconnectedCallback(){this._cl.forEach(f=>f());this._cl=[];cancelAnimationFrame(this._raf);}
    emit(d){this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:d}));}
    mount(){
      const root=this.shadowRoot, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      root.innerHTML=`<style>
:host{display:block;width:min(632px,100%);font-family:Inter,system-ui,-apple-system,sans-serif;color:#18191e;-webkit-tap-highlight-color:transparent}
*{box-sizing:border-box}
button{position:relative;width:100%;display:block;border:0;background:none;padding:0;cursor:default;touch-action:none;user-select:none}
button:active{cursor:grabbing}
button:focus{outline:none}button:focus-visible{outline:2px solid rgba(90,90,100,.45);outline-offset:3px;border-radius:12px}
canvas{width:100%;height:auto;display:block}
.tab{position:absolute;width:7%;height:6%;border-radius:3px;pointer-events:none;
  background:repeating-linear-gradient(90deg,#fc6839 0 7px,#ed5c30 7px 8px);
  box-shadow:0 2px 3px rgba(65,17,34,.13);transform:translate(-50%,-50%) rotate(29deg);
  animation:tug 2s ease-in-out infinite}
@keyframes tug{50%{translate:-4px -3px}}
@media(prefers-reduced-motion:reduce){.tab{animation:none}}
</style>
<button type="button" aria-label="撕开第一条封口"><canvas width="${W}" height="${H}"></canvas><span class="tab"></span></button>`;
      const btn=root.querySelector('button'), tab=root.querySelector('.tab'),
            ctx=root.querySelector('canvas').getContext('2d');
      // paper grain, generated once
      const grain=document.createElement('canvas'); grain.width=grain.height=256;
      const g=grain.getContext('2d');
      for(let i=0;i<16000;i++){g.fillStyle=`rgba(${Math.random()<.5?'60,40,20':'255,240,220'},${.08+Math.random()*.26})`;
        g.fillRect(Math.random()*256,Math.random()*256,1.6,1.6);}
      const grainPat=ctx.createPattern(grain,'repeat');
      let torn=0, anim=null, drag=null, tabOff=[0,0], flap=null;
      const chars=PALETTE.map(([color,shape],i)=>{
        const strip=(i/6)|0, j=i%6;
        const a=((j*3+strip)/18)*Math.PI*2+((i*37)%10-5)*0.045;
        const rx=440+((i*53)%70), ry=320+((i*29)%55);
        const row=P(0.14+j*0.145,1-(strip+0.5)/3);
        return {color,shape,strip,state:'in',x:row[0],y:row[1]+14,rot:0,rowX:row[0],rowY:row[1]+14,
          landX:Math.max(58,Math.min(1062,560+Math.cos(a)*rx)),
          landY:Math.max(52,Math.min(768,415+Math.sin(a)*ry)),
          restRot:((i*47)%50-25)*Math.PI/180,t:0,delay:0,fromX:0,fromY:0,peak:0};
      });
      const poly=(pts,fill)=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));
        ctx.closePath();ctx.fillStyle=fill;ctx.fill();
        ctx.save();ctx.clip();ctx.fillStyle=grainPat;ctx.fillRect(0,0,W,H);ctx.restore();};
      const band=(i,fill,off=[0,0],alpha=1)=>{ // strip i torn in order: v from 1 downwards
        const v1=1-i/3, v0=v1-1/3;
        ctx.save();ctx.globalAlpha=alpha;
        poly([P(0,v0),P(1,v0),P(1,v1),P(0,v1)].map(p=>[p[0]+off[0],p[1]+off[1]]),fill);
        ctx.restore();};
      const jagged=v=>{ // torn edge along constant-v line
        ctx.beginPath();
        for(let k=0;k<=28;k++){const u=k/28,p=P(u,v),j=(k%2?7:-7)*(k>0&&k<28?1:0);
          const q=[p[0]+j*0.45,p[1]+j]; k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}
        ctx.strokeStyle='rgba(90,62,34,.55)';ctx.lineWidth=3;ctx.stroke();};
      const drawChar=c=>{
        const r=32*(c.scale||1);
        ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.rot);
        ctx.fillStyle=c.color;
        ctx.beginPath();
        if(c.shape===0)ctx.arc(0,0,r,0,7);else ctx.roundRect(-r,-r,r*2,r*2,r*0.42);
        ctx.fill();
        ctx.fillStyle='#fff';
        [-0.34,0.34].forEach(o=>{ctx.beginPath();ctx.ellipse(o*r,-r*0.08,r*0.13,r*0.24,0.25,0,7);ctx.fill();});
        ctx.restore();
      };
      const draw=()=>{
        ctx.clearRect(0,0,W,H);
        // ground shadow
        ctx.save();ctx.translate(560,630);ctx.scale(1,0.18);
        const sh=ctx.createRadialGradient(0,0,60,0,0,380);
        sh.addColorStop(0,'rgba(70,50,30,.30)');sh.addColorStop(1,'rgba(70,50,30,0)');
        ctx.fillStyle=sh;ctx.beginPath();ctx.arc(0,0,380,0,7);ctx.fill();ctx.restore();
        const left=P(0,1),front=P(1,1),right=P(1,0),back=P(0,0);
        const dn=p=>[p[0],p[1]+DEPTH];
        // characters behind box
        chars.filter(c=>c.state!=='in'&&c.state!=='row'&&c.y<400).sort((a,b)=>a.y-b.y).forEach(c=>{
          const hgt=Math.max(0,c.landY-c.y), sa=Math.max(0,0.16-hgt*0.00045);
          if(sa>0.01){ctx.fillStyle=`rgba(60,45,30,${sa})`;ctx.beginPath();
          ctx.ellipse(c.landX,c.landY+38,30,8,0,0,7);ctx.fill();}drawChar(c);});
        // interior slot for torn strips (two-tone like mose)
        const openStrips=torn+(flap?0:0);
        for(let i=0;i<openStrips;i++){
          const v1=1-i/3, v0=v1-1/3;
          band(i,'#77552f');
          poly([P(0.34,v0),P(1,v0),P(1,v1),P(0.34,v1)],'#5d4023');
        }
        if(torn===3&&!flap){
          const inset=(u,v)=>{const q=P(0.06+u*0.88,0.06+v*0.88);return[q[0],q[1]+104];};
          poly([inset(0,0),inset(1,0),inset(1,1),inset(0,1)],'#6e4f2e');
          poly([back,right,inset(1,0),inset(0,0)],'#7d5a34');
          poly([back,left,inset(0,1),inset(0,0)],'#664826');
        }
        // characters revealed in a row inside the slot
        chars.filter(c=>c.state==='row').forEach(c=>drawChar(c));
        // remaining top strips + dashed seams
        for(let i=torn;i<3;i++){
          if(flap&&flap.strip===i)continue;
          band(i,'#d0ae81');
          const v=1-(i+1)/3;
          if(i<2){ctx.save();ctx.setLineDash([9,8]);ctx.strokeStyle='rgba(96,64,32,.85)';ctx.lineWidth=3.5;
            ctx.beginPath();const a=P(0.02,v),b=P(0.98,v);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();ctx.restore();}
        }
        if(torn>0&&torn<3)jagged(1-torn/3);
        if(torn===3){jagged(0.02);}
        // peeling flap: folds back over the left end, tab rides on it
        if(flap){
          const v1=1-flap.strip/3, v0=v1-1/3, k=flap.k;
          const a=P(0,v0), b=P(0,v1);
          const dir=[-0.58,-0.81], len=250*k;
          const a2=[a[0]+dir[0]*len,a[1]+dir[1]*len], b2=[b[0]+dir[0]*len,b[1]+dir[1]*len];
          const mid=0.55;
          const am=[a[0]+dir[0]*len*mid,a[1]+dir[1]*len*mid], bm=[b[0]+dir[0]*len*mid,b[1]+dir[1]*len*mid];
          poly([a,b,bm,am],'#8a653c');            // underside
          poly([am,bm,b2,a2],'#d0ae81');          // folded top
        }
        // front + side faces
        poly([left,front,dn(front),dn(left)],'#c8a276');
        poly([front,right,dn(right),dn(front)],'#886440');
        ctx.strokeStyle='rgba(255,235,200,.5)';ctx.lineWidth=3;
        ctx.beginPath();ctx.moveTo(left[0],left[1]);ctx.lineTo(front[0],front[1]);ctx.lineTo(right[0],right[1]);ctx.stroke();
        // characters in front
        chars.filter(c=>c.state!=='in'&&c.state!=='row'&&c.y>=400).sort((a,b)=>a.y-b.y).forEach(c=>{
          const hgt=Math.max(0,c.landY-c.y), sa=Math.max(0,0.16-hgt*0.00045);
          if(sa>0.01){ctx.fillStyle=`rgba(60,45,30,${sa})`;ctx.beginPath();
          ctx.ellipse(c.landX,c.landY+38,30,8,0,0,7);ctx.fill();}drawChar(c);});
        // tab position (host %): strip centers step +49.7/-29.3 host px
        if(torn<3||flap){
          const i=flap?flap.strip:torn;
          tab.style.display='block';
          const fx=flap?-218*flap.k:0, fy=flap?-122*flap.k:0;
          tab.style.left=`calc(${58.6+i*7.86}% + ${tabOff[0]+fx}px)`;
          tab.style.top=`calc(${53.1-i*6.3}% + ${tabOff[1]+fy}px)`;
        }else tab.style.display='none';
      };
      const remaining=()=>chars.filter(c=>c.state==='landed'||c.state==='out').length;
      const label=()=>{
        btn.setAttribute('aria-label', torn<3?`撕开第${torn+1}条封口`
          :`逐个拖回箱内，还剩 ${remaining()} 个。按回车可收回一个`);
      };
      let prev=performance.now();
      const loop=now=>{
        const dt=Math.min(50,now-prev);prev=now;
        let busy=false;
        if(flap){busy=true;
          if(!drag)flap.t+=dt/(reduced?1:400);
          flap.k=1-Math.pow(1-Math.min(1,flap.t),3);
          if(flap.t>=1&&!drag){const st=flap.strip;flap=null;tabOff=[0,0];
            chars.filter(c=>c.strip===st&&c.state==='row').forEach((c,j)=>{
              c.state='out';c.t=0;c.delay=90+j*40;c.fromX=c.rowX;c.fromY=c.rowY;
              c.peak=330+((j*67)%160);c.spin=j%2?1:-1;c.scale=0.8;});}}
        chars.forEach(c=>{
          if(c.state==='out'){busy=true;
            if(c.delay>0){c.delay-=dt;return;}
            c.t+=dt/(reduced?1:640);
            const t=Math.min(1,c.t), e=1-Math.pow(1-t,2);
            c.x=c.fromX+(c.landX-c.fromX)*e;
            c.y=c.fromY+(c.landY-c.fromY)*e-Math.sin(Math.PI*t)*c.peak
               +(t>0.82?Math.sin((t-0.82)/0.18*Math.PI)*-14*(1-t)*5:0);
            c.rot=c.restRot+Math.sin(t*Math.PI)*(c.spin||1)*0.9*(1-t);
            c.scale=0.55+0.45*e;
            if(t>=1){c.state='landed';c.y=c.landY;c.rot=c.restRot;c.scale=1;}
          }else if(c.state==='home'){busy=true;
            c.t+=dt/(reduced?1:380);
            const t=Math.min(1,c.t), e=1-Math.pow(1-t,2);
            c.x=c.fromX+(c.landX-c.fromX)*e;
            c.y=c.fromY+(c.landY-c.fromY)*e-Math.sin(Math.PI*t)*70;
            c.rot=c.restRot*e;
            if(t>=1){c.state='landed';c.x=c.landX;c.y=c.landY;c.rot=c.restRot;}
          }else if(c.state==='back'){busy=true;
            c.t+=dt/(reduced?1:460);
            const t=Math.min(1,c.t), e=t*t;
            c.x=c.fromX+(c.rowX-c.fromX)*e;
            c.y=c.fromY+(c.rowY-c.fromY)*e-Math.sin(Math.PI*t)*130;
            c.scale=1-0.72*e;c.rot=c.restRot*(1-t);
            if(t>=1){c.state='in';c.scale=1;
              if(chars.every(c=>c.state==='in')){torn=0;}
              label();}
          }
        });
        draw();
        if(busy||flap)this._raf=requestAnimationFrame(loop);else{anim=null;label();}
      };
      const kick=()=>{if(!anim){anim=1;prev=performance.now();this._raf=requestAnimationFrame(loop);}};
      const tear=()=>{
        if(torn>=3||flap)return;
        const strip=torn; torn++;
        flap={strip,t:0,k:0};
        chars.filter(ch=>ch.strip===strip).forEach(ch=>{
          ch.state='row';ch.x=ch.rowX;ch.y=ch.rowY;ch.rot=ch.restRot*0.6;ch.scale=0.82;});
        this.emit({value:torn,remaining:remaining()});
        label();kick();
      };
      const retrieve=picked=>{
        const out=chars.filter(c=>c.state==='landed'||c.state==='out');
        if(!out.length)return;
        const c=picked&&out.includes(picked)?picked:out[out.length-1];
        c.state='back';c.t=0;c.fromX=c.x;c.fromY=c.y;
        this.emit({value:torn,remaining:remaining()});
        label();kick();
      };
      const on=(el,ev,f)=>{el.addEventListener(ev,f);this._cl.push(()=>el.removeEventListener(ev,f));};
      // The orange tab or the box top/upper band tears; only a landed
      // character retrieves. Clicks elsewhere do nothing, and a peel always
      // completes on release (no tear/reseal flip-flopping).
      const tabHit=e=>{
        if(torn>=3||flap)return false;
        const r=btn.getBoundingClientRect();
        const px=(e.clientX-r.left)/r.width*100, py=(e.clientY-r.top)/r.height*100;
        if(Math.abs(px-(58.6+torn*7.86))<=7.5&&Math.abs(py-(53.1-torn*6.3))<=10)return true;
        // 热区扩大到箱体上部：顶面 + 顶边以下70px的上侧带
        const x=(e.clientX-r.left)/r.width*W, y=(e.clientY-r.top)/r.height*H;
        const pts=[P(0,0),P(1,0),[P(1,0)[0],P(1,0)[1]+70],[P(1,1)[0],P(1,1)[1]+70],[P(0,1)[0],P(0,1)[1]+70],P(0,1)];
        let inside=false;
        for(let i=0,j=pts.length-1;i<pts.length;j=i++){
          const [xi,yi]=pts[i],[xj,yj]=pts[j];
          if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)inside=!inside;
        }
        return inside;
      };
      const charHit=e=>{
        const r=btn.getBoundingClientRect();
        const x=(e.clientX-r.left)/r.width*W, y=(e.clientY-r.top)/r.height*H;
        let best=null,bd=52;
        chars.forEach(c=>{if(c.state!=='landed')return;
          const d=Math.hypot(c.x-x,c.y-y); if(d<bd){bd=d;best=c;}});
        return best;
      };
      const toCanvas=e=>{
        const r=btn.getBoundingClientRect();
        return [(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H];
      };
      let pointerInside=false;
      on(btn,'pointerenter',()=>{pointerInside=true;});
      on(btn,'pointerleave',()=>{pointerInside=false;});
      on(btn,'pointerdown',e=>{
        btn.focus({preventScroll:true});
        const mode=torn<3?'tab':(charHit(e)?'char':'none');
        drag={x:e.clientX,y:e.clientY,moved:0,mode,char:mode==='char'?charHit(e):null};
        btn.setPointerCapture(e.pointerId);
      });
      on(btn,'pointermove',e=>{
        if(!drag){ // hover affordance only over the tab / a character
          btn.style.cursor=(tabHit(e)||(torn>=3&&charHit(e)))?'grab':'default';
          return;
        }
        const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
        drag.moved=Math.max(drag.moved,Math.hypot(dx,dy));
        if(drag.mode==='tab'){
          if(drag.moved>8&&!flap)tear();
          if(flap){flap.t=Math.max(0,Math.min(1,drag.moved/170));flap.k=1-Math.pow(1-flap.t,3);draw();}
        }else if(drag.mode==='char'&&drag.char&&drag.moved>6){
          const [x,y]=toCanvas(e); drag.char.x=x; drag.char.y=y; draw();
        }
      });
      const finishDrag=e=>{
        if(!drag)return;
        const d=drag; drag=null;
        if(d.mode==='tab'){
          if(flap){flap.t=Math.max(flap.t,0.55);kick();} // release completes the peel
          else if(d.moved<6)tear(); // plain click on the tab
        }else if(d.mode==='char'&&d.char){
          if(d.moved<6)retrieve(d.char); // click a character: it goes back in
          else{
            const [x,y]=toCanvas(e);
            // dropped over the box top: retrieve; otherwise fly home
            if(x>230&&x<900&&y>80&&y<540)retrieve(d.char);
            else{d.char.state='home';d.char.t=0;d.char.fromX=d.char.x;d.char.fromY=d.char.y;kick();}
          }
        }
      };
      on(btn,'pointerup',finishDrag);
      on(btn,'pointercancel',e=>{
        if(flap){drag=null;flap.t=Math.max(flap.t,0.55);kick();return;}
        finishDrag(e);
      });
      const act=()=>{ if(torn<3)tear(); else retrieve(); };
      on(btn,'keydown',e=>{
        if(e.key==='Enter'||e.key===' '){e.preventDefault();act();}
      });
      // First Enter often lands before the button has focus (the click
      // that opened the expanded view focused something else), so it did
      // nothing. While the pointer is over the box, Enter acts here too;
      // the focused-button path above stays authoritative when focused.
      const docKey=e=>{
        if(e.key!=='Enter'||!pointerInside)return;
        if(root.activeElement===btn)return;
        const t=e.composedPath&&e.composedPath()[0];
        if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;
        e.preventDefault();act();
      };
      document.addEventListener('keydown',docKey);
      this._cl.push(()=>document.removeEventListener('keydown',docKey));
      draw();label();
    }
  }
  customElements.define(tag,El);
})();
