(() => {
  const tag = 'motion-apple-controls';
  if (customElements.get(tag)) return;
  class AppleControls extends HTMLElement {
    constructor(){ super(); this.attachShadow({mode:'open'});
      this.addEventListener('pointerdown',()=>this.setAttribute('data-mk-pointer',''),true);
      this.addEventListener('keydown',e=>{if(/^(Tab|Arrow|Home|End|Page)/.test(e.key))this.removeAttribute('data-mk-pointer')},true);
    }
    connectedCallback(){ this.mount(); }
    mount(){
      const r=this.shadowRoot;
      r.innerHTML=`<style>
      :host{display:block;width:min(600px,100%);font:400 15px/1.4 -apple-system,BlinkMacSystemFont,"SF Pro Text","PingFang SC",system-ui,sans-serif;color:#1d1d1f;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}
      :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
      *{box-sizing:border-box} button,input{font:inherit;color:inherit}
      button{border:0;cursor:pointer;-webkit-tap-highlight-color:transparent;user-select:none;touch-action:manipulation}
      :focus-visible{outline:2px solid #3291ff;outline-offset:3px}
      .grid{display:grid;grid-template-columns:1fr 1fr;border-radius:28px;overflow:hidden;box-shadow:0 18px 50px rgba(20,30,60,.10),0 2px 8px rgba(20,30,60,.06)}
      .cell{min-height:148px;display:grid;place-items:center;padding:20px 14px}
      .cell:nth-child(1),.cell:nth-child(4),.cell:nth-child(5){background:#fff}
      .cell:nth-child(2),.cell:nth-child(3),.cell:nth-child(6){background:#efeff4}
      /* switch */
      .sw{width:118px;height:64px;border-radius:40px;background:#34c759;position:relative;transition:background .35s;padding:0;box-shadow:inset 0 1px 2px rgba(0,0,0,.08),0 8px 20px rgba(52,199,89,.28)}
      .sw .mark{position:absolute;left:24px;top:50%;width:3px;height:20px;border-radius:2px;background:#fff;transform:translateY(-50%);transition:opacity .25s}
      .sw .knob{position:absolute;top:5px;left:59px;width:54px;height:54px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffffff 0%,#eaffef 38%,#b9f2c6 72%,#8fe3a6 100%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),inset -6px -8px 14px rgba(52,199,89,.35),0 3px 8px rgba(0,0,0,.18);transition:left .5s cubic-bezier(.34,1.45,.4,1),transform .45s cubic-bezier(.34,1.6,.4,1)}
      .sw:active .knob{transform:scaleX(1.14) scaleY(.92)}
      .sw[aria-checked="false"]{background:#e4e4ea;box-shadow:inset 0 1px 2px rgba(0,0,0,.06)}
      .sw[aria-checked="false"] .mark{opacity:0}
      .sw[aria-checked="false"] .knob{left:5px;background:radial-gradient(circle at 35% 30%,#fff 0%,#f4f4f7 55%,#d9d9e0 100%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),0 3px 8px rgba(0,0,0,.16)}
      /* segmented */
      .seg{position:relative;display:flex;background:#e3e3e8;border-radius:40px;padding:4px;box-shadow:inset 0 1px 3px rgba(0,0,0,.05)}
      .seg .pill{position:absolute;top:4px;left:4px;height:40px;border-radius:40px;background:linear-gradient(180deg,#fff,#f6f6f8);box-shadow:0 3px 10px rgba(0,0,0,.14),inset 0 1px 0 #fff;transition:transform .5s cubic-bezier(.34,1.35,.4,1),width .5s cubic-bezier(.34,1.35,.4,1)}
      .seg button{position:relative;z-index:1;height:40px;padding:0 20px;border-radius:40px;background:none;font-size:14px;color:#55555c;transition:color .25s}
      .seg button.on{color:#1d1d1f;font-weight:600}
      /* slider */
      .vol{display:flex;align-items:center;gap:12px;width:min(250px,92%)}
      .vol svg{flex:none;color:#8a8a92}
      .track{position:relative;flex:1;height:28px;cursor:pointer;touch-action:none}
      .track::before{content:"";position:absolute;left:0;right:0;top:50%;height:6px;border-radius:4px;background:#d8d8de;transform:translateY(-50%)}
      .fill{position:absolute;left:0;top:50%;height:6px;border-radius:4px;background:#0a84ff;transform:translateY(-50%)}
      .thumb{position:absolute;top:50%;width:46px;height:30px;border-radius:20px;background:linear-gradient(180deg,#fff,#f2f2f5);box-shadow:0 4px 12px rgba(0,0,0,.18),inset 0 1px 0 #fff;transform:translate(-50%,-50%);transition:width .35s cubic-bezier(.34,1.5,.4,1),height .35s cubic-bezier(.34,1.5,.4,1)}
      .thumb::after{content:"";position:absolute;left:0;top:50%;width:16px;height:8px;border-radius:0 6px 6px 0;background:#0a84ff;transform:translateY(-50%);opacity:.85}
      .track.press .thumb{width:64px;height:40px}
      /* pills */
      .done,.start{height:52px;padding:0 34px;border-radius:40px;font-size:16px;font-weight:600;display:inline-flex;align-items:center;gap:8px;transition:transform .5s cubic-bezier(.3,1.6,.4,1)}
      .done{background:linear-gradient(180deg,#fff,#f4f4f7);color:#1d1d1f;box-shadow:0 12px 30px rgba(30,50,110,.16),inset 0 1px 0 #fff,inset 0 0 0 1px rgba(0,0,0,.04)}
      .done svg{color:#34c759}
      .start{background:linear-gradient(180deg,#3da2ff,#0a84ff);color:#fff;box-shadow:0 12px 28px rgba(10,132,255,.35),inset 0 1px 0 rgba(255,255,255,.55)}
      .done:hover,.start:hover{transform:scaleX(1.045) scaleY(.965)}
      .done:active,.start:active{transform:scaleX(.94) scaleY(1.06);transition-duration:.12s}
      /* search */
      .search{display:flex;align-items:center;gap:8px}
      .field{display:flex;align-items:center;gap:8px;height:48px;padding:0 18px;border-radius:40px;background:linear-gradient(180deg,#fff,#f6f6f8);box-shadow:0 10px 26px rgba(30,50,110,.13),inset 0 1px 0 #fff;transition:transform .45s cubic-bezier(.34,1.5,.4,1)}
      .field svg{color:#8a8a92;flex:none}
      .field input{border:0;outline:0;background:none;width:104px;font-size:15px;padding:0}
      .clear{width:44px;height:44px;border-radius:50%;background:linear-gradient(180deg,#fff,#f4f4f7);box-shadow:0 10px 24px rgba(30,50,110,.14),inset 0 1px 0 #fff;color:#55555c;display:grid;place-items:center;transform:scale(0);opacity:0;transition:transform .5s cubic-bezier(.3,1.7,.4,1),opacity .25s;pointer-events:none}
      .search.has .clear{transform:scale(1);opacity:1;pointer-events:auto}
      .search.has .field{transform:scaleX(.97)}
      @media (max-width:520px){.cell{min-height:118px;padding:14px 8px}.seg button{padding:0 13px}.field input{width:76px}}
      @media (prefers-reduced-motion:reduce){*{transition-duration:.01ms!important}}
      </style>
      <div class="grid">
        <div class="cell"><button class="sw" role="switch" aria-checked="true" aria-label="开关"><span class="mark"></span><span class="knob"></span></button></div>
        <div class="cell"><div class="seg" role="tablist"><span class="pill"></span><button data-v="Today">Today</button><button data-v="Apps">Apps</button><button data-v="Games" class="on">Games</button></div></div>
        <div class="cell"><div class="vol"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.8a4.5 4.5 0 0 1 0 6.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><div class="track" role="slider" tabindex="0" aria-label="音量" aria-valuemin="0" aria-valuemax="100" aria-valuenow="72"><div class="fill"></div><div class="thumb"></div></div></div></div>
        <div class="cell"><button class="done"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6"/></svg><span>Done</span></button></div>
        <div class="cell"><button class="start">Get Started</button></div>
        <div class="cell"><div class="search has"><label class="field"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg><input value="Liquid Glass" aria-label="搜索"></label><button class="clear" aria-label="清除"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div></div>
      </div>`;
      const emit=(name,value)=>this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:{name,value}}));
      const sw=r.querySelector('.sw');
      sw.addEventListener('click',()=>{const on=sw.getAttribute('aria-checked')!=='true';sw.setAttribute('aria-checked',String(on));emit('switch',on)});
      const seg=r.querySelector('.seg'),pill=r.querySelector('.pill'),segBtns=[...seg.querySelectorAll('button')];
      const movePill=b=>{pill.style.width=b.offsetWidth+'px';pill.style.transform=`translateX(${b.offsetLeft-4}px)`};
      requestAnimationFrame(()=>movePill(seg.querySelector('.on')));
      segBtns.forEach(b=>b.addEventListener('click',()=>{segBtns.forEach(x=>x.classList.toggle('on',x===b));movePill(b);emit('segment',b.dataset.v)}));
      const track=r.querySelector('.track'),fill=r.querySelector('.fill'),thumb=r.querySelector('.thumb');
      let vol=72;
      const setVol=v=>{vol=Math.max(0,Math.min(100,Math.round(v)));fill.style.width=vol+'%';thumb.style.left=vol+'%';track.setAttribute('aria-valuenow',vol)};
      setVol(vol);
      let drag=false;
      const fromEvent=e=>{const rect=track.getBoundingClientRect();setVol((e.clientX-rect.left)/rect.width*100)};
      track.addEventListener('pointerdown',e=>{drag=true;track.classList.add('press');track.setPointerCapture(e.pointerId);fromEvent(e)});
      track.addEventListener('pointermove',e=>{if(drag)fromEvent(e)});
      const end=()=>{if(drag){drag=false;track.classList.remove('press');emit('volume',vol)}};
      track.addEventListener('pointerup',end);track.addEventListener('pointercancel',end);
      track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowUp'){setVol(vol+4);emit('volume',vol)}if(e.key==='ArrowLeft'||e.key==='ArrowDown'){setVol(vol-4);emit('volume',vol)}});
      const done=r.querySelector('.done');
      done.addEventListener('click',()=>{const t=done.querySelector('span');const v=t.textContent==='Done'?'Continue':'Done';t.textContent=v;emit('action',v)});
      r.querySelector('.start').addEventListener('click',()=>emit('action','Get Started'));
      const search=r.querySelector('.search'),input=r.querySelector('input');
      const syncSearch=()=>search.classList.toggle('has',input.value.length>0);
      input.addEventListener('input',()=>{syncSearch();emit('search',input.value)});
      r.querySelector('.clear').addEventListener('click',()=>{input.value='';syncSearch();input.focus();emit('search','')});
    }
  }
  customElements.define(tag,AppleControls);
})();
