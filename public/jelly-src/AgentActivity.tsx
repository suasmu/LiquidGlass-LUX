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
  steps?: string[];
  current?: number;
  interval?: number;
  onStep?: (index: number) => void;
};
export function AgentActivity({
  steps = ["Reading files", "Editing styles", "Running checks"],
  current,
  interval = 1550,
  onStep,
}: Props) {
  const [open, expand] = React.useState(false);
  const [index, set] = React.useState(0);
  const [playing, play] = React.useState(false);
  const controlled = current !== undefined;
  const i = Math.min(steps.length, Math.max(0, Math.floor(current ?? index)));
  const done = i === steps.length;
  const update = React.useRef(onStep);
  React.useEffect(() => {
    update.current = onStep;
  }, [onStep]);
  React.useEffect(() => {
    if (controlled || !playing || done) return;
    const timer = setTimeout(
      () => {
        set(i + 1);
        update.current?.(i + 1);
        if (i + 1 === steps.length) play(false);
      },
      Math.max(450, interval),
    );
    return () => clearTimeout(timer);
  }, [playing, i, done, interval, controlled, steps.length]);
  function toggle() {
    if (done) {
      set(0);
      onStep?.(0);
    }
    play(!playing || done);
  }
  return (
    <div className="juAgentActivity">
      <style>{`
.juAgentActivity{--inkAI:var(--jelly-ink,#1b1b21);--baseAI:var(--jelly-fill,#fff);--softAI:color-mix(in srgb,var(--inkAI) 5.5%,var(--baseAI));--dimAI:color-mix(in srgb,var(--inkAI) 62%,var(--baseAI));--bounceAI:cubic-bezier(.19,1.58,.33,1);display:inline-grid;grid-template-columns:minmax(0,1fr);max-width:100%;position:relative;letter-spacing:-.024em;text-align:left;font-weight:570;font-size:15px;line-height:1.25;color:var(--inkAI)}
.juAgentActivity *,.juAgentActivity *::before,.juAgentActivity *::after{box-sizing:border-box}
.juAgentActivity .shell{display:flex;align-items:center;position:relative;background:var(--baseAI);color:inherit;padding:11px 14px;gap:10px;border-radius:28px;min-width:0;max-width:100%}
.juAgentActivity button,.juAgentActivity input{font:inherit;color:inherit;letter-spacing:inherit;min-width:0;outline-offset:3px}
.juAgentActivity button{cursor:pointer;touch-action:manipulation;display:inline-flex;justify-content:center;align-items:center;gap:6px;user-select:none;-webkit-tap-highlight-color:transparent;border:none;background:none;padding:0;transition:transform .29s var(--bounceAI),background-color .22s,color .22s}
.juAgentActivity button:focus-visible{outline:2px solid var(--dimAI)}
@media(hover:hover) and (pointer:fine){.juAgentActivity button:hover:not(:disabled){transform:scale(1.023)}}
.juAgentActivity button:active:not(:disabled){transform:scale(1.015,.91);transition-duration:105ms;transition-timing-function:cubic-bezier(.23,1,.32,1)}
.juAgentActivity button:disabled{cursor:default}
.juAgentActivity svg{display:block;flex:none}
.juAgentActivity .disc{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--softAI)}
@media(hover:hover) and (pointer:fine){.juAgentActivity .disc:hover{background:color-mix(in srgb,var(--inkAI) 10%,var(--baseAI))}}
.juAgentActivity .stack{display:grid;gap:3px;min-width:0;text-align:left}
.juAgentActivity small{font-size:12.5px;font-weight:510;color:var(--dimAI);letter-spacing:-.014em;line-height:1.3}
.juAgentActivity .pop{display:inline-flex;align-items:center;gap:5px;animation:AgentActivityRise .29s both}
.juAgentActivity .cut{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
.juAgentActivity .muted{color:var(--dimAI)}
@keyframes AgentActivityRise{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.02,.92)}46%{opacity:1;filter:blur(0);transform:translateY(-1px) scale(.994,1.045)}72%{transform:translateY(.4px) scale(1.01,.982)}100%{transform:none}}

.juAgentActivity .shell{width:266px;padding:12px;display:block;border-radius:30px}
.juAgentActivity .row,.juAgentActivity .step{display:flex;align-items:center;gap:9px}
.juAgentActivity .info{flex:1;gap:12px;text-align:left;border-radius:18px}
.juAgentActivity .stack{flex:1;gap:5px}
.juAgentActivity .chev{color:var(--dimAI);transition:transform .5s var(--bounceAI)}
.juAgentActivity [data-open=true] .chev{transform:rotate(180deg)}
.juAgentActivity .buddy{display:grid;position:relative;width:36px;place-items:center;flex:none}
.juAgentActivity .worker{transform-origin:50% 92%;animation:AgentActivityhop .39s both}
.juAgentActivity .eyes{transform-box:fill-box;transform-origin:center;transition:transform .28s var(--bounceAI)}
.juAgentActivity [data-running=true] .eyes{animation:AgentActivityscan 1.55s infinite}
.juAgentActivity [data-done=true] .worker svg path:first-child{fill:#20c894}
.juAgentActivity .badge{position:absolute;bottom:-1px;right:-3px;display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:var(--baseAI);animation:AgentActivitytag .34s .04s both}
.juAgentActivity .info:active .eyes{transform:scaleY(.22)}
@keyframes AgentActivitytag{0%{opacity:0;transform:translateY(4px) rotate(-20deg) scale(.91)}60%{opacity:1;transform:translateY(-1px) rotate(7deg) scale(1.13)}}
@keyframes AgentActivityhop{0%{transform:scale(1.12,.79)}41%{transform:translateY(-3px) rotate(-7deg) scale(.92,1.18)}75%{transform:scale(1.04,.96)}}
@keyframes AgentActivityscan{0%,100%{transform:none}25%,70%{transform:translate(2px,1px)}77%{transform:translate(2px,1px) scaleY(.16)}}
.juAgentActivity .rail{display:flex;gap:3px;width:84px;height:6px;align-items:center}
.juAgentActivity .rail i{position:relative;flex:1;height:5px;border-radius:9px;background:var(--softAI)}
.juAgentActivity .rail b{display:block;height:100%;border-radius:inherit;background:#419eff;transform:scaleX(.05);transform-origin:left;opacity:0;transition:transform .29s var(--bounceAI),opacity .14s,background-color .2s}
.juAgentActivity .rail [data-current=true] b{opacity:1;transform:scaleX(.54)}
.juAgentActivity [data-running=true] [data-current=true] b{animation:AgentActivityload 1.3s ease-in-out infinite alternate}
.juAgentActivity .rail [data-past=true] b{background:#20c990;opacity:1;transform:scaleX(1)}
@keyframes AgentActivityload{0%{transform:translateX(0) scale(.52,1.08)}60%{transform:translateX(17%) scale(.77,.94)}100%{transform:translateX(44%) scale(.55,1.13)}}
.juAgentActivity .log{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .29s cubic-bezier(.23,1,.32,1),opacity .18s}
.juAgentActivity [data-open=true] .log{grid-template-rows:1fr;opacity:1}
.juAgentActivity .log div{overflow:hidden}
.juAgentActivity .log div:first-child:not(.step){max-height:90px;overflow-y:auto}
.juAgentActivity .step{height:25px;padding-left:8px;gap:13px;font-size:13px;color:var(--dimAI)}
.juAgentActivity .step:first-child{margin-top:9px}
.juAgentActivity .step[data-active=true]{color:var(--inkAI)}
.juAgentActivity .mark{display:grid;place-items:center;width:19px;height:19px;background:var(--softAI);border-radius:50%;font-size:11px;flex:none}
.juAgentActivity .mark svg{width:14px;height:14px}
.juAgentActivity .mark[data-done=true]{background:#16c98c;color:white;animation:AgentActivityRise .55s}

.juAgentActivity button[aria-label=Pause] rect{transform-box:fill-box;transform-origin:center;animation:AgentActivitybars .42s both}
.juAgentActivity button[aria-label=Pause] rect:last-child{animation-delay:55ms}
@keyframes AgentActivitybars{0%{transform:translateY(1.5px) scale(1.24,.52)}48%{transform:translateY(-1px) scale(.94,1.12)}74%{transform:scale(1.04,.95)}}
.juAgentActivity button:focus-visible{outline-offset:2px}
.juAgentActivity:has(button:focus-visible) *, .juAgentActivity button:focus-visible{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.juAgentActivity, .juAgentActivity *, .juAgentActivity *::after, .juAgentActivity *::before{animation:none!important;transition:none!important}}

`}</style>
      <div
        className="shell"
        data-open={open}
        data-running={controlled ? !done : playing}
        data-done={done}
      >
        <div className="row">
          <button
            type="button"
            className="info"
            aria-expanded={open}
            onClick={() => expand(!open)}
          >
            <span className="buddy" aria-hidden="true">
              <span className="worker" key={i}>
                <svg
                  aria-hidden="true"
                  width="34"
                  height="34"
                  viewBox="0 0 40 40"
                >
                  <path
                    fill="#47aaff"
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
              <span className="badge" key={"task" + i}>
                {done ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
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
                ) : i % 3 === 0 ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    aria-hidden="true"
                    data-color="#FFC544"
                    viewBox="-12 -12 24 24"
                    style={{ overflow: "visible" }}
                  >
                    <g xmlns="http://www.w3.org/2000/svg">
                      <path
                        fill="#FFC544"
                        d="M-10.43 5V-5.64Q-10.43-9-7.05-9H-3.8Q-2.15-9-.9-7.52L.22-6.35H6.9Q10.43-6.35 10.43-2.9V5Q10.43 8.75 6.6 8.75H-6.6Q-10.43 8.75-10.43 5"
                      />
                      <g>
                        <rect
                          x="-8.68"
                          y="-4.83"
                          width="17.36"
                          height="11.4"
                          rx="2.41"
                          fill="#FFFFFF"
                        />
                        <path
                          d="M-5.3-1.4H3.3M-5.3 1.4H-.7"
                          fill="none"
                          stroke="#FFC544"
                          strokeWidth="1.27"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                      <path
                        fill="#FFC544"
                        d="M-10.76 0Q-10.94-2.86-7.46-2.86H7.46Q10.94-2.86 10.76 0L10.39 5.02Q10.13 8.9 6.3 8.9H-6.3Q-10.13 8.9-10.39 5.02Z"
                      />
                      <g opacity=".48">
                        <path
                          d="M-7.7-1.5H7.7"
                          fill="none"
                          stroke="white"
                          strokeWidth="1.39"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                    </g>
                  </svg>
                ) : i % 3 === 1 ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    aria-hidden="true"
                    data-color="#FFC544"
                    viewBox="-12 -12 24 24"
                    style={{ overflow: "visible" }}
                  >
                    <g xmlns="http://www.w3.org/2000/svg">
                      <g opacity="1">
                        <path
                          fill="#FFC544"
                          d="M-9.9 7.65L-8.93 3.12Q-8.74 2.3-7.95 1.5L2.56-9Q5.3-11.38 8.35-8.35Q11.38-5.3 9-2.56L-1.5 7.95Q-2.3 8.74-3.12 8.93L-7.65 9.9Q-10.51 10.51-9.9 7.65Z"
                        />
                        <path
                          d="M1.08-7.51L7.51-1.08"
                          stroke="white"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                        <path
                          d="M-7.4 2.16L-2.16 7.4"
                          stroke="white"
                          strokeWidth="1.65"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                      </g>
                      <g opacity="0">
                        <path
                          d="M-9.1 9.3H3.2"
                          stroke="#FFC544"
                          strokeWidth="1.8"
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
                    width="14"
                    height="14"
                    aria-hidden="true"
                    data-color="#339CFF"
                    viewBox="-12 -12 24 24"
                    style={{ overflow: "visible" }}
                  >
                    <g xmlns="http://www.w3.org/2000/svg">
                      <rect
                        x="-10.94"
                        y="-8.87"
                        width="21.88"
                        height="17.74"
                        rx="5.55"
                        fill="#339CFF"
                      />
                      <path
                        d="M-6.12-3.16L-2.68 0-6.12 3.16"
                        stroke="white"
                        strokeWidth="2.42"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                      <path
                        d="M.34 3.16H5.78"
                        stroke="white"
                        strokeWidth="2.42"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                      <g opacity="0">
                        <circle cx="3.6" cy="-2.6" r="1.37" fill="white" />
                      </g>
                    </g>
                  </svg>
                )}
              </span>
            </span>
            <span className="stack">
              <span className="cut" aria-live="polite">
                <span key={i} className="pop">
                  {done ? "All done" : steps[i]}
                </span>
              </span>
              <span className="rail" aria-hidden="true">
                {steps.map((_, j) => (
                  <i key={j} data-past={j < i} data-current={j === i}>
                    <b />
                  </i>
                ))}
              </span>
            </span>
            <span className="chev">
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
            </span>
          </button>
          {!controlled && steps.length > 0 && (
            <button
              type="button"
              className="disc"
              aria-label={done ? "Replay" : playing ? "Pause" : "Run steps"}
              onClick={toggle}
            >
              <span className="pop" key={done ? "done" : String(playing)}>
                {done ? (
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
                      <g opacity="1">
                        <path
                          d="M7.68-3.36A8.36 8.36 0 1 0 7.9 2.85"
                          stroke="currentColor"
                          strokeWidth="3.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                        <path
                          d="M8.43-8.42V-2.21H2.17"
                          stroke="currentColor"
                          strokeWidth="3.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                      </g>
                    </g>
                  </svg>
                ) : playing ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="25"
                    height="25"
                    aria-hidden="true"
                    data-color="currentColor"
                    viewBox="-12 -12 24 24"
                    style={{ overflow: "visible" }}
                  >
                    <g xmlns="http://www.w3.org/2000/svg">
                      <rect
                        x="-4.2"
                        y="-4.89"
                        width="3.12"
                        height="9.78"
                        rx="1.56"
                        fill="currentColor"
                      />
                      <rect
                        x="1.08"
                        y="-4.89"
                        width="3.12"
                        height="9.78"
                        rx="1.56"
                        fill="currentColor"
                      />
                    </g>
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="23"
                    height="23"
                    aria-hidden="true"
                    data-color="currentColor"
                    viewBox="-12 -12 24 24"
                    style={{ overflow: "visible" }}
                  >
                    <g xmlns="http://www.w3.org/2000/svg">
                      <path
                        fill="currentColor"
                        d="M-3.64-3.82Q-3.64-6.41-1.19-5.08L5.02-1.56Q7.57 0 5.02 1.56L-1.19 5.08Q-3.64 6.41-3.64 3.82Z"
                      />
                      <g opacity="0">
                        <rect
                          x="-4.2"
                          y="-4.89"
                          width="3.12"
                          height="9.78"
                          rx="1.55"
                          fill="currentColor"
                        />
                      </g>
                      <g opacity="0">
                        <rect
                          x="1.08"
                          y="-4.89"
                          width="3.12"
                          height="9.78"
                          rx="1.55"
                          fill="currentColor"
                        />
                      </g>
                    </g>
                  </svg>
                )}
              </span>
            </button>
          )}
        </div>
        <div className="log" aria-hidden={!open}>
          <div>
            {steps.map((s, j) => (
              <div key={j} className="step" data-active={j === i}>
                <span className="mark" data-done={j < i}>
                  {j < i ? (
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
                  ) : (
                    j + 1
                  )}
                </span>
                <span className="cut">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
