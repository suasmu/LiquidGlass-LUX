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
import { JellyAgent, JellyFile, JellySources } from "madeofjelly";
export function AgentCanvas({
  onMove,
}: {
  onMove?: (x: number, y: number) => void;
}) {
  const [pt, set] = React.useState([50, 30]),
    [drag, grab] = React.useState(false);
  const origin = React.useRef([0, 0, 50, 30]);
  function move(x: number, y: number) {
    const a = Math.max(36, Math.min(64, x)),
      b = Math.max(22, Math.min(78, y));
    set([a, b]);
    onMove?.(a, b);
  }
  const [x, y] = pt;

  return (
    <div className="juAgentCanvas">
      <style>{`
.juAgentCanvas{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juAgentCanvas,.juAgentCanvas *{box-sizing:border-box}
.juAgentCanvas :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juAgentCanvas button,.juAgentCanvas .jr{display:flex;gap:7px;align-items:center}
.juAgentCanvas button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juAgentCanvas button:hover{background-color:var(--fog)}
.juAgentCanvas button:active{scale:.91 .85;transition-duration:.09s}
.juAgentCanvas button:disabled{opacity:.45;cursor:default}
.juAgentCanvas :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juAgentCanvas .roundJ{flex:none;width:36px;height:36px;padding:0}
.juAgentCanvas .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juAgentCanvas .softJ{background:var(--fog)}
.juAgentCanvas .mutedJ{opacity:.63;font-size:12px}
.juAgentCanvas .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juAgentCanvas.stackJ{flex-direction:column;align-items:stretch}
.juAgentCanvas .popJ{animation:AgentCanvaspop .46s both}
@keyframes AgentCanvaspop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juAgentCanvas .graph{position:relative;width:100%;height:128px;background:radial-gradient(#9993 1px,transparent 1px) 0 0/14px 14px}.juAgentCanvas .graph>svg{width:100%;height:100%;animation:AgentCanvasline 1s linear infinite}@keyframes AgentCanvasline{to{stroke-dashoffset:-18}}.juAgentCanvas .graph>:is(i,button){position:absolute;display:grid;place-items:center;translate:-50% -50%;border-radius:16px;width:43px;height:43px;background:var(--paperJ);box-shadow:0 2px 9px #1515281c}.juAgentCanvas button{touch-action:none;cursor:grab;transition:scale .45s var(--give)}
.juAgentCanvas button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juAgentCanvas button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juAgentCanvas button:disabled{scale:1}
.juAgentCanvas button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juAgentCanvas button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juAgentCanvas .jr>svg,.juAgentCanvas button>svg{flex-shrink:0}

.juAgentCanvas .graph button{transition:scale .46s var(--give),box-shadow .28s;touch-action:none}
.juAgentCanvas .graph button:hover{box-shadow:0 4px 12px #8055ed33}
.juAgentCanvas .graph button:active{cursor:grabbing}

@media(prefers-reduced-motion:reduce){.juAgentCanvas,.juAgentCanvas *,.juAgentCanvas *::after,.juAgentCanvas *::before{transition:none!important;animation:none!important}}`}</style>
      <div className="graph">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d={"M12 65 C34 65 24 " + y + " " + x + " " + y + " S68 65 88 65"}
            stroke="#977aff"
            strokeWidth="2.6"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="3 6"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <i style={{ left: "12%", top: "65%" }}>
          <JellySources size={23} />
        </i>
        <button
          type="button"
          className="roundJ"
          aria-label="Move agent"
          style={{ left: x + "%", top: y + "%", scale: drag ? "1.2" : "1" }}
          onKeyDown={(e) => {
            if (e.key.startsWith("Arrow")) {
              e.preventDefault();
              move(
                x +
                  (e.key === "ArrowRight" ? 4 : e.key === "ArrowLeft" ? -4 : 0),
                y + (e.key === "ArrowDown" ? 5 : e.key === "ArrowUp" ? -5 : 0),
              );
            }
          }}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button) return;
            origin.current = [e.clientX, e.clientY, x, y];
            e.currentTarget.setPointerCapture(e.pointerId);
            grab(true);
          }}
          onPointerMove={(e) => {
            if (e.isPrimary === false && e.pointerType) return;
            if (!drag) return;
            const r = e.currentTarget.parentElement!.getBoundingClientRect();
            move(
              origin.current[2] +
                ((e.clientX - origin.current[0]) * 100) / r.width,
              origin.current[3] +
                ((e.clientY - origin.current[1]) * 100) / r.height,
            );
          }}
          onPointerCancel={(e) => {
            if (e.isPrimary === false && e.pointerType) return;
            move(origin.current[2], origin.current[3]);
            grab(false);
          }}
          onPointerUp={() => grab(false)}
          onLostPointerCapture={() => grab(false)}
        >
          <JellyAgent size={28} />
        </button>
        <i style={{ left: "88%", top: "65%" }}>
          <JellyFile size={23} />
        </i>
      </div>
    </div>
  );
}
