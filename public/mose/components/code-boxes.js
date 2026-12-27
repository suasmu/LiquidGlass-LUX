(() => {
  const tag = 'motion-code-boxes';
  if (customElements.get(tag)) return;
  // Bare dotted-digit code boxes on the stage, "Demo code · 123456" beneath.
  // No card, no title, no counter.
  class El extends HTMLElement {
    static observedAttributes = ['length', 'code'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._cl = []; }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this._cl.forEach(f => f()); this._cl = []; }
    attributeChangedCallback(n, a, b) { if (this.isConnected && a !== b && this._ready) this.mount(); }
    emit(type, detail) { this.dispatchEvent(new CustomEvent(type, { bubbles: true, composed: true, detail })); }
    mount() {
      this._cl.forEach(f => f()); this._cl = [];
      this._ready = true;
      const root = this.shadowRoot;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const len = Math.min(8, Math.max(4, Number(this.getAttribute('length')) || 6));
      const demo = (this.getAttribute('code') || '123456').slice(0, len);
      root.innerHTML = `<style>
:host{display:block;width:min(370px,100%);font:430 15px/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;color:#3c3d40;-webkit-tap-highlight-color:transparent}
*{box-sizing:border-box}
.wrap{position:relative;padding:3px 0 4px}
.boxes{display:flex;gap:10px;justify-content:center}
.box{width:52px;height:52px;border-radius:14px;background:#f2f0e9;border:1.5px solid #b3b0a2;display:grid;place-items:center;cursor:text;transition:border-color .27s,background .36s,transform .27s}
.box.active{border-color:#4c4d48;background:#fbfaf7;box-shadow:0 0 0 2px rgba(76,77,72,.18)}
.box.filled{border-color:#8f8c7e}
.box.ok{background:#dff2e6;border-color:#5da377}
.box.err{background:#fde8ec;border-color:#e56b84}
.box span{font:600 27px/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:transparent;background-image:radial-gradient(circle,#1f201c 2px,transparent 2.2px);background-size:5.2px 5.2px;-webkit-background-clip:text;background-clip:text}
.box:not(.filled) span{background-image:radial-gradient(circle,#7d7b6f 2px,transparent 2.2px)}
.box.pop span{animation:pop .38s cubic-bezier(.2,1.5,.35,1)}
@keyframes pop{0%{scale:.4;opacity:0}100%{scale:1;opacity:1}}
.shake{animation:shake .42s ease}
@keyframes shake{0%,100%{translate:0}20%{translate:-7px}45%{translate:6px}70%{translate:-4px}88%{translate:2px}}
.hint{margin-top:20px;text-align:center;font-size:13.5px;color:#55564f;font-variant-numeric:tabular-nums}
input{position:absolute;inset:0;width:100%;height:100%;opacity:0;border:0;outline:none;font-size:16px;cursor:text}
@media(max-width:420px){.box{width:13vw;height:13vw}.boxes{gap:2.4vw}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
<div class="wrap">
  <div class="boxes">${'<div class="box"><span>0</span></div>'.repeat(len)}</div>
  <div class="hint">Demo code &middot; ${demo}</div>
  <input inputmode="numeric" autocomplete="one-time-code" aria-label="Verification code" maxlength="${len}">
</div>`;
      const input = root.querySelector('input');
      const boxes = [...root.querySelectorAll('.box')];
      const wrap = root.querySelector('.wrap');
      const hint = root.querySelector('.hint');
      let resetTimer = 0;
      let focused = false;
      const render = () => {
        const v = input.value;
        boxes.forEach((b, i) => {
          const ch = v[i];
          b.querySelector('span').textContent = ch || '0';
          b.classList.toggle('filled', !!ch);
          b.classList.toggle('active', focused && i === Math.min(v.length, len - 1));
        });
      };
      const on = (el, ev, f) => { el.addEventListener(ev, f); this._cl.push(() => el.removeEventListener(ev, f)); };
      on(input, 'focus', () => { focused = true; render(); });
      on(input, 'blur', () => { focused = false; render(); });
      on(input, 'input', () => {
        const before = input.value;
        input.value = before.replace(/\D/g, '').slice(0, len);
        const v = input.value;
        render();
        const last = boxes[v.length - 1];
        if (last && !reduced) { last.classList.remove('pop'); void last.offsetWidth; last.classList.add('pop'); }
        this.emit('code-change', { value: v });
        if (v.length === len) {
          const ok = v === demo;
          boxes.forEach(b => { b.classList.toggle('ok', ok); b.classList.toggle('err', !ok); });
          if (!ok && !reduced) { wrap.classList.remove('shake'); void wrap.offsetWidth; wrap.classList.add('shake'); }
          this.emit(ok ? 'code-complete' : 'code-error', { value: v });
          this.emit('motion-change', { value: v, complete: ok });
          if (ok) {
            hint.textContent = 'Verified \u00b7 Complete';
            clearTimeout(resetTimer);
            resetTimer = setTimeout(() => { input.value = ''; boxes.forEach(b => b.classList.remove('ok')); hint.innerHTML = 'Demo code &middot; ' + demo; render(); }, 2500);
          }
          // Wrong code: keep the digits and the pink border until the user edits.
        } else boxes.forEach(b => b.classList.remove('ok', 'err'));
      });
      render();
    }
  }
  customElements.define(tag, El);
})();
