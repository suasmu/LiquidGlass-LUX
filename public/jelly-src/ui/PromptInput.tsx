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
import { JellySend, JellyStop } from "madeofjelly";

type Props = {
  onSend: (prompt: string, signal: AbortSignal) => Promise<void>;
  placeholder?: string;
};
export function PromptInput({ onSend, placeholder = "Ask anything" }: Props) {
  const [value, set] = React.useState(""),
    [state, phase] = React.useState("idle");
  const ref = React.useRef<AbortController | null>(null);
  React.useEffect(() => () => ref.current?.abort(), []);
  const busy = state === "busy";
  async function send() {
    if (ref.current) {
      ref.current.abort();
      ref.current = null;
      phase("idle");
      return;
    }
    if (!value.trim()) return;
    const a = new AbortController();
    ref.current = a;
    phase("busy");
    try {
      await onSend(value.trim(), a.signal);
      if (!a.signal.aborted) {
        set("");
        phase("idle");
      }
    } catch {
      if (!a.signal.aborted) phase("error");
    } finally {
      if (ref.current === a) ref.current = null;
    }
  }
  return (
    <div className="juPromptInput">
      <style>{`
.juPromptInput{--surface:var(--jelly-fill,#f4f4f6);--ink:var(--jelly-ink,#1b1b20);--spring:cubic-bezier(.21,1.53,.36,1);position:relative;display:inline-flex;align-items:center;justify-content:center;max-width:100%;color:var(--ink);font:inherit;font-size:15px;font-weight:570;letter-spacing:-.025em;line-height:1.25;text-align:left}
.juPromptInput, .juPromptInput *{box-sizing:border-box}
.juPromptInput button,.juPromptInput input,.juPromptInput select,.juPromptInput textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;margin:0;background:none;min-width:0}
.juPromptInput input,.juPromptInput textarea{font-weight:450;font-size:16px}
.juPromptInput button,.juPromptInput .row{display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.juPromptInput button{cursor:pointer;padding:0 15px;min-height:40px;border-radius:99px;transition:transform .4s var(--spring),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juPromptInput button:disabled{opacity:.48;cursor:default}
.juPromptInput button:hover:not(:disabled){background:#9595aa16}
.juPromptInput button:active:not(:disabled){transform:scale(.94,.87);transition-duration:.1s}
.juPromptInput :focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juPromptInput input:focus,.juPromptInput textarea:focus{outline:none}
.juPromptInput .shell{max-width:100%;background:var(--surface);border-radius:24px;min-height:44px;transition:box-shadow .22s,transform .38s var(--spring)}
.juPromptInput button.solid{color:var(--jelly-fill,#fff);background:var(--ink)}
.juPromptInput button.solid:hover:not(:disabled){background:var(--ink);opacity:.88}
.juPromptInput .round{width:40px;min-height:40px;padding:0;flex:none}
.juPromptInput .muted{opacity:.64;font-size:13px}
.juPromptInput .fail{color:#dd385e;font-size:13px}
.juPromptInput [hidden]{display:none!important}
@keyframes PromptInputPop{from{opacity:0;transform:translateY(5px) scale(.89);filter:blur(3px)}}
 .juPromptInput .shell{display:flex;align-items:center;width:292px;gap:9px;padding:4px 5px 4px 13px}
.juPromptInput .shell input{flex:1;width:0;padding:0;line-height:1.3}
.juPromptInput .buddy{flex:none;overflow:visible;transform-origin:50% 80%;transition:transform .42s var(--spring)}
.juPromptInput .shell:focus-within .buddy{transform:rotate(-9deg) scale(1.1)}
.juPromptInput .shell .round{background:transparent;opacity:1}
.juPromptInput .shell .round:disabled{opacity:.48}
.juPromptInput .buddy path+path{transform-origin:20px 20px;transition:transform .26s var(--spring)}
.juPromptInput .shell:focus-within .buddy path+path{transform:translateX(3px)}
.juPromptInput [aria-busy=true] .buddy{animation:PromptBob .72s ease-in-out alternate infinite}
.juPromptInput .fail{position:absolute;top:110%;left:15px}
@keyframes PromptBob{from{transform:translateY(2px) scale(1.06,.85)}to{transform:translateY(-3px) rotate(9deg)}}
@media(prefers-reduced-motion:reduce){.juPromptInput, .juPromptInput *{transition:none!important;animation:none!important}}`}</style>
      <div className="shell" aria-busy={busy}>
        <svg
          aria-hidden="true"
          className="buddy"
          width="23"
          height="23"
          viewBox="0 0 40 40"
        >
          <path
            fill="#ff4769"
            d="M3 25C4 11 9 5 20 5S36 12 37 25C38 34 31 37 26 33Q24 31 22 34Q19 37 15 34Q13 31 10 33C4 36 1 31 3 25Z"
          />
          <path
            stroke="#441732"
            strokeWidth="3.5"
            strokeLinecap="round"
            d="M15 18v3m10-3v3"
          />
        </svg>
        <input
          type="text"
          aria-label={placeholder}
          value={value}
          readOnly={busy}
          placeholder={placeholder}
          onChange={(e) => set(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing) {
              e.preventDefault();
              if (!busy) send();
            }
          }}
        />
        {state === "error" && (
          <span role="alert" className="fail">
            Try again
          </span>
        )}
        <button
          type="button"
          className="round"
          aria-label={busy ? "Stop" : "Send"}
          disabled={!busy && !value.trim()}
          onClick={send}
        >
          {busy ? <JellyStop size={27} /> : <JellySend size={27} />}
        </button>
      </div>
    </div>
  );
}
