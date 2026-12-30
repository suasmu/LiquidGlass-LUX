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

type Props = {
  pages: number;
  page?: number;
  onChange?: (page: number) => void;
};
export function Pagination({ pages, page, onChange }: Props) {
  const [local, set] = React.useState(1);
  const max = Math.max(1, Math.trunc(pages)),
    n = Math.min(max, Math.max(1, page ?? local));
  function go(v: number) {
    set(v);
    onChange?.(v);
  }
  return (
    <div className="juPagination">
      <style>{`
.juPagination{--surface:var(--jelly-fill,#f4f4f6);--ink:var(--jelly-ink,#1b1b20);--spring:cubic-bezier(.21,1.53,.36,1);position:relative;display:inline-flex;align-items:center;justify-content:center;max-width:100%;color:var(--ink);font:inherit;font-size:15px;font-weight:570;letter-spacing:-.025em;line-height:1.25;text-align:left}
.juPagination, .juPagination *{box-sizing:border-box}
.juPagination button,.juPagination input,.juPagination select,.juPagination textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;margin:0;background:none;min-width:0}
.juPagination input,.juPagination textarea{font-weight:450;font-size:16px}
.juPagination button,.juPagination .row{display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.juPagination button{cursor:pointer;padding:0 15px;min-height:40px;border-radius:99px;transition:transform .4s var(--spring),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juPagination button:disabled{opacity:.48;cursor:default}
.juPagination button:hover:not(:disabled){background:#9595aa16}
.juPagination button:active:not(:disabled){transform:scale(.94,.87);transition-duration:.1s}
.juPagination :focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juPagination input:focus,.juPagination textarea:focus{outline:none}
.juPagination .shell{max-width:100%;background:var(--surface);border-radius:24px;min-height:44px;transition:box-shadow .22s,transform .38s var(--spring)}
.juPagination .round{width:36px;min-height:36px;padding:0;flex:none}
.juPagination .muted{opacity:.64;font-size:13px}
.juPagination .pop{animation:PaginationPop .42s var(--spring)}
.juPagination [hidden]{display:none!important}
@keyframes PaginationPop{from{opacity:0;transform:translateY(5px) scale(.89);filter:blur(3px)}}
.juPagination nav.shell{padding:4px;gap:1px}.juPagination .shell .row{gap:4px;justify-content:center}.juPagination button.round{font-size:24px}.juPagination b{font-variant-numeric:tabular-nums;color:var(--ink)}
.juPagination .shell{font-variant-numeric:tabular-nums}.juPagination b{text-align:right}.juPagination .digit{display:inline-block;animation:PaginationTick .34s var(--spring)} @keyframes PaginationTick{from{transform:scale(.75);opacity:.3}}
@media(prefers-reduced-motion:reduce){.juPagination, .juPagination *{transition:none!important;animation:none!important}}`}</style>
      <nav aria-label="Pages" className="row shell">
        <button
          className="round"
          type="button"
          aria-label="Previous page"
          disabled={n === 1}
          onClick={() => go(n - 1)}
        >
          ‹
        </button>
        <span
          className="row"
          aria-live="polite"
          style={{ minWidth: 2 * String(max).length + 2.5 + "ch" }}
        >
          <b>
            <span className="digit" key={n}>
              {n}
            </span>
          </b>
          <span className="muted">of {max}</span>
        </span>
        <button
          className="round"
          type="button"
          aria-label="Next page"
          disabled={n === max}
          onClick={() => go(n + 1)}
        >
          ›
        </button>
      </nav>
    </div>
  );
}
