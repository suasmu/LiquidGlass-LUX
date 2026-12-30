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
import { JellyLink, JellyExternalLink } from "madeofjelly";
export function InlineCitation({
  children,
  title,
  quote,
  url,
  index = 1,
}: {
  children: React.ReactNode;
  title: string;
  quote: string;
  url: string;
  index?: number;
}) {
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

  return (
    <div
      className="juInlineCitation"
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
      <style dangerouslySetInnerHTML={{ __html: `.juInlineCitation{position:relative;color:var(--jelly-ink,#1c1c21);background:var(--jelly-fill,#fff);border-radius:23px;font:inherit;font-size:14px;font-weight:560;letter-spacing:-.025em;line-height:1.35;box-shadow:0 2px 8px #1212220c;max-width:100%;--snap:cubic-bezier(.2,1.35,.33,1);--pale:#90909e15}
.juInlineCitation *,.juInlineCitation{box-sizing:border-box}
.juInlineCitation button,.juInlineCitation a{color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;cursor:pointer;background:none;border:none;border-radius:15px;padding:0;transition:transform .36s var(--snap),background .18s; -webkit-tap-highlight-color:transparent}
.juInlineCitation button:hover{background:#399fff29}.juInlineCitation .card a.line:hover{color:#2587e9}
.juInlineCitation button:active,.juInlineCitation a:active{transform:scale(.96,.92)}
.juInlineCitation .line{display:flex;justify-content:flex-start;align-items:center;gap:8px}
.juInlineCitation .end{margin-left:auto;display:flex;align-items:center}
.juInlineCitation .pad{padding:11px 15px}
.juInlineCitation small{font-size:12px;font-weight:500;opacity:.65}
.juInlineCitation .card{position:absolute;top:calc(100% + 8px);left:50%;translate:-50% 0;z-index:5;background:white;color:#19191d;box-shadow:0 12px 35px #19192819,0 2px 6px #19192809,inset 0 0 0 1px #19192809;padding:7px;width:min(236px,84vw);border-radius:21px;transform-origin:50% 0;animation:InlineCitationopen .32s var(--snap)}
.juInlineCitation .card.up{top:auto;bottom:calc(100% + 8px);transform-origin:50% 100%}
.juInlineCitation .card .line{width:100%;padding:0;min-height:21px;gap:7px;line-height:20px;font-weight:610}
.juInlineCitation .pop{animation:InlineCitationopen .35s var(--snap)}
@keyframes InlineCitationopen{from{opacity:0;filter:blur(3px);transform:scale(.89,.8)}}
@media(prefers-reduced-motion:reduce){.juInlineCitation *,.juInlineCitation{transition:none!important;animation:none!important}}
.juInlineCitation{padding:14px 17px;max-width:min(242px,100%);line-height:1.55;font-weight:460}
.juInlineCitation button{background:#399fff1c;color:#2587e9;font-weight:700;font-size:12px;min-width:20px;height:20px;padding-inline:4px;vertical-align:middle;position:relative;top:-1px;display:inline-flex;align-items:center;justify-content:center;line-height:20px;letter-spacing:0;font-variant-numeric:tabular-nums}
.juInlineCitation .card{padding:16px;overflow-wrap:anywhere}
.juInlineCitation .card:after{content:"";position:absolute;inset:-10px 0;z-index:-1}
.juInlineCitation .card a.line{margin-bottom:8px;color:inherit}
.juInlineCitation blockquote{margin:0;font-size:13px;color:#63636e}` }} />
      {children}{" "}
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
        aria-label={"Citation " + index}
      >
        {index}
      </button>
      {open && (
        <div id={id} className={up ? "card up" : "card"}>
          {/^https?:\/\//i.test(url) && (
            <a
              href={url}
              className="line"
              target="_blank"
              rel="noopener noreferrer"
            >
              <JellyLink size={18} />
              {title}
              <span className="end">
                <JellyExternalLink size={18} />
              </span>
            </a>
          )}
          <blockquote>{quote}</blockquote>
        </div>
      )}
    </div>
  );
}
