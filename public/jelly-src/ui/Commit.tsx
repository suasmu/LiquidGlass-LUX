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
import { JellyBranch, JellyFile } from "madeofjelly";
export function Commit({
  hash,
  title,
  changes,
}: {
  hash: string;
  title: string;
  changes: { file: string; added: number; removed: number }[];
}) {
  const [open, expand] = React.useState(false);
  const total = changes.reduce(
    (s, c) => ({ added: s.added + c.added, removed: s.removed + c.removed }),
    { added: 0, removed: 0 },
  );
  function diff(c: typeof total) {
    return (
      <span className="jxEnd jxNum">
        <span style={{ color: "#0aa873" }}>+{c.added}</span>{" "}
        <span style={{ color: "#ff4769" }}>−{c.removed}</span>
      </span>
    );
  }

  return (
    <div className="juCommit">
      <style dangerouslySetInnerHTML={{ __html: `
.juCommit{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juCommit,.juCommit *{box-sizing:border-box}
.juCommit button,.juCommit input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juCommit button,.juCommit .jxRow{display:flex;align-items:center;gap:8px}
.juCommit button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juCommit button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juCommit button:disabled{cursor:default;opacity:.56}
.juCommit button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juCommit .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juCommit .jxSoft{background:var(--softFill)}
.juCommit .jxDark{background:var(--pulp);color:var(--milk)}
.juCommit .jxSoft:hover{background:#9393a125}
.juCommit .jxIcon{padding:0;width:34px;flex:none}
.juCommit .jxIn{animation:CommitIn .46s both}
.juCommit .jxEnd{margin-left:auto}
.juCommit .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juCommit small{font-size:12px;opacity:.66;font-weight:500}
@keyframes CommitIn{0%{opacity:0;filter:blur(3px);transform:translateY(4px) scale(.87,.72)}42%{opacity:1;filter:none;transform:translateY(-1px) scale(1.025,1.06)}72%{transform:scale(1,.98)}100%{transform:none}}

.juCommit{width:254px}
.juCommit .jxFace{padding:12px 14px}
.juCommit .jxRow>span:has(>svg),.juCommit button>span:has(>svg){display:flex;align-items:center;flex:none}
.juCommit button:hover:not(:disabled){background-color:var(--softFill)}
.juCommit .jxRow>button{min-width:0}
.juCommit .jxRow{min-height:28px}
.juCommit .jxNum{font-variant-numeric:tabular-nums;white-space:nowrap;font-size:12px}
.juCommit .jxExpand{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .36s cubic-bezier(.24,.88,.28,1),opacity .24s}
.juCommit .jxExpand[data-open=true]{grid-template-rows:1fr;opacity:1}
.juCommit .jxExpand>div{overflow:hidden}
.juCommit .jxExpand[data-open=true]>div{animation:CommitIn .45s}

.juCommit .jxFace{padding:5px}
.juCommit .summary{width:100%;padding:7px 10px;text-align:left;justify-content:flex-start;border-radius:18px}
.juCommit .text{display:grid;gap:2px;min-width:0}
.juCommit .summary small{font-family:ui-monospace,monospace}
.juCommit .jxExpand>div{max-height:84px;overflow:auto}
.juCommit .fileRow{font-size:12px;padding:0 10px}
.juCommit .jxNum{display:flex;gap:5px}
.juCommit [data-open=true] .jxNum{animation:CommitIn .44s .09s backwards}

.juCommit .jxExpand>div{min-height:0;scrollbar-width:thin}
.juCommit .jxExpand[data-open=false]>div{visibility:hidden;transition:visibility .3s}
.juCommit .jxExpand[data-open=true]>div{animation:none}
.juCommit .jxExpand{transition:grid-template-rows .39s cubic-bezier(.21,.91,.29,1),opacity .21s}
.juCommit .jxExpand[data-open=true]{opacity:1}
.juCommit .summary{padding:8px 10px;gap:8px}
.juCommit .text{gap:3px}
.juCommit .fileRow{padding-inline:12px 10px;gap:8px}
.juCommit .jxNum{display:grid;grid-template-columns:repeat(2,minmax(3ch,auto));gap:6px;text-align:right}
.juCommit .jxNum>span{font-variant-numeric:tabular-nums}
.juCommit .summary>span:first-child{transition:transform .4s var(--give)}
.juCommit .summary[aria-expanded=true]>span:first-child{transform:rotate(-9deg)}
.juCommit [data-open=true] .fileRow{animation:CommitSlide .32s var(--give) backwards}
.juCommit [data-open=true] .fileRow:nth-child(2){animation-delay:.06s}
@keyframes CommitSlide{from{transform:translateY(-4px);opacity:0}}
@media(prefers-reduced-motion:reduce){.juCommit,.juCommit *,.juCommit *::before,.juCommit *::after{animation:none!important;transition:none!important}}
` }} />
      <div className="jxFace">
        <button
          type="button"
          className="summary"
          aria-expanded={open}
          onClick={() => expand(!open)}
        >
          <JellyBranch size={21} />
          <span className="text">
            <span className="jxCut">{title}</span>
            <small>{hash.slice(0, 7)}</small>
          </span>
          {diff(total)}
        </button>
        <div className="jxExpand" data-open={open} aria-hidden={!open}>
          <div>
            {changes.map((c) => (
              <div key={c.file} className="jxRow fileRow">
                <JellyFile size={17} />
                <span className="jxCut">{c.file}</span>
                {diff(c)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
