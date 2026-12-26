(() => {
  const tag = 'motion-mail-lanes-v2'
  if (customElements.get(tag)) return
  const tpl = document.createElement('template')
  tpl.innerHTML = `<style>
    :host{display:block;width:min(420px,100%);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#20242e}
    *{box-sizing:border-box}
    .card{position:relative;background:#eef1f7;border:1px solid #dbe1ee;border-radius:26px;padding:18px;box-shadow:0 16px 38px #2b3a5c1c;min-height:392px;overflow:hidden}
    header{display:flex;justify-content:space-between;align-items:center;gap:12px;position:relative;z-index:2}
    .lbl{font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:#68738c}
    .badge{font-size:12px;font-weight:800;background:#3157d5;color:#fff;border-radius:999px;padding:4px 10px}
    .reader{margin-top:14px;background:#fff;border-radius:20px;padding:20px;box-shadow:0 10px 26px #2b3a5c14;max-width:300px;transition:max-width .4s cubic-bezier(.2,1.1,.3,1);animation:in .35s both}
    .card.docked .reader{max-width:calc(100% - 86px)}
    @keyframes in{from{opacity:0;transform:translateY(8px)}}
    .reader .from{display:flex;gap:11px;align-items:center}
    .avatar{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:800;flex:none}
    .reader h3{margin:14px 0 8px;font-size:19px;line-height:1.3}
    .reader p{margin:0;color:#59637a;font-size:14px;line-height:1.65}
    .meta{font-size:12px;color:#8a93a8}.meta b{color:#20242e;font-size:14px}
    .actions{display:flex;gap:8px;margin-top:16px;flex-wrap:wrap}
    .actions button{border:1px solid #dbe1ee;background:#f6f8fc;border-radius:999px;padding:8px 14px;font:inherit;font-size:13px;font-weight:700;cursor:pointer;transition:transform .15s,background .15s}
    .actions button:hover{background:#e8edf8}.actions button:active{transform:scale(.93)}
    .actions button.primary{background:#3157d5;color:#fff;border-color:#3157d5}
    .inbox{position:absolute;z-index:5;width:196px;background:#fff;border:1px solid #dbe1ee;border-radius:20px;box-shadow:0 20px 42px #2b3a5c33;overflow:hidden;touch-action:none;transition:width .35s cubic-bezier(.2,1.2,.3,1),left .35s cubic-bezier(.2,1.2,.3,1),top .35s cubic-bezier(.2,1.2,.3,1)}
    .inbox.dragging{transition:none;box-shadow:0 28px 54px #2b3a5c47}
    .inbox.docked{width:64px}
    .grip{display:flex;align-items:center;gap:8px;padding:11px 13px;background:#20242e;color:#fff;cursor:grab;user-select:none;-webkit-user-select:none;font-size:13px;font-weight:800;white-space:nowrap}
    .grip:active{cursor:grabbing}
    .grip i{letter-spacing:2px;opacity:.55;font-style:normal}
    .grip button{margin-left:auto;border:0;background:#ffffff26;color:#fff;width:26px;height:26px;border-radius:50%;cursor:pointer;font-size:14px;flex:none}
    .list{display:grid}
    .inbox.docked .list,.inbox.docked .grip span{display:none}
    .mail{border:0;border-top:1px solid #edf0f7;background:#fff;text-align:left;padding:11px 13px;cursor:pointer;font:inherit;display:flex;gap:9px;align-items:flex-start;transition:background .15s}
    .mail:hover{background:#f2f5fc}
    .mail[aria-selected=true]{background:#e7edff}
    .mail .dot{width:9px;height:9px;border-radius:50%;margin-top:5px;flex:none}
    .mail b{display:block;font-size:13px}
    .mail span{display:block;font-size:12px;color:#7a849c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:132px}
    .mail time{margin-left:auto;font-size:11px;color:#9aa3b8;flex:none}
    .hint{position:relative;z-index:1;margin:14px 2px 0;font-size:12px;color:#7a849c;max-width:280px}
    :focus-visible{outline:2px solid #3157d5;outline-offset:2px}
  </style>
  <section class="card" id="card">
    <header><span class="lbl"></span><span class="badge" id="badge"></span></header>
    <article class="reader" id="reader"></article>
    <p class="hint">拖动浮动收件箱的黑色把手，松手会吸附停靠到右侧；点邮件切换阅读区。</p>
    <aside class="inbox" id="inbox" aria-label="浮动收件箱">
      <div class="grip" id="grip"><i>⠿</i><span>收件箱</span><button type="button" id="toggle" aria-label="停靠或展开收件箱">⇥</button></div>
      <div class="list" id="list" role="listbox" aria-label="邮件列表"></div>
    </aside>
  </section>`
  const MAILS = [
    { from:'林小满', color:'#e5484d', time:'09:12', subject:'周五演示的最终版', body:'演示稿我已经放到共享文件夹了，最后三页换成了新数据。你过一遍节奏，没问题的话周五直接用这一版。', unread:true },
    { from:'产品周刊', color:'#3157d5', time:'08:40', subject:'本周值得看的 5 个交互', body:'这一期聊了弹性步进、锚点展开和点阵屏小宠物——都是小动作，但手感差别很大，值得拆开看看。', unread:true },
    { from:'阿哲', color:'#2f9e6e', time:'昨天', subject:'发票抬头确认一下', body:'财务在走报销流程，麻烦确认公司抬头和税号，我这边填完就提交，预计下周到账。', unread:true },
    { from:'云盘通知', color:'#b06ee8', time:'昨天', subject:'备份已完成', body:'你的照片与文档已在昨晚完成自动备份，共 1,284 个文件，没有失败项。', unread:false },
  ]
  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['label']
    attributeChangedCallback() { const el = this.shadowRoot?.querySelector('.lbl'); if (el) el.textContent = this.getAttribute('label') || '滑动收件箱' }
    connectedCallback() {
      if (this.shadowRoot) return
      const root = this.attachShadow({ mode:'open' }); root.append(tpl.content.cloneNode(true))
      const card = root.querySelector('#card'), inbox = root.querySelector('#inbox'), grip = root.querySelector('#grip')
      const reader = root.querySelector('#reader'), list = root.querySelector('#list'), badge = root.querySelector('#badge')
      let current = 0, docked = false
      const emit = extra => this.dispatchEvent(new CustomEvent('motion-change',{bubbles:true,composed:true,detail:{index:current,subject:MAILS[current].subject,docked,unread:MAILS.filter(m=>m.unread).length,...extra}}))
      const place = () => {
        const w = card.clientWidth
        inbox.style.left = (docked ? w - 64 - 14 : Math.max(12, w - 196 - 16)) + 'px'
        inbox.style.top = '64px'
      }
      const render = notify => {
        const m = MAILS[current]
        reader.style.animation = 'none'; void reader.offsetWidth; reader.style.animation = ''
        reader.innerHTML = `<div class="from"><span class="avatar" style="background:${m.color}">${m.from[0]}</span>
          <div class="meta"><b>${m.from}</b><br>${m.time} · 发给我</div></div>
          <h3>${m.subject}</h3><p>${m.body}</p>
          <div class="actions"><button type="button" class="primary" data-a="reply">回复</button>
          <button type="button" data-a="star">☆ 星标</button><button type="button" data-a="archive">归档</button></div>`
        reader.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
          if (b.dataset.a === 'star') b.textContent = b.textContent.includes('★') ? '☆ 星标' : '★ 已星标'
          emit({ action:b.dataset.a })
        })
        list.replaceChildren(...MAILS.map((x,i) => {
          const b = document.createElement('button')
          b.type='button'; b.className='mail'; b.setAttribute('role','option'); b.setAttribute('aria-selected', String(i===current))
          b.innerHTML = `<i class="dot" style="background:${x.unread ? x.color : '#d5dbe8'}"></i><span><b>${x.from}</b><span>${x.subject}</span></span><time>${x.time}</time>`
          b.onclick = () => { current = i; x.unread = false; render(false); emit({ action:'open' }) }
          return b
        }))
        const unread = MAILS.filter(x => x.unread).length
        badge.textContent = unread ? unread + ' 封未读' : '全部已读'
        if (notify) emit({ action:'render' })
      }
      const setDock = (v, notify = true) => {
        docked = v
        inbox.classList.toggle('docked', v); card.classList.toggle('docked', v)
        root.querySelector('#toggle').textContent = v ? '⇤' : '⇥'
        place()
        if (notify) emit({ action: v ? 'dock-right' : 'expand' })
      }
      root.querySelector('#toggle').addEventListener('click', e => { e.stopPropagation(); setDock(!docked) })
      let drag = null
      grip.addEventListener('pointerdown', e => {
        if (e.target.closest('button')) return
        const r = inbox.getBoundingClientRect(), c = card.getBoundingClientRect()
        drag = { dx:e.clientX-r.left, dy:e.clientY-r.top, c }
        inbox.classList.add('dragging'); grip.setPointerCapture(e.pointerId)
      })
      grip.addEventListener('pointermove', e => {
        if (!drag) return
        const maxX = card.clientWidth - inbox.offsetWidth - 8, maxY = card.clientHeight - 52
        inbox.style.left = Math.min(maxX, Math.max(8, e.clientX - drag.c.left - drag.dx)) + 'px'
        inbox.style.top = Math.min(maxY, Math.max(8, e.clientY - drag.c.top - drag.dy)) + 'px'
      })
      const endDrag = () => {
        if (!drag) return
        drag = null; inbox.classList.remove('dragging')
        const nearRight = parseFloat(inbox.style.left) > card.clientWidth * .42
        setDock(nearRight)
      }
      grip.addEventListener('pointerup', endDrag); grip.addEventListener('pointercancel', endDrag)
      this.attributeChangedCallback(); render(false)
      requestAnimationFrame(place)
    }
  })
})()
