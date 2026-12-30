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
import { JellyReply } from "madeofjelly";
export function MessageBranch({
  messages,
  onChange,
}: {
  messages: string[];
  onChange?: (index: number) => void;
}) {
  const [index, set] = React.useState(0),
    [x, offset] = React.useState(0),
    [dir, direction] = React.useState(1);
  const active = React.useRef<{ id: number; start: number } | null>(null);
  const current = Math.max(0, Math.min(index, messages.length - 1));
  function go(d: number) {
    const next = current + d;
    if (next >= 0 && next < messages.length) {
      direction(d);
      set(next);
      onChange?.(next);
    }
    offset(0);
  }
  function cancel() {
    active.current = null;
    offset(0);
  }

  return (
    <div className="juMessageBranch">
      <style dangerouslySetInnerHTML={{ __html: `
.juMessageBranch{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juMessageBranch,.juMessageBranch *{box-sizing:border-box}
.juMessageBranch button,.juMessageBranch input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juMessageBranch button,.juMessageBranch .jxRow{display:flex;align-items:center;gap:8px}
.juMessageBranch button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juMessageBranch button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juMessageBranch button:disabled{cursor:default;opacity:.56}
.juMessageBranch button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juMessageBranch .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juMessageBranch .jxSoft{background:var(--softFill)}
.juMessageBranch .jxDark{background:var(--pulp);color:var(--milk)}
.juMessageBranch .jxSoft:hover{background:#9393a125}
.juMessageBranch .jxIcon{padding:0;width:34px;flex:none}
.juMessageBranch .jxIn{animation:MessageBranchIn .46s both}
.juMessageBranch .jxEnd{margin-left:auto}
.juMessageBranch .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juMessageBranch small{font-size:12px;opacity:.66;font-weight:500}
@keyframes MessageBranchIn{0%{opacity:0;filter:blur(3px);transform:translateY(4px) scale(.87,.72)}42%{opacity:1;filter:none;transform:translateY(-1px) scale(1.025,1.06)}72%{transform:scale(1,.98)}100%{transform:none}}

.juMessageBranch{width:254px}
.juMessageBranch .jxFace{padding:12px 14px}
.juMessageBranch .jxRow>span:has(>svg),.juMessageBranch button>span:has(>svg){display:flex;align-items:center;flex:none}
.juMessageBranch button:hover:not(:disabled){background-color:var(--softFill)}
.juMessageBranch .jxRow>button{min-width:0}
.juMessageBranch .jxRow{min-height:28px}
.juMessageBranch .jxNum{font-variant-numeric:tabular-nums;white-space:nowrap;font-size:12px}
.juMessageBranch .jxExpand{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .36s cubic-bezier(.24,.88,.28,1),opacity .24s}
.juMessageBranch .jxExpand[data-open=true]{grid-template-rows:1fr;opacity:1}
.juMessageBranch .jxExpand>div{overflow:hidden}
.juMessageBranch .jxExpand[data-open=true]>div{animation:MessageBranchIn .45s}

.juMessageBranch .jxFace{padding:13px 14px 6px}
.juMessageBranch .bubble{touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none;line-height:1.42;display:flex;gap:9px;transform-origin:50% 100%;transition:transform .5s var(--give);padding:5px 2px;min-height:53px}
.juMessageBranch .bubble:hover{color:color-mix(in srgb,currentColor 85%,#399fff)}.juMessageBranch .bubble:active{transition:none;cursor:grabbing}
.juMessageBranch .bubble .copy{animation:MessageBranchslide .47s var(--give);overflow-wrap:anywhere}
@keyframes MessageBranchslide{from{opacity:0;filter:blur(3px);transform:translateX(var(--shift)) scale(.93,.85)}}
.juMessageBranch .pager{display:flex;justify-content:center;align-items:center;gap:5px}
.juMessageBranch .pager button{font-size:19px}
.juMessageBranch .jxNum{min-width:42px;text-align:center}

.juMessageBranch .bubble{gap:8px;line-height:20px;align-items:flex-start;min-height:54px}
.juMessageBranch .bubble>span:first-child{display:flex;flex:none}
.juMessageBranch .pager button{transition:background .17s,scale .42s var(--give)}
.juMessageBranch .pager button svg{transition:transform .35s var(--give)}
.juMessageBranch .pager button:first-child:hover:not(:disabled) svg{transform:translateX(-2px)}
.juMessageBranch .pager button:last-child:hover:not(:disabled) svg{transform:translateX(2px)}
.juMessageBranch .pager .jxNum{display:grid;place-items:center}
.juMessageBranch .bubble .copy{min-width:0}
@media(prefers-reduced-motion:reduce){.juMessageBranch,.juMessageBranch *,.juMessageBranch *::before,.juMessageBranch *::after{animation:none!important;transition:none!important}}
` }} />
      <div className="jxFace">
        <div
          className="bubble"
          style={{
            transform: "translateX(" + x + "px) rotate(" + x * 0.08 + "deg)",
          }}
          onPointerDown={(e) => {
            if (active.current || e.button !== 0) return;
            active.current = { id: e.pointerId, start: e.clientX };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (active.current?.id === e.pointerId)
              offset(Math.tanh((e.clientX - active.current.start) / 75) * 16);
          }}
          onPointerUp={(e) => {
            if (active.current?.id !== e.pointerId) return;
            const delta = e.clientX - active.current.start;
            cancel();
            if (Math.abs(delta) > 34) go(delta < 0 ? 1 : -1);
          }}
          onPointerCancel={cancel}
          onLostPointerCapture={cancel}
        >
          <JellyReply size={20} trigger="hover" />
          <span
            className="copy"
            aria-live="polite"
            key={current}
            style={{ "--shift": dir * 21 + "px" } as React.CSSProperties}
          >
            {messages[current] || "No messages"}
          </span>
        </div>
        <div className="pager">
          <button
            type="button"
            className="jxIcon"
            aria-label="Previous response"
            disabled={!current}
            onClick={() => go(-1)}
          >
            <svg width="16" height="16" aria-hidden="true">
              <path
                d="M10 4 6 8l4 4"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.3"
              />
            </svg>
          </button>
          <span className="jxNum jxIn" key={current}>
            {messages.length ? current + 1 : 0} / {messages.length}
          </span>
          <button
            type="button"
            className="jxIcon"
            aria-label="Next response"
            disabled={current >= messages.length - 1}
            onClick={() => go(1)}
          >
            <svg width="16" height="16" aria-hidden="true">
              <path
                d="m6 4 4 4-4 4"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.3"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
