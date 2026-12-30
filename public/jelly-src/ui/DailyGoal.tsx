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
  onChange?: (minutes: number) => void;
};
export function DailyGoal({ value, defaultValue = 15, onChange }: Props) {
  const [minutes, set] = React.useState(defaultValue);
  const v = value ?? minutes;
  const choices = [5, 10, 15, 30];
  const index = choices.indexOf(v);
  return (
    <div className="juDailyGoal">
      <style>{`
.juDailyGoal{--snap:cubic-bezier(.22,1.55,.34,1);--text:var(--jelly-ink,#191920);--bg:var(--jelly-fill,#fff);--muted:color-mix(in srgb,var(--text) 58%,var(--bg));--wash:color-mix(in srgb,var(--text) 6%,var(--bg));display:inline-grid;position:relative;max-width:100%;color:var(--text);letter-spacing:-.025em;font-size:15px;font-weight:600;line-height:1.2;text-align:left}
.juDailyGoal *{box-sizing:border-box}
.juDailyGoal .shell{display:flex;align-items:center;justify-content:center;gap:10px;position:relative;padding:12px 17px;border-radius:26px;background:var(--bg);color:var(--text);max-width:100%;min-width:0}
.juDailyGoal button{display:inline-flex;align-items:center;justify-content:center;position:relative;gap:6px;padding:0;border:0;background:none;font:inherit;color:inherit;letter-spacing:inherit;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:transform .48s var(--snap),background-color .23s,color .23s}
.juDailyGoal button:focus-visible{outline:2px solid var(--text);outline-offset:3px}
.juDailyGoal button:hover:not(:disabled){transform:scale(1.035)}
.juDailyGoal button:active:not(:disabled){transform:scale(1.025,.9);transition-duration:90ms}
.juDailyGoal button:disabled{cursor:default}
.juDailyGoal svg{flex:none;display:block}
.juDailyGoal .soft{background:var(--wash);border-radius:99px;width:34px;height:34px;font-size:19px}
.juDailyGoal .stack{display:grid;gap:3px;text-align:left}
.juDailyGoal small{color:var(--muted);font-size:12px;font-weight:500;letter-spacing:-.015em;line-height:1.3}
.juDailyGoal .rise{display:inline-flex;align-items:center;justify-content:center;gap:5px;animation:DailyGoalrise .53s both}
@keyframes DailyGoalrise{0%{opacity:0;filter:blur(3px);transform:translateY(5px) scale(1.06,.78)}48%{opacity:1;filter:none;transform:translateY(-1px) scale(.97,1.09)}73%{transform:scale(1.02,.97)}100%{transform:none}}

.juDailyGoal .shell{display:block;width:236px;border-radius:23px;padding:14px}
.juDailyGoal .heading{display:flex;align-items:center;gap:7px;padding:0 4px 12px}
.juDailyGoal small{margin-left:auto}
.juDailyGoal .track{position:relative;display:grid;grid-template-columns:repeat(4,1fr);background:var(--wash);border-radius:24px}
.juDailyGoal .slider{position:absolute;inset:3px auto 3px 0;margin-left:3px;width:calc(25% - 6px);background:#ff4769;border-radius:22px;transition:left .5s cubic-bezier(.23,1.24,.33,1)}
.juDailyGoal .track button{height:40px;border-radius:22px;color:var(--muted)}
.juDailyGoal .track [aria-pressed=true]{color:white;transition:color .18s .08s}
.juDailyGoal [aria-pressed=true] span{animation:DailyGoalrise .5s}
.juDailyGoal .track button:hover:not([aria-pressed=true]){color:var(--text);transform:translateY(-2px)}
@media(prefers-reduced-motion:reduce){.juDailyGoal, .juDailyGoal *, .juDailyGoal *::before, .juDailyGoal *::after{animation:none!important;transition:none!important;transform:none!important}}
`}</style>
      <div className="shell" role="group" aria-label="Daily goal in minutes">
        <span className="heading">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            aria-hidden="true"
            data-color="#FF4769"
            viewBox="-12 -12 24 24"
            style={{ overflow: "visible" }}
          >
            <g xmlns="http://www.w3.org/2000/svg">
              <g opacity="1">
                <circle cx="-0.8" cy="0.8" r="9.9" fill="#FF4769" />
                <circle cx="-0.8" cy="0.8" r="6.5" fill="#fff" />
                <circle cx="-0.8" cy="0.8" r="3.45" fill="#FF4769" />
              </g>
              <g opacity="1">
                <path
                  d="M-.8.8L8-8"
                  stroke="#302058"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <path
                  fill="#977AFF"
                  d="M4-5V-8Q4-9 7-11Q8-12 8.3-10L8.6-8.6L10.5-8.3Q12-8 11-7L8.4-4.6Q7.8-4 5-4Z"
                />
              </g>
            </g>
          </svg>
          Daily goal<small>minutes</small>
        </span>
        <div className="track">
          <span
            className="slider"
            hidden={index < 0}
            style={{ left: index * 25 + "%" }}
          />
          {choices.map((n) => (
            <button
              type="button"
              key={n}
              aria-pressed={v === n}
              aria-label={n + " minutes"}
              onClick={() => {
                set(n);
                onChange?.(n);
              }}
            >
              <span>{n}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
