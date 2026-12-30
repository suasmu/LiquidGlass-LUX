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
import { JellyChevron, JellyTimer } from "madeofjelly";
export function TimePicker({
  initial = 570,
  onChange,
}: {
  initial?: number;
  onChange?: (minutes: number) => void;
}) {
  const [time, set] = React.useState(() =>
    Number.isFinite(initial) ? ((Math.trunc(initial) % 1440) + 1440) % 1440 : 0,
  );
  const [up, direction] = React.useState(true);
  function step(n: number) {
    direction(n > 0);
    const t = (time + n + 1440) % 1440;
    set(t);
    onChange?.(t);
  }

  const host = React.useRef<HTMLDivElement>(null);
  // The icon runtime also writes pressed state to its closest button.
  React.useEffect(() => {
    host.current
      ?.querySelectorAll(".wheel button")
      .forEach((el) => el.removeAttribute("aria-pressed"));
  });
  return (
    <div ref={host} className="juTimePicker">
      <style>{`
.juTimePicker{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juTimePicker,.juTimePicker *{box-sizing:border-box}
.juTimePicker :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juTimePicker button,.juTimePicker .jr{display:flex;gap:7px;align-items:center}
.juTimePicker button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juTimePicker button:hover{background-color:var(--fog)}
.juTimePicker button:active{scale:.91 .85;transition-duration:.09s}
.juTimePicker button:disabled{opacity:.45;cursor:default}
.juTimePicker :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juTimePicker .roundJ{flex:none;width:36px;height:36px;padding:0}
.juTimePicker .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juTimePicker .softJ{background:var(--fog)}
.juTimePicker .mutedJ{opacity:.63;font-size:12px}
.juTimePicker .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juTimePicker.stackJ{flex-direction:column;align-items:stretch}
.juTimePicker .popJ{animation:TimePickerpop .46s both}
@keyframes TimePickerpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juTimePicker{width:auto;gap:10px;padding:8px 16px;font-variant-numeric:tabular-nums}.juTimePicker .wheel{display:grid;justify-items:center;gap:4px;font-size:23px}.juTimePicker b{font-size:21px}.juTimePicker button{min-height:30px}
.juTimePicker button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juTimePicker button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juTimePicker button:disabled{scale:1}
.juTimePicker button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juTimePicker button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juTimePicker .jr>svg,.juTimePicker button>svg{flex-shrink:0}
.juTimePicker .wheel{width:40px;gap:5px}.juTimePicker .wheel span{animation:timeRoll .4s both}.juTimePicker .wheel button{width:36px}
@keyframes timeRoll{from{opacity:0;transform:translateY(var(--roll)) scale(.85,.65)}55%{transform:translateY(calc(var(--roll) * -.2)) scale(1.02,1.1)}}
@media(prefers-reduced-motion:reduce){.juTimePicker,.juTimePicker *,.juTimePicker *::after,.juTimePicker *::before{transition:none!important;animation:none!important}}`}</style>
      <JellyTimer size={27} />
      {[Math.floor(time / 60), time % 60].map((v, i) => (
        <React.Fragment key={i}>
          {i === 1 && <b>:</b>}
          <div
            className="wheel"
            style={{ "--roll": up ? "9px" : "-9px" } as React.CSSProperties}
          >
            <button
              type="button"
              aria-label={i ? "Increase minutes" : "Increase hours"}
              onClick={() => step(i ? 15 : 60)}
            >
              <JellyChevron
                trigger="manual"
                size={16}
                style={{ rotate: "180deg" }}
              />
            </button>
            <span className="popJ" key={v} aria-live="polite">
              {String(v).padStart(2, "0")}
            </span>
            <button
              type="button"
              aria-label={i ? "Decrease minutes" : "Decrease hours"}
              onClick={() => step(i ? -15 : -60)}
            >
              <JellyChevron trigger="manual" size={16} />
            </button>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
