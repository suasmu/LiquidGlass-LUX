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
import {
  JellyCalendar,
  JellyFolder,
  JellyHome,
  JellyMail,
  JellySettings,
} from "madeofjelly";
export function MagneticDock({
  onSelect,
}: {
  onSelect?: (app: string) => void;
}) {
  const apps = [
      JellyHome,
      JellyFolder,
      JellyMail,
      JellyCalendar,
      JellySettings,
    ],
    names = ["Home", "Files", "Mail", "Calendar", "Settings"];
  const [point, set] = React.useState(-5),
    [index, pin] = React.useState(0);

  const host = React.useRef<HTMLDivElement>(null);
  // The icon runtime also writes pressed state to its closest button.
  React.useEffect(() => {
    host.current
      ?.querySelectorAll("button")
      .forEach((el, indexOfButton) =>
        el.setAttribute("aria-pressed", String(indexOfButton === index)),
      );
  });
  return (
    <div ref={host} className="juMagneticDock">
      <style>{`
.juMagneticDock{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juMagneticDock,.juMagneticDock *{box-sizing:border-box}
.juMagneticDock :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juMagneticDock button,.juMagneticDock .jr{display:flex;gap:7px;align-items:center}
.juMagneticDock button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juMagneticDock button:hover{background-color:var(--fog)}
.juMagneticDock button:active{scale:.91 .85;transition-duration:.09s}
.juMagneticDock button:disabled{opacity:.45;cursor:default}
.juMagneticDock :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juMagneticDock .roundJ{flex:none;width:36px;height:36px;padding:0}
.juMagneticDock .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juMagneticDock .softJ{background:var(--fog)}
.juMagneticDock .mutedJ{opacity:.63;font-size:12px}
.juMagneticDock .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juMagneticDock.stackJ{flex-direction:column;align-items:stretch}
.juMagneticDock .popJ{animation:MagneticDockpop .46s both}
@keyframes MagneticDockpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juMagneticDock{padding:6px 7px 9px;border-radius:26px}.juMagneticDock .dock{width:100%;gap:0}.juMagneticDock .dock button{flex:1;position:relative;height:46px;padding:0;transition:transform .29s var(--give),scale .35s var(--give)}.juMagneticDock .dock i{position:absolute;bottom:0;height:4px;width:4px;background:var(--inkJ);border-radius:50%}
.juMagneticDock button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juMagneticDock button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juMagneticDock button:disabled{scale:1}
.juMagneticDock button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juMagneticDock button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juMagneticDock .jr>svg,.juMagneticDock button>svg{flex-shrink:0}

.juMagneticDock .dock{position:relative}
.juMagneticDock .dock button:is(:hover,:active){scale:1;background:none}
.juMagneticDock .dock .lift{display:grid;pointer-events:none;transition:transform .26s cubic-bezier(.21,1.24,.36,1),scale .45s var(--give);transform-origin:50% 80%}
.juMagneticDock .dock button:active .lift{scale:1.06 .79;transition-duration:.08s}
.juMagneticDock .dock i{bottom:0;pointer-events:none;translate:-50% 0;transition:left .48s var(--give)}
.juMagneticDock .dock i>span{position:absolute;inset:0;background:inherit;border-radius:inherit;animation:dockDot .44s}
@keyframes dockDot{25%{scale:3 .8}58%{scale:.8 1.25}}

@media(prefers-reduced-motion:reduce){.juMagneticDock,.juMagneticDock *,.juMagneticDock *::after,.juMagneticDock *::before{transition:none!important;animation:none!important}}`}</style>
      <div
        className="jr dock"
        role="group"
        aria-label="Shortcuts"
        onPointerCancel={() => set(-5)}
        onPointerUp={(e) => {
          if (e.pointerType !== "mouse") set(-5);
        }}
        onPointerLeave={() => set(-5)}
        onBlur={() => set(-5)}
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          set((5 * (e.clientX - box.left)) / box.width - 0.5);
        }}
      >
        {apps.map((Icon, i) => {
          const k = Math.exp(-1.52 * (i - point) ** 2);
          return (
            <button
              type="button"
              key={i}
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) set(i);
              }}
              aria-pressed={index === i}
              aria-label={names[i]}
              onClick={() => {
                pin(i);
                onSelect?.(names[i]);
              }}
            >
              <span
                className="lift"
                style={{
                  transform:
                    "translate(" +
                    (i - point) * k * 14 +
                    "px," +
                    -12 * k +
                    "px) scale(" +
                    (1 + 0.33 * k) +
                    ")",
                }}
              >
                <Icon size={26} trigger="hover" />
              </span>
            </button>
          );
        })}
        <i style={{ left: (index + 0.5) * 20 + "%" }}>
          <span key={index} />
        </i>
      </div>
    </div>
  );
}
