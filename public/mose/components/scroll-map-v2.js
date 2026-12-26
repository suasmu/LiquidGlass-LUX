(() => {
  const tag = 'motion-scroll-map-v2'
  if (customElements.get(tag)) return
  const tpl = document.createElement('template')
  tpl.innerHTML = `<style>
    :host{display:block;width:min(420px,100%);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#3d1220}
    *{box-sizing:border-box}
    .card{position:relative;border-radius:28px;padding:20px;overflow:hidden;box-shadow:0 18px 42px #a4133c26;
      background:linear-gradient(165deg,#fff0f3,#ffd9e2 55%,#ffc2d1)}
    .blob{position:absolute;width:230px;height:230px;border-radius:50%;right:-80px;top:-90px;background:radial-gradient(circle,#ffffffcc,#ffffff00 68%)}
    header{position:relative;display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
    .lbl{font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:#a4133c}
    .bpm{text-align:right}.bpm b{font-size:38px;line-height:1;font-variant-numeric:tabular-nums}
    .bpm span{display:block;font-size:11px;color:#9c5a6d;font-weight:750;letter-spacing:.1em}
    .stage{position:relative;display:grid;place-items:center;padding:10px 0 2px}
    .halo{position:absolute;width:168px;height:168px;border-radius:50%;border:2px solid #ff5c7a55;animation:halo var(--beat,833ms) ease-out infinite}
    @keyframes halo{0%{transform:scale(.72);opacity:.9}70%{transform:scale(1.18);opacity:0}100%{opacity:0}}
    .heart{width:148px;height:148px;display:grid;place-items:center;border-radius:46% 54% 52% 48%/52% 46% 54% 48%;
      background:linear-gradient(145deg,#ffffffb8,#ffffff38 42%,#ff8fab59);
      backdrop-filter:blur(10px) saturate(1.5);-webkit-backdrop-filter:blur(10px) saturate(1.5);
      border:1px solid #ffffffd9;box-shadow:inset 0 2px 6px #fff,inset -12px -16px 28px #ff5c7a33,0 20px 36px #a4133c2e;
      animation:beat var(--beat,833ms) ease-in-out infinite;transform-origin:50% 62%}
    @keyframes beat{0%,100%{transform:scale(1)}14%{transform:scale(1.13)}28%{transform:scale(.97)}42%{transform:scale(1.07)}58%{transform:scale(1)}}
    .heart svg{width:82px;height:82px;filter:drop-shadow(0 8px 14px #d9042955)}
    .ecg{position:relative;width:100%;height:52px;margin-top:4px}
    .ecg path{fill:none;stroke:#d90429;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:340;animation:trace var(--beat,833ms) linear infinite}
    @keyframes trace{from{stroke-dashoffset:340}to{stroke-dashoffset:-340}}
    .zone{position:relative;text-align:center;font-size:14px;font-weight:800;color:#7a1028;min-height:20px}
    .trackwrap{position:relative;margin-top:8px}
    .trackwrap svg{width:100%;height:74px;display:block;overflow:visible}
    .rail{fill:none;stroke:#ffffffa8;stroke-width:15;stroke-linecap:round}
    .railfill{fill:none;stroke:url(#pulse);stroke-width:15;stroke-linecap:round}
    .knob{fill:#fff;stroke:#d90429;stroke-width:3;cursor:grab;filter:drop-shadow(0 4px 8px #a4133c55)}
    .knob:active{cursor:grabbing}
    .scale{display:flex;justify-content:space-between;font-size:11.5px;color:#9c5a6d;font-weight:700;margin-top:-8px}
    .presets{display:flex;gap:8px;margin-top:14px;position:relative}
    .presets button{flex:1;border:1px solid #ff8fab;background:#ffffff8c;color:#7a1028;border-radius:999px;padding:10px 4px;font:inherit;font-size:13px;font-weight:800;cursor:pointer;transition:all .16s}
    .presets button[aria-pressed=true]{background:#d90429;color:#fff;border-color:#d90429}
    .presets button:active{transform:scale(.93)}
    p{position:relative;margin:11px 2px 0;font-size:12px;color:#9c5a6d}
    :focus-visible{outline:2px solid #d90429;outline-offset:2px}
    @media(prefers-reduced-motion:reduce){.heart,.halo,.ecg path{animation:none}}
  </style>
  <section class="card" id="card">
    <div class="blob"></div>
    <header>
      <div><div class="lbl"></div><div style="font-size:20px;font-weight:850;margin-top:3px">此刻的心跳</div></div>
      <div class="bpm"><b id="bpm">72</b><span>BPM · 次/分</span></div>
    </header>
    <div class="stage">
      <div class="halo"></div>
      <div class="heart" aria-hidden="true">
        <svg viewBox="0 0 100 100"><defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ff8fab"/><stop offset=".55" stop-color="#ef476f"/><stop offset="1" stop-color="#d90429"/>
        </linearGradient></defs>
        <path d="M50 86C22 64 10 48 10 32 10 18 20 9 32 9c8 0 15 4 18 11 3-7 10-11 18-11 12 0 22 9 22 23 0 16-12 32-40 54Z" fill="url(#hg)"/>
        <ellipse cx="34" cy="28" rx="11" ry="7" fill="#ffffff90" transform="rotate(-24 34 28)"/></svg>
      </div>
    </div>
    <svg class="ecg" viewBox="0 0 360 52" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 28 H70 l8-12 10 24 8-30 9 18 H180 l8-12 10 24 8-30 9 18 H360"/>
    </svg>
    <div class="zone" id="zone">静息区间</div>
    <div class="trackwrap">
      <svg id="track" viewBox="0 0 360 74" role="slider" tabindex="0" aria-label="心率" aria-valuemin="45" aria-valuemax="180">
        <defs><linearGradient id="pulse" x1="0" x2="1"><stop offset="0" stop-color="#ff8fab"/><stop offset="1" stop-color="#d90429"/></linearGradient></defs>
        <path class="rail" id="rail"></path>
        <path class="railfill" id="railfill"></path>
        <circle class="knob" id="knob" r="15"></circle>
      </svg>
      <div class="scale"><span>45 静息</span><span>拖动滑轨 · 它会弯</span><span>180 极限</span></div>
    </div>
    <div class="presets" role="group" aria-label="心率预设"></div>
    <p>拖动滑钮时轨道向下弯折，松手弹回；心脏与光晕按 BPM 同步跳动。也可用 ← → 微调。</p>
  </section>`
  const PRESETS = [['静息',62],['散步',92],['跑步',138],['冲刺',168]]
  const zoneOf = b => b < 70 ? '静息区间 · 放松' : b < 105 ? '日常活动区间' : b < 140 ? '燃脂区间' : b < 165 ? '有氧耐力区间' : '极限区间 · 注意休息'
  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['label']
    attributeChangedCallback() { const el = this.shadowRoot?.querySelector('.lbl'); if (el) el.textContent = this.getAttribute('label') || '弹跳心率卡' }
    connectedCallback() {
      if (this.shadowRoot) return
      const root = this.attachShadow({ mode:'open' }); root.append(tpl.content.cloneNode(true))
      const card = root.querySelector('#card'), track = root.querySelector('#track')
      const rail = root.querySelector('#rail'), fill = root.querySelector('#railfill'), knob = root.querySelector('#knob')
      let bpm = 72, bend = 0, dragging = false
      const buttons = PRESETS.map(([name,v]) => {
        const b = document.createElement('button')
        b.type='button'; b.textContent = `${name} ${v}`
        b.onclick = () => { bpm = v; draw(true) }
        root.querySelector('.presets').append(b); return b
      })
      const pathFor = t => {
        const x = 24 + t * 312, sag = bend * Math.sin(t * Math.PI)
        const d = `M24 30 Q ${24 + t*156} ${30 + bend} ${x} ${30 + sag}`
        return { d, x, y:30 + sag }
      }
      const draw = notify => {
        const t = (bpm - 45) / 135
        rail.setAttribute('d', `M24 30 Q 180 ${30 + bend} 336 30`)
        const p = pathFor(t)
        fill.setAttribute('d', p.d)
        knob.setAttribute('cx', p.x); knob.setAttribute('cy', p.y)
        root.querySelector('#bpm').textContent = bpm
        root.querySelector('#zone').textContent = zoneOf(bpm)
        card.style.setProperty('--beat', Math.round(60000 / bpm) + 'ms')
        track.setAttribute('aria-valuenow', bpm)
        track.setAttribute('aria-valuetext', bpm + ' 次每分，' + zoneOf(bpm))
        buttons.forEach((b,i) => b.setAttribute('aria-pressed', String(PRESETS[i][1] === bpm)))
        if (notify) this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:{bpm,zone:zoneOf(bpm),beatMs:Math.round(60000/bpm)}}))
      }
      const fromEvent = e => {
        const r = track.getBoundingClientRect()
        const t = Math.min(1, Math.max(0, ((e.clientX - r.left) / r.width * 360 - 24) / 312))
        bpm = Math.round(45 + t * 135)
        bend = 26
        draw(true)
      }
      track.addEventListener('pointerdown', e => { dragging = true; track.setPointerCapture(e.pointerId); fromEvent(e) })
      track.addEventListener('pointermove', e => { if (dragging) fromEvent(e) })
      const release = () => {
        if (!dragging) return
        dragging = false
        const step = () => { bend *= .72; if (bend < .4) bend = 0; draw(false); if (bend) requestAnimationFrame(step) }
        requestAnimationFrame(step)
      }
      track.addEventListener('pointerup', release); track.addEventListener('pointercancel', release)
      track.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') bpm = Math.max(45, bpm - 1)
        else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') bpm = Math.min(180, bpm + 1)
        else return
        draw(true); e.preventDefault()
      })
      this.attributeChangedCallback(); draw(false)
    }
  })
})()
