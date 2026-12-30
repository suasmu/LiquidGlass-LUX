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
import { JellyChevron } from "madeofjelly";
export function DataTable({
  rows = [
    ["Design", 42],
    ["Product", 28],
    ["Platform", 65],
  ],
  onSort,
}: {
  rows?: [string, number][];
  onSort?: (column: number, ascending: boolean) => void;
}) {
  const [col, pick] = React.useState(0),
    [asc, flip] = React.useState(true);
  const sorted = [...rows].sort(
    (a, b) => (asc ? 1 : -1) * (col ? a[1] - b[1] : a[0].localeCompare(b[0])),
  );

  const host = React.useRef<HTMLDivElement>(null);
  // The icon runtime also writes pressed state to its closest button.
  React.useEffect(() => {
    host.current
      ?.querySelectorAll("th button")
      .forEach((el) => el.removeAttribute("aria-pressed"));
  });
  return (
    <div ref={host} className="juDataTable">
      <style>{`
.juDataTable{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juDataTable,.juDataTable *{box-sizing:border-box}
.juDataTable :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juDataTable button,.juDataTable .jr{display:flex;gap:7px;align-items:center}
.juDataTable button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juDataTable button:hover{background-color:var(--fog)}
.juDataTable button:active{scale:.91 .85;transition-duration:.09s}
.juDataTable button:disabled{opacity:.45;cursor:default}
.juDataTable :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juDataTable .roundJ{flex:none;width:36px;height:36px;padding:0}
.juDataTable .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juDataTable .softJ{background:var(--fog)}
.juDataTable .mutedJ{opacity:.63;font-size:12px}
.juDataTable .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juDataTable.stackJ{flex-direction:column;align-items:stretch}
.juDataTable .popJ{animation:DataTablepop .46s both}
@keyframes DataTablepop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}

.juDataTable{padding:9px;max-height:210px;overflow:auto;align-items:flex-start}
.juDataTable table{width:100%;border-collapse:separate;border-spacing:0;font-size:13px;font-variant-numeric:tabular-nums;table-layout:fixed}
.juDataTable td{padding:9px 12px;border-top:1px solid #9494a726;overflow-wrap:anywhere;transition:background-color .2s}
.juDataTable td:last-child{text-align:right}
.juDataTable th{padding:0 0 6px;text-align:left}
.juDataTable th button{min-height:32px;padding:0 10px 0 12px;gap:6px;color:color-mix(in srgb,var(--inkJ) 72%,transparent);font-weight:640}
.juDataTable th:last-child button{margin-left:auto;flex-direction:row-reverse;padding-inline:10px 12px}
.juDataTable .sortJ{display:grid;transition:rotate .4s var(--give),opacity .18s}
.juDataTable [aria-sort=none] .sortJ{opacity:0}
.juDataTable [aria-sort=none] button:hover .sortJ{opacity:.5}
.juDataTable [aria-sort=ascending] .sortJ{rotate:180deg}
.juDataTable tbody tr:hover td{background:var(--fog)}
.juDataTable tbody tr:hover td:first-child{border-radius:12px 0 0 12px}
.juDataTable tbody tr:hover td:last-child{border-radius:0 12px 12px 0}

@media(prefers-reduced-motion:reduce){.juDataTable,.juDataTable *,.juDataTable *::after,.juDataTable *::before{transition:none!important;animation:none!important}}`}</style>
      <table>
        <thead>
          <tr>
            {["Team", "Seats"].map((x, i) => (
              <th
                key={x}
                aria-sort={
                  col !== i ? "none" : asc ? "ascending" : "descending"
                }
              >
                <button
                  type="button"
                  onClick={() => {
                    let next = col !== i || !asc;
                    pick(i);
                    flip(next);
                    onSort?.(i, next);
                  }}
                >
                  {x}
                  <span className="sortJ">
                    <JellyChevron trigger="manual" size={14} />
                  </span>
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody key={col + String(asc)}>
          {sorted.map(([x, v], i) => (
            <tr
              key={i}
              className="popJ"
              style={{ animationDelay: Math.min(i, 5) * 34 + "ms" }}
            >
              <td>{x}</td>
              <td>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
