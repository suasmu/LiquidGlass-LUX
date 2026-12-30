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
import { JellyArchive } from "madeofjelly";

type Props = {
  open: boolean;
  message: string;
  onClose: () => void;
  onUndo?: () => void;
  duration?: number;
};
export function Toast({
  open,
  message,
  onClose,
  onUndo,
  duration = 4500,
}: Props) {
  const [paused, pause] = React.useState(false);
  const ref = React.useRef(onClose);
  React.useEffect(() => {
    ref.current = onClose;
  });
  React.useEffect(() => {
    if (!open) {
      pause(false);
      return;
    }
    if (paused || !duration) return;
    const t = setTimeout(() => ref.current(), duration);
    return () => clearTimeout(t);
  }, [open, paused, message, duration]);
  if (!open) return null;
  return (
    <div className="juToast">
      <style>{`
.juToast{--surface:var(--jelly-fill,#f4f4f6);--ink:var(--jelly-ink,#1b1b20);--spring:cubic-bezier(.21,1.53,.36,1);position:relative;display:inline-flex;align-items:center;justify-content:center;max-width:100%;color:var(--ink);font:inherit;font-size:15px;font-weight:570;letter-spacing:-.025em;line-height:1.25;text-align:left}
.juToast, .juToast *{box-sizing:border-box}
.juToast button,.juToast input,.juToast select,.juToast textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;margin:0;background:none;min-width:0}
.juToast input,.juToast textarea{font-weight:450;font-size:16px}
.juToast button,.juToast .row{display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.juToast button{cursor:pointer;padding:0 15px;min-height:40px;border-radius:99px;transition:transform .4s var(--spring),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juToast button:disabled{opacity:.48;cursor:default}
.juToast button:hover:not(:disabled){background:#9595aa16}
.juToast button:active:not(:disabled){transform:scale(.94,.87);transition-duration:.1s}
.juToast :focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juToast input:focus,.juToast textarea:focus{outline:none}
.juToast .shell{max-width:100%;background:var(--surface);border-radius:24px;min-height:44px;transition:box-shadow .22s,transform .38s var(--spring)}
.juToast .round{width:36px;min-height:36px;padding:0;flex:none}
.juToast .pop{animation:ToastPop .42s var(--spring)}
.juToast [hidden]{display:none!important}
@keyframes ToastPop{from{opacity:0;transform:translateY(5px) scale(.89);filter:blur(3px)}}
.juToast .shell{padding:4px 3px 4px 14px;font-size:14px;gap:6px}.juToast button{padding:0 6px;color:#9571ff}.juToast .round{font-size:20px;color:inherit}
@media(prefers-reduced-motion:reduce){.juToast, .juToast *{transition:none!important;animation:none!important}}`}</style>
      <div
        className="row shell pop"
        onMouseEnter={() => pause(true)}
        onMouseLeave={() => pause(false)}
        onFocus={() => pause(true)}
        onBlur={() => pause(false)}
      >
        <JellyArchive size={20} />
        <span role="status">{message}</span>
        {onUndo && (
          <button
            type="button"
            onClick={() => {
              onUndo();
              onClose();
            }}
          >
            Undo
          </button>
        )}
        <button
          type="button"
          className="round"
          aria-label="Dismiss"
          onClick={onClose}
        >
          ×
        </button>
      </div>
    </div>
  );
}
