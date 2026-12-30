/*
MIT License

Copyright (c) 2026 Minwook Shin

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
"use client";
import * as React from "react";
export function AvatarStack({
  names = ["Minwook", "Alex", "John", "Rae"],
  onSelect,
}: {
  names?: string[];
  onSelect?: (index: number) => void;
}) {
  const [index, set] = React.useState(-1);

  return (
    <div className="juAvatarStack stackJ">
      <style>{`
.juAvatarStack{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juAvatarStack,.juAvatarStack *{box-sizing:border-box}
.juAvatarStack :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juAvatarStack button,.juAvatarStack .jr{display:flex;gap:7px;align-items:center}
.juAvatarStack button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juAvatarStack button:hover{background-color:var(--fog)}
.juAvatarStack button:active{scale:.91 .85;transition-duration:.09s}
.juAvatarStack button:disabled{opacity:.45;cursor:default}
.juAvatarStack :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juAvatarStack .roundJ{flex:none;width:36px;height:36px;padding:0}
.juAvatarStack .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juAvatarStack .softJ{background:var(--fog)}
.juAvatarStack .mutedJ{opacity:.63;font-size:12px}
.juAvatarStack .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juAvatarStack.stackJ{flex-direction:column;align-items:stretch}
.juAvatarStack .popJ{animation:AvatarStackpop .46s both}
@keyframes AvatarStackpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juAvatarStack{align-items:center!important;width:auto;padding:18px}.juAvatarStack .jr{gap:0;justify-content:center}.juAvatarStack button{width:38px;height:38px;padding:0;font-size:16px;color:#fff;border-radius:50%;border:3px solid var(--paperJ);transition:margin .42s var(--give),transform .38s var(--give)}.juAvatarStack button+button{margin-left:-11px}.juAvatarStack .jr:is(:hover,:focus-within) button{margin-left:0}.juAvatarStack button:is(:hover,[aria-pressed=true]){transform:translateY(-5px) scale(1.1);z-index:2}
.juAvatarStack button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juAvatarStack button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juAvatarStack button:disabled{scale:1}
.juAvatarStack button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juAvatarStack button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juAvatarStack .jr>svg,.juAvatarStack button>svg{flex-shrink:0}
.juAvatarStack{min-width:min(100%,200px);gap:10px}.juAvatarStack .jr{min-height:42px}.juAvatarStack button{transition:margin .44s var(--give),transform .4s var(--give),scale .37s var(--give)}.juAvatarStack button:active{transform:translateY(1px) scale(1.06,.85)}.juAvatarStack .popJ{max-width:100%;overflow-wrap:anywhere}
@media(prefers-reduced-motion:reduce){.juAvatarStack,.juAvatarStack *,.juAvatarStack *::after,.juAvatarStack *::before{transition:none!important;animation:none!important}}`}</style>
      <div className="jr">
        {names.slice(0, 5).map((name, i) => (
          <button
            type="button"
            key={i}
            aria-label={name}
            aria-pressed={index === i}
            onClick={() => {
              set(i);
              onSelect?.(i);
            }}
            style={{
              background: [
                "#977aff",
                "#339cff",
                "#22ca91",
                "#ff4769",
                "#ff783c",
              ][i],
            }}
          >
            {Array.from(name)[0]}
          </button>
        ))}
      </div>
      <span key={index} className="popJ" aria-live="polite">
        {names[index] ?? names.length + " members"}
      </span>
    </div>
  );
}
