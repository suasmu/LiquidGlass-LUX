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
import {
  JellyBookmark,
  JellyLike,
  JellyStar,
  JellyThumbsUp,
} from "madeofjelly";

type Props = { initial?: string[]; onChange?: (keys: string[]) => void };
export function ReactionBar({ onChange, initial = [] }: Props) {
  const [active, set] = React.useState(initial);
  const refs = React.useRef<Array<import("madeofjelly").JellyHandle | null>>(
    [],
  );
  const items = [JellyLike, JellyStar, JellyThumbsUp, JellyBookmark];
  return (
    <div className="juReactionBar">
      <style dangerouslySetInnerHTML={{ __html: `
.juReactionBar{--surface:var(--jelly-fill,#f4f4f6);--ink:var(--jelly-ink,#1b1b20);--spring:cubic-bezier(.21,1.53,.36,1);position:relative;display:inline-flex;align-items:center;justify-content:center;max-width:100%;color:var(--ink);font:inherit;font-size:15px;font-weight:570;letter-spacing:-.025em;line-height:1.25;text-align:left}
.juReactionBar, .juReactionBar *{box-sizing:border-box}
.juReactionBar button,.juReactionBar input,.juReactionBar select,.juReactionBar textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;margin:0;background:none;min-width:0}
.juReactionBar input,.juReactionBar textarea{font-weight:450;font-size:16px}
.juReactionBar button,.juReactionBar .row{display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.juReactionBar button{cursor:pointer;padding:0 15px;min-height:40px;border-radius:99px;transition:transform .4s var(--spring),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juReactionBar button:disabled{opacity:.48;cursor:default}

.juReactionBar button:active:not(:disabled){transform:scale(.94,.87);transition-duration:.1s}
.juReactionBar :focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juReactionBar input:focus,.juReactionBar textarea:focus{outline:none}
.juReactionBar .shell{max-width:100%;background:var(--surface);border-radius:24px;min-height:44px;transition:box-shadow .22s,transform .38s var(--spring)}
.juReactionBar [hidden]{display:none!important}
@keyframes ReactionBarPop{from{opacity:0;transform:translateY(5px) scale(.89);filter:blur(3px)}}
.juReactionBar .shell{gap:1px;padding:5px}.juReactionBar .reaction{position:relative;display:grid;place-items:center;width:42px;height:42px;padding:0;transition:translate .34s var(--spring),scale .34s var(--spring)}
.juReactionBar .reaction button{position:absolute;inset:0;width:100%}.juReactionBar .reaction:active{scale:.88}.juReactionBar button:after{content:"";position:absolute;bottom:0;width:5px;height:5px;background:var(--tone);border-radius:5px;scale:0;transition:scale .35s var(--spring)}
.juReactionBar button[aria-pressed=true]:after{scale:1}
@media(hover:hover){.juReactionBar .reaction:hover{translate:0 -8px;scale:1.21}.juReactionBar .reaction:has(+.reaction:hover),.juReactionBar .reaction:hover+.reaction{translate:0 -3px;scale:1.06}}
.juReactionBar .reaction,.juReactionBar .reaction button{border-radius:50%}
.juReactionBar .reaction button:hover:not(:disabled){background:transparent}
.juReactionBar .reaction:before{position:absolute;content:"";inset:0;border-radius:50%;background:color-mix(in srgb,var(--tone) 15%,transparent);transform:scale(.48);opacity:0;transition:opacity .2s,transform .38s var(--spring)}
.juReactionBar .reaction:hover:before{transform:scale(1);opacity:1}
.juReactionBar .reaction>span{position:relative;pointer-events:none}

@media(prefers-reduced-motion:reduce){.juReactionBar, .juReactionBar *{transition:none!important;animation:none!important}}` }} />
      <div className="row shell" role="group" aria-label="Reactions">
        {items.map((Icon, i) => {
          const key = ["Like", "Star", "Helpful", "Save"][i],
            on = active.includes(key);
          return (
            <span
              key={key}
              className="reaction"
              style={
                {
                  "--tone": ["#ff375f", "#ffb020", "#299aff", "#ff9920"][i],
                } as React.CSSProperties
              }
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") refs.current[i]?.play();
              }}
            >
              <Icon
                trigger="manual"
                size={26}
                ref={(el: import("madeofjelly").JellyHandle | null) => {
                  refs.current[i] = el;
                }}
              />
              <button
                type="button"
                aria-label={key}
                aria-pressed={on}
                onClick={() => {
                  refs.current[i]?.play();
                  const next = on
                    ? active.filter((x) => x !== key)
                    : [...active, key];
                  set(next);
                  onChange?.(next);
                }}
              ></button>
            </span>
          );
        })}
      </div>
    </div>
  );
}
