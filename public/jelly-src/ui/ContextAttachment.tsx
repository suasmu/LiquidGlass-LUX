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
  file?: string;
  attached?: boolean;
  onChange?: (attached: boolean) => void;
};
export function ContextAttachment({
  file = "Brief.md",
  attached,
  onChange,
}: Props) {
  const [local, set] = React.useState(false);
  const active = attached ?? local;
  return (
    <div className="juContextAttachment">
      <style>{`
.juContextAttachment{--inkAI:var(--jelly-ink,#1b1b21);--baseAI:var(--jelly-fill,#fff);--softAI:color-mix(in srgb,var(--inkAI) 5.5%,var(--baseAI));--dimAI:color-mix(in srgb,var(--inkAI) 62%,var(--baseAI));--bounceAI:cubic-bezier(.19,1.58,.33,1);display:inline-grid;grid-template-columns:minmax(0,1fr);max-width:100%;position:relative;letter-spacing:-.024em;text-align:left;font-weight:570;font-size:15px;line-height:1.25;color:var(--inkAI)}
.juContextAttachment *,.juContextAttachment *::before,.juContextAttachment *::after{box-sizing:border-box}
.juContextAttachment .shell{display:flex;align-items:center;position:relative;background:var(--baseAI);color:inherit;padding:11px 14px;gap:10px;border-radius:28px;min-width:0;max-width:100%}
.juContextAttachment button,.juContextAttachment input{font:inherit;color:inherit;letter-spacing:inherit;min-width:0;outline-offset:3px}
.juContextAttachment button{cursor:pointer;touch-action:manipulation;display:inline-flex;justify-content:center;align-items:center;gap:6px;user-select:none;-webkit-tap-highlight-color:transparent;border:none;background:none;padding:0;transition:transform .29s var(--bounceAI),background-color .22s,color .22s}
.juContextAttachment button:focus-visible{outline:2px solid var(--dimAI)}
@media(hover:hover) and (pointer:fine){.juContextAttachment button:hover:not(:disabled){transform:scale(1.023)}}
.juContextAttachment button:active:not(:disabled){transform:scale(1.015,.91);transition-duration:105ms;transition-timing-function:cubic-bezier(.23,1,.32,1)}
.juContextAttachment button:disabled{cursor:default}
.juContextAttachment svg{display:block;flex:none}
.juContextAttachment .disc{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--softAI)}
@media(hover:hover) and (pointer:fine){.juContextAttachment .disc:hover{background:color-mix(in srgb,var(--inkAI) 10%,var(--baseAI))}}
.juContextAttachment .stack{display:grid;gap:3px;min-width:0;text-align:left}
.juContextAttachment small{font-size:12.5px;font-weight:510;color:var(--dimAI);letter-spacing:-.014em;line-height:1.3}
.juContextAttachment .pop{display:inline-flex;align-items:center;gap:5px;animation:ContextAttachmentRise .29s both}
.juContextAttachment .cut{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
.juContextAttachment .muted{color:var(--dimAI)}
@keyframes ContextAttachmentRise{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.02,.92)}46%{opacity:1;filter:blur(0);transform:translateY(-1px) scale(.994,1.045)}72%{transform:translateY(.4px) scale(1.01,.982)}100%{transform:none}}

.juContextAttachment .shell{width:197px;padding:9px 10px 9px 15px;gap:9px;justify-content:flex-start}
.juContextAttachment .disc{width:30px;height:30px;margin-left:auto;transform:rotate(45deg);transition:transform .6s var(--bounceAI),background .4s}
.juContextAttachment [data-on=true] .disc{transform:none}
.juContextAttachment [data-on=true] .paper{animation:ContextAttachmentattach .41s backwards}
.juContextAttachment [data-on=false] .paper{transform:rotate(-7deg) scale(.88);opacity:.68}
.juContextAttachment .paper{transition:opacity .22s,transform .32s var(--bounceAI)}
@media(hover:hover) and (pointer:fine){.juContextAttachment button:hover .paper{transform:rotate(-11deg)}}
@keyframes ContextAttachmentattach{0%{opacity:0;transform:translate(-12px,-20px) scale(.55) rotate(-28deg)}47%{opacity:1;transform:translate(3px,2px) scale(1.14,.88) rotate(5deg)}74%{transform:translate(-1px,-1px) scale(.98,1.08)}}

.juContextAttachment button[aria-label=Pause] rect{transform-box:fill-box;transform-origin:center;animation:ContextAttachmentbars .42s both}
.juContextAttachment button[aria-label=Pause] rect:last-child{animation-delay:55ms}
@keyframes ContextAttachmentbars{0%{transform:translateY(1.5px) scale(1.24,.52)}48%{transform:translateY(-1px) scale(.94,1.12)}74%{transform:scale(1.04,.95)}}
.juContextAttachment button:focus-visible{outline-offset:2px}
.juContextAttachment:has(button:focus-visible) *, .juContextAttachment button:focus-visible{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.juContextAttachment, .juContextAttachment *, .juContextAttachment *::after, .juContextAttachment *::before{animation:none!important;transition:none!important}}

`}</style>
      <button
        type="button"
        className="shell"
        aria-pressed={active}
        data-on={active}
        onClick={() => {
          set(!active);
          onChange?.(!active);
        }}
        aria-label={(active ? "Remove " : "Attach ") + file}
      >
        <span className="paper">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="23"
            height="23"
            aria-hidden="true"
            data-color="#339CFF"
            viewBox="-12 -12 24 24"
            style={{ overflow: "visible" }}
          >
            <g xmlns="http://www.w3.org/2000/svg">
              <path
                fill="#339CFF"
                d="M-8.4-5.4Q-8.4-10.5-3.3-10.5H1Q3-10.5 4.24-9.26L7.16-6.34Q8.4-5.1 8.4-3.1V5.4Q8.4 10.5 3.3 10.5H-3.3Q-8.4 10.5-8.4 5.4Z"
              />
              <g opacity="0.55">
                <path
                  fill="white"
                  d="M1.54-10.45V-6.25Q1.54-3.64 4.15-3.64H8.34Q8.2-5.26 7.16-6.34L4.24-9.26Q3.1-10.34 1.54-10.45Z"
                />
              </g>
              <path
                d="M-4.1 .2H4.1"
                stroke="white"
                strokeWidth="2.24"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <path
                d="M-4.1 4.61H1.23"
                stroke="white"
                strokeWidth="2.24"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>
          </svg>
        </span>
        <span key={String(active)} className="cut">
          <span className="pop">{active ? file : "Add context"}</span>
        </span>
        <span className="disc">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="17"
            height="17"
            aria-hidden="true"
            data-color="currentColor"
            viewBox="-12 -12 24 24"
            style={{ overflow: "visible" }}
          >
            <g xmlns="http://www.w3.org/2000/svg">
              <path
                d="M-7-7L7 7"
                stroke="currentColor"
                strokeWidth="4.45"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <path
                d="M-7 7L7-7"
                stroke="currentColor"
                strokeWidth="4.45"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>
          </svg>
        </span>
      </button>
    </div>
  );
}
