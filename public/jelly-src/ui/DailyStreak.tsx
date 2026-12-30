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
  days?: number;
  checkedIn?: boolean;
  onCheckIn?: (days: number) => void;
};
export function DailyStreak({ days = 6, checkedIn, onCheckIn }: Props) {
  const [done, set] = React.useState(false);
  const active = checkedIn ?? done;
  const count = Math.max(0, Math.floor(days)) + Number(active);
  const filled = count === 0 ? 0 : ((count - 1) % 7) + 1;
  return (
    <div className="juDailyStreak">
      <style>{`
.juDailyStreak{--snap:cubic-bezier(.22,1.55,.34,1);--text:var(--jelly-ink,#191920);--bg:var(--jelly-fill,#fff);--muted:color-mix(in srgb,var(--text) 58%,var(--bg));--wash:color-mix(in srgb,var(--text) 6%,var(--bg));display:inline-grid;position:relative;max-width:100%;color:var(--text);letter-spacing:-.025em;font-size:15px;font-weight:600;line-height:1.2;text-align:left}
.juDailyStreak *{box-sizing:border-box}
.juDailyStreak .shell{display:flex;align-items:center;justify-content:center;gap:10px;position:relative;padding:12px 17px;border-radius:26px;background:var(--bg);color:var(--text);max-width:100%;min-width:0}
.juDailyStreak button{display:inline-flex;align-items:center;justify-content:center;position:relative;gap:6px;padding:0;border:0;background:none;font:inherit;color:inherit;letter-spacing:inherit;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:transform .48s var(--snap),background-color .23s,color .23s}
.juDailyStreak button:focus-visible{outline:2px solid var(--text);outline-offset:3px}
.juDailyStreak button:hover:not(:disabled){transform:scale(1.035)}
.juDailyStreak button:active:not(:disabled){transform:scale(1.025,.9);transition-duration:90ms}
.juDailyStreak button:disabled{cursor:default}
.juDailyStreak svg{flex:none;display:block}
.juDailyStreak .soft{background:var(--wash);border-radius:99px;width:34px;height:34px;font-size:19px}
.juDailyStreak .stack{display:grid;gap:3px;text-align:left}
.juDailyStreak small{color:var(--muted);font-size:12px;font-weight:500;letter-spacing:-.015em;line-height:1.3}
.juDailyStreak .rise{display:inline-flex;align-items:center;justify-content:center;gap:5px;animation:DailyStreakrise .53s both}
@keyframes DailyStreakrise{0%{opacity:0;filter:blur(3px);transform:translateY(5px) scale(1.06,.78)}48%{opacity:1;filter:none;transform:translateY(-1px) scale(.97,1.09)}73%{transform:scale(1.02,.97)}100%{transform:none}}

.juDailyStreak .shell{width:250px;display:grid;gap:13px;padding:13px 16px 16px;border-radius:23px}
.juDailyStreak .top,.juDailyStreak .days{display:flex;gap:6px;align-items:center}
.juDailyStreak .add{margin-left:auto;font-size:21px;color:#ff602d}
.juDailyStreak .days span{display:grid;place-items:center;background:var(--wash);color:var(--muted);height:26px;width:26px;border-radius:50%;font-size:12px}
.juDailyStreak .days [data-filled=true]{background:#ff692e;color:white}
.juDailyStreak .days [data-last=true]{animation:DailyStreakrise .55s .18s both}
.juDailyStreak [data-on=true] .flame{animation:DailyStreakburn .82s;transform-origin:50% 90%}
.juDailyStreak .flame{transition:transform .42s var(--snap)}
.juDailyStreak button:hover .flame{transform:rotate(-9deg)}
@keyframes DailyStreakburn{18%{transform:scale(1.25,.69)}42%{transform:rotate(12deg) scale(.97,1.55)}68%{transform:rotate(-8deg) scale(1.14,.94)}85%{transform:scale(1,1.09)}}
@media(prefers-reduced-motion:reduce){.juDailyStreak, .juDailyStreak *, .juDailyStreak *::before, .juDailyStreak *::after{animation:none!important;transition:none!important;transform:none!important}}
`}</style>
      <button
        type="button"
        className="shell"
        aria-label={
          active
            ? count + " day streak complete"
            : "Check in for day " + (count + 1)
        }
        disabled={active}
        onClick={() => {
          set(true);
          onCheckIn?.(count + 1);
        }}
        data-on={active}
      >
        <span className="top">
          <span className="flame">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="25"
              height="25"
              aria-hidden="true"
              data-color="#FF602D"
              viewBox="-12 -12 24 24"
              style={{ overflow: "visible" }}
            >
              <g xmlns="http://www.w3.org/2000/svg">
                <path
                  fill="#FF602D"
                  d="M-1-10.6C-2.6-11.8-3.2-10.6-3.2-9C-3-3.3-9.6-3.2-9.6 2.8C-9.6 13.9 9.7 13.8 9.7 2.3Q9.7-1.8 6.4-5.1C5-6.5 5.8-2 3.6-2.4Q3.3-7.5-1-10.6Z"
                />
                <path
                  fill="#FFC544"
                  d="M-.1-.6C-1.4 1.6-4.9 3.1-4.5 6.2C-4 12 5 11.8 5 5.9Q5 2.3 1.2-.9Q.4-1.7-.1-.6Z"
                />
              </g>
            </svg>
          </span>
          <span aria-live="polite">
            <span key={count} className="rise">
              {count} day streak
            </span>
          </span>
          <span className="add">
            {active ? (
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
              "+"
            )}
          </span>
        </span>
        <span className="days" aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => (
            <span
              key={i}
              data-filled={i < filled}
              data-last={active && i === filled - 1}
            >
              {i < filled ? (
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
                i + 1
              )}
            </span>
          ))}
        </span>
      </button>
    </div>
  );
}
