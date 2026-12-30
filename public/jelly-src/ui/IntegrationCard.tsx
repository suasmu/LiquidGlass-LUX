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
  service?: string;
  connected?: boolean;
  onConnect: (next: boolean) => Promise<void>;
};
export function IntegrationCard({
  service = "Calendar",
  connected,
  onConnect,
}: Props) {
  const [local, set] = React.useState(false);
  const [phase, status] = React.useState("idle");
  const active = connected ?? local;
  const busy = phase === "busy";
  async function change() {
    if (busy) return;
    status("busy");
    try {
      await onConnect(!active);
      set(!active);
      status("idle");
    } catch {
      status("retry");
    }
  }
  return (
    <div className="juIntegrationCard">
      <style>{`
.juIntegrationCard{--inkAI:var(--jelly-ink,#1b1b21);--baseAI:var(--jelly-fill,#fff);--softAI:color-mix(in srgb,var(--inkAI) 5.5%,var(--baseAI));--dimAI:color-mix(in srgb,var(--inkAI) 62%,var(--baseAI));--bounceAI:cubic-bezier(.19,1.58,.33,1);display:inline-grid;grid-template-columns:minmax(0,1fr);max-width:100%;position:relative;letter-spacing:-.024em;text-align:left;font-weight:570;font-size:15px;line-height:1.25;color:var(--inkAI)}
.juIntegrationCard *,.juIntegrationCard *::before,.juIntegrationCard *::after{box-sizing:border-box}
.juIntegrationCard .shell{display:flex;align-items:center;position:relative;background:var(--baseAI);color:inherit;padding:11px 14px;gap:10px;border-radius:28px;min-width:0;max-width:100%}
.juIntegrationCard button,.juIntegrationCard input{font:inherit;color:inherit;letter-spacing:inherit;min-width:0;outline-offset:3px}
.juIntegrationCard button{cursor:pointer;touch-action:manipulation;display:inline-flex;justify-content:center;align-items:center;gap:6px;user-select:none;-webkit-tap-highlight-color:transparent;border:none;background:none;padding:0;transition:transform .29s var(--bounceAI),background-color .22s,color .22s}
.juIntegrationCard button:focus-visible{outline:2px solid var(--dimAI)}
@media(hover:hover) and (pointer:fine){.juIntegrationCard button:hover:not(:disabled){transform:scale(1.023)}}
.juIntegrationCard button:active:not(:disabled){transform:scale(1.015,.91);transition-duration:105ms;transition-timing-function:cubic-bezier(.23,1,.32,1)}
.juIntegrationCard button:disabled{cursor:default}
.juIntegrationCard svg{display:block;flex:none}
.juIntegrationCard .disc{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--softAI)}
@media(hover:hover) and (pointer:fine){.juIntegrationCard .disc:hover{background:color-mix(in srgb,var(--inkAI) 10%,var(--baseAI))}}
.juIntegrationCard .stack{display:grid;gap:3px;min-width:0;text-align:left}
.juIntegrationCard small{font-size:12.5px;font-weight:510;color:var(--dimAI);letter-spacing:-.014em;line-height:1.3}
.juIntegrationCard .pop{display:inline-flex;align-items:center;gap:5px;animation:IntegrationCardRise .29s both}
.juIntegrationCard .cut{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
.juIntegrationCard .muted{color:var(--dimAI)}
@keyframes IntegrationCardRise{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.02,.92)}46%{opacity:1;filter:blur(0);transform:translateY(-1px) scale(.994,1.045)}72%{transform:translateY(.4px) scale(1.01,.982)}100%{transform:none}}

.juIntegrationCard .shell{width:255px;padding:12px 13px 12px 15px;border-radius:25px;gap:13px}
.juIntegrationCard .disc{margin-left:auto}
.juIntegrationCard .cable{display:flex;align-items:center;gap:4px}
.juIntegrationCard .cable i{position:relative;width:15px;height:5px;border-radius:9px;background:var(--softAI);transition:transform .36s var(--bounceAI),background .28s}
.juIntegrationCard .cable svg{transition:transform .4s var(--bounceAI)}
.juIntegrationCard [data-linked=true] .cable i{transform:scale(.7,1.32);background:#22ca91}
.juIntegrationCard [data-linked=true] .cable span:first-child svg{transform:translateX(6px) rotate(7deg)}
.juIntegrationCard [data-linked=true] .date svg{transform:translateX(-6px) rotate(-7deg)}
.juIntegrationCard [data-linked=true] .disc{background:#18be86;color:white}
.juIntegrationCard .cable b{position:absolute;left:3px;top:-2px;width:9px;height:9px;border-radius:50%;background:#ff4769;opacity:0}
.juIntegrationCard [aria-busy=true] .cable b{animation:IntegrationCardparcel .65s ease-in-out infinite}
.juIntegrationCard [aria-busy=true][data-linked=true] .cable b{animation-direction:reverse}
.juIntegrationCard [aria-busy=true] .cable span:first-child{animation:IntegrationCardsend .65s infinite;transform-origin:50% 90%}
.juIntegrationCard [aria-busy=true] .date{animation:IntegrationCardpage .65s infinite;transform-origin:50% 25%}
.juIntegrationCard .cable .eyes{transition:transform .3s var(--bounceAI)}
.juIntegrationCard [data-linked=true] .eyes{transform:translateX(2px)}
@keyframes IntegrationCardparcel{0%{opacity:0;transform:translateX(-12px)}22%{opacity:1;transform:translate(-8px,-2px) scale(1.3,.78)}48%{transform:translateY(-8px) scale(.9,1.1)}72%{opacity:1;transform:translate(8px,-1px) scale(1.16,.86)}90%,100%{opacity:0;transform:translateX(12px)}}
@keyframes IntegrationCardsend{16%{transform:scale(1.15,.78)}42%{transform:rotate(11deg) scale(.94,1.1)}}
@keyframes IntegrationCardpage{48%{transform:rotate(4deg)}70%{transform:perspective(70px) rotateX(-58deg) rotate(-8deg)}87%{transform:rotate(6deg) scale(.96,1.12)}}

.juIntegrationCard button[aria-label=Pause] rect{transform-box:fill-box;transform-origin:center;animation:IntegrationCardbars .42s both}
.juIntegrationCard button[aria-label=Pause] rect:last-child{animation-delay:55ms}
@keyframes IntegrationCardbars{0%{transform:translateY(1.5px) scale(1.24,.52)}48%{transform:translateY(-1px) scale(.94,1.12)}74%{transform:scale(1.04,.95)}}
.juIntegrationCard button:focus-visible{outline-offset:2px}
.juIntegrationCard:has(button:focus-visible) *, .juIntegrationCard button:focus-visible{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.juIntegrationCard, .juIntegrationCard *, .juIntegrationCard *::after, .juIntegrationCard *::before{animation:none!important;transition:none!important}}

`}</style>
      <div className="shell" data-linked={active} aria-busy={busy}>
        <div className="cable">
          <span>
            <svg aria-hidden="true" width="27" height="27" viewBox="0 0 40 40">
              <path
                fill="#ff4769"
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
          <i>
            <b />
          </i>
          <span className="date">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              aria-hidden="true"
              data-color="#FF602D"
              viewBox="-12 -12 24 24"
              style={{ overflow: "visible" }}
            >
              <g xmlns="http://www.w3.org/2000/svg">
                <rect
                  x="-10.28"
                  y="-8.57"
                  width="20.56"
                  height="18.68"
                  rx="4.9"
                  fill="#FF602D"
                />
                <path
                  d="M-4.85-9.97V-6.4M4.85-9.97V-6.4"
                  fill="none"
                  stroke="#FF602D"
                  strokeWidth="3.01"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M-4.85-7.63V-6.4M4.85-7.63V-6.4"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.58"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <g>
                  <rect
                    x="-7.62"
                    y="-3.41"
                    width="15.24"
                    height="11.06"
                    rx="2.72"
                    fill="white"
                  />
                  <path
                    d="M-4.61.13H-4.5M-.07.13H.07M4.5.13h.11M-4.61 4.1h.11M-.07 4.1H.07"
                    fill="none"
                    stroke="#FF602D"
                    strokeWidth="2.31"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <g opacity="0">
                  <g>
                    <rect
                      x="-7.62"
                      y="-3.41"
                      width="15.24"
                      height="11.06"
                      rx="2.72"
                      fill="white"
                    />
                    <path
                      d="M-3.34 2.1-1.02 4.4 3.37-.12"
                      fill="none"
                      stroke="#FF602D"
                      strokeWidth="2.15"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </g>
              </g>
            </svg>
          </span>
        </div>
        <span className="stack">
          <span className="cut">{service}</span>
          <small aria-live="polite">
            <span className="pop" key={phase + active}>
              {busy
                ? "Updating…"
                : phase === "retry"
                  ? "Try again"
                  : active
                    ? "Connected"
                    : "Not linked"}
            </span>
          </small>
        </span>
        <button
          className="disc"
          type="button"
          disabled={busy}
          aria-label={(active ? "Disconnect " : "Connect ") + service}
          aria-pressed={active}
          onClick={change}
        >
          <span key={String(active)} className="pop">
            {active ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                aria-hidden="true"
                data-color="currentColor"
                viewBox="-12 -12 24 24"
                style={{ overflow: "visible" }}
              >
                <g xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M-4.9-.05L-1.38 3.55 5.06-3.49"
                    stroke="currentColor"
                    strokeWidth="3.08"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </g>
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="17"
                height="17"
                aria-hidden="true"
                data-color="currentColor"
                viewBox="-12 -12 24 24"
                style={{ overflow: "visible" }}
              >
                <g xmlns="http://www.w3.org/2000/svg">
                  <rect
                    x="-10"
                    y="-2.29"
                    width="20"
                    height="4.58"
                    rx="2.29"
                    fill="currentColor"
                  />
                  <rect
                    x="-2.29"
                    y="-10"
                    width="4.58"
                    height="20"
                    rx="2.29"
                    fill="currentColor"
                  />
                </g>
              </svg>
            )}
          </span>
        </button>
      </div>
    </div>
  );
}
