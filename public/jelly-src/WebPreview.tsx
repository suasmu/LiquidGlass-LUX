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
  title: string;
  code: string;
  children: React.ReactNode;
  onRefresh?: () => void;
};
export function WebPreview({ title, code, children, onRefresh }: Props) {
  const [narrow, size] = React.useState(false);
  const [showCode, show] = React.useState(false);
  const [version, refresh] = React.useReducer((v: number) => v + 1, 0);
  return (
    <div className="juWebPreview">
      <style>{`
.juWebPreview{--inkAI:var(--jelly-ink,#1b1b21);--baseAI:var(--jelly-fill,#fff);--softAI:color-mix(in srgb,var(--inkAI) 5.5%,var(--baseAI));--dimAI:color-mix(in srgb,var(--inkAI) 62%,var(--baseAI));--bounceAI:cubic-bezier(.19,1.58,.33,1);display:inline-grid;grid-template-columns:minmax(0,1fr);max-width:100%;position:relative;letter-spacing:-.024em;text-align:left;font-weight:570;font-size:15px;line-height:1.25;color:var(--inkAI)}
.juWebPreview *,.juWebPreview *::before,.juWebPreview *::after{box-sizing:border-box}
.juWebPreview .shell{display:flex;align-items:center;position:relative;background:var(--baseAI);color:inherit;padding:11px 14px;gap:10px;border-radius:28px;min-width:0;max-width:100%}
.juWebPreview button,.juWebPreview input{font:inherit;color:inherit;letter-spacing:inherit;min-width:0;outline-offset:3px}
.juWebPreview button{cursor:pointer;touch-action:manipulation;display:inline-flex;justify-content:center;align-items:center;gap:6px;user-select:none;-webkit-tap-highlight-color:transparent;border:none;background:none;padding:0;transition:transform .29s var(--bounceAI),background-color .22s,color .22s}
.juWebPreview button:focus-visible{outline:2px solid var(--dimAI)}
@media(hover:hover) and (pointer:fine){.juWebPreview button:hover:not(:disabled){transform:scale(1.023)}}
.juWebPreview button:active:not(:disabled){transform:scale(1.015,.91);transition-duration:105ms;transition-timing-function:cubic-bezier(.23,1,.32,1)}
.juWebPreview button:disabled{cursor:default}
.juWebPreview svg{display:block;flex:none}
.juWebPreview .disc{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--softAI)}
@media(hover:hover) and (pointer:fine){.juWebPreview .disc:hover{background:color-mix(in srgb,var(--inkAI) 10%,var(--baseAI))}}
.juWebPreview .stack{display:grid;gap:3px;min-width:0;text-align:left}
.juWebPreview small{font-size:12.5px;font-weight:510;color:var(--dimAI);letter-spacing:-.014em;line-height:1.3}
.juWebPreview .pop{display:inline-flex;align-items:center;gap:5px;animation:WebPreviewRise .29s both}
.juWebPreview .cut{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
.juWebPreview .muted{color:var(--dimAI)}
@keyframes WebPreviewRise{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.02,.92)}46%{opacity:1;filter:blur(0);transform:translateY(-1px) scale(.994,1.045)}72%{transform:translateY(.4px) scale(1.01,.982)}100%{transform:none}}

.juWebPreview{width:414px;container-type:inline-size}
.juWebPreview .shell{display:flex;flex-direction:column;align-items:stretch;border-radius:30px;padding:19px;gap:14px;width:100%;font-size:14px;line-height:1.35}
.juWebPreview .top,.juWebPreview .foot,.juWebPreview .line,.juWebPreview .group{display:flex;align-items:center;gap:9px;min-width:0}
.juWebPreview .top{height:32px}
.juWebPreview .foot{min-height:38px;justify-content:space-between}
.juWebPreview .top strong{font-size:16px;letter-spacing:-.034em;font-weight:655}
.juWebPreview .tail{margin-left:auto}
.juWebPreview .buddy{flex:none;transform-origin:50% 90%}
.juWebPreview .eyes{transform-box:fill-box;transform-origin:center}
.juWebPreview [data-busy=true] .buddy{animation:WebPreviewbob .96s infinite}
.juWebPreview [data-busy=true] .eyes{animation:WebPreviewlook 1.92s infinite}
.juWebPreview [data-done=true] .buddy{animation:WebPreviewyay .48s both}
.juWebPreview [data-done=true] .eyes{transform:scaleY(.33)}
.juWebPreview .hint,.juWebPreview small{font-size:12.5px;color:var(--dimAI);font-weight:525;letter-spacing:-.012em}
.juWebPreview .act{background:var(--inkAI);color:var(--baseAI);height:38px;border-radius:24px;padding:0 15px;font-size:13px;gap:7px;font-weight:610;flex:none}
.juWebPreview .act:disabled{opacity:.55}
.juWebPreview .aiCount{color:var(--inkAI);display:inline-flex;align-items:center;min-height:28px;background:var(--softAI);border-radius:99px;padding:5px 10px;font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap}
.juWebPreview .disc{width:32px;height:32px}
.juWebPreview .tray{background:var(--softAI);border-radius:19px;min-width:0}
.juWebPreview .mono{font:500 12px/1.6 ui-monospace,SFMono-Regular,monospace;letter-spacing:-.022em;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere}
.juWebPreview .dot{display:inline-block;width:8px;height:8px;background:#18c789;border-radius:50%;flex:none}
.juWebPreview .flip{animation:WebPreviewflip .35s both}
.juWebPreview .line{height:38px;width:100%;justify-content:flex-start;border-radius:15px;text-align:left}
@media(hover:hover) and (pointer:fine){.juWebPreview .line:hover:not(:disabled){background:var(--softAI);transform:none}}
.juWebPreview .line:active:not(:disabled){transform:scale(.985,.94)}
.juWebPreview .line:focus-visible{outline-offset:-1px}
.juWebPreview .line .cut{flex:1}
.juWebPreview .viewport{overflow:auto;scrollbar-width:thin;overscroll-behavior:contain;min-width:0}
.juWebPreview .wrap{min-width:0;overflow-wrap:anywhere}
@keyframes WebPreviewflip{0%{opacity:0;filter:blur(3px);transform:translateY(4px) scale(.99,.94)}55%{opacity:1;filter:none;transform:translateY(-1px) scale(1,1.022)}}
@keyframes WebPreviewbob{0%,100%{transform:scale(1.08,.88)}42%{transform:translateY(-3px) rotate(7deg) scale(.92,1.13)}73%{transform:rotate(-4deg)}}
@keyframes WebPreviewlook{30%,68%{transform:translate(2px,1px)}74%{transform:scaleY(.15)}}
@keyframes WebPreviewyay{20%{transform:scale(1.18,.75)}55%{transform:translateY(-4px) scale(.9,1.16) rotate(-9deg)}80%{transform:scale(1.05,.94)}}
@container(max-width:330px){
.juWebPreview .shell{padding:14px;gap:12px;border-radius:25px}
.juWebPreview .top,.juWebPreview .foot,.juWebPreview .line{gap:6px}
.juWebPreview .act{padding:0 12px;font-size:12.5px}
.juWebPreview .hint,.juWebPreview small{font-size:12px}
.juWebPreview .top strong{font-size:14px}
.juWebPreview .aiCount{font-size:11px;padding:5px 8px}
}

.juWebPreview .aiViews{gap:0;padding:3px;display:flex;position:relative;background:var(--softAI);border-radius:22px}
.juWebPreview .aiViews button,.juWebPreview .aiThumb{width:34px;height:30px;border-radius:20px;flex:none}
.juWebPreview .aiViews button{position:relative;color:var(--dimAI)}
.juWebPreview .aiViews button svg{transition:transform .34s var(--bounceAI),opacity .18s;transform:scale(.92);opacity:.72}
.juWebPreview .aiViews button[aria-pressed=true] svg{transform:scale(1.04);opacity:1}
@media(hover:hover) and (pointer:fine){.juWebPreview .aiViews button:first-of-type:hover svg g g:last-child{animation:WebPreviewblink .52s ease-in-out;transform-box:fill-box;transform-origin:center}}
@media(hover:hover) and (pointer:fine){.juWebPreview .aiViews button:nth-of-type(2):hover svg g rect:only-of-type{transition:transform .3s var(--bounceAI)}}
@media(hover:hover) and (pointer:fine){.juWebPreview .aiViews button:nth-of-type(2):hover svg g rect:only-of-type{transform:translateY(-1.5px)}}
.juWebPreview .aiViews button:first-of-type[aria-pressed=true] svg g g{animation:WebPreviewnod .45s;transform-origin:50% 70%}
.juWebPreview .aiViews button:nth-of-type(2)[aria-pressed=true] svg g{animation:WebPreviewturnPhone .53s;transform-origin:50% 50%}
.juWebPreview .aiViews button:nth-of-type(2)[aria-pressed=true] svg g g{animation:none}
@keyframes WebPreviewnod{22%{transform:scale(1.07,.83)}50%{transform:rotate(6deg) scale(.97,1.09)}76%{transform:rotate(-2deg)}}
@keyframes WebPreviewblink{30%{transform:translateX(1px)}52%{transform:translateX(1px) scaleY(.14)}}
@keyframes WebPreviewturnPhone{0%{transform:rotate(-55deg) scale(.87)}52%{transform:rotate(10deg) scale(1.03)}79%{transform:rotate(-3deg)}}
.juWebPreview .aiThumb{position:absolute;background:var(--baseAI);box-shadow:0 1px 4px #12122213;transition:transform .36s cubic-bezier(.2,1.29,.33,1)}
.juWebPreview .tray{height:114px;display:grid;place-items:center;grid-template-columns:minmax(0,1fr);grid-template-rows:100%;background-color:var(--softAI);background-image:radial-gradient(circle,#96969944 1px,transparent 1px);background-size:12px 12px}
.juWebPreview .frame{width:100%;height:100%;border-radius:19px;overflow:auto;background:var(--baseAI);transition:width .45s cubic-bezier(.24,1.21,.32,1),border-radius .33s}
.juWebPreview .frame[data-small=true]{width:min(40%,136px);border-radius:23px}
.juWebPreview .mount{height:100%;animation:WebPreviewflip .38s both}
.juWebPreview .mono{height:100%;width:100%;padding:13px;background:var(--baseAI);border-radius:18px;box-shadow:inset 0 0 0 1px var(--softAI)}
.juWebPreview .spin{animation:WebPreviewturn .5s cubic-bezier(.2,1.18,.3,1)}
@keyframes WebPreviewturn{from{transform:rotate(-315deg) scale(.78)}}

.juWebPreview button[aria-label=Pause] rect{transform-box:fill-box;transform-origin:center;animation:WebPreviewbars .42s both}
.juWebPreview button[aria-label=Pause] rect:last-child{animation-delay:55ms}
@keyframes WebPreviewbars{0%{transform:translateY(1.5px) scale(1.24,.52)}48%{transform:translateY(-1px) scale(.94,1.12)}74%{transform:scale(1.04,.95)}}
.juWebPreview button:focus-visible{outline-offset:2px}
.juWebPreview:has(button:focus-visible) *, .juWebPreview button:focus-visible{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.juWebPreview, .juWebPreview *, .juWebPreview *::after, .juWebPreview *::before{animation:none!important;transition:none!important}}

`}</style>
      <div className="shell">
        <div className="top">
          <span className="buddy">
            <svg aria-hidden="true" width="31" height="31" viewBox="0 0 40 40">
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
          <strong className="cut" title={title}>
            {title}
          </strong>
          <div className="aiViews tail" role="group" aria-label="View">
            <span
              className="aiThumb"
              style={{
                transform:
                  "translateX(" + (showCode ? 200 : narrow ? 100 : 0) + "%)",
              }}
            />
            <button
              type="button"
              aria-label="Wide preview"
              aria-pressed={!showCode && !narrow}
              onClick={() => {
                size(false);
                show(false);
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                aria-hidden="true"
                data-color="#339CFF"
                viewBox="-12 -12 24 24"
                style={{ overflow: "visible" }}
              >
                <g xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M0 4V9M-5.2 9H5.2"
                    stroke="#339CFF"
                    strokeWidth="3.45"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <g opacity="1">
                    <rect
                      x="-11"
                      y="-10.2"
                      width="22"
                      height="16.45"
                      rx="4.95"
                      fill="#339CFF"
                    />
                    <rect
                      x="-7.8"
                      y="-7"
                      width="15.6"
                      height="10.05"
                      rx="2.25"
                      fill="white"
                    />
                  </g>
                  <g opacity="1">
                    <path
                      d="M-2.5-2.9v1.85m5-1.85v1.85"
                      stroke="#339CFF"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </g>
                </g>
              </svg>
            </button>
            <button
              type="button"
              aria-label="Narrow preview"
              aria-pressed={!showCode && narrow}
              onClick={() => {
                size(true);
                show(false);
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                aria-hidden="true"
                data-color="#977AFF"
                viewBox="-12 -12 24 24"
                style={{ overflow: "visible" }}
              >
                <g xmlns="http://www.w3.org/2000/svg">
                  <g opacity="1">
                    <rect
                      x="-7.8"
                      y="-11"
                      width="15.6"
                      height="22"
                      rx="4.85"
                      fill="#977AFF"
                    />
                    <rect
                      x="-4.94"
                      y="-8.3"
                      width="9.88"
                      height="16.6"
                      rx="2.48"
                      fill="white"
                    />
                    <rect
                      x="-2.42"
                      y="-9.1"
                      width="4.84"
                      height="2.6"
                      rx="1.3"
                      fill="#977AFF"
                    />
                  </g>
                  <rect
                    x="-2.44"
                    y="4.73"
                    width="4.88"
                    height="1.88"
                    rx="0.94"
                    fill="#977AFF"
                  />
                </g>
              </svg>
            </button>
            <button
              type="button"
              aria-label="View source"
              aria-pressed={showCode}
              onClick={() => show(true)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                aria-hidden="true"
                data-color="#977AFF"
                viewBox="-12 -12 24 24"
                style={{ overflow: "visible" }}
              >
                <g xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M-6.1-4.55L-10.25 0-6.1 4.55"
                    stroke="#977AFF"
                    strokeWidth="3.27"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <path
                    d="M6.1-4.55L10.25 0 6.1 4.55"
                    stroke="#977AFF"
                    strokeWidth="3.27"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <path
                    d="M2.04-8.16L-2.04 8.16"
                    stroke="#977AFF"
                    strokeWidth="3.18"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </g>
              </svg>
            </button>
          </div>
        </div>
        <div className="tray">
          <div className="frame" data-small={narrow} hidden={showCode}>
            <div className="mount" key={version}>
              {children}
            </div>
          </div>
          {showCode && (
            <div className="viewport mono flip" tabIndex={0}>
              {code}
            </div>
          )}
        </div>
        <div className="foot">
          <span className="group hint" role="status">
            <i className="dot" />
            {showCode
              ? "Source code"
              : narrow
                ? "Narrow preview"
                : "Wide preview"}
          </span>
          <button
            className="disc"
            type="button"
            aria-label="Refresh preview"
            onClick={() => {
              show(false);
              refresh();
              onRefresh?.();
            }}
          >
            <span key={version} className={version ? "spin" : undefined}>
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
                  <g opacity="1">
                    <path
                      d="M7.68-3.36A8.36 8.36 0 1 0 7.9 2.85"
                      stroke="currentColor"
                      strokeWidth="3.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                    <path
                      d="M8.43-8.42V-2.21H2.17"
                      stroke="currentColor"
                      strokeWidth="3.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </g>
                </g>
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
