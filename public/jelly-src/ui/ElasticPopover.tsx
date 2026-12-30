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
import { JellyBoard, JellyFile, JellyFolder, JellyPlus } from "madeofjelly";
export function ElasticPopover({
  onChoose,
}: {
  onChoose?: (action: string) => void;
}) {
  const trigger = React.useRef<HTMLButtonElement>(null);
  const [open, toggle] = React.useState(false),
    [label, set] = React.useState("Create");

  const root = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (!open) return;
    function close(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) toggle(false);
    }
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  return (
    <div className="juElasticPopover" ref={root} data-open={open}>
      <style>{`
.juElasticPopover{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juElasticPopover,.juElasticPopover *{box-sizing:border-box}
.juElasticPopover :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juElasticPopover button,.juElasticPopover .jr{display:flex;gap:7px;align-items:center}
.juElasticPopover button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juElasticPopover button:hover{background-color:var(--fog)}
.juElasticPopover button:active{scale:.91 .85;transition-duration:.09s}
.juElasticPopover button:disabled{opacity:.45;cursor:default}
.juElasticPopover :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juElasticPopover .roundJ{flex:none;width:36px;height:36px;padding:0}
.juElasticPopover .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juElasticPopover .softJ{background:var(--fog)}
.juElasticPopover .mutedJ{opacity:.63;font-size:12px}
.juElasticPopover .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juElasticPopover.stackJ{flex-direction:column;align-items:stretch}
.juElasticPopover .popJ{animation:ElasticPopoverpop .46s both}
@keyframes ElasticPopoverpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juElasticPopover{width:auto;padding:5px}.juElasticPopover span{transition:rotate .4s var(--give)}.juElasticPopover .choices{transform-origin:top center;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px}.juElasticPopover .choices button{flex-direction:column;font-size:12px;padding:9px 0;gap:5px;border-radius:18px}
.juElasticPopover button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juElasticPopover button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juElasticPopover button:disabled{scale:1}
.juElasticPopover button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juElasticPopover button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juElasticPopover .jr>svg,.juElasticPopover button>svg{flex-shrink:0}

.juElasticPopover{height:46px;width:112px;overflow:visible;background:none;z-index:1;padding:0}
.juElasticPopover>div{position:absolute;left:50%;top:0;translate:-50% 0;padding:5px;background:var(--paperJ);border-radius:24px;transition:width .46s var(--give);width:100%;overflow:hidden}
.juElasticPopover[data-open=true]>div{width:min(212px,90vw)}
.juElasticPopover>div>button{margin:auto;width:100%;max-width:102px}
.juElasticPopover span{display:grid}
.juElasticPopover .reveal{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s cubic-bezier(.23,1.22,.35,1)}
.juElasticPopover[data-open=true] .reveal{grid-template-rows:1fr}
.juElasticPopover .choices{min-height:0;overflow:hidden}
.juElasticPopover .choices button{min-width:0;transition:transform .4s var(--give),opacity .2s,scale .38s var(--give)}
.juElasticPopover[data-open=false] .choices button{opacity:0;transform:translateY(-16px) scale(.65)}
.juElasticPopover[data-open=true] .choices button:nth-child(2){transition-delay:35ms}
.juElasticPopover[data-open=true] .choices button:last-child{transition-delay:70ms}

@media(prefers-reduced-motion:reduce){.juElasticPopover,.juElasticPopover *,.juElasticPopover *::after,.juElasticPopover *::before{transition:none!important;animation:none!important}}`}</style>
      <div
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
        }}
        onKeyDown={(e) => {
          if (open && ["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) {
            const buttons = Array.from(
              e.currentTarget.querySelectorAll<HTMLButtonElement>(
                "button:enabled",
              ),
            ).slice(1);
            if (!buttons.length) return;
            e.preventDefault();
            const from = buttons.indexOf(e.target as HTMLButtonElement),
              last = buttons.length - 1;
            const index =
              e.key === "Home"
                ? 0
                : e.key === "End"
                  ? last
                  : e.key === "ArrowDown"
                    ? (from + 1) % buttons.length
                    : from <= 0
                      ? last
                      : from - 1;
            buttons[index].focus({ preventScroll: false });
          }
          if (open && e.key === "Escape") {
            e.stopPropagation();
            toggle(false);
            trigger.current?.focus({ preventScroll: true });
          }
        }}
      >
        <button
          type="button"
          aria-expanded={open}
          ref={trigger}
          onClick={() => toggle(!open)}
        >
          <span style={{ rotate: open ? "135deg" : "0deg" }}>
            <JellyPlus size={22} />
          </span>
          {label}
        </button>
        <div className="reveal" aria-hidden={!open}>
          <div className="choices">
            {[JellyFile, JellyFolder, JellyBoard].map((Icon, i) => {
              let x = ["File", "Folder", "Board"][i];
              return (
                <button
                  type="button"
                  key={x}
                  disabled={!open}
                  onClick={() => {
                    set(x);
                    toggle(false);
                    trigger.current?.focus({ preventScroll: true });
                    onChoose?.(x);
                  }}
                >
                  <Icon size={21} />
                  {x}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
