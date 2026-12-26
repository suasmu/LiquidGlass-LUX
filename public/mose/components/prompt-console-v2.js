(() => {
  const tag = 'motion-prompt-console-v2'
  if (customElements.get(tag)) return
  const tpl = document.createElement('template')
  tpl.innerHTML = `<style>
    :host{display:block;width:min(420px,100%);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#e9f2ec}
    *{box-sizing:border-box}
    .console{background:linear-gradient(170deg,#12241c,#0a1712 72%);border:1px solid #2e5c46;border-radius:26px;padding:20px;box-shadow:0 18px 42px #06231a40;overflow:hidden}
    header{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
    .lbl{font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:#8fd8b4}
    .styleName{font-size:15px;font-weight:800;color:#ffe9a8}
    .arc{position:relative;height:158px;margin-top:8px}
    .arc svg{position:absolute;inset:0;width:100%;height:100%}
    .wheel{position:absolute;inset:0;transition:transform .6s cubic-bezier(.2,1.25,.3,1);transform-origin:50% 118%}
    .chip{position:absolute;left:50%;top:8px;transform-origin:0 118px;border:1px solid #3f7a5c;background:#173528;color:#cfe9da;
      border-radius:999px;padding:9px 15px;font:inherit;font-size:14px;font-weight:750;cursor:pointer;white-space:nowrap;
      transition:background .2s,color .2s,box-shadow .2s}
    .chip[aria-checked=true]{background:#ffe9a8;color:#20301f;border-color:#ffe9a8;box-shadow:0 8px 22px #ffe9a84d}
    .needle{position:absolute;left:50%;top:0;transform:translateX(-50%);width:0;height:0;border:8px solid transparent;border-top:11px solid #ffe9a8;z-index:3}
    .spin{display:flex;justify-content:center;gap:10px;margin-top:-6px}
    .spin button{width:40px;height:40px;border-radius:50%;border:1px solid #3f7a5c;background:#173528;color:#e9f2ec;font-size:18px;cursor:pointer;transition:transform .15s}
    .spin button:active{transform:scale(.88)}
    label.field{display:block;margin-top:16px;font-size:12px;font-weight:750;color:#8fd8b4}
    input{width:100%;margin-top:7px;border:1px solid #2e5c46;background:#0d2018;color:#fff;border-radius:14px;padding:13px 15px;font:inherit;font-size:15px}
    input::placeholder{color:#5f8570}
    .ratios{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}
    .ratio{border:1px solid #3f7a5c;background:transparent;color:#cfe9da;border-radius:12px;padding:9px 14px;font:inherit;font-weight:750;cursor:pointer;transition:all .16s}
    .ratio[aria-pressed=true]{background:#8fd8b4;color:#0a1712;border-color:#8fd8b4}
    .ratio:active{transform:scale(.93)}
    .out{margin-top:16px;background:#07120d;border:1px solid #234a38;border-radius:16px;padding:15px;font:13.5px/1.65 ui-monospace,Menlo,monospace;color:#b9f0d2;min-height:76px;word-break:break-word}
    .out::before{content:"› ";color:#ffe9a8;font-weight:800}
    .row{display:flex;gap:10px;margin-top:14px}
    .row button{flex:1;border:0;border-radius:999px;padding:13px;font:inherit;font-weight:800;cursor:pointer;transition:transform .15s}
    .row button:active{transform:scale(.95)}
    #gen{background:#ffe9a8;color:#20301f}
    #copy{background:#173528;color:#cfe9da;border:1px solid #3f7a5c}
    :focus-visible{outline:2px solid #ffe9a8;outline-offset:2px}
    @media(prefers-reduced-motion:reduce){.wheel{transition:none}}
  </style>
  <section class="console">
    <header><span class="lbl"></span><span class="styleName" id="styleName"></span></header>
    <div class="arc">
      <svg viewBox="0 0 360 158" preserveAspectRatio="none" aria-hidden="true">
        <path d="M28 150 A 168 168 0 0 1 332 150" fill="none" stroke="#2e5c46" stroke-width="2" stroke-dasharray="3 7"/>
      </svg>
      <div class="needle"></div>
      <div class="wheel" id="wheel" role="radiogroup" aria-label="风格弧形滚轮"></div>
    </div>
    <div class="spin">
      <button id="prev" type="button" aria-label="上一个风格">‹</button>
      <button id="next" type="button" aria-label="下一个风格">›</button>
    </div>
    <label class="field">画面主体
      <input id="subject" value="一只戴橙色项圈的腊肠犬" maxlength="40" placeholder="例如：雨夜的海边小屋" aria-label="画面主体">
    </label>
    <div class="ratios" role="group" aria-label="画幅比例"></div>
    <div class="out" id="out" aria-live="polite"></div>
    <div class="row">
      <button id="gen" type="button">生成提示词</button>
      <button id="copy" type="button">复制</button>
    </div>
  </section>`
  const STYLES = [
    ['水彩手绘','柔和水彩晕染，纸纹清晰，边缘留白'],
    ['胶片摄影','35mm 胶片颗粒，暖色高光，浅景深'],
    ['像素艺术','16-bit 像素画，限色调色板，硬边缘'],
    ['液态玻璃','半透明液态玻璃质感，折射高光，圆润倒角'],
    ['水墨写意','水墨留白，干湿浓淡，宣纸肌理'],
    ['霓虹夜景','霓虹光晕，湿润街道反射，深蓝夜色'],
    ['极简扁平','极简扁平插画，大色块，负空间构图'],
  ]
  const RATIOS = ['1:1','3:4','4:3','9:16','16:9']
  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['label']
    attributeChangedCallback() { const el = this.shadowRoot?.querySelector('.lbl'); if (el) el.textContent = this.getAttribute('label') || '风格指令台' }
    connectedCallback() {
      if (this.shadowRoot) return
      const root = this.attachShadow({ mode:'open' }); root.append(tpl.content.cloneNode(true))
      const wheel = root.querySelector('#wheel'), out = root.querySelector('#out')
      const subject = root.querySelector('#subject'), ratiosEl = root.querySelector('.ratios')
      let style = 3, ratio = '3:4', prompt = ''
      const chips = STYLES.map(([name],i) => {
        const b = document.createElement('button')
        b.type='button'; b.className='chip'; b.textContent=name; b.setAttribute('role','radio')
        b.style.transform = `translateX(-50%) rotate(${(i-3)*24}deg) translateY(0)`
        b.onclick = () => { style = i; draw(true) }
        wheel.append(b); return b
      })
      const ratioBtns = RATIOS.map(r => {
        const b = document.createElement('button')
        b.type='button'; b.className='ratio'; b.textContent=r
        b.onclick = () => { ratio = r; draw(true) }
        ratiosEl.append(b); return b
      })
      const compose = () => {
        const [name, desc] = STYLES[style]
        const subj = subject.value.trim() || '未命名主体'
        prompt = `${subj}，${name}风格：${desc}；构图干净，主体居中偏上，光线柔和，细节丰富 --ar ${ratio.replace(':','/')}`
        out.textContent = prompt
        root.querySelector('#styleName').textContent = name
      }
      const draw = notify => {
        wheel.style.transform = `rotate(${(3-style)*24}deg)`
        chips.forEach((c,i) => {
          c.setAttribute('aria-checked', String(i===style))
          const off = Math.abs(i-style)
          c.style.opacity = String(Math.max(.25, 1-off*.28))
        })
        ratioBtns.forEach(b => b.setAttribute('aria-pressed', String(b.textContent===ratio)))
        compose()
        if (notify) this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:{style:STYLES[style][0],subject:subject.value.trim(),ratio,prompt}}))
      }
      const spin = d => { style = (style+d+STYLES.length)%STYLES.length; draw(true) }
      root.querySelector('#prev').onclick = () => spin(-1)
      root.querySelector('#next').onclick = () => spin(1)
      subject.addEventListener('input', () => draw(true))
      root.querySelector('#gen').onclick = () => { compose(); out.animate?.([{opacity:.3,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'}); draw(true) }
      root.querySelector('#copy').onclick = async e => {
        const btn = e.currentTarget
        try { await navigator.clipboard.writeText(prompt); btn.textContent='已复制 ✓' }
        catch { btn.textContent='复制失败' }
        setTimeout(() => btn.textContent='复制', 1400)
        this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:{style:STYLES[style][0],subject:subject.value.trim(),ratio,prompt,copied:true}}))
      }
      wheel.addEventListener('wheel', e => { e.preventDefault(); spin(e.deltaY > 0 ? 1 : -1) }, { passive:false })
      this.attributeChangedCallback(); draw(false)
    }
  })
})()
