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
import { JellyApproval, JellyCheck, JellyClose } from "madeofjelly";
export function ToolApproval({
  action,
  onDecision,
}: {
  action: string;
  onDecision: (allow: boolean) => Promise<void>;
}) {
  const [status, set] = React.useState("ask");
  async function decide(allow: boolean) {
    set("busy");
    try {
      await onDecision(allow);
      set(allow ? "Allowed" : "Denied");
    } catch {
      set("error");
    }
  }

  return (
    <div className="juToolApproval">
      <style>{`.juToolApproval{position:relative;color:var(--jelly-ink,#1c1c21);background:var(--jelly-fill,#fff);border-radius:23px;font:inherit;font-size:14px;font-weight:560;letter-spacing:-.025em;line-height:1.35;box-shadow:0 2px 8px #1212220c;max-width:100%;--snap:cubic-bezier(.2,1.35,.33,1);--pale:#90909e15}
.juToolApproval *,.juToolApproval{box-sizing:border-box}
.juToolApproval button,.juToolApproval a{color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;cursor:pointer;background:none;border:none;border-radius:15px;padding:0;transition:transform .36s var(--snap),background .18s; -webkit-tap-highlight-color:transparent}
.juToolApproval button:hover,.juToolApproval a:hover{background:var(--pale)}
.juToolApproval button:active,.juToolApproval a:active{transform:scale(.96,.92)}
.juToolApproval .line{display:flex;justify-content:flex-start;align-items:center;gap:8px}
.juToolApproval .end{margin-left:auto}
.juToolApproval .pad{padding:11px 15px}
.juToolApproval small{font-size:12px;font-weight:500;opacity:.65}
.juToolApproval .card{position:absolute;top:calc(100% + 8px);left:50%;translate:-50% 0;z-index:5;background:white;color:#19191d;box-shadow:0 12px 35px #19192819,0 2px 6px #19192809,inset 0 0 0 1px #19192809;padding:7px;width:min(236px,84vw);border-radius:21px;transform-origin:50% 0;animation:ToolApprovalopen .32s var(--snap)}
.juToolApproval .card.up{top:auto;bottom:calc(100% + 8px);transform-origin:50% 100%}
.juToolApproval .card .line{width:100%;padding:10px}
.juToolApproval .pop{animation:ToolApprovalopen .47s var(--snap)}
@keyframes ToolApprovalopen{from{opacity:0;filter:blur(3px);transform:scale(.86,.72)}45%{opacity:1;filter:blur(0);transform:scale(1.025,1.045)}72%{transform:scale(1,.985)}}
@media(prefers-reduced-motion:reduce){.juToolApproval *,.juToolApproval{transition:none!important;animation:none!important}}
.juToolApproval{width:245px;padding:16px}
.juToolApproval .buttons{margin-top:14px;min-height:37px}.juToolApproval .buttons[role=status]{justify-content:center;gap:6px}
.juToolApproval .buttons button{flex:1;background:var(--pale);padding:9px 10px;border-radius:22px}
.juToolApproval .buttons button:last-child{background:var(--jelly-ink,#19191f);color:var(--jelly-fill,#fff)}
.juToolApproval .buttons button:disabled{opacity:.6}`}</style>
      <div className="line">
        <JellyApproval size={23} />
        {action}
      </div>
      {status === "Allowed" || status === "Denied" ? (
        <div className="line buttons pop" role="status">
          {status === "Allowed" ? (
            <JellyCheck size={22} />
          ) : (
            <JellyClose size={22} />
          )}
          {status}
        </div>
      ) : (
        <>
          {status === "error" && (
            <small role="alert">Couldn’t save. Try again.</small>
          )}
          <div className="line buttons">
            {[false, true].map((yes) => (
              <button
                type="button"
                disabled={status === "busy"}
                key={String(yes)}
                onClick={() => decide(yes)}
              >
                {yes ? "Allow once" : "Deny"}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
