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
import { JellyFile, JellyMore, JellyTrash } from "madeofjelly";
export function SwipeToDelete({
  label = "Draft notes",
  onChange,
}: {
  label?: string;
  onChange?: (deleted: boolean) => void;
}) {
  const [x, set] = React.useState(0),
    [drag, grab] = React.useState<number | null>(null),
    [gone, remove] = React.useState(false);
  const previous = React.useRef(0);
  const change = (flag: boolean) => {
    remove(flag);
    set(0);
    onChange?.(flag);
  };

  return (
    <div
      className="juSwipeToDelete"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(0);
          grab(null);
        }
      }}
    >
      <style>{`
.juSwipeToDelete{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juSwipeToDelete,.juSwipeToDelete *{box-sizing:border-box}
.juSwipeToDelete :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juSwipeToDelete button,.juSwipeToDelete .jr{display:flex;gap:7px;align-items:center}
.juSwipeToDelete button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juSwipeToDelete button:hover{background-color:var(--fog)}
.juSwipeToDelete button:active{scale:.91 .85;transition-duration:.09s}
.juSwipeToDelete button:disabled{opacity:.45;cursor:default}
.juSwipeToDelete :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juSwipeToDelete .roundJ{flex:none;width:36px;height:36px;padding:0}
.juSwipeToDelete .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juSwipeToDelete .softJ{background:var(--fog)}
.juSwipeToDelete .mutedJ{opacity:.63;font-size:12px}
.juSwipeToDelete .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juSwipeToDelete.stackJ{flex-direction:column;align-items:stretch}
.juSwipeToDelete .popJ{animation:SwipeToDeletepop .46s both}
@keyframes SwipeToDeletepop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juSwipeToDelete{padding:0}.juSwipeToDelete>div{width:100%;padding:8px 14px}.juSwipeToDelete .tray{position:relative;border-radius:23px;background:var(--paperJ);overflow:hidden;padding:0}.juSwipeToDelete .front{touch-action:pan-y;user-select:none;position:relative;background:var(--paperJ);padding:12px;border-radius:22px}.juSwipeToDelete .bin{position:absolute;right:10px;top:12px;transition:scale .25s var(--give)}
.juSwipeToDelete button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juSwipeToDelete button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juSwipeToDelete button:disabled{scale:1}
.juSwipeToDelete button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juSwipeToDelete button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juSwipeToDelete .jr>svg,.juSwipeToDelete button>svg{flex-shrink:0}

.juSwipeToDelete .tray{transition:background-color .25s}
.juSwipeToDelete .front{cursor:grab;-webkit-user-select:none;height:60px;white-space:nowrap}
.juSwipeToDelete .front:active{cursor:grabbing}
.juSwipeToDelete .bin{padding:0;width:40px;transition:transform .3s var(--give),scale .32s var(--give)}
.juSwipeToDelete .bin:hover{background:#fff3}
.juSwipeToDelete>div[role=status]{height:60px;animation:deleteSlip .48s both}
@keyframes deleteSlip{0%{opacity:0;transform:translateX(-24px) scale(.88,.74)}55%{transform:translateX(4px) scale(1.02)}}

@media(prefers-reduced-motion:reduce){.juSwipeToDelete,.juSwipeToDelete *,.juSwipeToDelete *::after,.juSwipeToDelete *::before{transition:none!important;animation:none!important}}`}</style>
      {gone ? (
        <div className="jr popJ" role="status">
          <span className="growJ">Draft removed</span>
          <button type="button" onClick={() => change(false)}>
            Undo
          </button>
        </div>
      ) : (
        <div
          className="tray popJ"
          style={{ background: x > 0 ? "#ff4769" : undefined }}
        >
          <button
            type="button"
            className="bin"
            aria-label="Delete"
            disabled={x === 0}
            onClick={() => change(true)}
            style={{
              transform:
                x > 120
                  ? "translateX(-38px) rotate(-14deg) scale(1.28)"
                  : "scale(" + Math.min(1, x / 54) + ")",
            }}
          >
            <JellyTrash size={23} color="#ffffff" />
          </button>
          <div
            className="jr front"
            onKeyDown={(e) => {
              if (e.key === "Escape") set(0);
            }}
            style={{
              width: "calc(100% - " + Math.min(62, x) + "px)",
              transform: "translateX(" + -Math.max(0, x - 62) + "px)",
              transition:
                drag === null
                  ? "transform .44s cubic-bezier(.22,1.2,.36,1),width .44s cubic-bezier(.22,1.2,.36,1)"
                  : "none",
            }}
            onPointerDown={(e) => {
              if (
                !e.isPrimary ||
                e.button ||
                (e.target as Element).closest("button")
              )
                return;
              e.currentTarget.setPointerCapture(e.pointerId);
              previous.current = x;
              grab(e.clientX + x);
            }}
            onPointerMove={(e) => {
              if (e.isPrimary === false && e.pointerType) return;
              if (drag !== null)
                set(
                  Math.max(
                    0,
                    Math.min(
                      188,
                      drag -
                        e.clientX -
                        Math.max(0, drag - e.clientX - 120) * 0.52,
                    ),
                  ),
                );
            }}
            onLostPointerCapture={(e) => {
              if (e.isPrimary === false && e.pointerType) return;
              grab(null);
            }}
            onPointerCancel={(e) => {
              if (e.isPrimary === false && e.pointerType) return;
              grab(null);
              set(previous.current);
            }}
            onPointerUp={(e) => {
              if (e.isPrimary === false && e.pointerType) return;
              if (drag === null) return;
              grab(null);
              if (e.clientX < drag - 120) change(true);
              else set(x > 28 ? 62 : 0);
            }}
          >
            <JellyFile size={24} />
            <span
              className="growJ"
              style={{ opacity: Math.min(1, Math.max(0, (85 - x) / 22)) }}
            >
              {label}
            </span>
            <button
              type="button"
              className="roundJ"
              aria-label="Toggle delete action"
              aria-expanded={x > 0}
              onClick={(e) => {
                set(x ? 0 : 62);
                if (!x && !e.detail) {
                  const target = e.currentTarget
                    .closest(".tray")
                    ?.querySelector<HTMLButtonElement>(".bin");
                  requestAnimationFrame(() => target?.focus());
                }
              }}
            >
              <JellyMore size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
