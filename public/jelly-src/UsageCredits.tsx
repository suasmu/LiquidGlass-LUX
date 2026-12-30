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
  limit?: number;
  initial?: number;
  cost?: number;
  remaining?: number;
  onSpend?: (amount: number) => void;
};
export function UsageCredits({
  limit = 100,
  initial = 75,
  cost = 15,
  remaining,
  onSpend,
}: Props) {
  const [balance, set] = React.useState(initial);
  const value = Math.max(0, remaining ?? balance);
  const ratio = Math.min(1, value / Math.max(limit, 1));
  const [preview, show] = React.useState(false);
  return (
    <div className="juUsageCredits">
      <style>{`
.juUsageCredits{--inkAI:var(--jelly-ink,#1b1b21);--baseAI:var(--jelly-fill,#fff);--softAI:color-mix(in srgb,var(--inkAI) 5.5%,var(--baseAI));--dimAI:color-mix(in srgb,var(--inkAI) 62%,var(--baseAI));--bounceAI:cubic-bezier(.19,1.58,.33,1);display:inline-grid;grid-template-columns:minmax(0,1fr);max-width:100%;position:relative;letter-spacing:-.024em;text-align:left;font-weight:570;font-size:15px;line-height:1.25;color:var(--inkAI)}
.juUsageCredits *,.juUsageCredits *::before,.juUsageCredits *::after{box-sizing:border-box}
.juUsageCredits .shell{display:flex;align-items:center;position:relative;background:var(--baseAI);color:inherit;padding:11px 14px;gap:10px;border-radius:28px;min-width:0;max-width:100%}
.juUsageCredits button,.juUsageCredits input{font:inherit;color:inherit;letter-spacing:inherit;min-width:0;outline-offset:3px}
.juUsageCredits button{cursor:pointer;touch-action:manipulation;display:inline-flex;justify-content:center;align-items:center;gap:6px;user-select:none;-webkit-tap-highlight-color:transparent;border:none;background:none;padding:0;transition:transform .29s var(--bounceAI),background-color .22s,color .22s}
.juUsageCredits button:focus-visible{outline:2px solid var(--dimAI)}
@media(hover:hover) and (pointer:fine){.juUsageCredits button:hover:not(:disabled){transform:scale(1.023)}}
.juUsageCredits button:active:not(:disabled){transform:scale(1.015,.91);transition-duration:105ms;transition-timing-function:cubic-bezier(.23,1,.32,1)}
.juUsageCredits button:disabled{cursor:default}
.juUsageCredits svg{display:block;flex:none}
.juUsageCredits .disc{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--softAI)}
@media(hover:hover) and (pointer:fine){.juUsageCredits .disc:hover{background:color-mix(in srgb,var(--inkAI) 10%,var(--baseAI))}}
.juUsageCredits .stack{display:grid;gap:3px;min-width:0;text-align:left}
.juUsageCredits small{font-size:12.5px;font-weight:510;color:var(--dimAI);letter-spacing:-.014em;line-height:1.3}
.juUsageCredits .pop{display:inline-flex;align-items:center;gap:5px;animation:UsageCreditsRise .29s both}
.juUsageCredits .cut{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
.juUsageCredits .muted{color:var(--dimAI)}
@keyframes UsageCreditsRise{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.02,.92)}46%{opacity:1;filter:blur(0);transform:translateY(-1px) scale(.994,1.045)}72%{transform:translateY(.4px) scale(1.01,.982)}100%{transform:none}}

.juUsageCredits .shell{display:grid;gap:11px;border-radius:24px;width:246px;padding:14px 16px;grid-template-columns:minmax(0,1fr)}
.juUsageCredits .row,.juUsageCredits .meter,.juUsageCredits .bars{display:flex;align-items:center;gap:7px}
.juUsageCredits .row span{margin-left:auto;font-variant-numeric:tabular-nums}
.juUsageCredits b{font-weight:650}
.juUsageCredits .bars{gap:3px;flex:1;min-width:0;height:23px}
.juUsageCredits i{flex:1;height:22px;transform:scaleY(.55);background:var(--softAI);border-radius:10px;transition:transform .34s var(--bounceAI),background-color .33s}
.juUsageCredits i[data-lit=true]{transform:none;background:#ffbb32}
.juUsageCredits i[data-lit=true][data-cost=true]{transform:scaleY(.77);background:#ff783b}
.juUsageCredits button{border-radius:18px;background:var(--softAI);min-width:61px;height:31px;font-size:13px}
.juUsageCredits button:disabled{color:var(--dimAI)}

.juUsageCredits button[aria-label=Pause] rect{transform-box:fill-box;transform-origin:center;animation:UsageCreditsbars .42s both}
.juUsageCredits button[aria-label=Pause] rect:last-child{animation-delay:55ms}
@keyframes UsageCreditsbars{0%{transform:translateY(1.5px) scale(1.24,.52)}48%{transform:translateY(-1px) scale(.94,1.12)}74%{transform:scale(1.04,.95)}}
.juUsageCredits button:focus-visible{outline-offset:2px}
.juUsageCredits:has(button:focus-visible) *, .juUsageCredits button:focus-visible{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.juUsageCredits, .juUsageCredits *, .juUsageCredits *::after, .juUsageCredits *::before{animation:none!important;transition:none!important}}

`}</style>
      <div className="shell">
        <div className="row">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            aria-hidden="true"
            data-color="#FFC544"
            viewBox="-12 -12 24 24"
            style={{ overflow: "visible" }}
          >
            <g xmlns="http://www.w3.org/2000/svg">
              <path
                fill="#FFC544"
                d="M1-10.4C3-12.3 5.1-11.3 4.6-8.9L3.5-3.3H7Q10.9-3.3 8.3-.1L-1 10.3C-3.1 12.6-5.2 11.1-4.6 8.7L-3.4 3.3H-7Q-10.9 3.3-8.3.1Z"
              />
              <g opacity="0">
                <path
                  d="M-8-5l-1.6-1"
                  stroke="#FF982C"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </g>
              <g opacity="0">
                <path
                  d="M8 5l1.6 1"
                  stroke="#FF982C"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </g>
            </g>
          </svg>
          Credits{" "}
          <span aria-live="polite">
            <b className="pop" key={value}>
              {value}
            </b>
            <small> / {limit}</small>
          </span>
        </div>
        <div className="meter">
          <div className="bars" aria-hidden="true">
            {Array.from({ length: 18 }, (_, i) => (
              <i
                key={i}
                data-lit={i < Math.round(ratio * 18)}
                data-cost={
                  preview &&
                  i >= Math.round(((value - cost) / Math.max(limit, 1)) * 18)
                }
                style={{ transitionDelay: (17 - i) * 12 + "ms" }}
              />
            ))}
          </div>
          <button
            type="button"
            disabled={cost <= 0 || value < cost}
            onPointerEnter={() => show(true)}
            onPointerLeave={() => show(false)}
            onBlur={() => show(false)}
            onClick={() => {
              show(false);
              set(value - cost);
              onSpend?.(cost);
            }}
          >
            {value < cost ? "Low" : "Use " + cost}
          </button>
        </div>
      </div>
    </div>
  );
}
