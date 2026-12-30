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
type Props = { title?: string; onReveal?: () => void };
export function AchievementUnlock({ title = "Early bird", onReveal }: Props) {
  const [open, set] = React.useState(false);
  return (
    <div className="juAchievementUnlock">
      <style>{`
.juAchievementUnlock{--snap:cubic-bezier(.22,1.55,.34,1);--text:var(--jelly-ink,#191920);--bg:var(--jelly-fill,#fff);--muted:color-mix(in srgb,var(--text) 58%,var(--bg));--wash:color-mix(in srgb,var(--text) 6%,var(--bg));display:inline-grid;position:relative;max-width:100%;color:var(--text);letter-spacing:-.025em;font-size:15px;font-weight:600;line-height:1.2;text-align:left}
.juAchievementUnlock *{box-sizing:border-box}
.juAchievementUnlock .shell{display:flex;align-items:center;justify-content:center;gap:10px;position:relative;padding:12px 17px;border-radius:26px;background:var(--bg);color:var(--text);max-width:100%;min-width:0}
.juAchievementUnlock button{display:inline-flex;align-items:center;justify-content:center;position:relative;gap:6px;padding:0;border:0;background:none;font:inherit;color:inherit;letter-spacing:inherit;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:transform .48s var(--snap),background-color .23s,color .23s}
.juAchievementUnlock button:focus-visible{outline:2px solid var(--text);outline-offset:3px}
.juAchievementUnlock button:hover:not(:disabled){transform:scale(1.035)}
.juAchievementUnlock button:active:not(:disabled){transform:scale(1.025,.9);transition-duration:90ms}
.juAchievementUnlock button:disabled{cursor:default}
.juAchievementUnlock svg{flex:none;display:block}
.juAchievementUnlock .soft{background:var(--wash);border-radius:99px;width:34px;height:34px;font-size:19px}
.juAchievementUnlock .stack{display:grid;gap:3px;text-align:left}
.juAchievementUnlock small{color:var(--muted);font-size:12px;font-weight:500;letter-spacing:-.015em;line-height:1.3}
.juAchievementUnlock .rise{display:inline-flex;align-items:center;justify-content:center;gap:5px;animation:AchievementUnlockrise .53s both}
@keyframes AchievementUnlockrise{0%{opacity:0;filter:blur(3px);transform:translateY(5px) scale(1.06,.78)}48%{opacity:1;filter:none;transform:translateY(-1px) scale(.97,1.09)}73%{transform:scale(1.02,.97)}100%{transform:none}}

.juAchievementUnlock .shell{width:213px;padding:11px 15px 11px 10px;border-radius:23px}
.juAchievementUnlock .stack{flex:1;overflow-wrap:anywhere}
.juAchievementUnlock .stack .rise{justify-content:flex-start}
.juAchievementUnlock .medal{width:49px;height:49px;border-radius:17px;display:grid;place-items:center;background:#ffc5442a;animation:AchievementUnlockrise .5s}
.juAchievementUnlock .arrow{font-size:24px;color:var(--muted);transition:transform .55s var(--snap)}
.juAchievementUnlock [data-open=true] .arrow{transform:rotate(90deg)}
.juAchievementUnlock [data-open=true] .medal{background:#977aff20;animation:AchievementUnlockflip .9s both}
.juAchievementUnlock [data-open=true] small{color:#9666f2}
.juAchievementUnlock button:hover .medal svg{rotate:-9deg}
.juAchievementUnlock .medal svg{transition:rotate .4s var(--snap)}
@keyframes AchievementUnlockflip{0%{transform:scale(.75,.55)}35%{transform:translateY(-10px) rotate(-16deg) scale(1.17)}58%{transform:translateY(2px) rotate(9deg) scale(.99,.88)}80%{transform:rotate(-4deg) scale(1,1.04)}}
@media(prefers-reduced-motion:reduce){.juAchievementUnlock, .juAchievementUnlock *, .juAchievementUnlock *::before, .juAchievementUnlock *::after{animation:none!important;transition:none!important;transform:none!important}}
`}</style>
      <button
        type="button"
        className="shell"
        aria-expanded={open}
        onClick={() => {
          if (!open) onReveal?.();
          set(!open);
        }}
        data-open={open}
      >
        <span className="medal" key={String(open)}>
          {open ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="34"
              height="34"
              aria-hidden="true"
              data-color="#FFC544"
              viewBox="-12 -12 24 24"
              style={{ overflow: "visible" }}
            >
              <g xmlns="http://www.w3.org/2000/svg">
                <path
                  fill="#FF4769"
                  d="M-8-8Q-9-10.6-6.2-10.6H-3Q-2-10.6-1.5-9L2-2L-3 1Z"
                />
                <path
                  fill="#339CFF"
                  d="M8-8Q9-10.6 6.2-10.6H3Q2-10.6 1.5-9L-2-2L3 1Z"
                />
                <g opacity="1">
                  <circle cx="0" cy="3" r="7.8" fill="#FFC544" />
                  <circle cx="0" cy="3" r="5.65" fill="#FF982C" />
                  <path
                    d="M-1.7 1.3L.6.1V6"
                    stroke="white"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </g>
              </g>
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              aria-hidden="true"
              data-color="#FFC544"
              viewBox="-12 -12 24 24"
              style={{ overflow: "visible" }}
            >
              <g xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M-5-6.9H-9Q-11-7-10-3Q-9 1-5 1"
                  stroke="#FF982C"
                  strokeWidth="2.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <path
                  d="M5-6.9H9Q11-7 10-3Q9 1 5 1"
                  stroke="#FF982C"
                  strokeWidth="2.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <rect
                  x="-1.9"
                  y="1"
                  width="3.8"
                  height="8"
                  rx="1.7"
                  fill="#FF982C"
                />
                <rect
                  x="-6"
                  y="7"
                  width="12"
                  height="3.8"
                  rx="1.9"
                  fill="#FFC544"
                />
                <path
                  fill="#FFC544"
                  d="M-7.1-7.8Q-7.1-10-4.6-10H4.6Q7.1-10 7.1-7.8V-3C7.1 6.8-7.1 6.8-7.1-3Z"
                />
                <g opacity="1">
                  <g transform="translate(0 -3.6) scale(0.76)">
                    <path
                      fill="#fff"
                      d="M-1.5-3Q0-6.9 1.5-3L2-2.2Q7-2 3.9.9L3 1.7Q4.6 6.8 0 4Q-4.6 6.8-3 1.7L-3.9.9Q-7-2-2-2.2Z"
                    />
                  </g>
                </g>
              </g>
            </svg>
          )}
        </span>
        <span className="stack">
          <small>{open ? "Unlocked" : "New badge"}</small>
          <span key={Number(open)} className="rise">
            {open ? title : "Reveal award"}
          </span>
        </span>
        <span className="arrow" aria-hidden="true">
          ›
        </span>
      </button>
    </div>
  );
}
