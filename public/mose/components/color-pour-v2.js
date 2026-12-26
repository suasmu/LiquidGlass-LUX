(() => {
  const tag = 'motion-color-pour-v2'
  if (customElements.get(tag)) return
  const tpl = document.createElement('template')
  tpl.innerHTML = `<style>
    :host{display:block;width:min(420px,100%);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#f4f6fb}
    *{box-sizing:border-box}
    .panel{background:linear-gradient(160deg,#141824,#0b0e16 70%);border:1px solid #ffffff1f;border-radius:26px;padding:20px;box-shadow:0 18px 44px #0b102033;overflow:hidden;position:relative}
    .glow{position:absolute;inset:-70px -40px auto;height:220px;border-radius:50%;filter:blur(46px);opacity:.75;pointer-events:none;transition:background .25s,opacity .25s}
    header{position:relative;display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
    .lbl{font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#aeb8cc;font-weight:700}
    .kelvin{font-size:42px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums}
    .kelvin small{font-size:18px;color:#aeb8cc}
    .state{font-size:12px;padding:5px 10px;border-radius:999px;background:#ffffff14;border:1px solid #ffffff22}
    .orb{position:relative;width:118px;height:118px;margin:18px auto 6px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#ffd9a0 55%,#ff9a3c);box-shadow:0 0 54px #ffb15c88,inset -14px -18px 30px #00000033;transition:background .2s,box-shadow .2s,opacity .2s,filter .2s}
    .orb:after{content:"";position:absolute;left:50%;bottom:-18px;transform:translateX(-50%);width:64px;height:10px;border-radius:50%;background:#000;opacity:.45;filter:blur(5px)}
    .off .orb{opacity:.28;filter:grayscale(.8);box-shadow:none}
    .off .glow{opacity:.05}
    label.row{display:block;position:relative;margin-top:16px;font-size:12px;color:#aeb8cc;font-weight:650}
    label.row b{float:right;color:#fff;font-variant-numeric:tabular-nums}
    input[type=range]{width:100%;appearance:none;-webkit-appearance:none;height:34px;background:transparent;cursor:pointer;touch-action:pan-y}
    input[type=range]::-webkit-slider-runnable-track{height:16px;border-radius:999px;border:1px solid #ffffff2b}
    input[type=range]::-moz-range-track{height:16px;border-radius:999px;border:1px solid #ffffff2b}
    #temp::-webkit-slider-runnable-track{background:linear-gradient(90deg,#6db9ff,#bfe3ff 32%,#fff4e0 58%,#ffb15c 82%,#ff7a2f)}
    #temp::-moz-range-track{background:linear-gradient(90deg,#6db9ff,#bfe3ff 32%,#fff4e0 58%,#ffb15c 82%,#ff7a2f)}
    #bright::-webkit-slider-runnable-track{background:linear-gradient(90deg,#232a3d,#ffe9bd)}
    #bright::-moz-range-track{background:linear-gradient(90deg,#232a3d,#ffe9bd)}
    input[type=range]::-webkit-slider-thumb{appearance:none;width:28px;height:28px;margin-top:-7px;border-radius:50%;background:#fff;border:3px solid #10131d;box-shadow:0 3px 12px #0009}
    input[type=range]::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:#fff;border:3px solid #10131d;box-shadow:0 3px 12px #0009}
    input:disabled{opacity:.32;cursor:not-allowed}
    .scale{display:flex;justify-content:space-between;font-size:11px;color:#8d99b3;margin-top:-4px}
    .presets{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;position:relative}
    button{border:1px solid #ffffff26;background:#ffffff10;color:#eef2fb;border-radius:999px;padding:8px 13px;font:inherit;font-size:13px;cursor:pointer;transition:transform .15s,background .15s}
    button:hover{background:#ffffff20} button:active{transform:scale(.94)}
    button[aria-pressed=true]{background:#fff;color:#111522;font-weight:750}
    button:disabled{opacity:.32;cursor:not-allowed}
    :focus-visible{outline:2px solid #8fd0ff;outline-offset:3px}
  </style>
  <section class="panel" part="panel">
    <div class="glow"></div>
    <header><div><div class="lbl"></div><div class="kelvin"><span id="kv">4000</span><small> K</small></div></div><span class="state" id="state">已开启</span></header>
    <div class="orb" aria-hidden="true"></div>
    <label class="row">色温 <b id="tempName">自然白</b>
      <input id="temp" type="range" min="2200" max="6500" step="50" value="4000" aria-label="色温（开尔文）">
    </label>
    <div class="scale"><span>2200K 冷蓝端</span><span>6500K 暖橙端</span></div>
    <label class="row">亮度 <b id="bv">80%</b>
      <input id="bright" type="range" min="0" max="100" step="1" value="80" aria-label="亮度">
    </label>
    <div class="scale"><span>0 · 停用</span><span>100%</span></div>
    <div class="presets" role="group" aria-label="色温预设"></div>
  </section>`
  const stops = [[2200,[109,185,255]],[3500,[191,227,255]],[4500,[255,244,224]],[5600,[255,177,92]],[6500,[255,122,47]]]
  const mix = k => {
    for (let i = 1; i < stops.length; i++) if (k <= stops[i][0]) {
      const [k0,c0] = stops[i-1], [k1,c1] = stops[i], t = (k-k0)/(k1-k0)
      return c0.map((v,j) => Math.round(v + (c1[j]-v)*t))
    }
    return stops.at(-1)[1]
  }
  const nameOf = k => k < 3000 ? '冷蓝晨光' : k < 4200 ? '自然白' : k < 5400 ? '暖白' : '暖橙烛光'
  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['label']
    attributeChangedCallback() { const el = this.shadowRoot?.querySelector('.lbl'); if (el) el.textContent = this.getAttribute('label') || '光照色温' }
    connectedCallback() {
      if (this.shadowRoot) return
      const root = this.attachShadow({ mode:'open' }); root.append(tpl.content.cloneNode(true))
      const $ = s => root.querySelector(s)
      const panel = $('.panel'), temp = $('#temp'), bright = $('#bright'), presets = $('.presets')
      ;[2700,4000,5200,6200].forEach(k => {
        const b = document.createElement('button'); b.type='button'; b.textContent = k+'K'; b.dataset.k=k
        b.onclick = () => { temp.value=k; draw(true) }; presets.append(b)
      })
      const draw = notify => {
        const k = +temp.value, b = +bright.value, on = b > 0, [r,g,bl] = mix(k)
        panel.classList.toggle('off', !on)
        $('#kv').textContent = on ? k : '—'; $('#bv').textContent = b+'%'
        $('#tempName').textContent = on ? nameOf(k) : '已停用'
        $('#state').textContent = on ? '已开启' : '亮度为零 · 已停用'
        temp.disabled = !on
        presets.querySelectorAll('button').forEach(x => { x.disabled=!on; x.setAttribute('aria-pressed', String(on && +x.dataset.k===k)) })
        $('.glow').style.background = `rgb(${r} ${g} ${bl})`
        $('.orb').style.background = `radial-gradient(circle at 35% 30%,#fff,rgb(${r} ${g} ${bl}) 58%,rgb(${r*.72|0} ${g*.72|0} ${bl*.72|0}))`
        $('.orb').style.boxShadow = on ? `0 0 ${18+b*.7}px rgba(${r},${g},${bl},${.25+b/160}),inset -14px -18px 30px #00000033` : 'none'
        this.setAttribute('aria-label', `${this.getAttribute('label')||'光照色温'}：${on ? k+' 开尔文，亮度 '+b+'%' : '已停用'}`)
        if (notify) this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:{kelvin:k,brightness:b,enabled:on,name:nameOf(k)}}))
      }
      root.addEventListener('input', e => { if (e.target.matches('input')) draw(true) })
      this.attributeChangedCallback(); draw(false)
    }
  })
})()
