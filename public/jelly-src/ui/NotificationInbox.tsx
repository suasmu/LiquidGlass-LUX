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
import { JellyBell } from "madeofjelly";
export function NotificationInbox({
  items = ["Alex mentioned you", "New comment", "Build complete"],
  onRead,
}: {
  items?: string[];
  onRead?: (indices: number[]) => void;
}) {
  const [keys, setKeys] = React.useState<string[]>([]);
  const occurrences = new Map<string, number>();
  const ids = items.map((label) => {
    const order = occurrences.get(label) ?? 0;
    occurrences.set(label, order + 1);
    return JSON.stringify([label, order]);
  });
  const selected = new Set(keys);
  const read = ids.flatMap((id, i) => (selected.has(id) ? [i] : []));
  function set(indices: number[]) {
    setKeys(indices.map((i) => ids[i]));
  }
  function emit(next: number[]) {
    set(next);
    onRead?.(next);
  }

  return (
    <div className="juNotificationInbox stackJ">
      <style>{`
.juNotificationInbox{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juNotificationInbox,.juNotificationInbox *{box-sizing:border-box}
.juNotificationInbox :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juNotificationInbox button,.juNotificationInbox .jr{display:flex;gap:7px;align-items:center}
.juNotificationInbox button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juNotificationInbox button:hover{background-color:var(--fog)}
.juNotificationInbox button:active{scale:.91 .85;transition-duration:.09s}
.juNotificationInbox button:disabled{opacity:.45;cursor:default}
.juNotificationInbox :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juNotificationInbox .roundJ{flex:none;width:36px;height:36px;padding:0}
.juNotificationInbox .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juNotificationInbox .softJ{background:var(--fog)}
.juNotificationInbox .mutedJ{opacity:.63;font-size:12px}
.juNotificationInbox .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juNotificationInbox.stackJ{flex-direction:column;align-items:stretch}
.juNotificationInbox .popJ{animation:NotificationInboxpop .46s both}
@keyframes NotificationInboxpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}

.juNotificationInbox{padding:10px;gap:5px}
.juNotificationInbox .jr{min-height:36px;padding:0 2px 0 8px;gap:7px}
.juNotificationInbox .count{display:inline-grid;place-items:center;min-width:22px;height:22px;flex:none;font:700 12px/1 DM,system-ui;letter-spacing:0;font-variant-numeric:tabular-nums;color:white;background:#ff4769;border-radius:20px;padding-inline:5px}
.juNotificationInbox .mutedJ{margin-left:auto;white-space:nowrap}
.juNotificationInbox .events{max-height:114px;overflow:auto}
.juNotificationInbox .events button{justify-content:flex-start;gap:11px;width:100%;text-align:left;padding:0 12px 0 15px;min-height:38px;font-size:13px;transition:background-color .18s,opacity .24s,scale .35s var(--give)}
.juNotificationInbox .events i{width:8px;height:8px;border-radius:50%;background:#339cff;flex:none;transition:scale .42s var(--give)}
.juNotificationInbox .events button[aria-pressed=true] i{scale:0}
.juNotificationInbox .events button[aria-pressed=true]:not(:hover){opacity:.58}

@media(prefers-reduced-motion:reduce){.juNotificationInbox,.juNotificationInbox *,.juNotificationInbox *::after,.juNotificationInbox *::before{transition:none!important;animation:none!important}}`}</style>
      <div className="jr">
        <JellyBell size={21} />
        Inbox{" "}
        <span className="count" aria-live="polite">
          <span key={items.length - read.length} className="popJ">
            {items.length - read.length}
          </span>
        </span>
        <button
          type="button"
          className="mutedJ"
          disabled={read.length === items.length}
          onClick={() => emit(items.map((_, i) => i))}
        >
          Read all
        </button>
      </div>
      <div className="events">
        {items.map((x, i) => {
          let seen = read.includes(i);
          return (
            <button
              type="button"
              key={ids[i]}
              aria-pressed={seen}
              onClick={() =>
                emit(seen ? read.filter((n) => n !== i) : [...read, i])
              }
            >
              <i />
              <span className="growJ">{x}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
