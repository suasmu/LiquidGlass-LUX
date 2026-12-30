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
import { JellySend, JellyCheck, JellyEdit } from "madeofjelly";
export function Suggestion({
  suggestions,
  onSend,
}: {
  suggestions: string[];
  onSend: (text: string) => Promise<void>;
}) {
  const [text, set] = React.useState(""),
    [phase, update] = React.useState("idle"),
    [origin, from] = React.useState(0);
  const field = React.useRef<HTMLInputElement>(null);
  async function send() {
    if (!text.trim() || phase === "busy") return;
    update("busy");
    try {
      await onSend(text.trim());
      update("sent");
      set("");
    } catch {
      update("error");
    }
  }

  return (
    <div className="juSuggestion">
      <style>{`
.juSuggestion{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juSuggestion,.juSuggestion *{box-sizing:border-box}
.juSuggestion button,.juSuggestion input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juSuggestion button,.juSuggestion .jxRow{display:flex;align-items:center;gap:8px}
.juSuggestion button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juSuggestion button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juSuggestion button:disabled{cursor:default;opacity:.56}
.juSuggestion button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juSuggestion .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juSuggestion .jxSoft{background:var(--softFill)}
.juSuggestion .jxDark{background:var(--pulp);color:var(--milk)}
.juSuggestion .jxSoft:hover{background:#9393a125}
.juSuggestion .jxIcon{padding:0;width:34px;flex:none}
.juSuggestion .jxIn{animation:SuggestionIn .51s both}
.juSuggestion .jxEnd{margin-left:auto}
.juSuggestion .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juSuggestion small{font-size:12px;opacity:.66;font-weight:500}
@keyframes SuggestionIn{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.045,.70)}36%{opacity:1;filter:none;transform:translateY(-1px) scale(.985,1.085)}65%{transform:scale(1.012,.975)}88%{transform:scale(.999,1.007)}100%{transform:none}}

.juSuggestion{width:260px}
.juSuggestion .chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:9px}
.juSuggestion .chips button{font-size:12px;min-height:30px;background:var(--milk);padding:0 10px;box-shadow:0 1px 4px #16162a0a;overflow-wrap:anywhere}
.juSuggestion .chips button:hover{color:#2587e9;background:#399fff19}
.juSuggestion .chips button[aria-pressed=true]{background:#399fff1b;color:#2383dd}
.juSuggestion form{padding:5px 6px 5px 14px}
.juSuggestion .sentRow{width:100%;padding:0;gap:7px;justify-content:flex-start}
.juSuggestion .sentRow .jxEnd{display:grid;place-items:center;height:34px;border-radius:50%;transition:background .2s,scale .36s var(--give)}
.juSuggestion .sentRow:hover .jxEnd{background:var(--softFill);scale:1.06}
.juSuggestion input{flex:1;width:0;outline:none}
.juSuggestion .fly{animation:Suggestionfly .43s var(--give)}
@keyframes Suggestionfly{from{transform:translate(var(--start),-26px) scale(.78);opacity:0;filter:blur(3px)}}

@media(prefers-reduced-motion:reduce){.juSuggestion,.juSuggestion *,.juSuggestion *::before,.juSuggestion *::after{animation:none!important;transition:none!important}}
`}</style>
      <div className="chips">
        {suggestions.map((str, i) => (
          <button
            type="button"
            disabled={phase === "busy"}
            key={str}
            aria-pressed={text === str}
            onClick={() => {
              set(str);
              update("idle");
              from(i + 1);
              requestAnimationFrame(() => field.current?.focus());
            }}
          >
            {str}
          </button>
        ))}
      </div>
      <form
        className="jxRow jxFace"
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        {phase === "sent" ? (
          <button
            className="sentRow jxIn"
            type="button"
            onClick={() => {
              update("idle");
              requestAnimationFrame(() => field.current?.focus());
            }}
          >
            <JellyCheck size={19} />
            Sent
            <span className="jxEnd jxIcon">
              <JellyEdit size={20} trigger="hover" />
            </span>
          </button>
        ) : (
          <>
            <input
              key={origin}
              className={origin ? "fly" : ""}
              style={
                { "--start": (origin - 1) * 40 + "px" } as React.CSSProperties
              }
              aria-label="Prompt"
              ref={field}
              value={text}
              placeholder="Ask anything"
              disabled={phase === "busy"}
              onChange={(e) => set(e.target.value)}
            />
            <button
              className="jxIcon"
              aria-label="Send prompt"
              type="submit"
              disabled={!text.trim() || phase === "busy"}
            >
              <JellySend size={24} />
            </button>
          </>
        )}
      </form>
      {phase === "error" && (
        <small role="alert">Couldn’t send. Try again.</small>
      )}
    </div>
  );
}
