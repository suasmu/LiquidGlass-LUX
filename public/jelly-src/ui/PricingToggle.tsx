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
import { JellyWallet } from "madeofjelly";
export function PricingToggle({
  monthly = 20,
  annualRate = 16,
  onChange,
}: {
  monthly?: number;
  annualRate?: number;
  onChange?: (annual: boolean) => void;
}) {
  const [annual, set] = React.useState(false);

  return (
    <div className="juPricingToggle stackJ">
      <style>{`
.juPricingToggle{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juPricingToggle,.juPricingToggle *{box-sizing:border-box}
.juPricingToggle :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juPricingToggle button,.juPricingToggle .jr{display:flex;gap:7px;align-items:center}
.juPricingToggle button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juPricingToggle button:hover{background-color:var(--fog)}
.juPricingToggle button:active{scale:.91 .85;transition-duration:.09s}
.juPricingToggle button:disabled{opacity:.45;cursor:default}
.juPricingToggle :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juPricingToggle .roundJ{flex:none;width:36px;height:36px;padding:0}
.juPricingToggle .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juPricingToggle .softJ{background:var(--fog)}
.juPricingToggle .mutedJ{opacity:.63;font-size:12px}
.juPricingToggle .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juPricingToggle.stackJ{flex-direction:column;align-items:stretch}
.juPricingToggle .popJ{animation:PricingTogglepop .46s both}
@keyframes PricingTogglepop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juPricingToggle{width:auto;padding:17px}.juPricingToggle .jr{justify-content:center}.juPricingToggle strong{font-size:25px;letter-spacing:-.05em}.juPricingToggle button{font-size:13px;gap:10px}.juPricingToggle i{width:46px;background:#9494a74d;border-radius:24px;padding:4px}.juPricingToggle b{display:block;width:19px;height:19px;border-radius:100%;background:white;transition:transform .44s var(--give)}.juPricingToggle [aria-checked=true] i{background:#22ca91}.juPricingToggle [aria-checked=true] b{transform:translateX(19px)}.juPricingToggle button:active b{scale:1.18 .8}
.juPricingToggle button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juPricingToggle button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juPricingToggle button:disabled{scale:1}
.juPricingToggle button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juPricingToggle button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juPricingToggle .jr>svg,.juPricingToggle button>svg{flex-shrink:0}
.juPricingToggle strong{min-width:2em;text-align:center;font-variant-numeric:tabular-nums}.juPricingToggle i{transition:background-color .23s}.juPricingToggle b{transition:transform .46s var(--give),scale .38s var(--give)}.juPricingToggle button:hover b{scale:1.1}.juPricingToggle button:active b{scale:1.36 .78}
@media(prefers-reduced-motion:reduce){.juPricingToggle,.juPricingToggle *,.juPricingToggle *::after,.juPricingToggle *::before{transition:none!important;animation:none!important}}`}</style>
      <div className="jr">
        <JellyWallet size={25} />
        <strong aria-live="polite" key={String(annual)} className="popJ">
          ${annual ? annualRate : monthly}
        </strong>
        <span className="mutedJ">/ month</span>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={annual}
        onClick={() => {
          set(!annual);
          onChange?.(!annual);
        }}
      >
        Monthly{" "}
        <i>
          <b />
        </i>{" "}
        Yearly
      </button>
    </div>
  );
}
