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
import { JellyArchive } from "madeofjelly";

type Props = {
  count: number;
  onClear: () => void;
  onArchive: () => Promise<void>;
};
export function BulkActions({ count, onClear, onArchive }: Props) {
  const [busy, set] = React.useState(false),
    [error, fail] = React.useState(false);
  if (count <= 0) return null;
  return (
    <div className="juBulkActions">
      <style dangerouslySetInnerHTML={{ __html: `
.juBulkActions{--surface:var(--jelly-fill,#f4f4f6);--ink:var(--jelly-ink,#1b1b20);--spring:cubic-bezier(.21,1.53,.36,1);position:relative;display:inline-flex;align-items:center;justify-content:center;max-width:100%;color:var(--ink);font:inherit;font-size:15px;font-weight:570;letter-spacing:-.025em;line-height:1.25;text-align:left}
.juBulkActions, .juBulkActions *{box-sizing:border-box}
.juBulkActions button,.juBulkActions input,.juBulkActions select,.juBulkActions textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;margin:0;background:none;min-width:0}
.juBulkActions input,.juBulkActions textarea{font-weight:450;font-size:16px}
.juBulkActions button,.juBulkActions .row{display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.juBulkActions button{cursor:pointer;padding:0 15px;min-height:40px;border-radius:99px;transition:transform .4s var(--spring),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juBulkActions button:disabled{opacity:.48;cursor:default}
.juBulkActions button:hover:not(:disabled){background:#9595aa16}
.juBulkActions button:active:not(:disabled){transform:scale(.94,.87);transition-duration:.1s}
.juBulkActions :focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juBulkActions input:focus,.juBulkActions textarea:focus{outline:none}
.juBulkActions .shell{max-width:100%;background:var(--surface);border-radius:24px;min-height:44px;transition:box-shadow .22s,transform .38s var(--spring)}
.juBulkActions .round{width:36px;min-height:36px;padding:0;flex:none}
.juBulkActions .pop{animation:BulkActionsPop .42s var(--spring)}
.juBulkActions .fail{color:#dd385e;font-size:13px}
.juBulkActions [hidden]{display:none!important}
@keyframes BulkActionsPop{from{opacity:0;transform:translateY(5px) scale(.89);filter:blur(3px)}}
.juBulkActions .shell{padding:4px 4px 4px 10px;gap:5px;font-size:14px}.juBulkActions strong{display:grid;place-items:center;width:26px;height:26px;font-size:13px;font-variant-numeric:tabular-nums;background:#9273fc;color:white;border-radius:50%}.juBulkActions .shell button{padding:0 9px;min-height:36px;gap:6px}
.juBulkActions .shell .round{padding:0;margin-left:-5px;font-size:19px;line-height:1}
.juBulkActions .archiveLabel{display:grid;place-items:center}
.juBulkActions .archiveLabel:before{content:"Archive";visibility:hidden;grid-area:1/1}
.juBulkActions .archiveLabel>span{grid-area:1/1}
@media(prefers-reduced-motion:reduce){.juBulkActions, .juBulkActions *{transition:none!important;animation:none!important}}` }} />
      <div className="row shell pop" role="group" aria-label="Selected items">
        <strong
          key={count}
          className="pop"
          style={
            count > 99
              ? { width: "auto", minWidth: 26, padding: "0 5px" }
              : undefined
          }
        >
          {count}
        </strong>
        selected
        <button
          type="button"
          disabled={busy}
          onClick={async () => {
            fail(false);
            set(true);
            try {
              await onArchive();
            } catch {
              fail(true);
            } finally {
              set(false);
            }
          }}
        >
          <JellyArchive trigger="hover" size={18} />
          <span className="archiveLabel">
            <span>{busy ? "…" : error ? "Retry" : "Archive"}</span>
          </span>
        </button>
        <button
          type="button"
          className="round"
          aria-label="Clear selection"
          disabled={busy}
          onClick={onClear}
        >
          ×
        </button>
      </div>
    </div>
  );
}
