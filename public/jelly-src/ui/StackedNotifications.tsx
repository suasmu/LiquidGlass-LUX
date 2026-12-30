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
  JellyCheck,
  JellyChevron,
  JellyMention,
  JellyUsers,
} from "madeofjelly";
export function StackedNotifications({
  items = ["New mention", "Invite accepted", "Build passed"],
  onOpen,
}: {
  items?: string[];
  onOpen?: (index: number) => void;
}) {
  const [open, toggle] = React.useState(false),
    [y, start] = React.useState<number | null>(null),
    [pull, set] = React.useState(0);
  const canceled = React.useRef(false);
  const f =
    y === null
      ? Number(open)
      : Math.max(0, Math.min(1.09, Number(open) + pull / 70));

  const host = React.useRef<HTMLDivElement>(null);
  // The icon runtime also writes pressed state to its closest button.
  React.useEffect(() => {
    host.current
      ?.querySelectorAll("button[aria-expanded]")
      .forEach((el) => el.removeAttribute("aria-pressed"));
  });
  return (
    <div ref={host} className="juStackedNotifications">
      <style>{`
.juStackedNotifications{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juStackedNotifications,.juStackedNotifications *{box-sizing:border-box}
.juStackedNotifications :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juStackedNotifications button,.juStackedNotifications .jr{display:flex;gap:7px;align-items:center}
.juStackedNotifications button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juStackedNotifications button:hover{background-color:var(--fog)}
.juStackedNotifications button:active{scale:.91 .85;transition-duration:.09s}
.juStackedNotifications button:disabled{opacity:.45;cursor:default}
.juStackedNotifications :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juStackedNotifications .roundJ{flex:none;width:36px;height:36px;padding:0}
.juStackedNotifications .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juStackedNotifications .softJ{background:var(--fog)}
.juStackedNotifications .mutedJ{opacity:.63;font-size:12px}
.juStackedNotifications .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juStackedNotifications.stackJ{flex-direction:column;align-items:stretch}
.juStackedNotifications .popJ{animation:StackedNotificationspop .46s both}
@keyframes StackedNotificationspop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juStackedNotifications{padding:0;background:none;box-shadow:none!important}.juStackedNotifications>div{width:100%;position:relative}.juStackedNotifications button,.juStackedNotifications button:hover{position:absolute;background:var(--paperJ);width:100%;text-align:left;height:51px;box-shadow:0 2px 5px #15162a14,inset 0 0 0 1px #7772;padding:0 14px;touch-action:none}
.juStackedNotifications button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juStackedNotifications button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juStackedNotifications button:disabled{scale:1}
.juStackedNotifications button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juStackedNotifications button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juStackedNotifications .jr>svg,.juStackedNotifications button>svg{flex-shrink:0}

.juStackedNotifications button{gap:10px;transform-origin:center center;transition:background .16s}
.juStackedNotifications button:hover{background:color-mix(in srgb,var(--paperJ) 96%,var(--inkJ))}
.juStackedNotifications button:first-child{cursor:grab}
.juStackedNotifications button:first-child:active{cursor:grabbing;scale:1.015 .94}
.juStackedNotifications .arrow{display:grid;transition:rotate .42s var(--give)}

@media(prefers-reduced-motion:reduce){.juStackedNotifications,.juStackedNotifications *,.juStackedNotifications *::after,.juStackedNotifications *::before{transition:none!important;animation:none!important}}`}</style>
      <div
        style={{
          height:
            53 + Math.max(0, Math.min(3, items.length) - 1) * (7 + f * 49),
          transition: y === null ? "height .48s var(--give)" : "none",
        }}
      >
        {items.slice(0, 3).map((x, i) => {
          const Icon = [JellyMention, JellyUsers, JellyCheck][i];
          return (
            <button
              type="button"
              key={i}
              tabIndex={i && !open ? -1 : 0}
              aria-expanded={!i ? open : undefined}
              style={{
                top: i * (7 + f * 49),
                pointerEvents: i && !open ? "none" : undefined,
                zIndex: 3 - i,
                transform:
                  "rotate(" +
                  (1 - f) * i * (i === 1 ? -1.6 : 1.2) +
                  "deg) scale(" +
                  (1 - 0.075 * i * (1 - f)) +
                  ")",
                transition:
                  y === null
                    ? "top .46s var(--give),transform .5s var(--give),scale .32s var(--give),background-color .2s"
                    : "none",
              }}
              onPointerDown={(e) => {
                if (!i && e.isPrimary && !e.button) {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  canceled.current = false;
                  start(e.clientY);
                  set(0);
                }
              }}
              onPointerMove={(e) => {
                if (e.isPrimary === false && e.pointerType) return;
                if (y !== null) {
                  const distance = e.clientY - y;
                  if (Math.abs(distance) > 4) canceled.current = true;
                  set(distance);
                }
              }}
              onLostPointerCapture={() => start(null)}
              onPointerCancel={(e) => {
                if (e.isPrimary === false && e.pointerType) return;
                canceled.current = true;
                start(null);
                set(0);
              }}
              onPointerUp={(e) => {
                if (e.isPrimary === false && e.pointerType) return;
                if (y !== null && Math.abs(pull) > 4) toggle(f > 0.5);
                start(null);
              }}
              onClick={(e) => {
                if (!i && e.detail && canceled.current) return;
                if (!i) {
                  if (!e.detail || Math.abs(pull) <= 4) toggle(!open);
                }
                if (open && (i > 0 || !e.detail || Math.abs(pull) <= 4))
                  onOpen?.(i);
              }}
            >
              <Icon size={23} />
              <span className="growJ">{x}</span>
              {i === 0 && (
                <span className="arrow" style={{ rotate: f * 180 + "deg" }}>
                  <JellyChevron trigger="manual" size={16} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
