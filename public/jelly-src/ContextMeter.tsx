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
import { JellyContext } from "madeofjelly";
export function ContextMeter({ used, limit }: { used: number; limit: number }) {
  const [open, set] = React.useState(false),
    [up, flip] = React.useState(false),
    root = React.useRef<HTMLDivElement>(null),
    trigger = React.useRef<HTMLButtonElement>(null),
    id = React.useId();
  const pinned = React.useRef(false);
  function show() {
    const r = root.current!.getBoundingClientRect();
    flip(innerHeight - r.bottom < 245 && r.top > 245);
    set(true);
  }
  function close() {
    pinned.current = false;
    set(false);
    trigger.current?.focus({ preventScroll: true });
  }
  React.useEffect(() => {
    if (!open) return;
    function outside(e: Event) {
      if (!root.current?.contains(e.target as Node)) {
        pinned.current = false;
        set(false);
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  const pct =
    limit > 0
      ? Math.max(0, Math.min(100, Math.round((100 * used) / limit)))
      : 0;

  return (
    <div
      className="juContextMeter"
      ref={root}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          close();
        }
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") show();
      }}
      onPointerLeave={() => {
        if (!pinned.current && !root.current?.contains(document.activeElement))
          set(false);
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: `.juContextMeter{position:relative;color:var(--jelly-ink,#1c1c21);background:var(--jelly-fill,#fff);border-radius:23px;font:inherit;font-size:14px;font-weight:560;letter-spacing:-.025em;line-height:1.35;box-shadow:0 2px 8px #1212220c;max-width:100%;--snap:cubic-bezier(.2,1.35,.33,1);--pale:#90909e15}
.juContextMeter *,.juContextMeter{box-sizing:border-box}
.juContextMeter button,.juContextMeter a{color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;cursor:pointer;background:none;border:none;border-radius:15px;padding:0;transition:transform .36s var(--snap),background .18s; -webkit-tap-highlight-color:transparent}
.juContextMeter .card button:hover,.juContextMeter .card a:hover{background:var(--pale)}
.juContextMeter button:active,.juContextMeter a:active{transform:scale(.96,.92)}
.juContextMeter .line{display:flex;justify-content:flex-start;align-items:center;gap:8px}
.juContextMeter .end{margin-left:auto;display:flex;align-items:center}
.juContextMeter .pad{padding:11px 16px;border-radius:inherit;min-height:45px;white-space:nowrap}
.juContextMeter small{font-size:12px;font-weight:500;opacity:.65}
.juContextMeter .card{position:absolute;top:calc(100% + 8px);left:50%;translate:-50% 0;z-index:5;background:white;color:#19191d;box-shadow:0 12px 35px #19192819,0 2px 6px #19192809,inset 0 0 0 1px #19192809;padding:7px;width:min(236px,84vw);border-radius:21px;transform-origin:50% 0;animation:ContextMeteropen .32s var(--snap)}
.juContextMeter .card.up{top:auto;bottom:calc(100% + 8px);transform-origin:50% 100%}
.juContextMeter .card .line{width:100%;padding:0;min-height:21px;gap:7px;line-height:20px;font-weight:610}
.juContextMeter .pop{animation:ContextMeteropen .35s var(--snap)}
@keyframes ContextMeteropen{from{opacity:0;filter:blur(3px);transform:scale(.89,.8)}}
@media(prefers-reduced-motion:reduce){.juContextMeter *,.juContextMeter{transition:none!important;animation:none!important}}
.juContextMeter .card{padding:16px}
.juContextMeter .bar{background:#eeeef1;border-radius:12px;overflow:hidden;margin:12px 0 8px}
.juContextMeter .bar i{display:block;height:8px;border-radius:12px;background:#19bf8a;transition:width .45s}
.juContextMeter circle{transition:stroke-dashoffset .55s ease}
.juContextMeter .card:after{content:"";position:absolute;inset:-10px 0;z-index:-1}` }} />
      <button
        type="button"
        ref={trigger}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => {
          if (pinned.current) close();
          else {
            pinned.current = true;
            show();
          }
        }}
        className="line pad"
      >
        <svg
          width="23"
          height="23"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="4"
        >
          <circle cx="12" cy="12" r="9" stroke="#8d8d9b26" />
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke={pct >= 90 ? "#ff4769" : "#19bf8a"}
            strokeDasharray="56.55"
            strokeDashoffset={56.55 * (1 - pct / 100)}
            strokeLinecap="round"
            transform="rotate(-90 12 12)"
          />
        </svg>
        Context <small>{pct}%</small>
      </button>
      {open && (
        <div id={id} className={up ? "card up" : "card"}>
          <div className="line">
            <JellyContext size={18} />
            Context window
          </div>
          <div className="bar">
            <i style={{ width: pct + "%" }} />
          </div>
          <small>
            {used.toLocaleString("en-US")} of {limit.toLocaleString("en-US")}{" "}
            tokens
          </small>
        </div>
      )}
    </div>
  );
}
