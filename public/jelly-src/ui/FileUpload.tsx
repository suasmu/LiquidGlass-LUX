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
import { JellyUpload } from "madeofjelly";

type Props = { onUpload: (file: File) => Promise<void>; maxBytes?: number };
export function FileUpload({ onUpload, maxBytes = 10000000 }: Props) {
  const [state, set] = React.useState("Choose a file"),
    [hover, over] = React.useState(false);
  const input = React.useRef<HTMLInputElement>(null),
    pending = React.useRef(false);
  async function upload(f?: File) {
    if (!f || pending.current) return;
    if (f.size > maxBytes) {
      set("File too large");
      return;
    }
    pending.current = true;
    set("Uploading…");
    try {
      await onUpload(f);
      set(f.name);
    } catch {
      set("Upload failed. Retry");
    } finally {
      pending.current = false;
    }
  }
  return (
    <div className="juFileUpload">
      <style dangerouslySetInnerHTML={{ __html: `
.juFileUpload{--surface:var(--jelly-fill,#f4f4f6);--ink:var(--jelly-ink,#1b1b20);--spring:cubic-bezier(.21,1.53,.36,1);position:relative;display:inline-flex;align-items:center;justify-content:center;max-width:100%;color:var(--ink);font:inherit;font-size:15px;font-weight:570;letter-spacing:-.025em;line-height:1.25;text-align:left}
.juFileUpload, .juFileUpload *{box-sizing:border-box}
.juFileUpload button,.juFileUpload input,.juFileUpload select,.juFileUpload textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;margin:0;background:none;min-width:0}
.juFileUpload input,.juFileUpload textarea{font-weight:450;font-size:16px}
.juFileUpload button,.juFileUpload .row{display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.juFileUpload button{cursor:pointer;padding:0 15px;min-height:40px;border-radius:99px;transition:transform .4s var(--spring),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juFileUpload button:disabled{opacity:.48;cursor:default}
.juFileUpload button:hover:not(:disabled){background:#9595aa16}
.juFileUpload button:active:not(:disabled){transform:scale(.94,.87);transition-duration:.1s}
.juFileUpload :focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juFileUpload input:focus,.juFileUpload textarea:focus{outline:none}
.juFileUpload .shell{max-width:100%;background:var(--surface);border-radius:24px;min-height:44px;transition:box-shadow .22s,transform .38s var(--spring)}
.juFileUpload .pop{animation:FileUploadPop .42s var(--spring)}
.juFileUpload [hidden]{display:none!important}
@keyframes FileUploadPop{from{opacity:0;transform:translateY(5px) scale(.89);filter:blur(3px)}}
.juFileUpload button.shell{flex-direction:column;min-height:91px;width:218px;border:1.5px dashed #9c95af77;border-radius:21px}
.juFileUpload button.shell>*{pointer-events:none;max-width:100%;overflow:visible}.juFileUpload button.shell>[role=status]{overflow:hidden;text-overflow:ellipsis}
.juFileUpload button.shell[data-over=true]{border-color:#9367ff;transform:scale(1.05);background:#9367ff16}
@media(prefers-reduced-motion:reduce){.juFileUpload, .juFileUpload *{transition:none!important;animation:none!important}}` }} />
      <input
        type="file"
        hidden
        ref={input}
        onChange={(e) => {
          upload(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      <button
        className="shell"
        type="button"
        data-over={hover}
        onClick={() => input.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          over(true);
        }}
        onDragLeave={() => over(false)}
        onDrop={(e) => {
          e.preventDefault();
          over(false);
          upload(e.dataTransfer.files[0]);
        }}
      >
        <JellyUpload size={26} trigger="hover" />
        <span role="status" className="pop" key={state}>
          {hover ? "Drop here" : state}
        </span>
      </button>
    </div>
  );
}
