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
  defaultValue?: number;
  value?: number;
  onChange?: (value: number) => void;
};
export function AnimatedCounter({ defaultValue = 99, value, onChange }: Props) {
  const [count, set] = React.useState(defaultValue);
  const v = value ?? count;
  const [dir, move] = React.useState(1);
  function change(by: number) {
    move(by);
    set(v + by);
    onChange?.(v + by);
  }
  return (
    <div className="juAnimatedCounter">
      <style>{`
.juAnimatedCounter{--snap:cubic-bezier(.22,1.55,.34,1);--text:var(--jelly-ink,#191920);--bg:var(--jelly-fill,#fff);--muted:color-mix(in srgb,var(--text) 58%,var(--bg));--wash:color-mix(in srgb,var(--text) 6%,var(--bg));display:inline-grid;position:relative;max-width:100%;color:var(--text);letter-spacing:-.025em;font-size:15px;font-weight:600;line-height:1.2;text-align:left}
.juAnimatedCounter *{box-sizing:border-box}
.juAnimatedCounter .shell{display:flex;align-items:center;justify-content:center;gap:10px;position:relative;padding:12px 17px;border-radius:26px;background:var(--bg);color:var(--text);max-width:100%;min-width:0}
.juAnimatedCounter button{display:inline-flex;align-items:center;justify-content:center;position:relative;gap:6px;padding:0;border:0;background:none;font:inherit;color:inherit;letter-spacing:inherit;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:transform .48s var(--snap),background-color .23s,color .23s}
.juAnimatedCounter button:focus-visible{outline:2px solid var(--text);outline-offset:3px}
.juAnimatedCounter button:hover:not(:disabled){transform:scale(1.035)}
.juAnimatedCounter button:active:not(:disabled){transform:scale(1.025,.9);transition-duration:90ms}
.juAnimatedCounter button:disabled{cursor:default}
.juAnimatedCounter svg{flex:none;display:block}
.juAnimatedCounter .soft{background:var(--wash);border-radius:99px;width:34px;height:34px;font-size:19px}
.juAnimatedCounter .stack{display:grid;gap:3px;text-align:left}
.juAnimatedCounter small{color:var(--muted);font-size:12px;font-weight:500;letter-spacing:-.015em;line-height:1.3}
.juAnimatedCounter .rise{display:inline-flex;align-items:center;justify-content:center;gap:5px;animation:AnimatedCounterrise .53s both}
@keyframes AnimatedCounterrise{0%{opacity:0;filter:blur(3px);transform:translateY(5px) scale(1.06,.78)}48%{opacity:1;filter:none;transform:translateY(-1px) scale(.97,1.09)}73%{transform:scale(1.02,.97)}100%{transform:none}}

.juAnimatedCounter .shell{padding:7px;gap:3px}
.juAnimatedCounter .soft{font-weight:500}
.juAnimatedCounter .soft:last-child{background:#977aff;color:white}
.juAnimatedCounter .soft:disabled{opacity:.35}
.juAnimatedCounter output{display:flex;justify-content:center;min-width:72px;overflow:hidden;font-size:22px;line-height:1.4;font-variant-numeric:tabular-nums;letter-spacing:-.045em;--travel:75%}
.juAnimatedCounter output[data-dir=down]{--travel:-75%}
.juAnimatedCounter output span{animation:AnimatedCounterroll .48s both}
@keyframes AnimatedCounterroll{0%{opacity:0;transform:translateY(var(--travel)) scale(.8);filter:blur(3px)}48%{transform:translateY(calc(-.15 * var(--travel))) scale(.97,1.12)}75%{transform:translateY(3%) scale(1.02,.97)}100%{transform:none}}
@media(prefers-reduced-motion:reduce){.juAnimatedCounter, .juAnimatedCounter *, .juAnimatedCounter *::before, .juAnimatedCounter *::after{animation:none!important;transition:none!important;transform:none!important}}
`}</style>
      <div role="group" className="shell" aria-label="Counter">
        <button
          type="button"
          className="soft"
          aria-label="Decrease"
          disabled={v <= 0}
          onClick={() => change(-1)}
        >
          −
        </button>
        <output aria-live="polite" data-dir={dir===-1?"down":"up"}>
          {String(v)
            .split("")
            .map((n, i, a) => (
              <span key={a.length - i + "-" + n}>{n}</span>
            ))}
        </output>
        <button
          type="button"
          className="soft"
          aria-label="Increase"
          disabled={v >= 9999}
          onClick={() => change(1)}
        >
          +
        </button>
      </div>
    </div>
  );
}
