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
import { JellyCheck, JellyMemory, JellyPlus } from "madeofjelly";
export function MemorySaved({
  text = "Prefer short replies",
  onChange,
}: {
  text?: string;
  onChange?: (saved: boolean) => void;
}) {
  const [saved, toggle] = React.useState(false);

  return (
    <div className="juMemorySaved">
      <style>{`
.juMemorySaved{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juMemorySaved,.juMemorySaved *{box-sizing:border-box}
.juMemorySaved :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juMemorySaved button,.juMemorySaved .jr{display:flex;gap:7px;align-items:center}
.juMemorySaved button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juMemorySaved button:hover{background-color:var(--fog)}
.juMemorySaved button:active{scale:.91 .85;transition-duration:.09s}
.juMemorySaved button:disabled{opacity:.45;cursor:default}
.juMemorySaved :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juMemorySaved .roundJ{flex:none;width:36px;height:36px;padding:0}
.juMemorySaved .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juMemorySaved .softJ{background:var(--fog)}
.juMemorySaved .mutedJ{opacity:.63;font-size:12px}
.juMemorySaved .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juMemorySaved.stackJ{flex-direction:column;align-items:stretch}
.juMemorySaved .popJ{animation:MemorySavedpop .46s both}
@keyframes MemorySavedpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juMemorySaved{padding:6px}.juMemorySaved button{width:100%;text-align:left;height:44px}.juMemorySaved .popJ{display:block}.juMemorySaved i{position:absolute;left:24px;aspect-ratio:1;width:9px;border-radius:50%;background:#977aff;animation:MemorySavedstore .52s ease-in both;opacity:0}@keyframes MemorySavedstore{0%{translate:145px 0;opacity:1}60%{translate:50px -24px;opacity:1}100%{translate:0 0;scale:.3}}
.juMemorySaved button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juMemorySaved button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juMemorySaved button:disabled{scale:1}
.juMemorySaved button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juMemorySaved button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juMemorySaved .jr>svg,.juMemorySaved button>svg{flex-shrink:0}
.juMemorySaved button{gap:10px;padding-inline:11px}.juMemorySaved i{pointer-events:none}.juMemorySaved button:hover{background:#977aff17}.juMemorySaved .popJ{line-height:1.36}
@media(prefers-reduced-motion:reduce){.juMemorySaved,.juMemorySaved *,.juMemorySaved *::after,.juMemorySaved *::before{transition:none!important;animation:none!important}}`}</style>
      <button
        type="button"
        aria-pressed={saved}
        onClick={() => {
          toggle(!saved);
          onChange?.(!saved);
        }}
      >
        <JellyMemory size={26} />
        <span className="growJ">
          <span key={String(saved)} className="popJ">
            {saved ? "Memory saved" : text}
          </span>
        </span>
        {saved ? <JellyCheck size={20} /> : <JellyPlus size={19} />}{" "}
        {saved && <i />}
      </button>
    </div>
  );
}
