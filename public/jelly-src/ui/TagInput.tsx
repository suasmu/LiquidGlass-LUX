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
import { JellyClose } from "madeofjelly";
export function TagInput({
  initial = ["Design"],
  onChange,
}: {
  initial?: string[];
  onChange?: (tags: string[]) => void;
}) {
  const [tags, set] = React.useState(() =>
      Array.from(new Set(initial.map((t) => t.trim()).filter(Boolean))),
    ),
    [text, edit] = React.useState("");
  function emit(next: string[]) {
    set(next);
    onChange?.(next);
  }
  function add() {
    let x = text.trim();
    if (x && !tags.includes(x)) emit([...tags, x]);
    edit("");
  }

  return (
    <div className="juTagInput">
      <style>{`
.juTagInput{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juTagInput,.juTagInput *{box-sizing:border-box}
.juTagInput :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juTagInput button,.juTagInput .jr{display:flex;gap:7px;align-items:center}
.juTagInput button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juTagInput button:hover{background-color:var(--fog)}
.juTagInput button:active{scale:.91 .85;transition-duration:.09s}
.juTagInput button:disabled{opacity:.45;cursor:default}
.juTagInput :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juTagInput .roundJ{flex:none;width:36px;height:36px;padding:0}
.juTagInput .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juTagInput .softJ{background:var(--fog)}
.juTagInput .mutedJ{opacity:.63;font-size:12px}
.juTagInput .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juTagInput.stackJ{flex-direction:column;align-items:stretch}
.juTagInput .popJ{animation:TagInputpop .46s both}
@keyframes TagInputpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juTagInput{padding:9px;flex-wrap:wrap;max-height:162px;overflow:auto}.juTagInput input{flex:1 1 68px;padding-left:5px;min-height:34px}.juTagInput button{background:#977aff21;color:#9067ed;max-width:100%;font-size:13px;min-height:32px}
.juTagInput button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juTagInput button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juTagInput button:disabled{scale:1}
.juTagInput button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juTagInput button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juTagInput .jr>svg,.juTagInput button>svg{flex-shrink:0}
.juTagInput{gap:6px}.juTagInput button{gap:5px;padding:0 8px 0 11px}.juTagInput button:hover{background:#ff47691c;color:#f64365}.juTagInput button>*:last-child{transition:rotate .36s var(--give)}.juTagInput button:hover>*:last-child{rotate:90deg}
@media(prefers-reduced-motion:reduce){.juTagInput,.juTagInput *,.juTagInput *::after,.juTagInput *::before{transition:none!important;animation:none!important}}`}</style>
      {tags.map((x) => (
        <button
          type="button"
          aria-label={"Remove " + x}
          className="popJ"
          key={x}
          onClick={() => emit(tags.filter((t) => t !== x))}
        >
          <span className="growJ">{x}</span>
          <JellyClose size={13} color="#977AFF" />
        </button>
      ))}
      <input
        aria-label="Add tag"
        placeholder="Add tag…"
        value={text}
        onChange={(e) => edit(e.target.value)}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing || e.keyCode === 229) return;
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            add();
          } else if (tags.length && !text && e.key === "Backspace")
            emit(tags.slice(0, -1));
        }}
      />
    </div>
  );
}
