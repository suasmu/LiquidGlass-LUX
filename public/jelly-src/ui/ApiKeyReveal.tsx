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
type Props = { value: string; timeout?: number };
export function ApiKeyReveal({ value, timeout = 4500 }: Props) {
  const [show, set] = React.useState(false);
  const [status, say] = React.useState("");
  React.useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => set(false), timeout);
    return () => clearTimeout(t);
  }, [show, timeout]);
  React.useEffect(() => {
    set(false);
    say("");
  }, [value]);
  React.useEffect(() => {
    if (!status) return;
    const t = setTimeout(() => say(""), 1500);
    return () => clearTimeout(t);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      say("Copied");
    } catch {
      say("Copy failed");
    }
  }
  return (
    <div className="juApiKeyReveal">
      <style>{`
.juApiKeyReveal{--inkAI:var(--jelly-ink,#1b1b21);--baseAI:var(--jelly-fill,#fff);--softAI:color-mix(in srgb,var(--inkAI) 5.5%,var(--baseAI));--dimAI:color-mix(in srgb,var(--inkAI) 62%,var(--baseAI));--bounceAI:cubic-bezier(.19,1.58,.33,1);display:inline-grid;grid-template-columns:minmax(0,1fr);max-width:100%;position:relative;letter-spacing:-.024em;text-align:left;font-weight:570;font-size:15px;line-height:1.25;color:var(--inkAI)}
.juApiKeyReveal *,.juApiKeyReveal *::before,.juApiKeyReveal *::after{box-sizing:border-box}
.juApiKeyReveal .shell{display:flex;align-items:center;position:relative;background:var(--baseAI);color:inherit;padding:11px 14px;gap:10px;border-radius:28px;min-width:0;max-width:100%}
.juApiKeyReveal button,.juApiKeyReveal input{font:inherit;color:inherit;letter-spacing:inherit;min-width:0;outline-offset:3px}
.juApiKeyReveal button{cursor:pointer;touch-action:manipulation;display:inline-flex;justify-content:center;align-items:center;gap:6px;user-select:none;-webkit-tap-highlight-color:transparent;border:none;background:none;padding:0;transition:transform .29s var(--bounceAI),background-color .22s,color .22s}
.juApiKeyReveal button:focus-visible{outline:2px solid var(--dimAI)}
@media(hover:hover) and (pointer:fine){.juApiKeyReveal button:hover:not(:disabled){transform:scale(1.023)}}
.juApiKeyReveal button:active:not(:disabled){transform:scale(1.015,.91);transition-duration:105ms;transition-timing-function:cubic-bezier(.23,1,.32,1)}
.juApiKeyReveal button:disabled{cursor:default}
.juApiKeyReveal svg{display:block;flex:none}
.juApiKeyReveal .disc{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--softAI)}
@media(hover:hover) and (pointer:fine){.juApiKeyReveal .disc:hover{background:color-mix(in srgb,var(--inkAI) 10%,var(--baseAI))}}
.juApiKeyReveal .stack{display:grid;gap:3px;min-width:0;text-align:left}
.juApiKeyReveal small{font-size:12.5px;font-weight:510;color:var(--dimAI);letter-spacing:-.014em;line-height:1.3}
.juApiKeyReveal .pop{display:inline-flex;align-items:center;gap:5px;animation:ApiKeyRevealRise .29s both}
.juApiKeyReveal .cut{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
.juApiKeyReveal .muted{color:var(--dimAI)}
@keyframes ApiKeyRevealRise{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.02,.92)}46%{opacity:1;filter:blur(0);transform:translateY(-1px) scale(.994,1.045)}72%{transform:translateY(.4px) scale(1.01,.982)}100%{transform:none}}

.juApiKeyReveal .shell{padding:10px 10px 10px 14px;width:268px;gap:6px}
.juApiKeyReveal .secret{padding:2px;margin:0 3px;flex:1;white-space:nowrap;overflow-x:auto;scrollbar-width:none;user-select:text;font:550 13px ui-monospace,monospace;animation:ApiKeyRevealunveil .42s both}
.juApiKeyReveal .mask{display:flex;gap:4px;align-items:center;height:16px}
.juApiKeyReveal .mask i{width:6px;height:6px;border-radius:50%;background:currentColor}
.juApiKeyReveal .eye{background:none}
.juApiKeyReveal [data-show=false] .eye svg{animation:ApiKeyRevealcloseEye .26s}
@keyframes ApiKeyRevealcloseEye{38%{transform:scale(1.13,.32)}}
.juApiKeyReveal [data-show=true] .eye svg{animation:ApiKeyRevealblink .32s}
.juApiKeyReveal .feedback{position:absolute;right:12px;top:calc(100% + 6px);color:var(--dimAI);font-size:12px}
@keyframes ApiKeyRevealblink{25%{transform:scale(1.12,.12)}57%{transform:scale(.94,1.17)}}
@keyframes ApiKeyRevealunveil{from{opacity:0;filter:blur(6px);transform:translateX(-4px)}}

.juApiKeyReveal button[aria-label=Pause] rect{transform-box:fill-box;transform-origin:center;animation:ApiKeyRevealbars .42s both}
.juApiKeyReveal button[aria-label=Pause] rect:last-child{animation-delay:55ms}
@keyframes ApiKeyRevealbars{0%{transform:translateY(1.5px) scale(1.24,.52)}48%{transform:translateY(-1px) scale(.94,1.12)}74%{transform:scale(1.04,.95)}}
.juApiKeyReveal button:focus-visible{outline-offset:2px}
.juApiKeyReveal:has(button:focus-visible) *, .juApiKeyReveal button:focus-visible{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.juApiKeyReveal, .juApiKeyReveal *, .juApiKeyReveal *::after, .juApiKeyReveal *::before{animation:none!important;transition:none!important}}

`}</style>
      <div
        className="shell"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) set(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") set(false);
        }}
        data-show={show}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          aria-hidden="true"
          data-color="#FFC544"
          viewBox="-12 -12 24 24"
          style={{ overflow: "visible" }}
        >
          <g xmlns="http://www.w3.org/2000/svg">
            <g opacity="1">
              <g transform="rotate(-45 3.8 -3.8)">
                <rect
                  x="-2.97"
                  y="-10.67"
                  width="13.54"
                  height="13.74"
                  rx="4.92"
                  fill="#FFC544"
                />
                <rect
                  x="4"
                  y="-7.1"
                  width="2.86"
                  height="6.6"
                  rx="1.43"
                  fill="white"
                />
              </g>
            </g>
            <path
              d="M.23-.23L-8.48 8.48L-6.78 10.18M-4.84 4.84l1.85 1.85"
              stroke="#FFC544"
              strokeWidth="3.87"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>
        </svg>
        <span className="secret" key={String(show)}>
          {show ? (
            value
          ) : (
            <span className="mask" aria-label="Hidden key">
              {Array.from({ length: 9 }, (_, i) => (
                <i key={i} />
              ))}
            </span>
          )}
        </span>
        <button
          type="button"
          className="disc eye"
          aria-label={show ? "Hide key" : "Reveal key"}
          aria-pressed={show}
          onClick={() => set(!show)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            aria-hidden="true"
            data-color="#48B5FF"
            viewBox="-12 -12 24 24"
            style={{ overflow: "visible" }}
          >
            <g xmlns="http://www.w3.org/2000/svg">
              <path fill="#48B5FF" d="M-11 0Q0-16.8 11 0Q0 16.8-11 0Z" />
              <g opacity="1">
                <circle cx="0" cy="0" r="5.3" fill="white" />
                <circle cx="0" cy="0" r="2.96" fill="#48B5FF" />
              </g>
              <g opacity="0">
                <path
                  d="M-10 0Q0-15.5 10 0"
                  stroke="#977AFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </g>
              <g opacity="0">
                <path
                  d="M-6 3.2L-7.5 5.6M0 5V8M6 3.2L7.5 5.6"
                  stroke="#977AFF"
                  strokeWidth="2.35"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </g>
            </g>
          </svg>
        </button>
        <button
          type="button"
          className="disc"
          aria-label="Copy key"
          onClick={copy}
        >
          {status === "Copied" ? (
            <span className="pop">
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
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              aria-hidden="true"
              data-color="#977AFF"
              viewBox="-12 -12 24 24"
              style={{ overflow: "visible" }}
            >
              <g xmlns="http://www.w3.org/2000/svg">
                <g opacity="0.51">
                  <rect
                    x="-10.2"
                    y="-10.2"
                    width="15.65"
                    height="16.7"
                    rx="4.87"
                    fill="#977AFF"
                  />
                </g>
                <rect
                  x="-5.24"
                  y="-5.97"
                  width="15.5"
                  height="16.22"
                  rx="4.86"
                  fill="#977AFF"
                />
                <g opacity="0">
                  <path
                    d="M-4 .1L-1 3.1 4.5-3"
                    stroke="white"
                    strokeWidth="2.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </g>
              </g>
            </svg>
          )}
        </button>
        <span role="status" className="feedback">
          {status}
        </span>
      </div>
    </div>
  );
}
