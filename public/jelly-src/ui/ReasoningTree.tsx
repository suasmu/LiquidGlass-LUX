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
type Props = { title?: string; steps?: string[]; defaultOpen?: boolean };
export function ReasoningTree({
  title = "Research plan",
  steps = ["Read the brief", "Compare 3 sources", "Summarize findings"],
  defaultOpen = false,
}: Props) {
  const [open, set] = React.useState(defaultOpen);
  return (
    <div className="juReasoningTree">
      <style>{`
.juReasoningTree{--inkAI:var(--jelly-ink,#1b1b21);--baseAI:var(--jelly-fill,#fff);--softAI:color-mix(in srgb,var(--inkAI) 5.5%,var(--baseAI));--dimAI:color-mix(in srgb,var(--inkAI) 62%,var(--baseAI));--bounceAI:cubic-bezier(.19,1.58,.33,1);display:inline-grid;grid-template-columns:minmax(0,1fr);max-width:100%;position:relative;letter-spacing:-.024em;text-align:left;font-weight:570;font-size:15px;line-height:1.25;color:var(--inkAI)}
.juReasoningTree *,.juReasoningTree *::before,.juReasoningTree *::after{box-sizing:border-box}
.juReasoningTree .shell{display:flex;align-items:center;position:relative;background:var(--baseAI);color:inherit;padding:11px 14px;gap:10px;border-radius:28px;min-width:0;max-width:100%}
.juReasoningTree button,.juReasoningTree input{font:inherit;color:inherit;letter-spacing:inherit;min-width:0;outline-offset:3px}
.juReasoningTree button{cursor:pointer;touch-action:manipulation;display:inline-flex;justify-content:center;align-items:center;gap:6px;user-select:none;-webkit-tap-highlight-color:transparent;border:none;background:none;padding:0;transition:transform .29s var(--bounceAI),background-color .22s,color .22s}
.juReasoningTree button:focus-visible{outline:2px solid var(--dimAI)}
@media(hover:hover) and (pointer:fine){.juReasoningTree button:hover:not(:disabled){transform:scale(1.023)}}
.juReasoningTree button:active:not(:disabled){transform:scale(1.015,.91);transition-duration:105ms;transition-timing-function:cubic-bezier(.23,1,.32,1)}
.juReasoningTree button:disabled{cursor:default}
.juReasoningTree svg{display:block;flex:none}
.juReasoningTree .disc{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--softAI)}
@media(hover:hover) and (pointer:fine){.juReasoningTree .disc:hover{background:color-mix(in srgb,var(--inkAI) 10%,var(--baseAI))}}
.juReasoningTree .stack{display:grid;gap:3px;min-width:0;text-align:left}
.juReasoningTree small{font-size:12.5px;font-weight:510;color:var(--dimAI);letter-spacing:-.014em;line-height:1.3}
.juReasoningTree .pop{display:inline-flex;align-items:center;gap:5px;animation:ReasoningTreeRise .29s both}
.juReasoningTree .cut{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
.juReasoningTree .muted{color:var(--dimAI)}
@keyframes ReasoningTreeRise{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.02,.92)}46%{opacity:1;filter:blur(0);transform:translateY(-1px) scale(.994,1.045)}72%{transform:translateY(.4px) scale(1.01,.982)}100%{transform:none}}

.juReasoningTree .shell{display:block;padding:11px 15px;border-radius:24px;width:224px}
.juReasoningTree button{gap:9px;width:100%;min-height:28px}
.juReasoningTree small{margin-left:auto;background:var(--softAI);border-radius:11px;padding:2px 7px}
.juReasoningTree button svg:last-child{transition:transform .52s var(--bounceAI)}
.juReasoningTree [data-open=true] button svg:last-child{transform:rotate(180deg)}
.juReasoningTree .tree{display:grid;grid-template-rows:0fr;transition:grid-template-rows .32s cubic-bezier(.22,.9,.28,1)}
.juReasoningTree [data-open=true] .tree{grid-template-rows:1fr}
.juReasoningTree .tree div{overflow:hidden}
.juReasoningTree .twig{position:relative;display:flex;align-items:center;min-height:26px;padding:3px 0 3px 31px;font-size:13px;color:var(--dimAI);overflow-wrap:anywhere}
.juReasoningTree .twig:nth-child(2) i{background:#977aff}
.juReasoningTree .twig:nth-child(3) i{background:#19c892}
.juReasoningTree .twig:first-child{margin-top:5px}
.juReasoningTree .twig:first-child::before{top:-5px;height:calc(50% + 5px)}
.juReasoningTree button{transform-origin:6px center}
.juReasoningTree .twig::before{position:absolute;left:5px;top:calc(-50% - 1px);width:17px;height:calc(100% + 1px);content:attr(data-line);border:solid #ff93a9;border-width:0 0 2px 2px;border-radius:0 0 0 10px}
.juReasoningTree .twig i{position:absolute;left:17px;top:calc(50% - 5px);width:8px;height:8px;border-radius:50%;background:#ff4769}
.juReasoningTree [data-open=true] .twig{animation:ReasoningTreebranch .32s both;transform-origin:6px center}
@keyframes ReasoningTreebranch{from{opacity:0;transform:scale(.76,.86)}60%{transform:scale(1.035,1.04)}}

.juReasoningTree button[aria-label=Pause] rect{transform-box:fill-box;transform-origin:center;animation:ReasoningTreebars .42s both}
.juReasoningTree button[aria-label=Pause] rect:last-child{animation-delay:55ms}
@keyframes ReasoningTreebars{0%{transform:translateY(1.5px) scale(1.24,.52)}48%{transform:translateY(-1px) scale(.94,1.12)}74%{transform:scale(1.04,.95)}}
.juReasoningTree button:focus-visible{outline-offset:2px}
.juReasoningTree:has(button:focus-visible) *, .juReasoningTree button:focus-visible{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.juReasoningTree, .juReasoningTree *, .juReasoningTree *::after, .juReasoningTree *::before{animation:none!important;transition:none!important}}

`}</style>
      <div className="shell" data-open={open}>
        <button type="button" aria-expanded={open} onClick={() => set(!open)}>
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
              <path
                d="M-5.45-6V6"
                stroke="#FF4769"
                strokeWidth="3.28"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <path
                d="M-5.45 5C-5.45-1.7 5.8 4 5.8-5.5"
                stroke="#FF4769"
                strokeWidth="3.28"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <circle cx="-5.45" cy="-6.85" r="3.78" fill="#FF4769" />
              <circle cx="-5.45" cy="6.85" r="3.78" fill="#FF4769" />
              <circle cx="5.8" cy="-6.85" r="3.78" fill="#FF4769" />
            </g>
          </svg>
          <span className="cut">{title}</span>
          <small>{steps.length}</small>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="15"
            aria-hidden="true"
            data-color="currentColor"
            viewBox="-12 -12 24 24"
            style={{ overflow: "visible" }}
          >
            <g xmlns="http://www.w3.org/2000/svg">
              <path
                d="M-8-3.7L0 4.3 8-3.7"
                stroke="currentColor"
                strokeWidth="4.35"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>
          </svg>
        </button>
        <div className="tree" aria-hidden={!open}>
          <div>
            {steps.map((s, i) => (
              <span
                key={i}
                className="twig"
                style={{ animationDelay: Math.min(i, 5) * 55 + "ms" }}
              >
                <i />
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
