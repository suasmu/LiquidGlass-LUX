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
  options: string[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
};
export function SegmentedControl({
  options,
  value,
  defaultValue,
  onChange,
}: Props) {
  const [local, set] = React.useState(defaultValue ?? options[0]);
  const index = Math.max(0, options.indexOf(value ?? local));
  return (
    <div className="juSegmentedControl">
      <style>{`
.juSegmentedControl{--surface:var(--jelly-fill,#f4f4f6);--ink:var(--jelly-ink,#1b1b20);--spring:cubic-bezier(.21,1.53,.36,1);position:relative;display:inline-flex;align-items:center;justify-content:center;max-width:100%;color:var(--ink);font:inherit;font-size:15px;font-weight:570;letter-spacing:-.025em;line-height:1.25;text-align:left}
.juSegmentedControl, .juSegmentedControl *{box-sizing:border-box}
.juSegmentedControl button,.juSegmentedControl input,.juSegmentedControl select,.juSegmentedControl textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;margin:0;background:none;min-width:0}
.juSegmentedControl input,.juSegmentedControl textarea{font-weight:450;font-size:16px}
.juSegmentedControl button,.juSegmentedControl .row{display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.juSegmentedControl button{cursor:pointer;padding:0 15px;min-height:40px;border-radius:99px;transition:transform .4s var(--spring),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juSegmentedControl button:disabled{opacity:.48;cursor:default}
.juSegmentedControl button:hover:not(:disabled){background:#9595aa16}
.juSegmentedControl button:active:not(:disabled){transform:scale(.94,.87);transition-duration:.1s}
.juSegmentedControl :focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juSegmentedControl input:focus,.juSegmentedControl textarea:focus{outline:none}
.juSegmentedControl .shell{max-width:100%;background:var(--surface);border-radius:24px;min-height:44px;transition:box-shadow .22s,transform .38s var(--spring)}
.juSegmentedControl .round{width:36px;min-height:36px;padding:0;flex:none}
.juSegmentedControl [hidden]{display:none!important}
@keyframes SegmentedControlPop{from{opacity:0;transform:translateY(5px) scale(.89);filter:blur(3px)}}
.juSegmentedControl .shell{position:relative;display:grid;border:4px solid transparent;gap:0;isolation:isolate;background:#9191a426}
.juSegmentedControl i{position:absolute;inset:0 auto 0 0;border-radius:99px;background:var(--surface);box-shadow:0 1px 4px #0002;transition:transform .48s cubic-bezier(.22,1.27,.3,1),scale .23s}
.juSegmentedControl .shell:active i{scale:.94 .85}.juSegmentedControl button{position:relative;padding:0 14px;min-height:36px;font-size:14px;opacity:.62}.juSegmentedControl button[aria-pressed=true]{opacity:1}
.juSegmentedControl button{gap:4px;padding:0 10px}
 .juSegmentedControl .buddy{width:17px;height:17px;transform-origin:50% 80%;animation:SegmentedControlPop .46s var(--spring);transition:scale .34s var(--spring)}
 .juSegmentedControl .shell:active .buddy{scale:1.1 .72}
@media(prefers-reduced-motion:reduce){.juSegmentedControl, .juSegmentedControl *{transition:none!important;animation:none!important}}`}</style>
      <div
        className="row shell"
        role="group"
        aria-label="Select view"
        style={{
          gridTemplateColumns:
            "repeat(" + Math.max(1, options.length) + ",minmax(0,1fr))",
        }}
      >
        {options.length > 0 && (
          <i
            style={{
              width: 100 / options.length + "%",
              transform: "translateX(" + index * 100 + "%)",
            }}
          />
        )}
        {options.map((item, i) => (
          <button
            type="button"
            key={item}
            aria-pressed={index === i}
            onClick={() => {
              set(item);
              onChange?.(item);
            }}
          >
            {index === i && (
              <svg className="buddy" viewBox="0 0 40 40" aria-hidden="true">
                <path
                  fill="#ff4769"
                  d="M3 25C4 11 9 5 20 5S36 12 37 25C38 34 31 37 26 33Q24 31 22 34Q19 37 15 34Q13 31 10 33C4 36 1 31 3 25Z"
                />
                <path
                  stroke="#441633"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  d="M15 18v3m10-3v3"
                />
              </svg>
            )}
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
