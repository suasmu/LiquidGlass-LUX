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
  agents?: [string, string];
  onTransfer?: (next: string) => void | Promise<void>;
};
export function AgentHandoff({
  agents = ["Scout", "Builder"],
  onTransfer,
}: Props) {
  const [right, set] = React.useState(false);
  const [state, status] = React.useState("idle");
  async function pass() {
    if (state === "moving") return;
    status("moving");
    try {
      await onTransfer?.(agents[right ? 0 : 1]);
      set(!right);
      status("idle");
    } catch {
      status("error");
    }
  }
  return (
    <div className="juAgentHandoff">
      <style>{`
.juAgentHandoff{--inkAI:var(--jelly-ink,#1b1b21);--baseAI:var(--jelly-fill,#fff);--softAI:color-mix(in srgb,var(--inkAI) 5.5%,var(--baseAI));--dimAI:color-mix(in srgb,var(--inkAI) 62%,var(--baseAI));--bounceAI:cubic-bezier(.19,1.58,.33,1);display:inline-grid;grid-template-columns:minmax(0,1fr);max-width:100%;position:relative;letter-spacing:-.024em;text-align:left;font-weight:570;font-size:15px;line-height:1.25;color:var(--inkAI)}
.juAgentHandoff *,.juAgentHandoff *::before,.juAgentHandoff *::after{box-sizing:border-box}
.juAgentHandoff .shell{display:flex;align-items:center;position:relative;background:var(--baseAI);color:inherit;padding:11px 14px;gap:10px;border-radius:28px;min-width:0;max-width:100%}
.juAgentHandoff button,.juAgentHandoff input{font:inherit;color:inherit;letter-spacing:inherit;min-width:0;outline-offset:3px}
.juAgentHandoff button{cursor:pointer;touch-action:manipulation;display:inline-flex;justify-content:center;align-items:center;gap:6px;user-select:none;-webkit-tap-highlight-color:transparent;border:none;background:none;padding:0;transition:transform .29s var(--bounceAI),background-color .22s,color .22s}
.juAgentHandoff button:focus-visible{outline:2px solid var(--dimAI)}
@media(hover:hover) and (pointer:fine){.juAgentHandoff button:hover:not(:disabled){transform:scale(1.023)}}
.juAgentHandoff button:active:not(:disabled){transform:scale(1.015,.91);transition-duration:105ms;transition-timing-function:cubic-bezier(.23,1,.32,1)}
.juAgentHandoff button:disabled{cursor:default}
.juAgentHandoff svg{display:block;flex:none}
.juAgentHandoff .disc{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--softAI)}
@media(hover:hover) and (pointer:fine){.juAgentHandoff .disc:hover{background:color-mix(in srgb,var(--inkAI) 10%,var(--baseAI))}}
.juAgentHandoff .stack{display:grid;gap:3px;min-width:0;text-align:left}
.juAgentHandoff small{font-size:12.5px;font-weight:510;color:var(--dimAI);letter-spacing:-.014em;line-height:1.3}
.juAgentHandoff .pop{display:inline-flex;align-items:center;gap:5px;animation:AgentHandoffRise .29s both}
.juAgentHandoff .cut{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
.juAgentHandoff .muted{color:var(--dimAI)}
@keyframes AgentHandoffRise{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.02,.92)}46%{opacity:1;filter:blur(0);transform:translateY(-1px) scale(.994,1.045)}72%{transform:translateY(.4px) scale(1.01,.982)}100%{transform:none}}

.juAgentHandoff .shell{width:226px;gap:18px;justify-content:flex-start;padding:12px 17px;border-radius:25px}
.juAgentHandoff .pair{width:100px;display:flex;justify-content:space-between;align-items:center;position:relative;flex:none}
.juAgentHandoff .pair::before{content:attr(data-line);position:absolute;left:35px;right:35px;border-top:3px dotted var(--softAI)}
.juAgentHandoff i{position:absolute;left:31px;top:11px;width:9px;height:9px;background:#ff4769;border-radius:50%;transition:transform .44s cubic-bezier(.29,1.36,.36,1),background .31s}
.juAgentHandoff [data-right=true] i{transform:translateX(29px);background:#339cff}
.juAgentHandoff .pair i::after{content:attr(data-line);position:absolute;inset:0;border-radius:50%;background:inherit}
.juAgentHandoff [data-right=true] i::after{animation:AgentHandoffpass .4s}
.juAgentHandoff [data-right=false] i::after{animation:AgentHandoffback .4s}
@keyframes AgentHandoffpass{38%{transform:translateY(-4px) scale(1.6,.78)}72%{transform:scale(.82,1.17)}}
@keyframes AgentHandoffback{38%{transform:translateY(4px) scale(1.6,.78)}72%{transform:scale(.82,1.17)}}
.juAgentHandoff .avatar{transition:transform .6s var(--bounceAI),opacity .36s}
.juAgentHandoff [data-right=false] .avatar:last-child,.juAgentHandoff [data-right=true] .avatar:first-child{opacity:.62;transform:scale(.82) rotate(9deg)}
.juAgentHandoff [data-right=true] .avatar:last-child,.juAgentHandoff [data-right=false] .avatar:first-child{animation:AgentHandoffcatch .48s .08s}
@keyframes AgentHandoffcatch{40%{transform:scale(1.16,.81)}66%{transform:scale(.96,1.15) rotate(-9deg)}}

.juAgentHandoff button[aria-label=Pause] rect{transform-box:fill-box;transform-origin:center;animation:AgentHandoffbars .42s both}
.juAgentHandoff button[aria-label=Pause] rect:last-child{animation-delay:55ms}
@keyframes AgentHandoffbars{0%{transform:translateY(1.5px) scale(1.24,.52)}48%{transform:translateY(-1px) scale(.94,1.12)}74%{transform:scale(1.04,.95)}}
.juAgentHandoff button:focus-visible{outline-offset:2px}
.juAgentHandoff:has(button:focus-visible) *, .juAgentHandoff button:focus-visible{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.juAgentHandoff, .juAgentHandoff *, .juAgentHandoff *::after, .juAgentHandoff *::before{animation:none!important;transition:none!important}}

`}</style>
      <button
        type="button"
        className="shell"
        data-right={right}
        disabled={state === "moving"}
        onClick={pass}
        aria-label={"Hand off to " + agents[right ? 0 : 1]}
      >
        <span className="pair">
          <span className="avatar">
            <svg aria-hidden="true" width="30" height="30" viewBox="0 0 40 40">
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
          </span>
          <i />
          <span className="avatar">
            <svg aria-hidden="true" width="30" height="30" viewBox="0 0 40 40">
              <path
                fill="#58b1ff"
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
          </span>
        </span>
        <span className="stack" aria-live="polite">
          <small>
            {state === "error"
              ? "Try again"
              : state === "moving"
                ? "Sending…"
                : "Hand off to"}
          </small>
          <span className="cut">
            <span key={Number(right)} className="pop">
              {agents[right ? 0 : 1]}
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}
