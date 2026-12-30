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
type Props = { onConfirm: () => void; duration?: number; label?: string };
export function HoldToConfirm({
  onConfirm,
  duration = 900,
  label = "Hold to confirm",
}: Props) {
  const [state, set] = React.useState("idle");
  const hold = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const reset = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const ms = Math.max(300, duration);
  function cancel() {
    if (hold.current !== undefined) {
      clearTimeout(hold.current);
      hold.current = undefined;
      set("idle");
    }
  }
  React.useEffect(() => {
    window.addEventListener("blur", cancel);
    return () => {
      clearTimeout(hold.current);
      clearTimeout(reset.current);
      window.removeEventListener("blur", cancel);
    };
  }, []);
  function begin() {
    if (state !== "idle" || hold.current !== undefined) return;
    set("holding");
    hold.current = setTimeout(() => {
      hold.current = undefined;
      set("done");
      reset.current = setTimeout(() => set("idle"), 1800);
      onConfirm();
    }, ms);
  }
  return (
    <div className="juHoldToConfirm">
      <style>{`
.juHoldToConfirm{--snap:cubic-bezier(.22,1.55,.34,1);--text:var(--jelly-ink,#191920);--bg:var(--jelly-fill,#fff);--muted:color-mix(in srgb,var(--text) 58%,var(--bg));--wash:color-mix(in srgb,var(--text) 6%,var(--bg));display:inline-grid;position:relative;max-width:100%;color:var(--text);letter-spacing:-.025em;font-size:15px;font-weight:600;line-height:1.2;text-align:left}
.juHoldToConfirm *{box-sizing:border-box}
.juHoldToConfirm .shell{display:flex;align-items:center;justify-content:center;gap:10px;position:relative;padding:12px 17px;border-radius:26px;background:var(--bg);color:var(--text);max-width:100%;min-width:0}
.juHoldToConfirm button{display:inline-flex;align-items:center;justify-content:center;position:relative;gap:6px;padding:0;border:0;background:none;font:inherit;color:inherit;letter-spacing:inherit;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:transform .48s var(--snap),background-color .23s,color .23s}
.juHoldToConfirm button:focus-visible{outline:2px solid var(--text);outline-offset:3px}
.juHoldToConfirm button:hover:not(:disabled){transform:scale(1.035)}
.juHoldToConfirm button:active:not(:disabled){transform:scale(1.025,.9);transition-duration:90ms}
.juHoldToConfirm button:disabled{cursor:default}
.juHoldToConfirm svg{flex:none;display:block}
.juHoldToConfirm .soft{background:var(--wash);border-radius:99px;width:34px;height:34px;font-size:19px}
.juHoldToConfirm .stack{display:grid;gap:3px;text-align:left}
.juHoldToConfirm small{color:var(--muted);font-size:12px;font-weight:500;letter-spacing:-.015em;line-height:1.3}
.juHoldToConfirm .rise{display:inline-flex;align-items:center;justify-content:center;gap:5px;animation:HoldToConfirmrise .53s both}
@keyframes HoldToConfirmrise{0%{opacity:0;filter:blur(3px);transform:translateY(5px) scale(1.06,.78)}48%{opacity:1;filter:none;transform:translateY(-1px) scale(.97,1.09)}73%{transform:scale(1.02,.97)}100%{transform:none}}

.juHoldToConfirm button.shell{isolation:isolate;overflow:hidden;min-width:189px;min-height:50px;touch-action:none;background:#232329;color:white;border-radius:28px;-webkit-touch-callout:none}
.juHoldToConfirm button.shell[data-state=holding]{transform:scale(.955,.92)}
.juHoldToConfirm .fill{position:absolute;inset:0;background:#0caa7c;right:100%;transition:right .42s cubic-bezier(.16,1,.3,1)}
.juHoldToConfirm [data-state=holding] .fill,.juHoldToConfirm [data-state=done] .fill{right:0;transition-timing-function:linear}
.juHoldToConfirm .caption{display:flex;position:relative;pointer-events:none}
.juHoldToConfirm [data-state=holding] svg{animation:HoldToConfirmcharge .35s infinite alternate}
@keyframes HoldToConfirmcharge{to{transform:rotate(10deg) scale(1.2)}}
@media(prefers-reduced-motion:reduce){.juHoldToConfirm, .juHoldToConfirm *, .juHoldToConfirm *::before, .juHoldToConfirm *::after{animation:none!important;transition:none!important;transform:none!important}}
`}</style>
      <button
        type="button"
        className="shell"
        data-state={state}
        onPointerDown={(e) => {
          if (e.button === 0 && e.isPrimary) {
            e.currentTarget.setPointerCapture(e.pointerId);
            begin();
          }
        }}
        onPointerMove={(e) => {
          if (!hold.current) return;
          const b = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < b.left ||
            e.clientX > b.right ||
            e.clientY < b.top ||
            e.clientY > b.bottom
          )
            cancel();
        }}
        onPointerUp={cancel}
        onLostPointerCapture={cancel}
        onPointerCancel={cancel}
        onBlur={cancel}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => {
          if (e.key === "Escape") cancel();
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            if (!e.repeat) begin();
          }
        }}
        onKeyUp={(e) => {
          if (e.key === " " || e.key === "Enter") cancel();
        }}
      >
        <span
          className="fill"
          style={{
            transitionDuration: state === "holding" ? ms + "ms" : undefined,
          }}
        />
        <span className="caption" aria-live="polite">
          <span className="rise" key={state === "done" ? "done" : "hold"}>
            {state === "done" ? (
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 20 20"
              >
                <path
                  fill="none"
                  d="M4 10l4 4 8-9"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                aria-hidden="true"
                data-color="#FFC544"
                viewBox="-12 -12 24 24"
                style={{ overflow: "visible" }}
              >
                <g xmlns="http://www.w3.org/2000/svg">
                  <path
                    fill="#FFC544"
                    d="M1-10.4C3-12.3 5.1-11.3 4.6-8.9L3.5-3.3H7Q10.9-3.3 8.3-.1L-1 10.3C-3.1 12.6-5.2 11.1-4.6 8.7L-3.4 3.3H-7Q-10.9 3.3-8.3.1Z"
                  />
                  <g opacity="0">
                    <path
                      d="M-8-5l-1.6-1"
                      stroke="#FF982C"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </g>
                  <g opacity="0">
                    <path
                      d="M8 5l1.6 1"
                      stroke="#FF982C"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </g>
                </g>
              </svg>
            )}
            {state === "done"
              ? "Confirmed"
              : state === "holding"
                ? "Keep holding"
                : label}
          </span>
        </span>
      </button>
    </div>
  );
}
