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
export function LiquidTabs({
  labels = ["Inbox", "Sent", "Drafts"],
  onChange,
}: {
  labels?: string[];
  onChange?: (index: number) => void;
}) {
  const [active, go] = React.useState(0);
  const n = Math.max(1, labels.length),
    i = Math.min(n - 1, active);

  const [pos, move] = React.useState<number | null>(null);
  const start = React.useRef<number | null>(null),
    skip = React.useRef(false);
  const selected = pos === null ? i : Math.min(n - 1, Math.round(pos));
  function choose(j: number) {
    go(j);
    onChange?.(j);
  }
  return (
    <div className="juLiquidTabs">
      <style>{`
.juLiquidTabs{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juLiquidTabs,.juLiquidTabs *{box-sizing:border-box}
.juLiquidTabs :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juLiquidTabs button,.juLiquidTabs .jr{display:flex;gap:7px;align-items:center}
.juLiquidTabs button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juLiquidTabs button:hover{background-color:var(--fog)}
.juLiquidTabs button:active{scale:.91 .85;transition-duration:.09s}
.juLiquidTabs button:disabled{opacity:.45;cursor:default}
.juLiquidTabs :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juLiquidTabs .roundJ{flex:none;width:36px;height:36px;padding:0}
.juLiquidTabs .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juLiquidTabs .softJ{background:var(--fog)}
.juLiquidTabs .mutedJ{opacity:.63;font-size:12px}
.juLiquidTabs .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juLiquidTabs.stackJ{flex-direction:column;align-items:stretch}
.juLiquidTabs .popJ{animation:LiquidTabspop .46s both}
@keyframes LiquidTabspop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juLiquidTabs{padding:5px;border-radius:40px}.juLiquidTabs .tabs{position:relative;width:100%;gap:0}.juLiquidTabs .tabs i{position:absolute;top:0;height:100%;transition:left .48s var(--give);pointer-events:none}.juLiquidTabs .tabs b{display:block;height:100%;background:var(--inkJ);border-radius:40px;animation:LiquidTabsflow .5s}.juLiquidTabs button{flex:1;position:relative;padding:0 4px;overflow:hidden;transition:color .23s,scale .35s var(--give)}.juLiquidTabs button[aria-pressed=true]{color:var(--paperJ)}@keyframes LiquidTabsflow{30%{scale:1.29 .84}65%{scale:.92 1.08}}
.juLiquidTabs button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juLiquidTabs button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juLiquidTabs button:disabled{scale:1}
.juLiquidTabs button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juLiquidTabs button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juLiquidTabs .jr>svg,.juLiquidTabs button>svg{flex-shrink:0}

.juLiquidTabs .tabs{touch-action:pan-y;user-select:none;-webkit-user-select:none}
.juLiquidTabs .tabs button{touch-action:pan-y;white-space:nowrap;flex:1 1 0;transition:scale .35s var(--give),color .14s .06s}
.juLiquidTabs .tabs button:hover{background:none;scale:1.04}
.juLiquidTabs .tabs i{transition:left .44s cubic-bezier(.2,1.18,.36,1),right .44s cubic-bezier(.2,1.18,.36,1)}
.juLiquidTabs .tabs b{animation:none;transition:scale .4s var(--give)}
.juLiquidTabs .tabs[data-grab=true] i{transition:none}
.juLiquidTabs .tabs[data-grab=true] b{scale:1.05 .86;transition-duration:.11s}
.juLiquidTabs .tabs[data-grab=true] button{transition:none}

.juLiquidTabs .tabs:not(:has(button)) i{display:none}
@media(prefers-reduced-motion:reduce){.juLiquidTabs,.juLiquidTabs *,.juLiquidTabs *::after,.juLiquidTabs *::before{transition:none!important;animation:none!important}}`}</style>
      <div
        role="group"
        className="jr tabs"
        aria-label="View"
        data-grab={pos !== null}
        onPointerDown={(e) => {
          if (e.button || !e.isPrimary || !labels.length) return;
          skip.current = false;
          start.current = e.clientX;
        }}
        onPointerMove={(e) => {
          if (e.isPrimary === false && e.pointerType) return;
          if (
            !e.isPrimary ||
            start.current === null ||
            (Math.abs(e.clientX - start.current) < 4 && !skip.current)
          )
            return;
          skip.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          const r = e.currentTarget.getBoundingClientRect();
          move(
            Math.min(
              n - 1,
              Math.max(0, ((e.clientX - r.left) * n) / r.width - 0.5),
            ),
          );
        }}
        onPointerLeave={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId))
            start.current = null;
        }}
        onPointerUp={(e) => {
          if (e.isPrimary === false && e.pointerType) return;
          if (pos !== null && selected < labels.length) choose(selected);
          move(null);
          start.current = null;
        }}
        onLostPointerCapture={(e) => {
          if (e.isPrimary === false && e.pointerType) return;
          move(null);
          start.current = null;
        }}
        onPointerCancel={(e) => {
          if (e.isPrimary === false && e.pointerType) return;
          move(null);
          start.current = null;
        }}
      >
        <i
          style={{
            left: ((pos ?? i) * 100) / n + "%",
            right: ((n - 1 - (pos ?? i)) * 100) / n + "%",
            transitionDelay: pos === null && i > 0 ? ".046s,0s" : "0s,.046s",
          }}
        >
          <b />
        </i>
        {labels.map((x, j) => (
          <button
            type="button"
            aria-pressed={selected === j}
            onKeyDown={(e) => {
              if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key))
                return;
              e.preventDefault();
              const next =
                e.key === "Home"
                  ? 0
                  : e.key === "End"
                    ? n - 1
                    : (j + (e.key === "ArrowRight" ? 1 : n - 1)) % n;
              e.currentTarget.parentElement
                ?.querySelectorAll("button")
                [next]?.focus();
              choose(next);
            }}
            key={j}
            onClick={(e) => {
              if (!e.detail || !skip.current) choose(j);
              skip.current = false;
            }}
          >
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}
