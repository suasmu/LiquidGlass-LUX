// 本站保留组件：mose 现站无此 slug（2026-12-27 审计批2），按本站现版保留。
(() => {
  const tag='motion-action-cluster';
  if(customElements.get(tag))return;
  class ActionCluster extends HTMLElement {
    static observedAttributes=['label'];
    constructor(){
      super();
      const root=this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(580px,100%);container-type:inline-size}
        .grid{margin:auto;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:10px;--control-surface:#fbfbfb;--control-edge:transparent;--control-muted:#969696;font:430 17px/1.32 "Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:0}
        .grid>*,.row>*{animation:pop .39s cubic-bezier(.2,1.12,.37,1) backwards;animation-delay:calc(.037s * var(--order))}
        .row{display:flex;align-items:center;justify-content:center;gap:10px;width:100%}
        motion-search-field{width:180px}motion-filter-chip{position:relative;z-index:8}
        motion-live-status{max-width:30%}motion-upload-button{max-width:31%}
        button{display:flex;align-items:center;justify-content:center;border:1px solid #777f8c33;border-radius:99px;gap:10px;transition:background .21s,color .21s;
          font:inherit;height:56px;padding:0 20px;background:white;color:#333;cursor:pointer;white-space:nowrap}
        button i{box-sizing:border-box;width:18px;aspect-ratio:1;border-radius:50%;border:2px dashed;animation:spin 4s linear infinite}
        button[aria-pressed=true]{color:white;background:#333}
        button[aria-pressed=true] i{animation:none;border:none}
        button[aria-pressed=true] i:after{content:'';display:block;margin:2px auto 0;width:7px;height:12px;border:solid currentColor;border-width:0 2px 2px 0;rotate:45deg}
        @keyframes pop{from{scale:.92;opacity:0;translate:0 8px}}
        @keyframes spin{to{rotate:360deg}}
        @container(max-width:565px){.row{display:contents}.grid{gap:10px}.grid *{max-width:100%}}
        @container(max-width:510px){.grid{zoom:.84}}
        @container(max-width:392px){.grid{zoom:.76;gap:8px}}
        @container(max-width:284px){.grid{zoom:.70}}
        @media(prefers-reduced-motion:reduce){*{animation:none!important}}

        :host{font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-optical-sizing:auto;font-kerning:normal;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility}
        :where(button,input,select,textarea){font-family:inherit;font-variant-numeric:inherit}
        :where(button,[role=button],input):focus-visible{outline:2px solid #3869b8;outline-offset:3px}

        @media(hover:hover) and (prefers-reduced-motion:no-preference){
          button:not(:disabled):hover{filter:brightness(1.045)}
          button:not(:disabled):active{filter:brightness(.94)}
        }
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
    button{font-variant-numeric:tabular-nums;min-width:155px}motion-ai-button{max-width:175px}motion-avatar-chip{max-width:35%}@container(max-width:565px){motion-avatar-chip{max-width:100%}}
      </style><div class="grid">
       <div class="row"><motion-filter-chip></motion-filter-chip><motion-avatar-chip></motion-avatar-chip><motion-upload-button></motion-upload-button></div>
       <div class="row"><motion-live-status></motion-live-status><motion-ai-button></motion-ai-button><motion-align-switch></motion-align-switch></div>
       <div class="row"><motion-like-counter></motion-like-counter><button aria-pressed="false"><i></i><span>In progress</span></button><motion-search-field></motion-search-field></div>
      </div>`;
      root.querySelectorAll('.row>*').forEach((el,i)=>el.style.setProperty('--order',[2,5,4,3,0,1,7,6,8][i]));
      const btn=root.querySelector('button');
      btn.onclick=()=>{
        const done=btn.getAttribute('aria-pressed')==='false';
        btn.setAttribute('aria-pressed',String(done));
        btn.lastChild.textContent=done?'Success':'In progress';
        if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
          btn.lastChild.getAnimations().forEach(a=>a.cancel());
          btn.lastChild.animate([{opacity:.3,translate:'0 3px'},{opacity:1,translate:'0 0'}],{duration:220,easing:'ease-out'});
        }
        this.dispatchEvent(new CustomEvent('state-toggle',{detail:{done},bubbles:true,composed:true}));
      };
    }
    attributeChangedCallback(){
      this.shadowRoot.querySelector('motion-ai-button').setAttribute('label',this.getAttribute('label')||'Ask AI');
    }
  }
  customElements.define(tag,ActionCluster);
})();

/*
MIT License

Copyright (c) 2026 Kubai087 and the Kubai Icons contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(() => {
  const tag = 'motion-ai-button';
  if (customElements.get(tag)) return;
  const template = document.createElement('template');
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host { display:inline-block; max-width:100%; vertical-align:middle; color:#1d1e1c; color-scheme:light; font:430 17px/1.32 "Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif; letter-spacing:0; text-align:left; }
    :host([hidden]), [hidden] {display:none!important}
    *, *::before, *::after {box-sizing:border-box}
    button,input {margin:0; font:inherit; letter-spacing:inherit; color:inherit}
    button {border:0; padding:0; background:none; cursor:pointer; touch-action:manipulation; -webkit-tap-highlight-color:transparent; transition:transform .24s cubic-bezier(.22,1.15,.34,1)}
    button:active {transform:scale(.965)}
    button:disabled {cursor:default}
    button:focus-visible {outline:2px solid #3869b8; outline-offset:2px}
    svg {display:block;flex:none}
    :host {min-width:min(152px,100%)}
    button {display:flex;align-items:center;justify-content:center;position:relative;gap:10px;overflow:hidden;max-width:100%;min-width:100%;height:56px;padding:0 22px;border-radius:99px;color:#fff;font-size:17px;font-weight:430;background:#1e1f1d;letter-spacing:0;transition:transform .23s cubic-bezier(.2,1.14,.3,1),background .2s}
    button:hover {background:#2a2c2a}
    .stars {width:23px;height:23px;flex:none;transition:transform .44s cubic-bezier(.16,.78,.2,1.2)}
    button:not(.busy):hover .stars {transform:rotate(12deg) scale(1.07)}
    .stars path {transform-origin:center;animation:twinkle 3.5s ease-in-out infinite}
    .label {animation:rise .24s cubic-bezier(.21,.68,.2,1) both}
    .done .label {animation-delay:70ms}
    @keyframes rise {from{translate:0 4px;opacity:0}to{translate:none;opacity:1}}
    .check,.dots {display:none}
    .label {white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
    .busy .stars {animation:spin .95s linear infinite}
    .busy .dots {display:flex;gap:6px}
    .busy .label,.done .stars {display:none}
    .dots i {width:4.5px;height:4.5px;border-radius:50%;background:#fff;animation:bob .8s infinite alternate}
    .dots i:nth-child(2){animation-delay:.145s}
    .dots i:nth-child(3){animation-delay:.29s}
    .done .check {display:block;animation:pop .32s cubic-bezier(.2,1.16,.28,1)}
    @keyframes twinkle {50% {transform:scale(.94);opacity:.86}}
    @keyframes spin {to {transform:rotate(360deg)}}
    @keyframes pop {from {transform:scale(.68) rotate(-18deg)}}
    @keyframes bob {60%,100% {transform:translateY(-3px);opacity:.5}}
    @media (prefers-reduced-motion:reduce) {
      *,*::before,*::after {animation:none!important; transition:none!important}
    }

        :host{font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-optical-sizing:auto;font-kerning:normal;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility}
        :where(button,input,select,textarea){font-family:inherit;font-variant-numeric:inherit}
        :where(button,[role=button],input):focus-visible{outline:2px solid #3869b8;outline-offset:3px}

        @media(hover:hover) and (prefers-reduced-motion:no-preference){
          button:not(:disabled):hover{filter:brightness(1.045)}
          button:not(:disabled):active{filter:brightness(.94)}
        }
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
      </style>
  <button type="button">
    <svg class="stars" viewBox="0 0 32 32" aria-hidden="true" fill="currentColor"><path d="M20 6Q22 16 30 17Q33 18 30 19Q22 20 20 29Q19 32 18 29Q17 20 8 19Q5 18 8 17Q17 16 18 6Q19 3 20 6M7 1Q8 6 13 7Q14 7.5 13 8Q8 9 7 14Q6.5 15 6 14Q5 9 0 8Q-1 7.5 0 7Q5 6 6 1Q6.5 0 7 1"/></svg>
    <svg class="check" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3.75 11.788L9.543 17.58L20.25 5.82"/></svg>
    <span class="label"></span><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
  </button>`;

  class AiButton extends HTMLElement {
    static get observedAttributes() { return ["label","done","duration"]; }

    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }

    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.dispose?.(); }
    attributeChangedCallback(name, before, after) {
      if (this.isConnected && before !== after && this.ready) this.mount();
    }

    mount() {
      this.dispose?.();
      this.ready = true;
      const host = this;
      const root = this.shadowRoot;
      root.replaceChildren(template.content.cloneNode(true));
      const $ = selector => root.querySelector(selector);
      const attr = (key, fallback) => host.getAttribute(key) ?? fallback;
      const emit = (type, detail) => host.dispatchEvent(new CustomEvent(type, { bubbles:true, composed:true, detail }));

      const button = $('button');
      const label = attr('label', 'Ask AI') || 'Ask AI';
      const done = attr('done', 'Done') || 'Done';
      const duration = Math.max(200, Math.min(30000, Number(attr('duration',1400)) || 1400));
      let timer;
      function show(state, text) {
        if (button.className === 'done' && !state) $('.label').replaceWith($('.label').cloneNode(false));
        button.className = state;
        button.setAttribute('aria-busy', String(state === 'busy'));
        button.setAttribute('aria-disabled', String(!!state));
        button.setAttribute('aria-label', text);
        $('.label').textContent = text;
      }
      show('', label);
      button.onclick = () => {
        if (button.className) return;
        button.style.width = button.offsetWidth + 'px';
        show('busy', 'Working…');
        timer = setTimeout(() => {
          show('done', done);
          timer = setTimeout(() => {
            show('', label);
            button.style.width = '';
          }, 1050);
          emit('ai-complete', { duration });
        }, duration);
        emit('ai-request', { label });
      };
      host.dispose = () => clearTimeout(timer);
    }
  }
  customElements.define(tag, AiButton);
})();

(() => {
  const tag = 'motion-align-switch';
  if (customElements.get(tag)) return;
  const template = document.createElement('template');
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host { display:inline-block; max-width:100%; vertical-align:middle; color:#1d1e1c; color-scheme:light; font:430 17px/1.32 "Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif; letter-spacing:0; text-align:left; }
    :host([hidden]), [hidden] {display:none!important}
    *, *::before, *::after {box-sizing:border-box}
    button,input {margin:0; font:inherit; letter-spacing:inherit; color:inherit}
    button {border:0; padding:0; background:none; cursor:pointer; touch-action:manipulation; -webkit-tap-highlight-color:transparent; transition:transform .24s cubic-bezier(.22,1.15,.34,1)}
    button:active {transform:scale(.965)}
    button:disabled {cursor:default}
    button:focus-visible {outline:2px solid #3869b8; outline-offset:2px}
    svg {display:block;flex:none}
    :host {width:210px}
    div {position:relative;display:flex;padding:6px;gap:0;background:var(--control-surface,#e9ebe7);border-radius:18px;isolation:isolate;touch-action:pan-y;user-select:none}
    button {display:grid;place-items:center;flex:1;height:44px;border-radius:13px;touch-action:pan-y}
    button[aria-checked="true"] {cursor:grab}
    button svg {pointer-events:none}
    i {position:absolute;background:white;border-radius:13px;border:1px solid #777f8c33;box-shadow:0 1px 2px #17201709;top:6px;bottom:6px;width:calc((100% - 12px) / 3);left:6px;z-index:-1;transition:transform .36s cubic-bezier(.21,1.23,.32,1)}
    .drag i {transition:none}
    .drag button {cursor:grabbing}
    @media (prefers-reduced-motion:reduce) {
      *,*::before,*::after {animation:none!important; transition:none!important}
    }

        :host{font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-optical-sizing:auto;font-kerning:normal;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility}
        :where(button,input,select,textarea){font-family:inherit;font-variant-numeric:inherit}
        :where(button,[role=button],input):focus-visible{outline:2px solid #3869b8;outline-offset:3px}

        @media(hover:hover) and (prefers-reduced-motion:no-preference){
          button:not(:disabled):hover{filter:brightness(1.045)}
          button:not(:disabled):active{filter:brightness(.94)}
        }
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
    button{color:var(--control-muted,#74776f);transition:color .22s,transform .19s}button:hover,button[aria-checked=true]{color:#1f211d}button[aria-checked=true] svg{animation:focus .23s ease-out}@keyframes focus{from{opacity:.48;translate:0 2px}}
      </style>
  <div role="radiogroup" aria-label="Text alignment"><i></i></div>`;

  class AlignSwitch extends HTMLElement {
    static get observedAttributes() { return ["value"]; }

    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }

    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.dispose?.(); }
    attributeChangedCallback(name, before, after) {
      if (this.isConnected && before !== after && this.ready) this.mount();
    }

    mount() {
      this.dispose?.();
      this.ready = true;
      const host = this;
      const root = this.shadowRoot;
      root.replaceChildren(template.content.cloneNode(true));
      const $ = selector => root.querySelector(selector);
      const attr = (key, fallback) => host.getAttribute(key) ?? fallback;
      const emit = (type, detail) => host.dispatchEvent(new CustomEvent(type, { bubbles:true, composed:true, detail }));

      const group = $('div');
      const values = ['left','center','right'];
      let active = Math.max(0, values.indexOf(attr('value','left')));
      const buttons = values.map((value,index) => {
        const b = document.createElement('button');
        b.setAttribute('role', 'radio');
        b.setAttribute('aria-label', 'Align ' + value);
        const x = 3 + index * 3;
        b.innerHTML = '<svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18M'+ x +' 12h12M3 19h18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
        b.onclick = e => { if (!e.detail || !moved) select(index) };
        b.onkeydown = e => {
          const targets = {ArrowLeft:(index + 2)%3, ArrowRight:(index + 1)%3, Home:0, End:2};
          if (!Object.hasOwn(targets,e.key)) return;
          e.preventDefault();
          select(targets[e.key]);
        };
        group.append(b);
        return b;
      });
      function position(value) {
        $('i').style.transform = 'translateX(' + (100*value) + '%)';
      }
      function select(index, initial=false) {
        const changed = index !== active;
        active = index;
        position(index);
        buttons.forEach((b,i) => {
          b.setAttribute('aria-checked',String(i === index));
          b.tabIndex = i === index ? 0 : -1;
        });
        if (!initial) buttons[index].focus({preventScroll:true});
        if (changed) emit('align-change',{ value:values[index] });
      }
      select(active,true);
      let start, moved, pointer;
      const location = x => Math.min(2, Math.max(0,(x - group.getBoundingClientRect().left - 6) / $('i').getBoundingClientRect().width - .5));
      group.onpointerdown = e => {
        if (!e.isPrimary || e.button !== 0) return;
        moved = false;
        start = e.clientX;
        pointer = e.pointerId;
        e.target.setPointerCapture(pointer);
      };
      group.onpointermove = e => {
        if (e.pointerId !== pointer || Math.abs(start-e.clientX) < 4 && !moved) return;
        moved = true;
        group.classList.add('drag');
        position(location(e.clientX));
      };
      group.onpointerup = group.onpointercancel = e => {
        if (e.pointerId !== pointer) return;
        pointer = null;
        group.classList.remove('drag');
        if (moved) select(e.type === 'pointerup' ? Math.round(location(e.clientX)) : active);
      };
    }
  }
  customElements.define(tag, AlignSwitch);
})();

/*
MIT License

Copyright (c) 2026 Kubai087 and the Kubai Icons contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(() => {
  const tag = 'motion-like-counter';
  if (customElements.get(tag)) return;
  const template = document.createElement('template');
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host { display:inline-block; max-width:100%; vertical-align:middle; color:#1d1e1c; color-scheme:light; font:430 17px/1.32 "Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif; letter-spacing:0; text-align:left; }
    :host([hidden]), [hidden] {display:none!important}
    *, *::before, *::after {box-sizing:border-box}
    button,input {margin:0; font:inherit; letter-spacing:inherit; color:inherit}
    button {border:0; padding:0; background:none; cursor:pointer; touch-action:manipulation; -webkit-tap-highlight-color:transparent; transition:transform .24s cubic-bezier(.22,1.15,.34,1),color .21s,background-color .21s,border-color .21s}
    button:active {transform:scale(.965)}
    button:disabled {cursor:default}
    button:focus-visible {outline:2px solid #3869b8; outline-offset:2px}
    svg {display:block;flex:none}
    button {height:56px;display:flex;align-items:center;gap:12px;background:#fff;border-radius:48px;border:1px solid #777f8c33;padding:0 20px;font-size:18px;font-weight:430;font-variant-numeric:tabular-nums}
    .heart {position:relative}
    svg {fill:transparent;transition:color .16s,fill .16s}
    button:hover svg {color:#fa3766}
    button[aria-pressed=true] {background:#ffe6ef;color:#d81051;border-color:#fecee133}
    button[aria-pressed=true] svg {color:#fa3766;fill:#fa3766}
    i {position:absolute;left:45%;top:45%;height:8px;width:5px;border-radius:2px;opacity:0;pointer-events:none;animation:burst .63s ease-out}
    .count {display:grid;align-items:center;overflow:hidden;line-height:1.25}
    .count span {grid-area:1/1}
    .new {animation:slide .31s cubic-bezier(.15,1,.28,1)}
    .old {animation:fade .22s ease-in forwards}
    @keyframes burst {0% {opacity:0;transform:scale(.15)} 22% {opacity:1} to {opacity:0;transform:translate(var(--x),var(--y)) rotate(245deg) scale(.62)}}
    @keyframes slide {from {opacity:0;transform:translateY(var(--dy))}}
    @keyframes fade {to {opacity:0;transform:translateY(calc(-1 * var(--dy)))}}
    @media(prefers-reduced-motion:reduce){.old{display:none}}
    @media (prefers-reduced-motion:reduce) {
      *,*::before,*::after {animation:none!important; transition:none!important}
    }

        :host{font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-optical-sizing:auto;font-kerning:normal;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility}
        :where(button,input,select,textarea){font-family:inherit;font-variant-numeric:inherit}
        :where(button,[role=button],input):focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        .count{letter-spacing:0}
        @media(hover:hover) and (prefers-reduced-motion:no-preference){
          button:not(:disabled):hover{filter:brightness(1.045)}
          button:not(:disabled):active{filter:brightness(.94)}
        }
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
    .old{animation-duration:.17s}button:active .heart{scale:.93}.heart{transition:scale .21s}
      </style>
  <button type="button" aria-label="Like">
    <span class="heart"><svg viewBox="0 0 24 24" width="23" height="23" fill="transparent" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 20.8L4.206 13.165A4.85 4.85 0 1 1 12 7.66A4.85 4.85 0 1 1 19.794 13.165Z"/></svg></span>
    <span class="count" aria-live="polite"></span>
  </button>`;

  class LikeCounter extends HTMLElement {
    static get observedAttributes() { return ["count","liked"]; }

    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }

    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.dispose?.(); }
    attributeChangedCallback(name, before, after) {
      if (this.isConnected && before !== after && this.ready) this.mount();
    }

    mount() {
      this.dispose?.();
      this.ready = true;
      const host = this;
      const root = this.shadowRoot;
      root.replaceChildren(template.content.cloneNode(true));
      const $ = selector => root.querySelector(selector);
      const attr = (key, fallback) => host.getAttribute(key) ?? fallback;
      const emit = (type, detail) => host.dispatchEvent(new CustomEvent(type, { bubbles:true, composed:true, detail }));

      const button = $('button');
      const icon = $('svg');
      const counter = $('.count');
      let liked = attr('liked','false') !== 'false';
      let count = Math.max(+liked, parseInt(attr('count','23'),10) || 0);
      button.setAttribute('aria-pressed',String(liked));
      counter.textContent = String(count);
      button.onclick = () => {
        liked = !liked;
        button.setAttribute('aria-pressed',String(liked));
        const old = document.createElement('span');
        old.textContent = String(count);
        old.className = 'old';
        old.setAttribute('aria-hidden','true');
        old.onanimationend = () => old.remove();
        const next = document.createElement('span');
        count += liked ? 1 : -1;
        next.textContent = String(count);
        next.className = 'new';
        counter.style.setProperty('--dy',liked ? '100%' : '-100%');
        counter.replaceChildren(next);
        if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
          counter.prepend(old);
          icon.getAnimations().filter(animation=>animation.id==='heart-pop').forEach(animation=>animation.cancel());
          icon.animate([{transform:'scale(.8)'},{transform:'scale(1.18)'},{transform:'scale(.94)'},{transform:'scale(1)'}],{id:'heart-pop',duration:340,easing:'ease-out'});
          if (liked) {
            for (let n=0; n<10; n++) {
              const dot = document.createElement('i');
              const angle = Math.PI*2*n/10;
              dot.style.setProperty('--x', Math.cos(angle)*47 + 'px');
              dot.style.setProperty('--y', Math.sin(angle)*46-6 + 'px');
              dot.style.background = ['#ff3258','#f9ac4c','#f5bd47','#ff94bb'][n%4];
              dot.onanimationend = () => dot.remove();
              $('.heart').append(dot);
            }
          }
        }
        emit('like-change',{ liked, count });
      };
    }
  }
  customElements.define(tag, LikeCounter);
})();

/*
MIT License

Copyright (c) 2026 Kubai087 and the Kubai Icons contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(() => {
  const tag = 'motion-filter-chip';
  if (customElements.get(tag)) return;
  const template = document.createElement('template');
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host { display:inline-block; max-width:100%; vertical-align:middle; color:#1d1e1c; color-scheme:light; font:430 17px/1.32 "Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif; letter-spacing:0; text-align:left; }
    :host([hidden]), [hidden] {display:none!important}
    *, *::before, *::after {box-sizing:border-box}
    button,input {margin:0; font:inherit; letter-spacing:inherit; color:inherit}
    button {border:0; padding:0; background:none; cursor:pointer; touch-action:manipulation; -webkit-tap-highlight-color:transparent; transition:transform .24s cubic-bezier(.22,1.15,.34,1)}
    button:active {transform:scale(.965)}
    button:disabled {cursor:default}
    button:focus-visible {outline:2px solid #3869b8; outline-offset:2px}
    svg {display:block;flex:none}
    :host {position:relative}
    .chip {display:flex;align-items:center;max-width:100%;height:56px;border-radius:99px;background:white;border:1px solid #777f8c33}
    button {display:flex;align-items:center;border-radius:13px}
    .main {padding:0 16px 0 18px;gap:10px;min-width:0;height:100%;font-size:17px}
    .main svg {color:#787883}
    .main span, .panel span {text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
    b {display:grid;place-items:center;min-width:22px;height:22px;padding:0 4px;background:#eeefec;color:#383934;border-radius:20px;font-size:13px;font-weight:480}
    .reset {width:42px;flex:none;color:#747771;height:100%;position:relative;justify-content:center}
    .reset::before {content:"";position:absolute;left:0;width:1px;height:21px;background:#e6e6e8}
    .reset:hover {color:#222426}
    .panel {position:absolute;background:white;padding:6px;width:204px;max-width:80vw;max-height:166px;overflow:auto;top:calc(100% + 9px);left:50%;translate:-50% 0;z-index:2;border-radius:16px;box-shadow:0 4px 12px #1e201b0f;border:1px solid #777f8c33;transform-origin:50% 0;animation:open .25s cubic-bezier(.2,1.2,.35,1)}
    .panel button {width:100%;gap:12px;justify-content:space-between;padding:10px 12px;font-size:15px;font-weight:430;border-radius:10px}
    .panel button:hover {background:#f4f5f2}
    .panel button:focus-visible {outline-offset:-3px}
    .panel i {flex:none;border:1.5px solid #69738233;width:17px;height:17px;border-radius:6px}
    [aria-pressed=true] i {background:#2b2c28;border-color:#2b2c2833}
    [aria-pressed=true] i::after {content:"";display:block;width:6px;height:10px;border:solid #fff;border-width:0 2px 2px 0;transform:translate(4px,1px) rotate(43deg)}
    @keyframes open {from {transform:scale(.93) translateY(-6px);opacity:0}}
    @media (prefers-reduced-motion:reduce) {
      *,*::before,*::after {animation:none!important; transition:none!important}
    }

        :host{font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-optical-sizing:auto;font-kerning:normal;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility}
        :where(button,input,select,textarea){font-family:inherit;font-variant-numeric:inherit}
        :where(button,[role=button],input):focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        .panel{transform-origin:top center}
        @media(hover:hover) and (prefers-reduced-motion:no-preference){
          button:not(:disabled):hover{filter:brightness(1.045)}
          button:not(:disabled):active{filter:brightness(.94)}
        }
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
    .panel i{transition:background-color .17s,border-color .17s}.main svg{transition:color .18s}.main[aria-expanded=true] svg{color:#181b17}
      </style>
  <div class="chip">
    <button class="main" type="button" aria-expanded="false" aria-controls="panel"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3.75 6L20.25 6"/><path d="M7.25 13L16.75 13"/><path d="M10.75 20L13.25 20"/></svg><span></span><b></b></button>
    <button class="reset" type="button" aria-label="Clear filters"><svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-linecap="round" stroke-width="2"/></svg></button>
  </div>
  <div class="panel" id="panel" hidden></div>`;

  class FilterChip extends HTMLElement {
    static get observedAttributes() { return ["label","options","selected"]; }

    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }

    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.dispose?.(); }
    attributeChangedCallback(name, before, after) {
      if (this.isConnected && before !== after && this.ready) this.mount();
    }

    mount() {
      this.dispose?.();
      this.ready = true;
      const host = this;
      const root = this.shadowRoot;
      root.replaceChildren(template.content.cloneNode(true));
      const $ = selector => root.querySelector(selector);
      const attr = (key, fallback) => host.getAttribute(key) ?? fallback;
      const emit = (type, detail) => host.dispatchEvent(new CustomEvent(type, { bubbles:true, composed:true, detail }));

      const split = text => [...new Set(text.split(',').map(x => x.trim()).filter(Boolean))];
      const options = split(attr('options','Photos,Audio,Video,Documents'));
      const selected = new Set(split(attr('selected','Photos,Audio')).filter(item => options.includes(item)));
      const main = $('.main');
      const panel = $('.panel');
      const count = $('b');
      const reset = $('.reset');
      $('.main span').textContent = attr('label','Filter');
      const buttons = options.map(name => {
        const button = document.createElement('button');
        const text = document.createElement('span');
        text.textContent = name;
        button.append(text, document.createElement('i'));
        button.onclick = () => {
          if (selected.has(name)) selected.delete(name);
          else selected.add(name);
          render(true);
        };
        panel.append(button);
        return button;
      });
      function render(notify=false) {
        count.textContent = String(selected.size);
        count.hidden = reset.hidden = selected.size === 0;
        buttons.forEach((button,i) => button.setAttribute('aria-pressed',String(selected.has(options[i]))));
        if (!notify) return;
        if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
          count.animate([{transform:'scale(.8)'},{transform:'scale(1.14)'},{transform:'scale(1)'}],240);
        }
        emit('filter-change',{selected:[...selected],count:selected.size});
      }
      function open(expanded) {
        panel.hidden = !expanded;
        main.setAttribute('aria-expanded',String(expanded));
      }
      main.disabled = !options.length;
      main.onclick = () => open(panel.hidden);
      reset.onclick = () => {
        selected.clear();
        main.focus({preventScroll:true});
        open(false);
        render(true);
      };
      root.onkeydown = e => {
        if (e.key === 'Escape' && !panel.hidden) {
          e.stopPropagation();
          open(false);
          main.focus();
        }
      };
      const outside = e => { if (!e.composedPath().includes(host)) open(false); };
      document.addEventListener('pointerdown', outside, true);
      document.addEventListener('focusin', outside, true);
      host.dispose = () => {
        root.onkeydown = null;
        document.removeEventListener('pointerdown', outside, true);
        document.removeEventListener('focusin', outside, true);
      };
      render();
    }
  }
  customElements.define(tag, FilterChip);
})();

(() => {
  const tag = 'motion-avatar-chip';
  if (customElements.get(tag)) return;
  const template = document.createElement('template');
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host { display:inline-block; max-width:100%; vertical-align:middle; color:#1d1e1c; color-scheme:light; font:430 17px/1.32 "Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif; letter-spacing:0; text-align:left; }
    :host([hidden]), [hidden] {display:none!important}
    *, *::before, *::after {box-sizing:border-box}
    button,input {margin:0; font:inherit; letter-spacing:inherit; color:inherit}
    button {border:0; padding:0; background:none; cursor:pointer; touch-action:manipulation; -webkit-tap-highlight-color:transparent; transition:transform .24s cubic-bezier(.22,1.15,.34,1)}
    button:active {transform:scale(.965)}
    button:disabled {cursor:default}
    button:focus-visible {outline:2px solid #3869b8; outline-offset:2px}
    svg {display:block;flex:none}
    button {max-width:100%;height:56px;border-radius:40px;background:#fff;display:flex;align-items:center;gap:0;border:1px solid #777f8c33;padding:0 16px;font-size:17px;font-weight:430}
    .body {display:grid;grid-template-columns:1fr;transition:grid-template-columns .34s cubic-bezier(.25,1,.2,1),opacity .2s,transform .31s;transform-origin:left}
    .inner {display:flex;align-items:center;overflow:hidden;min-width:0;gap:10px}
    .avatar {overflow:hidden;position:relative;border-radius:50%;width:36px;height:36px;flex:none}
    img {position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
    .name {padding-right:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:175px}
    .icon {color:#777a74;transition:transform .35s cubic-bezier(.18,1.35,.4,1),color .2s}
    button:hover .icon {color:#e94d60}
    button.add .body {grid-template-columns:0fr;opacity:0;transform:translateX(-7px) scale(.89)}
    .add .icon, .add:hover .icon {transform:rotate(135deg);color:#252722}
    @media (prefers-reduced-motion:reduce) {
      *,*::before,*::after {animation:none!important; transition:none!important}
    }

        :host{font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-optical-sizing:auto;font-kerning:normal;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility}
        :where(button,input,select,textarea){font-family:inherit;font-variant-numeric:inherit}
        :where(button,[role=button],input):focus-visible{outline:2px solid #3869b8;outline-offset:3px}

        @media(hover:hover) and (prefers-reduced-motion:no-preference){
          button:not(:disabled):hover{filter:brightness(1.045)}
          button:not(:disabled):active{filter:brightness(.94)}
        }
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
    .avatar{transition:scale .25s ease-out}button.add .avatar{scale:.8}.name{transition:translate .32s,opacity .19s}.add .name{translate:-6px 0;opacity:0}
      </style>
  <button type="button">
    <span class="body"><span class="inner">
      <span class="avatar">
        <img alt="" draggable="false" src="/mose/media/pearl.webp">
      </span><span class="name"></span>
    </span></span>
    <svg class="icon" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-linecap="round" stroke-width="2"/></svg>
  </button>`;

  class AvatarChip extends HTMLElement {
    static get observedAttributes() { return ["name","src","removed"]; }

    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }

    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.dispose?.(); }
    attributeChangedCallback(name, before, after) {
      if (this.isConnected && before !== after && this.ready) this.mount();
    }

    mount() {
      this.dispose?.();
      this.ready = true;
      const host = this;
      const root = this.shadowRoot;
      root.replaceChildren(template.content.cloneNode(true));
      const $ = selector => root.querySelector(selector);
      const attr = (key, fallback) => host.getAttribute(key) ?? fallback;
      const emit = (type, detail) => host.dispatchEvent(new CustomEvent(type, { bubbles:true, composed:true, detail }));

      const name = attr('name','Ella M.');
      const src = attr('src','');
      const button = $('button');
      let removed = attr('removed','false') !== 'false';
      $('.name').textContent = name;
      if (src) {
        const img = new Image();
        img.alt = '';
        img.onerror = () => img.remove();
        img.src = src;
        $('.avatar').append(img);
      }
      function update() {
        button.classList.toggle('add',removed);
        button.title = (removed ? 'Add ' : 'Remove ') + name;
        button.setAttribute('aria-label',button.title);
      }
      button.onclick = () => {
        removed = !removed;
        update();
        emit('member-change',{name, removed});
      };
      update();
    }
  }
  customElements.define(tag, AvatarChip);
})();

(() => {
  const tag = 'motion-live-status';
  if (customElements.get(tag)) return;
  const template = document.createElement('template');
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host { display:inline-block; max-width:100%; vertical-align:middle; color:#1d1e1c; color-scheme:light; font:430 17px/1.32 "Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif; letter-spacing:0; text-align:left; }
    :host([hidden]), [hidden] {display:none!important}
    *, *::before, *::after {box-sizing:border-box}
    button,input {margin:0; font:inherit; letter-spacing:inherit; color:inherit}
    button {border:0; padding:0; background:none; cursor:pointer; touch-action:manipulation; -webkit-tap-highlight-color:transparent; transition:transform .24s cubic-bezier(.22,1.15,.34,1)}
    button:active {transform:scale(.965)}
    button:disabled {cursor:default}
    button:focus-visible {outline:2px solid #3869b8; outline-offset:2px}
    svg {display:block;flex:none}
    button {height:56px;background:var(--bg);color:var(--ink);padding:0 22px;display:flex;gap:12px;justify-content:center;align-items:center;font-size:17px;border-radius:36px;min-width:126px;transition:background .25s,color .25s,transform .2s}
    i {position:relative;width:9px;height:9px;background:var(--dot);border-radius:50%}
    .breathe i::after {content:"";position:absolute;inset:0;background:var(--dot);border-radius:50%;animation:pulse 1.8s ease-out infinite}
    span span {display:inline-block;animation:in .32s cubic-bezier(.19,1.22,.33,1) backwards}
    @keyframes pulse {from {transform:scale(.9);opacity:.6} 75%,100% {transform:scale(2.3);opacity:0}}
    @keyframes in {from {opacity:0;transform:translateY(4px)}}
    @media (prefers-reduced-motion:reduce) {
      *,*::before,*::after {animation:none!important; transition:none!important}
    }

        :host{font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-optical-sizing:auto;font-kerning:normal;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility}
        :where(button,input,select,textarea){font-family:inherit;font-variant-numeric:inherit}
        :where(button,[role=button],input):focus-visible{outline:2px solid #3869b8;outline-offset:3px}

        @media(hover:hover) and (prefers-reduced-motion:no-preference){
          button:not(:disabled):hover{filter:brightness(1.045)}
          button:not(:disabled):active{filter:brightness(.94)}
        }
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
      </style>
  <button type="button"><i></i><span aria-live="polite"></span></button>`;

  class LiveStatus extends HTMLElement {
    static get observedAttributes() { return ["value","pulse"]; }

    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }

    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.dispose?.(); }
    attributeChangedCallback(name, before, after) {
      if (this.isConnected && before !== after && this.ready) this.mount();
    }

    mount() {
      this.dispose?.();
      this.ready = true;
      const host = this;
      const root = this.shadowRoot;
      root.replaceChildren(template.content.cloneNode(true));
      const $ = selector => root.querySelector(selector);
      const attr = (key, fallback) => host.getAttribute(key) ?? fallback;
      const emit = (type, detail) => host.dispatchEvent(new CustomEvent(type, { bubbles:true, composed:true, detail }));

      const states = [
        ['online','Online','#e3f4e8','#226444','#2c9962'],
        ['away','Away','#fff2d7','#914c06','#eb9d1a'],
        ['busy','Busy','#ffebed','#b1294d','#ef4568'],
        ['offline','Offline','#eeeFEB','#575960','#8b8d97']
      ];
      const button = $('button');
      const pulse = attr('pulse','true') !== 'false';
      let index = Math.max(0,states.findIndex(([id]) => id === attr('value','online')));
      function render() {
        const [value,label,bg,ink,dot] = states[index];
        button.style.cssText = '--bg:'+bg+';--ink:'+ink+';--dot:'+dot;
        button.classList.toggle('breathe',pulse && value !== 'offline');
        const text = document.createElement('span');
        text.textContent = label;
        button.setAttribute('aria-label',label + '. Switch status');
        $('span').replaceChildren(text);
        return {value,label};
      }
      button.onclick = () => {
        index = (index + 1) % states.length;
        emit('presence-change',render());
      };
      render();
    }
  }
  customElements.define(tag, LiveStatus);
})();

/*
MIT License

Copyright (c) 2026 Kubai087 and the Kubai Icons contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(() => {
  const tag = 'motion-search-field';
  if (customElements.get(tag)) return;
  const template = document.createElement('template');
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host { display:inline-block; max-width:100%; vertical-align:middle; color:#1d1e1c; color-scheme:light; font:430 17px/1.32 "Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif; letter-spacing:0; text-align:left; }
    :host([hidden]), [hidden] {display:none!important}
    *, *::before, *::after {box-sizing:border-box}
    button,input {margin:0; font:inherit; letter-spacing:inherit; color:inherit}
    button {border:0; padding:0; background:none; cursor:pointer; touch-action:manipulation; -webkit-tap-highlight-color:transparent; transition:transform .24s cubic-bezier(.22,1.15,.34,1)}
    button:active {transform:scale(.965)}
    button:disabled {cursor:default}
    button:focus-visible {outline:2px solid #3869b8; outline-offset:2px}
    svg {display:block;flex:none}
    :host {width:340px}
    form {box-sizing:border-box;width:158px;max-width:100%;height:56px;margin:0 auto;display:flex;align-items:center;gap:4px;border-radius:40px;padding:8px 10px 8px 18px;background:var(--control-surface,#eaebe8);transition:width .42s cubic-bezier(.17,1.2,.32,1),background .3s,box-shadow .3s}
    form:focus-within,form.filled {width:100%;background:#f5f5f3;box-shadow:inset 0 0 0 1px #777f8c33}
    :host(:not([data-mk-pointer])) form:focus-within {box-shadow:inset 0 0 0 1px #83a09133,0 0 0 3px #738d7f33}
    input {min-width:0;flex:1;outline:0;border:0;padding:0;background:transparent;line-height:40px;color:#25252a;font-weight:450;appearance:none}
    input::-webkit-search-cancel-button {display:none}
    input::placeholder {color:#777780}
    button {flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:50%;color:#4e5056}
    .go {background:#fff;box-shadow:0 1px 2px #1e211a0a}
    .clear {height:34px;width:32px;color:#787882}
    .tick,.sent .glass {display:none}
    .sent .tick {display:block;animation:pop .3s cubic-bezier(.19,1.21,.35,1);color:#149e60}
    @keyframes pop {from {transform:scale(.4);opacity:0}}
    @media (prefers-reduced-motion:reduce) {
      *,*::before,*::after {animation:none!important; transition:none!important}
    }

        :host{font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-optical-sizing:auto;font-kerning:normal;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility}
        :where(button,input,select,textarea){font-family:inherit;font-variant-numeric:inherit}
        :where(button,[role=button],input):focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        input::placeholder{color:var(--control-muted,#62655f)}
        @media(hover:hover) and (prefers-reduced-motion:no-preference){
          button:not(:disabled):hover{filter:brightness(1.045)}
          button:not(:disabled):active{filter:brightness(.94)}
        }
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
      </style>
  <form role="search">
    <input type="search" autocomplete="off" enterkeyhint="search">
    <button type="button" class="clear" aria-label="Clear search" hidden><svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-linecap="round" stroke-width="2.4"/></svg></button>
    <button class="go" type="submit" aria-label="Search">
      <svg class="glass" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3.75 10A6.25 6.25 0 1 1 16.25 10A6.25 6.25 0 1 1 3.75 10Z"/><path d="M14.419 14.419L20.25 20.25"/></svg>
      <svg class="tick" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3.75 11.788L9.543 17.58L20.25 5.82"/></svg>
    </button>
  </form>`;

  class SearchField extends HTMLElement {
    static get observedAttributes() { return ["placeholder","value"]; }

    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }

    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.dispose?.(); }
    attributeChangedCallback(name, before, after) {
      if (this.isConnected && before !== after && this.ready) this.mount();
    }

    mount() {
      this.dispose?.();
      this.ready = true;
      const host = this;
      const root = this.shadowRoot;
      root.replaceChildren(template.content.cloneNode(true));
      const $ = selector => root.querySelector(selector);
      const attr = (key, fallback) => host.getAttribute(key) ?? fallback;
      const emit = (type, detail) => host.dispatchEvent(new CustomEvent(type, { bubbles:true, composed:true, detail }));

      const input = $('input');
      const form = $('form');
      input.placeholder = attr('placeholder','Search');
      input.setAttribute('aria-label',input.placeholder || 'Search');
      input.value = attr('value','');
      let timer;
      function update() {
        form.classList.toggle('filled',!!input.value);
        $('.clear').hidden = !input.value;
        form.classList.remove('sent');
      }
      function changed() {
        update();
        emit('query-change',{query:input.value});
      }
      function clear() {
        input.value = '';
        input.focus();
        changed();
      }
      input.oninput = changed;
      $('.clear').onclick = clear;
      form.onkeydown = e => {
        if (e.key !== 'Escape' || e.isComposing) return;
        e.preventDefault();
        e.stopPropagation();
        if (input.value) clear();
        else root.activeElement?.blur();
      };
      form.onsubmit = e => {
        e.preventDefault();
        input.focus();
        const query = input.value.trim();
        if (!query) return;
        clearTimeout(timer);
        form.classList.add('sent');
        timer = setTimeout(() => form.classList.remove('sent'),850);
        emit('query-submit',{query});
      };
      host.dispose = () => clearTimeout(timer);
      update();
    }
  }
  customElements.define(tag, SearchField);
})();

/*
MIT License

Copyright (c) 2026 Kubai087 and the Kubai Icons contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(() => {
  const tag = 'motion-upload-button';
  if (customElements.get(tag)) return;
  const template = document.createElement('template');
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host { display:inline-block; max-width:100%; vertical-align:middle; color:#1d1e1c; color-scheme:light; font:430 17px/1.32 "Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif; letter-spacing:0; text-align:left; }
    :host([hidden]), [hidden] {display:none!important}
    *, *::before, *::after {box-sizing:border-box}
    button,input {margin:0; font:inherit; letter-spacing:inherit; color:inherit}
    button {border:0; padding:0; background:none; cursor:pointer; touch-action:manipulation; -webkit-tap-highlight-color:transparent; transition:transform .24s cubic-bezier(.22,1.15,.34,1)}
    button:active {transform:scale(.965)}
    button:disabled {cursor:default}
    button:focus-visible {outline:2px solid #3869b8; outline-offset:2px}
    svg {display:block;flex:none}
    .box {display:flex;align-items:center;background:var(--control-surface,#fafbf8);max-width:100%;height:56px;border-radius:40px;border:1.5px dashed color-mix(in srgb, var(--control-edge,#a7aaa2) 20%, transparent);color:#4a4b50;transition:color .2s,background .2s,border-color .2s}
    button {display:flex;align-items:center;border-radius:15px}
    .main {height:100%;gap:12px;padding:0 22px;font-size:17px;min-width:0}
    .clear {width:42px;height:100%;justify-content:center;flex:none}
    .label {white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:182px}
    .arrow {transition:transform .27s cubic-bezier(.2,1.15,.35,1)}
    .box:hover .arrow {transform:translateY(-3px)}
    .box:hover{background:white;color:#242721;border-color:#595d5333}
    .selected,.selected:hover{background:#ebf5ed;color:#226040;border-color:#c3e3cb33}
    .selected {border-style:solid;border-width:1px}
    .selected .main {padding-right:0}
    .selected .cloud,.tick {display:none}
    .selected .tick {display:block;animation:pop .34s cubic-bezier(.16,1.22,.3,1)}
    @keyframes pop {from {opacity:0;transform:scale(.5) rotate(-25deg)}}
    @media (prefers-reduced-motion:reduce) {
      *,*::before,*::after {animation:none!important; transition:none!important}
    }

        :host{font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-optical-sizing:auto;font-kerning:normal;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility}
        :where(button,input,select,textarea){font-family:inherit;font-variant-numeric:inherit}
        :where(button,[role=button],input):focus-visible{outline:2px solid #3869b8;outline-offset:3px}

        @media(hover:hover) and (prefers-reduced-motion:no-preference){
          button:not(:disabled):hover{filter:brightness(1.045)}
          button:not(:disabled):active{filter:brightness(.94)}
        }
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
      </style>
  <div class="box">
    <input type="file" hidden>
    <button type="button" class="main">
      <svg class="cloud" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3.75 14.25V17.25A3 3 0 0 0 6.75 20.25H17.25A3 3 0 0 0 20.25 17.25V14.25"/><path class="arrow" d="M12 15.6L12 3.75"/><path class="arrow" d="M7 8.75L12 3.75L17 8.75"/></svg>
      <svg class="tick" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12L11 15.5L17 9" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span class="label"></span>
    </button>
    <button type="button" class="clear" aria-label="Clear files" hidden><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-linecap="round" stroke-width="2"/></svg></button>
  </div>`;

  class UploadButton extends HTMLElement {
    static get observedAttributes() { return ["label","accept","multiple"]; }

    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }

    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.dispose?.(); }
    attributeChangedCallback(name, before, after) {
      if (this.isConnected && before !== after && this.ready) this.mount();
    }

    mount() {
      this.dispose?.();
      this.ready = true;
      const host = this;
      const root = this.shadowRoot;
      root.replaceChildren(template.content.cloneNode(true));
      const $ = selector => root.querySelector(selector);
      const attr = (key, fallback) => host.getAttribute(key) ?? fallback;
      const emit = (type, detail) => host.dispatchEvent(new CustomEvent(type, { bubbles:true, composed:true, detail }));

      const input = $('input');
      const main = $('.main');
      const clear = $('.clear');
      input.accept = attr('accept','');
      input.multiple = attr('multiple','true') !== 'false';
      function render(files) {
        const label = files.length > 1 ? files.length + ' files' : files[0]?.name;
        const field=$('.label');
        const previous=field.textContent;
        field.textContent = label || attr('label','Upload');
        if(previous && previous!==field.textContent && !matchMedia('(prefers-reduced-motion:reduce)').matches){
          field.getAnimations().forEach(a=>a.cancel());
          field.animate([{opacity:.25,translate:'0 4px'},{opacity:1,translate:'none'}],{duration:230,easing:'ease-out'});
        }
        $('.box').classList.toggle('selected',!!label);
        clear.hidden = !label;
        main.title = files.map(file => file.name).join(', ') || attr('label','Upload');
      }
      main.onclick = () => input.click();
      input.onchange = () => {
        const files = Array.from(input.files);
        if (!files.length) return;
        render(files);
        input.value = '';
        emit('file-select',{files});
      };
      clear.onclick = () => {
        render([]);
        main.focus();
        emit('file-clear',{files:[]});
      };
      render([]);
    }
  }
  customElements.define(tag, UploadButton);
})();

(() => {
  const tag = 'motion-code-boxes';
  if (customElements.get(tag)) return;

  class CodeBoxesControl extends HTMLElement {
    static observedAttributes = ["length"];
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.release?.(); }
    attributeChangedCallback(_,previous,next) {
      if (this.isConnected && previous!==next) this.mount();
    }
    mount() {
      this.release?.();
      const root=this.shadowRoot;
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(356px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
        *{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit}
        button{border:0;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:scale .24s cubic-bezier(.17,.84,.32,1.15),transform .28s cubic-bezier(.2,1.14,.4,1),color .17s,background-color .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:active:not(:disabled){scale:.965;transition-duration:.085s}button:disabled{opacity:.45;cursor:default}
        :focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        svg{display:block;flex:none}
        b{font-weight:480}
        strong{font-weight:480;letter-spacing:0}
        [hidden]{display:none!important}
        .wrap{display:grid;place-items:center}
        .row{display:flex;align-items:center;gap:10px}
        .between{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .paper{background:#fff;border:1px solid #777f8c33;box-shadow:0 2px 3px #191d1604;border-radius:21px;padding:22px}
        .sub{font-size:12px;letter-spacing:0;font-weight:430;color:#72746f}
        @keyframes lift{from{opacity:.12;transform:translateY(4px) scale(.985)}to{opacity:1;transform:none}}

        section{position:relative;display:flex;gap:6px;margin-top:18px}
        i{flex:1;height:52px;border-radius:11px;background:#f5f5f3;font-style:normal;font-size:21px;transition:.2s}
        section:focus-within .current{background:#e6ebf2}
        .full{background:#e9f1ec;color:#24563b;animation:lift .22s cubic-bezier(.22,.73,.28,1)}
        input{position:absolute;width:100%;height:100%;opacity:0;cursor:text;font-size:18px}
        output{font-size:12px;color:#737670}
        i{font-weight:430}:host(:not([data-mk-pointer])) section:focus-within .current{box-shadow:inset 0 0 0 1.5px #42464033}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="paper"><div class="between"><strong>Verification code</strong><output></output></div><section><input type="text" inputmode="numeric" autocomplete="one-time-code" aria-label="Verification code"></section></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('code-complete',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      // Replace interrupted labels in place so rapid input never queues text animations.
      const fadeLabel=(element,next,direction=1)=>{
        const text=String(next);
        if(element.textContent===text)return;
        const prior=element.textContent;
        element.textContent=text;
        if(!prior||reduced)return;
        element.getAnimations().filter(a=>a.id==='label-step').forEach(a=>a.cancel());
        element.animate([{opacity:.55,translate:'0 '+(direction*3)+'px'},{opacity:1,translate:'0 0'}],{
          id:'label-step',duration:185,easing:'cubic-bezier(.2,.78,.23,1)'
        });
      };
      const cleanup=[];
      this.release=()=>cleanup.splice(0).forEach(fn=>fn());
      const n=Math.round(num('length',6,4,8)),f=$('input');
      for(let i=0;i<n;i++){
       const el=document.createElement('i');el.className='wrap';$('section').append(el);
      }
      let last='';
      function update(){
       const code=f.value.replace(/\D/g,'').slice(0,n);
       if(f.value!==code)f.value=code;
       $$('i').forEach((el,i)=>{
        el.textContent=code[i]||'';
        el.classList.toggle('current',i===Math.min(f.selectionStart,n-1));
        el.classList.toggle('full',!!code[i]);
       });
       fadeLabel($('output'),code.length+' / '+n,code.length<last.length?-1:1);
       const done=code.length===n&&last!==code;last=code;
       if(done)emit({code});
      }
      f.oninput=f.onkeyup=f.onselect=update;
      f.onclick=e=>{
       const pos=Math.max(0,Math.floor(e.offsetX*n/f.clientWidth));
       f.setSelectionRange(pos,pos);update();
      };
      update();
    }
  }
  customElements.define(tag,CodeBoxesControl);
})();

(() => {
  const tag = 'motion-color-pour'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host{display:inline-block;vertical-align:middle;max-width:100%;width:342px;container-type:inline-size;color-scheme:light}
    :host([hidden]){display:none!important}
    *{box-sizing:border-box}
    section{background:white;color:#14161b;padding:3.2cqw;border-radius:7.4cqw;border:1px solid #777f8c33;
      font:430 clamp(12px,4cqw,16px)/1.3 "Inter Tight",system-ui,sans-serif;font-feature-settings:"ss01","cv11","tnum";letter-spacing:0;
      -webkit-tap-highlight-color:transparent;-webkit-font-smoothing:antialiased}
    main{position:relative;height:53cqw;display:flex;gap:.87cqw;cursor:ew-resize;touch-action:pan-y;user-select:none;-webkit-user-select:none}
    main div{border-radius:2.6cqw;display:grid;place-items:center;min-width:10cqw;flex-basis:0;background:var(--bg);box-shadow:inset 0 0 9.2px white;transition:flex-grow .24s cubic-bezier(.2,.83,.24,1)}
    main div:first-child{border-top-left-radius:4.4cqw;border-bottom-left-radius:4.4cqw}
    main div:last-child{border-top-right-radius:4.4cqw;border-bottom-right-radius:4.4cqw}
    main div:nth-child(2){flex:4 0 0;min-width:45cqw;display:flex;align-items:center;justify-content:center;font-weight:400;font-size:clamp(10px,3.51cqw,12px);letter-spacing:0}
    main span{font-size:10px;opacity:.65}
    output{opacity:.78}
    main.drag div,main:active div,section:has(input:active) main div{transition:none}
    button,input{appearance:none;-webkit-appearance:none;border:0;cursor:pointer;color:inherit;margin:0;padding:0;touch-action:manipulation}
    button{position:relative;opacity:.35;background:transparent;display:grid;place-items:center;width:24px;aspect-ratio:1;border-radius:50%;transition:background .19s,scale .18s,opacity .16s}
    button:after{content:"";position:absolute;inset:-8px}
    button:hover,button:focus-visible,button.copied{opacity:1;background:#ffffff47}
    button:active{scale:.89}
    button:focus-visible,input:focus-visible{outline:2px solid #3869b8;outline-offset:2px}
    svg{width:12px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
    svg>*{transition:opacity .18s,transform .22s;transform-origin:center}
    path{opacity:0;transform:scale(.4)}
    .copied g{opacity:0;transform:scale(.5)}
    .copied path{opacity:1;transform:scale(1)}
    footer{display:flex;align-items:center;gap:4cqw;padding:4.2cqw 1cqw 1cqw}
    input[type=color]{width:10.5cqw;height:10.5cqw;flex:none;border:1px solid #777f8c33;padding:2px;background:white;border-radius:50%}
    input[type=color]::-webkit-color-swatch-wrapper{padding:0}
    input[type=color]::-webkit-color-swatch{border:none;border-radius:50%;box-shadow:inset 0 0 9.2px white}
    input[type=color]::-moz-color-swatch{border:none;border-radius:50%;box-shadow:inset 0 0 9.2px white}
    input[type=range]{min-width:0;flex:1;width:100%;height:12cqw;background:none;touch-action:pan-y;cursor:ew-resize}
    input::-webkit-slider-runnable-track{height:3.6cqw;border-radius:8cqw;background:var(--track);box-shadow:inset 0 0 0 1px #777f8c33}
    input::-moz-range-track{height:3.6cqw;border-radius:8cqw;background:var(--track);box-shadow:inset 0 0 0 1px #777f8c33}
    input::-webkit-slider-thumb{appearance:none;width:7cqw;height:7cqw;border-radius:50%;background:var(--mix);margin-top:-1.7cqw;border:3px solid #fff3;box-shadow:0 0 0 1px #777f8c33,0 1px 3px #10101024;transition:scale .2s}
    input::-moz-range-thumb{box-sizing:border-box;width:7cqw;height:7cqw;border-radius:50%;background:var(--mix);border:3px solid #fff3;box-shadow:0 0 0 1px #777f8c33,0 1px 3px #10101024;transition:scale .2s}
    input:active::-webkit-slider-thumb{scale:1.14}
    input:active::-moz-range-thumb{scale:1.14}
    @media(prefers-reduced-motion:reduce){*{transition:none!important}}
  </style>
  <section>
    <main>
      <div><span></span></div>
      <div><output></output><button type="button" aria-label="Copy hex" title="Copy hex">
        <svg viewBox="0 0 24 24" aria-hidden="true"><g><rect x="3.8" y="8.6" width="11.6" height="11.6" rx="3"/><polyline points="9,5 10,3.8 17.3,3.8 19,4.4 20.2,6.4 20.2,14 19,15"/></g><path d="m5.5 12 4.5 4.5 9-9"/></svg>
      </button></div>
      <div><span></span></div>
    </main>
    <footer><input type="color" aria-label="Color 1" value="#ff6250"><input type="range" aria-label="Mix" min="0" max="100"><input type="color" aria-label="Color 2" value="#ffe377"></footer>
  </section>`

  function contrast(hex) {
    const [r,g,b] = [1,3,5].map(start => {
      const s = parseInt(hex.slice(start, start+2), 16)/255
      return s <= .04045 ? s/12.92 : ((s+.055)/1.055)**2.4
    })
    return .2126*r+.7152*g+.0722*b > .18 ? '#101010' : '#fff'
  }
  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['ratio']
    connectedCallback() {
      if (this.shadowRoot) return
      const root = this.attachShadow({mode:'open'})
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
      root.append(template.content.cloneNode(true))
      const main = root.querySelector('main')
      const [left,mix,right] = main.querySelectorAll('div')
      const [first,range,last] = root.querySelectorAll('input')
      const output = root.querySelector('output')
      const copy = root.querySelector('button')
      let drag
      const reset = () => {
        clearTimeout(this.delay)
        copy.classList.remove('copied')
        copy.setAttribute('aria-label','Copy hex')
      }
      const draw = notify => {
        const colors = [first.value,last.value]
        const ratio = +range.value
        const channels = [1,3,5].map(i => Math.round(colors.reduce((sum,s,j) =>
          sum+parseInt(s.slice(i,i+2),16)*(j ? ratio : 100-ratio),0)/100))
        const hex = '#'+channels.map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase()
        reset()
        output.textContent = hex
        ;[left,mix,right].forEach((box,i) => {
          const color = [colors[0],hex,colors[1]][i]
          box.style.backgroundColor = color
          box.style.color = contrast(color)
          if (i===1) return
          const part = i ? ratio : 100-ratio
          box.style.flexGrow = .87+part/66
          box.firstChild.textContent = part+'%'
        })
        range.style.setProperty('--track','linear-gradient(90deg,'+colors.join(',')+')')
        range.style.setProperty('--mix',hex)
        if (notify) this.dispatchEvent(new CustomEvent('mix-change',{
          bubbles:true,composed:true,detail:{colors,ratio,hex}
        }))
      }
      this.readRatio = () => {
        const raw = this.getAttribute('ratio')?.trim()
        range.value = raw && Number.isFinite(+raw) ? +raw : 38
        draw(false)
      }
      this.readRatio()
      root.addEventListener('input', e => { if (e.target.matches('input')) draw(true) })
      main.onpointerdown = e => {
        if (!e.isPrimary || e.button !== 0 || e.target.closest('button')) return
        main.setPointerCapture(e.pointerId)
        drag = {id:e.pointerId,x:e.clientX,n:+range.value,width:main.getBoundingClientRect().width}
        main.classList.add('drag')
      }
      main.onpointermove = e => {
        if (drag?.id !== e.pointerId) return
        const prev = range.value
        range.value = drag.n+(e.clientX-drag.x)*135/drag.width
        if (range.value !== prev) draw(true)
      }
      main.onlostpointercapture = main.onpointerup = main.onpointercancel = () => {
        drag = null
        main.classList.remove('drag')
      }
      copy.onclick = async () => {
        const code = output.textContent
        let done = false
        try { await navigator.clipboard.writeText(code); done = true }
        catch {
          const text = document.createElement('textarea')
          text.style = 'position:fixed;left:0;top:0;opacity:0'
          text.value = code
          root.append(text)
          text.select()
          try { done = document.execCommand('copy') } catch {}
          text.remove()
          copy.focus({preventScroll:true})
        }
        if (code !== output.textContent || !this.isConnected) return
        if (!done) { window.prompt('Copy hex',code); return }
        reset()
        copy.classList.add('copied')
        copy.setAttribute('aria-label','Copied '+code)
        this.delay = setTimeout(reset,1250)
      }
    }
    disconnectedCallback() { clearTimeout(this.delay); this.shadowRoot?.querySelector('button').classList.remove('copied') }
    attributeChangedCallback() { this.readRatio?.() }
  })
})();

(() => {
  const tag = 'motion-comet-rating';
  if (customElements.get(tag)) return;

  class CometRatingControl extends HTMLElement {
    static observedAttributes = ["rating"];
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.release?.(); }
    attributeChangedCallback(_,previous,next) {
      if (this.isConnected && previous!==next) this.mount();
    }
    mount() {
      this.release?.();
      const root=this.shadowRoot;
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(312px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
        *{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit}
        button{border:0;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:scale .24s cubic-bezier(.17,.84,.32,1.15),transform .28s cubic-bezier(.2,1.14,.4,1),color .17s,background-color .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:active:not(:disabled){scale:.965;transition-duration:.085s}button:disabled{opacity:.45;cursor:default}
        :focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        svg{display:block;flex:none}
        b{font-weight:480}
        strong{font-weight:480;letter-spacing:0}
        [hidden]{display:none!important}
        .wrap{display:grid;place-items:center}
        .row{display:flex;align-items:center;gap:10px}
        .between{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .paper{background:#fff;border:1px solid #777f8c33;box-shadow:0 2px 3px #191d1604;border-radius:21px;padding:22px}
        .sub{font-size:12px;letter-spacing:0;font-weight:430;color:#72746f}
        @keyframes lift{from{opacity:.12;transform:translateY(4px) scale(.985)}to{opacity:1;transform:none}}

        .paper{color:#20211f;background:#fff;border:1px solid #777f8c33}
        output{color:#74776f;font-size:13px}
        nav{display:flex;margin:18px -6px 0}
        button{flex:1;height:46px;color:#e9e9e5}
        svg{width:75%;height:auto;stroke-width:1.4;fill:currentColor;transition:.2s}
        .on{color:#ffe81c}
        .on svg{stroke:#ffe81c}
        button:hover svg{transform:rotate(7deg) scale(1.07)}
        svg{width:68%;stroke-width:1.25}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="paper"><div class="between"><strong>Rate this track</strong><output></output></div><nav><button><svg data-icon="Star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.1 6.6 7.2 1-5.2 5 1.3 7.1L12 18.3l-6.4 3.4 1.3-7.1-5.2-5 7.2-1Z"/></svg></button><button><svg data-icon="Star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.1 6.6 7.2 1-5.2 5 1.3 7.1L12 18.3l-6.4 3.4 1.3-7.1-5.2-5 7.2-1Z"/></svg></button><button><svg data-icon="Star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.1 6.6 7.2 1-5.2 5 1.3 7.1L12 18.3l-6.4 3.4 1.3-7.1-5.2-5 7.2-1Z"/></svg></button><button><svg data-icon="Star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.1 6.6 7.2 1-5.2 5 1.3 7.1L12 18.3l-6.4 3.4 1.3-7.1-5.2-5 7.2-1Z"/></svg></button><button><svg data-icon="Star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.1 6.6 7.2 1-5.2 5 1.3 7.1L12 18.3l-6.4 3.4 1.3-7.1-5.2-5 7.2-1Z"/></svg></button></nav></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('rating-change',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      // Replace interrupted labels in place so rapid input never queues text animations.
      const fadeLabel=(element,next,direction=1)=>{
        const text=String(next);
        if(element.textContent===text)return;
        const prior=element.textContent;
        element.textContent=text;
        if(!prior||reduced)return;
        element.getAnimations().filter(a=>a.id==='label-step').forEach(a=>a.cancel());
        element.animate([{opacity:.55,translate:'0 '+(direction*3)+'px'},{opacity:1,translate:'0 0'}],{
          id:'label-step',duration:185,easing:'cubic-bezier(.2,.78,.23,1)'
        });
      };
      const cleanup=[];
      this.release=()=>cleanup.splice(0).forEach(fn=>fn());
      let rating=Math.round(num('rating',4,0,5));
      const items=$$('button');
      function paint(n){
       fadeLabel($('output'),['Unrated','Poor','Fair','Good','Great','Loved it'][n]);
       items.forEach((b,i)=>{
        b.classList.toggle('on',i<n);
        b.setAttribute('aria-pressed',rating===i+1);
       });
      }
      items.forEach((b,i)=>{
       b.setAttribute('aria-label',(i+1)+' / 5');
       b.onpointerenter=()=>paint(i+1);
       b.onclick=()=>{
        rating=i+1;paint(rating);
        if(!reduced)items.slice(0,rating).forEach((a,j)=>a.animate([{transform:'none'},{transform:'translateY(-7px) rotate(-9deg)'},{transform:'none'}],{duration:330,delay:j*48}));
        emit({rating});
       };
       b.onkeydown=e=>{
        const dir={ArrowLeft:-1,ArrowRight:1}[e.key];
        if(dir){e.preventDefault();const item=items[Math.max(0,Math.min(4,i+dir))];item.focus();item.click()}
       };
      });
      $('nav').onpointerleave=()=>paint(rating);
      paint(rating);
    }
  }
  customElements.define(tag,CometRatingControl);
})();

(() => {
  const tag = 'motion-gel-switch';
  if (customElements.get(tag)) return;

  class GelSwitchControl extends HTMLElement {
    static observedAttributes = ["night"];
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.release?.(); }
    attributeChangedCallback(_,previous,next) {
      if (this.isConnected && previous!==next) this.mount();
    }
    mount() {
      this.release?.();
      const root=this.shadowRoot;
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(180px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
        *{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit}
        button{border:0;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:scale .24s cubic-bezier(.17,.84,.32,1.15),transform .28s cubic-bezier(.2,1.14,.4,1),color .17s,background-color .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:active:not(:disabled){scale:.965;transition-duration:.085s}button:disabled{opacity:.45;cursor:default}
        :focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        svg{display:block;flex:none}
        .wrap{display:grid;place-items:center}
        button{position:relative;isolation:isolate;width:100%;aspect-ratio:2;overflow:hidden;background:#333;border-radius:100px}
        button:before,button:after{content:"";position:absolute;inset:0;background-size:cover;background-position:center;transition:opacity .56s ease,transform .78s cubic-bezier(.2,.72,.24,1)}
        button:before{background-image:url("/mose/media/pocket-lake.webp")}
        button:after{background-image:linear-gradient(#0b152876,#0a142b97),url("/mose/media/pocket-peak.webp");opacity:0;transform:scale(1.16) translateX(6%)}
        [aria-checked=true]:before{transform:scale(1.16) translateX(-6%)}
        [aria-checked=true]:after{opacity:1;transform:none}
        span{position:absolute;z-index:1;left:5%;width:42%;aspect-ratio:1;border-radius:50%;color:#333;backdrop-filter:blur(6px);background-color:#ffffffa6;background-image:radial-gradient(ellipse at 36% 15%,#fff9,transparent 40%),radial-gradient(circle,transparent 38%,#2254652b 64%,#eaffff94 69%);box-shadow:0 4px 8px #00254527,inset 1px 2px 3px #ffffffe0,inset -1px -2px 2px #fff9;transition:left .5s cubic-bezier(.22,1.1,.35,1),transform .55s cubic-bezier(.27,.85,.35,1),color .3s,background-color .42s}
        [aria-checked=true] span{left:53%;transform:rotate(180deg);color:#fff;background-color:#10131859}
        svg{width:17cqw;height:17cqw}svg+svg{rotate:180deg}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <button role="switch" aria-label="Night mode"><span class="wrap"><svg data-icon="Sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0M12 1v2M12 21v2M1 12h2M21 12h2M4 4l1.5 1.5M20 20l-1.5-1.5M4 20l1.5-1.5M20 4l-1.5 1.5"/></svg><svg data-icon="Moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 13a9 9 0 1 1-10-10A8 8 0 0 0 21 13Z"/></svg></span></button>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('sky-change',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const cleanup=[];
      this.release=()=>cleanup.splice(0).forEach(fn=>fn());
      let night=attr('night','false')==='true';
      const b=$('button');
      function draw(){
       b.setAttribute('aria-checked',night);
       $$('svg').forEach((s,i)=>s.style.display=i===+night?'block':'none');
      }
      draw();
      b.onpointerdown=()=>{if(!reduced)$('span').style.scale='1.08'};
      b.onpointerleave=b.onpointerup=b.onpointercancel=()=>$('span').style.scale='';
      b.onclick=()=>{
       night=!night;draw();
       if(!reduced)$('span').animate([{scale:'1'},{scale:'1.24 .82'},{scale:'.92 1.08'},{scale:'1.04 .97'},{scale:'1'}],{duration:540,easing:'ease-out'});
       emit({night});
      };
    }
  }
  customElements.define(tag,GelSwitchControl);
})();

(() => {
  const tag = 'motion-iris-lock';
  if (customElements.get(tag)) return;

  class IrisLockControl extends HTMLElement {
    static observedAttributes = ["label","target"];
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }
    connectedCallback() { this.mount(); }
    attributeChangedCallback(_,previous,next) {
      if (this.isConnected && previous!==next) this.mount();
    }
    mount() {
      const root=this.shadowRoot;
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(346px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
        *{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit}
        button{border:0;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:scale .24s cubic-bezier(.17,.84,.32,1.15),transform .28s cubic-bezier(.2,1.14,.4,1),color .17s,background-color .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:active:not(:disabled){scale:.965;transition-duration:.085s}button:disabled{opacity:.45;cursor:default}
        :focus-visible{outline:2px solid #3338;outline-offset:3px}
        svg{display:block;flex:none}
        b{font-weight:480}
        strong{font-weight:480;letter-spacing:0}
        [hidden]{display:none!important}

        .paper{position:relative;background:#fff;color:#333;border-radius:18px;--ease:cubic-bezier(.23,.84,.23,1)}
        section{height:64px;position:relative;display:flex;align-items:center;gap:8px;padding:0 10px 0 18px;border-radius:inherit}
        fieldset{position:absolute;inset:-1px 0 0;pointer-events:none;min-width:0;margin:0;padding:0 12px;border:1px solid #3333;border-radius:inherit}
        legend{height:2px;overflow:hidden;max-width:0;white-space:nowrap;padding:0;visibility:hidden;font:inherit;font-size:12.8px;transition:max-width .18s var(--ease)}
        legend::before{content:attr(data-label);padding:0 5px}
        section:focus-within legend,input:not(:placeholder-shown)~fieldset legend{max-width:calc(80cqw - 54px);transition-delay:50ms}
        :host(:not([data-mk-pointer])) section:focus-within fieldset{border-width:2px}
        input{height:44px;flex:1;min-width:0;width:0;background:transparent;border:0;outline:0;color:#333;font-size:16px;padding:0}
        input:focus-visible{outline:none}
        label{position:absolute;top:50%;left:18px;line-height:20px;max-width:calc(100% - 68px);overflow:hidden;white-space:nowrap;text-overflow:ellipsis;cursor:text;font-size:16px;color:#737373;background:transparent;transform:translateY(-50%);transform-origin:left center;transition:transform .3s var(--ease),top .3s var(--ease),color .25s}
        section:focus-within label,input:not(:placeholder-shown)+label{top:0;transform:translateY(-50%) scale(.8);color:#333}
        button{width:40px;height:40px;color:#777;border-radius:12px;flex:none}
        button:hover{background:#f4f4f4;color:#333}
        button:active{transform:scale(.92)}
        .sub{position:absolute;right:14px;top:calc(100% + 10px);font-size:12px;line-height:16px;color:#666;font-variant-numeric:tabular-nums;transition:opacity .18s,transform .28s var(--ease)}
        .row{display:flex;position:absolute;gap:4px;top:calc(100% + 16px);left:14px;right:80px;transition:opacity .2s,transform .32s var(--ease)}
        .paper:not(.typing) :is(.row,.sub){opacity:0;transform:translateY(-6px)}
        i{height:4px;flex:1;background:#e2e2e2;border-radius:8px;overflow:hidden}
        i:before{content:'';display:block;height:100%;background:#777;border-radius:inherit;transform:translateX(-100%);transition:transform .22s var(--ease),background .2s}
        i.active:before{transform:none}.complete i:before{background:#333}
        button span{display:flex}
        :host{padding:28px 6px 40px;box-sizing:border-box}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="paper"><section><input type="password" id="pass" autocomplete="new-password" placeholder=" " spellcheck="false" autocapitalize="off"><label for="pass"></label><button aria-label="Reveal password" aria-pressed="false"><svg data-icon="Eye" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.3 12C4.8 7.3 8 5.4 12 5.4S19.2 7.3 21.7 12C19.2 16.7 16 18.6 12 18.6S4.8 16.7 2.3 12ZM8.9 12a3.1 3.1 0 1 0 6.2 0 3.1 3.1 0 1 0-6.2 0"/></svg><span hidden><svg data-icon="Hide" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18M6.05 7.4Q3.5 9.35 2.3 12C6 18.7 11.5 19.8 16.2 17.8M9.8 5.6C14 4.7 18.3 6.3 21.7 12q-.9 1.65-2.4 3.15M9.84 9.84a3.05 3.05 0 0 0 4.32 4.32"/></svg></span></button><fieldset aria-hidden="true"><legend></legend></fieldset></section><small class="sub"></small><div class="row" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('visibility-change',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const target=Math.round(num('target',12,1,256)),field=$('input'),button=$('button');
      const label=attr('label','Password').trim()||'Password';
      $('label').textContent=label;
      $('legend').dataset.label=label;
      field.oninput=()=>{
       const count=Array.from(field.value).length;
       $('.paper').classList.toggle('typing',count>0);
       $('.paper').classList.toggle('complete',count>=target);
       $('.sub').textContent=count+' / '+target;
       $$('i').forEach((el,i)=>el.classList.toggle('active',i<Math.min(count>=target?8:7,Math.ceil(count/target*8))));
      };
      field.oninput();
      button.onpointerdown=e=>{if(root.activeElement===field)e.preventDefault()};
      button.onclick=()=>{
       const visible=field.type==='password';
       const {selectionStart,selectionEnd}=field;
       field.type=visible?'text':'password';
       field.setSelectionRange(selectionStart,selectionEnd);
       button.setAttribute('aria-pressed',visible);button.setAttribute('aria-label',visible?'Hide password':'Reveal password');
       $('[data-icon=Eye]').style.display=visible?'none':'block';
       $('span').hidden=!visible;
       if(!reduced)button.querySelector(visible?"span":"[data-icon=Eye]").animate([{transform:'scaleY(1)'},{transform:'scaleY(.12)'},{transform:'scaleY(1)'}],230);
       emit({visible});
      };
    }
  }
  customElements.define(tag,IrisLockControl);
})();

(() => {
  const tag = 'motion-month-ribbon'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host {display:inline-block;vertical-align:middle;max-width:100%;width:345px;container-type:inline-size;text-align:left;color-scheme:light}
    :host([hidden]),[hidden] {display:none!important}
    *,*::before,*::after {box-sizing:border-box}
    .panel {display:block;position:relative;isolation:isolate;overflow:hidden;background:#fff;color:#1c1c1d;padding:6cqw;border-radius:7cqw;box-shadow:inset 0 0 0 1px #777f8c33;font:450 clamp(12px,4cqw,16px)/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",sans-serif;font-variant-numeric:tabular-nums;font-kerning:normal;-webkit-font-smoothing:antialiased;letter-spacing:0;-webkit-tap-highlight-color:transparent}
    button,input,select {font:inherit;font-variant-numeric:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0;cursor:pointer;touch-action:manipulation}
    button {border:0;background:none;display:inline-flex;justify-content:center;align-items:center;gap:1.5cqw;border-radius:100px;transition:scale .18s ease-out,transform .28s cubic-bezier(.2,.8,.2,1),background-color .22s,color .22s,filter .18s}
    @media(hover:hover) {button:hover:not(:disabled) {filter:brightness(.966)}}
    button:active:not(:disabled) {scale:.965;transition-duration:90ms}
    button:disabled {opacity:.42;cursor:default}
    button:focus-visible,input:focus-visible,select:focus-visible {outline:2px solid #3869b8;outline-offset:2px}
    svg {display:block;flex-shrink:0}
    b,strong {font-weight:480}
    .row {display:flex;align-items:center;justify-content:space-between;gap:2cqw}
    .mono {font:430 clamp(10px,3.1cqw,13px)/1.3 ui-monospace,Menlo,monospace;letter-spacing:0;text-transform:uppercase}
    .title {overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    small {font-size:.86em;opacity:.68;letter-spacing:0}
    h2{margin:0;letter-spacing:0;font-size:1.5em;font-weight:480}
    nav button{background:#fff;box-shadow:0 0 4px #0000001a;width:36px;height:36px}
    main,footer{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;row-gap:4px}
    main button{color:#4c4c4c;height:10cqw;width:10cqw;margin:auto;font-variant-numeric:tabular-nums}
    footer{margin:6cqw 0 3cqw;color:#b3b3b3}
    main button:hover{background:#edeef0}
    main [aria-pressed=true]{background:#7cff79!important;color:black;box-shadow:inset 0 1px 5.1px #00000040}
    footer{font-weight:480;font-size:.9em}
    main button[aria-pressed="true"]{animation:datein .25s cubic-bezier(.3,.8,.12,1.1)}
    @keyframes datein{from{scale:.91}}
    @media (prefers-reduced-motion:reduce) {*,*::before,*::after {animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <div class="row"><h2 class="title"></h2><nav class="row"><button type="button" aria-label="Previous month"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button><button type="button" aria-label="Next month"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button></nav></div>
    <footer class="mono"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></footer><main></main>
  </section>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['date']

    constructor() {
      super()
      this.attachShadow({ mode: 'open' })
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }

    connectedCallback() { this.render() }
    disconnectedCallback() { this.cleanup?.() }
    attributeChangedCallback() { if (this.isConnected) this.render() }

    render() {
      this.cleanup?.()
      const root = this.shadowRoot
      root.replaceChildren(template.content.cloneNode(true))
      const $ = selector => root.querySelector(selector)
      const $$ = selector => Array.from(root.querySelectorAll(selector))
      const raw = this.getAttribute('date')?.trim()
      const initial = raw || "2026-04-16"
      $('.title').textContent = initial
      const emit = detail => this.dispatchEvent(new CustomEvent('date-change', {
        bubbles: true, composed: true, detail
      }))
      const flash = (node, y=5, delay=0) => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
        node.getAnimations().filter(a=>a.id==='reveal').forEach(a=>a.cancel())
        node.animate([{opacity:.24,translate:'0 '+y+'px'}, {opacity:1,translate:'0 0'}],
          {id:'reveal',duration:310,delay,fill:'backwards',easing:'cubic-bezier(.2,.78,.22,1)'})
      }
      const select = (items, index) => items.forEach((item, i) =>
        item.setAttribute('aria-pressed', String(i === index)))

      let d=new Date(initial+'T12:00:00')
      if(!Number.isFinite(+d))d=new Date()
      function update(){
        const y=d.getFullYear(),m=d.getMonth(),day=d.getDate()
        const value=[y,String(m+1).padStart(2,'0'),String(day).padStart(2,'0')].join('-')
        emit({date:value})
      }
      function draw(){
        const y=d.getFullYear(),m=d.getMonth()
        $('.title').textContent=d.toLocaleString('en-US',{month:'long',year:'numeric'})
        const days=new Date(y,m+1,0).getDate()
        $('main').replaceChildren()
        for(let i=1;i<=days;i++){
          const el=document.createElement('button')
          el.textContent=i
          if(i===1)el.style.gridColumnStart=new Date(y,m,1).getDay()+1
          el.onclick=()=>{d.setDate(i);select($$('main button'),i-1);flash(el);update()}
          $('main').append(el)
        }
        select($$('main button'),d.getDate()-1)
        flash($('main'),4,20);flash($('.title'),-3)
      }
      $$('nav button').forEach((el,i)=>el.onclick=()=>{
        const day=d.getDate()
        d.setMonth(d.getMonth()+(i?1:-1),1)
        d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()))
        draw();update()
      })
      draw()
    }
  })
})();

(() => {
  const tag = 'motion-neon-launch';
  if (customElements.get(tag)) return;

  class NeonLaunchControl extends HTMLElement {
    static observedAttributes = ["label","done"];
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.release?.(); }
    attributeChangedCallback(_,previous,next) {
      if (this.isConnected && previous!==next) this.mount();
    }
    mount() {
      this.release?.();
      const root=this.shadowRoot;
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(236px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
        *{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit}
        button{border:0;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:scale .24s cubic-bezier(.17,.84,.32,1.15),transform .28s cubic-bezier(.2,1.14,.4,1),color .17s,background-color .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:active:not(:disabled){scale:.965;transition-duration:.085s}button:disabled{opacity:.45;cursor:default}
        :focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        svg{display:block;flex:none}
        b{font-weight:480}
        strong{font-weight:480;letter-spacing:0}
        [hidden]{display:none!important}
        .wrap{display:grid;place-items:center}
        .row{display:flex;align-items:center;gap:10px}
        .between{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .paper{background:#fff;border:1px solid #777f8c33;box-shadow:0 2px 3px #191d1604;border-radius:21px;padding:22px}
        .sub{font-size:12px;letter-spacing:0;font-weight:430;color:#72746f}
        @keyframes lift{from{opacity:.12;transform:translateY(4px) scale(.985)}to{opacity:1;transform:none}}

        button{isolation:isolate;background:#373734;color:white;padding:1.5px;overflow:hidden;position:relative;border-radius:19px;max-width:100%}
        button:before{content:"";position:absolute;width:145%;aspect-ratio:1;background:conic-gradient(transparent 10%,#858b82,#fafbf5,transparent 48%,transparent 90%,#b3b3af,transparent);animation:spin 2.9s linear infinite;z-index:-1}
        button:hover:before{animation-duration:1.8s}
        span{border-radius:17px;background:#212220;padding:18px 32px;width:100%}
        b{font-weight:430;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        svg{color:#f4f4ed}
        [data-icon=Tick]{display:none}
        .fly [data-icon=Send]{animation:fly .48s both}
        .done [data-icon=Send]{display:none}
        .done [data-icon=Tick]{display:block;color:#bef3bd;animation:lift .35s}
        @keyframes spin{to{rotate:360deg}}
        @keyframes fly{35%{transform:translate(-4px,4px)}to{transform:translate(48px,-48px);opacity:0}}
        button{min-width:164px}span{justify-content:center}svg{width:18px;height:18px}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="wrap"><button><span class="row"><svg data-icon="Send" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.3 10 20.1 3.3a.65.65 0 0 1 .8.8L14.2 21a.6.6 0 0 1-1.1 0l-3.4-6.7-6.5-3.2a.6.6 0 0 1 .1-1.1ZM9.7 14.3 20.4 3.8"/></svg><svg data-icon="Tick" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12l5 5L20 6"/></svg><b aria-live="polite"></b></span></button></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('launch',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      // Replace interrupted labels in place so rapid input never queues text animations.
      const fadeLabel=(element,next,direction=1)=>{
        const text=String(next);
        if(element.textContent===text)return;
        const prior=element.textContent;
        element.textContent=text;
        if(!prior||reduced)return;
        element.getAnimations().filter(a=>a.id==='label-step').forEach(a=>a.cancel());
        element.animate([{opacity:.55,translate:'0 '+(direction*3)+'px'},{opacity:1,translate:'0 0'}],{
          id:'label-step',duration:185,easing:'cubic-bezier(.2,.78,.23,1)'
        });
      };
      const cleanup=[];
      this.release=()=>cleanup.splice(0).forEach(fn=>fn());
      const b=$('button'),label=attr('label','Send invite');
      let timer;
      fadeLabel($('b'),label);
      b.onclick=()=>{
       if(b.className)return;
       b.className='fly';
       timer=setTimeout(()=>{
        b.className='done';fadeLabel($('b'),attr('done','Sent'));
        timer=setTimeout(()=>{b.className='';fadeLabel($('b'),label)},1350);
       },reduced?0:430);
       emit({label});
      };
      cleanup.push(()=>clearTimeout(timer));
    }
  }
  customElements.define(tag,NeonLaunchControl);
})();

(() => {
  const tag = 'motion-origin-picker';
  if (customElements.get(tag)) return;

  class OriginPickerControl extends HTMLElement {
    static observedAttributes = ["origin"];
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.release?.(); }
    attributeChangedCallback(_,previous,next) {
      if (this.isConnected && previous!==next) this.mount();
    }
    mount() {
      this.release?.();
      const root=this.shadowRoot;
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(335px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
        *{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit}
        button{border:0;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:scale .24s cubic-bezier(.17,.84,.32,1.15),transform .28s cubic-bezier(.2,1.14,.4,1),color .17s,background-color .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:active:not(:disabled){scale:.965;transition-duration:.085s}button:disabled{opacity:.45;cursor:default}
        :focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        svg{display:block;flex:none}
        b{font-weight:480}
        strong{font-weight:480;letter-spacing:0}
        [hidden]{display:none!important}
        .wrap{display:grid;place-items:center}
        .row{display:flex;align-items:center;gap:10px}
        .between{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .paper{background:#fff;border:1px solid #777f8c33;box-shadow:0 2px 3px #191d1604;border-radius:21px;padding:22px}
        .sub{font-size:12px;letter-spacing:0;font-weight:430;color:#72746f}
        @keyframes lift{from{opacity:.12;transform:translateY(4px) scale(.985)}to{opacity:1;transform:none}}

        nav{display:grid;grid-template-columns:repeat(3,34px);background:#f5f5f3;border-radius:15px;padding:6px}
        button{height:34px}
        button:after{content:"";background:#c2c4bf;width:9px;height:9px;border-radius:50%;transition:.28s}
        button:hover:after{scale:1.3}
        button[aria-pressed=true]:after{background:#1b221e;scale:1.45;box-shadow:0 0 0 3px #777f8c33}
        article{position:relative;flex:1;border:1px dashed #69738233;height:110px;border-radius:15px}
        section{border-radius:15px;height:100%;background:repeating-radial-gradient(circle at 70% 80%,#990be5 0 12px,#a0a4ff 13px 22px);color:white;overflow:hidden}
        section svg{width:65px;height:65px;fill:#fff;stroke-width:.7}
        .row{margin-top:16px;gap:20px}
        output{font:12px ui-monospace,monospace;color:#6d7067}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="paper"><div class="between"><strong>Origin</strong><output></output></div><div class="row"><nav><button></button><button></button><button></button><button></button><button></button><button></button><button></button><button></button><button></button></nav><article><section class="wrap"><svg data-icon="Spark" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 1Q12 12 1 12Q12 12 12 23Q12 12 23 12Q12 12 12 1Z"/></svg></section></article></div></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('origin-change',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      // Replace interrupted labels in place so rapid input never queues text animations.
      const fadeLabel=(element,next,direction=1)=>{
        const text=String(next);
        if(element.textContent===text)return;
        const prior=element.textContent;
        element.textContent=text;
        if(!prior||reduced)return;
        element.getAnimations().filter(a=>a.id==='label-step').forEach(a=>a.cancel());
        element.animate([{opacity:.55,translate:'0 '+(direction*3)+'px'},{opacity:1,translate:'0 0'}],{
          id:'label-step',duration:185,easing:'cubic-bezier(.2,.78,.23,1)'
        });
      };
      const cleanup=[];
      this.release=()=>cleanup.splice(0).forEach(fn=>fn());
      const buttons=$$('button');
      function set(index,fire=true){
       const origin=(index%3*50)+'% '+(Math.floor(index/3)*50)+'%';
       buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
       fadeLabel($('output'),origin);
       const el=$('section');
       el.style.transformOrigin=origin;
       if(!reduced)el.animate([{transform:'scale(.12)'},{transform:'scale(1.04)',offset:.76},{transform:'scale(1)'}],{duration:390,easing:'cubic-bezier(.2,.8,.2,1)'});
       if(fire)emit({index,origin});
      }
      buttons.forEach((b,i)=>{
       b.setAttribute('aria-label',(i%3*50)+'% '+(Math.floor(i/3)*50)+'%');
       b.onclick=()=>set(i);
       b.onkeydown=e=>{
        const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3}[e.key];
        if(step){e.preventDefault();const j=(i+step+9)%9;buttons[j].focus();set(j)}
       };
      });
      set(Math.round(num('origin',4,0,8)),false);
    }
  }
  customElements.define(tag,OriginPickerControl);
})();

(() => {
  const tag = 'motion-page-rail';
  if (customElements.get(tag)) return;

  class PageRailControl extends HTMLElement {
    static observedAttributes = ["pages","current"];
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.release?.(); }
    attributeChangedCallback(_,previous,next) {
      if (this.isConnected && previous!==next) this.mount();
    }
    mount() {
      this.release?.();
      const root=this.shadowRoot;
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(345px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
        *{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit}
        button{border:0;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:scale .24s cubic-bezier(.17,.84,.32,1.15),transform .28s cubic-bezier(.2,1.14,.4,1),color .17s,background-color .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:active:not(:disabled){scale:.965;transition-duration:.085s}button:disabled{opacity:.45;cursor:default}
        :focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        svg{display:block;flex:none}
        b{font-weight:480}
        strong{font-weight:480;letter-spacing:0}
        [hidden]{display:none!important}
        .wrap{display:grid;place-items:center}
        .row{display:flex;align-items:center;gap:10px}
        .between{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .paper{background:#fff;border:1px solid #777f8c33;box-shadow:0 2px 3px #191d1604;border-radius:21px;padding:22px}
        .sub{font-size:12px;letter-spacing:0;font-weight:430;color:#72746f}
        @keyframes lift{from{opacity:.12;transform:translateY(4px) scale(.985)}to{opacity:1;transform:none}}

        nav{background:#fff;color:#292a26;padding:6px;border-radius:60px;display:flex;border:1px solid #777f8c33}
        section{flex:1;position:relative;display:flex}
        i{position:absolute;height:100%;width:var(--w);border-radius:60px;background:#f75c24;box-shadow:inset 0 0 9.2px white;transition:transform .35s cubic-bezier(.22,1.14,.34,1)}
        button{position:relative;height:43px;width:12%;border-radius:40px}
        section button{flex:1}
        button[aria-current=page]{color:white}
        button:not([aria-current=page]):not(:disabled):hover{background:#e67a301a}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <nav aria-label="Pagination"><button aria-label="Previous"><svg data-icon="Back" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.8 6.3-5.7 5.7 5.7 5.7"/></svg></button><section><i></i><button></button><button></button><button></button><button></button><button></button></section><button aria-label="Next"><svg data-icon="Next" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.2 6.3 5.7 5.7-5.7 5.7"/></svg></button></nav>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('page-change',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      // Replace interrupted labels in place so rapid input never queues text animations.
      const fadeLabel=(element,next,direction=1)=>{
        const text=String(next);
        if(element.textContent===text)return;
        const prior=element.textContent;
        element.textContent=text;
        if(!prior||reduced)return;
        element.getAnimations().filter(a=>a.id==='label-step').forEach(a=>a.cancel());
        element.animate([{opacity:.55,translate:'0 '+(direction*3)+'px'},{opacity:1,translate:'0 0'}],{
          id:'label-step',duration:185,easing:'cubic-bezier(.2,.78,.23,1)'
        });
      };
      const cleanup=[];
      this.release=()=>cleanup.splice(0).forEach(fn=>fn());
      const n=Math.round(num('pages',12,1,999)),count=Math.min(5,n);
      const prev=$('nav>button'),next=$('nav>button:last-child'),items=$$('section button');
      $('i').style.setProperty('--w',100/count+'%');
      let page=Math.round(num('current',2,1,n));
      function render(p,focus=false){
       const direction=p<page?-1:1;page=p;
       const start=Math.min(n-count+1,Math.max(1,page-2));
       items.forEach((b,i)=>{
        b.hidden=i>=count;
        const label=b.firstChild||b.appendChild(document.createElement('span'));
        fadeLabel(label,start+i,direction);
        b.setAttribute('aria-current',start+i===p?'page':'false');
        if(focus&&start+i===p)b.focus();
       });
       $('i').style.transform='translateX('+(p-start)*100+'%)';
       prev.disabled=p===1;next.disabled=p===n;
      }
      function go(p){
       if(p<1||p>n||page===p)return;
       render(p,true);emit({page});
      }
      prev.onclick=()=>go(page-1);
      next.onclick=()=>go(page+1);
      items.forEach(b=>b.onclick=()=>go(+b.textContent));
      $('nav').onkeydown=e=>{
       if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();go(page+(e.key==='ArrowLeft'?-1:1));
       }
      };
      render(page);
    }
  }
  customElements.define(tag,PageRailControl);
})();

(() => {
  const tag = 'motion-plan-meter'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host {display:inline-block;vertical-align:middle;max-width:100%;width:333px;container-type:inline-size;text-align:left;color-scheme:light}
    :host([hidden]),[hidden] {display:none!important}
    *,*::before,*::after {box-sizing:border-box}
    .panel {display:block;position:relative;isolation:isolate;overflow:hidden;background:#fff;color:#1c1c1d;padding:6cqw;border-radius:7cqw;box-shadow:inset 0 0 0 1px #777f8c33;font:450 clamp(12px,4cqw,16px)/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",sans-serif;font-variant-numeric:tabular-nums;font-kerning:normal;-webkit-font-smoothing:antialiased;letter-spacing:0;-webkit-tap-highlight-color:transparent}
    button,input,select {font:inherit;font-variant-numeric:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0;cursor:pointer;touch-action:manipulation}
    button {border:0;background:none;display:inline-flex;justify-content:center;align-items:center;gap:1.5cqw;border-radius:100px;transition:scale .18s ease-out,transform .28s cubic-bezier(.2,.8,.2,1),background-color .22s,color .22s,filter .18s}
    @media(hover:hover) {button:hover:not(:disabled) {filter:brightness(.966)}}
    button:active:not(:disabled) {scale:.965;transition-duration:90ms}
    button:disabled {opacity:.42;cursor:default}
    button:focus-visible,input:focus-visible,select:focus-visible {outline:2px solid #3869b8;outline-offset:2px}
    svg {display:block;flex-shrink:0}
    b,strong {font-weight:480}
    .row {display:flex;align-items:center;justify-content:space-between;gap:2cqw}
    .mono {font:430 clamp(10px,3.1cqw,13px)/1.3 ui-monospace,Menlo,monospace;letter-spacing:0;text-transform:uppercase}
    .title {overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    small {font-size:.86em;opacity:.68;letter-spacing:0}
    .tabs {display:flex;gap:1cqw;padding:1cqw;border-radius:20cqw;background:#80808024}
    .tabs button,.adjust button {flex:1;min-height:34px;font-size:.92em}
    .tabs [aria-pressed=true] {background:#fff;color:#111;box-shadow:0 0 0 1px #777f8c33,0 1px 2px #0000000a}
    input[type=range] {width:100%;accent-color:var(--accent,#18181a);min-height:30px;display:block}
    .panel{background:#333;color:#fff;--accent:#fff}
    nav{margin-top:5cqw}
    h1{margin:6cqw 0 0;color:#fff;font-size:13cqw;letter-spacing:0;font-weight:430}
    footer{margin:6cqw 0 2cqw}
    input[type=range]{--rail:color-mix(in srgb,currentColor 15%,transparent);--ink:var(--accent,currentColor);appearance:none;background:none;touch-action:pan-y}
    input[type=range]::-webkit-slider-runnable-track{height:4px;background:linear-gradient(to right,var(--ink) 0 var(--pos),var(--rail) var(--pos));border-radius:8px}
    input[type=range]::-moz-range-track{height:4px;background:linear-gradient(to right,var(--ink) 0 var(--pos),var(--rail) var(--pos));border-radius:8px}
    input[type=range]::-webkit-slider-thumb{appearance:none;width:14px;height:14px;border-radius:50%;background:var(--ink);margin-top:-5px;transition:scale .18s}
    input[type=range]::-moz-range-thumb{border:0;width:14px;height:14px;border-radius:50%;background:var(--ink);transition:scale .18s}
    input[type=range]:is(:hover,:active)::-webkit-slider-thumb{scale:1.16}
    input[type=range]:is(:hover,:active)::-moz-range-thumb{scale:1.16}
    .panel small{display:inline-block}footer{margin-top:7cqw}header b,footer span{opacity:.72;font-weight:400}.tabs{background:#ffffff0d}
    @media (prefers-reduced-motion:reduce) {*,*::before,*::after {animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <header class="row"><b>Team plan</b><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/></svg></header><nav class="tabs"><button type="button" aria-pressed="false">Monthly</button><button type="button" aria-pressed="true">Yearly −20%</button></nav><h1></h1><small></small>
    <footer class="row"><span>Seats</span><b></b></footer><input type="range" aria-label="Seats" min="1" max="30" value="8">
  </section>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['rate']

    constructor() {
      super()
      this.attachShadow({ mode: 'open' })
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }

    connectedCallback() { this.render() }
    disconnectedCallback() { this.cleanup?.() }
    attributeChangedCallback() { if (this.isConnected) this.render() }

    render() {
      this.cleanup?.()
      const root = this.shadowRoot
      root.replaceChildren(template.content.cloneNode(true))
      const $ = selector => root.querySelector(selector)
      const $$ = selector => Array.from(root.querySelectorAll(selector))
      const raw = this.getAttribute('rate')?.trim()
      const initial = raw && Number.isFinite(+raw) ? +raw : 15

      const emit = detail => this.dispatchEvent(new CustomEvent('quote-change', {
        bubbles: true, composed: true, detail
      }))
      const flash = (node, y=5, delay=0) => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
        node.getAnimations().filter(a=>a.id==='reveal').forEach(a=>a.cancel())
        node.animate([{opacity:.24,translate:'0 '+y+'px'}, {opacity:1,translate:'0 0'}],
          {id:'reveal',duration:310,delay,fill:'backwards',easing:'cubic-bezier(.2,.78,.22,1)'})
      }
      const select = (items, index) => items.forEach((item, i) =>
        item.setAttribute('aria-pressed', String(i === index)))

      let annual=true
      const rate=Math.round(Math.max(1,Math.min(99,initial))*100)/100
      function refresh(notify){
        const seats=+$('input').value
        const monthly=+((annual?.8:1)*rate*seats).toFixed(2)
        const total=+(monthly*(annual?12:1)).toFixed(2)
        $('footer b').textContent=seats+(seats===1?' seat':' seats')
        $('h1').textContent='$'+monthly
        $('small').textContent='Per month · $'+total+(annual?' billed yearly':' billed monthly')
        if(notify)emit({annual,seats,monthly,total})
      }
      $$('button').forEach((b,i)=>b.onclick=()=>{annual=!!i;select($$('button'),i);refresh(true);flash($('h1'));flash($('small'),4,45)})
      $('input').oninput=()=>refresh(true)
      refresh(false)
      for (const slider of root.querySelectorAll('input[type=range]')) {
        const paintTrack=()=>{
          const low=Number(slider.min||0),high=Number(slider.max||100)
          slider.style.setProperty('--pos',(Number(slider.value)-low)/(high-low)*100+'%')
        }
        paintTrack()
        slider.addEventListener('input',paintTrack)
      }
    }
  })
})();

(() => {
  const tag = 'motion-spectrum-drop';
  if (customElements.get(tag)) return;

  class SpectrumDropControl extends HTMLElement {
    static observedAttributes = ["hue"];
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.release?.(); }
    attributeChangedCallback(_,previous,next) {
      if (this.isConnected && previous!==next) this.mount();
    }
    mount() {
      this.release?.();
      const root=this.shadowRoot;
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(330px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
        *{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit}
        button{border:0;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:scale .24s cubic-bezier(.17,.84,.32,1.15),transform .28s cubic-bezier(.2,1.14,.4,1),color .17s,background-color .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:active:not(:disabled){scale:.965;transition-duration:.085s}button:disabled{opacity:.45;cursor:default}
        :focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        svg{display:block;flex:none}
        b{font-weight:480}
        strong{font-weight:480;letter-spacing:0}
        [hidden]{display:none!important}
        .wrap{display:grid;place-items:center}
        .row{display:flex;align-items:center;gap:10px}
        .between{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .paper{background:#fff;border:1px solid #777f8c33;box-shadow:0 2px 3px #191d1604;border-radius:21px;padding:22px}
        .sub{font-size:12px;letter-spacing:0;font-weight:430;color:#72746f}
        @keyframes lift{from{opacity:.12;transform:translateY(4px) scale(.985)}to{opacity:1;transform:none}}

        output{font:430 15px ui-monospace,monospace}
        article{margin:60px 0 26px;position:relative;height:14px;border-radius:12px;background:linear-gradient(90deg,#f44,#edee38,#26ed55,#2fdfec,#4b4bed,#f340ff,#f44)}
        input{position:absolute;width:100%;height:32px;top:-10px;opacity:0;margin:0;cursor:ew-resize}
        :host(:not([data-mk-pointer])) article:has(input:focus-visible){outline:2px solid #3869b8;outline-offset:4px}
        i{position:absolute;width:12px;height:20px;top:-3px;left:var(--h);translate:-50%;border-radius:12px;border:3px solid #fff3;box-shadow:0 1px 3px #0003;pointer-events:none}
        i:before{content:"";position:absolute;bottom:30px;left:50%;translate:-50%;rotate:45deg;width:30px;height:30px;border-radius:50% 50% 20% 50%;background:var(--color);box-shadow:inset 0 0 9.2px white,0 0 0 3px #fff3}
        button{height:36px;flex:1;border-radius:11px;box-shadow:inset 0 0 9.2px white}
        button:hover{transform:translateY(-2px)}
        button[aria-pressed=true]{box-shadow:inset 0 0 0 2px #fff3,inset 0 0 9.2px white,0 0 0 1px #eeeeee33}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <div class="paper"><div class="between">Hue<output></output></div><article><input type="range" max="360" aria-label="Hue"><i></i></article><div class="row"><button></button><button></button><button></button><button></button><button></button></div></div>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('hue-change',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      // Replace interrupted labels in place so rapid input never queues text animations.
      const fadeLabel=(element,next,direction=1)=>{
        const text=String(next);
        if(element.textContent===text)return;
        const prior=element.textContent;
        element.textContent=text;
        if(!prior||reduced)return;
        element.getAnimations().filter(a=>a.id==='label-step').forEach(a=>a.cancel());
        element.animate([{opacity:.55,translate:'0 '+(direction*3)+'px'},{opacity:1,translate:'0 0'}],{
          id:'label-step',duration:185,easing:'cubic-bezier(.2,.78,.23,1)'
        });
      };
      const cleanup=[];
      this.release=()=>cleanup.splice(0).forEach(fn=>fn());
      const range=$('input');
      range.value=num('hue',264,0,360);
      function hex(h){
       return '#'+[0,8,4].map(n=>{
        const k=(n+h/30)%12;
        const v=.565-.38*Math.max(-1,Math.min(k-3,9-k,1));
        return Math.round(v*255).toString(16).padStart(2,'0');
       }).join('').toUpperCase();
      }
      function draw(e){
       const hue=+range.value,value=hex(hue);
       $('i').style.setProperty('--h',hue/3.6+'%');
       $('i').style.setProperty('--color',value);
       if(e===true)fadeLabel($('output'),value);else $('output').textContent=value;
       $$('button').forEach(button=>button.setAttribute('aria-pressed',button.getAttribute('aria-label')===value));
       if(e)emit({hue,hex:value});
      }
      range.oninput=draw;
      $$('button').forEach((b,i)=>{
       const h=[332,25,164,212,264][i];b.style.background=hex(h);
       b.setAttribute('aria-label',hex(h));
       b.onclick=()=>{
        range.value=h;draw(true);

        if(!reduced)$('i').animate([{transform:'translateY(-9px)'},{transform:'translateY(0)'}],300);
       };
      });
      draw();
    }
  }
  customElements.define(tag,SpectrumDropControl);
})();

(() => {
  const tag='motion-split-bill'
  if(customElements.get(tag))return
  const faces=['/mose/media/pearl.webp','/mose/media/sage.webp','/mose/media/pink.webp','/mose/media/mono.webp','/mose/media/amber.webp','/mose/media/cap.webp']
  const money=cents=>'$'+(cents/100).toFixed(2)
  const clamp=v=>Math.min(6,Math.max(2,v))
  const easing='cubic-bezier(.25,1,.5,1)'
  class Bill extends HTMLElement {
    static observedAttributes=['amount']
    constructor(){
      super()
      const root=this.attachShadow({mode:'open'})
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;letter-spacing:0;width:min(100%,338px);container-type:inline-size;color-scheme:light;font:450 15px/1.35 "Inter Tight",system-ui,sans-serif;color:#131318;-webkit-font-smoothing:antialiased}
        *{box-sizing:border-box}
        section{overflow:hidden;border-radius:7.2cqw;background:#fff;padding:6.7cqw;box-shadow:inset 0 0 0 1px #777f8c33}
        header,footer,button,.group{display:flex;align-items:center;justify-content:space-between}
        header{font-size:4.4cqw;letter-spacing:0;font-weight:430}
        header output{font-weight:430;color:#70727a;font-variant-numeric:tabular-nums}
        .group{height:28cqw;justify-content:center;position:relative;align-items:end;margin:2.5cqw 0 3cqw;user-select:none;touch-action:pan-y;cursor:ew-resize;border-radius:16cqw;outline-offset:0}
        img{position:absolute;bottom:1.5cqw;object-fit:cover;border-radius:50%;width:20.8cqw;height:20.8cqw;border:.95cqw solid #fff3;pointer-events:none;opacity:0;transform:scale(.6);transition:opacity .16s,transform .44s cubic-bezier(.2,1.16,.32,1)}
        .group:active img{transition-duration:.15s,.24s}
        h1{margin:0;font-weight:430;font-size:13cqw;text-align:center;line-height:1.16;letter-spacing:0;overflow:hidden}
        h1 span{display:inline-block}
        p{font-size:4.05cqw;line-height:1.3;text-align:center;margin:1.1cqw 0 7cqw;color:#777880;font-weight:415}
        footer{border-radius:24cqw;background:#f5f5f6;padding:1.45cqw}
        button{width:12.6cqw;aspect-ratio:1;border:none;justify-content:center;cursor:pointer;background:#fff;border-radius:50%;color:inherit;box-shadow:0 1px 2px #1616150c,0 0 0 1px #777f8c33;transition:transform .24s,opacity .16s;touch-action:manipulation}
        button:active{transform:scale(.91)}
        button:disabled{opacity:.4;cursor:default}
        :focus-visible{outline:2px solid #3869b8;outline-offset:2px}
        button:last-child{color:#fff;background:#19191e}
        svg{width:5.8cqw;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}
        b{font-size:4.65cqw;font-weight:430;letter-spacing:0;font-variant-numeric:tabular-nums}
        @media(prefers-reduced-motion:reduce){*{transition:none!important}}
      </style>
      <section>
        <header>Dinner split<output></output></header>
        <div class="group" tabindex="0" role="slider" aria-label="People" aria-valuemin="2" aria-valuemax="6"></div>
        <h1></h1><p></p>
        <footer>
          <button type="button" aria-label="Decrease"><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button>
          <b></b>
          <button type="button" aria-label="Increase"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></svg></button>
        </footer>
      </section>`
      this.n=3
      this.rm=matchMedia('(prefers-reduced-motion:reduce)')
      const $=s=>root.querySelector(s)
      const group=this.group=$('.group')
      this.total=$('output');this.label=$('b');this.per=$('h1');this.note=$('p')
      this.faces=faces.map(src=>{
        const img=document.createElement('img');img.alt='';img.draggable=false;img.src=src
        group.append(img);return img
      })
      const [minus,plus]=this.actions=root.querySelectorAll('button')
      const set=n=>{
        n=clamp(n)
        if(n===this.n)return
        const prev=this.n;this.n=n
        this.update(prev)
      }
      minus.onclick=()=>set(this.n-1)
      plus.onclick=()=>set(this.n+1)
      group.onkeydown=e=>{
        const value={Home:2,End:6,ArrowLeft:this.n-1,ArrowDown:this.n-1,ArrowRight:this.n+1,ArrowUp:this.n+1}[e.key]
        if(value!==undefined){e.preventDefault();set(value)}
      }
      let drag
      group.onpointerdown=e=>{
        if(!e.isPrimary||e.button!==0)return
        group.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,n:this.n}
      }
      group.onpointermove=e=>{
        if(drag?.id===e.pointerId)set(drag.n+Math.round((e.clientX-drag.x)/(group.clientWidth*.165)))
      }
      group.onpointercancel=group.onlostpointercapture=group.onpointerup=()=>{drag=null}
    }
    connectedCallback(){this.update()}
    attributeChangedCallback(){if(this.isConnected)this.update()}
    update(prev=0){
      const raw=this.getAttribute('amount')?.trim()
      const cents=Math.max(0,Math.min(999900,Math.round((raw&&Number.isFinite(+raw)?+raw:128.4)*100)))
      const n=this.n,each=Math.floor(cents/n),rem=cents%n
      this.total.textContent=money(cents)
      this.note.textContent=rem?'Each · '+rem+' pay 1¢ more':'Per person'
      this.group.setAttribute('aria-valuenow',n)
      this.group.setAttribute('aria-valuetext',n+' people')
      this.faces.forEach((img,i)=>{
        const offset=Math.min(i,n-1)-(n-1)/2
        const x=offset*Math.min(15.6,63/(n-1))
        img.style.opacity=i<n?1:0
        img.style.transform='translate('+x+'cqw,'+(.48*Math.abs(offset)**2)+'cqw) scale('+(i<n?1:.54)+')'
      })
      const before=this.per.textContent,next=money(each)
      const animate=prev&&!this.rm.matches
      this.per.replaceChildren(...Array.from(next,(c,i)=>{
        const digit=document.createElement('span');digit.textContent=c
        if(animate&&before[before.length-next.length+i]!==c)digit.animate([{opacity:.22,transform:'translateY('+(n>prev?-.39:.39)+'em)'},{opacity:1,transform:'none'}],{duration:285,delay:9*i,easing,fill:'backwards'})
        return digit
      }))
      this.label.textContent=n+' people'
      if(animate)this.label.animate([{opacity:.5,translate:'0 2px'},{opacity:1,translate:'0 0'}],{duration:210,easing})
      this.actions[0].disabled=n===2
      this.actions[1].disabled=n===6
      if(prev)this.dispatchEvent(new CustomEvent('split-change',{detail:{people:n,share:each/100,remainderCents:rem},bubbles:true,composed:true}))
    }
  }
  customElements.define(tag,Bill)
})();

(() => {
  const tag = 'motion-studio-booking'
  if (customElements.get(tag)) return
  const template = document.createElement('template')
  template.innerHTML = `<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
    :host {display:inline-block;vertical-align:middle;max-width:100%;width:370px;container-type:inline-size;text-align:left;color-scheme:light}
    :host([hidden]),[hidden] {display:none!important}
    *,*::before,*::after {box-sizing:border-box}
    .panel {display:block;position:relative;isolation:isolate;overflow:hidden;background:#fff;color:#1c1c1d;padding:6cqw;border-radius:7cqw;box-shadow:inset 0 0 0 1px #777f8c33;font:450 clamp(12px,4cqw,16px)/1.4 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",sans-serif;font-variant-numeric:tabular-nums;font-kerning:normal;-webkit-font-smoothing:antialiased;letter-spacing:0;-webkit-tap-highlight-color:transparent}
    button,input,select {font:inherit;font-variant-numeric:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0;cursor:pointer;touch-action:manipulation}
    button {border:0;background:none;display:inline-flex;justify-content:center;align-items:center;gap:1.5cqw;border-radius:100px;transition:scale .18s ease-out,transform .28s cubic-bezier(.2,.8,.2,1),background-color .22s,color .22s,filter .18s}
    @media(hover:hover) {button:hover:not(:disabled) {filter:brightness(.966)}}
    button:active:not(:disabled) {scale:.965;transition-duration:90ms}
    button:disabled {opacity:.42;cursor:default}
    button:focus-visible,input:focus-visible,select:focus-visible {outline:2px solid #3869b8;outline-offset:2px}
    svg {display:block;flex-shrink:0}
    b,strong {font-weight:480}
    .row {display:flex;align-items:center;justify-content:space-between;gap:2cqw}
    .mono {font:430 clamp(10px,3.1cqw,13px)/1.3 ui-monospace,Menlo,monospace;letter-spacing:0;text-transform:uppercase}
    .title {overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    small {font-size:.86em;opacity:.68;letter-spacing:0}
    .pill {padding:2.5cqw 4cqw;background:#19191a;color:white;min-height:37px;font-weight:480}
    .panel{background:#fff}
    header{font-size:1.43em;font-weight:430;letter-spacing:0}
    header .title{font-weight:430}
    nav,main{margin:5cqw 0}
    nav button{background:#f9f9f9;flex:1;flex-direction:column;padding:3cqw 0}
    main{display:grid;grid-template-columns:repeat(3,1fr);gap:2cqw}
    main button{height:38px;border:1px solid #777f8c33;border-radius:3cqw}
    [aria-pressed=true]{background:#242321;color:white}
    nav [aria-pressed=true]{background:#3b3a39}
    .pill{width:100%;background:#dfff75;color:#101116}
    nav button{border-radius:4cqw}.pill{font-weight:430;border-radius:3.7cqw}.pill:disabled{background:#2c614c;color:white;opacity:1}
    @media (prefers-reduced-motion:reduce) {*,*::before,*::after {animation:none!important;transition:none!important}}
  </style>
  <section class="panel">
    <header class="row"><b class="title"></b></header><nav class="row"><button type="button"><small></small><b></b></button><button type="button"><small></small><b></b></button><button type="button"><small></small><b></b></button><button type="button"><small></small><b></b></button><button type="button"><small></small><b></b></button></nav><small>Available times · Local</small><main><button type="button" aria-pressed="true">09:00</button><button type="button" aria-pressed="false">10:30</button><button type="button" aria-pressed="false">12:00</button><button type="button" aria-pressed="false">14:00</button><button type="button" aria-pressed="false">15:30</button><button type="button" aria-pressed="false">17:00</button></main><button type="button" class="pill"></button>
  </section>`

  customElements.define(tag, class extends HTMLElement {
    static observedAttributes = ['session']

    constructor() {
      super()
      this.attachShadow({ mode: 'open' })
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }

    connectedCallback() { this.render() }
    disconnectedCallback() { this.cleanup?.() }
    attributeChangedCallback() { if (this.isConnected) this.render() }

    render() {
      this.cleanup?.()
      const root = this.shadowRoot
      root.replaceChildren(template.content.cloneNode(true))
      const $ = selector => root.querySelector(selector)
      const $$ = selector => Array.from(root.querySelectorAll(selector))
      const raw = this.getAttribute('session')?.trim()
      const initial = raw || "Studio tour"
      $('.title').textContent = initial
      const emit = detail => this.dispatchEvent(new CustomEvent('slot-confirm', {
        bubbles: true, composed: true, detail
      }))
      const flash = (node, y=5, delay=0) => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
        node.getAnimations().filter(a=>a.id==='reveal').forEach(a=>a.cancel())
        node.animate([{opacity:.24,translate:'0 '+y+'px'}, {opacity:1,translate:'0 0'}],
          {id:'reveal',duration:310,delay,fill:'backwards',easing:'cubic-bezier(.2,.78,.22,1)'})
      }
      const select = (items, index) => items.forEach((item, i) =>
        item.setAttribute('aria-pressed', String(i === index)))

      const days=$$('nav button'),slots=$$('main button'),submit=$('.pill')
      const dates=days.map((b,i)=>{
        const d=new Date()
        d.setDate(d.getDate()+1+i)
        b.firstChild.textContent=d.toLocaleString('en-US',{weekday:'short'})
        b.lastChild.textContent=d.getDate()
        return d.toLocaleDateString('sv-SE')
      })
      let day=0,time=0
      function draw(){
        select(days,day);select(slots,time)
        slots.forEach((b,i)=>b.disabled=i===(day+2)%6)
        submit.textContent='Select '+dates[day].slice(5)+' · '+slots[time].textContent
        submit.disabled=false
        flash(submit,3)
        slots.forEach((b,i)=>{if(!b.disabled)flash(b,4,i*17)})
      }
      days.forEach((b,i)=>b.onclick=()=>{day=i;time=(i+2)%6===0?1:0;draw()})
      slots.forEach((b,i)=>b.onclick=()=>{time=i;draw()})
      submit.onclick=()=>{
        submit.disabled=true;submit.textContent='✓ Selected'
        emit({session:initial,date:dates[day],time:slots[time].textContent})
      }
      draw()
    }
  })
})();

(() => {
  const tag = 'motion-tide-slider';
  if (customElements.get(tag)) return;

  class TideSliderControl extends HTMLElement {
    static observedAttributes = ["value"];
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      // Focus stays on the control during drag. Only keyboard navigation needs a ring.
      const keyboard = () => this.removeAttribute('data-mk-pointer');
      this.addEventListener('pointerdown', () => {
        this.setAttribute('data-mk-pointer', '');
      }, true);
      this.addEventListener('keydown', event => {
        if (/^(Tab|Arrow|Home|End|Page)/.test(event.key)) keyboard();
      }, true);
      this.addEventListener('blur', keyboard);
    }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.release?.(); }
    attributeChangedCallback(_,previous,next) {
      if (this.isConnected && previous!==next) this.mount();
    }
    mount() {
      this.release?.();
      const root=this.shadowRoot;
      root.innerHTML=`<style>
        :host{-webkit-tap-highlight-color:transparent}
        :host([data-mk-pointer]) :is(:focus,:focus-within){outline:none!important}
        :host{display:block;width:min(166px,100%);container-type:inline-size;font:430 15px/1.38 "Inter Tight",-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","PingFang SC",system-ui,sans-serif;letter-spacing:0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;color:#20211f;color-scheme:light;text-align:left}
        *{box-sizing:border-box}
        button,input{font:inherit;letter-spacing:inherit;color:inherit}
        button{border:0;background:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:scale .24s cubic-bezier(.17,.84,.32,1.15),transform .28s cubic-bezier(.2,1.14,.4,1),color .17s,background-color .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}
        button:active:not(:disabled){scale:.965;transition-duration:.085s}button:disabled{opacity:.45;cursor:default}
        :focus-visible{outline:2px solid #3869b8;outline-offset:3px}
        svg{display:block;flex:none}
        b{font-weight:480}
        strong{font-weight:480;letter-spacing:0}
        [hidden]{display:none!important}
        .wrap{display:grid;place-items:center}
        .row{display:flex;align-items:center;gap:10px}
        .between{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .paper{background:#fff;border:1px solid #777f8c33;box-shadow:0 2px 3px #191d1604;border-radius:21px;padding:22px}
        .sub{font-size:12px;letter-spacing:0;font-weight:430;color:#72746f}
        @keyframes lift{from{opacity:.12;transform:translateY(4px) scale(.985)}to{opacity:1;transform:none}}

        article{position:relative;background:#dcdcdc;height:238px;border-radius:40px;overflow:hidden;color:white;box-shadow:inset 0 1px 3px #121b2012}
        article:after{content:"";pointer-events:none;position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 18px 8px white}
        :host(:not([data-mk-pointer])) article:has(input:focus-visible){outline:2px solid #3869b8;outline-offset:4px}
        output{position:absolute;bottom:28px;font-size:41px;font-weight:500;letter-spacing:0}
        section{position:absolute;width:100%;height:106.3%;background:linear-gradient(#37f45d,#087d00);transition:top .15s cubic-bezier(.16,.7,.34,1)}
        section svg{position:absolute;bottom:calc(100% - 1px);width:200%;height:24px;animation:swell 3.6s linear infinite}
        section svg:first-child{opacity:.18;animation-duration:2.4s;animation-direction:reverse}
        input{position:absolute;inset:0;margin:0;opacity:0;width:100%;height:100%;writing-mode:vertical-lr;direction:rtl;cursor:ns-resize}
        @keyframes swell{to{translate:-50% 0}}
        output{transition:scale .22s,color .16s}article:active output{scale:1.04}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
      </style>
      <article class="wrap"><section><svg viewBox="0 0 200 25" preserveAspectRatio="none"><path fill="#37f45d" d="M0 12Q25 -10 50 12T100 12T150 12T200 12V25H0Z"/></svg><svg viewBox="0 0 200 25" preserveAspectRatio="none"><path fill="#37f45d" d="M0 12Q25 -10 50 12T100 12T150 12T200 12V25H0Z"/></svg></section><output></output><input type="range" aria-label="Level"></article>`;
      const $=selector=>root.querySelector(selector);
      const $$=selector=>Array.from(root.querySelectorAll(selector));
      const attr=(key,fallback)=>this.getAttribute(key)??fallback;
      const num=(key,fallback,min,max)=>{
        const n=Number(attr(key,fallback));
        return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
      };
      const emit=detail=>this.dispatchEvent(new CustomEvent('tide-change',{detail,bubbles:true,composed:true}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const cleanup=[];
      this.release=()=>cleanup.splice(0).forEach(fn=>fn());
      const input=$('input');
      input.value=num('value',62,0,100);
      function set(e){
       const value=+input.value;
       $('section').style.top=(100-value)*1.09+5+'%';
       $('output').textContent=value+'%';
       $('output').style.color=value<34?'#19391f':'white';
       input.setAttribute('aria-valuetext',value+'%');
       if(e)emit({value});
      }
      input.oninput=set;set();
    }
  }
  customElements.define(tag,TideSliderControl);
})();
