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
import { JellyCode, JellyEye, JellyFile } from "madeofjelly";
export function Artifact({
  name,
  source,
  children,
}: {
  name: string;
  source: string;
  children: React.ReactNode;
}) {
  const [code, view] = React.useState(false);

  return (
    <div className="juArtifact">
      <style dangerouslySetInnerHTML={{ __html: `
.juArtifact{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juArtifact,.juArtifact *{box-sizing:border-box}
.juArtifact button,.juArtifact input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juArtifact button,.juArtifact .jxRow{display:flex;align-items:center;gap:8px}
.juArtifact button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juArtifact button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juArtifact button:disabled{cursor:default;opacity:.56}
.juArtifact button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juArtifact .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juArtifact .jxSoft{background:var(--softFill)}
.juArtifact .jxDark{background:var(--pulp);color:var(--milk)}
.juArtifact .jxSoft:hover{background:#9393a125}
.juArtifact .jxIcon{padding:0;width:34px;flex:none}
.juArtifact .jxIn{animation:ArtifactIn .46s both}
.juArtifact .jxEnd{margin-left:auto}
.juArtifact .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juArtifact small{font-size:12px;opacity:.66;font-weight:500}
@keyframes ArtifactIn{0%{opacity:0;filter:blur(3px);transform:translateY(4px) scale(.87,.72)}42%{opacity:1;filter:none;transform:translateY(-1px) scale(1.025,1.06)}72%{transform:scale(1,.98)}100%{transform:none}}

.juArtifact{width:254px}
.juArtifact .jxFace{padding:12px 14px}
.juArtifact .jxRow>span:has(>svg),.juArtifact button>span:has(>svg){display:flex;align-items:center;flex:none}
.juArtifact button:hover:not(:disabled){background-color:var(--softFill)}
.juArtifact .jxRow>button{min-width:0}
.juArtifact .jxRow{min-height:28px}
.juArtifact .jxNum{font-variant-numeric:tabular-nums;white-space:nowrap;font-size:12px}
.juArtifact .jxExpand{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .36s cubic-bezier(.24,.88,.28,1),opacity .24s}
.juArtifact .jxExpand[data-open=true]{grid-template-rows:1fr;opacity:1}
.juArtifact .jxExpand>div{overflow:hidden}
.juArtifact .jxExpand[data-open=true]>div{animation:ArtifactIn .45s}

.juArtifact .jxFace{padding:6px}
.juArtifact .jxRow{padding-left:9px}
.juArtifact .sheet{display:grid;place-items:center;background:var(--softFill);border-radius:17px;height:76px;margin-top:5px;perspective:400px}
.juArtifact .paper{max-width:100%;max-height:100%;overflow:auto;animation:Artifactflip .42s var(--give);padding:7px 10px}
.juArtifact pre{font:12px/1.5 ui-monospace,monospace;text-align:left;margin:0;white-space:pre-wrap;overflow-wrap:anywhere}
@keyframes Artifactflip{from{transform:rotateX(-37deg) scale(.86);opacity:0;filter:blur(3px)}}

.juArtifact .jxRow{gap:7px}
.juArtifact .jxRow button>span{animation:ArtifactIn .42s both;display:flex}
.juArtifact .sheet{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr)}
.juArtifact .paper{min-width:0;line-height:1.4;transform-origin:50% 55%}
.juArtifact .paper[data-code=true]{animation-name:ArtifactReveal}
@keyframes ArtifactReveal{from{opacity:0;filter:blur(3px);transform:translateY(5px) rotateX(24deg) scale(.88)}}

@media(prefers-reduced-motion:reduce){.juArtifact,.juArtifact *,.juArtifact *::before,.juArtifact *::after{animation:none!important;transition:none!important}}
` }} />
      <div className="jxFace">
        <div className="jxRow">
          <JellyFile size={20} />
          <span className="jxCut">{name}</span>
          <button
            type="button"
            className="jxIcon jxEnd"
            aria-label={code ? "Show preview" : "Show code"}
            onClick={() => view(!code)}
          >
            {code ? <JellyEye size={20} /> : <JellyCode size={20} />}
          </button>
        </div>
        <div className="sheet">
          <div className="paper" data-code={code} key={String(code)}>
            {code ? <pre>{source}</pre> : children}
          </div>
        </div>
      </div>
    </div>
  );
}
