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
import { JellyCheck, JellyChevron, JellyUsers } from "madeofjelly";
export function MultiSelect({
  options = ["Design", "Engineering", "Product"],
  onChange,
}: {
  options?: string[];
  onChange?: (values: string[]) => void;
}) {
  const [values, set] = React.useState<string[]>([]),
    [open, toggle] = React.useState(false);
  const selected = values.filter((v) => options.includes(v));
  function emit(next: string[]) {
    set(next);
    onChange?.(next);
  }

  const trigger = React.useRef<HTMLButtonElement>(null);
  const host = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (!open) return;
    const doc = host.current?.ownerDocument ?? document;
    function outside(event: PointerEvent) {
      if (!host.current?.contains(event.target as Node)) toggle(false);
    }
    doc.addEventListener("pointerdown", outside, true);
    return () => doc.removeEventListener("pointerdown", outside, true);
  }, [open]);
  // The icon runtime also writes pressed state to its closest button.
  React.useEffect(() => {
    host.current
      ?.querySelectorAll("button[aria-expanded]")
      .forEach((el) => el.removeAttribute("aria-pressed"));
  });
  return (
    <div ref={host} className="juMultiSelect">
      <style>{`
.juMultiSelect{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juMultiSelect,.juMultiSelect *{box-sizing:border-box}
.juMultiSelect :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juMultiSelect button,.juMultiSelect .jr{display:flex;gap:7px;align-items:center}
.juMultiSelect button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juMultiSelect button:hover{background-color:var(--fog)}
.juMultiSelect button:active{scale:.91 .85;transition-duration:.09s}
.juMultiSelect button:disabled{opacity:.45;cursor:default}
.juMultiSelect :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juMultiSelect .roundJ{flex:none;width:36px;height:36px;padding:0}
.juMultiSelect .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juMultiSelect .softJ{background:var(--fog)}
.juMultiSelect .mutedJ{opacity:.63;font-size:12px}
.juMultiSelect .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juMultiSelect.stackJ{flex-direction:column;align-items:stretch}
.juMultiSelect .popJ{animation:MultiSelectpop .46s both}
@keyframes MultiSelectpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juMultiSelect{padding:6px}.juMultiSelect>div,.juMultiSelect button{width:100%;text-align:left;justify-content:space-between}.juMultiSelect .teamList button{font-size:13px;min-height:33px}.juMultiSelect .popJ{transform-origin:top}
.juMultiSelect button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juMultiSelect button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juMultiSelect button:disabled{scale:1}
.juMultiSelect button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juMultiSelect button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juMultiSelect .jr>svg,.juMultiSelect button>svg{flex-shrink:0}
.juMultiSelect button{padding-inline:12px;gap:9px}.juMultiSelect .teamList button{border-radius:16px;min-height:32px}.juMultiSelect button[aria-pressed=true]{color:#109c73}.juMultiSelect button span.popJ{display:grid}.juMultiSelect button[aria-expanded]>*:last-child{transition:rotate .39s var(--give)}.juMultiSelect button[aria-expanded=true]>*:last-child{rotate:180deg}
.juMultiSelect>div{min-width:0}.juMultiSelect .teamList button{overflow-wrap:anywhere}.juMultiSelect .teamList{min-height:0;max-height:min(44vh,240px);overflow:auto;overscroll-behavior:contain}
.juMultiSelect .teamFold{display:grid;grid-template-rows:0fr;opacity:0;transform-origin:top;transform:translateY(-4px) scale(.98,.94);transition:grid-template-rows .3s cubic-bezier(.35,0,.22,1),opacity .18s ease,transform .28s ease}
.juMultiSelect .teamFold[aria-hidden=true]{pointer-events:none}
.juMultiSelect .teamFold[aria-hidden=true] .teamList{overflow:hidden}
.juMultiSelect .teamFold[aria-hidden=false]{grid-template-rows:1fr;opacity:1;transform:none;transition:grid-template-rows .46s cubic-bezier(.22,1.12,.33,1),opacity .24s ease,transform .46s var(--give)}
@media(prefers-reduced-motion:reduce){.juMultiSelect,.juMultiSelect *,.juMultiSelect *::after,.juMultiSelect *::before{transition:none!important;animation:none!important}}`}</style>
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
          onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true });
            toggle(!open);
          }}
        >
          <JellyUsers size={22} />
          <span className="growJ">
            {selected.length ? selected.join(", ") : "Select teams"}
          </span>
          <JellyChevron trigger="manual" size={16} />
        </button>
        <div className="teamFold" aria-hidden={!open}>
          <div className="teamList" onMouseDown={(event) => {
              if ((event.target as Element).closest("button")) event.preventDefault();
            }}>
            {Array.from(new Set(options)).map((x) => {
              const checked = selected.includes(x);
              return (
                <button
                  type="button"
                  disabled={!open}
                  aria-pressed={checked}
                  key={x}
                  onClick={() =>
                    emit(
                      checked
                        ? selected.filter((y) => y !== x)
                        : [...selected, x],
                    )
                  }
                >
                  {x}
                  {checked && (
                    <span className="popJ">
                      <JellyCheck size={18} />
                    </span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              disabled={!open || !selected.length}
              onClick={() => emit([])}
            >
              Clear all
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
