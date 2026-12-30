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
type Props = { onRefresh: () => void | Promise<void> };
export function PullToRefresh({ onRefresh }: Props) {
  const [status, set] = React.useState("idle");
  const [pull, stretch] = React.useState(0);
  const start = React.useRef<number | null>(null);
  const moved = React.useRef(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  React.useEffect(() => () => clearTimeout(timer.current), []);
  async function run() {
    if (status === "busy") return;
    clearTimeout(timer.current);
    set("busy");
    try {
      await onRefresh();
      set("ok");
    } catch {
      set("error");
    }
    timer.current = setTimeout(() => set("idle"), 1500);
  }
  function drag(e: React.PointerEvent<HTMLButtonElement>) {
    if (!e.isPrimary || start.current === null) return;
    const d = Math.max(0, e.clientY - start.current);
    if (Math.abs(e.clientY - start.current) > 4) moved.current = true;
    stretch(Math.min(58, d * 0.66));
  }
  function end() {
    start.current = null;
    stretch(0);
  }

  return (
    <div className="juPullToRefresh">
      <style>{`
.juPullToRefresh{--snap:cubic-bezier(.22,1.55,.34,1);--text:var(--jelly-ink,#191920);--bg:var(--jelly-fill,#fff);--muted:color-mix(in srgb,var(--text) 58%,var(--bg));--wash:color-mix(in srgb,var(--text) 6%,var(--bg));display:inline-grid;position:relative;max-width:100%;color:var(--text);letter-spacing:-.025em;font-size:15px;font-weight:600;line-height:1.2;text-align:left}
.juPullToRefresh *{box-sizing:border-box}
.juPullToRefresh .shell{display:flex;align-items:center;justify-content:center;gap:10px;position:relative;padding:12px 17px;border-radius:26px;background:var(--bg);color:var(--text);max-width:100%;min-width:0}
.juPullToRefresh button{display:inline-flex;align-items:center;justify-content:center;position:relative;gap:6px;padding:0;border:0;background:none;font:inherit;color:inherit;letter-spacing:inherit;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:transform .48s var(--snap),background-color .23s,color .23s}
.juPullToRefresh button:focus-visible{outline:2px solid var(--text);outline-offset:3px}
.juPullToRefresh button:hover:not(:disabled){transform:scale(1.035)}
.juPullToRefresh button:active:not(:disabled){transform:scale(1.025,.9);transition-duration:90ms}
.juPullToRefresh button:disabled{cursor:default}
.juPullToRefresh svg{flex:none;display:block}
.juPullToRefresh .soft{background:var(--wash);border-radius:99px;width:34px;height:34px;font-size:19px}
.juPullToRefresh .stack{display:grid;gap:3px;text-align:left}
.juPullToRefresh small{color:var(--muted);font-size:12px;font-weight:500;letter-spacing:-.015em;line-height:1.3}
.juPullToRefresh .rise{display:inline-flex;align-items:center;justify-content:center;gap:5px;animation:PullToRefreshrise .53s both}
@keyframes PullToRefreshrise{0%{opacity:0;filter:blur(3px);transform:translateY(5px) scale(1.06,.78)}48%{opacity:1;filter:none;transform:translateY(-1px) scale(.97,1.09)}73%{transform:scale(1.02,.97)}100%{transform:none}}

.juPullToRefresh button.shell{touch-action:none;min-width:186px;gap:9px;border-radius:32px;cursor:grab}
.juPullToRefresh button.shell:active:not(:disabled){transform:scale(.98);cursor:grabbing}
.juPullToRefresh .drop{transform-origin:50% 0;transition:transform .62s cubic-bezier(.19,1.7,.26,1);pointer-events:none}
.juPullToRefresh [data-state=busy] svg{animation:PullToRefreshhop .64s infinite}
.juPullToRefresh .shell:hover svg{rotate:7deg;transition:rotate .35s var(--snap)}
.juPullToRefresh [data-state=ok] svg{animation:PullToRefreshrise .5s}
@keyframes PullToRefreshhop{0%,100%{transform:scale(1.14,.86)}50%{transform:translateY(-8px) scale(.92,1.12)}}
@media(prefers-reduced-motion:reduce){.juPullToRefresh, .juPullToRefresh *, .juPullToRefresh *::before, .juPullToRefresh *::after{animation:none!important;transition:none!important;transform:none!important}}
`}</style>
      <button
        type="button"
        className="shell"
        aria-label="Refresh"
        aria-busy={status === "busy"}
        disabled={status === "busy"}
        data-state={status}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          start.current = e.clientY;
          moved.current = false;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={drag}
        onPointerUp={(e) => {
          if (!e.isPrimary || start.current === null) return;
          const distance = e.clientY - start.current;
          end();
          if (distance >= 54) {
            moved.current = true;
            run();
          }
        }}
        onLostPointerCapture={end}
        onPointerCancel={end}
        onClick={(e) => {
          if (!e.detail || !moved.current) run();
        }}
      >
        <span
          className="drop"
          style={{
            transform:
              "translateY(" +
              pull * 0.38 +
              "px) scale(" +
              (1 - pull * 0.002) +
              "," +
              (1 + pull * 0.008) +
              ")",
            transition: pull ? "none" : undefined,
          }}
        >
          <svg width="28" height="28" viewBox="0 0 40 40" aria-hidden="true">
            <path
              fill="#FF4769"
              d="M3 25C4 11 9 5 20 5S36 12 37 25C38 34 31 37 26 33Q24 31 22 34Q19 37 15 34Q13 31 10 33C4 36 1 38 3 25Z"
            />
            <path
              stroke="#42152f"
              strokeWidth="3.4"
              strokeLinecap="round"
              d="M15 18v3m10-3v3"
            />
          </svg>
        </span>
        <span aria-live="polite" style={{ width: 108, textAlign: "center" }}>
          <span className="rise" key={pull >= 35.64 ? "release" : status}>
            {pull >= 35.64
              ? "Release"
              : status === "busy"
                ? "Refreshing…"
                : status === "ok"
                  ? "Up to date"
                  : status === "error"
                    ? "Try again"
                    : "Pull to refresh"}
          </span>
        </span>
      </button>
    </div>
  );
}
