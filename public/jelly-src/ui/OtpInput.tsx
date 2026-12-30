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
import { JellyCheck, JellyRetry } from "madeofjelly";
export function OtpInput({
  onVerify,
}: {
  onVerify: (code: string) => Promise<boolean>;
}) {
  const [value, set] = React.useState(""),
    [phase, update] = React.useState("idle"),
    input = React.useRef<HTMLInputElement>(null);
  async function fill(raw: string) {
    if (phase === "busy" || phase === "done") return;
    const code = raw.replace(/\D/g, "").slice(0, 6);
    set(code);
    update("idle");
    if (code.length !== 6) return;
    update("busy");
    try {
      if (await onVerify(code)) {
        update("done");
        set("");
        return;
      }
    } catch {}
    update("error");
    set("");
    requestAnimationFrame(() => input.current?.focus());
  }

  return (
    <div className="juOtpInput">
      <style dangerouslySetInnerHTML={{ __html: `
.juOtpInput{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juOtpInput,.juOtpInput *{box-sizing:border-box}
.juOtpInput button,.juOtpInput input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juOtpInput button,.juOtpInput .jxRow{display:flex;align-items:center;gap:8px}
.juOtpInput button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juOtpInput button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juOtpInput button:disabled{cursor:default;opacity:.56}
.juOtpInput button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juOtpInput .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juOtpInput .jxSoft{background:var(--softFill)}
.juOtpInput .jxDark{background:var(--pulp);color:var(--milk)}
.juOtpInput .jxSoft:hover{background:#9393a125}
.juOtpInput .jxIcon{padding:0;width:34px;flex:none}
.juOtpInput .jxIn{animation:OtpInputIn .51s both}
.juOtpInput .jxEnd{margin-left:auto}
.juOtpInput .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juOtpInput small{font-size:12px;opacity:.66;font-weight:500}
@keyframes OtpInputIn{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.045,.70)}36%{opacity:1;filter:none;transform:translateY(-1px) scale(.985,1.085)}65%{transform:scale(1.012,.975)}88%{transform:scale(.999,1.007)}100%{transform:none}}

.juOtpInput .digits{position:relative;display:flex;gap:5px}
.juOtpInput label{cursor:text}
.juOtpInput input{position:absolute;inset:0;height:100%;width:100%;opacity:0;z-index:1;font-size:16px}
.juOtpInput .slot{display:grid;place-items:center;width:clamp(28px,8.5vw,34px);height:44px;background:var(--milk);border-radius:13px;box-shadow:0 1px 4px #10102a0e;font-variant-numeric:tabular-nums;transition:transform .32s var(--give)}
.juOtpInput .slot:nth-of-type(3){margin-right:5px}
.juOtpInput .digits:focus-within .next{transform:translateY(-3px)}
.juOtpInput .digits:focus-within .next:after{content:"";height:17px;width:2px;border-radius:4px;background:#399fff}
.juOtpInput .bad{animation:OtpInputshake .35s ease}
@keyframes OtpInputshake{25%,65%{transform:translateX(-4px)}45%,80%{transform:translateX(4px)}}
.juOtpInput .success{height:45px;padding:0 17px}
.juOtpInput small{position:absolute;top:calc(100% + 9px);text-align:center;width:100%}

@media(prefers-reduced-motion:reduce){.juOtpInput,.juOtpInput *,.juOtpInput *::before,.juOtpInput *::after{animation:none!important;transition:none!important}}
` }} />
      {phase === "done" ? (
        <button
          type="button"
          className="jxFace jxIn success"
          onClick={() => {
            update("idle");
            requestAnimationFrame(() => input.current?.focus());
          }}
        >
          <JellyCheck size={21} />
          Verified
          <JellyRetry size={16} />
        </button>
      ) : (
        <label className={"digits " + (phase === "error" ? "bad" : "")}>
          <input
            aria-label="Six-digit code"
            autoComplete="one-time-code"
            inputMode="numeric"
            type="text"
            value={value}
            readOnly={phase === "busy"}
            onChange={(e) => fill(e.target.value)}
            onPaste={(e) => {
              e.preventDefault();
              fill(e.clipboardData.getData("text"));
            }}
            onSelect={(e) => {
              const el = e.currentTarget;
              if (el.selectionEnd !== el.value.length)
                el.setSelectionRange(el.value.length, el.value.length);
            }}
          />
          {Array.from({ length: 6 }, (_, i) => (
            <span
              key={i}
              className={"slot " + (i === value.length ? "next" : "")}
              aria-hidden="true"
            >
              {value[i] && (
                <b className="jxIn" key={value[i]}>
                  {value[i]}
                </b>
              )}
            </span>
          ))}
          <small role="status">
            {phase === "error"
              ? "Try again"
              : phase === "busy"
                ? "Checking…"
                : ""}
          </small>
        </label>
      )}
    </div>
  );
}
