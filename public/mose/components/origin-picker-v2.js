(() => {
  const tag = 'motion-origin-picker-v2'
  if (customElements.get(tag)) return
  const tpl = document.createElement('template')
  tpl.innerHTML = `<style>
    :host{display:block;width:min(420px,100%);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#1d2430}
    *{box-sizing:border-box}
    .card{background:#f7f5ef;border:1px solid #e4ddcd;border-radius:26px;padding:20px;box-shadow:0 16px 38px #6b5d2a1a}
    header{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
    .lbl{font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:#8a7a4d}
    .where{font:700 13px ui-monospace,Menlo,monospace;background:#1d2430;color:#ffe9a8;padding:5px 10px;border-radius:999px}
    .layout{display:grid;grid-template-columns:118px 1fr;gap:16px;margin-top:16px;align-items:start}
    .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;background:#fff;border:1px solid #e4ddcd;border-radius:16px;padding:8px}
    .dot{aspect-ratio:1;border:0;border-radius:10px;background:#efe9da;cursor:pointer;display:grid;place-items:center;transition:background .15s,transform .15s}
    .dot i{width:10px;height:10px;border-radius:50%;background:#c9bb93;transition:all .18s}
    .dot:hover{background:#f7ecd2}.dot:active{transform:scale(.9)}
    .dot[aria-checked=true]{background:#1d2430}
    .dot[aria-checked=true] i{background:#ffb400;transform:scale(1.5);box-shadow:0 0 0 4px #ffb40033}
    .stage{position:relative;height:196px;border:1.5px dashed #cfc3a3;border-radius:18px;background:radial-gradient(circle at var(--ox) var(--oy),#ffb40026,transparent 46%),#fffdf7;overflow:hidden}
    .anchor{position:absolute;width:16px;height:16px;margin:-8px;border-radius:50%;border:3px solid #ff8a00;background:#fff;z-index:3;transition:left .3s cubic-bezier(.2,1.4,.3,1),top .3s cubic-bezier(.2,1.4,.3,1);pointer-events:none}
    .pop{position:absolute;inset:22px;border-radius:16px;padding:16px;color:#fff;background:linear-gradient(140deg,#ff8a00,#e5484d 58%,#8e4ec6);box-shadow:0 16px 32px #e5484d40;transform-origin:var(--ox) var(--oy);display:flex;flex-direction:column;justify-content:flex-end}
    .pop b{font-size:22px;line-height:1.15}.pop span{font-size:13px;opacity:.88;margin-top:4px}
    .pop.play{animation:pop .72s cubic-bezier(.18,1.45,.3,1)}
    @keyframes pop{0%{transform:scale(.08);opacity:.25;border-radius:50%}55%{transform:scale(1.06);opacity:1}75%{transform:scale(.975)}100%{transform:scale(1)}}
    .row{display:flex;align-items:center;gap:12px;margin-top:16px}
    .replay{border:0;border-radius:999px;background:#1d2430;color:#fff;font:inherit;font-weight:750;padding:11px 18px;cursor:pointer;transition:transform .15s}
    .replay:active{transform:scale(.93)}
    label{flex:1;font-size:12px;color:#7c7260;font-weight:650}
    input[type=range]{width:100%;accent-color:#ff8a00;cursor:pointer}
    p{margin:10px 2px 0;font-size:12px;color:#8a8172}
    :focus-visible{outline:2px solid #ff8a00;outline-offset:2px}
    @media(max-width:360px){.layout{grid-template-columns:96px 1fr}}
    @media(prefers-reduced-motion:reduce){.pop.play{animation:none}}
  </style>
  <section class="card">
    <header><span class="lbl"></span><span class="where" id="where">50% 50%</span></header>
    <div class="layout">
      <div class="grid" role="radiogroup" aria-label="缩放原点九宫格"></div>
      <div class="stage" id="stage">
        <div class="pop" id="pop"><b>从这里长出来</b><span id="sub">transform-origin: center</span></div>
        <div class="anchor" id="anchor"></div>
      </div>
    </div>
    <div class="row">
      <button class="replay" id="replay" type="button">↻ 再展开一次</button>
      <label>回弹强度 <span id="bv">中</span><input id="bounce" type="range" min="0" max="100" value="55" aria-label="回弹强度"></label>
    </div>
    <p>点九宫格任意一格，卡片就从那个锚点缓动展开并回弹。</p>
  </section>`
  const names = ['左上','正上','右上','正左','中心','正右','左下','正下','右下']
  const css = ['left top','center top','right top','left center','center','right center','left bottom','center bottom','right bottom']
  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['label']
    attributeChangedCallback() { const el = this.shadowRoot?.querySelector('.lbl'); if (el) el.textContent = this.getAttribute('label') || '变换锚点' }
    connectedCallback() {
      if (this.shadowRoot) return
      const root = this.attachShadow({ mode:'open' }); root.append(tpl.content.cloneNode(true))
      const grid = root.querySelector('.grid'), stage = root.querySelector('#stage'), pop = root.querySelector('#pop')
      const anchor = root.querySelector('#anchor'), where = root.querySelector('#where'), sub = root.querySelector('#sub')
      const bounce = root.querySelector('#bounce'), bv = root.querySelector('#bv')
      let index = 4
      const dots = names.map((n,i) => {
        const b = document.createElement('button')
        b.type='button'; b.className='dot'; b.setAttribute('role','radio'); b.setAttribute('aria-label', n)
        b.innerHTML = '<i></i>'; b.onclick = () => pick(i, true)
        grid.append(b); return b
      })
      const play = () => {
        const strength = +bounce.value
        pop.classList.remove('play'); void pop.offsetWidth
        pop.style.animationTimingFunction = `cubic-bezier(.18,${1 + strength/55},.3,1)`
        pop.classList.add('play')
      }
      const pick = (i, notify) => {
        index = i
        const x = (i % 3) * 50, y = Math.floor(i / 3) * 50
        stage.style.setProperty('--ox', x+'%'); stage.style.setProperty('--oy', y+'%')
        anchor.style.left = x+'%'; anchor.style.top = y+'%'
        where.textContent = `${x}% ${y}%`
        sub.textContent = `transform-origin: ${css[i]}`
        dots.forEach((d,j) => d.setAttribute('aria-checked', String(j === i)))
        play()
        if (notify) this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:{index,origin:names[i],x,y,css:css[i],bounce:+bounce.value}}))
      }
      root.querySelector('#replay').onclick = () => { play(); this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:{index,origin:names[index],replay:true,bounce:+bounce.value}})) }
      bounce.addEventListener('input', () => {
        bv.textContent = bounce.value < 34 ? '柔和' : bounce.value < 72 ? '中' : '夸张'
        play()
        this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:{index,origin:names[index],bounce:+bounce.value}}))
      })
      this.attributeChangedCallback(); pick(4, false)
    }
  })
})()
