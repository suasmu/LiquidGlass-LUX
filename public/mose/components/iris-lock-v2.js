(() => {
  const tag = 'motion-iris-lock-v2'
  if (customElements.get(tag)) return
  const tpl = document.createElement('template')
  tpl.innerHTML = `<style>
    :host{display:block;width:min(420px,100%);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#24262b}
    *{box-sizing:border-box}
    .device{background:linear-gradient(165deg,#f2f3f5,#d9dce1);border:1px solid #c4c8cf;border-radius:30px;padding:18px;box-shadow:0 16px 38px #3a41521f,inset 0 1px 0 #fff}
    header{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px}
    .lbl{font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:#5b6068}
    .led{width:10px;height:10px;border-radius:50%;background:#ff7a1a;box-shadow:0 0 10px #ff7a1a}
    .screen{position:relative;background:#0b0d10;border-radius:18px;padding:14px 14px 10px;box-shadow:inset 0 0 0 1px #ffffff14,inset 0 10px 28px #000}
    canvas{display:block;width:100%;height:auto;image-rendering:pixelated;border-radius:8px}
    .readout{display:flex;justify-content:space-between;gap:10px;color:#ffb15c;font:700 12px ui-monospace,Menlo,monospace;letter-spacing:.06em;padding-top:8px;min-height:26px}
    .readout span:last-child{color:#7ee2a8;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .keys{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:14px}
    button{border:0;border-radius:14px;padding:12px 4px;background:#fff;color:#24262b;font:inherit;font-size:14px;font-weight:700;cursor:pointer;box-shadow:0 3px 0 #b9bec7,0 8px 16px #3a41521a;transition:transform .1s,box-shadow .1s}
    button:active,button.down{transform:translateY(3px);box-shadow:0 0 0 #b9bec7}
    button.wide{grid-column:span 2;background:#24262b;color:#fff;box-shadow:0 3px 0 #000}
    .field{display:flex;gap:8px;margin-top:12px}
    input{flex:1;min-width:0;border:1px solid #c4c8cf;border-radius:14px;padding:12px 14px;font:inherit;font-size:15px;background:#fff;color:inherit}
    .field button{padding-inline:18px;background:#ff7a1a;color:#fff;box-shadow:0 3px 0 #c65300}
    p{margin:10px 2px 0;font-size:12px;color:#767c86}
    :focus-visible{outline:2px solid #ff7a1a;outline-offset:2px}
  </style>
  <section class="device">
    <header><span class="lbl"></span><span class="led" aria-hidden="true"></span></header>
    <div class="screen">
      <canvas width="192" height="104" aria-label="像素腊肠犬点阵屏"></canvas>
      <div class="readout"><span id="mood">IDLE · 待机</span><span id="echo"></span></div>
    </div>
    <div class="keys">
      <button type="button" data-act="left">← 左移</button>
      <button type="button" data-act="jump">跳跃</button>
      <button type="button" data-act="bark">汪！</button>
      <button type="button" data-act="right">右移 →</button>
      <button type="button" class="wide" data-act="wag">摇尾巴</button>
      <button type="button" class="wide" data-act="sleep">趴下睡觉</button>
    </div>
    <form class="field">
      <input id="say" maxlength="24" placeholder="打字逗它，例如：过来" aria-label="对腊肠犬说的话" autocomplete="off">
      <button type="submit">发送</button>
    </form>
    <p>键盘：← → 移动 · 空格跳跃 · B 叫一声。输入文字时它会竖起垂耳听你说。</p>
  </section>`
  // Original pixel map: B body, H head, E droopy ear, C orange collar, L short leg, T tail, N nose, Y eye
  const MAP = [
    '............................',
    '............................',
    '....T.................HHH...',
    '...TT................HEEEH..',
    '..TTT...............HEEEEYHN',
    '..BBBBBBBBBBBBBBBBBCHEEHHHN.',
    '.BBBBBBBBBBBBBBBBBBCC HHH...',
    '.BBBBBBBBBBBBBBBBBBCC.......',
    '..BBBBBBBBBBBBBBBB..........',
    '...LL....LL....LL...LL......',
    '...LL....LL....LL...LL......',
  ]
  const COLORS = { B:'#c97b3f', H:'#d98d4b', E:'#7a431f', C:'#ff7a1a', L:'#a55f2c', T:'#c97b3f', N:'#17181c', Y:'#17181c' }
  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['label']
    attributeChangedCallback() { const el = this.shadowRoot?.querySelector('.lbl'); if (el) el.textContent = this.getAttribute('label') || '像素腊肠犬' }
    connectedCallback() {
      if (this.shadowRoot) return
      const root = this.attachShadow({ mode:'open' }); root.append(tpl.content.cloneNode(true))
      const cv = root.querySelector('canvas'), ctx = cv.getContext('2d')
      const mood = root.querySelector('#mood'), echo = root.querySelector('#echo'), input = root.querySelector('#say')
      let x = 34, hop = 0, wagUntil = 0, sleep = false, barkUntil = 0, dir = 1, frame = 0, raf = 0
      const emit = action => this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:{action,x:Math.round(x),sleep,text:input.value}}))
      const draw = now => {
        frame++
        ctx.fillStyle = '#0b0d10'; ctx.fillRect(0,0,192,104)
        ctx.fillStyle = '#ffffff10'
        for (let gx = 4; gx < 192; gx += 6) for (let gy = 4; gy < 104; gy += 6) { ctx.beginPath(); ctx.arc(gx,gy,1,0,7); ctx.fill() }
        ctx.fillStyle = '#23272e'; ctx.fillRect(8,88,176,3)
        const bob = sleep ? 3 : Math.round(Math.sin(now/260) * 1)
        const jump = hop > 0 ? -Math.sin((1-hop) * Math.PI) * 20 : 0
        if (hop > 0) hop = Math.max(0, hop - .035)
        const wag = now < wagUntil ? Math.round(Math.sin(now/45) * 2) : 0
        const px = 4
        MAP.forEach((row, ry) => [...row].forEach((ch, rx) => {
          if (ch === '.' || ch === ' ') return
          if (sleep && ry < 5) return
          let dx = dir > 0 ? rx : 27 - rx
          let dy = ry + (sleep ? 3 : 0)
          if (ch === 'T') dy += wag
          if (ch === 'Y' && sleep) return
          ctx.fillStyle = COLORS[ch] || '#fff'
          ctx.fillRect(x + dx*px, 34 + dy*px + bob + jump, px-1, px-1)
        }))
        if (sleep) { ctx.fillStyle='#9fd8ff'; ctx.font='bold 13px monospace'; ctx.fillText('Z z', x+96, 30+Math.sin(now/400)*3) }
        if (now < barkUntil) {
          ctx.fillStyle='#fff'; ctx.beginPath(); ctx.roundRect(x+104,12,52,22,8); ctx.fill()
          ctx.fillStyle='#17181c'; ctx.font='bold 13px system-ui'; ctx.fillText('汪！', x+116, 28)
        }
        raf = requestAnimationFrame(draw)
      }
      raf = requestAnimationFrame(draw)
      const act = (name, notify = true) => {
        if (name === 'left') { dir = -1; x = Math.max(2, x-14); sleep=false }
        if (name === 'right') { dir = 1; x = Math.min(74, x+14); sleep=false }
        if (name === 'jump') { hop = 1; sleep=false }
        if (name === 'bark') { barkUntil = performance.now()+1300; wagUntil = performance.now()+1300; sleep=false }
        if (name === 'wag') { wagUntil = performance.now()+2200; sleep=false }
        if (name === 'sleep') sleep = !sleep
        mood.textContent = sleep ? 'SLEEP · 趴下睡觉' : {left:'WALK · 向左',right:'WALK · 向右',jump:'JUMP · 跳跃',bark:'BARK · 汪！',wag:'WAG · 摇尾巴'}[name] || 'IDLE · 待机'
        if (notify) emit(name)
      }
      root.querySelectorAll('[data-act]').forEach(b => b.onclick = () => act(b.dataset.act))
      input.addEventListener('input', () => {
        echo.textContent = input.value ? '“'+input.value+'”' : ''
        mood.textContent = input.value ? 'LISTEN · 竖耳在听' : 'IDLE · 待机'
        if (input.value) { sleep=false; wagUntil = performance.now()+700 }
        emit('typing')
      })
      root.querySelector('form').addEventListener('submit', e => {
        e.preventDefault()
        if (!input.value.trim()) return
        echo.textContent = '“'+input.value.trim()+'”'
        act(/睡|趴/.test(input.value) ? 'sleep' : /跳/.test(input.value) ? 'jump' : 'bark')
      })
      this.addEventListener('keydown', e => {
        if (e.target === input) return
        const map = { ArrowLeft:'left', ArrowRight:'right', ' ':'jump', b:'bark', B:'bark' }
        if (map[e.key]) { act(map[e.key]); e.preventDefault() }
      })
      this.attributeChangedCallback()
      this._stop = () => cancelAnimationFrame(raf)
    }
    disconnectedCallback() { this._stop?.() }
  })
})()
