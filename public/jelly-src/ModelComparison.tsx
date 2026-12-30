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
import { JellyCheck, JellyModel } from "madeofjelly";
export function ModelComparison({
  answers = [
    ["A", "Ship today."],
    ["B", "Ready to go."],
  ],
  onVote,
}: {
  answers?: [[string, string], [string, string]];
  onVote?: (index: number) => void;
}) {
  const [winner, pick] = React.useState(-1);

  return (
    <div className="juModelComparison">
      <style>{`
.juModelComparison{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juModelComparison,.juModelComparison *{box-sizing:border-box}
.juModelComparison :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juModelComparison button,.juModelComparison .jr{display:flex;gap:7px;align-items:center}
.juModelComparison button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juModelComparison button:hover{background-color:var(--fog)}
.juModelComparison button:active{scale:.91 .85;transition-duration:.09s}
.juModelComparison button:disabled{opacity:.45;cursor:default}
.juModelComparison :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juModelComparison .roundJ{flex:none;width:36px;height:36px;padding:0}
.juModelComparison .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juModelComparison .softJ{background:var(--fog)}
.juModelComparison .mutedJ{opacity:.63;font-size:12px}
.juModelComparison .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juModelComparison.stackJ{flex-direction:column;align-items:stretch}
.juModelComparison .popJ{animation:ModelComparisonpop .46s both}
@keyframes ModelComparisonpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juModelComparison{padding:7px;align-items:stretch}.juModelComparison button{align-items:flex-start;flex-direction:column;text-align:left;flex:1;overflow-wrap:anywhere;padding:14px 10px;gap:15px;background:var(--fog);border-radius:18px;transition:flex .4s var(--give),background .3s}.juModelComparison button[aria-pressed=true]{flex:1.16;background:#22ca911e}
.juModelComparison button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juModelComparison button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juModelComparison button:disabled{scale:1}
.juModelComparison button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juModelComparison button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juModelComparison .jr>svg,.juModelComparison button>svg{flex-shrink:0}
.juModelComparison button{justify-content:flex-start;gap:12px;transition:flex .46s var(--give),background .2s,scale .4s var(--give)}.juModelComparison .jr{height:22px}.juModelComparison .jr .popJ{display:grid}.juModelComparison button:hover:not([aria-pressed=true]){background:#977aff1c}
@media(prefers-reduced-motion:reduce){.juModelComparison,.juModelComparison *,.juModelComparison *::after,.juModelComparison *::before{transition:none!important;animation:none!important}}`}</style>
      {answers.map(([label, answer], i) => (
        <button
          type="button"
          key={i}
          aria-pressed={winner === i}
          onClick={() => {
            pick(i);
            onVote?.(i);
          }}
        >
          <span className="jr">
            {winner === i ? (
              <span className="popJ">
                <JellyCheck size={20} />
              </span>
            ) : (
              <JellyModel size={20} color={i ? "#339cff" : "#977aff"} />
            )}
            {label}
          </span>
          {answer}
        </button>
      ))}
    </div>
  );
}
