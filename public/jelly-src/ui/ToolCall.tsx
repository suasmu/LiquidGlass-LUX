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
import {
  JellyTools,
  JellyCheck,
  JellyPlay,
  JellyRetry,
  JellyActivity,
} from "madeofjelly";
export function ToolCall({
  name,
  run,
}: {
  name: string;
  run: () => Promise<string>;
}) {
  const [phase, set] = React.useState("idle"),
    [detail, write] = React.useState(""),
    [open, expand] = React.useState(false);
  async function start() {
    if (phase === "busy") return;
    set("busy");
    expand(true);
    write("Working…");
    try {
      write(await run());
      set("done");
    } catch {
      write("Couldn’t finish. Try again.");
      set("error");
    }
  }

  return (
    <div className="juToolCall">
      <style dangerouslySetInnerHTML={{ __html: `
.juToolCall{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juToolCall,.juToolCall *{box-sizing:border-box}
.juToolCall button,.juToolCall input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juToolCall button,.juToolCall .jxRow{display:flex;align-items:center;gap:8px}
.juToolCall button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juToolCall button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juToolCall button:disabled{cursor:default;opacity:.56}
.juToolCall button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juToolCall .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juToolCall .jxSoft{background:var(--softFill)}
.juToolCall .jxDark{background:var(--pulp);color:var(--milk)}
.juToolCall .jxSoft:hover{background:#9393a125}
.juToolCall .jxIcon{padding:0;width:34px;flex:none}
.juToolCall .jxIn{animation:ToolCallIn .51s both}
.juToolCall .jxEnd{margin-left:auto}
.juToolCall .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juToolCall small{font-size:12px;opacity:.66;font-weight:500}
@keyframes ToolCallIn{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.045,.70)}36%{opacity:1;filter:none;transform:translateY(-1px) scale(.985,1.085)}65%{transform:scale(1.012,.975)}88%{transform:scale(.999,1.007)}100%{transform:none}}

.juToolCall .jxFace{width:250px;max-width:100%;padding:7px}
.juToolCall .heading{justify-content:flex-start;flex:1;padding-left:8px}
.juToolCall .heading>.jxIn,.juToolCall .dial{display:grid;place-items:center;width:21px;height:21px;line-height:0;flex:none}.juToolCall .heading:hover .arrow{color:#399fff}.juToolCall .dial{display:flex;animation:ToolCallturn 1.3s linear infinite}
@keyframes ToolCallturn{to{transform:rotate(360deg)}}
.juToolCall .drawer{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .34s cubic-bezier(.23,.82,.31,1),opacity .25s}
.juToolCall .drawer[data-open=true]{grid-template-rows:1fr;opacity:1}
.juToolCall .drawer>div{overflow:hidden}
.juToolCall .drawer p{font:500 12px/1.55 ui-monospace,monospace;margin:6px 0 0;background:var(--softFill);padding:10px;border-radius:14px;max-height:76px;overflow:auto;overflow-wrap:anywhere;white-space:pre-wrap}
.juToolCall .arrow{transition:transform .32s var(--give);font-size:17px}
.juToolCall [aria-expanded=true] .arrow{transform:rotate(90deg)}

@media(prefers-reduced-motion:reduce){.juToolCall,.juToolCall *,.juToolCall *::before,.juToolCall *::after{animation:none!important;transition:none!important}}
` }} />
      <div className="jxFace">
        <div className="jxRow">
          <button
            type="button"
            aria-expanded={open}
            className="heading"
            onClick={() => expand(!open)}
          >
            {phase === "busy" ? (
              <span className="dial">
                <JellyTools size={21} />
              </span>
            ) : phase === "done" ? (
              <span className="jxIn">
                <JellyCheck size={21} />
              </span>
            ) : (
              <JellyTools size={21} />
            )}
            <span className="jxCut">{name}</span>
            <svg
              className="jxEnd arrow"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              aria-hidden="true"
            >
              <path
                d="M5 3l4 4-4 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            className="jxIcon jxSoft"
            aria-label={phase === "idle" ? "Run tool" : "Run again"}
            disabled={phase === "busy"}
            onClick={start}
          >
            {phase === "idle" ? (
              <JellyPlay size={18} />
            ) : phase === "busy" ? (
              <JellyActivity size={20} />
            ) : (
              <span className="jxIn" style={{ display: "flex" }}>
                <JellyRetry size={20} trigger="hover" />
              </span>
            )}
          </button>
        </div>
        <div className="drawer" data-open={open} aria-hidden={!open}>
          <div>
            <p role="status" key={phase} className="jxIn">
              {detail || "Ready to run"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
