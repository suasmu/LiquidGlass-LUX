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
import { JellyBell, JellyHandle } from "madeofjelly";

type Props = {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (enabled: boolean) => void;
  label?: string;
};
export function NotificationToggle({
  checked,
  defaultChecked = true,
  onChange,
  label = "Notifications",
}: Props) {
  const [local, set] = React.useState(defaultChecked),
    on = checked ?? local;
  const bell = React.useRef<JellyHandle>(null);
  const previous = React.useRef(on);
  const useLayout = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;
  useLayout(() => {
    if (previous.current === on) return;
    previous.current = on;
    if (on) bell.current?.play();
    else bell.current?.reset();
  }, [on]);
  return (
    <div className="juNotificationToggle">
      <style>{`
.juNotificationToggle{--surface:var(--jelly-fill,#f4f4f6);--ink:var(--jelly-ink,#1b1b20);--spring:cubic-bezier(.21,1.53,.36,1);position:relative;display:inline-flex;align-items:center;justify-content:center;max-width:100%;color:var(--ink);font:inherit;font-size:15px;font-weight:570;letter-spacing:-.025em;line-height:1.25;text-align:left}
.juNotificationToggle, .juNotificationToggle *{box-sizing:border-box}
.juNotificationToggle button,.juNotificationToggle input,.juNotificationToggle select,.juNotificationToggle textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;margin:0;background:none;min-width:0}
.juNotificationToggle input,.juNotificationToggle textarea{font-weight:450;font-size:16px}
.juNotificationToggle button,.juNotificationToggle .row{display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.juNotificationToggle button{cursor:pointer;padding:0 15px;min-height:40px;border-radius:99px;transition:transform .4s var(--spring),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juNotificationToggle button:disabled{opacity:.48;cursor:default}
.juNotificationToggle button:hover:not(:disabled){background:#9595aa16}
.juNotificationToggle button.shell:active:not(:disabled){transform:none}
.juNotificationToggle :focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juNotificationToggle input:focus,.juNotificationToggle textarea:focus{outline:none}
.juNotificationToggle .shell{max-width:100%;background:var(--surface);border-radius:24px;min-height:44px;transition:box-shadow .22s,transform .38s var(--spring)}
.juNotificationToggle [hidden]{display:none!important}
@keyframes NotificationTogglePop{from{opacity:0;transform:translateY(5px) scale(.89);filter:blur(3px)}}

.juNotificationToggle .track{margin-left:6px;border-radius:40px;width:41px;height:25px;background:#a2a1a875;transition:background .26s;position:relative}
.juNotificationToggle .track i{display:block;position:absolute;inset:3px auto 3px 3px;background:white;width:19px;border-radius:30px;box-shadow:0 1px 3px #0002;transition:transform .45s var(--spring),width .3s var(--spring)}
.juNotificationToggle [aria-checked=true] .track{background:#20c68b}
.juNotificationToggle [aria-checked=true] i{transform:translateX(16px)}
.juNotificationToggle button:active i{width:24px}
.juNotificationToggle [aria-checked=true]:active i{transform:translateX(11px)}

@media(prefers-reduced-motion:reduce){.juNotificationToggle, .juNotificationToggle *{transition:none!important;animation:none!important}}`}</style>
      <button
        type="button"
        className="shell"
        role="switch"
        aria-checked={on}
        onClick={() => {
          set(!on);
          onChange?.(!on);
        }}
      >
        <JellyBell trigger="manual" size={22} ref={bell} />
        {label}
        <span className="track">
          <i />
        </span>
      </button>
    </div>
  );
}
