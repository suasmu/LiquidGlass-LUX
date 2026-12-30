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
import { JellyFilter } from "madeofjelly";

type Props = { options: string[]; onChange?: (selected: string[]) => void };
export function FilterChips({ options, onChange }: Props) {
  const [values, set] = React.useState<string[]>([]);
  function apply(next: string[]) {
    set(next);
    onChange?.(next);
  }
  return (
    <div className="juFilterChips">
      <style dangerouslySetInnerHTML={{ __html: `
.juFilterChips{--surface:var(--jelly-fill,#f4f4f6);--ink:var(--jelly-ink,#1b1b20);--spring:cubic-bezier(.21,1.53,.36,1);position:relative;display:inline-flex;align-items:center;justify-content:center;max-width:100%;color:var(--ink);font:inherit;font-size:15px;font-weight:570;letter-spacing:-.025em;line-height:1.25;text-align:left}
.juFilterChips, .juFilterChips *{box-sizing:border-box}
.juFilterChips button,.juFilterChips input,.juFilterChips select,.juFilterChips textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;margin:0;background:none;min-width:0}
.juFilterChips input,.juFilterChips textarea{font-weight:450;font-size:16px}
.juFilterChips button,.juFilterChips .row{display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.juFilterChips button{cursor:pointer;padding:0 15px;min-height:40px;border-radius:99px;transition:transform .4s var(--spring),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juFilterChips button:disabled{opacity:.48;cursor:default}
.juFilterChips button:hover:not(:disabled){background:#9595aa16}
.juFilterChips button:active:not(:disabled){transform:scale(.94,.87);transition-duration:.1s}
.juFilterChips :focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juFilterChips input:focus,.juFilterChips textarea:focus{outline:none}
.juFilterChips .shell{max-width:100%;background:var(--surface);border-radius:24px;min-height:44px;transition:box-shadow .22s,transform .38s var(--spring)}
.juFilterChips .pop{animation:FilterChipsPop .42s var(--spring)}
.juFilterChips [hidden]{display:none!important}
@keyframes FilterChipsPop{from{opacity:0;transform:translateY(5px) scale(.89);filter:blur(3px)}}

.juFilterChips .row{gap:6px;flex-wrap:wrap}
.juFilterChips .allChip{position:relative}
.juFilterChips .allChip>span{position:absolute;left:12px;top:50%;translate:0 -50%;z-index:1;pointer-events:none}
.juFilterChips .shell{gap:6px;min-height:37px;font-size:14px;box-shadow:0 1px 4px #19192509;padding:0 13px;transition:background .22s,transform .3s var(--spring)}
.juFilterChips .allChip .shell{padding-left:34px}
.juFilterChips .shell[aria-pressed=true]{background:color-mix(in srgb,var(--accent,#399fff) 14%,var(--surface))}
.juFilterChips .pip{display:grid;place-items:center;width:13px;height:13px;border-radius:50%;color:white;background:var(--accent);transform:scale(.65);transition:transform .34s var(--spring)}
.juFilterChips .shell[aria-pressed=true] .pip{transform:scale(1.1)}
@media(prefers-reduced-motion:reduce){.juFilterChips, .juFilterChips *{transition:none!important;animation:none!important}}` }} />
      <div className="row" role="group" aria-label="Filters">
        <span className="allChip">
          <JellyFilter size={17} trigger="manual" />
          <button
            type="button"
            className="shell"
            aria-pressed={!values.length}
            onClick={() => apply([])}
          >
            All
          </button>
        </span>
        {options.map((o, i) => {
          const on = values.includes(o);
          return (
            <button
              key={o}
              style={
                {
                  "--accent": ["#1bb984", "#9973fb", "#ff496e"][i % 3],
                } as React.CSSProperties
              }
              type="button"
              className="shell"
              aria-pressed={on}
              onClick={() =>
                apply(on ? values.filter((x) => x !== o) : [...values, o])
              }
            >
              <span className="pip" aria-hidden="true">
                {on && (
                  <svg
                    className="pop"
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                  >
                    <path
                      d="M2 5l2 2 4-4"
                      stroke="white"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>
                )}
              </span>
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}
