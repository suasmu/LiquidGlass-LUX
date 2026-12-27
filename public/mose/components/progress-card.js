(() => {
  const tag = 'motion-progress-card';
  if (customElements.get(tag)) return;
  const spokes = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6, r1 = 3.2, r2 = i % 2 ? 9.5 : 11;
    return `M${12 + r1 * Math.cos(a)} ${12 + r1 * Math.sin(a)}L${12 + r2 * Math.cos(a)} ${12 + r2 * Math.sin(a)}`;
  }).join('');
  const icons = [
    { name: 'Claude', color: '#c15f3c', svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><path d="${spokes}"/></svg>` },
    { name: 'Cursor', color: '#17181c', svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6 20.4 7.4v9.2L12 21.4 3.6 16.6V7.4Z" fill="#17181c"/><path d="M12 2.6 20.4 7.4 12 12.2 3.6 7.4Z" fill="#3c3f46"/><path d="M12 12.2v9.2L3.6 16.6V7.4Z" fill="#26282e"/><path d="M12 12.2 20.4 7.4v9.2L12 21.4Z" fill="#f4f4f5"/></svg>' },
    { name: 'OpenAI', color: '#17181c', svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true">${[0, 60, 120, 180, 240, 300].map(a => `<path d="M12 3.4 17.4 6.5v6.2" transform="rotate(${a} 12 12)"/>`).join('')}</svg>` }
  ];
  class ShaderIcons extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); this.selected = -1; }
    connectedCallback() { this.render(); }
    render() {
      const root = this.shadowRoot;
      root.innerHTML = `<style>
        :host{display:block;width:min(100%,248px);margin-inline:auto;color:#17181c;font:400 14px/1.35 "Inter Tight",-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;-webkit-tap-highlight-color:transparent}
        *{box-sizing:border-box}button{font:inherit;border:0;cursor:pointer;padding:0;background:none}
        button:focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        .pill{position:relative;display:flex;align-items:center;justify-content:center;height:104px;padding:12px 10px;background:#ececee;border:1px solid rgb(119 127 140/.14);border-radius:52px}
        .opt{position:relative;flex:none;width:79px;height:79px;margin:0 -3.5px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 8px 22px rgb(30 35 50/.12),inset 0 0 0 1px rgb(119 127 140/.1);transition:transform .34s cubic-bezier(.18,1.4,.25,1),box-shadow .35s ease}
        .opt svg{width:40px;height:40px;transition:transform .4s cubic-bezier(.18,.87,.25,1)}
        .opt:hover{transform:translateY(-3px)}
        .opt:hover svg{transform:scale(1.08) rotate(-4deg)}
        .opt:active{transform:scale(.94)}
        .opt .halo{position:absolute;inset:-5px;border-radius:50%;padding:3px;opacity:0;transition:opacity .35s ease;
          background:conic-gradient(from var(--a,0deg),#f97316,#facc15,#4ade80,#38bdf8,#a78bfa,#f472b6,#f97316);
          -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;
          animation:halo 3s linear infinite}
        @property --a{syntax:'<angle>';initial-value:0deg;inherits:false}
        @keyframes halo{to{--a:360deg}}
        .opt[aria-pressed=true]{transform:scale(1.05);z-index:2;box-shadow:0 14px 30px rgb(30 35 50/.18)}
        .opt[aria-pressed=true] .halo{opacity:1}
        .opt.dim{transform:scale(.95);opacity:.75}
        .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
        @media(prefers-reduced-motion:reduce){.opt,.opt svg,.opt .halo{transition:none;animation:none}}
      </style>
      <div class="pill" role="group" aria-label="Shader Icons">
        ${icons.map((ic, i) => `<button class="opt" type="button" data-i="${i}" aria-label="${ic.name}" aria-pressed="false" style="color:${ic.color}"><span class="halo"></span>${ic.svg}<span class="sr">${ic.name}</span></button>`).join('')}
      </div>`;
      this.btns = [...root.querySelectorAll('.opt')];
      this.btns.forEach(b => b.onclick = () => this.pick(Number(b.dataset.i)));
    }
    pick(i) {
      this.selected = this.selected === i ? -1 : i;
      this.btns.forEach((b, j) => {
        b.setAttribute('aria-pressed', String(j === this.selected));
        b.classList.toggle('dim', this.selected >= 0 && j !== this.selected);
      });
      this.dispatchEvent(new CustomEvent('shader-change', {
        bubbles: true, composed: true,
        detail: { name: this.selected >= 0 ? icons[this.selected].name : null, index: this.selected }
      }));
    }
  }
  customElements.define(tag, ShaderIcons);
})();
