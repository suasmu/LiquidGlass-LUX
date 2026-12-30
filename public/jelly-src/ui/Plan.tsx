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
  steps: string[];
  onStep: (step: string, index: number) => Promise<void>;
  onComplete?: () => void;
};
export function Plan({ title, steps, onStep, onComplete }: Props) {
  const [skip, setSkip] = React.useState<number[]>([]);
  const [phase, set] = React.useState("edit");
  const list = React.useRef<HTMLDivElement>(null);
  const [cursor, move] = React.useState(0);
  const chosen = steps.map((_, i) => i).filter((i) => !skip.includes(i));
  const busy = phase === "run",
    done = phase === "done";
  React.useEffect(() => {
    const box = list.current;
    const row = box?.querySelector<HTMLElement>("[data-now=true]");
    if (box && row) {
      const delta =
        row.getBoundingClientRect().bottom - box.getBoundingClientRect().bottom;
      if (delta > 0) box.scrollTop += delta;
    }
  }, [phase, cursor]);
  const lock = React.useRef(false);
  const generation = React.useRef(0);
  React.useEffect(() => {
    setSkip([]);
    set("edit");
    move(0);
    lock.current = false;
    return () => {
      generation.current++;
    };
  }, [title, JSON.stringify(steps)]);
  async function run() {
    if (lock.current) return;
    if (done) {
      set("edit");
      move(0);
      return;
    }
    lock.current = true;
    const id = generation.current;
    set("run");
    try {
      for (let j = cursor; j < chosen.length; j++) {
        const index = chosen[j];
        await onStep(steps[index], index);
        if (id !== generation.current) return;
        move(j + 1);
      }
    } catch {
      if (id === generation.current) set("error");
      return;
    } finally {
      if (id === generation.current) lock.current = false;
    }
    set("done");
    onComplete?.();
  }
  return (
    <div className="juPlan">
      <style>{`
.juPlan{--inkAI:var(--jelly-ink,#1b1b21);--baseAI:var(--jelly-fill,#fff);--softAI:color-mix(in srgb,var(--inkAI) 5.5%,var(--baseAI));--dimAI:color-mix(in srgb,var(--inkAI) 62%,var(--baseAI));--bounceAI:cubic-bezier(.19,1.58,.33,1);display:inline-grid;grid-template-columns:minmax(0,1fr);max-width:100%;position:relative;letter-spacing:-.024em;text-align:left;font-weight:570;font-size:15px;line-height:1.25;color:var(--inkAI)}
.juPlan *,.juPlan *::before,.juPlan *::after{box-sizing:border-box}
.juPlan .shell{display:flex;align-items:center;position:relative;background:var(--baseAI);color:inherit;padding:11px 14px;gap:10px;border-radius:28px;min-width:0;max-width:100%}
.juPlan button,.juPlan input{font:inherit;color:inherit;letter-spacing:inherit;min-width:0;outline-offset:3px}
.juPlan button{cursor:pointer;touch-action:manipulation;display:inline-flex;justify-content:center;align-items:center;gap:6px;user-select:none;-webkit-tap-highlight-color:transparent;border:none;background:none;padding:0;transition:transform .29s var(--bounceAI),background-color .22s,color .22s}
.juPlan button:focus-visible{outline:2px solid var(--dimAI)}
@media(hover:hover) and (pointer:fine){.juPlan button:hover:not(:disabled){transform:scale(1.023)}}
.juPlan button:active:not(:disabled){transform:scale(1.015,.91);transition-duration:105ms;transition-timing-function:cubic-bezier(.23,1,.32,1)}
.juPlan button:disabled{cursor:default}
.juPlan svg{display:block;flex:none}
.juPlan .disc{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--softAI)}
@media(hover:hover) and (pointer:fine){.juPlan .disc:hover{background:color-mix(in srgb,var(--inkAI) 10%,var(--baseAI))}}
.juPlan .stack{display:grid;gap:3px;min-width:0;text-align:left}
.juPlan small{font-size:12.5px;font-weight:510;color:var(--dimAI);letter-spacing:-.014em;line-height:1.3}
.juPlan .pop{display:inline-flex;align-items:center;gap:5px;animation:PlanRise .29s both}
.juPlan .cut{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
.juPlan .muted{color:var(--dimAI)}
@keyframes PlanRise{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.02,.92)}46%{opacity:1;filter:blur(0);transform:translateY(-1px) scale(.994,1.045)}72%{transform:translateY(.4px) scale(1.01,.982)}100%{transform:none}}

.juPlan{width:414px;container-type:inline-size}
.juPlan .shell{display:flex;flex-direction:column;align-items:stretch;border-radius:30px;padding:19px;gap:14px;width:100%;font-size:14px;line-height:1.35}
.juPlan .top,.juPlan .foot,.juPlan .line,.juPlan .group{display:flex;align-items:center;gap:9px;min-width:0}
.juPlan .top{height:32px}
.juPlan .foot{min-height:38px;justify-content:space-between}
.juPlan .top strong{font-size:16px;letter-spacing:-.034em;font-weight:655}
.juPlan .tail{margin-left:auto}
.juPlan .buddy{flex:none;transform-origin:50% 90%}
.juPlan .eyes{transform-box:fill-box;transform-origin:center}
.juPlan [data-busy=true] .buddy{animation:Planbob .96s infinite}
.juPlan [data-busy=true] .eyes{animation:Planlook 1.92s infinite}
.juPlan [data-done=true] .buddy{animation:Planyay .48s both}
.juPlan [data-done=true] .eyes{transform:scaleY(.33)}
.juPlan .hint,.juPlan small{font-size:12.5px;color:var(--dimAI);font-weight:525;letter-spacing:-.012em}
.juPlan .act{background:var(--inkAI);color:var(--baseAI);height:38px;border-radius:24px;padding:0 15px;font-size:13px;gap:7px;font-weight:610;flex:none}
.juPlan .act:disabled{opacity:.55}
.juPlan .aiCount{color:var(--inkAI);display:inline-flex;align-items:center;min-height:28px;background:var(--softAI);border-radius:99px;padding:5px 10px;font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap}
.juPlan .disc{width:32px;height:32px}
.juPlan .tray{background:var(--softAI);border-radius:19px;min-width:0}
.juPlan .mono{font:500 12px/1.6 ui-monospace,SFMono-Regular,monospace;letter-spacing:-.022em;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere}
.juPlan .dot{display:inline-block;width:8px;height:8px;background:#18c789;border-radius:50%;flex:none}
.juPlan .flip{animation:Planflip .35s both}
.juPlan .line{height:38px;width:100%;justify-content:flex-start;border-radius:15px;text-align:left}
@media(hover:hover) and (pointer:fine){.juPlan .line:hover:not(:disabled){background:var(--softAI);transform:none}}
.juPlan .line:active:not(:disabled){transform:scale(.985,.94)}
.juPlan .line:focus-visible{outline-offset:-1px}
.juPlan .line .cut{flex:1}
.juPlan .viewport{overflow:auto;scrollbar-width:thin;overscroll-behavior:contain;min-width:0}
.juPlan .wrap{min-width:0;overflow-wrap:anywhere}
@keyframes Planflip{0%{opacity:0;filter:blur(3px);transform:translateY(4px) scale(.99,.94)}55%{opacity:1;filter:none;transform:translateY(-1px) scale(1,1.022)}}
@keyframes Planbob{0%,100%{transform:scale(1.08,.88)}42%{transform:translateY(-3px) rotate(7deg) scale(.92,1.13)}73%{transform:rotate(-4deg)}}
@keyframes Planlook{30%,68%{transform:translate(2px,1px)}74%{transform:scaleY(.15)}}
@keyframes Planyay{20%{transform:scale(1.18,.75)}55%{transform:translateY(-4px) scale(.9,1.16) rotate(-9deg)}80%{transform:scale(1.05,.94)}}
@container(max-width:330px){
.juPlan .shell{padding:14px;gap:12px;border-radius:25px}
.juPlan .top,.juPlan .foot,.juPlan .line{gap:6px}
.juPlan .act{padding:0 12px;font-size:12.5px}
.juPlan .hint,.juPlan small{font-size:12px}
.juPlan .top strong{font-size:14px}
.juPlan .aiCount{font-size:11px;padding:5px 8px}
}

.juPlan .act .pop{gap:7px}
.juPlan .act svg{transition:transform .29s var(--bounceAI)}
@media(hover:hover) and (pointer:fine){.juPlan [data-done=false] .act:hover:not(:disabled) svg{transform:translateX(1.7px) scale(1.06,.96)}}
.juPlan [data-done=false] .act:active:not(:disabled) svg{transform:translateX(-1px) scale(.8,1.1)}
.juPlan .tasks{height:114px;transition:height .35s cubic-bezier(.2,.85,.25,1)}
.juPlan .tasks[data-fold=true]{height:54px}
.juPlan .line{padding:0 6px;gap:11px}
.juPlan .mark{width:21px;height:21px;border-radius:50%;display:grid;place-items:center;background:var(--softAI);color:white;transition:background .23s,transform .3s var(--bounceAI);flex:none}
.juPlan .mark svg{width:20px}
.juPlan [aria-pressed=true] .mark{background:#9574ff}
.juPlan [aria-pressed=false] .cut{color:var(--dimAI);text-decoration:line-through}
.juPlan [data-past=true] .mark,.juPlan .finished span{background:#15c68b;animation:Planyay .36s}
.juPlan [data-now=true] .mark{background:#ff879e}
.juPlan [data-busy=true] [data-now=true] .mark{background:#9574ff}
.juPlan .mark i{width:9px;height:9px;border-radius:100%;background:white;animation:Planbob .65s infinite}
.juPlan .finished{display:flex;align-items:center;gap:10px;height:54px;background:var(--softAI);border-radius:18px;padding:0 14px}
.juPlan .finished span{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;color:white}

.juPlan button[aria-label=Pause] rect{transform-box:fill-box;transform-origin:center;animation:Planbars .42s both}
.juPlan button[aria-label=Pause] rect:last-child{animation-delay:55ms}
@keyframes Planbars{0%{transform:translateY(1.5px) scale(1.24,.52)}48%{transform:translateY(-1px) scale(.94,1.12)}74%{transform:scale(1.04,.95)}}
.juPlan button:focus-visible{outline-offset:2px}
.juPlan:has(button:focus-visible) *, .juPlan button:focus-visible{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.juPlan, .juPlan *, .juPlan *::after, .juPlan *::before{animation:none!important;transition:none!important}}

`}</style>
      <div className="shell" data-busy={busy} data-done={done}>
        <div className="top">
          <span className="buddy">
            <svg aria-hidden="true" width="31" height="31" viewBox="0 0 40 40">
              <path
                fill="#9776ff"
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
            {phase === "edit"
              ? chosen.length + " selected"
              : cursor + " / " + chosen.length}
          </span>
        </div>
        <div ref={list} className="viewport tasks" data-fold={done}>
          {done ? (
            <div className="finished flip">
              <span>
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
              Plan complete
            </div>
          ) : (
            steps.map((step, i) => {
              const j = chosen.indexOf(i),
                now = j === cursor && phase !== "edit",
                past = j >= 0 && j < cursor;
              return (
                <button
                  key={i}
                  className="line"
                  type="button"
                  disabled={phase !== "edit"}
                  aria-pressed={j >= 0}
                  data-now={now}
                  data-past={past}
                  onClick={() =>
                    setSkip((v) =>
                      v.includes(i) ? v.filter((k) => k !== i) : [...v, i],
                    )
                  }
                >
                  <span className="mark">
                    {now ? (
                      busy ? (
                        <i />
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          aria-hidden="true"
                          data-color="#FFC544"
                          viewBox="-12 -12 24 24"
                          style={{ overflow: "visible" }}
                        >
                          <g xmlns="http://www.w3.org/2000/svg">
                            <path
                              fill="#FFC544"
                              d="M-3-8Q0-13 3-8L10.3 5Q12.7 10 7 10H-7Q-12.7 10-10.3 5Z"
                            />
                            <rect
                              x="-1.6"
                              y="-4.3"
                              width="3.2"
                              height="7.8"
                              rx="1.6"
                              fill="white"
                            />
                            <circle cx="0" cy="6.4" r="1.55" fill="white" />
                          </g>
                        </svg>
                      )
                    ) : (
                      j >= 0 && (
                        <span className="pop" key={String(past)}>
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
                      )
                    )}
                  </span>
                  <span className="cut" title={step}>
                    {step}
                  </span>
                </button>
              );
            })
          )}
        </div>
        <div className="foot">
          <small className="wrap" role="status">
            {done
              ? "All steps finished"
              : busy
                ? "Running step " + (cursor + 1)
                : phase === "error"
                  ? "Step " + (cursor + 1) + " failed"
                  : "Select steps to run"}
          </small>
          <button
            type="button"
            className="act"
            disabled={busy || !chosen.length}
            onClick={run}
          >
            <span className="pop" key={phase}>
              {done
                ? "Reset"
                : busy
                  ? "Running"
                  : phase === "error"
                    ? "Retry"
                    : "Approve"}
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
              ) : (
                !busy && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    aria-hidden="true"
                    data-color="currentColor"
                    viewBox="-12 -12 24 24"
                    style={{ overflow: "visible" }}
                  >
                    <g xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M-9 0H8.7"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                      <path
                        d="M1.85-7.2L9.1 0 1.85 7.2"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                    </g>
                  </svg>
                )
              )}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
