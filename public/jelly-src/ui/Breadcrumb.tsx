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
import { JellyHome, JellyMore, JellyFolder } from "madeofjelly";
export function Breadcrumb({
  items,
  onNavigate,
}: {
  items: string[];
  onNavigate: (index: number) => void;
}) {
  const [open, expand] = React.useState(false),
    [selected, select] = React.useState(items.length - 1);
  const root = React.useRef<HTMLDivElement>(null);
  const label = React.useRef<HTMLSpanElement>(null);
  const useLayout = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;
  useLayout(() => {
    const el = label.current;
    const face = root.current;
    if (!el || !face) return;
    function measure() {
      if (!el || !face || !el.offsetWidth) return;
      const trail = el.closest(".trail")!;
      const row = Array.from(trail.children) as HTMLElement[];
      // Use untransformed text and separator widths, even mid-bounce.
      const fixed = row
        .slice(0, -1)
        .reduce((w, node) => w + node.offsetWidth, 0);
      face.style.width = fixed + 20 + 18 + 24 + el.offsetWidth + "px";
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [items, selected]);
  React.useEffect(() => {
    if (!open) return;
    const dismiss = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) expand(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  function choose(i: number) {
    select(i);
    onNavigate(i);
    expand(false);
  }

  return (
    <div className="juBreadcrumb">
      <style dangerouslySetInnerHTML={{ __html: `
.juBreadcrumb{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juBreadcrumb,.juBreadcrumb *{box-sizing:border-box}
.juBreadcrumb button,.juBreadcrumb input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juBreadcrumb button,.juBreadcrumb .jxRow{display:flex;align-items:center;gap:8px}
.juBreadcrumb button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juBreadcrumb button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juBreadcrumb button:disabled{cursor:default;opacity:.56}
.juBreadcrumb button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juBreadcrumb .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juBreadcrumb .jxSoft{background:var(--softFill)}
.juBreadcrumb .jxDark{background:var(--pulp);color:var(--milk)}
.juBreadcrumb .jxSoft:hover{background:#9393a125}
.juBreadcrumb .jxIcon{padding:0;width:34px;flex:none}
.juBreadcrumb .jxIn{animation:BreadcrumbIn .46s both}
.juBreadcrumb .jxEnd{margin-left:auto}
.juBreadcrumb .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juBreadcrumb small{font-size:12px;opacity:.66;font-weight:500}
@keyframes BreadcrumbIn{0%{opacity:0;filter:blur(3px);transform:translateY(4px) scale(.87,.72)}42%{opacity:1;filter:none;transform:translateY(-1px) scale(1.025,1.06)}72%{transform:scale(1,.98)}100%{transform:none}}

.juBreadcrumb{width:100%;max-width:254px;display:flex;justify-content:center}
.juBreadcrumb .jxFace{padding:12px 14px}
.juBreadcrumb .jxRow>span:has(>svg),.juBreadcrumb button>span:has(>svg){display:flex;align-items:center;flex:none}
.juBreadcrumb button:hover:not(:disabled){background-color:var(--softFill)}
.juBreadcrumb .jxRow>button{min-width:0}
.juBreadcrumb .jxRow{min-height:28px}
.juBreadcrumb .jxNum{font-variant-numeric:tabular-nums;white-space:nowrap;font-size:12px}
.juBreadcrumb .jxExpand{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .36s cubic-bezier(.24,.88,.28,1),opacity .24s}
.juBreadcrumb .jxExpand[data-open=true]{grid-template-rows:1fr;opacity:1}
.juBreadcrumb .jxExpand>div{overflow:hidden}
.juBreadcrumb .jxExpand[data-open=true]>div{animation:BreadcrumbIn .45s}

.juBreadcrumb .jxFace{padding:5px 9px;max-width:100%;min-width:0;transition:width .49s cubic-bezier(.2,1.36,.32,1)}
.juBreadcrumb .name{display:block;width:max-content}
.juBreadcrumb .trail .crumb{flex:1;overflow:hidden}
.juBreadcrumb .trail .crumb .jxCut{min-width:0}
.juBreadcrumb .trail .crumb .jxIn{transform-origin:left center}
.juBreadcrumb .trail{display:flex;align-items:center;gap:4px}
.juBreadcrumb .trail button{padding:0 7px}
.juBreadcrumb .trail button.crumb{padding-inline:12px;justify-content:flex-start;max-width:100%;min-width:0}
.juBreadcrumb .trail i{font-style:normal;opacity:.3}
.juBreadcrumb .jxExpand>div{max-height:100px;overflow:auto}
.juBreadcrumb .step{justify-content:flex-start;width:100%;min-height:32px;font-size:13px}
.juBreadcrumb .step[aria-current=page]{color:#399fff}
.juBreadcrumb .trail [aria-expanded=true]{background:var(--softFill)}

.juBreadcrumb .jxExpand>div{min-height:0;scrollbar-width:thin}
.juBreadcrumb .jxExpand[data-open=false]>div{visibility:hidden;transition:visibility .3s}
.juBreadcrumb .jxExpand[data-open=true]>div{animation:none}
.juBreadcrumb .jxExpand{transition:grid-template-rows .39s cubic-bezier(.21,.91,.29,1),opacity .21s}
.juBreadcrumb .jxExpand[data-open=true]{opacity:1}
.juBreadcrumb .trail{gap:5px}
.juBreadcrumb .step:first-child{margin-top:4px}
.juBreadcrumb .trail i{font-size:13px}
.juBreadcrumb .trail button:first-child,.juBreadcrumb .trail button:nth-child(3){width:34px;flex:none}
.juBreadcrumb .step{gap:7px}
.juBreadcrumb .step[aria-current=page]{background:#399fff12}
.juBreadcrumb .step:hover:not(:disabled){background:#399fff17}
.juBreadcrumb [data-open=true] .step{animation:CrumbEnter .35s var(--give) backwards}
@keyframes CrumbEnter{from{opacity:0;transform:translateX(-7px)}}

@media(prefers-reduced-motion:reduce){.juBreadcrumb,.juBreadcrumb *,.juBreadcrumb *::before,.juBreadcrumb *::after{animation:none!important;transition:none!important}}
` }} />
      <div
        ref={root}
        className="jxFace"
        onKeyDown={(e) => {
          if (e.key === "Escape") expand(false);
        }}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
            expand(false);
        }}
      >
        <div className="trail">
          <button type="button" aria-label="Home" onClick={() => choose(0)}>
            <JellyHome size={20} />
          </button>
          <i>/</i>
          <button
            type="button"
            aria-label="Show path"
            aria-expanded={open}
            onClick={() => expand(!open)}
          >
            <JellyMore size={19} />
          </button>
          <i>/</i>
          <button
            type="button"
            className="crumb"
            aria-expanded={open}
            onClick={() => expand(!open)}
          >
            <span className="jxCut">
              <span ref={label} className="name jxIn" key={selected}>
                {items[selected] || "Home"}
              </span>
            </span>
          </button>
        </div>
        <div className="jxExpand" data-open={open} aria-hidden={!open}>
          <div>
            {items.map((item, i) => (
              <button
                type="button"
                key={i}
                className="step"
                tabIndex={open ? 0 : -1}
                style={{
                  paddingLeft: 8 + Math.min(i, 5) * 11,
                  animationDelay: Math.min(i, 5) * 42 + "ms",
                }}
                aria-current={i === selected ? "page" : undefined}
                onClick={() => choose(i)}
              >
                <JellyFolder size={18} />
                <span className="jxCut">{item}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
