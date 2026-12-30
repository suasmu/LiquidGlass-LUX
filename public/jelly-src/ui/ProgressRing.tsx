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
type Props = {
  value?: number;
  defaultValue?: number;
  step?: number;
  onChange?: (value: number) => void;
};
export function ProgressRing({
  value,
  defaultValue = 60,
  step = 20,
  onChange,
}: Props) {
  const [current, set] = React.useState(defaultValue);
  const v = Math.min(100, Math.max(0, Math.round(value ?? current)));
  function advance() {
    const next = v === 100 ? 0 : Math.min(100, v + Math.max(1, step));
    set(next);
    onChange?.(next);
  }
  return (
    <div className="juProgressRing">
      <style>{`
.juProgressRing{--snap:cubic-bezier(.22,1.55,.34,1);--text:var(--jelly-ink,#191920);--bg:var(--jelly-fill,#fff);--muted:color-mix(in srgb,var(--text) 58%,var(--bg));--wash:color-mix(in srgb,var(--text) 6%,var(--bg));display:inline-grid;position:relative;max-width:100%;color:var(--text);letter-spacing:-.025em;font-size:15px;font-weight:600;line-height:1.2;text-align:left}
.juProgressRing *{box-sizing:border-box}
.juProgressRing .shell{display:flex;align-items:center;justify-content:center;gap:10px;position:relative;padding:12px 17px;border-radius:26px;background:var(--bg);color:var(--text);max-width:100%;min-width:0}
.juProgressRing button{display:inline-flex;align-items:center;justify-content:center;position:relative;gap:6px;padding:0;border:0;background:none;font:inherit;color:inherit;letter-spacing:inherit;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:transform .48s var(--snap),background-color .23s,color .23s}
.juProgressRing button:focus-visible{outline:2px solid var(--text);outline-offset:3px}
.juProgressRing button:hover:not(:disabled){transform:scale(1.035)}
.juProgressRing button:active:not(:disabled){transform:scale(1.025,.9);transition-duration:90ms}
.juProgressRing button:disabled{cursor:default}
.juProgressRing svg{flex:none;display:block}
.juProgressRing .soft{background:var(--wash);border-radius:99px;width:34px;height:34px;font-size:19px}
.juProgressRing .stack{display:grid;gap:3px;text-align:left}
.juProgressRing small{color:var(--muted);font-size:12px;font-weight:500;letter-spacing:-.015em;line-height:1.3}
.juProgressRing .rise{display:inline-flex;align-items:center;justify-content:center;gap:5px;animation:ProgressRingrise .53s both}
@keyframes ProgressRingrise{0%{opacity:0;filter:blur(3px);transform:translateY(5px) scale(1.06,.78)}48%{opacity:1;filter:none;transform:translateY(-1px) scale(.97,1.09)}73%{transform:scale(1.02,.97)}100%{transform:none}}

.juProgressRing .shell{border-radius:50%;padding:9px}
.juProgressRing .arc{stroke:#339cff;transition:stroke-dashoffset .64s cubic-bezier(.19,.8,.23,1),stroke .4s}
.juProgressRing .read{position:absolute;display:grid;place-items:center;inset:0;font-size:19px;letter-spacing:-.055em;font-variant-numeric:tabular-nums}
.juProgressRing [data-done=true] .arc{stroke:#19c989}
.juProgressRing .read svg{width:33px;height:33px;color:#19c989}
.juProgressRing [data-done=true] .rise{animation-delay:.21s}
.juProgressRing [data-done=true] .progress-graphic{animation:ProgressRingwin .64s .22s}
@keyframes ProgressRingwin{35%{transform:scale(1.13) rotate(8deg)}67%{transform:scale(.95) rotate(-4deg)}}
@media(prefers-reduced-motion:reduce){.juProgressRing, .juProgressRing *, .juProgressRing *::before, .juProgressRing *::after{animation:none!important;transition:none!important;transform:none!important}}
`}</style>
      <button
        type="button"
        className="shell"
        onClick={advance}
        data-done={v === 100}
        aria-label={
          v === 100 ? "Reset progress" : "Advance progress, " + v + "%"
        }
      >
        <svg className="progress-graphic" width="82" height="82" viewBox="0 0 82 82" aria-hidden="true">
          <g fill="none" strokeWidth="8">
            <circle cx="41" cy="41" r="34" stroke="var(--wash)" />
            <circle
              className="arc"
              cx="41"
              cy="41"
              r="34"
              transform="rotate(-90 41 41)"
              opacity={v === 0 ? 0 : 1}
              strokeLinecap="round"
              strokeDasharray={68 * Math.PI}
              strokeDashoffset={(1 - v / 100) * 68 * Math.PI}
            />
          </g>
        </svg>
        <span className="read" aria-live="polite">
          <span key={v} className="rise">
            {v === 100 ? (
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 20 20"
              >
                <path
                  fill="none"
                  d="M4 10l4 4 8-9"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              v + "%"
            )}
          </span>
        </span>
      </button>
    </div>
  );
}
