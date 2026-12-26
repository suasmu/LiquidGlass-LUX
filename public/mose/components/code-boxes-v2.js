(() => {
  const tag = 'motion-code-boxes-v2';
  if (customElements.get(tag)) return;
  const CODE = '260101';
  const GLYPHS = { // 3x5 dot-matrix digits
    '0': ['111','101','101','101','111'], '1': ['010','110','010','010','111'],
    '2': ['111','001','111','100','111'], '3': ['111','001','111','001','111'],
    '4': ['101','101','111','001','001'], '5': ['111','100','111','001','111'],
    '6': ['111','100','111','101','111'], '7': ['111','001','010','010','010'],
    '8': ['111','101','111','101','111'], '9': ['111','101','111','001','111']
  };

  class CodeBoxesV2 extends HTMLElement {
    static observedAttributes = ['label'];
    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `
        <style>
          :host{display:block;width:min(420px,100%);max-width:100%;font-family:system-ui,-apple-system,"PingFang SC",sans-serif}
          *{box-sizing:border-box}
          .wrap{background:linear-gradient(165deg,#10141d,#070a10 72%);border:1px solid #232c3f;border-radius:22px;padding:18px;color:#e8eef8;overflow:hidden}
          .cap{margin:0 2px 6px;font-size:13px;letter-spacing:.12em;color:#7d90b5;display:flex;justify-content:space-between}
          .cap b{font-size:15px;color:#eef3ff;letter-spacing:.02em}
          .sub{font-size:12.5px;color:#8fa3c4;margin:0 2px 18px}
          .sub b{color:#ffd97e;letter-spacing:.22em}
          .boxes{display:flex;gap:9px;justify-content:center;transition:gap .55s cubic-bezier(.3,.9,.25,1);cursor:text}
          .box{position:relative;width:52px;height:66px;border-radius:14px;background:#131a29;border:1.5px solid #2a3752;
            display:grid;place-items:center;transition:all .45s cubic-bezier(.3,.9,.25,1);overflow:hidden}
          .box::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 0%,rgba(140,190,255,.16),transparent 62%);opacity:0;transition:opacity .3s}
          .box.active{border-color:#5aa9ff;box-shadow:0 0 0 3px rgba(90,169,255,.22),0 10px 24px rgba(20,70,160,.35)}
          .box.active::before{opacity:1}
          .box.filled{border-color:#3d5a8f;background:#16203a}
          .dots{display:grid;grid-template-columns:repeat(3,7px);gap:4.5px}
          .dots i{width:7px;height:7px;border-radius:50%;background:#26334d;transition:all .25s}
          .dots i.on{background:#cfe6ff;box-shadow:0 0 7px rgba(150,205,255,.95)}
          .box.drop .dots{animation:drop .42s cubic-bezier(.2,1.4,.4,1)}
          @keyframes drop{0%{transform:translateY(-34px);opacity:0}60%{transform:translateY(3px);opacity:1}100%{transform:none}}
          .boxes.merged{gap:0}
          .boxes.merged .box{border-radius:0;border-left-width:0;width:50px}
          .boxes.merged .box:first-child{border-radius:99px 0 0 99px;border-left-width:1.5px}
          .boxes.merged .box:last-child{border-radius:0 99px 99px 0}
          .boxes.ok .box{border-color:#37e08b;background:#0e2a1e;box-shadow:0 0 22px rgba(55,224,139,.3)}
          .boxes.ok .dots i.on{background:#7dffc4;box-shadow:0 0 8px rgba(55,224,139,.95)}
          .boxes.bad{animation:shake .45s}
          .boxes.bad .box{border-color:#ff5d5d;background:#2c1216;box-shadow:0 0 22px rgba(255,93,93,.28)}
          .boxes.bad .dots i.on{background:#ffb3b3;box-shadow:0 0 8px rgba(255,93,93,.95)}
          @keyframes shake{0%,100%{transform:none}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}
          .status{text-align:center;font-size:13.5px;min-height:20px;margin:16px 0 4px;color:#8fa3c4;transition:color .3s}
          .status.ok{color:#37e08b}.status.bad{color:#ff7b7b}
          .pad{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}
          .pad button{border:1px solid #26334d;background:#111827;color:#dbe7ff;font:inherit;font-size:17px;font-weight:600;
            padding:11px 0;border-radius:13px;cursor:pointer;transition:all .15s;font-variant-numeric:tabular-nums}
          .pad button:hover{background:#182238;border-color:#3d5a8f}
          .pad button:active{transform:scale(.94);background:#1d2c4a}
          .pad button.fn{font-size:13.5px;color:#8fa3c4}
          input{position:absolute;opacity:0;pointer-events:none;width:1px;height:1px}
        </style>
        <div class="wrap">
          <p class="cap"><b class="title">验证码微光</b><span>CODE · BOXES</span></p>
          <p class="sub">演示验证码 <b>${CODE.split('').join(' ')}</b> · 可点键盘、实体键盘或粘贴</p>
          <div class="boxes" role="group" aria-label="六位验证码输入"></div>
          <input inputmode="numeric" autocomplete="one-time-code" aria-label="验证码">
          <p class="status">逐位输入，数字会落入点阵格</p>
          <div class="pad"></div>
        </div>`;
      this.title = root.querySelector('.title');
      this.boxesEl = root.querySelector('.boxes');
      this.status = root.querySelector('.status');
      this.input = root.querySelector('input');
      this.value = '';
      this.boxEls = Array.from({ length: 6 }, () => {
        const b = document.createElement('div');
        b.className = 'box';
        b.innerHTML = '<div class="dots">' + '<i></i>'.repeat(15) + '</div>';
        this.boxesEl.appendChild(b);
        return b;
      });
      const pad = root.querySelector('.pad');
      ['1','2','3','4','5','6','7','8','9','清空','0','⌫'].forEach(k => {
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = k;
        if (k.length > 1 || k === '⌫') b.className = 'fn';
        b.addEventListener('click', () => {
          if (k === '⌫') this.setValue(this.value.slice(0, -1));
          else if (k === '清空') this.setValue('');
          else this.setValue(this.value + k);
          this.input.focus({ preventScroll: true });
        });
        pad.appendChild(b);
      });
      this.boxesEl.addEventListener('click', () => this.input.focus({ preventScroll: true }));
      this.input.addEventListener('input', () => this.setValue(this.input.value));
      this.input.addEventListener('keydown', e => {
        if (e.key === 'Backspace' && !this.input.value) this.setValue(this.value.slice(0, -1));
      });
      root.querySelector('.wrap').addEventListener('paste', e => {
        const text = (e.clipboardData || window.clipboardData)?.getData('text') || '';
        if (text) { e.preventDefault(); this.setValue(text); }
      });
      this.render();
    }
    setValue(v) {
      const clean = String(v).replace(/\D/g, '').slice(0, 6);
      const grew = clean.length > this.value.length;
      this.value = clean;
      this.input.value = clean;
      this.render(grew ? clean.length - 1 : -1);
      if (clean.length === 6) this.verify();
      else {
        this.boxesEl.classList.remove('merged', 'ok', 'bad');
        this.status.className = 'status';
        this.status.textContent = clean.length
          ? `已输入 ${clean.length} / 6 位` : '逐位输入，数字会落入点阵格';
        this.emit(null);
      }
    }
    render(dropIndex = -1) {
      this.boxEls.forEach((box, i) => {
        const digit = this.value[i];
        box.classList.toggle('filled', !!digit);
        box.classList.toggle('active', i === Math.min(this.value.length, 5) && this.value.length < 6);
        const dots = box.querySelectorAll('.dots i');
        const glyph = digit ? GLYPHS[digit].join('') : '';
        dots.forEach((d, j) => d.classList.toggle('on', glyph[j] === '1'));
        if (i === dropIndex) {
          box.classList.remove('drop'); void box.offsetWidth; box.classList.add('drop');
        }
      });
    }
    verify() {
      const ok = this.value === CODE;
      this.boxesEl.classList.add('merged');
      this.boxesEl.classList.toggle('ok', ok);
      this.boxesEl.classList.toggle('bad', !ok);
      this.status.className = 'status ' + (ok ? 'ok' : 'bad');
      this.status.textContent = ok ? '验证通过 ✓ 六格已合拢' : '验证码不正确，点「清空」重输';
      this.emit(ok);
    }
    emit(valid) {
      this.dispatchEvent(new CustomEvent('motion-change', {
        bubbles: true, composed: true,
        detail: { value: this.value, complete: this.value.length === 6, valid }
      }));
    }
    attributeChangedCallback(name, _o, v) { if (name === 'label' && v) this.title.textContent = v; }
  }
  customElements.define(tag, CodeBoxesV2);
})();
