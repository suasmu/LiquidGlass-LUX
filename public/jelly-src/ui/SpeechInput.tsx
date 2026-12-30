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
import { JellyMic, JellyStop, JellyRetry } from "madeofjelly";
export function SpeechInput({
  listen,
  onText,
}: {
  listen: (signal: AbortSignal) => Promise<string>;
  onText: (text: string) => void;
}) {
  const [phase, set] = React.useState("idle"),
    [text, write] = React.useState("");
  const active = React.useRef<AbortController | null>(null);
  React.useEffect(
    () => () => {
      active.current?.abort();
    },
    [],
  );
  async function start() {
    if (active.current) {
      active.current.abort();
      active.current = null;
      set("idle");
      return;
    }
    const job = new AbortController();
    active.current = job;
    set("listening");
    try {
      const result = await listen(job.signal);
      if (!job.signal.aborted) {
        write(result);
        set(result ? "done" : "idle");
        if (result) onText(result);
      }
    } catch {
      if (!job.signal.aborted) set("error");
    } finally {
      if (active.current === job) active.current = null;
    }
  }

  return (
    <div className="juSpeechInput">
      <style dangerouslySetInnerHTML={{ __html: `
.juSpeechInput{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juSpeechInput,.juSpeechInput *{box-sizing:border-box}
.juSpeechInput button,.juSpeechInput input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juSpeechInput button,.juSpeechInput .jxRow{display:flex;align-items:center;gap:8px}
.juSpeechInput button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juSpeechInput button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juSpeechInput button:disabled{cursor:default;opacity:.56}
.juSpeechInput button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juSpeechInput .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juSpeechInput .jxSoft{background:var(--softFill)}
.juSpeechInput .jxDark{background:var(--pulp);color:var(--milk)}
.juSpeechInput .jxSoft:hover{background:#9393a125}
.juSpeechInput .jxIcon{padding:0;width:34px;flex:none}
.juSpeechInput .jxIn{animation:SpeechInputIn .51s both}
.juSpeechInput .jxEnd{margin-left:auto}
.juSpeechInput .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juSpeechInput small{font-size:12px;opacity:.66;font-weight:500}
@keyframes SpeechInputIn{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.045,.70)}36%{opacity:1;filter:none;transform:translateY(-1px) scale(.985,1.085)}65%{transform:scale(1.012,.975)}88%{transform:scale(.999,1.007)}100%{transform:none}}

.juSpeechInput .jxFace{padding:6px 16px 6px 13px;min-height:44px;min-width:100px;max-width:100%;transition:background .25s,scale .42s var(--give)}
.juSpeechInput .jxFace{transition:min-width .38s var(--give),scale .4s var(--give)}.juSpeechInput .jxFace[data-phase=listening]{min-width:120px;padding:6px 9px 6px 15px}.juSpeechInput .wave{display:flex;align-items:center;gap:3px;height:25px}
.juSpeechInput .speechContent{display:flex;align-items:center;justify-content:center;min-width:0;gap:7px;line-height:20px}
.juSpeechInput [data-phase=listening] .speechContent{gap:9px}
.juSpeechInput .jxFace[data-phase=done]{padding-inline:16px 13px}
.juSpeechInput .speechContent>span:last-child{transition:scale .38s var(--give)}
.juSpeechInput [data-phase=listening]:hover .speechContent>span:last-child{scale:1.08}
.juSpeechInput i{display:block;background:#ff4769;width:4px;border-radius:4px;animation:SpeechInputpulse .42s ease-in-out alternate infinite}
@keyframes SpeechInputpulse{from{transform:scaleY(.24)}to{transform:scaleY(1)}}

@media(prefers-reduced-motion:reduce){.juSpeechInput,.juSpeechInput *,.juSpeechInput *::before,.juSpeechInput *::after{animation:none!important;transition:none!important}}
` }} />
      <button
        type="button"
        className="jxFace"
        data-phase={phase}
        aria-live="polite"
        aria-label={phase === "listening" ? "Stop listening" : undefined}
        onClick={start}
      >
        <span key={phase} className="speechContent jxIn">
          {phase === "listening" ? (
            <>
              <span className="wave">
                {[9, 18, 13, 23, 17, 22, 12, 16, 9].map((h, i) => (
                  <i
                    key={i}
                    style={{
                      height: h,
                      animationDelay: -i * 0.14 + "s",
                      animationDuration: 350 + (i % 3) * 80 + "ms",
                    }}
                  />
                ))}
              </span>
              <JellyStop size={29} trigger="manual" />
            </>
          ) : phase === "done" ? (
            <>
              <span className="jxCut">{text}</span>
              <JellyRetry size={20} />
            </>
          ) : (
            <>
              <JellyMic size={23} trigger="hover" />
              <span>{phase === "error" ? "Try again" : "Speak"}</span>
            </>
          )}
        </span>
      </button>
    </div>
  );
}
