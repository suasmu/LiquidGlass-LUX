(() => {
  const tag = 'motion-comet-rating-v2'
  if (customElements.get(tag)) return
  const tpl = document.createElement('template')
  tpl.innerHTML = `<style>
    :host{display:block;width:min(420px,100%);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#231b3d}
    *{box-sizing:border-box}
    .card{background:radial-gradient(120% 140% at 50% 0%,#3a2a72,#171233 62%,#0e0a24);border-radius:28px;padding:20px 18px 18px;color:#fff;box-shadow:0 18px 44px #24165340;overflow:hidden}
    header{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
    .lbl{font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#c9bfff;font-weight:750}
    .score{font-size:15px;color:#ffe9a8;font-variant-numeric:tabular-nums;font-weight:750}
    .stage{position:relative;height:196px;perspective:640px;margin-top:6px}
    .ring{position:absolute;inset:0;transform-style:preserve-3d}
    .star{position:absolute;left:50%;top:50%;width:86px;height:86px;margin:-43px;border:0;border-radius:50%;cursor:pointer;font-size:38px;line-height:1;color:#8f84c9;
      background:radial-gradient(circle at 34% 28%,#ffffffd9,#cfc4ff 38%,#6d5bd0 78%);box-shadow:0 14px 30px #0008,inset 0 -10px 18px #2a1b664d,inset 0 8px 14px #fff9;
      transition:transform .55s cubic-bezier(.22,1.35,.32,1),filter .45s,opacity .45s,color .25s;will-change:transform}
    .star small{display:block;font-size:11px;font-weight:800;letter-spacing:.08em;margin-top:2px}
    .star.lit{color:#ffb400;text-shadow:0 2px 10px #ffcf4d99}
    .star:hover{color:#ffc933}
    .floor{position:absolute;left:12%;right:12%;bottom:8px;height:26px;border-radius:50%;background:radial-gradient(50% 50% at 50% 50%,#9d8cff66,transparent 70%);filter:blur(4px)}
    .controls{display:flex;align-items:center;justify-content:space-between;gap:10px}
    .nav{width:42px;height:42px;border-radius:50%;border:1px solid #ffffff33;background:#ffffff14;color:#fff;font-size:20px;cursor:pointer;transition:transform .15s,background .15s}
    .nav:hover{background:#ffffff28}.nav:active{transform:scale(.9)}
    .verdict{font-size:16px;font-weight:700;text-align:center;flex:1}
    .hint{text-align:center;color:#b9aef0;font-size:12px;margin:10px 0 0}
    :focus-visible{outline:2px solid #ffd34d;outline-offset:3px}
    @media(prefers-reduced-motion:reduce){.star{transition:none}}
  </style>
  <section class="card">
    <header><span class="lbl"></span><span class="score" id="score">未评分</span></header>
    <div class="stage"><div class="floor"></div><div class="ring" role="radiogroup" aria-label="星级评分"></div></div>
    <div class="controls">
      <button class="nav" id="prev" type="button" aria-label="向左旋转转盘">‹</button>
      <div class="verdict" id="verdict">点一颗星章评分</div>
      <button class="nav" id="next" type="button" aria-label="向右旋转转盘">›</button>
    </div>
    <p class="hint">前景星章放大，背面星章缩小虚化 · 也可用 ← → 旋转、数字键 1–5 评分</p>
  </section>`
  const words = ['很差','一般','还行','不错','惊艳']
  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['label']
    attributeChangedCallback() { const el = this.shadowRoot?.querySelector('.lbl'); if (el) el.textContent = this.getAttribute('label') || '环形星级' }
    connectedCallback() {
      if (this.shadowRoot) return
      const root = this.attachShadow({ mode:'open' }); root.append(tpl.content.cloneNode(true))
      const ring = root.querySelector('.ring'), score = root.querySelector('#score'), verdict = root.querySelector('#verdict')
      let rating = 0, focus = 2
      const stars = words.map((w,i) => {
        const b = document.createElement('button')
        b.type='button'; b.className='star'; b.setAttribute('role','radio')
        b.innerHTML = `★<small>${i+1} 星</small>`
        b.setAttribute('aria-label', `${i+1} 星 · ${w}`)
        b.onclick = () => { rating = i+1; focus = i; draw(true) }
        ring.append(b); return b
      })
      const draw = notify => {
        stars.forEach((b,i) => {
          let off = i - focus; if (off > 2) off -= 5; if (off < -2) off += 5
          const depth = Math.abs(off)
          const x = Math.sin(off * 1.256) * 128, z = (Math.cos(off * 1.256) - 1) * 92
          const s = 1.28 - depth * .3
          b.style.transform = `translate3d(${x}px,${depth*7}px,${z}px) rotateY(${-off*26}deg) scale(${s})`
          b.style.filter = depth ? `blur(${depth*1.7}px) brightness(${1-depth*.22})` : 'none'
          b.style.opacity = String(1 - depth*.24)
          b.style.zIndex = String(10 - depth)
          b.classList.toggle('lit', i < rating)
          b.setAttribute('aria-checked', String(rating === i+1))
        })
        score.textContent = rating ? `${rating}.0 / 5` : '未评分'
        verdict.textContent = rating ? `${'★'.repeat(rating)}${'☆'.repeat(5-rating)} ${words[rating-1]}` : '点一颗星章评分'
        if (notify) this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:{rating,verdict:rating?words[rating-1]:null,focus:focus+1}}))
      }
      const spin = d => { focus = (focus + d + 5) % 5; draw(true) }
      root.querySelector('#prev').onclick = () => spin(-1)
      root.querySelector('#next').onclick = () => spin(1)
      this.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') spin(-1)
        else if (e.key === 'ArrowRight') spin(1)
        else if (/^[1-5]$/.test(e.key)) { rating = +e.key; focus = rating-1; draw(true) }
        else return
        e.preventDefault()
      })
      this.attributeChangedCallback(); draw(false)
    }
  })
})()
