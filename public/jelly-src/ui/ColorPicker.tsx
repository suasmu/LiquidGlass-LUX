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
export function ColorPicker({
  initial = "#977AFF",
  onChange,
}: {
  initial?: string;
  onChange?: (hex: string) => void;
}) {
  const [color, set] = React.useState(initial);
  const [preview, peek] = React.useState<string | null>(null);
  const colors = [
    "#FF4769",
    "#FF783C",
    "#FFC544",
    "#22CA91",
    "#339CFF",
    "#977AFF",
  ];
  const shown = preview ?? color;
  function choose(x: string) {
    set(x);
    onChange?.(x);
  }

  return (
    <div className="juColorPicker stackJ">
      <style>{`
.juColorPicker{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juColorPicker,.juColorPicker *{box-sizing:border-box}
.juColorPicker :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juColorPicker button,.juColorPicker .jr{display:flex;gap:7px;align-items:center}
.juColorPicker button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juColorPicker button:hover{background-color:var(--fog)}
.juColorPicker button:active{scale:.91 .85;transition-duration:.09s}
.juColorPicker button:disabled{opacity:.45;cursor:default}
.juColorPicker :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juColorPicker .roundJ{flex:none;width:36px;height:36px;padding:0}
.juColorPicker .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juColorPicker .softJ{background:var(--fog)}
.juColorPicker .mutedJ{opacity:.63;font-size:12px}
.juColorPicker .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juColorPicker.stackJ{flex-direction:column;align-items:stretch}
.juColorPicker .popJ{animation:ColorPickerpop .46s both}
@keyframes ColorPickerpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juColorPicker .drop{height:23px;width:23px;rotate:45deg;border-radius:5px 60% 60% 60%}.juColorPicker label{margin-left:auto;position:relative;overflow:hidden;font-size:12px}.juColorPicker input{position:absolute;opacity:0;inset:0;width:100%;height:100%;cursor:pointer}.juColorPicker button{flex:1;min-height:0;padding:0;aspect-ratio:1;max-width:30px;border-radius:50%;transition:transform .36s var(--give)}.juColorPicker button:hover{transform:translateY(-4px)}.juColorPicker button[aria-pressed=true]{outline:2px solid var(--inkJ);outline-offset:2px;scale:.82}.juColorPicker .jr{justify-content:space-between;min-height:36px}
.juColorPicker button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juColorPicker button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juColorPicker button:disabled{scale:1}
.juColorPicker button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juColorPicker button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juColorPicker .jr>svg,.juColorPicker button>svg{flex-shrink:0}

.juColorPicker .palette{touch-action:pan-y}
.juColorPicker .palette button{touch-action:pan-y;transition:transform .34s var(--give),scale .36s var(--give)}
.juColorPicker .palette button[data-hot=true]{transform:translateY(-5px) scale(1.13)}
.juColorPicker .drop{animation:pickerDrip .43s both}
.juColorPicker label{padding:7px;border-radius:14px}
.juColorPicker label:is(:hover,:focus-within){background:var(--fog)}
@keyframes pickerDrip{0%{transform:translate(5px,5px) scale(.45,1.15)}48%{transform:translate(-1px,-1px) scale(1.18,.87)}74%{transform:scale(.93,1.06)}}

@media(prefers-reduced-motion:reduce){.juColorPicker,.juColorPicker *,.juColorPicker *::after,.juColorPicker *::before{transition:none!important;animation:none!important}}`}</style>
      <div className="jr">
        <span key={shown} className="drop popJ" style={{ background: shown }} />
        {shown.toUpperCase()}
        <label>
          Custom
          <input
            aria-label="Custom color"
            type="color"
            value={color}
            onChange={(e) => choose(e.target.value)}
          />
        </label>
      </div>
      <div
        className="jr palette"
        onPointerDown={(e) => {
          if (e.button || !e.isPrimary) return;
          const hex = (e.target as HTMLElement).getAttribute("aria-label");
          if (hex) {
            e.currentTarget.setPointerCapture(e.pointerId);
            peek(hex);
          }
        }}
        onPointerMove={(e) => {
          if (e.isPrimary === false && e.pointerType) return;
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            const r = e.currentTarget.getBoundingClientRect();
            if (
              e.clientX < r.left - 10 ||
              e.clientX > r.right + 10 ||
              e.clientY < r.top - 16 ||
              e.clientY > r.bottom + 16
            ) {
              peek(null);
              return;
            }
            peek(
              colors[
                Math.max(
                  0,
                  Math.min(5, Math.floor(((e.clientX - r.left) * 6) / r.width)),
                )
              ],
            );
          }
        }}
        onPointerUp={(e) => {
          if (e.isPrimary === false && e.pointerType) return;
          if (preview && e.currentTarget.hasPointerCapture(e.pointerId))
            choose(preview);
          peek(null);
        }}
        onPointerCancel={() => peek(null)}
        onLostPointerCapture={() => peek(null)}
      >
        {colors.map((x) => (
          <button
            type="button"
            key={x}
            style={{ background: x }}
            aria-pressed={color.toUpperCase() === x}
            aria-label={x}
            data-hot={preview === x}
            onClick={(e) => {
              if (!e.detail) choose(x);
            }}
          />
        ))}
      </div>
    </div>
  );
}
