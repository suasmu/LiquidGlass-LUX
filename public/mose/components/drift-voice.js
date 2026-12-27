(() => {
  const tag = 'motion-drift-voice';
  if (customElements.get(tag)) return;
  const mic = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/></svg>';
  const micOff = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7M4 4l16 16"/></svg>';
  const play = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5Z"/></svg>';
  const pause = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.4"/><rect x="13.5" y="5" width="4" height="14" rx="1.4"/></svg>';
  const reset = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 9a8 8 0 1 1-1 6"/><path d="M4 4v5h5"/></svg>';
  class DriftVoice extends HTMLElement {
    static observedAttributes = ['state'];
    constructor() { super(); this.attachShadow({ mode: 'open' }); this.state = 'thinking'; this.muted = false; }
    connectedCallback() { this.render(); }
    attributeChangedCallback(_n, _o, v) { if (this.shadowRoot.firstChild && (v === 'thinking' || v === 'speaking')) this.setState(v, false); }
    emit() { this.dispatchEvent(new CustomEvent('voice-change', { bubbles: true, composed: true, detail: { state: this.state, muted: this.muted } })); }
    render() {
      const root = this.shadowRoot;
      root.innerHTML = `<style>
        :host{display:block;width:min(100%,336px);margin-inline:auto;color:#1a1d1b;font:400 15px/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;-webkit-tap-highlight-color:transparent}
        *{box-sizing:border-box}button{font:inherit;border:0;cursor:pointer;padding:0}
        button:focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        .card{background:#fff;border:1px solid rgb(119 127 140/.18);border-radius:28px;padding:44px 24px 29px;display:flex;flex-direction:column;align-items:center;box-shadow:0 18px 50px rgb(30 35 50/.07)}
        .orb{position:relative;width:148px;height:148px;border-radius:50%;background:none;flex:none;transition:transform .69s ease-out}
        .orb:active{transform:scale(.96)}
        .orb .field{position:absolute;inset:0;border-radius:50%;overflow:hidden;box-shadow:inset 0 0 0 1px rgb(6 95 70/.14),0 14px 34px rgb(16 150 105/.28)}
        .orb .blob{position:absolute;inset:-42%;border-radius:50%;filter:blur(15px) saturate(1.45);
          background:
            radial-gradient(circle at 30% 32%,#c9f7dd 0 12%,transparent 34%),
            radial-gradient(circle at 68% 24%,#4ade80 0 16%,transparent 42%),
            radial-gradient(circle at 76% 70%,#6ee7b7 0 20%,transparent 48%),
            radial-gradient(circle at 28% 78%,#5eead4 0 18%,transparent 46%),
            radial-gradient(circle at 52% 52%,#86efac 0 14%,transparent 40%),
            linear-gradient(140deg,#a7f3d0,#34d399 55%,#10b981);
          animation:spin 8s linear infinite}
        .orb .blob.b2{inset:-30%;opacity:.78;animation:spin 4s linear infinite reverse;
          background:radial-gradient(circle at 24% 60%,#ecfdf5 0 10%,transparent 32%),radial-gradient(circle at 78% 34%,#34d399 0 14%,transparent 38%),radial-gradient(circle at 55% 82%,#34d399 0 16%,transparent 42%)}
        .orb .gloss{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 32% 24%,rgb(255 255 255/.32),transparent 42%),radial-gradient(circle at 50% 115%,rgb(4 47 36/.35),transparent 55%)}
        @keyframes spin{to{transform:rotate(360deg)}}
        .core{position:absolute;inset:0;display:grid;place-items:center;color:#fff;pointer-events:none}
        .dots{position:relative;width:36px;height:36px}
        .dots i{position:absolute;left:50%;top:50%;margin:-2.5px}
        .dots i:nth-child(1){transform:translate(0,-16px)}.dots i:nth-child(2){transform:translate(11px,-11px)}.dots i:nth-child(3){transform:translate(16px,0)}.dots i:nth-child(4){transform:translate(11px,11px)}.dots i:nth-child(5){transform:translate(0,16px)}.dots i:nth-child(6){transform:translate(-11px,11px)}.dots i:nth-child(7){transform:translate(-16px,0)}.dots i:nth-child(8){transform:translate(-11px,-11px)}
        .dots i{width:5px;height:5px;border-radius:50%;background:#fff;opacity:.35;animation:pulse 1.35s linear infinite}
        .dots i:nth-child(2){animation-delay:.18s}.dots i:nth-child(3){animation-delay:.36s}
        @keyframes pulse{0%,100%{opacity:.3;transform:scale(.8)}35%{opacity:1;transform:scale(1.15)}}
        .bars{display:none;align-items:center;gap:3.5px;height:30px}
        .bars i{width:3.5px;border-radius:99px;background:#fff;animation:bar .56s linear infinite alternate}
        @keyframes bar{from{height:7px}to{height:26px}}
        :host([data-state=speaking]) .dots{display:none}
        :host([data-state=speaking]) .bars{display:flex}
        .status{margin-top:18px;height:24px;font-size:16px;font-weight:500;display:flex;align-items:baseline;gap:1px;transition:opacity .4s cubic-bezier(.2,.78,.26,1),transform .65s cubic-bezier(.2,.7,.38,1)}
        .status .ell i{font-style:normal;animation:pulse 1.35s linear infinite}
        .status .ell i:nth-child(2){animation-delay:.18s}.status .ell i:nth-child(3){animation-delay:.36s}
        .status.swap{opacity:0;transform:translateY(6px)}
        .controls{margin-top:20px;display:flex;align-items:center;gap:18px}
        .controls button{border-radius:50%;display:grid;place-items:center;background:#f1f2f1;color:#22252a;transition:background .22s,transform .18s}
        .controls button:hover{background:#e6e8e7}.controls button:active{transform:scale(.93)}
        .side{width:45px;height:45px}.side svg{width:20px;height:20px}
        .side[aria-pressed=true]{background:#202120;color:#fff}
        .main{width:58px;height:58px;background:#17181c!important;color:#fff!important;box-shadow:0 10px 24px rgb(20 22 28/.25)}
        .main:hover{background:#2b2d33!important}.main svg{width:24px;height:24px}
        @media(prefers-reduced-motion:reduce){.orb .blob,.dots i,.bars i,.status .ell i{animation:none}.status,.orb{transition:none}}
      </style>
      <div class="card">
        <button class="orb" type="button" aria-label="播放">
          <span class="field"><span class="blob"></span><span class="blob b2"></span><span class="gloss"></span></span>
          <span class="core"><span class="dots"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
          <span class="bars">${[0,1,2,3,4,5,6].map(i => `<i style="animation-delay:${-i * 0.19}s"></i>`).join('')}</span></span>
        </button>
        <div class="status" role="status"><span class="word">Thinking</span></div>
        <div class="controls">
          <button class="side mute" type="button" aria-label="切换静音" aria-pressed="false">${mic}</button>
          <button class="main toggle" type="button" aria-label="播放">${play}</button>
          <button class="side reset" type="button" aria-label="重置">${reset}</button>
        </div>
      </div>`;
      this.dataset.state = this.state;
      const toggle = () => this.setState(this.state === 'speaking' ? 'thinking' : 'speaking', true);
      root.querySelector('.orb').onclick = toggle;
      root.querySelector('.toggle').onclick = toggle;
      root.querySelector('.mute').onclick = e => {
        this.muted = !this.muted;
        const b = e.currentTarget;
        b.setAttribute('aria-pressed', String(this.muted));
        b.innerHTML = this.muted ? micOff : mic;
        this.emit();
      };
      root.querySelector('.reset').onclick = () => {
        if (this.muted) root.querySelector('.mute').click();
        this.setState('thinking', true);
      };
      const initial = this.getAttribute('state');
      if (initial === 'speaking') this.setState('speaking', false);
    }
    setState(next, announce) {
      if (next === this.state && this.shadowRoot.firstChild) { if (announce) this.emit(); return; }
      this.state = next;
      this.dataset.state = next;
      const root = this.shadowRoot;
      const status = root.querySelector('.status');
      status.classList.add('swap');
      setTimeout(() => {
        root.querySelector('.word').textContent = next === 'speaking' ? 'Speaking' : 'Thinking';
        status.classList.remove('swap');
      }, 180);
      const label = next === 'speaking' ? '暂停' : '播放';
      root.querySelector('.orb').setAttribute('aria-label', label);
      const main = root.querySelector('.toggle');
      main.setAttribute('aria-label', label);
      main.innerHTML = next === 'speaking' ? pause : play;
      if (announce) this.emit();
    }
  }
  customElements.define(tag, DriftVoice);
})();
