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
import { JellyPrompt, JellyEdit, JellyCheck, JellySend } from "madeofjelly";
export function Question({
  title,
  choices,
  onAnswer,
}: {
  title: string;
  choices: string[];
  onAnswer: (answer: string) => void;
}) {
  const [custom, edit] = React.useState(false),
    [text, write] = React.useState(""),
    [answer, set] = React.useState("");
  function choose(v: string) {
    if (!v.trim()) return;
    set(v.trim());
    edit(false);
    onAnswer(v.trim());
  }

  return (
    <div className="juQuestion">
      <style dangerouslySetInnerHTML={{ __html: `
.juQuestion{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juQuestion,.juQuestion *{box-sizing:border-box}
.juQuestion button,.juQuestion input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juQuestion button,.juQuestion .jxRow{display:flex;align-items:center;gap:8px}
.juQuestion button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juQuestion button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juQuestion button:disabled{cursor:default;opacity:.56}
.juQuestion button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juQuestion .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juQuestion .jxSoft{background:var(--softFill)}
.juQuestion .jxDark{background:var(--pulp);color:var(--milk)}
.juQuestion .jxSoft:hover{background:#9393a125}
.juQuestion .jxIcon{padding:0;width:34px;flex:none}
.juQuestion .jxIn{animation:QuestionIn .51s both}
.juQuestion .jxEnd{margin-left:auto}
.juQuestion .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juQuestion small{font-size:12px;opacity:.66;font-weight:500}
@keyframes QuestionIn{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.045,.70)}36%{opacity:1;filter:none;transform:translateY(-1px) scale(.985,1.085)}65%{transform:scale(1.012,.975)}88%{transform:scale(.999,1.007)}100%{transform:none}}

.juQuestion .jxFace{padding:14px;width:254px;max-width:100%}
.juQuestion .options{display:flex;flex-wrap:wrap;gap:5px;margin-top:12px}
.juQuestion .options button{font-size:13px;padding:0 10px;max-width:100%;overflow-wrap:anywhere}
.juQuestion input{width:0;flex:1;padding:0 6px;outline:none}
.juQuestion form{border-radius:17px;align-items:center;background:var(--softFill)}
.juQuestion .answer{width:100%;color:#119b70;justify-content:flex-start;gap:6px}
.juQuestion .answer .jxEnd{transition:transform .4s var(--give)}
.juQuestion .answer:hover .jxEnd{transform:rotate(-12deg) scale(1.1)}
.juQuestion .answer>span:first-child{animation:QuestionIn .52s .06s backwards}

@media(prefers-reduced-motion:reduce){.juQuestion,.juQuestion *,.juQuestion *::before,.juQuestion *::after{animation:none!important;transition:none!important}}
` }} />
      <div className="jxFace">
        <div className="jxRow">
          <JellyPrompt size={21} />
          {title}
        </div>
        {answer ? (
          <div key="selected" className="options jxIn">
            <button
              type="button"
              className="answer jxSoft"
              aria-label={"Change answer: " + answer}
              onClick={() => set("")}
            >
              <JellyCheck size={18} />
              <span className="jxCut">{answer}</span>
              <span className="jxEnd" style={{ display: "flex" }}>
                <JellyEdit size={18} trigger="hover" />
              </span>
            </button>
          </div>
        ) : custom ? (
          <form
            className="options jxIn"
            onSubmit={(e) => {
              e.preventDefault();
              choose(text);
            }}
          >
            <button
              type="button"
              aria-label="Back to options"
              onClick={() => edit(false)}
            >
              <svg width="14" height="14" aria-hidden="true">
                <path
                  d="M9 3L5 7l4 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <input
              autoFocus
              aria-label="Your answer"
              placeholder="Your answer"
              value={text}
              onChange={(e) => write(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") edit(false);
              }}
            />
            <button
              type="submit"
              aria-label="Confirm answer"
              disabled={!text.trim()}
            >
              <JellySend size={20} />
            </button>
          </form>
        ) : (
          <div className="options jxIn">
            {choices.map((c) => (
              <button
                type="button"
                className="jxSoft"
                key={c}
                onClick={() => choose(c)}
              >
                {c}
              </button>
            ))}
            <button type="button" className="jxSoft" onClick={() => edit(true)}>
              Other
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
