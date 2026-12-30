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
  text?: string;
  streaming?: boolean;
  interval?: number;
  onComplete?: () => void;
};
export function StreamingResponse({
  text = "The preview is ready. I checked all three layouts.",
  streaming,
  interval = 190,
  onComplete,
}: Props) {
  const parts = React.useMemo(
    () =>
      text.match(
        /[가-힣ぁ-んァ-ン一-龥]{1,3}\s*|[^가-힣ぁ-んァ-ン一-龥\s]+\s*|\s+/gu,
      ) ?? [],
    [text],
  );
  const live = streaming !== undefined;
  const [n, set] = React.useState(0);
  const [playing, play] = React.useState(false);
  const end = n >= parts.length;
  const onEnd = React.useRef(onComplete);
  React.useEffect(() => {
    onEnd.current = onComplete;
  }, [onComplete]);
  React.useEffect(() => {
    if (!live) {
      set(0);
      play(false);
    }
  }, [text, live]);
  React.useEffect(() => {
    if (live || !playing || end) return;
    const next = n + 1;
    const timer = setTimeout(
      () => {
        set(next);
        if (next >= parts.length) {
          play(false);
          onEnd.current?.();
        }
      },
      Math.max(25, interval) *
        (/[가-힣ぁ-んァ-ン一-龥]/u.test(parts[n] || "") ? 0.67 : 1) *
        (n && /[.!?]\s*$/.test(parts[n - 1]) ? 1.7 : 1),
    );
    return () => clearTimeout(timer);
  }, [playing, n, end, interval, parts, live]);
  const visible = live ? parts.length : n;
  const viewport = React.useRef<HTMLDivElement>(null);
  const cursor = React.useRef<HTMLElement>(null);
  const last = React.useRef<{ x: number; y: number } | null>(null);
  React.useEffect(() => {
    const el = cursor.current;
    const prev = last.current;
    if (!el) {
      last.current = null;
      return;
    }
    const x = el.offsetLeft,
      y = el.offsetTop;
    last.current = { x, y };
    if (
      !prev ||
      !el.animate ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const same = prev.y === y;
    const dx = same ? Math.max(-48, Math.min(48, prev.x - x)) : 0;
    const current = getComputedStyle(el).transform;
    const residual =
      current === "none" ? 0 : new DOMMatrixReadOnly(current).m41;
    el.getAnimations().forEach((a) => a.cancel());
    el.animate(
      [
        {
          transform:
            "translate(" +
            (dx + residual) +
            "px," +
            (same ? 0 : -4) +
            "px) scale(" +
            (same ? "1.7,.72" : ".85,1.12") +
            ")",
          opacity: same ? 1 : 0.2,
        },
        {
          transform: "translateX(1px) scale(.89,1.13)",
          offset: 0.75,
          opacity: 1,
        },
        { transform: "none" },
      ],
      {
        duration: Math.min(195, Math.max(96, interval)),
        easing: "cubic-bezier(.23,1,.32,1)",
      },
    );
  }, [visible, text, playing, streaming, interval]);
  const follow = React.useRef(true);
  React.useEffect(() => {
    const el = viewport.current;
    if (el && follow.current) el.scrollTop = el.scrollHeight;
  }, [visible, text]);
  function toggle() {
    if (end) {
      set(0);
      follow.current = true;
    }
    play(end || !playing);
  }
  return (
    <div className="juStreamingResponse">
      <style>{`
.juStreamingResponse{--inkAI:var(--jelly-ink,#1b1b21);--baseAI:var(--jelly-fill,#fff);--softAI:color-mix(in srgb,var(--inkAI) 5.5%,var(--baseAI));--dimAI:color-mix(in srgb,var(--inkAI) 62%,var(--baseAI));--bounceAI:cubic-bezier(.19,1.58,.33,1);display:inline-grid;grid-template-columns:minmax(0,1fr);max-width:100%;position:relative;letter-spacing:-.024em;text-align:left;font-weight:570;font-size:15px;line-height:1.25;color:var(--inkAI)}
.juStreamingResponse *,.juStreamingResponse *::before,.juStreamingResponse *::after{box-sizing:border-box}
.juStreamingResponse .shell{display:flex;align-items:center;position:relative;background:var(--baseAI);color:inherit;padding:11px 14px;gap:10px;border-radius:28px;min-width:0;max-width:100%}
.juStreamingResponse button,.juStreamingResponse input{font:inherit;color:inherit;letter-spacing:inherit;min-width:0;outline-offset:3px}
.juStreamingResponse button{cursor:pointer;touch-action:manipulation;display:inline-flex;justify-content:center;align-items:center;gap:6px;user-select:none;-webkit-tap-highlight-color:transparent;border:none;background:none;padding:0;transition:transform .29s var(--bounceAI),background-color .22s,color .22s}
.juStreamingResponse button:focus-visible{outline:2px solid var(--dimAI)}
@media(hover:hover) and (pointer:fine){.juStreamingResponse button:hover:not(:disabled){transform:scale(1.023)}}
.juStreamingResponse button:active:not(:disabled){transform:scale(1.015,.91);transition-duration:105ms;transition-timing-function:cubic-bezier(.23,1,.32,1)}
.juStreamingResponse button:disabled{cursor:default}
.juStreamingResponse svg{display:block;flex:none}
.juStreamingResponse .disc{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--softAI)}
@media(hover:hover) and (pointer:fine){.juStreamingResponse .disc:hover{background:color-mix(in srgb,var(--inkAI) 10%,var(--baseAI))}}
.juStreamingResponse .stack{display:grid;gap:3px;min-width:0;text-align:left}
.juStreamingResponse small{font-size:12.5px;font-weight:510;color:var(--dimAI);letter-spacing:-.014em;line-height:1.3}
.juStreamingResponse .pop{display:inline-flex;align-items:center;gap:5px;animation:StreamingResponseRise .29s both}
.juStreamingResponse .cut{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
.juStreamingResponse .muted{color:var(--dimAI)}
@keyframes StreamingResponseRise{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.02,.92)}46%{opacity:1;filter:blur(0);transform:translateY(-1px) scale(.994,1.045)}72%{transform:translateY(.4px) scale(1.01,.982)}100%{transform:none}}

.juStreamingResponse .shell{display:grid;width:264px;gap:7px;padding:12px 14px 15px;border-radius:27px;grid-template-columns:minmax(0,1fr)}
.juStreamingResponse .head{display:flex;align-items:center;gap:8px;min-height:36px}
.juStreamingResponse .author{transform-origin:50% 86%;transition:transform .29s var(--bounceAI)}
.juStreamingResponse .author .eyes{transform-box:fill-box;transform-origin:center;transition:transform .29s var(--bounceAI)}
.juStreamingResponse [data-writing=true] .author{transform:rotate(10deg) translateY(1px)}
.juStreamingResponse [data-writing=true] .eyes{animation:StreamingResponseread 1.2s ease-in-out infinite}
.juStreamingResponse [data-ready=true] .author{animation:StreamingResponsefinish .45s both}
@keyframes StreamingResponseread{0%,100%{transform:translate(-2px,2px)}70%{transform:translate(2px,2px)}80%{transform:scaleY(.25)}}
@keyframes StreamingResponsefinish{22%{transform:scale(1.18,.79)}55%{transform:scale(.93,1.14) rotate(-7deg)}}
.juStreamingResponse .message .muted{display:block;font-weight:510;padding-top:2px}
.juStreamingResponse .message .muted::after{content:attr(data-line);display:block;width:56%;margin-top:7px;height:6px;background:var(--softAI);border-radius:12px}
.juStreamingResponse .disc{margin-left:auto}
.juStreamingResponse .message{position:relative;padding-inline:3px 14px;white-space:pre-wrap;overflow-wrap:anywhere;min-height:44px;max-height:9em;overflow-y:auto;font-size:14px;line-height:1.52;font-weight:470;letter-spacing:-.012em}
.juStreamingResponse .piece{animation:StreamingResponseink .28s both}
.juStreamingResponse .unit{display:inline-block;vertical-align:top;max-width:100%;transform-origin:12% 78%;animation:StreamingResponseword .34s both}
@keyframes StreamingResponseword{0%{opacity:0;transform:translateY(4px) scale(1.03,.82);filter:blur(3px)}48%{opacity:1;transform:translateY(-1.4px) scale(.99,1.08);filter:none}75%{transform:translateY(.35px) scale(1.01,.98)}}
.juStreamingResponse [data-writing=true] .author svg{animation:StreamingResponsetype .76s ease-in-out infinite;transform-origin:50% 88%}
@keyframes StreamingResponsetype{20%{transform:scale(1.09,.89)}53%{transform:translateY(-2px) scale(.95,1.09)}83%{transform:scale(1.035,.96)}}
.juStreamingResponse .disc svg{transition:transform .32s var(--bounceAI)}
.juStreamingResponse .disc:active svg{transform:scale(.82,1.08)}
@keyframes StreamingResponseink{0%{opacity:0;filter:blur(4px)}56%{opacity:.95;filter:blur(.4px)}100%{opacity:1;filter:none}}
.juStreamingResponse .message i{display:inline-block;position:relative;width:0;height:9px;vertical-align:middle;pointer-events:none}
.juStreamingResponse .message b{position:absolute;inset:0 auto 0 1px;width:9px;background:#977aff;border-radius:50%;animation:StreamingResponsepulse .72s ease-in-out infinite alternate}
@keyframes StreamingResponsepulse{to{transform:scale(.85,1.14);opacity:.76}}
.juStreamingResponse .sr{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}

.juStreamingResponse button[aria-label=Pause] rect{transform-box:fill-box;transform-origin:center;animation:StreamingResponsebars .42s both}
.juStreamingResponse button[aria-label=Pause] rect:last-child{animation-delay:55ms}
@keyframes StreamingResponsebars{0%{transform:translateY(1.5px) scale(1.24,.52)}48%{transform:translateY(-1px) scale(.94,1.12)}74%{transform:scale(1.04,.95)}}
.juStreamingResponse button:focus-visible{outline-offset:2px}
.juStreamingResponse:has(button:focus-visible) *, .juStreamingResponse button:focus-visible{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.juStreamingResponse, .juStreamingResponse *, .juStreamingResponse *::after, .juStreamingResponse *::before{animation:none!important;transition:none!important}}

`}</style>
      <div className="shell">
        <div
          className="head"
          data-writing={!!(playing || streaming)}
          data-ready={live ? !streaming : end}
        >
          <span className="author">
            <svg aria-hidden="true" width="29" height="29" viewBox="0 0 40 40">
              <path
                fill="#9674ff"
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
          <span
            key={live ? String(streaming) : end ? "end" : String(playing)}
            className="pop"
          >
            {live
              ? streaming
                ? "Writing"
                : "Response"
              : end
                ? "Response"
                : playing
                  ? "Writing"
                  : n
                    ? "Paused"
                    : "Draft reply"}
          </span>
          {!live && (
            <button
              type="button"
              className="disc"
              disabled={!parts.length}
              aria-label={end ? "Replay" : playing ? "Pause" : "Play response"}
              onClick={toggle}
            >
              <span className="pop" key={end ? "end" : String(playing)}>
                {end ? (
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
                ) : playing ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="25"
                    height="25"
                    aria-hidden="true"
                    data-color="currentColor"
                    viewBox="-12 -12 24 24"
                    style={{ overflow: "visible" }}
                  >
                    <g xmlns="http://www.w3.org/2000/svg">
                      <rect
                        x="-4.2"
                        y="-4.89"
                        width="3.12"
                        height="9.78"
                        rx="1.56"
                        fill="currentColor"
                      />
                      <rect
                        x="1.08"
                        y="-4.89"
                        width="3.12"
                        height="9.78"
                        rx="1.56"
                        fill="currentColor"
                      />
                    </g>
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="23"
                    height="23"
                    aria-hidden="true"
                    data-color="currentColor"
                    viewBox="-12 -12 24 24"
                    style={{ overflow: "visible" }}
                  >
                    <g xmlns="http://www.w3.org/2000/svg">
                      <path
                        fill="currentColor"
                        d="M-3.64-3.82Q-3.64-6.41-1.19-5.08L5.02-1.56Q7.57 0 5.02 1.56L-1.19 5.08Q-3.64 6.41-3.64 3.82Z"
                      />
                      <g opacity="0">
                        <rect
                          x="-4.2"
                          y="-4.89"
                          width="3.12"
                          height="9.78"
                          rx="1.55"
                          fill="currentColor"
                        />
                      </g>
                      <g opacity="0">
                        <rect
                          x="1.08"
                          y="-4.89"
                          width="3.12"
                          height="9.78"
                          rx="1.55"
                          fill="currentColor"
                        />
                      </g>
                    </g>
                  </svg>
                )}
              </span>
            </button>
          )}
        </div>
        <div
          ref={viewport}
          className="message"
          onScroll={(e) => {
            const el = e.currentTarget;
            follow.current =
              el.scrollHeight - el.scrollTop - el.clientHeight < 24;
          }}
          aria-hidden="true"
        >
          {visible === 0 && !live && !playing ? (
            <span className="muted">What changed in this build?</span>
          ) : (
            parts.slice(0, visible).map((part, i) => (
              <span key={i} className={live ? "piece" : "piece unit"}>
                {part}
              </span>
            ))
          )}
          {(playing || streaming) && (
            <i key="ink" ref={cursor}>
              <b />
            </i>
          )}
        </div>
        <span className="sr" role="status">
          {live
            ? !streaming
              ? text
              : "Writing"
            : end
              ? text
              : playing
                ? "Writing"
                : "Ready"}
        </span>
      </div>
    </div>
  );
}
