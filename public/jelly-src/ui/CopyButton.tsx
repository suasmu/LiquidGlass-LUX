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
  text: string;
  label?: string;
  onCopied?: () => void;
  className?: string;
};
export function CopyButton({
  text,
  label = "Copy",
  onCopied,
  className,
}: Props) {
  const [pressed, press] = React.useState(false);
  const release = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const started = React.useRef(0);
  function down() {
    clearTimeout(release.current);
    started.current = performance.now();
    press(true);
  }
  function up() {
    clearTimeout(release.current);
    release.current = setTimeout(
      () => press(false),
      Math.max(0, 104 - (performance.now() - started.current)),
    );
  }
  const [status, set] = React.useState<"idle" | "ok" | "error">("idle");
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const seq = React.useRef(0);
  React.useEffect(
    () => () => {
      seq.current++;
      clearTimeout(release.current);
      clearTimeout(timer.current);
    },
    [],
  );
  async function copy() {
    const n = ++seq.current;
    clearTimeout(timer.current);
    let success = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      success = false;
    }
    if (n !== seq.current) return;
    set(success ? "ok" : "error");
    timer.current = setTimeout(() => set("idle"), success ? 1280 : 2400);
    if (success) {
      onCopied?.();
    }
  }
  return (
    <button
      type="button"
      className={className}
      data-jelly-copy={status}
      data-press={pressed}
      onPointerDown={(e) => {
        if (e.isPrimary && e.button === 0) down();
      }}
      onPointerUp={up}
      onPointerLeave={up}
      onPointerCancel={up}
      onBlur={up}
      onKeyDown={(e) => {
        if (!e.repeat && ["Enter", " "].includes(e.key)) down();
      }}
      onKeyUp={up}
      onClick={copy}
    >
      <style dangerouslySetInnerHTML={{ __html: `
 [data-jelly-copy]{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:0 17px;height:44px;min-width:108px;background:var(--jelly-fill,#f3f3f5);color:var(--jelly-ink,#19191e);font:inherit;font-size:15px;font-weight:620;letter-spacing:-.02em;border:0;border-radius:99px;cursor:pointer;-webkit-tap-highlight-color:transparent;transform-origin:center 75%;transition:transform .52s cubic-bezier(.19,1.7,.35,1),background .26s}
 [data-jelly-copy]:hover{background:var(--jelly-hover,#ebebef)}
 [data-jelly-copy]:focus-visible{outline:2px solid currentColor;outline-offset:3px}
 [data-jelly-copy] .jc-label{display:grid;line-height:1.2}
 .jc-label>span{grid-area:1/1;transition:opacity .18s,transform .36s cubic-bezier(.17,1.35,.34,1),filter .19s}
 .jc-label>span[aria-hidden=true]{opacity:0;transform:translateY(-5px) scale(.94);filter:blur(3px)}
 .jc-label>span:last-child[aria-hidden=true]{transform:translateY(5px) scale(.94)}
 [data-jelly-copy=error]{color:#bd2846}
 .jc-stack{display:block;overflow:visible;flex:none}
 .jc-stack g,.jc-stack .jc-back{transform-origin:12px 12px;transition:transform .5s cubic-bezier(.16,1.48,.29,1),opacity .24s}
 .jc-stack .jc-check{stroke-dasharray:16;stroke-dashoffset:16;transition:stroke-dashoffset .16s ease-in}
 [data-jelly-copy=ok] .jc-check{stroke-dashoffset:0;transition:stroke-dashoffset .29s .105s cubic-bezier(.25,.9,.25,1)}
 [data-jelly-copy=ok] .jc-top{transform:translate(-2px,-2px) rotate(-4deg) scale(1.09)}
 [data-jelly-copy=ok] .jc-back{transform:translate(2px,2px) scale(.88);opacity:0}
 .jc-ticks{opacity:0;transform-origin:12px 12px}
 @keyframes jc-ping{0%{opacity:0;transform:scale(.57)}32%{opacity:1}100%{transform:scale(1.25);opacity:0}}
 @media(prefers-reduced-motion:no-preference){
 [data-jelly-copy=ok] .jc-ticks{animation:jc-ping .43s .16s both}
 [data-jelly-copy][data-press=true]{transform:scale(.956,.87);transition-duration:.095s;transition-timing-function:ease-out}
 [data-jelly-copy][data-press=true] .jc-top{transform:translate(-1px,-1px) scale(1.05,.94);transition-duration:.09s}
 @media(hover:hover){
 [data-jelly-copy=idle]:hover .jc-back{transform:translate(-1.1px,-1.6px) rotate(-12deg)}
 [data-jelly-copy=idle]:hover:not([data-press=true]) .jc-top{transform:translate(.9px,.4px) rotate(7deg)}
 }}
 @media(prefers-reduced-motion:reduce){[data-jelly-copy],[data-jelly-copy] *{transition:none!important;animation:none!important}}
 ` }} />
      <svg
        className="jc-stack"
        width="21"
        height="21"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <rect
          className="jc-back"
          x="2"
          y="2"
          width="15.6"
          height="16.6"
          rx="4.8"
          fill="#cbb6ff"
        />
        <g className="jc-top">
          <rect
            x="6.4"
            y="5.5"
            width="15.6"
            height="16.6"
            rx="4.8"
            fill="#9366fc"
          />
          <path
            className="jc-check"
            d="M10.7 13.8l2.4 2.35 4.65-5"
            stroke="white"
            fill="none"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <path
          className="jc-ticks"
          d="M-1 8l-2-1M6-1 5-3M19 1l1.5-2"
          stroke="#a27cff"
          strokeLinecap="round"
          strokeWidth="2.2"
        />
      </svg>
      <span className="jc-label" role="status" aria-live="polite">
        <span aria-hidden={status !== "idle"}>{label}</span>
        <span aria-hidden={status === "idle"}>
          {status === "error" ? "Copy failed" : "Copied"}
        </span>
      </span>
    </button>
  );
}
