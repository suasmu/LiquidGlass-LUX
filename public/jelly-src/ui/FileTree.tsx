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
import { JellyFolder, JellyFile, JellyCode, JellyImage } from "madeofjelly";
export function FileTree({
  folder,
  files,
  onSelect,
}: {
  folder: string;
  files: string[];
  onSelect?: (file: string) => void;
}) {
  const [open, expand] = React.useState(false),
    [selected, select] = React.useState("");

  return (
    <div className="juFileTree">
      <style dangerouslySetInnerHTML={{ __html: `
.juFileTree{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juFileTree,.juFileTree *{box-sizing:border-box}
.juFileTree button,.juFileTree input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juFileTree button,.juFileTree .jxRow{display:flex;align-items:center;gap:8px}
.juFileTree button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juFileTree button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juFileTree button:disabled{cursor:default;opacity:.56}
.juFileTree button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juFileTree .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juFileTree .jxSoft{background:var(--softFill)}
.juFileTree .jxDark{background:var(--pulp);color:var(--milk)}
.juFileTree .jxSoft:hover{background:#9393a125}
.juFileTree .jxIcon{padding:0;width:34px;flex:none}
.juFileTree .jxIn{animation:FileTreeIn .46s both}
.juFileTree .jxEnd{margin-left:auto}
.juFileTree .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juFileTree small{font-size:12px;opacity:.66;font-weight:500}
@keyframes FileTreeIn{0%{opacity:0;filter:blur(3px);transform:translateY(4px) scale(.87,.72)}42%{opacity:1;filter:none;transform:translateY(-1px) scale(1.025,1.06)}72%{transform:scale(1,.98)}100%{transform:none}}

.juFileTree{width:254px}
.juFileTree .jxFace{padding:12px 14px}
.juFileTree .jxRow>span:has(>svg),.juFileTree button>span:has(>svg){display:flex;align-items:center;flex:none}
.juFileTree button:hover:not(:disabled){background-color:var(--softFill)}
.juFileTree .jxRow>button{min-width:0}
.juFileTree .jxRow{min-height:28px}
.juFileTree .jxNum{font-variant-numeric:tabular-nums;white-space:nowrap;font-size:12px}
.juFileTree .jxExpand{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .36s cubic-bezier(.24,.88,.28,1),opacity .24s}
.juFileTree .jxExpand[data-open=true]{grid-template-rows:1fr;opacity:1}
.juFileTree .jxExpand>div{overflow:hidden}
.juFileTree .jxExpand[data-open=true]>div{animation:FileTreeIn .45s}

.juFileTree .jxFace{padding:6px}
.juFileTree button{width:100%;justify-content:flex-start;min-height:32px;border-radius:14px}
.juFileTree .folder{min-height:36px}
.juFileTree .folder>span:first-child{transition:transform .4s var(--give)}
.juFileTree [aria-expanded=true]>span:first-child{transform:rotate(-11deg) translateY(-1px)}
.juFileTree [data-open=true] .file{animation:FileTreefile .36s var(--give) backwards}
.juFileTree .file{padding-left:32px;font-size:13px}
.juFileTree .file[aria-pressed=true]{color:#2789e3;background:#399fff15}
.juFileTree .jxExpand>div{max-height:96px;overflow:auto}
@keyframes FileTreefile{from{transform:translate(-5px,-3px);opacity:0}}

.juFileTree .jxExpand>div{min-height:0;scrollbar-width:thin}
.juFileTree .jxExpand[data-open=false]>div{visibility:hidden;transition:visibility .3s}
.juFileTree .jxExpand[data-open=true]>div{animation:none}
.juFileTree .jxExpand{transition:grid-template-rows .39s cubic-bezier(.21,.91,.29,1),opacity .21s}
.juFileTree .jxExpand[data-open=true]{opacity:1}
.juFileTree .folder{gap:7px}
.juFileTree .file{gap:7px;position:relative;padding-inline:31px 14px}
.juFileTree .file:after{content:"";width:6px;height:6px;margin-left:auto;border-radius:50%;background:#399fff;scale:0;transition:scale .41s var(--give)}
.juFileTree .file[aria-pressed=true]:after{scale:1}
.juFileTree .file:hover:not(:disabled){background:#399fff10}
.juFileTree .file[aria-pressed=true]:hover:not(:disabled){background:#399fff1f}
.juFileTree .folder>span:first-child{transform-origin:30% 75%}
@media(prefers-reduced-motion:reduce){.juFileTree,.juFileTree *,.juFileTree *::before,.juFileTree *::after{animation:none!important;transition:none!important}}
` }} />
      <div className="jxFace">
        <button
          type="button"
          className="folder"
          aria-expanded={open}
          onClick={() => expand(!open)}
        >
          <JellyFolder size={21} />
          <span className="jxCut">{folder}</span>
          <small className="jxEnd">{files.length}</small>
        </button>
        <div className="jxExpand" data-open={open} aria-hidden={!open}>
          <div>
            {files.map((f, i) => {
              const Icon = /\.(tsx?|jsx?|css)$/i.test(f)
                ? JellyCode
                : /\.(svg|png|jpg)$/i.test(f)
                  ? JellyImage
                  : JellyFile;
              return (
                <button
                  type="button"
                  key={f}
                  tabIndex={open ? 0 : -1}
                  className="file"
                  style={{ animationDelay: Math.min(i, 4) * 42 + "ms" }}
                  aria-pressed={selected === f}
                  onClick={() => {
                    select(f);
                    onSelect?.(f);
                  }}
                >
                  <Icon size={17} />
                  <span className="jxCut">{f}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
