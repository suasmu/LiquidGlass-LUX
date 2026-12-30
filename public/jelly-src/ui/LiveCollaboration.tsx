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
  people?: { name: string; x: number; y: number }[];
  onFollow?: (name: string | null) => void;
};
export function LiveCollaboration({
  people = [
    { name: "Minwook", x: 24, y: 34 },
    { name: "Alex", x: 63, y: 60 },
  ],
  onFollow,
}: Props) {
  const [selected, set] = React.useState<string | null>(null);
  const colors = ["#ff4769", "#398eff", "#9675ff", "#13b48c"];
  const bound = (v: number) => Math.max(8, Math.min(82, v));

  return (
    <div className="juLiveCollaboration">
      <style>{`
.juLiveCollaboration{--inkAI:var(--jelly-ink,#1b1b21);--baseAI:var(--jelly-fill,#fff);--softAI:color-mix(in srgb,var(--inkAI) 5.5%,var(--baseAI));--dimAI:color-mix(in srgb,var(--inkAI) 62%,var(--baseAI));--bounceAI:cubic-bezier(.19,1.58,.33,1);display:inline-grid;grid-template-columns:minmax(0,1fr);max-width:100%;position:relative;letter-spacing:-.024em;text-align:left;font-weight:570;font-size:15px;line-height:1.25;color:var(--inkAI)}
.juLiveCollaboration *,.juLiveCollaboration *::before,.juLiveCollaboration *::after{box-sizing:border-box}
.juLiveCollaboration .shell{display:flex;align-items:center;position:relative;background:var(--baseAI);color:inherit;padding:11px 14px;gap:10px;border-radius:28px;min-width:0;max-width:100%}
.juLiveCollaboration button,.juLiveCollaboration input{font:inherit;color:inherit;letter-spacing:inherit;min-width:0;outline-offset:3px}
.juLiveCollaboration button{cursor:pointer;touch-action:manipulation;display:inline-flex;justify-content:center;align-items:center;gap:6px;user-select:none;-webkit-tap-highlight-color:transparent;border:none;background:none;padding:0;transition:transform .29s var(--bounceAI),background-color .22s,color .22s}
.juLiveCollaboration button:focus-visible{outline:2px solid var(--dimAI)}
@media(hover:hover) and (pointer:fine){.juLiveCollaboration button:hover:not(:disabled){transform:scale(1.023)}}
.juLiveCollaboration button:active:not(:disabled){transform:scale(1.015,.91);transition-duration:105ms;transition-timing-function:cubic-bezier(.23,1,.32,1)}
.juLiveCollaboration button:disabled{cursor:default}
.juLiveCollaboration svg{display:block;flex:none}
.juLiveCollaboration .disc{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--softAI)}
@media(hover:hover) and (pointer:fine){.juLiveCollaboration .disc:hover{background:color-mix(in srgb,var(--inkAI) 10%,var(--baseAI))}}
.juLiveCollaboration .stack{display:grid;gap:3px;min-width:0;text-align:left}
.juLiveCollaboration small{font-size:12.5px;font-weight:510;color:var(--dimAI);letter-spacing:-.014em;line-height:1.3}
.juLiveCollaboration .pop{display:inline-flex;align-items:center;gap:5px;animation:LiveCollaborationRise .29s both}
.juLiveCollaboration .cut{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
.juLiveCollaboration .muted{color:var(--dimAI)}
@keyframes LiveCollaborationRise{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.02,.92)}46%{opacity:1;filter:blur(0);transform:translateY(-1px) scale(.994,1.045)}72%{transform:translateY(.4px) scale(1.01,.982)}100%{transform:none}}

.juLiveCollaboration .shell{width:230px;padding:9px;display:block;border-radius:24px}
.juLiveCollaboration .space{height:68px;border-radius:17px;background:radial-gradient(circle,var(--softAI) 1.3px,transparent 1.4px) center/13px 13px;position:relative}
.juLiveCollaboration .cursor{position:absolute;inset:0;pointer-events:none;transition:transform .55s cubic-bezier(.21,1.29,.28,1)}
.juLiveCollaboration .cursor[data-on=true]{z-index:1}
.juLiveCollaboration .cursor svg{transform-origin:15% 15%;transition:transform .35s var(--bounceAI)}
.juLiveCollaboration [data-on=true] svg{animation:LiveCollaborationpoint .54s both}
.juLiveCollaboration [data-on=true] svg g[opacity]{animation:LiveCollaborationping .54s both;transform-origin:30% 30%}
@keyframes LiveCollaborationping{0%,26%,76%,100%{opacity:0}40%{opacity:1;transform:scale(.72)}68%{transform:scale(1.1)}}
.juLiveCollaboration .tag{position:absolute;left:17px;top:13px;max-width:78px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:white;border-radius:12px;padding:3px 7px;font-size:11px}

.juLiveCollaboration .people{display:flex;align-items:center;gap:4px;margin:6px 4px 1px 9px}
.juLiveCollaboration small{margin-right:auto}
.juLiveCollaboration .people button{width:29px;height:29px;border-radius:50%;flex:none;font-size:13px;color:white}
.juLiveCollaboration .people [aria-pressed=true]{transform:translateY(-3px) scale(1.08)}
@keyframes LiveCollaborationpoint{31%{transform:translate(2px,2px) scale(.86,.79) rotate(-9deg)}58%{transform:translate(-1px,-1px) scale(1.065,1.1) rotate(5deg)}79%{transform:rotate(-2deg)}}

.juLiveCollaboration button[aria-label=Pause] rect{transform-box:fill-box;transform-origin:center;animation:LiveCollaborationbars .42s both}
.juLiveCollaboration button[aria-label=Pause] rect:last-child{animation-delay:55ms}
@keyframes LiveCollaborationbars{0%{transform:translateY(1.5px) scale(1.24,.52)}48%{transform:translateY(-1px) scale(.94,1.12)}74%{transform:scale(1.04,.95)}}
.juLiveCollaboration button:focus-visible{outline-offset:2px}
.juLiveCollaboration:has(button:focus-visible) *, .juLiveCollaboration button:focus-visible{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.juLiveCollaboration, .juLiveCollaboration *, .juLiveCollaboration *::after, .juLiveCollaboration *::before{animation:none!important;transition:none!important}}

`}</style>
      <div className="shell">
        <div className="space" aria-hidden="true">
          {people.slice(0, 4).map(({ name, x, y }, i) => (
            <span
              className="cursor"
              data-on={selected === name}
              key={name}
              style={{
                transform:
                  "translate(calc(" +
                  bound(x) +
                  "% - 8px),calc(" +
                  bound(y) +
                  "% - 11px))",
                color: colors[i],
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                aria-hidden="true"
                data-color="currentColor"
                viewBox="-12 -12 24 24"
                style={{ overflow: "visible" }}
              >
                <g xmlns="http://www.w3.org/2000/svg">
                  <path
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                    fill="currentColor"
                    d="M-9.65-6.8Q-10.75-11.9-6.05-9.7L9.15-2.15Q13.75.3 8.55 1.95L3.25 3.3Q1.6 3.7.84 5.25L-1.15 9.3Q-3.7 13.15-5.45 7.9Z"
                  />
                  <g opacity="0">
                    <path
                      d="M-7.5-6.1l-2.1-2.1M-3.9-7.4v-2.9M-7.55-2.6h-2.8"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </g>
                </g>
              </svg>
              {selected === name && (
                <span
                  className="tag pop"
                  style={{
                    background: colors[i],
                    left: x > 55 ? "auto" : 22,
                    right: x > 55 ? "calc(100% + 2px)" : "auto",
                    top: y > 63 ? -7 : 10,
                  }}
                >
                  {name}
                </span>
              )}
            </span>
          ))}
        </div>
        <div className="people">
          <small className="cut" aria-live="polite">
            {selected ? "Following " + selected : people.length + " here"}
          </small>
          {people.slice(0, 4).map(({ name }, i) => (
            <button
              type="button"
              key={name}
              aria-pressed={selected === name}
              aria-label={"Follow " + name}
              onClick={() => {
                const next = selected === name ? null : name;
                set(next);
                onFollow?.(next);
              }}
              style={{ background: colors[i] }}
            >
              {name[0]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
