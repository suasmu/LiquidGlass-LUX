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
import {
  JellyFile,
  JellyImage,
  JellyCode,
  JellyPlus,
  JellyAttach,
} from "madeofjelly";
export function Attachments({
  initial = [],
  onChange,
}: {
  initial?: File[];
  onChange: (files: File[]) => void;
}) {
  const [files, set] = React.useState(initial),
    [open, expand] = React.useState(false);
  const input = React.useRef<HTMLInputElement>(null),
    root = React.useRef<HTMLDivElement>(null),
    trigger = React.useRef<HTMLButtonElement>(null);
  const icon = (file: File) =>
    file.type.startsWith("image/")
      ? JellyImage
      : /\.(js|tsx|css|json)$/i.test(file.name)
        ? JellyCode
        : JellyFile;
  function apply(next: File[]) {
    set(next);
    onChange(next);
    if (!next.length) {
      expand(false);
      trigger.current?.focus();
    }
  }
  React.useEffect(() => {
    const outside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) expand(false);
    };
    if (open) {
      document.addEventListener("pointerdown", outside);
      document.addEventListener("focusin", outside);
    }
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  return (
    <div className="juAttachments">
      <style dangerouslySetInnerHTML={{ __html: `
.juAttachments{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juAttachments,.juAttachments *{box-sizing:border-box}
.juAttachments button,.juAttachments input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juAttachments button,.juAttachments .jxRow{display:flex;align-items:center;gap:8px}
.juAttachments button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juAttachments button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juAttachments button:disabled{cursor:default;opacity:.56}
.juAttachments button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juAttachments .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juAttachments .jxSoft{background:var(--softFill)}
.juAttachments .jxDark{background:var(--pulp);color:var(--milk)}
.juAttachments .jxSoft:hover{background:#9393a125}
.juAttachments .jxIcon{padding:0;width:34px;flex:none}
.juAttachments .jxIn{animation:AttachmentsIn .51s both}
.juAttachments .jxEnd{margin-left:auto}
.juAttachments .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juAttachments small{font-size:12px;opacity:.66;font-weight:500}
@keyframes AttachmentsIn{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.045,.70)}36%{opacity:1;filter:none;transform:translateY(-1px) scale(.985,1.085)}65%{transform:scale(1.012,.975)}88%{transform:scale(.999,1.007)}100%{transform:none}}

.juAttachments .jxFace{padding:5px}
.juAttachments .deck{display:flex;align-items:center;padding:0 5px 0 6px}
.juAttachments .deck>span{margin-left:-7px;display:flex;transition:transform .4s var(--give);transform:rotate(var(--tilt))}
.juAttachments button:hover .deck>span{transform:translate(var(--fan),-3px) rotate(var(--tilt))}
.juAttachments .jxFace{width:188px;max-width:100%;transition:width .43s var(--give)}
.juAttachments .jxFace:has([aria-expanded=true]){width:242px}
.juAttachments .jxList{max-height:0;overflow:hidden;visibility:hidden;opacity:0;padding:0 6px;max-width:100%;font-size:13px;transition:opacity .16s,max-height .32s cubic-bezier(.22,.8,.27,1),visibility .32s}
.juAttachments .jxList[data-open=true]{visibility:visible;overflow:auto;max-height:102px;opacity:1;transition:opacity .23s .06s,max-height .36s cubic-bezier(.22,.8,.27,1)}
.juAttachments .jxList[data-open=true] .jxRow{animation:AttachmentsIn .38s backwards}
.juAttachments .jxList .jxRow:nth-child(2){animation-delay:45ms}
.juAttachments .jxList .jxRow:nth-child(3){animation-delay:90ms}
.juAttachments .jxList .jxRow{min-height:34px}
.juAttachments .jxList .jxIcon{font-size:17px}.juAttachments .jxList .jxIcon:hover{background:#ff476919;color:#ff4769}.juAttachments .jxRow>button:first-child{white-space:nowrap}
.juAttachments .jxRow>button:first-child{flex:1;justify-content:flex-start}

@media(prefers-reduced-motion:reduce){.juAttachments,.juAttachments *,.juAttachments *::before,.juAttachments *::after{animation:none!important;transition:none!important}}
` }} />
      <div
        className="jxFace"
        ref={root}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            expand(false);
            trigger.current?.focus();
          }
        }}
      >
        <input
          type="file"
          hidden
          multiple
          ref={input}
          onChange={(e) => {
            const next = Array.from(e.target.files || []);
            if (next.length) {
              apply([...files, ...next]);
              expand(true);
            }
            e.target.value = "";
          }}
        />
        <div className="jxRow">
          <button
            ref={trigger}
            type="button"
            aria-expanded={open}
            onClick={() =>
              files.length ? expand(!open) : input.current?.click()
            }
          >
            {!files.length && (
              <span className="jxIn" style={{ display: "flex" }}>
                <JellyAttach size={21} />
              </span>
            )}
            {files.length > 0 && (
              <span className="deck">
                {files.slice(0, 3).map((f, i) => {
                  const Icon = icon(f);
                  return (
                    <span
                      key={i}
                      style={
                        {
                          "--tilt": (i - 1) * 13 + "deg",
                          "--fan": (i - 1) * 5 + "px",
                        } as React.CSSProperties
                      }
                    >
                      <Icon trigger="manual" size={22} />
                    </span>
                  );
                })}
              </span>
            )}
            {files.length
              ? files.length + (files.length === 1 ? " file" : " files")
              : "Attach files"}
          </button>
          <button
            type="button"
            className="jxIcon jxSoft"
            aria-label="Add files"
            onClick={() => input.current?.click()}
          >
            <JellyPlus size={18} />
          </button>
        </div>
        <div className="jxList" data-open={open} aria-hidden={!open}>
          {files.map((f, i) => {
            const Icon = icon(f);
            return (
              <div className="jxRow" key={i + f.name}>
                <Icon size={17} />
                <span className="jxCut" title={f.name}>
                  {f.name}
                </span>
                <button
                  tabIndex={open ? 0 : -1}
                  className="jxIcon jxEnd"
                  aria-label={"Remove " + f.name}
                  type="button"
                  onClick={() => apply(files.filter((_, k) => k !== i))}
                >
                  ×
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
