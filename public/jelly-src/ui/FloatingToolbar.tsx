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
export function FloatingToolbar({
  text = "Make it feel like jelly.",
  onFormat,
}: {
  text?: string;
  onFormat?: (range: [number, number], style: string) => void;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [range, set] = React.useState<[number, number]>([0, 0]),
    [style, format] = React.useState("");
  const [left, anchor] = React.useState("50%");
  function select() {
    const s = window.getSelection();
    const el = ref.current;
    if (
      !s?.rangeCount ||
      !el ||
      !el.contains(s.anchorNode) ||
      !el.contains(s.focusNode)
    )
      return;
    const r = s.getRangeAt(0),
      pre = r.cloneRange();
    pre.selectNodeContents(el);
    pre.setEnd(r.startContainer, r.startOffset);
    const rect = r.getBoundingClientRect(),
      box = el.parentElement!.getBoundingClientRect();
    anchor(
      "clamp(63px," +
        (rect.left + rect.width / 2 - box.left) +
        "px,100% - 63px)",
    );
    const a = pre.toString().length;
    set([a, a + r.toString().length]);
    format("");
    show(true);
  }
  const [a, b] = range;
  const [visible, show] = React.useState(false);
  React.useEffect(() => {
    function dismiss(e: PointerEvent) {
      if (!ref.current?.parentElement?.contains(e.target as Node)) show(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  return (
    <div
      className="juFloatingToolbar stackJ"
      onKeyDown={(e) => {
        if (e.key === "Escape") show(false);
      }}
    >
      <style>{`
.juFloatingToolbar{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juFloatingToolbar,.juFloatingToolbar *{box-sizing:border-box}
.juFloatingToolbar :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juFloatingToolbar button,.juFloatingToolbar .jr{display:flex;gap:7px;align-items:center}
.juFloatingToolbar button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juFloatingToolbar button:hover{background-color:var(--fog)}
.juFloatingToolbar button:active{scale:.91 .85;transition-duration:.09s}
.juFloatingToolbar button:disabled{opacity:.45;cursor:default}
.juFloatingToolbar :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juFloatingToolbar .roundJ{flex:none;width:36px;height:36px;padding:0}
.juFloatingToolbar .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juFloatingToolbar .softJ{background:var(--fog)}
.juFloatingToolbar .mutedJ{opacity:.63;font-size:12px}
.juFloatingToolbar .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juFloatingToolbar.stackJ{flex-direction:column;align-items:stretch}
.juFloatingToolbar .popJ{animation:FloatingToolbarpop .46s both}
@keyframes FloatingToolbarpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juFloatingToolbar{text-align:center;align-items:center!important}.juFloatingToolbar .words{cursor:text;user-select:text;-webkit-user-select:text;font-size:17px;overflow-wrap:anywhere}.juFloatingToolbar .tools{position:absolute;top:-39px;border-radius:24px;padding:3px;background:var(--inkJ);color:var(--paperJ)}.juFloatingToolbar .tools button{width:33px;font-weight:850}.juFloatingToolbar .tools button:nth-child(2){font-style:italic}.juFloatingToolbar .tools button:last-child{text-decoration:underline}.juFloatingToolbar .tools button[aria-pressed=true]{background:#977aff;color:white}
.juFloatingToolbar button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juFloatingToolbar button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juFloatingToolbar button:disabled{scale:1}
.juFloatingToolbar button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juFloatingToolbar button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juFloatingToolbar .jr>svg,.juFloatingToolbar button>svg{flex-shrink:0}

.juFloatingToolbar .tools{top:-35px;gap:3px;translate:-50% 0;animation:floatTool .43s both;transform-origin:center bottom;transition:left .4s var(--give)}
.juFloatingToolbar .tools button{width:36px}
.juFloatingToolbar .tools button:hover{background:#ffffff30}
.juFloatingToolbar .tools button[aria-pressed=true]{background:#8055ed}
.juFloatingToolbar .words ::selection,.juFloatingToolbar .words::selection{background:#977aff40}
@keyframes floatTool{from{opacity:0;transform:translateY(13px) scale(.54,.41)}52%{transform:translateY(-2px) scale(1.06,1.1)}}

@media(prefers-reduced-motion:reduce){.juFloatingToolbar,.juFloatingToolbar *,.juFloatingToolbar *::after,.juFloatingToolbar *::before{transition:none!important;animation:none!important}}`}</style>
      <div
        className="words"
        ref={ref}
        tabIndex={0}
        onKeyUp={(e) => {
          if (e.key === "Tab") {
            show(true);
            set([0, text.length]);
          } else select();
        }}
        onPointerUp={() =>
          requestAnimationFrame(() => {
            if (window.getSelection()?.isCollapsed) {
              show(false);
              return;
            }
            select();
          })
        }
      >
        {text.slice(0, a)}
        <span
          style={{
            fontWeight: style === "Bold" ? 900 : undefined,
            fontStyle: style === "Italic" ? "italic" : undefined,
            textDecoration: style === "Underline" ? "underline" : undefined,
          }}
        >
          {text.slice(a, b)}
        </span>
        {text.slice(b)}
      </div>
      <span
        className="mutedJ"
        style={{ visibility: visible && b > a ? "hidden" : "visible" }}
      >
        Select text
      </span>
      {visible && b > a && (
        <div className="jr tools" style={{ left }}>
          {["Bold", "Italic", "Underline"].map((t) => (
            <button
              type="button"
              key={t}
              aria-label={t}
              aria-pressed={style === t}
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => {
                const f = t === style ? "" : t;
                format(f);
                onFormat?.(range, f);
                window.getSelection()?.removeAllRanges();
              }}
            >
              {t[0]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
