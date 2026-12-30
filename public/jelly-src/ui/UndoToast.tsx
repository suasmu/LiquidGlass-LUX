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
import { JellyArchive, JellyFile, JellyUndo } from "madeofjelly";
export function UndoToast({
  label = "Design brief",
  onChange,
}: {
  label?: string;
  onChange?: (archived: boolean) => void;
}) {
  const [out, set] = React.useState(false);

  return (
    <div className="juUndoToast">
      <style>{`
.juUndoToast{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juUndoToast,.juUndoToast *{box-sizing:border-box}
.juUndoToast :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juUndoToast button,.juUndoToast .jr{display:flex;gap:7px;align-items:center}
.juUndoToast button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juUndoToast button:hover{background-color:var(--fog)}
.juUndoToast button:active{scale:.91 .85;transition-duration:.09s}
.juUndoToast button:disabled{opacity:.45;cursor:default}
.juUndoToast :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juUndoToast .roundJ{flex:none;width:36px;height:36px;padding:0}
.juUndoToast .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juUndoToast .softJ{background:var(--fog)}
.juUndoToast .mutedJ{opacity:.63;font-size:12px}
.juUndoToast .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juUndoToast.stackJ{flex-direction:column;align-items:stretch}
.juUndoToast .popJ{animation:UndoToastpop .46s both}
@keyframes UndoToastpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juUndoToast{padding:9px 9px 9px 15px}.juUndoToast>div{width:100%}.juUndoToast .popJ>span:first-child{animation:UndoToastfly .5s var(--give)}@keyframes UndoToastfly{from{transform:translate(65px,12px) rotate(45deg) scale(.25)}}
.juUndoToast button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juUndoToast button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juUndoToast button:disabled{scale:1}
.juUndoToast button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juUndoToast button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juUndoToast .jr>svg,.juUndoToast button>svg{flex-shrink:0}

.juUndoToast button{width:85px;padding-inline:6px}
.juUndoToast .fileJ{display:grid}
.juUndoToast .fileJ[data-out=true]{animation:archiveIn .55s both}
.juUndoToast .fileJ[data-out=false]{animation:archiveBack .52s both}
@keyframes archiveIn{0%{transform:translateY(-9px) scale(.65,1.25)}44%{transform:translateY(2px) scale(1.17,.71)}72%{transform:scale(.94,1.09)}}
@keyframes archiveBack{0%{transform:translateY(5px) scale(.7,.32)}48%{transform:translateY(-6px) rotate(-14deg) scale(1.13)}75%{transform:translateY(1px) rotate(5deg)}}

@media(prefers-reduced-motion:reduce){.juUndoToast,.juUndoToast *,.juUndoToast *::after,.juUndoToast *::before{transition:none!important;animation:none!important}}`}</style>
      <div className="jr" role="status">
        <span className="fileJ" data-out={out}>
          {out ? <JellyArchive size={22} /> : <JellyFile size={22} />}
        </span>
        <span key={String(out)} className="growJ popJ">
          {out ? "Archived" : label}
        </span>
        <button
          type="button"
          className="softJ"
          onClick={() => {
            set(!out);
            onChange?.(!out);
          }}
        >
          {out ? (
            <>
              <JellyUndo size={18} />
              Undo
            </>
          ) : (
            "Archive"
          )}
        </button>
      </div>
    </div>
  );
}
