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
import { JellyCheck, JellyDownload, JellyRetry } from "madeofjelly";

type Props = {
  filename: string;
  load: (progress: (value: number) => void) => Promise<Blob>;
};
export function DownloadButton({ filename, load }: Props) {
  const [phase, set] = React.useState("idle"),
    [value, progress] = React.useState(0);
  const target = React.useRef(0),
    finished = React.useRef(false);
  React.useEffect(() => {
    if (phase !== "loading") return;
    let frame = 0,
      last = performance.now(),
      shown = 0;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function draw(t: number) {
      const diff = target.current - shown;
      shown +=
        reduce || diff < 0.001
          ? diff
          : diff * (1 - Math.exp(-Math.max(0, t - last) / 74));
      last = t;
      progress(shown);
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [phase]);
  const busy = React.useRef(false),
    timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  async function start() {
    if (busy.current) return;
    busy.current = true;
    clearTimeout(timer.current);
    set("loading");
    finished.current = false;
    target.current = 0;
    progress(0);
    try {
      const file = await load((v) => {
        if (Number.isFinite(v)) target.current = Math.max(0, Math.min(1, v));
      });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(file);
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
      finished.current = true;
      if (target.current > 0) {
        target.current = 1;
        await new Promise((resolve) => setTimeout(resolve, 220));
      }
      set("done");
    } catch {
      set("error");
    } finally {
      busy.current = false;
      timer.current = setTimeout(() => set("idle"), 2400);
    }
  }
  return (
    <div className="juDownloadButton">
      <style>{`
.juDownloadButton{--surface:var(--jelly-fill,#f4f4f6);--ink:var(--jelly-ink,#1b1b20);--spring:cubic-bezier(.21,1.53,.36,1);position:relative;display:inline-flex;align-items:center;justify-content:center;max-width:100%;color:var(--ink);font:inherit;font-size:15px;font-weight:570;letter-spacing:-.025em;line-height:1.25;text-align:left}
.juDownloadButton, .juDownloadButton *{box-sizing:border-box}
.juDownloadButton button,.juDownloadButton input,.juDownloadButton select,.juDownloadButton textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;margin:0;background:none;min-width:0}
.juDownloadButton input,.juDownloadButton textarea{font-weight:450;font-size:16px}
.juDownloadButton button,.juDownloadButton .row{display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.juDownloadButton button{cursor:pointer;padding:0 15px;min-height:40px;border-radius:99px;transition:transform .4s var(--spring),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juDownloadButton button:disabled{opacity:.48;cursor:default}
.juDownloadButton button:hover:not(:disabled){background:#9595aa16}
.juDownloadButton button:active:not(:disabled){transform:scale(.94,.87);transition-duration:.1s}
.juDownloadButton :focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juDownloadButton input:focus,.juDownloadButton textarea:focus{outline:none}
.juDownloadButton .shell{max-width:100%;background:var(--surface);border-radius:24px;min-height:44px;transition:box-shadow .22s,transform .38s var(--spring)}
.juDownloadButton .round{width:36px;min-height:36px;padding:0;flex:none}
.juDownloadButton .shell{min-width:147px;display:grid;grid-template-columns:1fr}
.juDownloadButton .phase{grid-area:1/1;transition:opacity .15s,transform .23s ease,filter .2s;opacity:0;transform:translateY(-4px) scale(.96);filter:blur(2px);pointer-events:none}
.juDownloadButton .phase[aria-hidden=false]{opacity:1;transform:none;filter:none;pointer-events:auto;transition:opacity .22s .08s,transform .39s .05s cubic-bezier(.22,1.23,.37,1),filter .24s .06s}
.juDownloadButton .pct{font-variant-numeric:tabular-nums;width:71px;text-align:center}
.juDownloadButton .ring{transform:rotate(-90deg);color:#399fff}
.juDownloadButton .ring.wait{animation:DownloadButtonspin .84s linear infinite}
@keyframes DownloadButtonspin{to{transform:rotate(270deg)}}
@media(prefers-reduced-motion:reduce){.juDownloadButton, .juDownloadButton *{transition:none!important;animation:none!important}}`}</style>
      <button
        type="button"
        className="shell"
        aria-live="polite"
        aria-busy={phase === "loading"}
        onClick={start}
      >
        <span className="row phase" aria-hidden={phase !== "idle"}>
          <JellyDownload size={22} trigger="hover" />
          Download
        </span>
        <span className="row phase" aria-hidden={phase !== "loading"}>
          <svg
            aria-hidden="true"
            width="22"
            height="22"
            viewBox="0 0 22 22"
            className={phase === "loading" && !value ? "ring wait" : "ring"}
            fill="none"
            strokeWidth="3"
          >
            <circle cx="11" cy="11" r="8" stroke="#399fff24" />
            <circle
              cx="11"
              cy="11"
              r="8"
              stroke="currentColor"
              strokeLinecap="round"
              strokeDasharray="50.265"
              strokeDashoffset={50.265 * (1 - (value || 0.22))}
            />
          </svg>
          <span className="pct">
            {value
              ? Math.min(finished.current ? 100 : 99, Math.round(value * 100)) +
                "%"
              : "Preparing"}
          </span>
        </span>
        <span className="row phase" aria-hidden={phase !== "done"}>
          <JellyCheck size={22} />
          Downloaded
        </span>
        <span className="row phase" aria-hidden={phase !== "error"}>
          <JellyRetry size={20} />
          Try again
        </span>
      </button>
    </div>
  );
}
