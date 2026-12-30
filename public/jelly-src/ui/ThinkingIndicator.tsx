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
  active?: boolean;
  label?: string;
  completeLabel?: string;
  onChange?: (active: boolean) => void;
};
export function ThinkingIndicator({
  active,
  label = "Thinking",
  completeLabel = "Ready",
  onChange,
}: Props) {
  const [local, set] = React.useState(true);
  const busy = active ?? local;
  return (
    <div className="juThinkingIndicator">
      <style>{`
.juThinkingIndicator{--inkAI:var(--jelly-ink,#1b1b21);--baseAI:var(--jelly-fill,#fff);--softAI:color-mix(in srgb,var(--inkAI) 5.5%,var(--baseAI));--dimAI:color-mix(in srgb,var(--inkAI) 62%,var(--baseAI));--bounceAI:cubic-bezier(.19,1.58,.33,1);display:inline-grid;grid-template-columns:minmax(0,1fr);max-width:100%;position:relative;letter-spacing:-.024em;text-align:left;font-weight:570;font-size:15px;line-height:1.25;color:var(--inkAI)}
.juThinkingIndicator *,.juThinkingIndicator *::before,.juThinkingIndicator *::after{box-sizing:border-box}
.juThinkingIndicator .shell{display:flex;align-items:center;position:relative;background:var(--baseAI);color:inherit;padding:11px 14px;gap:10px;border-radius:28px;min-width:0;max-width:100%}
.juThinkingIndicator button,.juThinkingIndicator input{font:inherit;color:inherit;letter-spacing:inherit;min-width:0;outline-offset:3px}
.juThinkingIndicator button{cursor:pointer;touch-action:manipulation;display:inline-flex;justify-content:center;align-items:center;gap:6px;user-select:none;-webkit-tap-highlight-color:transparent;border:none;background:none;padding:0;transition:transform .29s var(--bounceAI),background-color .22s,color .22s}
.juThinkingIndicator button:focus-visible{outline:2px solid var(--dimAI)}
@media(hover:hover) and (pointer:fine){.juThinkingIndicator button:hover:not(:disabled){transform:scale(1.023)}}
.juThinkingIndicator button:active:not(:disabled){transform:scale(1.015,.91);transition-duration:105ms;transition-timing-function:cubic-bezier(.23,1,.32,1)}
.juThinkingIndicator button:disabled{cursor:default}
.juThinkingIndicator svg{display:block;flex:none}
.juThinkingIndicator .disc{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--softAI)}
@media(hover:hover) and (pointer:fine){.juThinkingIndicator .disc:hover{background:color-mix(in srgb,var(--inkAI) 10%,var(--baseAI))}}
.juThinkingIndicator .stack{display:grid;gap:3px;min-width:0;text-align:left}
.juThinkingIndicator small{font-size:12.5px;font-weight:510;color:var(--dimAI);letter-spacing:-.014em;line-height:1.3}
.juThinkingIndicator .pop{display:inline-flex;align-items:center;gap:5px;animation:ThinkingIndicatorRise .29s both}
.juThinkingIndicator .cut{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
.juThinkingIndicator .muted{color:var(--dimAI)}
@keyframes ThinkingIndicatorRise{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.02,.92)}46%{opacity:1;filter:blur(0);transform:translateY(-1px) scale(.994,1.045)}72%{transform:translateY(.4px) scale(1.01,.982)}100%{transform:none}}

.juThinkingIndicator .shell{padding:11px 16px 11px 11px;gap:9px;border-radius:32px}
.juThinkingIndicator .word{min-width:63px;text-align:center;overflow-wrap:anywhere}
.juThinkingIndicator .blob{position:relative;display:grid;flex:none;transform-origin:50% 90%;transition:transform .29s var(--bounceAI)}
.juThinkingIndicator .blob svg{grid-area:1/1}
.juThinkingIndicator .happy{opacity:0;transform:scaleY(.5);transition:opacity .12s,transform .26s var(--bounceAI)}
.juThinkingIndicator [data-busy=false] .happy{opacity:1;transform:none}
.juThinkingIndicator [data-busy=false] .eyes{opacity:0}
.juThinkingIndicator [data-busy=false] .blob{animation:ThinkingIndicatorland .43s both}
.juThinkingIndicator button:active .blob{transform:scale(1.15,.76)}
.juThinkingIndicator [data-busy=true] .blob svg:first-child{animation:ThinkingIndicatorbreathe 1.92s ease-in-out infinite;transform-origin:50% 86%}
.juThinkingIndicator [data-busy=true] .eyes{transform-box:fill-box;transform-origin:center;animation:ThinkingIndicatoreyes 3.84s infinite}
.juThinkingIndicator .dots{display:flex;align-items:center;justify-content:center;gap:3px;width:32px;position:relative;flex:none}
.juThinkingIndicator .drop{width:8px;height:8px;transition:transform .29s var(--bounceAI),opacity .14s}
.juThinkingIndicator .drop i{display:block;width:100%;height:100%;background:#ff4769;border-radius:50%}
.juThinkingIndicator [data-busy=true] .drop i{animation:ThinkingIndicatorbounce 1.28s infinite}
.juThinkingIndicator .drop:nth-child(2) i{animation-delay:.14s;background:#ff7892}
.juThinkingIndicator .drop:nth-child(3) i{animation-delay:.28s;background:#ffacbb}
.juThinkingIndicator [data-busy=false] .drop{opacity:0;transform:translateX(10px);transition:transform .16s,opacity .12s .08s}
.juThinkingIndicator [data-busy=false] .drop:nth-child(2){transform:none}
.juThinkingIndicator [data-busy=false] .drop:nth-child(3){transform:translateX(-10px)}
.juThinkingIndicator .seal{position:absolute;color:white;background:#17bf89;border-radius:50%;display:grid;place-items:center;width:22px;height:22px;transform:scale(.85);opacity:0;transition:opacity .12s,transform .2s}
.juThinkingIndicator [data-busy=false] .seal{opacity:1;transform:none;transition:opacity .14s .08s,transform .29s .08s var(--bounceAI)}
@keyframes ThinkingIndicatorland{0%{transform:scale(1.15,.78)}43%{transform:translateY(-2px) scale(.93,1.14) rotate(-6deg)}75%{transform:scale(1.045,.95)}}
@keyframes ThinkingIndicatorbreathe{0%,100%{transform:scale(1.05,.94)}40%{transform:translateY(-2px) rotate(5deg) scale(.97,1.08)}74%{transform:rotate(-4deg) scale(1.02,.99)}}
@keyframes ThinkingIndicatoreyes{0%,100%{transform:translateX(0)}31%,62%{transform:translateX(2px)}65%{transform:translateX(2px) scaleY(.1)}69%{transform:translateX(2px)}}
@keyframes ThinkingIndicatorbounce{0%,68%,100%{transform:scale(1)}12%{transform:scale(1.21,.73)}33%{transform:translateY(-5px) scale(.94,1.15)}52%{transform:scale(1.17,.81)}}

.juThinkingIndicator button[aria-label=Pause] rect{transform-box:fill-box;transform-origin:center;animation:ThinkingIndicatorbars .42s both}
.juThinkingIndicator button[aria-label=Pause] rect:last-child{animation-delay:55ms}
@keyframes ThinkingIndicatorbars{0%{transform:translateY(1.5px) scale(1.24,.52)}48%{transform:translateY(-1px) scale(.94,1.12)}74%{transform:scale(1.04,.95)}}
.juThinkingIndicator button:focus-visible{outline-offset:2px}
.juThinkingIndicator:has(button:focus-visible) *, .juThinkingIndicator button:focus-visible{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.juThinkingIndicator, .juThinkingIndicator *, .juThinkingIndicator *::after, .juThinkingIndicator *::before{animation:none!important;transition:none!important}}

`}</style>
      <button
        type="button"
        className="shell"
        data-busy={busy}
        disabled={active !== undefined && !onChange}
        aria-pressed={busy}
        onClick={() => {
          set(!busy);
          onChange?.(!busy);
        }}
      >
        <span className="blob">
          <svg aria-hidden="true" width="33" height="33" viewBox="0 0 40 40">
            <path
              fill="#ff4769"
              d="M3 25C4 11 9 5 20 5S36 12 37 25C38 34 31 37 26 33Q24 31 22 34Q19 37 15 34Q13 31 10 33C4 36 1 38 3 25Z"
            />
            <path
              className="eyes"
              stroke="#371830"
              strokeWidth="3.6"
              strokeLinecap="round"
              d="M15 18v3.5m10-3.5v3.5"
            />
          </svg>
          <svg
            className="happy"
            aria-hidden="true"
            width="33"
            height="33"
            viewBox="0 0 40 40"
          >
            <path
              d="M12.4 20q2.4-4.9 4.8 0m5.6 0q2.4-4.9 4.8 0"
              fill="none"
              stroke="#42152f"
              strokeWidth="2.9"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <span className="word" aria-live="polite">
          <span key={String(busy)} className="pop">
            {busy ? label : completeLabel}
          </span>
        </span>
        <span className="dots" aria-hidden="true">
          {[0, 1, 2].map((j) => (
            <span className="drop" key={j}>
              <i />
            </span>
          ))}
          <span className="seal">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              aria-hidden="true"
              data-color="currentColor"
              viewBox="-12 -12 24 24"
              style={{ overflow: "visible" }}
            >
              <g xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M-4.9-.05L-1.38 3.55 5.06-3.49"
                  stroke="currentColor"
                  strokeWidth="3.08"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </g>
            </svg>
          </span>
        </span>
      </button>
    </div>
  );
}
