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
import { JellyCheck, JellyStatus } from "madeofjelly";
export function KanbanCard({
  task = "Fix spacing",
  onMove,
}: {
  task?: string;
  onMove?: (done: boolean) => void;
}) {
  const [done, set] = React.useState(false),
    [x, move] = React.useState(0);
  const origin = React.useRef<number | null>(null),
    drag = React.useRef(false);
  function shift(v: boolean) {
    set(v);
    onMove?.(v);
  }

  return (
    <div className="juKanbanCard stackJ">
      <style>{`
.juKanbanCard{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juKanbanCard,.juKanbanCard *{box-sizing:border-box}
.juKanbanCard :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juKanbanCard button,.juKanbanCard .jr{display:flex;gap:7px;align-items:center}
.juKanbanCard button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juKanbanCard button:hover{background-color:var(--fog)}
.juKanbanCard button:active{scale:.91 .85;transition-duration:.09s}
.juKanbanCard button:disabled{opacity:.45;cursor:default}
.juKanbanCard :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juKanbanCard .roundJ{flex:none;width:36px;height:36px;padding:0}
.juKanbanCard .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juKanbanCard .softJ{background:var(--fog)}
.juKanbanCard .mutedJ{opacity:.63;font-size:12px}
.juKanbanCard .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juKanbanCard.stackJ{flex-direction:column;align-items:stretch}
.juKanbanCard .popJ{animation:KanbanCardpop .46s both}
@keyframes KanbanCardpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juKanbanCard .jr span{flex:1;font-size:12px;padding-left:6px;opacity:.67}.juKanbanCard .road{position:relative;background:var(--fog);border-radius:15px;height:63px}.juKanbanCard .road button{position:absolute;top:7px;height:49px;width:49%;background:var(--paperJ);border-radius:14px;box-shadow:0 2px 6px #0001;font-size:12px;padding:7px;gap:4px;touch-action:none;cursor:grab;transition:left .5s var(--give),transform .42s var(--give)}
.juKanbanCard button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juKanbanCard button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juKanbanCard button:disabled{scale:1}
.juKanbanCard button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juKanbanCard button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juKanbanCard .jr>svg,.juKanbanCard button>svg{flex-shrink:0}

.juKanbanCard .road{border-radius:19px;height:61px}
.juKanbanCard .road button{width:calc(50% - 8px);top:6px;gap:6px;transition:left .48s cubic-bezier(.22,1.22,.35,1),transform .48s cubic-bezier(.22,1.22,.35,1),scale .4s var(--give),box-shadow .22s}
.juKanbanCard .road button:hover{box-shadow:0 3px 9px #1515281a}
.juKanbanCard .road button:active{scale:1.03;cursor:grabbing}

@media(prefers-reduced-motion:reduce){.juKanbanCard,.juKanbanCard *,.juKanbanCard *::after,.juKanbanCard *::before{transition:none!important;animation:none!important}}`}</style>
      <div className="jr">
        <span>To do</span>
        <span>Done</span>
      </div>
      <div className="road">
        <button
          type="button"
          aria-label={task + (done ? ", move to to do" : ", mark done")}
          style={{
            left: done ? "calc(50% + 2px)" : "6px",
            transform: "translateX(" + x + "px) rotate(" + x / 25 + "deg)",
            transition: x ? "none" : undefined,
          }}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            origin.current = e.clientX;
            drag.current = false;
          }}
          onPointerMove={(e) => {
            if (e.isPrimary === false && e.pointerType) return;
            if (origin.current === null) return;
            let d = e.clientX - origin.current;
            if (Math.abs(d) > 5) drag.current = true;
            const w = e.currentTarget.parentElement!.clientWidth / 2 - 4;
            const bounded = Math.max(done ? -w : 0, Math.min(d, done ? 0 : w));
            move(bounded + 6 * Math.tanh((d - bounded) / 36));
          }}
          onPointerUp={(e) => {
            if (e.isPrimary === false && e.pointerType) return;
            if (Math.abs(x) > 44 && done !== x > 0) shift(x > 0);
          }}
          onPointerCancel={(e) => {
            if (e.isPrimary === false && e.pointerType) return;
            origin.current = null;
            drag.current = true;
            move(0);
          }}
          onLostPointerCapture={(e) => {
            if (e.isPrimary === false && e.pointerType) return;
            origin.current = null;
            move(0);
          }}
          onClick={(e) => {
            if (!e.detail || !drag.current) shift(!done);
          }}
        >
          {done ? <JellyCheck size={20} /> : <JellyStatus size={20} />}
          <span className="growJ">{task}</span>
        </button>
      </div>
    </div>
  );
}
