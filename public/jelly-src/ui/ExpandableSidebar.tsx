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
  JellyHome,
  JellyInbox,
  JellySettings,
  JellySidebar,
} from "madeofjelly";
export function ExpandableSidebar({
  items = ["Home", "Inbox", "Settings"],
  onSelect,
}: {
  items?: string[];
  onSelect?: (index: number) => void;
}) {
  const [open, toggle] = React.useState(true),
    [selected, set] = React.useState(0);

  return (
    <div className="juExpandableSidebar">
      <style>{`
.juExpandableSidebar{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juExpandableSidebar,.juExpandableSidebar *{box-sizing:border-box}
.juExpandableSidebar :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juExpandableSidebar button,.juExpandableSidebar .jr{display:flex;gap:7px;align-items:center}
.juExpandableSidebar button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juExpandableSidebar button:hover{background-color:var(--fog)}
.juExpandableSidebar button:active{scale:.91 .85;transition-duration:.09s}
.juExpandableSidebar button:disabled{opacity:.45;cursor:default}
.juExpandableSidebar :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juExpandableSidebar .roundJ{flex:none;width:36px;height:36px;padding:0}
.juExpandableSidebar .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juExpandableSidebar .softJ{background:var(--fog)}
.juExpandableSidebar .mutedJ{opacity:.63;font-size:12px}
.juExpandableSidebar .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juExpandableSidebar.stackJ{flex-direction:column;align-items:stretch}
.juExpandableSidebar .popJ{animation:ExpandableSidebarpop .46s both}
@keyframes ExpandableSidebarpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juExpandableSidebar{padding:0;background:none;width:auto;box-shadow:none!important}.juExpandableSidebar aside{padding:7px;background:var(--paperJ);border-radius:22px;box-shadow:0 2px 6px #16152d0d;transition:width .45s var(--give);max-width:100%;overflow:auto;max-height:195px}.juExpandableSidebar button{justify-content:flex-start;width:100%;gap:11px;height:39px;border-radius:15px;white-space:nowrap;overflow:hidden}.juExpandableSidebar button[aria-pressed=true]{background:var(--fog)}.juExpandableSidebar button:first-child{margin-bottom:5px}
.juExpandableSidebar button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juExpandableSidebar button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juExpandableSidebar button:disabled{scale:1}
.juExpandableSidebar button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juExpandableSidebar button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juExpandableSidebar .jr>svg,.juExpandableSidebar button>svg{flex-shrink:0}
.juExpandableSidebar aside{overflow-x:hidden}.juExpandableSidebar button>*{flex-shrink:0}.juExpandableSidebar button .popJ{min-width:0;overflow:hidden;text-overflow:ellipsis;flex-shrink:1}.juExpandableSidebar button{padding-inline:9px}.juExpandableSidebar button:hover{background:#977aff1c}
@media(prefers-reduced-motion:reduce){.juExpandableSidebar,.juExpandableSidebar *,.juExpandableSidebar *::after,.juExpandableSidebar *::before{transition:none!important;animation:none!important}}`}</style>
      <aside style={{ width: open ? 192 : 54 }}>
        <button
          type="button"
          aria-label="Toggle sidebar"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          <JellySidebar size={22} />
          {open && <span className="popJ">Workspace</span>}
        </button>
        {items.map((x, i) => {
          const Icon = [JellyHome, JellyInbox, JellySettings][i % 3];
          return (
            <button
              type="button"
              key={x}
              aria-label={x}
              aria-pressed={i === selected}
              onClick={() => {
                set(i);
                onSelect?.(i);
              }}
            >
              <Icon size={20} />
              {open && <span className="popJ">{x}</span>}
            </button>
          );
        })}
      </aside>
    </div>
  );
}
