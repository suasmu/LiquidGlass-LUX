(() => {
  const tag = 'motion-project-estimate-v2'
  if (customElements.get(tag)) return
  const tpl = document.createElement('template')
  tpl.innerHTML = `<style>
    :host{display:block;width:min(420px,100%);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#3a2a10}
    *{box-sizing:border-box}
    .scene{position:relative;border-radius:28px;overflow:hidden;padding:18px;box-shadow:0 18px 42px #8a5a1033;
      background:linear-gradient(180deg,#ffd98a 0%,#ffb45e 34%,#e8843c 58%,#9c5a2e 100%)}
    .sun{position:absolute;width:150px;height:150px;border-radius:50%;right:-34px;top:-52px;background:radial-gradient(circle,#fff8e1,#ffd98a00 68%)}
    .hill{position:absolute;left:-30px;right:-30px;bottom:-58px;height:150px;border-radius:50% 50% 0 0;background:linear-gradient(180deg,#7a4a22,#54300f);opacity:.55}
    .hill.two{bottom:-88px;background:#3d2208;opacity:.6}
    .glass{position:relative;background:#fff8ecb8;backdrop-filter:blur(16px) saturate(1.3);-webkit-backdrop-filter:blur(16px) saturate(1.3);
      border:1px solid #ffffffa6;border-radius:22px;padding:18px;box-shadow:inset 0 1px 0 #fff,0 14px 30px #6b3d0d2e}
    header{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
    .lbl{font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:#8a5a10}
    .phase{font-size:12px;font-weight:750;color:#7a5a28}
    .mid{display:flex;align-items:center;gap:18px;margin-top:14px}
    .ringwrap{position:relative;width:118px;height:118px;flex:none}
    svg.ring{width:118px;height:118px;transform:rotate(-90deg)}
    svg.ring circle{fill:none;stroke-width:11;stroke-linecap:round}
    .track{stroke:#8a5a1026}.fill{stroke:url(#gold);transition:stroke-dashoffset .12s linear}
    .pct{position:absolute;inset:0;display:grid;place-items:center;text-align:center}
    .dots{font:800 25px ui-monospace,Menlo,monospace;letter-spacing:2px;color:#5c3a08;text-shadow:1px 1px 0 #fff}
    .pct small{display:block;font-size:10px;letter-spacing:.18em;color:#8a6a34;font-weight:800}
    .check{position:absolute;inset:0;display:grid;place-items:center;font-size:46px;color:#2f9e6e;opacity:0;transform:scale(.4);transition:all .45s cubic-bezier(.2,1.6,.3,1)}
    .done .check{opacity:1;transform:scale(1)}
    .done .pct{opacity:0}
    .pct{transition:opacity .3s}
    .figures{flex:1;min-width:0}
    .figures .cap{font-size:12px;color:#8a6a34;font-weight:700}
    .total{font-size:32px;font-weight:850;font-variant-numeric:tabular-nums;line-height:1.15}
    .split{font-size:12.5px;color:#6b4d1c;line-height:1.7;font-variant-numeric:tabular-nums}
    label.row{display:block;margin-top:16px;font-size:12px;font-weight:750;color:#7a5a28}
    label.row b{float:right;color:#3a2a10;font-variant-numeric:tabular-nums}
    input[type=range]{width:100%;accent-color:#d97706;cursor:pointer;height:30px}
    .row{display:flex;gap:10px;margin-top:8px}
    button{flex:1;border:0;border-radius:999px;padding:13px;font:inherit;font-weight:800;cursor:pointer;transition:transform .15s,opacity .15s}
    button:active{transform:scale(.95)}
    #start{background:#3a2a10;color:#ffe9bd}
    #reset{background:#ffffff90;color:#5c3a08;border:1px solid #ffffff}
    button:disabled{opacity:.45;cursor:not-allowed}
    :focus-visible{outline:2px solid #d97706;outline-offset:2px}
  </style>
  <section class="scene">
    <div class="sun"></div><div class="hill"></div><div class="hill two"></div>
    <div class="glass" id="glass">
      <header><span class="lbl"></span><span class="phase" id="phase">待估算</span></header>
      <div class="mid">
        <div class="ringwrap">
          <svg class="ring" viewBox="0 0 118 118" aria-hidden="true">
            <defs><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#f6c453"/><stop offset="1" stop-color="#d97706"/>
            </linearGradient></defs>
            <circle class="track" cx="59" cy="59" r="50"></circle>
            <circle class="fill" id="fill" cx="59" cy="59" r="50"></circle>
          </svg>
          <div class="pct"><div><span class="dots" id="pct">0%</span><small>ESTIMATING</small></div></div>
          <div class="check" aria-hidden="true">✓</div>
        </div>
        <div class="figures">
          <div class="cap" id="totalCap">预计总价</div>
          <div class="total" id="total">¥—</div>
          <div class="split" id="split">调好预算，点「开始估算」</div>
        </div>
      </div>
      <label class="row">项目预算 <b id="bv">¥80,000</b>
        <input id="budget" type="range" min="20000" max="200000" step="5000" value="80000" aria-label="项目预算">
      </label>
      <div class="row">
        <button id="start" type="button">开始估算</button>
        <button id="reset" type="button">重置</button>
      </div>
    </div>
  </section>`
  const PHASES = [[0,'测算材料'],[28,'核对人工'],[55,'排期与场地'],[80,'风险预留'],[100,'估算完成']]
  const money = n => '¥' + Math.round(n).toLocaleString('zh-CN')
  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['label']
    attributeChangedCallback() { const el = this.shadowRoot?.querySelector('.lbl'); if (el) el.textContent = this.getAttribute('label') || '估算进度' }
    connectedCallback() {
      if (this.shadowRoot) return
      const root = this.attachShadow({ mode:'open' }); root.append(tpl.content.cloneNode(true))
      const $ = s => root.querySelector(s)
      const glass = $('#glass'), fill = $('#fill'), pct = $('#pct'), phase = $('#phase')
      const total = $('#total'), split = $('#split'), budget = $('#budget'), start = $('#start')
      const CIRC = 2 * Math.PI * 50
      fill.style.strokeDasharray = CIRC; fill.style.strokeDashoffset = CIRC
      let progress = 0, timer = 0
      const quote = () => {
        const b = +budget.value
        return { material:b*.46, labor:b*.34, schedule:b*.12, reserve:b*.08, total:b }
      }
      const draw = notify => {
        fill.style.strokeDashoffset = CIRC * (1 - progress/100)
        pct.textContent = Math.round(progress) + '%'
        phase.textContent = [...PHASES].reverse().find(([at]) => progress >= at)[1]
        const q = quote(), shown = q.total * progress/100
        total.textContent = progress ? money(shown) : '¥—'
        $('#totalCap').textContent = progress >= 100 ? '估算总价（已确认）' : '预计总价'
        split.innerHTML = progress
          ? `材料 ${money(q.material*progress/100)} · 人工 ${money(q.labor*progress/100)}<br>排期 ${money(q.schedule*progress/100)} · 预留 ${money(q.reserve*progress/100)}`
          : '调好预算，点「开始估算」'
        glass.classList.toggle('done', progress >= 100)
        if (notify) this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:{progress:Math.round(progress),budget:+budget.value,total:Math.round(shown),done:progress>=100,phase:phase.textContent}}))
      }
      budget.addEventListener('input', () => {
        $('#bv').textContent = money(+budget.value)
        if (progress >= 100) draw(true); else draw(false)
        this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:{progress:Math.round(progress),budget:+budget.value,total:Math.round(quote().total*progress/100),done:progress>=100}}))
      })
      start.onclick = () => {
        clearInterval(timer); progress = 0; start.disabled = true; start.textContent = '估算中…'
        timer = setInterval(() => {
          progress = Math.min(100, progress + 2 + Math.random()*4.5)
          draw(progress >= 100)
          if (progress >= 100) { clearInterval(timer); start.disabled = false; start.textContent = '重新估算' }
        }, 70)
      }
      $('#reset').onclick = () => {
        clearInterval(timer); progress = 0; start.disabled = false; start.textContent = '开始估算'; draw(true)
      }
      this.attributeChangedCallback(); $('#bv').textContent = money(+budget.value); draw(false)
      this._stop = () => clearInterval(timer)
    }
    disconnectedCallback() { this._stop?.() }
  })
})()
