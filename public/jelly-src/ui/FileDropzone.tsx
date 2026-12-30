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
import { JellyClose, JellyFolder } from "madeofjelly";
export function FileDropzone({
  onFiles,
}: {
  onFiles?: (files: File[]) => void;
}) {
  const [over, set] = React.useState(false),
    [files, update] = React.useState<File[]>([]);
  const input = React.useRef<HTMLInputElement>(null);
  function accept(list: FileList | null) {
    const next = Array.from(list ?? []);
    set(false);
    update(next);
    onFiles?.(next);
  }

  return (
    <div className="juFileDropzone">
      <style>{`
.juFileDropzone{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juFileDropzone,.juFileDropzone *{box-sizing:border-box}
.juFileDropzone :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juFileDropzone button,.juFileDropzone .jr{display:flex;gap:7px;align-items:center}
.juFileDropzone button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juFileDropzone button:hover{background-color:var(--fog)}
.juFileDropzone button:active{scale:.91 .85;transition-duration:.09s}
.juFileDropzone button:disabled{opacity:.45;cursor:default}
.juFileDropzone :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juFileDropzone .roundJ{flex:none;width:36px;height:36px;padding:0}
.juFileDropzone .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juFileDropzone .softJ{background:var(--fog)}
.juFileDropzone .mutedJ{opacity:.63;font-size:12px}
.juFileDropzone .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juFileDropzone.stackJ{flex-direction:column;align-items:stretch}
.juFileDropzone .popJ{animation:FileDropzonepop .46s both}
@keyframes FileDropzonepop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juFileDropzone{padding:7px}.juFileDropzone .dropzone{padding:22px 8px;flex-direction:column;width:100%;border:2px dashed #9494ac47;border-radius:19px}.juFileDropzone .dropzone>*{pointer-events:none;transition:transform .4s var(--give);max-width:100%;overflow-wrap:anywhere}.juFileDropzone .dropzone:is(:hover,[data-over=true])>:first-child{transform:translateY(-4px) rotate(-9deg) scale(1.16)}.juFileDropzone [data-over=true]{background:#22ca911a;border-color:#22ca91}.juFileDropzone .clear{position:absolute;top:10px;right:10px}
.juFileDropzone button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juFileDropzone button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juFileDropzone button:disabled{scale:1}
.juFileDropzone button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juFileDropzone button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juFileDropzone .jr>svg,.juFileDropzone button>svg{flex-shrink:0}
.juFileDropzone .dropzone{gap:10px;transition:background .25s,border-color .25s,scale .44s var(--give)}.juFileDropzone .dropzone:active>:first-child{transform:scale(1.08,.8)}.juFileDropzone .clear{right:14px;top:14px;background:var(--paperJ)}.juFileDropzone .clear:hover{background:#ffe8ec}
@media(prefers-reduced-motion:reduce){.juFileDropzone,.juFileDropzone *,.juFileDropzone *::after,.juFileDropzone *::before{transition:none!important;animation:none!important}}`}</style>
      <input
        hidden
        type="file"
        multiple
        ref={input}
        onChange={(e) => {
          if (e.target.files?.length) accept(e.target.files);
          e.target.value = "";
        }}
      />
      <button
        type="button"
        className="dropzone"
        data-over={over}
        onClick={() => input.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          if (Array.from(e.dataTransfer.types).includes("Files")) set(true);
        }}
        onDragLeave={() => set(false)}
        onDrop={(e) => {
          e.preventDefault();
          set(false);
          if (e.dataTransfer.files.length) accept(e.dataTransfer.files);
        }}
      >
        <JellyFolder size={36} />
        <span key={String(over) + files.length} className="popJ">
          {over
            ? "Release to add"
            : files.length > 1
              ? files.length + " files"
              : (files[0]?.name ?? "Drop files here")}
        </span>
      </button>
      {!!files.length && (
        <button
          type="button"
          aria-label="Clear files"
          className="clear roundJ"
          onClick={() => accept(null)}
        >
          <JellyClose size={16} />
        </button>
      )}
    </div>
  );
}
