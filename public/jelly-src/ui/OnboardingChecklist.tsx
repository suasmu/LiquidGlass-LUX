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
import { JellyCheck, JellyPlan } from "madeofjelly";
export function OnboardingChecklist({
  steps = ["Create workspace", "Invite a teammate", "Start a project"],
  onChange,
}: {
  steps?: string[];
  onChange?: (completed: number[]) => void;
}) {
  const [keys, setKeys] = React.useState<string[]>([]);
  const occurrences = new Map<string, number>();
  const ids = steps.map((label) => {
    const order = occurrences.get(label) ?? 0;
    occurrences.set(label, order + 1);
    return JSON.stringify([label, order]);
  });
  const selected = new Set(keys);
  const done = ids.flatMap((id, i) => (selected.has(id) ? [i] : []));
  function set(indices: number[]) {
    setKeys(indices.map((i) => ids[i]));
  }

  return (
    <div className="juOnboardingChecklist stackJ">
      <style>{`
.juOnboardingChecklist{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juOnboardingChecklist,.juOnboardingChecklist *{box-sizing:border-box}
.juOnboardingChecklist :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juOnboardingChecklist button,.juOnboardingChecklist .jr{display:flex;gap:7px;align-items:center}
.juOnboardingChecklist button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juOnboardingChecklist button:hover{background-color:var(--fog)}
.juOnboardingChecklist button:active{scale:.91 .85;transition-duration:.09s}
.juOnboardingChecklist button:disabled{opacity:.45;cursor:default}
.juOnboardingChecklist :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juOnboardingChecklist .roundJ{flex:none;width:36px;height:36px;padding:0}
.juOnboardingChecklist .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juOnboardingChecklist .softJ{background:var(--fog)}
.juOnboardingChecklist .mutedJ{opacity:.63;font-size:12px}
.juOnboardingChecklist .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juOnboardingChecklist.stackJ{flex-direction:column;align-items:stretch}
.juOnboardingChecklist .popJ{animation:OnboardingChecklistpop .46s both}
@keyframes OnboardingChecklistpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juOnboardingChecklist .track{height:6px;border-radius:10px;background:var(--fog);overflow:hidden}.juOnboardingChecklist i{display:block;height:100%;background:#22ca91;border-radius:8px;transition:width .52s var(--give)}.juOnboardingChecklist b{width:19px;height:19px;border-radius:50%;box-shadow:inset 0 0 0 2px #9797ac55}.juOnboardingChecklist button{width:100%;font-size:13px;justify-content:flex-start;padding:0 3px}.juOnboardingChecklist button[aria-pressed=true]{text-decoration:line-through;opacity:.72}.juOnboardingChecklist .steps{overflow:auto;max-height:114px}
.juOnboardingChecklist button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juOnboardingChecklist button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juOnboardingChecklist button:disabled{scale:1}
.juOnboardingChecklist button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juOnboardingChecklist button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juOnboardingChecklist .jr>svg,.juOnboardingChecklist button>svg{flex-shrink:0}
.juOnboardingChecklist .steps button{gap:9px;padding-inline:6px;text-align:left}.juOnboardingChecklist .steps b{flex:none;transition:scale .38s var(--give),background .2s}.juOnboardingChecklist button:hover b{scale:1.12;background:#22ca9120}.juOnboardingChecklist .steps .popJ{display:grid}
.juOnboardingChecklist button{overflow-wrap:anywhere}.juOnboardingChecklist button>*{flex-shrink:0}
@media(prefers-reduced-motion:reduce){.juOnboardingChecklist,.juOnboardingChecklist *,.juOnboardingChecklist *::after,.juOnboardingChecklist *::before{transition:none!important;animation:none!important}}`}</style>
      <div className="jr">
        <JellyPlan size={22} />
        <span className="growJ">
          {steps.length > 0 && done.length === steps.length
            ? "All set!"
            : "Getting started"}
        </span>
        <span key={done.length} className="popJ">
          {done.length}/{steps.length}
        </span>
      </div>
      <div className="track">
        <i
          style={{
            width: (100 * done.length) / Math.max(1, steps.length) + "%",
          }}
        />
      </div>
      <div className="steps">
        {steps.map((x, i) => {
          const yes = done.includes(i);
          return (
            <button
              type="button"
              key={ids[i]}
              aria-pressed={yes}
              onClick={() => {
                const n = yes ? done.filter((k) => k !== i) : [...done, i];
                set(n);
                onChange?.(n);
              }}
            >
              {yes ? (
                <span className="popJ">
                  <JellyCheck size={19} />
                </span>
              ) : (
                <b />
              )}
              {x}
            </button>
          );
        })}
      </div>
    </div>
  );
}
