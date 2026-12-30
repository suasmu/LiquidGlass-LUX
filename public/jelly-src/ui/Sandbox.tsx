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
  filename: string;
  code: string;
  onRun: (code: string, signal: AbortSignal) => Promise<string>;
};
export function Sandbox({ filename, code, onRun }: Props) {
  const [result, write] = React.useState("");
  const [phase, set] = React.useState("idle");
  const [output, view] = React.useState(false);
  const controller = React.useRef<AbortController | null>(null);
  const busy = phase === "busy";
  React.useEffect(() => {
    set("idle");
    view(false);
    write("");
    return () => {
      controller.current?.abort();
      controller.current = null;
    };
  }, [code, filename]);
  async function run() {
    if (controller.current) {
      controller.current.abort();
      controller.current = null;
      set("stopped");
      write("Run stopped.");
      return;
    }
    const job = new AbortController();
    controller.current = job;
    view(true);
    set("busy");
    write("");
    try {
      const value = await onRun(code, job.signal);
      if (!job.signal.aborted) {
        write(value || "No output");
        set("done");
      }
    } catch (e) {
      if (!job.signal.aborted) {
        write(e instanceof Error ? e.message : "Run failed");
        set("error");
      }
    } finally {
      if (controller.current === job) controller.current = null;
    }
  }
  return (
    <div className="juSandbox">
      <style>{`
.juSandbox{--inkAI:var(--jelly-ink,#1b1b21);--baseAI:var(--jelly-fill,#fff);--softAI:color-mix(in srgb,var(--inkAI) 5.5%,var(--baseAI));--dimAI:color-mix(in srgb,var(--inkAI) 62%,var(--baseAI));--bounceAI:cubic-bezier(.19,1.58,.33,1);display:inline-grid;grid-template-columns:minmax(0,1fr);max-width:100%;position:relative;letter-spacing:-.024em;text-align:left;font-weight:570;font-size:15px;line-height:1.25;color:var(--inkAI)}
.juSandbox *,.juSandbox *::before,.juSandbox *::after{box-sizing:border-box}
.juSandbox .shell{display:flex;align-items:center;position:relative;background:var(--baseAI);color:inherit;padding:11px 14px;gap:10px;border-radius:28px;min-width:0;max-width:100%}
.juSandbox button,.juSandbox input{font:inherit;color:inherit;letter-spacing:inherit;min-width:0;outline-offset:3px}
.juSandbox button{cursor:pointer;touch-action:manipulation;display:inline-flex;justify-content:center;align-items:center;gap:6px;user-select:none;-webkit-tap-highlight-color:transparent;border:none;background:none;padding:0;transition:transform .29s var(--bounceAI),background-color .22s,color .22s}
.juSandbox button:focus-visible{outline:2px solid var(--dimAI)}
@media(hover:hover) and (pointer:fine){.juSandbox button:hover:not(:disabled){transform:scale(1.023)}}
.juSandbox button:active:not(:disabled){transform:scale(1.015,.91);transition-duration:105ms;transition-timing-function:cubic-bezier(.23,1,.32,1)}
.juSandbox button:disabled{cursor:default}
.juSandbox svg{display:block;flex:none}
.juSandbox .disc{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--softAI)}
@media(hover:hover) and (pointer:fine){.juSandbox .disc:hover{background:color-mix(in srgb,var(--inkAI) 10%,var(--baseAI))}}
.juSandbox .stack{display:grid;gap:3px;min-width:0;text-align:left}
.juSandbox small{font-size:12.5px;font-weight:510;color:var(--dimAI);letter-spacing:-.014em;line-height:1.3}
.juSandbox .pop{display:inline-flex;align-items:center;gap:5px;animation:SandboxRise .29s both}
.juSandbox .cut{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
.juSandbox .muted{color:var(--dimAI)}
@keyframes SandboxRise{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.02,.92)}46%{opacity:1;filter:blur(0);transform:translateY(-1px) scale(.994,1.045)}72%{transform:translateY(.4px) scale(1.01,.982)}100%{transform:none}}

.juSandbox{width:414px;container-type:inline-size}
.juSandbox .shell{display:flex;flex-direction:column;align-items:stretch;border-radius:30px;padding:19px;gap:14px;width:100%;font-size:14px;line-height:1.35}
.juSandbox .top,.juSandbox .foot,.juSandbox .line,.juSandbox .group{display:flex;align-items:center;gap:9px;min-width:0}
.juSandbox .top{height:32px}
.juSandbox .foot{min-height:38px;justify-content:space-between}
.juSandbox .top strong{font-size:16px;letter-spacing:-.034em;font-weight:655}
.juSandbox .tail{margin-left:auto}
.juSandbox .buddy{flex:none;transform-origin:50% 90%}
.juSandbox .eyes{transform-box:fill-box;transform-origin:center}
.juSandbox [data-busy=true] .buddy{animation:Sandboxbob .96s infinite}
.juSandbox [data-busy=true] .eyes{animation:Sandboxlook 1.92s infinite}
.juSandbox [data-done=true] .buddy{animation:Sandboxyay .48s both}
.juSandbox [data-done=true] .eyes{transform:scaleY(.33)}
.juSandbox .hint,.juSandbox small{font-size:12.5px;color:var(--dimAI);font-weight:525;letter-spacing:-.012em}
.juSandbox .act{background:var(--inkAI);color:var(--baseAI);height:38px;border-radius:24px;padding:0 15px;font-size:13px;gap:7px;font-weight:610;flex:none}
.juSandbox .act:disabled{opacity:.55}
.juSandbox .aiCount{color:var(--inkAI);display:inline-flex;align-items:center;min-height:28px;background:var(--softAI);border-radius:99px;padding:5px 10px;font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap}
.juSandbox .disc{width:32px;height:32px}
.juSandbox .tray{background:var(--softAI);border-radius:19px;min-width:0}
.juSandbox .mono{font:500 12px/1.6 ui-monospace,SFMono-Regular,monospace;letter-spacing:-.022em;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere}
.juSandbox .dot{display:inline-block;width:8px;height:8px;background:#18c789;border-radius:50%;flex:none}
.juSandbox .flip{animation:Sandboxflip .35s both}
.juSandbox .line{height:38px;width:100%;justify-content:flex-start;border-radius:15px;text-align:left}
@media(hover:hover) and (pointer:fine){.juSandbox .line:hover:not(:disabled){background:var(--softAI);transform:none}}
.juSandbox .line:active:not(:disabled){transform:scale(.985,.94)}
.juSandbox .line:focus-visible{outline-offset:-1px}
.juSandbox .line .cut{flex:1}
.juSandbox .viewport{overflow:auto;scrollbar-width:thin;overscroll-behavior:contain;min-width:0}
.juSandbox .wrap{min-width:0;overflow-wrap:anywhere}
@keyframes Sandboxflip{0%{opacity:0;filter:blur(3px);transform:translateY(4px) scale(.99,.94)}55%{opacity:1;filter:none;transform:translateY(-1px) scale(1,1.022)}}
@keyframes Sandboxbob{0%,100%{transform:scale(1.08,.88)}42%{transform:translateY(-3px) rotate(7deg) scale(.92,1.13)}73%{transform:rotate(-4deg)}}
@keyframes Sandboxlook{30%,68%{transform:translate(2px,1px)}74%{transform:scaleY(.15)}}
@keyframes Sandboxyay{20%{transform:scale(1.18,.75)}55%{transform:translateY(-4px) scale(.9,1.16) rotate(-9deg)}80%{transform:scale(1.05,.94)}}
@container(max-width:330px){
.juSandbox .shell{padding:14px;gap:12px;border-radius:25px}
.juSandbox .top,.juSandbox .foot,.juSandbox .line{gap:6px}
.juSandbox .act{padding:0 12px;font-size:12.5px}
.juSandbox .hint,.juSandbox small{font-size:12px}
.juSandbox .top strong{font-size:14px}
.juSandbox .aiCount{font-size:11px;padding:5px 8px}
}

.juSandbox .tray{height:114px;padding:12px 13px}
.juSandbox .ln{display:grid;grid-template-columns:22px minmax(0,1fr);min-height:20px}
.juSandbox .ln span{color:var(--dimAI);user-select:none}
.juSandbox code{font:inherit;color:inherit;background:none;padding:0}
.juSandbox em,.juSandbox b{font-style:normal;color:#9270eb;font-weight:650}
.juSandbox b{font-size:20px}
.juSandbox .mono .pop{display:flex;align-items:flex-start;gap:8px}
.juSandbox .dot[data-phase=busy]{background:#41a2ff;animation:Sandboxbob .64s infinite}
.juSandbox .dot[data-phase=error]{background:#ff4769}
.juSandbox .dot[data-phase=stopped]{background:#ffac32}
.juSandbox .act svg{width:21px;height:21px}
.juSandbox [aria-pressed=true] svg{transform:rotate(180deg)}
.juSandbox .aiCount svg{transition:transform .3s var(--bounceAI)}

.juSandbox button[aria-label=Pause] rect{transform-box:fill-box;transform-origin:center;animation:Sandboxbars .42s both}
.juSandbox button[aria-label=Pause] rect:last-child{animation-delay:55ms}
@keyframes Sandboxbars{0%{transform:translateY(1.5px) scale(1.24,.52)}48%{transform:translateY(-1px) scale(.94,1.12)}74%{transform:scale(1.04,.95)}}
.juSandbox button:focus-visible{outline-offset:2px}
.juSandbox:has(button:focus-visible) *, .juSandbox button:focus-visible{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.juSandbox, .juSandbox *, .juSandbox *::after, .juSandbox *::before{animation:none!important;transition:none!important}}

`}</style>
      <div className="shell" data-busy={busy} data-done={phase === "done"}>
        <div className="top">
          <span className="buddy">
            <svg aria-hidden="true" width="31" height="31" viewBox="0 0 40 40">
              <path
                fill="#44aaff"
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
          <strong className="cut" title={filename}>
            {filename}
          </strong>
          <button
            className="aiCount tail"
            type="button"
            aria-pressed={output}
            onClick={() => view(!output)}
          >
            {output ? "Show code" : "Output"}{" "}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="13"
              height="13"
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
        </div>
        <div
          className="viewport tray"
          key={String(output)}
          tabIndex={0}
          aria-label={output ? "Output" : "Code"}
        >
          <div className="mono flip">
            {output ? (
              <span key={phase} className="pop">
                <b>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="17"
                    height="17"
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
                </b>
                {busy ? "Running…" : result || "Run to see the output"}
              </span>
            ) : (
              code.split("\n").map((line, i) => (
                <div key={i} className="ln">
                  <span aria-hidden="true">{i + 1}</span>
                  <code>
                    {line
                      .split(
                        /(\b(?:const|let|return|function|console|log|import|async|await|true|false|[0-9]+)\b)/,
                      )
                      .map((part, k) =>
                        k % 2 ? <em key={k}>{part}</em> : part,
                      )}
                  </code>
                </div>
              ))
            )}
          </div>
        </div>
        <div className="foot">
          <span className="group hint" role="status">
            <i className="dot" data-phase={phase} />
            {busy
              ? "Running"
              : phase === "done"
                ? "Completed"
                : phase === "stopped"
                  ? "Stopped"
                  : phase === "error"
                    ? "Run failed"
                    : "Ready to run"}
          </span>
          <button type="button" className="act" onClick={run}>
            <span className="pop" key={phase}>
              {busy ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  aria-hidden="true"
                  data-color="currentColor"
                  viewBox="-12 -12 24 24"
                  style={{ overflow: "visible" }}
                >
                  <g xmlns="http://www.w3.org/2000/svg">
                    <rect
                      x="-4.82"
                      y="-4.82"
                      width="9.64"
                      height="9.64"
                      rx="2.78"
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
              {busy ? "Stop" : phase === "idle" ? "Run code" : "Run again"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
