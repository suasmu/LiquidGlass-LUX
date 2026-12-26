(() => {
  const tag = 'motion-page-rail-v2'
  if (customElements.get(tag)) return
  const tpl = document.createElement('template')
  tpl.innerHTML = `<style>
    :host{display:block;width:min(420px,100%);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#1c2b26}
    *{box-sizing:border-box}
    .card{background:#fff;border:1px solid #dce8e1;border-radius:26px;padding:20px;box-shadow:0 16px 38px #175c3a14}
    header{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
    .lbl{font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:#5f7a6c}
    .total{text-align:right}.total b{display:block;font-size:24px;font-variant-numeric:tabular-nums}
    .total span{font-size:11px;color:#7d9387}
    .rail{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:18px}
    .day{border:1px solid #e2ece6;background:#f6faf7;border-radius:16px;padding:10px 2px 9px;cursor:pointer;font:inherit;color:inherit;transition:transform .16s,background .16s,border-color .16s}
    .day:hover{transform:translateY(-2px)}
    .day:active{transform:scale(.94)}
    .day[aria-selected=true]{background:#123c2a;color:#fff;border-color:#123c2a;box-shadow:0 10px 20px #123c2a33}
    .day small{display:block;font-size:11px;opacity:.65;font-weight:700}
    .day b{display:block;font-size:19px;margin:2px 0 6px;font-variant-numeric:tabular-nums}
    .dots{display:flex;justify-content:center;gap:3px;min-height:7px;flex-wrap:wrap;padding:0 4px}
    .dots i{width:7px;height:7px;border-radius:50%}
    .detail{margin-top:16px;background:#f6faf7;border:1px solid #e2ece6;border-radius:18px;padding:14px 16px;min-height:132px}
    .detail h3{margin:0 0 4px;font-size:16px}
    .detail .sum{font-size:13px;color:#5f7a6c;margin-bottom:10px}
    ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
    li{display:flex;align-items:center;gap:10px;font-size:14px;animation:in .3s both}
    li:nth-child(2){animation-delay:.05s}li:nth-child(3){animation-delay:.1s}li:nth-child(4){animation-delay:.15s}
    @keyframes in{from{opacity:0;transform:translateY(6px)}}
    li i{width:9px;height:9px;border-radius:50%;flex:none}
    li span{flex:1}li em{font-style:normal;color:#7d9387;font-size:12px}
    li b{font-variant-numeric:tabular-nums}
    .empty{color:#7d9387;font-size:14px;padding:18px 0;text-align:center}
    .bar{height:8px;border-radius:999px;background:#e2ece6;overflow:hidden;margin-top:14px}
    .bar i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#2fbf71,#ffb400);transition:width .45s cubic-bezier(.2,1.2,.3,1)}
    .foot{display:flex;justify-content:space-between;font-size:12px;color:#7d9387;margin-top:7px}
    :focus-visible{outline:2px solid #2fbf71;outline-offset:2px}
  </style>
  <section class="card">
    <header>
      <div><div class="lbl"></div><div style="font-size:20px;font-weight:800;margin-top:3px">本周花了多少</div></div>
      <div class="total"><b id="weekTotal">¥0</b><span>一周合计</span></div>
    </header>
    <div class="rail" role="tablist" aria-label="一周日期"></div>
    <div class="detail" id="detail" role="tabpanel"></div>
    <div class="bar"><i id="barFill"></i></div>
    <div class="foot"><span id="footLeft"></span><span>周预算 ¥1,200</span></div>
  </section>`
  const CATS = { 餐饮:'#ff7a45', 交通:'#3e9bff', 购物:'#b06ee8', 生活:'#2fbf71', 娱乐:'#ffb400' }
  const WEEK = [
    { d:'一', date:21, bills:[['午餐面馆','餐饮',38],['地铁','交通',12]] },
    { d:'二', date:22, bills:[['咖啡','餐饮',26],['打车','交通',34],['日用品','生活',57]] },
    { d:'三', date:23, bills:[] },
    { d:'四', date:24, bills:[['晚餐','餐饮',96],['电影票','娱乐',45],['地铁','交通',12],['耳机套','购物',39]] },
    { d:'五', date:25, bills:[['外卖','餐饮',52],['超市','生活',88]] },
    { d:'六', date:26, bills:[[' brunch','餐饮',74],['展览','娱乐',60],['打车','交通',28]] },
    { d:'日', date:27, bills:[['买菜','生活',66]] },
  ]
  const money = n => '¥' + n.toLocaleString('zh-CN')
  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['label']
    attributeChangedCallback() { const el = this.shadowRoot?.querySelector('.lbl'); if (el) el.textContent = this.getAttribute('label') || '一周账单' }
    connectedCallback() {
      if (this.shadowRoot) return
      const root = this.attachShadow({ mode:'open' }); root.append(tpl.content.cloneNode(true))
      const rail = root.querySelector('.rail'), detail = root.querySelector('#detail')
      const weekTotal = WEEK.reduce((s,d) => s + d.bills.reduce((a,b) => a+b[2],0), 0)
      root.querySelector('#weekTotal').textContent = money(weekTotal)
      let selected = 3
      const buttons = WEEK.map((day,i) => {
        const b = document.createElement('button')
        b.type='button'; b.className='day'; b.setAttribute('role','tab')
        b.setAttribute('aria-label', `周${day.d} ${day.date} 日，${day.bills.length} 笔账单`)
        b.innerHTML = `<small>周${day.d}</small><b>${day.date}</b><span class="dots">${day.bills.map(x=>`<i style="background:${CATS[x[1]]}"></i>`).join('')}</span>`
        b.onclick = () => select(i, true)
        rail.append(b); return b
      })
      const select = (i, notify) => {
        selected = i
        const day = WEEK[i], sum = day.bills.reduce((a,b) => a+b[2],0)
        buttons.forEach((b,j) => b.setAttribute('aria-selected', String(j===i)))
        detail.innerHTML = `<h3>周${day.d} · ${day.date} 日</h3><div class="sum">${day.bills.length} 笔账单 · 当日合计 ${money(sum)}</div>` +
          (day.bills.length
            ? `<ul>${day.bills.map(([name,cat,amt])=>`<li><i style="background:${CATS[cat]}"></i><span>${name.trim()}</span><em>${cat}</em><b>${money(amt)}</b></li>`).join('')}</ul>`
            : '<div class="empty">这一天没有账单，钱包休息中 🌿</div>')
        root.querySelector('#barFill').style.width = Math.min(100, weekTotal/1200*100) + '%'
        root.querySelector('#footLeft').textContent = `已用 ${Math.round(weekTotal/1200*100)}% · 当日占一周 ${weekTotal ? Math.round(sum/weekTotal*100) : 0}%`
        if (notify) this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:{index:i,weekday:'周'+day.d,date:day.date,count:day.bills.length,dayTotal:sum,weekTotal,bills:day.bills.map(([name,category,amount])=>({name:name.trim(),category,amount}))}}))
      }
      this.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          select((selected + (e.key==='ArrowRight'?1:-1) + 7) % 7, true); buttons[selected].focus(); e.preventDefault()
        }
      })
      this.attributeChangedCallback(); select(3, false)
    }
  })
})()
