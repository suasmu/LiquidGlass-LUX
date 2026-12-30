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
type Props = { onDeploy: (report: (message: string) => void) => Promise<void> };
export function DeployStatus({ onDeploy }: Props) {
  const [phase, set] = React.useState("idle");
  const [message, report] = React.useState("Building");
  const surface = React.useRef<HTMLSpanElement>(null);
  const width = React.useRef(0);
  React.useEffect(() => {
    const el = surface.current;
    if (!el) return;
    const before = width.current;
    const next = el.offsetWidth;
    width.current = next;
    if (
      !before ||
      !next ||
      before === next ||
      !el.animate ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      el.parentElement?.matches(":focus-visible")
    )
      return;
    const ratio = before / next;
    el.animate(
      [
        { transform: "scaleX(" + ratio + ")" },
        { transform: "scaleX(" + (1 + (1 - ratio) * 0.12) + ")", offset: 0.58 },
        { transform: "none" },
      ],
      { duration: 330, easing: "cubic-bezier(.24,.78,.24,1)" },
    );
  }, [phase, message]);
  const busy = phase === "busy";
  async function run() {
    if (busy) return;
    if (phase === "done") {
      set("idle");
      return;
    }
    report("Building");
    set("busy");
    try {
      await onDeploy(report);
      set("done");
    } catch {
      set("error");
    }
  }
  return (
    <div className="juDeployStatus">
      <style>{`
.juDeployStatus{--inkAI:var(--jelly-ink,#1b1b21);--baseAI:var(--jelly-fill,#fff);--softAI:color-mix(in srgb,var(--inkAI) 5.5%,var(--baseAI));--dimAI:color-mix(in srgb,var(--inkAI) 62%,var(--baseAI));--bounceAI:cubic-bezier(.19,1.58,.33,1);display:inline-grid;grid-template-columns:minmax(0,1fr);max-width:100%;position:relative;letter-spacing:-.024em;text-align:left;font-weight:570;font-size:15px;line-height:1.25;color:var(--inkAI)}
.juDeployStatus *,.juDeployStatus *::before,.juDeployStatus *::after{box-sizing:border-box}
.juDeployStatus .shell{display:flex;align-items:center;position:relative;background:var(--baseAI);color:inherit;padding:11px 14px;gap:10px;border-radius:28px;min-width:0;max-width:100%}
.juDeployStatus button,.juDeployStatus input{font:inherit;color:inherit;letter-spacing:inherit;min-width:0;outline-offset:3px}
.juDeployStatus button{cursor:pointer;touch-action:manipulation;display:inline-flex;justify-content:center;align-items:center;gap:6px;user-select:none;-webkit-tap-highlight-color:transparent;border:none;background:none;padding:0;transition:transform .29s var(--bounceAI),background-color .22s,color .22s}
.juDeployStatus button:focus-visible{outline:2px solid var(--dimAI)}
@media(hover:hover) and (pointer:fine){.juDeployStatus button:hover:not(:disabled){transform:scale(1.023)}}
.juDeployStatus button:active:not(:disabled){transform:scale(1.015,.91);transition-duration:105ms;transition-timing-function:cubic-bezier(.23,1,.32,1)}
.juDeployStatus button:disabled{cursor:default}
.juDeployStatus svg{display:block;flex:none}
.juDeployStatus .disc{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--softAI)}
@media(hover:hover) and (pointer:fine){.juDeployStatus .disc:hover{background:color-mix(in srgb,var(--inkAI) 10%,var(--baseAI))}}
.juDeployStatus .stack{display:grid;gap:3px;min-width:0;text-align:left}
.juDeployStatus small{font-size:12.5px;font-weight:510;color:var(--dimAI);letter-spacing:-.014em;line-height:1.3}
.juDeployStatus .pop{display:inline-flex;align-items:center;gap:5px;animation:DeployStatusRise .29s both}
.juDeployStatus .cut{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
.juDeployStatus .muted{color:var(--dimAI)}
@keyframes DeployStatusRise{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.02,.92)}46%{opacity:1;filter:blur(0);transform:translateY(-1px) scale(.994,1.045)}72%{transform:translateY(.4px) scale(1.01,.982)}100%{transform:none}}

.juDeployStatus .shell{padding:13px 18px 13px 16px;gap:8px;background:none;isolation:isolate}
.juDeployStatus .surface{position:absolute;inset:0;background:var(--baseAI);border-radius:inherit;pointer-events:none;z-index:-1}
.juDeployStatus [data-phase=done]{padding-right:16px}
.juDeployStatus .cut{padding:3px 0}
.juDeployStatus .rocket{transition:transform .48s var(--bounceAI)}
@media(hover:hover) and (pointer:fine){.juDeployStatus button:hover .rocket{transform:translate(2px,-2px) rotate(6deg)}}
.juDeployStatus [data-phase=busy] .rocket{animation:DeployStatusfly .8s infinite alternate ease-in-out}
.juDeployStatus [data-phase=done] .rocket{animation:DeployStatusorbit .49s both}
.juDeployStatus .success{flex:none;color:#16bf86}
.juDeployStatus .success svg{width:16px;height:16px}
@keyframes DeployStatusfly{from{transform:translate(-2px,2px) rotate(-8deg)}to{transform:translate(2px,-3px) rotate(4deg)}}
@keyframes DeployStatusorbit{35%{transform:translate(10px,-12px) scale(.69,1.16);opacity:0}36%{transform:translate(-10px,11px);opacity:0}72%{transform:translate(1px,-2px);opacity:1}}

.juDeployStatus button[aria-label=Pause] rect{transform-box:fill-box;transform-origin:center;animation:DeployStatusbars .42s both}
.juDeployStatus button[aria-label=Pause] rect:last-child{animation-delay:55ms}
@keyframes DeployStatusbars{0%{transform:translateY(1.5px) scale(1.24,.52)}48%{transform:translateY(-1px) scale(.94,1.12)}74%{transform:scale(1.04,.95)}}
.juDeployStatus button:focus-visible{outline-offset:2px}
.juDeployStatus:has(button:focus-visible) *, .juDeployStatus button:focus-visible{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.juDeployStatus, .juDeployStatus *, .juDeployStatus *::after, .juDeployStatus *::before{animation:none!important;transition:none!important}}

`}</style>
      <button
        type="button"
        className="shell"
        onClick={run}
        disabled={busy}
        aria-busy={busy}
        data-phase={phase}
        aria-label={phase === "done" ? "Reset deployment status" : undefined}
      >
        <span aria-hidden="true" className="surface" ref={surface} />
        <span className="rocket">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            aria-hidden="true"
            data-color="#339CFF"
            viewBox="-12 -12 24 24"
            style={{ overflow: "visible" }}
          >
            <g xmlns="http://www.w3.org/2000/svg">
              <g opacity="1">
                <path
                  fill="#977AFF"
                  d="M-6 3L-10 3Q-12 3-11 1L-8-2Q-7-3-3-3L3 3Q3 7 2 8L-1 11Q-3 12-3 10V6Z"
                />
                <path
                  fill="#339CFF"
                  d="M-7 0C-4-7 4-11 9-10Q10-10 10-9C11-4 7 4 0 7Q-1 7-4 4T-7 0Z"
                />
                <circle cx="3" cy="-3" r="3.1" fill="white" />
                <circle cx="3" cy="-3" r="1.6" fill="#48B5FF" />
              </g>
              <path
                fill="#FFC544"
                d="M-7.8 4.9Q-11 5-10.8 10.6Q-5 11-4.9 7.8Z"
              />
              <g opacity="0">
                <circle cx="0" cy="0" r="1.25" fill="#FF982C" />
              </g>
              <g opacity="0">
                <circle cx="0" cy="0" r="1.05" fill="#FFC544" />
              </g>
            </g>
          </svg>
        </span>
        <span aria-live="polite" className="cut">
          <span className="pop" key={busy ? message : phase}>
            {busy
              ? message
              : phase === "done"
                ? "Deployed"
                : phase === "error"
                  ? "Retry deploy"
                  : "Deploy"}
          </span>
        </span>
        {phase === "done" && (
          <span className="success pop">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              aria-hidden="true"
              data-color="#22CA91"
              viewBox="-12 -12 24 24"
              style={{ overflow: "visible" }}
            >
              <g xmlns="http://www.w3.org/2000/svg">
                <circle cx="0" cy="0" r="10.5" fill="#22CA91" />
                <path
                  d="M-4.9-.05L-1.38 3.55 5.06-3.49"
                  stroke="white"
                  strokeWidth="3.08"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </g>
            </svg>
          </span>
        )}
      </button>
    </div>
  );
}
