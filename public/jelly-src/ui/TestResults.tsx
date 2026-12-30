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
  title: string;
  allowReset?: boolean;
  tests: { name: string; passed: boolean; detail?: string }[];
  onRetry?: (
    test: { name: string; passed: boolean; detail?: string },
    index: number,
  ) => Promise<{ passed: boolean; detail?: string }>;
};
export function TestResults({
  title,
  tests,
  onRetry,
  allowReset = false,
}: Props) {
  const [rows, update] = React.useState(tests);
  const [open, expand] = React.useState(-1);
  const [busy, start] = React.useState(false);
  const session = React.useRef(0);
  const lock = React.useRef(false);
  React.useEffect(() => {
    update(tests);
    expand(-1);
    start(false);
    lock.current = false;
    return () => {
      session.current++;
    };
  }, [title, JSON.stringify(tests)]);
  const count = rows.filter((row) => row.passed).length;
  const done = count === rows.length && count > 0;
  async function retry() {
    if (!onRetry || lock.current) return;
    const id = session.current;
    lock.current = true;
    start(true);
    const next = await Promise.all(
      rows.map(async (row, i) => {
        if (row.passed) return row;
        try {
          const result = await onRetry(row, i);
          return {
            name: row.name,
            passed: result.passed,
            detail: result.detail,
          };
        } catch {
          return { ...row, detail: "Could not run this test. Try again." };
        }
      }),
    );
    if (session.current !== id) return;
    update(next);
    expand(next.findIndex((r) => !r.passed));
    start(false);
    lock.current = false;
  }
  return (
    <div className="juTestResults">
      <style>{`
.juTestResults{--inkAI:var(--jelly-ink,#1b1b21);--baseAI:var(--jelly-fill,#fff);--softAI:color-mix(in srgb,var(--inkAI) 5.5%,var(--baseAI));--dimAI:color-mix(in srgb,var(--inkAI) 62%,var(--baseAI));--bounceAI:cubic-bezier(.19,1.58,.33,1);display:inline-grid;grid-template-columns:minmax(0,1fr);max-width:100%;position:relative;letter-spacing:-.024em;text-align:left;font-weight:570;font-size:15px;line-height:1.25;color:var(--inkAI)}
.juTestResults *,.juTestResults *::before,.juTestResults *::after{box-sizing:border-box}
.juTestResults .shell{display:flex;align-items:center;position:relative;background:var(--baseAI);color:inherit;padding:11px 14px;gap:10px;border-radius:28px;min-width:0;max-width:100%}
.juTestResults button,.juTestResults input{font:inherit;color:inherit;letter-spacing:inherit;min-width:0;outline-offset:3px}
.juTestResults button{cursor:pointer;touch-action:manipulation;display:inline-flex;justify-content:center;align-items:center;gap:6px;user-select:none;-webkit-tap-highlight-color:transparent;border:none;background:none;padding:0;transition:transform .29s var(--bounceAI),background-color .22s,color .22s}
.juTestResults button:focus-visible{outline:2px solid var(--dimAI)}
@media(hover:hover) and (pointer:fine){.juTestResults button:hover:not(:disabled){transform:scale(1.023)}}
.juTestResults button:active:not(:disabled){transform:scale(1.015,.91);transition-duration:105ms;transition-timing-function:cubic-bezier(.23,1,.32,1)}
.juTestResults button:disabled{cursor:default}
.juTestResults svg{display:block;flex:none}
.juTestResults .disc{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--softAI)}
@media(hover:hover) and (pointer:fine){.juTestResults .disc:hover{background:color-mix(in srgb,var(--inkAI) 10%,var(--baseAI))}}
.juTestResults .stack{display:grid;gap:3px;min-width:0;text-align:left}
.juTestResults small{font-size:12.5px;font-weight:510;color:var(--dimAI);letter-spacing:-.014em;line-height:1.3}
.juTestResults .pop{display:inline-flex;align-items:center;gap:5px;animation:TestResultsRise .29s both}
.juTestResults .cut{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
.juTestResults .muted{color:var(--dimAI)}
@keyframes TestResultsRise{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.02,.92)}46%{opacity:1;filter:blur(0);transform:translateY(-1px) scale(.994,1.045)}72%{transform:translateY(.4px) scale(1.01,.982)}100%{transform:none}}

.juTestResults{width:414px;container-type:inline-size}
.juTestResults .shell{display:flex;flex-direction:column;align-items:stretch;border-radius:30px;padding:19px;gap:14px;width:100%;font-size:14px;line-height:1.35}
.juTestResults .top,.juTestResults .foot,.juTestResults .line,.juTestResults .group{display:flex;align-items:center;gap:9px;min-width:0}
.juTestResults .top{height:32px}
.juTestResults .foot{min-height:38px;justify-content:space-between}
.juTestResults .top strong{font-size:16px;letter-spacing:-.034em;font-weight:655}
.juTestResults .tail{margin-left:auto}
.juTestResults .buddy{flex:none;transform-origin:50% 90%}
.juTestResults .eyes{transform-box:fill-box;transform-origin:center}
.juTestResults [data-busy=true] .buddy{animation:TestResultsbob .96s infinite}
.juTestResults [data-busy=true] .eyes{animation:TestResultslook 1.92s infinite}
.juTestResults [data-done=true] .buddy{animation:TestResultsyay .48s both}
.juTestResults [data-done=true] .eyes{transform:scaleY(.33)}
.juTestResults .hint,.juTestResults small{font-size:12.5px;color:var(--dimAI);font-weight:525;letter-spacing:-.012em}
.juTestResults .act{background:var(--inkAI);color:var(--baseAI);height:38px;border-radius:24px;padding:0 15px;font-size:13px;gap:7px;font-weight:610;flex:none}
.juTestResults .act:disabled{opacity:.55}
.juTestResults .aiCount{color:var(--inkAI);display:inline-flex;align-items:center;min-height:28px;background:var(--softAI);border-radius:99px;padding:5px 10px;font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap}
.juTestResults .disc{width:32px;height:32px}
.juTestResults .tray{background:var(--softAI);border-radius:19px;min-width:0}
.juTestResults .mono{font:500 12px/1.6 ui-monospace,SFMono-Regular,monospace;letter-spacing:-.022em;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere}
.juTestResults .dot{display:inline-block;width:8px;height:8px;background:#18c789;border-radius:50%;flex:none}
.juTestResults .flip{animation:TestResultsflip .35s both}
.juTestResults .line{height:38px;width:100%;justify-content:flex-start;border-radius:15px;text-align:left}
@media(hover:hover) and (pointer:fine){.juTestResults .line:hover:not(:disabled){background:var(--softAI);transform:none}}
.juTestResults .line:active:not(:disabled){transform:scale(.985,.94)}
.juTestResults .line:focus-visible{outline-offset:-1px}
.juTestResults .line .cut{flex:1}
.juTestResults .viewport{overflow:auto;scrollbar-width:thin;overscroll-behavior:contain;min-width:0}
.juTestResults .wrap{min-width:0;overflow-wrap:anywhere}
@keyframes TestResultsflip{0%{opacity:0;filter:blur(3px);transform:translateY(4px) scale(.99,.94)}55%{opacity:1;filter:none;transform:translateY(-1px) scale(1,1.022)}}
@keyframes TestResultsbob{0%,100%{transform:scale(1.08,.88)}42%{transform:translateY(-3px) rotate(7deg) scale(.92,1.13)}73%{transform:rotate(-4deg)}}
@keyframes TestResultslook{30%,68%{transform:translate(2px,1px)}74%{transform:scaleY(.15)}}
@keyframes TestResultsyay{20%{transform:scale(1.18,.75)}55%{transform:translateY(-4px) scale(.9,1.16) rotate(-9deg)}80%{transform:scale(1.05,.94)}}
@container(max-width:330px){
.juTestResults .shell{padding:14px;gap:12px;border-radius:25px}
.juTestResults .top,.juTestResults .foot,.juTestResults .line{gap:6px}
.juTestResults .act{padding:0 12px;font-size:12.5px}
.juTestResults .hint,.juTestResults small{font-size:12px}
.juTestResults .top strong{font-size:14px}
.juTestResults .aiCount{font-size:11px;padding:5px 8px}
}

.juTestResults .tests{max-height:174px;min-height:114px}
.juTestResults .line{padding:0 6px}
.juTestResults .line .chevron{transition:transform .3s var(--bounceAI);color:var(--dimAI)}
.juTestResults .line[aria-expanded=true] .chevron{transform:rotate(180deg)}
.juTestResults .result{width:21px;height:21px;display:grid;place-items:center;background:#ff5571;border-radius:50%;flex:none}
.juTestResults .result svg:last-child{color:white}
.juTestResults .result i{width:9px;height:9px;background:white;border-radius:50%;animation:TestResultsbob .6s infinite}
.juTestResults .result[data-pass=true]{background:#19c589;animation:TestResultsyay .38s}
.juTestResults .detail{color:var(--dimAI);background:var(--softAI);padding:8px 12px;border-radius:14px}
.juTestResults .beads{display:flex;gap:3px}
.juTestResults .beads i{transition:transform .38s var(--bounceAI),background .25s}
.juTestResults .beads i[data-pass=false]{background:#ff5571}
.juTestResults [data-done=true] .beads i{transform:scale(1.28)}
.juTestResults .success{display:grid;place-items:center;border-radius:50%;width:32px;height:32px;color:white;background:#19c589}

.juTestResults button[aria-label=Pause] rect{transform-box:fill-box;transform-origin:center;animation:TestResultsbars .42s both}
.juTestResults button[aria-label=Pause] rect:last-child{animation-delay:55ms}
@keyframes TestResultsbars{0%{transform:translateY(1.5px) scale(1.24,.52)}48%{transform:translateY(-1px) scale(.94,1.12)}74%{transform:scale(1.04,.95)}}
.juTestResults button:focus-visible{outline-offset:2px}
.juTestResults:has(button:focus-visible) *, .juTestResults button:focus-visible{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.juTestResults, .juTestResults *, .juTestResults *::after, .juTestResults *::before{animation:none!important;transition:none!important}}

`}</style>
      <div className="shell" data-busy={busy} data-done={done}>
        <div className="top">
          <span className="buddy">
            <svg aria-hidden="true" width="31" height="31" viewBox="0 0 40 40">
              <path
                fill="#1bc993"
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
          <strong className="cut" title={title}>
            {title}
          </strong>
          <span className="aiCount tail">
            {count} / {rows.length}
          </span>
        </div>
        <div className="viewport tests">
          {!rows.length && <small>No tests yet</small>}
          {rows.map((r, i) => (
            <div key={i}>
              <button
                className="line"
                type="button"
                aria-expanded={open === i}
                onClick={() => expand(open === i ? -1 : i)}
              >
                <span
                  key={String(r.passed)}
                  aria-label={r.passed ? "Passed" : "Failed"}
                  role="img"
                  className="result"
                  data-pass={r.passed}
                >
                  {r.passed ? (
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
                  ) : busy ? (
                    <i />
                  ) : (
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
                  )}
                </span>
                <span className="cut" title={r.name}>
                  {r.name}
                </span>
                <span className="chevron">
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
              {open === i && (
                <div className="detail mono flip">
                  {r.detail || (r.passed ? "Passed" : "Failed")}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="foot">
          <span className="group hint" role="status">
            <span className="beads" aria-hidden="true">
              {rows.slice(0, 5).map((r, i) => (
                <i
                  className="dot"
                  key={i}
                  data-pass={r.passed}
                  style={{ transitionDelay: i * 34 + "ms" }}
                />
              ))}
            </span>
            {busy
              ? "Running…"
              : done
                ? "All passed"
                : rows.length
                  ? rows.length - count + " failed"
                  : "No results"}
          </span>
          {onRetry && !done && rows.length > 0 && (
            <button
              type="button"
              className="act"
              disabled={busy}
              onClick={retry}
            >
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
              {busy ? "Retrying" : "Retry failed"}
            </button>
          )}
          {done && allowReset && (
            <button
              type="button"
              className="disc"
              aria-label="Reset results"
              onClick={() => {
                update(tests);
                expand(-1);
              }}
            >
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
            </button>
          )}
          {done && !allowReset && (
            <span className="pop success">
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
          )}
        </div>
      </div>
    </div>
  );
}
