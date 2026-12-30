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
import { JellyExternalLink, JellyUser } from "madeofjelly";
export function HoverCard({
  name,
  handle,
  bio,
  url,
}: {
  name: string;
  handle: string;
  bio: string;
  url: string;
}) {
  const [open, show] = React.useState(false),
    root = React.useRef<HTMLDivElement>(null),
    pin = React.useRef(false),
    timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined),
    trigger = React.useRef<HTMLButtonElement>(null);
  function close() {
    clearTimeout(timer.current);
    pin.current = false;
    show(false);
  }
  React.useEffect(() => {
    function outside(e: Event) {
      if (!root.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);

  return (
    <div className="juHoverCard">
      <style dangerouslySetInnerHTML={{ __html: `
.juHoverCard{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juHoverCard,.juHoverCard *{box-sizing:border-box}
.juHoverCard button,.juHoverCard input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juHoverCard button,.juHoverCard .jxRow{display:flex;align-items:center;gap:8px}
.juHoverCard button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juHoverCard button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juHoverCard button:disabled{cursor:default;opacity:.56}
.juHoverCard button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juHoverCard .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juHoverCard .jxSoft{background:var(--softFill)}
.juHoverCard .jxDark{background:var(--pulp);color:var(--milk)}
.juHoverCard .jxSoft:hover{background:#9393a125}
.juHoverCard .jxIcon{padding:0;width:34px;flex:none}
.juHoverCard .jxIn{animation:HoverCardIn .51s both}
.juHoverCard .jxEnd{margin-left:auto}
.juHoverCard .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juHoverCard small{font-size:12px;opacity:.66;font-weight:500}
@keyframes HoverCardIn{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.045,.70)}36%{opacity:1;filter:none;transform:translateY(-1px) scale(.985,1.085)}65%{transform:scale(1.012,.975)}88%{transform:scale(.999,1.007)}100%{transform:none}}

.juHoverCard .profile{position:relative}
.juHoverCard .label{padding:6px 15px 6px 7px;min-height:44px;gap:9px}
.juHoverCard .avatar{display:grid;place-items:center;border-radius:50%;background:#ff4769;color:white;letter-spacing:-.04em;width:31px;height:31px;font-size:15px;font-weight:750;transition:transform .44s var(--give)}
.juHoverCard .label[aria-expanded=true] .avatar{transform:rotate(-12deg) scale(1.12)}
.juHoverCard .preview{position:absolute;bottom:calc(100% + 9px);left:50%;translate:-50% 0;width:min(242px,80vw);padding:12px 16px;transform-origin:50% 100%;box-shadow:0 12px 38px #16162a17,0 2px 6px #16162a0d;background:var(--milk);z-index:8;transition:opacity .17s,transform .34s var(--give),visibility .18s;overflow-wrap:anywhere}
.juHoverCard .preview:after{content:"";position:absolute;top:100%;height:12px;left:0;right:0}
.juHoverCard .preview[aria-hidden=true]{opacity:0;visibility:hidden;transform:translateY(5px) scale(.86,.7);pointer-events:none}
.juHoverCard .preview a{display:flex;align-items:center;gap:6px;text-decoration:none;color:inherit}
.juHoverCard .preview p{margin:6px 0 0;font-size:13px;font-weight:450;line-height:1.45;opacity:.75}

@media(prefers-reduced-motion:reduce){.juHoverCard,.juHoverCard *,.juHoverCard *::before,.juHoverCard *::after{animation:none!important;transition:none!important}}
` }} />
      <div
        ref={root}
        className="profile"
        onPointerEnter={(e) => {
          clearTimeout(timer.current);
          if (e.pointerType === "mouse") show(true);
        }}
        onPointerLeave={() => {
          if (!pin.current) timer.current = setTimeout(close, 155);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            close();
            trigger.current?.focus();
          }
        }}
      >
        <button
          type="button"
          className="jxFace label"
          ref={trigger}
          aria-expanded={open}
          onClick={() => {
            if (pin.current) close();
            else {
              pin.current = true;
              show(true);
            }
          }}
        >
          <span className="avatar">{name.slice(0, 1)}</span>
          {handle}
        </button>
        <div className="preview jxFace" aria-hidden={!open}>
          <div className="jxRow">
            <JellyUser size={19} />
            {name}
            {/^https?:\/\//i.test(url) && (
              <a
                href={url}
                className="jxEnd"
                aria-label={"Visit " + name}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={open ? 0 : -1}
              >
                <JellyExternalLink size={18} />
              </a>
            )}
          </div>
          <p>{bio}</p>
        </div>
      </div>
    </div>
  );
}
