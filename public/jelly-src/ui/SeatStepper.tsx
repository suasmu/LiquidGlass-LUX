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
import { JellyUsers } from "madeofjelly";

type Props = {
  initial?: number;
  min?: number;
  max?: number;
  onChange?: (count: number) => void;
};
export function SeatStepper({
  initial = 1,
  min = 1,
  max = 100,
  onChange,
}: Props) {
  const [count, set] = React.useState(Math.min(max, Math.max(min, initial)));
  function go(n: number) {
    set(n);
    onChange?.(n);
  }
  return (
    <div className="juSeatStepper">
      <style>{`
.juSeatStepper{--surface:var(--jelly-fill,#f4f4f6);--ink:var(--jelly-ink,#1b1b20);--spring:cubic-bezier(.21,1.53,.36,1);position:relative;display:inline-flex;align-items:center;justify-content:center;max-width:100%;color:var(--ink);font:inherit;font-size:15px;font-weight:570;letter-spacing:-.025em;line-height:1.25;text-align:left}
.juSeatStepper, .juSeatStepper *{box-sizing:border-box}
.juSeatStepper button,.juSeatStepper input,.juSeatStepper select,.juSeatStepper textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;margin:0;background:none;min-width:0}
.juSeatStepper input,.juSeatStepper textarea{font-weight:450;font-size:16px}
.juSeatStepper button,.juSeatStepper .row{display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.juSeatStepper button{cursor:pointer;padding:0 15px;min-height:40px;border-radius:99px;transition:transform .4s var(--spring),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juSeatStepper button:disabled{opacity:.48;cursor:default}
.juSeatStepper button:hover:not(:disabled){background:#9595aa16}
.juSeatStepper button:active:not(:disabled){transform:scale(.94,.87);transition-duration:.1s}
.juSeatStepper :focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juSeatStepper input:focus,.juSeatStepper textarea:focus{outline:none}
.juSeatStepper .shell{max-width:100%;background:var(--surface);border-radius:24px;min-height:44px;transition:box-shadow .22s,transform .38s var(--spring)}
.juSeatStepper .round{width:36px;min-height:36px;padding:0;flex:none}
.juSeatStepper .pop{animation:SeatStepperPop .42s var(--spring)}
.juSeatStepper [hidden]{display:none!important}
@keyframes SeatStepperPop{from{opacity:0;transform:translateY(5px) scale(.89);filter:blur(3px)}}
.juSeatStepper .shell{padding:4px}.juSeatStepper button.round{font-size:21px;background:#8f8fa011}.juSeatStepper .row.shell{gap:5px}.juSeatStepper output{display:flex;align-items:baseline;gap:4px;margin-left:-3px}
.juSeatStepper .shell{font-variant-numeric:tabular-nums}.juSeatStepper b{text-align:center}.juSeatStepper .digit{display:inline-block;animation:SeatStepperTick .34s var(--spring)} @keyframes SeatStepperTick{from{transform:scale(.75);opacity:.3}}
@media(prefers-reduced-motion:reduce){.juSeatStepper, .juSeatStepper *{transition:none!important;animation:none!important}}`}</style>
      <div className="row shell">
        <button
          className="round"
          type="button"
          aria-label="Remove seat"
          disabled={count <= min}
          onClick={() => go(count - 1)}
        >
          −
        </button>
        <JellyUsers size={22} trigger="hover" />
        <output>
          <span
            style={{
              display: "inline-block",
              textAlign: "right",
              width: Math.max(1, String(max).length) + "ch",
            }}
          >
            <span className="digit" key={count}>
              {count}
            </span>
          </span>{" "}
          <span style={{ display: "inline-block", width: "3.75ch" }}>
            {count === 1 ? "seat" : "seats"}
          </span>
        </output>
        <button
          type="button"
          className="round"
          aria-label="Add seat"
          disabled={count >= max}
          onClick={() => go(count + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}
