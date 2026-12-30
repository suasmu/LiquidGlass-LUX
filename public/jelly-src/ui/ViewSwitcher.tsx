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
import { JellyBoard, JellyColumns, JellyTable } from "madeofjelly";

type Props = {
  value?: "Table" | "Board" | "Columns";
  onChange?: (view: "Table" | "Board" | "Columns") => void;
};
export function ViewSwitcher({ value, onChange }: Props) {
  const labels = ["Table", "Board", "Columns"] as const;
  const [index, set] = React.useState(0);
  const current = value ? labels.indexOf(value) : index;
  return (
    <div className="juViewSwitcher">
      <style>{`
.juViewSwitcher{--surface:var(--jelly-fill,#f4f4f6);--ink:var(--jelly-ink,#1b1b20);--spring:cubic-bezier(.21,1.53,.36,1);position:relative;display:inline-flex;align-items:center;justify-content:center;max-width:100%;color:var(--ink);font:inherit;font-size:15px;font-weight:570;letter-spacing:-.025em;line-height:1.25;text-align:left}
.juViewSwitcher, .juViewSwitcher *{box-sizing:border-box}
.juViewSwitcher button,.juViewSwitcher input,.juViewSwitcher select,.juViewSwitcher textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;margin:0;background:none;min-width:0}
.juViewSwitcher input,.juViewSwitcher textarea{font-weight:450;font-size:16px}
.juViewSwitcher button,.juViewSwitcher .row{display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.juViewSwitcher button{cursor:pointer;padding:0 15px;min-height:40px;border-radius:99px;transition:transform .4s var(--spring),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juViewSwitcher button:disabled{opacity:.48;cursor:default}
.juViewSwitcher button:hover:not(:disabled){background:#9595aa16}
.juViewSwitcher button:active:not(:disabled){transform:scale(.94,.87);transition-duration:.1s}
.juViewSwitcher :focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juViewSwitcher input:focus,.juViewSwitcher textarea:focus{outline:none}
.juViewSwitcher .shell{max-width:100%;background:var(--surface);border-radius:24px;min-height:44px;transition:box-shadow .22s,transform .38s var(--spring)}
.juViewSwitcher [hidden]{display:none!important}
@keyframes ViewSwitcherPop{from{opacity:0;transform:translateY(5px) scale(.89);filter:blur(3px)}}
.juViewSwitcher .shell{gap:0;padding:4px;background:#92929f22;position:relative}.juViewSwitcher i{position:absolute;left:4px;width:46px;height:40px;background:var(--surface);border-radius:99px;box-shadow:0 1px 5px #16162b12;transition:transform .47s var(--spring)}.juViewSwitcher button{position:relative;padding:0;width:46px}.juViewSwitcher button[aria-pressed=false]{filter:grayscale(1);opacity:.6}
@media(prefers-reduced-motion:reduce){.juViewSwitcher, .juViewSwitcher *{transition:none!important;animation:none!important}}`}</style>
      <div className="row shell" role="group" aria-label="Layout">
        <i style={{ transform: "translateX(" + current * 100 + "%)" }} />
        {[JellyTable, JellyBoard, JellyColumns].map((Icon, i) => (
          <button
            key={i}
            type="button"
            aria-label={labels[i]}
            aria-pressed={i === current}
            onClick={() => {
              set(i);
              onChange?.(labels[i]);
            }}
          >
            <Icon size={22} trigger="hover" />
          </button>
        ))}
      </div>
    </div>
  );
}
