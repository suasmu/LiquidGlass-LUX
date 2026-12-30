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
import { JellyEdit } from "madeofjelly";

type Props = {
  initial: string;
  onSave: (name: string) => void | Promise<void>;
};
export function InlineEdit({ initial, onSave }: Props) {
  const [name, set] = React.useState(initial),
    [draft, write] = React.useState(initial),
    [mode, change] = React.useState("idle");
  const busy = mode === "busy";
  return (
    <div className="juInlineEdit">
      <style>{`
.juInlineEdit{--surface:var(--jelly-fill,#f4f4f6);--ink:var(--jelly-ink,#1b1b20);--spring:cubic-bezier(.21,1.53,.36,1);position:relative;display:inline-flex;align-items:center;justify-content:center;max-width:100%;color:var(--ink);font:inherit;font-size:15px;font-weight:570;letter-spacing:-.025em;line-height:1.25;text-align:left}
.juInlineEdit, .juInlineEdit *{box-sizing:border-box}
.juInlineEdit button,.juInlineEdit input,.juInlineEdit select,.juInlineEdit textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;margin:0;background:none;min-width:0}
.juInlineEdit input,.juInlineEdit textarea{font-weight:450;font-size:16px}
.juInlineEdit button,.juInlineEdit .row{display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.juInlineEdit button{cursor:pointer;padding:0 15px;min-height:40px;border-radius:99px;transition:transform .4s var(--spring),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juInlineEdit button:disabled{opacity:.48;cursor:default}
.juInlineEdit button:hover:not(:disabled){background:#9595aa16}
.juInlineEdit button:active:not(:disabled){transform:scale(.94,.87);transition-duration:.1s}
.juInlineEdit :focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juInlineEdit input:focus,.juInlineEdit textarea:focus{outline:none}
.juInlineEdit .shell{max-width:100%;background:var(--surface);border-radius:24px;min-height:44px;transition:box-shadow .22s,transform .38s var(--spring)}
.juInlineEdit button.solid{color:var(--jelly-fill,#fff);background:var(--ink)}
.juInlineEdit button.solid:hover:not(:disabled){background:var(--ink);opacity:.88}
.juInlineEdit .round{width:36px;min-height:36px;padding:0;flex:none}
.juInlineEdit .pop{animation:InlineEditPop .42s var(--spring)}
.juInlineEdit .fail{color:#dd385e;font-size:13px}
.juInlineEdit [hidden]{display:none!important}
@keyframes InlineEditPop{from{opacity:0;transform:translateY(5px) scale(.89);filter:blur(3px)}}
.juInlineEdit form{width:262px;padding:4px 4px 4px 14px;gap:3px!important}.juInlineEdit input{width:0;flex:1}.juInlineEdit small{position:absolute;top:105%}.juInlineEdit button.shell span:first-child{overflow:hidden;text-overflow:ellipsis}
@media(prefers-reduced-motion:reduce){.juInlineEdit, .juInlineEdit *{transition:none!important;animation:none!important}}`}</style>
      {mode === "idle" ? (
        <button
          type="button"
          className="shell pop"
          onClick={() => {
            write(name);
            change("edit");
          }}
        >
          <span>{name}</span>
          <JellyEdit size={20} trigger="hover" />
        </button>
      ) : (
        <form
          className="row shell pop"
          onKeyDown={(e) => {
            if (e.key === "Escape" && !busy) change("idle");
          }}
          onSubmit={async (e) => {
            e.preventDefault();
            if (!draft.trim() || busy) return;
            change("busy");
            try {
              await onSave(draft.trim());
              set(draft.trim());
              change("idle");
            } catch {
              change("error");
            }
          }}
        >
          <input
            aria-label="Name"
            autoFocus
            onFocus={(e) => e.target.select()}
            value={draft}
            readOnly={busy}
            onChange={(e) => write(e.target.value)}
          />
          <button
            className="round"
            type="button"
            disabled={busy}
            aria-label="Cancel edit"
            onClick={() => change("idle")}
          >
            ×
          </button>
          <button
            className="round solid"
            disabled={!draft.trim() || busy}
            aria-label="Save name"
          >
            {busy ? "…" : "✓"}
          </button>
          {mode === "error" && (
            <small role="alert" className="fail">
              Could not save
            </small>
          )}
        </form>
      )}
    </div>
  );
}
