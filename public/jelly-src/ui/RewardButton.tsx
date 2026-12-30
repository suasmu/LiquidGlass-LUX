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
type Props = {
  amount?: number;
  claimed?: boolean;
  onClaim?: () => Promise<void> | void;
};
export function RewardButton({ amount = 50, claimed = false, onClaim }: Props) {
  const [phase, set] = React.useState("idle");
  const won = claimed || phase === "won";
  async function claim() {
    if (won || phase === "wait") return;
    set("wait");
    try {
      await onClaim?.();
      set("won");
    } catch {
      set("retry");
    }
  }
  return (
    <div className="juRewardButton">
      <style>{`
.juRewardButton{--snap:cubic-bezier(.22,1.55,.34,1);--text:var(--jelly-ink,#191920);--bg:var(--jelly-fill,#fff);--muted:color-mix(in srgb,var(--text) 58%,var(--bg));--wash:color-mix(in srgb,var(--text) 6%,var(--bg));display:inline-grid;position:relative;max-width:100%;color:var(--text);letter-spacing:-.025em;font-size:15px;font-weight:600;line-height:1.2;text-align:left}
.juRewardButton *{box-sizing:border-box}
.juRewardButton .shell{display:flex;align-items:center;justify-content:center;gap:10px;position:relative;padding:12px 17px;border-radius:26px;background:var(--bg);color:var(--text);max-width:100%;min-width:0}
.juRewardButton button{display:inline-flex;align-items:center;justify-content:center;position:relative;gap:6px;padding:0;border:0;background:none;font:inherit;color:inherit;letter-spacing:inherit;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:transform .48s var(--snap),background-color .23s,color .23s}
.juRewardButton button:focus-visible{outline:2px solid var(--text);outline-offset:3px}
@media(hover:hover) and (pointer:fine){.juRewardButton button:hover:not(:disabled){transform:scale(1.025)}.juRewardButton button:hover:not(:disabled) .coin{transform:rotate(-9deg)}}
.juRewardButton button:active:not(:disabled){transform:scale(1.025,.9);transition-duration:90ms}
.juRewardButton button:disabled{cursor:default}
.juRewardButton svg{flex:none;display:block}
.juRewardButton .soft{background:var(--wash);border-radius:99px;width:34px;height:34px;font-size:19px}
.juRewardButton .stack{display:grid;gap:3px;text-align:left}
.juRewardButton small{color:var(--muted);font-size:12px;font-weight:500;letter-spacing:-.015em;line-height:1.3}
.juRewardButton .rise{display:inline-flex;align-items:center;justify-content:center;gap:5px;animation:RewardButtonrise .53s both}
@keyframes RewardButtonrise{0%{opacity:0;filter:blur(3px);transform:translateY(5px) scale(1.06,.78)}48%{opacity:1;filter:none;transform:translateY(-1px) scale(.97,1.09)}73%{transform:scale(1.02,.97)}100%{transform:none}}

.juRewardButton .shell{padding:10px 17px 10px 11px;gap:9px;border-radius:28px}
.juRewardButton .coin{display:grid;place-items:center;width:30px;height:30px;transform-origin:50% 90%;transition:transform .34s var(--snap)}
.juRewardButton [data-won=true] .coin{animation:RewardButtoncatch .48s both}
.juRewardButton [aria-busy=true] .coin{transform:scale(1.16,.75) rotate(-8deg)}
.juRewardButton .eyes{transform-origin:center;transform-box:fill-box;transition:transform .26s var(--snap)}
.juRewardButton [data-won=true] .eyes{transform:scale(1.18,.4)}
.juRewardButton .rise{font-variant-numeric:tabular-nums;animation-duration:.32s}
.juRewardButton .fly{position:absolute;top:4px;left:19px;animation:RewardButtoncoins .55s both;pointer-events:none}
@keyframes RewardButtoncatch{0%{transform:scale(1.15,.74)}43%{transform:translateY(-4px) rotate(-8deg) scale(.89,1.16)}70%{transform:scale(1.1,.87)}}
@keyframes RewardButtoncoins{0%{opacity:0;transform:translateY(5px)}37%{opacity:1;transform:translateY(-20px) rotate(14deg)}78%{opacity:1;transform:translateY(-4px) scale(.8,1.12)}100%{opacity:0;transform:translateY(4px) scale(1.2,.7)}}
@media(prefers-reduced-motion:reduce){.juRewardButton .fly{display:none}.juRewardButton, .juRewardButton *, .juRewardButton *::before, .juRewardButton *::after{animation:none!important;transition:none!important;transform:none!important}}
`}</style>
      <button
        type="button"
        className="shell"
        onClick={claim}
        disabled={won || phase === "wait"}
        data-won={won}
        aria-busy={phase === "wait"}
      >
        <span className="coin">
          <svg aria-hidden="true" width="30" height="30" viewBox="0 0 40 40">
            <path
              fill="#ffbe34"
              d="M3 25C4 11 9 5 20 5S36 12 37 25C38 34 31 37 26 33Q24 31 22 34Q19 37 15 34Q13 31 10 33C4 36 1 38 3 25Z"
            />
            <path
              className="eyes"
              stroke="#371830"
              strokeWidth="3.6"
              strokeLinecap="round"
              d="M15 18v3.5m10-3.5v3.5"
            />
          </svg>
        </span>
        <span aria-live="polite">
          <span key={phase} className="rise">
            {won
              ? "+" + amount + " coins"
              : phase === "wait"
                ? "Claiming…"
                : phase === "retry"
                  ? "Try again"
                  : "Claim " + amount}
          </span>
        </span>
        {phase === "won" && (
          <span className="fly" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 14 14">
              <circle cx="7" cy="7" r="7" fill="#ffb42c" />
              <path
                d="M7 4.5v5"
                stroke="white"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
        )}
      </button>
    </div>
  );
}
