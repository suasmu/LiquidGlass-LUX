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
import { JellyEdit, JellyReply, JellyUndo } from "madeofjelly";
export function AIRewriteToolbar({
  initial = "We’re ready to launch.",
  rewrite,
}: {
  initial?: string;
  rewrite?: (text: string, mode: string) => Promise<string>;
}) {
  const [text, set] = React.useState(initial),
    [busy, wait] = React.useState(false),
    [error, fail] = React.useState(false);
  async function run(i: number, mode: string) {
    wait(true);
    fail(false);
    try {
      set(
        rewrite ? await rewrite(text, mode) : ["Ready.", "Let’s ship it!"][i],
      );
    } catch {
      fail(true);
    } finally {
      wait(false);
    }
  }

  return (
    <div className="juAIRewriteToolbar stackJ">
      <style>{`
.juAIRewriteToolbar{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juAIRewriteToolbar,.juAIRewriteToolbar *{box-sizing:border-box}
.juAIRewriteToolbar :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juAIRewriteToolbar button,.juAIRewriteToolbar .jr{display:flex;gap:7px;align-items:center}
.juAIRewriteToolbar button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juAIRewriteToolbar button:hover{background-color:var(--fog)}
.juAIRewriteToolbar button:active{scale:.91 .85;transition-duration:.09s}
.juAIRewriteToolbar button:disabled{opacity:.45;cursor:default}
.juAIRewriteToolbar :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juAIRewriteToolbar .roundJ{flex:none;width:36px;height:36px;padding:0}
.juAIRewriteToolbar .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juAIRewriteToolbar .softJ{background:var(--fog)}
.juAIRewriteToolbar .mutedJ{opacity:.63;font-size:12px}
.juAIRewriteToolbar .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juAIRewriteToolbar.stackJ{flex-direction:column;align-items:stretch}
.juAIRewriteToolbar .popJ{animation:AIRewriteToolbarpop .46s both}
@keyframes AIRewriteToolbarpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}

.juAIRewriteToolbar{padding:14px 12px 12px;container-type:inline-size}
.juAIRewriteToolbar .popJ{padding:4px 5px;min-height:30px;overflow-wrap:anywhere}
.juAIRewriteToolbar .jr{gap:6px}
.juAIRewriteToolbar button{gap:6px;font-size:13px;white-space:nowrap;min-height:36px}
.juAIRewriteToolbar .softJ{padding:0 13px 0 10px}
.juAIRewriteToolbar .softJ:hover{background:color-mix(in srgb,var(--inkJ) 10%,transparent)}
.juAIRewriteToolbar button.roundJ{padding:0;margin-left:auto}
@container(max-width:230px){.juAIRewriteToolbar .softJ{padding-inline:7px 9px;gap:4px}}
@container(max-width:208px){.juAIRewriteToolbar .jr{flex-wrap:wrap}.juAIRewriteToolbar button.roundJ{margin-left:0}}

@media(prefers-reduced-motion:reduce){.juAIRewriteToolbar,.juAIRewriteToolbar *,.juAIRewriteToolbar *::after,.juAIRewriteToolbar *::before{transition:none!important;animation:none!important}}`}</style>
      <div key={text} className="popJ" aria-live="polite">
        {busy ? "Rewriting…" : error ? "Couldn’t rewrite. Try again." : text}
      </div>
      <div className="jr">
        {["Shorter", "Casual"].map((x, i) => (
          <button
            type="button"
            className="softJ"
            key={x}
            disabled={busy}
            onClick={() => run(i, x)}
          >
            {i ? <JellyReply size={18} /> : <JellyEdit size={18} />}
            {x}
          </button>
        ))}
        <button
          type="button"
          disabled={busy || (text === initial && !error)}
          className="roundJ"
          aria-label="Reset"
          onClick={() => {
            set(initial);
            fail(false);
          }}
        >
          <JellyUndo size={18} />
        </button>
      </div>
    </div>
  );
}
