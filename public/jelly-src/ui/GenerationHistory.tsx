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
import { JellyChevron } from "madeofjelly";
export function GenerationHistory({
  items = ["Explore the first draft", "Refine the details", "Ready for review"],
  onSelect,
}: {
  items?: string[];
  onSelect?: (index: number) => void;
}) {
  const [pos, set] = React.useState(0),
    [dx, offset] = React.useState(0);
  const start = React.useRef<number | null>(null),
    i = Math.min(pos, Math.max(0, items.length - 1));
  function go(index: number) {
    if (index < 0 || index >= items.length) return;
    set(index);
    onSelect?.(index);
  }

  const host = React.useRef<HTMLDivElement>(null);
  // The icon runtime also writes pressed state to its closest button.
  React.useEffect(() => {
    host.current
      ?.querySelectorAll(".jr button")
      .forEach((el) => el.removeAttribute("aria-pressed"));
  });
  return (
    <div ref={host} className="juGenerationHistory stackJ">
      <style>{`
.juGenerationHistory{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juGenerationHistory,.juGenerationHistory *{box-sizing:border-box}
.juGenerationHistory :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juGenerationHistory button,.juGenerationHistory .jr{display:flex;gap:7px;align-items:center}
.juGenerationHistory button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juGenerationHistory button:hover{background-color:var(--fog)}
.juGenerationHistory button:active{scale:.91 .85;transition-duration:.09s}
.juGenerationHistory button:disabled{opacity:.45;cursor:default}
.juGenerationHistory :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juGenerationHistory .roundJ{flex:none;width:36px;height:36px;padding:0}
.juGenerationHistory .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juGenerationHistory .softJ{background:var(--fog)}
.juGenerationHistory .mutedJ{opacity:.63;font-size:12px}
.juGenerationHistory .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juGenerationHistory.stackJ{flex-direction:column;align-items:stretch}
.juGenerationHistory .popJ{animation:GenerationHistorypop .46s both}
@keyframes GenerationHistorypop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juGenerationHistory .jr{justify-content:space-between;font-size:12px}.juGenerationHistory .sheet{background:#977aff1f;border-radius:14px;text-align:center;padding:15px 6px;user-select:none;touch-action:pan-y;cursor:grab;transition:transform .25s var(--give);overflow-wrap:anywhere}.juGenerationHistory .popJ{display:block}
.juGenerationHistory button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juGenerationHistory button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juGenerationHistory button:disabled{scale:1}
.juGenerationHistory button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juGenerationHistory button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juGenerationHistory .jr>svg,.juGenerationHistory button>svg{flex-shrink:0}

.juGenerationHistory .sheet{-webkit-user-select:none;transition:transform .49s var(--give),background .18s}
.juGenerationHistory .sheet:hover{background:#977aff30}
.juGenerationHistory .sheet:active{transition:none;cursor:grabbing}
.juGenerationHistory .jr{font-variant-numeric:tabular-nums}

@media(prefers-reduced-motion:reduce){.juGenerationHistory,.juGenerationHistory *,.juGenerationHistory *::after,.juGenerationHistory *::before{transition:none!important;animation:none!important}}`}</style>
      <div className="jr">
        <button
          type="button"
          className="roundJ softJ"
          aria-label="Previous"
          disabled={!i}
          onClick={() => go(i - 1)}
        >
          <JellyChevron
            trigger="manual"
            size={16}
            style={{ rotate: "90deg" }}
          />
        </button>
        <span aria-live="polite">
          {items.length ? i + 1 : 0} / {items.length}
        </span>
        <button
          type="button"
          className="roundJ softJ"
          aria-label="Next"
          disabled={i + 1 >= items.length}
          onClick={() => go(i + 1)}
        >
          <JellyChevron
            trigger="manual"
            size={16}
            style={{ rotate: "-90deg" }}
          />
        </button>
      </div>
      <div
        className="sheet"
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button) return;
          start.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (e.isPrimary === false && e.pointerType) return;
          if (start.current !== null) {
            const d = e.clientX - start.current;
            offset(
              ((d > 0 && !i) || (d < 0 && i + 1 >= items.length) ? 12 : 35) *
                Math.tanh(d / 48),
            );
          }
        }}
        onPointerUp={(e) => {
          if (e.isPrimary === false && e.pointerType) return;
          if (Math.abs(dx) > 20) go(i - Math.sign(dx));
        }}
        onPointerCancel={(e) => {
          if (e.isPrimary === false && e.pointerType) return;
          offset(0);
          start.current = null;
        }}
        onLostPointerCapture={(e) => {
          if (e.isPrimary === false && e.pointerType) return;
          offset(0);
          start.current = null;
        }}
        style={{
          transform: "translateX(" + dx + "px) rotate(" + dx / 9 + "deg)",
        }}
      >
        <span key={i} className="popJ">
          {items[i] ?? "No versions yet"}
        </span>
      </div>
    </div>
  );
}
