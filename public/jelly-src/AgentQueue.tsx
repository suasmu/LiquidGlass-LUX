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
import { JellyQueue, JellyCheck, JellyPlay, JellyRetry } from "madeofjelly";
export function AgentQueue({
  steps,
  onRun,
}: {
  steps: string[];
  onRun: (step: string, index: number) => Promise<void>;
}) {
  const [done, update] = React.useState(0),
    [running, run] = React.useState(false),
    [failed, fail] = React.useState(false),
    [expanded, expand] = React.useState(true);
  const stop = React.useRef(false);
  React.useEffect(
    () => () => {
      stop.current = true;
    },
    [],
  );
  async function start() {
    if (running || !steps.length) return;
    stop.current = false;
    run(true);
    fail(false);
    let i = done === steps.length ? 0 : done;
    update(i);
    try {
      for (; i < steps.length; i++) {
        if (stop.current) break;
        await onRun(steps[i], i);
        update(i + 1);
      }
    } catch {
      fail(true);
    } finally {
      run(false);
    }
  }

  return (
    <div className="juAgentQueue">
      <style dangerouslySetInnerHTML={{ __html: `.juAgentQueue{position:relative;color:var(--jelly-ink,#1c1c21);background:var(--jelly-fill,#fff);border-radius:23px;font:inherit;font-size:14px;font-weight:560;letter-spacing:-.025em;line-height:1.35;box-shadow:0 2px 8px #1212220c;max-width:100%;--snap:cubic-bezier(.2,1.35,.33,1);--pale:#90909e15}
.juAgentQueue *,.juAgentQueue{box-sizing:border-box}
.juAgentQueue button,.juAgentQueue a{color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;cursor:pointer;background:none;border:none;border-radius:15px;padding:0;transition:transform .36s var(--snap),background .18s; -webkit-tap-highlight-color:transparent}
.juAgentQueue button:hover,.juAgentQueue a:hover{background:var(--pale)}
.juAgentQueue button:active,.juAgentQueue a:active{transform:scale(.96,.92)}
.juAgentQueue .line{display:flex;justify-content:flex-start;align-items:center;gap:8px}
.juAgentQueue .end{margin-left:auto}
.juAgentQueue .pad{padding:11px 15px}
.juAgentQueue small{font-size:12px;font-weight:500;opacity:.65}
.juAgentQueue .card{position:absolute;top:calc(100% + 8px);left:50%;translate:-50% 0;z-index:5;background:white;color:#19191d;box-shadow:0 12px 35px #19192819,0 2px 6px #19192809,inset 0 0 0 1px #19192809;padding:7px;width:min(236px,84vw);border-radius:21px;transform-origin:50% 0;animation:AgentQueueopen .32s var(--snap)}
.juAgentQueue .card.up{top:auto;bottom:calc(100% + 8px);transform-origin:50% 100%}
.juAgentQueue .card .line{width:100%;padding:10px}
.juAgentQueue .pop{animation:AgentQueueopen .35s var(--snap)}
@keyframes AgentQueueopen{from{opacity:0;filter:blur(3px);transform:scale(.89,.8)}}
@media(prefers-reduced-motion:reduce){.juAgentQueue *,.juAgentQueue{transition:none!important;animation:none!important}}
.juAgentQueue{width:252px;padding:6px}
.juAgentQueue .head{padding:0 8px;flex:1;min-width:0;height:32px;line-height:20px}
.juAgentQueue>.line{gap:6px}
.juAgentQueue button>span:has(>svg){display:flex;flex:none;align-items:center}
.juAgentQueue .head>span:first-child{translate:0 -1px}
.juAgentQueue>.pop{padding:2px 0 4px}
.juAgentQueue .count{margin-left:auto;line-height:20px;font-size:13px;font-variant-numeric:tabular-nums}
.juAgentQueue .task{padding:5px 8px;font-size:13px;color:inherit;opacity:.74}
.juAgentQueue .task.active{opacity:1}
.juAgentQueue .stepMark{flex:none;background:none;border:none;box-shadow:none;display:grid;place-items:center;width:22px;height:18px}
.juAgentQueue i{display:block;border:2px solid #aaaaba66;border-radius:50%;width:11px;height:11px}
.juAgentQueue .active i{border-color:#399fff;border-top-color:transparent;animation:AgentQueuespin .72s linear infinite}
.juAgentQueue .play{display:grid;place-items:center;width:32px;height:32px;background:var(--pale)}
@keyframes AgentQueuespin{to{transform:rotate(360deg)}}` }} />
      <div className="line">
        <button
          type="button"
          className="line head"
          aria-expanded={expanded}
          onClick={() => expand(!expanded)}
        >
          <JellyQueue size={22} />
          Tasks
          <span className="count" aria-live="polite">
            {failed ? "Retry" : done + " / " + steps.length}
          </span>
        </button>
        <button
          type="button"
          className="play"
          disabled={running || !steps.length}
          onClick={start}
          aria-label={
            failed ? "Retry" : done === steps.length ? "Replay" : "Run tasks"
          }
        >
          {done === steps.length || failed ? (
            <JellyRetry size={22} />
          ) : (
            <JellyPlay size={21} />
          )}
        </button>
      </div>
      {expanded && (
        <div className="pop">
          {steps.map((step, i) => (
            <div
              className={"line task " + (running && i === done ? "active" : "")}
              key={i}
            >
              <span className="stepMark">
                {done > i ? (
                  <span className="pop" style={{ display: "flex" }}>
                    <JellyCheck size={17} />
                  </span>
                ) : (
                  <i />
                )}
              </span>
              {step}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
