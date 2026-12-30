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
  JellyGlobe,
  JellyFile,
  JellyKnowledge,
  JellyExternalLink,
} from "madeofjelly";
export function SourceStack({
  sources,
}: {
  sources: { title: string; url: string }[];
}) {
  const [open, set] = React.useState(false),
    [up, flip] = React.useState(false),
    root = React.useRef<HTMLDivElement>(null),
    trigger = React.useRef<HTMLButtonElement>(null),
    id = React.useId();
  function show() {
    const r = root.current!.getBoundingClientRect();
    flip(innerHeight - r.bottom < 245 && r.top > 245);
    set(true);
  }
  function close() {
    set(false);
    trigger.current?.focus({ preventScroll: true });
  }
  React.useEffect(() => {
    if (!open) return;
    function outside(e: Event) {
      if (!root.current?.contains(e.target as Node)) set(false);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  const marks = [JellyGlobe, JellyFile, JellyKnowledge];
  const safe = sources.filter((s) => /^https?:\/\//i.test(s.url));

  return (
    <div
      className="juSourceStack"
      ref={root}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          close();
        }
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: `.juSourceStack{position:relative;color:var(--jelly-ink,#1c1c21);background:var(--jelly-fill,#fff);border-radius:23px;font:inherit;font-size:14px;font-weight:560;letter-spacing:-.025em;line-height:1.35;box-shadow:0 2px 8px #1212220c;max-width:100%;--snap:cubic-bezier(.2,1.35,.33,1);--pale:#90909e15}
.juSourceStack *,.juSourceStack{box-sizing:border-box}
.juSourceStack button,.juSourceStack a{color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;cursor:pointer;background:none;border:none;border-radius:15px;padding:0;transition:transform .36s var(--snap),background .18s; -webkit-tap-highlight-color:transparent}
.juSourceStack .card button:hover,.juSourceStack .card a:hover{background:var(--pale)}
.juSourceStack button:active,.juSourceStack a:active{transform:scale(.96,.92)}
.juSourceStack .line{display:flex;justify-content:flex-start;align-items:center;gap:8px}
.juSourceStack .end{display:flex;align-items:center;margin-left:auto}
.juSourceStack .pad{padding:11px 16px;border-radius:inherit;min-height:45px;white-space:nowrap}
.juSourceStack small{font-size:12px;font-weight:500;opacity:.65}
.juSourceStack .card{position:absolute;top:calc(100% + 8px);left:50%;translate:-50% 0;z-index:5;background:white;color:#19191d;box-shadow:0 12px 35px #19192819,0 2px 6px #19192809,inset 0 0 0 1px #19192809;padding:7px;width:min(236px,84vw);border-radius:21px;transform-origin:50% 0;animation:SourceStackopen .32s var(--snap)}
.juSourceStack .card.up{top:auto;bottom:calc(100% + 8px);transform-origin:50% 100%}
.juSourceStack .card .line{width:100%;padding:10px}
.juSourceStack .pop{animation:SourceStackopen .35s var(--snap)}
@keyframes SourceStackopen{from{opacity:0;filter:blur(3px);transform:scale(.89,.8)}}
@media(prefers-reduced-motion:reduce){.juSourceStack *,.juSourceStack{transition:none!important;animation:none!important}}
.juSourceStack .stack{display:flex;padding-left:6px;margin-right:4px}
.juSourceStack .stack>span{margin-left:-6px;border-radius:50%;background:var(--jelly-fill,#fff);display:flex;padding:2px;transition:transform .42s var(--snap)}
.juSourceStack .pad:hover .stack>span:first-child{transform:translate(-4px,-2px) rotate(-13deg)}
.juSourceStack .pad:hover .stack>span:nth-child(2){transform:translateY(-5px)}
.juSourceStack .pad:hover .stack>span:last-child{transform:translate(4px,-2px) rotate(13deg)}
.juSourceStack .card{max-height:210px;overflow:auto}
.juSourceStack .card a{overflow-wrap:anywhere}` }} />
      <button
        type="button"
        ref={trigger}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => (open ? close() : show())}
        className="line pad"
        disabled={!safe.length}
      >
        <span className="stack">
          {safe.slice(0, 3).map((s, i) => {
            const Icon = marks[i];
            return (
              <span key={i}>
                <Icon size={21} trigger="manual" />
              </span>
            );
          })}
        </span>
        {safe.length} {safe.length === 1 ? "source" : "sources"}
      </button>
      {open && (
        <div id={id} className={up ? "card up" : "card"}>
          {safe.map((s, i) => {
            const Icon = marks[i % 3];
            return (
              <a
                className="line"
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                key={i}
              >
                <Icon size={18} />
                {s.title}
                <span className="end">
                  <JellyExternalLink size={18} />
                </span>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
