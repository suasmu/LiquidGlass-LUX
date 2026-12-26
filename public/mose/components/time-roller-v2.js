(() => {
  const tag = 'motion-time-roller-v2'
  if (customElements.get(tag)) return
  const tpl = document.createElement('template')
  tpl.innerHTML = `<style>
    :host{display:block;width:min(420px,100%);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#f2f4f8}
    *{box-sizing:border-box}
    .card{background:linear-gradient(165deg,#20242e,#12151c 72%);border:1px solid #ffffff1c;border-radius:28px;padding:20px;box-shadow:0 18px 42px #0d101740}
    header{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
    .lbl{font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:#9aa5b8}
    .ampm{font-size:13px;font-weight:800;color:#ffd34d}
    .capsule{position:relative;margin-top:18px;background:#05070b;border:1px solid #ffffff24;border-radius:999px;
      display:flex;align-items:stretch;overflow:hidden;transform-origin:center;will-change:transform;
      box-shadow:inset 0 2px 14px #000,0 14px 30px #0007}
    .capsule.spring{transition:transform .55s cubic-bezier(.16,1.8,.3,1)}
    .side{flex:none;width:58px;border:0;background:transparent;color:#9aa5b8;font-size:26px;cursor:pointer;touch-action:none;
      display:grid;place-items:center;transition:background .15s,color .15s;user-select:none;-webkit-user-select:none}
    .side:hover{background:#ffffff10;color:#fff}
    .side.held{background:#ffd34d;color:#17130a}
    .face{flex:1;display:flex;align-items:center;justify-content:center;gap:2px;padding:20px 0 16px;min-width:0}
    .unit{border:0;background:transparent;color:#fff;font:800 58px/1 ui-monospace,Menlo,monospace;font-variant-numeric:tabular-nums;
      padding:4px 8px;border-radius:18px;cursor:pointer;transition:background .18s,color .18s,transform .12s}
    .unit small{display:block;font:750 10px system-ui;letter-spacing:.22em;color:#8b96ab;margin-top:6px}
    .unit[aria-pressed=true]{background:#ffffff14;color:#ffd34d}
    .unit.tick{transform:translateY(-3px) scale(1.05)}
    .colon{font:800 46px ui-monospace,Menlo,monospace;color:#5c6779;animation:blink 1s steps(1) infinite;padding-bottom:18px}
    @keyframes blink{50%{opacity:.25}}
    .readout{display:flex;justify-content:space-between;gap:12px;margin-top:16px;font-size:13px;color:#9aa5b8}
    .readout b{color:#fff;font-variant-numeric:tabular-nums}
    .quick{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}
    .quick button{flex:1;min-width:70px;border:1px solid #ffffff26;background:#ffffff0d;color:#e7ecf5;border-radius:999px;padding:10px 6px;
      font:inherit;font-size:13px;font-weight:750;cursor:pointer;transition:all .16s}
    .quick button:hover{background:#ffffff1c}
    .quick button:active{transform:scale(.93)}
    p{margin:12px 2px 0;font-size:12px;color:#7e8aa0;line-height:1.6}
    :focus-visible{outline:2px solid #ffd34d;outline-offset:2px}
    @media(prefers-reduced-motion:reduce){.colon{animation:none}.capsule.spring{transition:none}}
  </style>
  <section class="card">
    <header><span class="lbl"></span><span class="ampm" id="ampm">上午</span></header>
    <div class="capsule" id="capsule">
      <button class="side" id="minus" type="button" aria-label="按住减少">−</button>
      <div class="face">
        <button class="unit" id="hour" type="button" aria-pressed="false"><span id="hv">08</span><small>时 HOUR</small></button>
        <span class="colon">:</span>
        <button class="unit" id="minute" type="button" aria-pressed="true"><span id="mv">30</span><small>分 MIN</small></button>
      </div>
      <button class="side" id="plus" type="button" aria-label="按住增加">+</button>
    </div>
    <div class="readout"><span>正在调：<b id="which">分钟</b></span><span id="summary"></span></div>
    <div class="quick">
      <button type="button" data-set="07:00">07:00 起床</button>
      <button type="button" data-set="12:30">12:30 午休</button>
      <button type="button" data-set="19:00">19:00 晚餐</button>
      <button type="button" data-set="23:30">23:30 睡觉</button>
    </div>
    <p>先点「时」或「分」选中，再按住两侧 − / +：胶囊会被拉伸并连续步进，按得越久越快，松开弹性回弹。</p>
  </section>`
  const pad = n => String(n).padStart(2,'0')
  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['label']
    attributeChangedCallback() { const el = this.shadowRoot?.querySelector('.lbl'); if (el) el.textContent = this.getAttribute('label') || '弹性时间步进' }
    connectedCallback() {
      if (this.shadowRoot) return
      const root = this.attachShadow({ mode:'open' }); root.append(tpl.content.cloneNode(true))
      const $ = s => root.querySelector(s)
      const capsule = $('#capsule')
      let hour = 8, minute = 30, field = 'minute', holdTimer = 0, heldDir = 0, heldSince = 0
      const emit = () => this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:{hour,minute,time:`${pad(hour)}:${pad(minute)}`,field}}))
      const draw = notify => {
        $('#hv').textContent = pad(hour); $('#mv').textContent = pad(minute)
        $('#hour').setAttribute('aria-pressed', String(field==='hour'))
        $('#minute').setAttribute('aria-pressed', String(field==='minute'))
        $('#which').textContent = field === 'hour' ? '小时' : '分钟'
        $('#ampm').textContent = hour < 6 ? '凌晨' : hour < 12 ? '上午' : hour < 14 ? '中午' : hour < 18 ? '下午' : '晚上'
        $('#summary').innerHTML = `已设为 <b>${pad(hour)}:${pad(minute)}</b>`
        if (notify) emit()
      }
      const step = dir => {
        if (field === 'hour') hour = (hour + dir + 24) % 24
        else { minute += dir; if (minute > 59) { minute = 0; hour = (hour+1)%24 } if (minute < 0) { minute = 59; hour = (hour+23)%24 } }
        const unit = field === 'hour' ? $('#hour') : $('#minute')
        unit.classList.add('tick'); setTimeout(() => unit.classList.remove('tick'), 110)
        draw(true)
      }
      const stretch = () => {
        if (!heldDir) return
        const held = Math.min(1, (performance.now() - heldSince) / 900)
        capsule.style.transform = `scaleX(${1 + held*.075}) translateX(${heldDir * held * 7}px)`
        requestAnimationFrame(stretch)
      }
      const startHold = (dir, btn) => e => {
        e.preventDefault()
        heldDir = dir; heldSince = performance.now()
        capsule.classList.remove('spring')
        btn.classList.add('held'); btn.setPointerCapture?.(e.pointerId)
        step(dir); stretch()
        let delay = 380
        const repeat = () => {
          step(dir)
          delay = Math.max(45, delay * .78)
          holdTimer = setTimeout(repeat, delay)
        }
        holdTimer = setTimeout(repeat, delay)
      }
      const endHold = btn => () => {
        if (!heldDir) return
        heldDir = 0; clearTimeout(holdTimer)
        btn.classList.remove('held')
        capsule.classList.add('spring')
        capsule.style.transform = 'scaleX(1) translateX(0)'
      }
      ;[['#minus',-1],['#plus',1]].forEach(([sel,dir]) => {
        const btn = $(sel)
        btn.addEventListener('pointerdown', startHold(dir, btn))
        ;['pointerup','pointercancel','lostpointercapture'].forEach(ev => btn.addEventListener(ev, endHold(btn)))
        btn.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' ') { step(dir); e.preventDefault() } })
      })
      $('#hour').onclick = () => { field='hour'; draw(true) }
      $('#minute').onclick = () => { field='minute'; draw(true) }
      root.querySelectorAll('[data-set]').forEach(b => b.onclick = () => {
        const [h,m] = b.dataset.set.split(':').map(Number); hour=h; minute=m
        capsule.classList.remove('spring'); capsule.style.transform='scaleX(1.06)'
        requestAnimationFrame(() => { capsule.classList.add('spring'); capsule.style.transform='scaleX(1)' })
        draw(true)
      })
      this.addEventListener('keydown', e => {
        if (e.key==='ArrowLeft') step(-1)
        else if (e.key==='ArrowRight') step(1)
        else if (e.key==='Tab' && e.shiftKey) return
        else return
        e.preventDefault()
      })
      this.attributeChangedCallback(); draw(false)
      this._stop = () => clearTimeout(holdTimer)
    }
    disconnectedCallback() { this._stop?.() }
  })
})()
