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
import { JellyPlay, JellyStop } from "madeofjelly";
export function Transcription({
  words,
  time,
  playing,
  onSeek,
  onToggle,
}: {
  words: { text: string; start: number }[];
  time: number;
  playing: boolean;
  onSeek: (seconds: number) => void;
  onToggle: () => void;
}) {
  const current = words.reduce(
    (last, w, i) => (time >= w.start ? i : last),
    -1,
  );

  return (
    <div className="juTranscription">
      <style dangerouslySetInnerHTML={{ __html: `
.juTranscription{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juTranscription,.juTranscription *{box-sizing:border-box}
.juTranscription button,.juTranscription input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juTranscription button,.juTranscription .jxRow{display:flex;align-items:center;gap:8px}
.juTranscription button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juTranscription button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juTranscription button:disabled{cursor:default;opacity:.56}
.juTranscription button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juTranscription .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juTranscription .jxSoft{background:var(--softFill)}
.juTranscription .jxDark{background:var(--pulp);color:var(--milk)}
.juTranscription .jxSoft:hover{background:#9393a125}
.juTranscription .jxIcon{padding:0;width:34px;flex:none}
.juTranscription .jxIn{animation:TranscriptionIn .46s both}
.juTranscription .jxEnd{margin-left:auto}
.juTranscription .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juTranscription small{font-size:12px;opacity:.66;font-weight:500}
@keyframes TranscriptionIn{0%{opacity:0;filter:blur(3px);transform:translateY(4px) scale(.87,.72)}42%{opacity:1;filter:none;transform:translateY(-1px) scale(1.025,1.06)}72%{transform:scale(1,.98)}100%{transform:none}}

.juTranscription{width:254px}
.juTranscription .jxFace{padding:12px 14px}
.juTranscription .jxRow>span:has(>svg),.juTranscription button>span:has(>svg){display:flex;align-items:center;flex:none}
.juTranscription button:hover:not(:disabled){background-color:var(--softFill)}
.juTranscription .jxRow>button{min-width:0}
.juTranscription .jxRow{min-height:28px}
.juTranscription .jxNum{font-variant-numeric:tabular-nums;white-space:nowrap;font-size:12px}
.juTranscription .jxExpand{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .36s cubic-bezier(.24,.88,.28,1),opacity .24s}
.juTranscription .jxExpand[data-open=true]{grid-template-rows:1fr;opacity:1}
.juTranscription .jxExpand>div{overflow:hidden}
.juTranscription .jxExpand[data-open=true]>div{animation:TranscriptionIn .45s}

.juTranscription .jxFace{padding:11px 13px}
.juTranscription .words{display:flex;flex-wrap:wrap;gap:1px;margin-top:5px;max-height:85px;overflow:auto}
.juTranscription .words button{min-height:26px;padding:0 5px;font-size:13px;border-radius:9px}
.juTranscription .words [aria-current=true]{background:#ff47691a;color:#ef3459;animation:Transcriptionword .36s var(--give)}
@keyframes Transcriptionword{from{transform:translateY(2px) scale(.95,.81)}}
.juTranscription .bars{display:flex;gap:3px;align-items:center;height:23px;flex:1}
.juTranscription .bars i{flex:1;border-radius:4px;background:#9999aa33;transition:background .22s,transform .25s var(--give)}
.juTranscription .bars i[data-on=true]{background:#ff4769;transform:scaleY(1.15)}

.juTranscription .jxRow{gap:10px}
.juTranscription .jxNum{min-width:30px;text-align:right}
.juTranscription .words{align-items:center;gap:2px;margin-top:7px;padding:2px 0}
.juTranscription .words button{padding:0 5px;line-height:18px}
.juTranscription .words button[aria-current=true]:hover:not(:disabled){background:#ff476926}
.juTranscription .jxIcon>span{display:flex;animation:TranscriptionIn .38s}
.juTranscription .bars i{transform-origin:center;min-width:1px}

@media(prefers-reduced-motion:reduce){.juTranscription,.juTranscription *,.juTranscription *::before,.juTranscription *::after{animation:none!important;transition:none!important}}
` }} />
      <div className="jxFace">
        <div className="jxRow">
          <button
            type="button"
            className="jxIcon jxSoft"
            aria-label={playing ? "Pause transcript" : "Play transcript"}
            onClick={onToggle}
          >
            {playing ? <JellyStop size={24} /> : <JellyPlay size={22} />}
          </button>
          <span className="bars" aria-hidden="true">
            {Array.from({ length: 22 }, (_, i) => (
              <i
                key={i}
                style={{ height: 5 + ((i * 7) % 15) }}
                data-on={
                  words.length > 0 && i / 22 < (current + 1) / words.length
                }
              />
            ))}
          </span>
          <small className="jxNum">
            {Math.floor(time / 60)}:
            {String(Math.floor(time % 60)).padStart(2, "0")}
          </small>
        </div>
        <div className="words">
          {words.map((w, i) => (
            <button
              type="button"
              key={i}
              aria-current={i === current}
              onClick={() => onSeek(w.start)}
            >
              {w.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
