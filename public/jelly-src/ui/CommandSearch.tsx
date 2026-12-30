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
type Props = { items?: string[]; onSelect?: (action: string) => void };
export function CommandSearch({
  items = ["New project", "Invite people", "Open settings"],
  onSelect,
}: Props) {
  const [open, set] = React.useState(false);
  const [q, query] = React.useState("");
  const [cursor, move] = React.useState(0);
  const [chosen, choose] = React.useState("");
  const input = React.useRef<HTMLInputElement>(null);
  const id = React.useId();
  const found = items
    .filter((x) => x.toLowerCase().includes(q.toLowerCase().trim()))
    .slice(0, 3);
  const active = Math.min(cursor, found.length - 1);
  function close() {
    set(false);
    query("");
    move(0);
    input.current?.blur();
  }
  function pick(x: string) {
    choose(x);
    close();
    onSelect?.(x);
  }

  return (
    <div className="juCommandSearch">
      <style>{`
.juCommandSearch{--inkAI:var(--jelly-ink,#1b1b21);--baseAI:var(--jelly-fill,#fff);--softAI:color-mix(in srgb,var(--inkAI) 5.5%,var(--baseAI));--dimAI:color-mix(in srgb,var(--inkAI) 62%,var(--baseAI));--bounceAI:cubic-bezier(.19,1.58,.33,1);display:inline-grid;grid-template-columns:minmax(0,1fr);max-width:100%;position:relative;letter-spacing:-.024em;text-align:left;font-weight:570;font-size:15px;line-height:1.25;color:var(--inkAI)}
.juCommandSearch *,.juCommandSearch *::before,.juCommandSearch *::after{box-sizing:border-box}
.juCommandSearch .shell{display:flex;align-items:center;position:relative;background:var(--baseAI);color:inherit;padding:11px 14px;gap:10px;border-radius:28px;min-width:0;max-width:100%}
.juCommandSearch button,.juCommandSearch input{font:inherit;color:inherit;letter-spacing:inherit;min-width:0;outline-offset:3px}
.juCommandSearch button{cursor:pointer;touch-action:manipulation;display:inline-flex;justify-content:center;align-items:center;gap:6px;user-select:none;-webkit-tap-highlight-color:transparent;border:none;background:none;padding:0;transition:transform .29s var(--bounceAI),background-color .22s,color .22s}
.juCommandSearch button:focus-visible{outline:2px solid var(--dimAI)}
@media(hover:hover) and (pointer:fine){.juCommandSearch button:hover:not(:disabled){transform:scale(1.023)}}
.juCommandSearch button:active:not(:disabled){transform:scale(1.015,.91);transition-duration:105ms;transition-timing-function:cubic-bezier(.23,1,.32,1)}
.juCommandSearch button:disabled{cursor:default}
.juCommandSearch svg{display:block;flex:none}
.juCommandSearch .disc{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--softAI)}
@media(hover:hover) and (pointer:fine){.juCommandSearch .disc:hover{background:color-mix(in srgb,var(--inkAI) 10%,var(--baseAI))}}
.juCommandSearch .stack{display:grid;gap:3px;min-width:0;text-align:left}
.juCommandSearch small{font-size:12.5px;font-weight:510;color:var(--dimAI);letter-spacing:-.014em;line-height:1.3}
.juCommandSearch .pop{display:inline-flex;align-items:center;gap:5px;animation:CommandSearchRise .29s both}
.juCommandSearch .cut{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
.juCommandSearch .muted{color:var(--dimAI)}
@keyframes CommandSearchRise{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.02,.92)}46%{opacity:1;filter:blur(0);transform:translateY(-1px) scale(.994,1.045)}72%{transform:translateY(.4px) scale(1.01,.982)}100%{transform:none}}

.juCommandSearch .shell{display:block;width:248px;border-radius:24px;padding:9px 11px}
.juCommandSearch .bar{display:flex;align-items:center;gap:9px;padding-left:4px}
.juCommandSearch input{flex:1;outline:none;border:none;padding:0;background:none;font-size:14px}
.juCommandSearch input::placeholder{color:var(--dimAI)}
.juCommandSearch .bar:has(input:focus-visible) button{background:var(--baseAI)}
.juCommandSearch .bar button svg{transition:transform .32s var(--bounceAI)}
@media(hover:hover) and (pointer:fine){.juCommandSearch [data-open=false] .bar button:hover svg{transform:translate(-1.3px,1px)}}
.juCommandSearch [data-open=false] .bar button:active svg{transform:translate(1px,2px) scale(1.08,.81)}
.juCommandSearch .bar button{width:32px;height:32px;flex:none;border-radius:50%;background:var(--softAI)}
.juCommandSearch .drawer{display:grid;grid-template-rows:0fr;visibility:hidden;opacity:0;transition:grid-template-rows .31s cubic-bezier(.18,.91,.26,1),opacity .2s,visibility 0s .31s}
.juCommandSearch [data-open=true] .drawer{grid-template-rows:1fr;visibility:visible;opacity:1;transition-delay:0s}
.juCommandSearch [role=listbox]{overflow:hidden}
.juCommandSearch [role=option]{width:100%;padding:6px 12px;justify-content:flex-start;border-radius:18px;font-size:13px}
.juCommandSearch [role=option]:first-child{margin-top:5px}
.juCommandSearch [role=option]::before{content:attr(data-mark);width:7px;height:7px;flex:none;background:#9977ff;border-radius:50%;opacity:0}
.juCommandSearch [aria-selected=true]{background:var(--softAI)}
.juCommandSearch [aria-selected=true]::before{opacity:1}
.juCommandSearch .bar:has(input:focus-visible){background:var(--softAI);border-radius:18px}
.juCommandSearch small{display:block;padding:7px 9px}

.juCommandSearch button[aria-label=Pause] rect{transform-box:fill-box;transform-origin:center;animation:CommandSearchbars .42s both}
.juCommandSearch button[aria-label=Pause] rect:last-child{animation-delay:55ms}
@keyframes CommandSearchbars{0%{transform:translateY(1.5px) scale(1.24,.52)}48%{transform:translateY(-1px) scale(.94,1.12)}74%{transform:scale(1.04,.95)}}
.juCommandSearch button:focus-visible{outline-offset:2px}
.juCommandSearch:has(button:focus-visible) *, .juCommandSearch button:focus-visible{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.juCommandSearch, .juCommandSearch *, .juCommandSearch *::after, .juCommandSearch *::before{animation:none!important;transition:none!important}}

`}</style>
      <div
        className="shell"
        data-open={open}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) close();
        }}
      >
        <div className="bar">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="21"
            height="21"
            aria-hidden="true"
            data-color="#977AFF"
            viewBox="-12 -12 24 24"
            style={{ overflow: "visible" }}
          >
            <g xmlns="http://www.w3.org/2000/svg">
              <path
                d="M3.46 3.46 8.12 8.12"
                fill="none"
                stroke="#977AFF"
                strokeWidth="5.05"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="-1.98" cy="-1.98" r="8.87" fill="#977AFF" />
              <g opacity=".48">
                <circle cx="-1.98" cy="-1.98" r="5.4" fill="white" />
              </g>
              <path
                d="M-5-2.2Q-4.8-4.5-2.38-5"
                fill="none"
                stroke="white"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <g opacity="0">
                <path
                  fill="#FFC544"
                  d="M0-3Q.42-.42 3 0Q.42.42 0 3Q-.42.42-3 0Q-.42-.42 0-3Z"
                />
              </g>
            </g>
          </svg>
          <input
            ref={input}
            value={q}
            placeholder={chosen || "Find an action"}
            aria-label="Find an action"
            role="combobox"
            aria-controls={id}
            aria-expanded={open}
            aria-autocomplete="list"
            aria-activedescendant={
              open && active >= 0 ? id + active : undefined
            }
            onFocus={() => set(true)}
            onChange={(e) => {
              query(e.target.value);
              move(0);
              set(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                close();
              }
              if (e.key === "Enter" && found[active]) {
                e.preventDefault();
                pick(found[active]);
              }
              if (
                (e.key === "ArrowUp" || e.key === "ArrowDown") &&
                found.length
              ) {
                e.preventDefault();
                move(
                  (active + (e.key === "ArrowUp" ? -1 : 1) + found.length) %
                    found.length,
                );
              }
            }}
          />
          <button
            type="button"
            aria-label={open ? "Close search" : "Open search"}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => (open ? close() : input.current?.focus())}
          >
            <span className="pop" key={String(open)}>
              {open ? (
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
                    <path
                      d="M-7-7L7 7"
                      stroke="currentColor"
                      strokeWidth="4.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                    <path
                      d="M-7 7L7-7"
                      stroke="currentColor"
                      strokeWidth="4.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </g>
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  aria-hidden="true"
                  data-color="currentColor"
                  viewBox="-12 -12 24 24"
                  style={{ overflow: "visible" }}
                >
                  <g xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M9-7.6V-2Q9 2.65 4 2.65H-8.7"
                      stroke="currentColor"
                      strokeWidth="3.95"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                    <path
                      d="M-2.95-3.1L-8.7 2.65-2.95 8.4"
                      stroke="currentColor"
                      strokeWidth="3.95"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </g>
                </svg>
              )}
            </span>
          </button>
        </div>
        <div className="drawer">
          <div role="listbox" id={id} aria-label="Actions" aria-hidden={!open}>
            {found.length ? (
              found.map((x, i) => (
                <button
                  type="button"
                  role="option"
                  key={x}
                  id={id + i}
                  aria-selected={active === i}
                  tabIndex={-1}
                  style={{ animationDelay: i * 40 + "ms" }}
                  onMouseDown={(e) => e.preventDefault()}
                  onPointerMove={() => move(i)}
                  onClick={() => pick(x)}
                >
                  <span className="cut">{x}</span>
                </button>
              ))
            ) : (
              <small>No matches</small>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
