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
import { JellyAgent, JellyReply, JellySend } from "madeofjelly";
export function FollowUpComposer({
  answer = "Three results found.",
  onSend,
}: {
  answer?: string;
  onSend?: (message: string) => void | Promise<void>;
}) {
  const [open, toggle] = React.useState(false),
    [text, set] = React.useState(""),
    [status, update] = React.useState("");
  const pending = React.useRef(false);
  async function send() {
    if (!text.trim() || pending.current) return;
    pending.current = true;
    update("Sending");
    try {
      await onSend?.(text.trim());
      update("Sent");
      set("");
      toggle(false);
    } catch {
      update("Try again");
    } finally {
      pending.current = false;
    }
  }

  return (
    <div className="juFollowUpComposer stackJ" aria-busy={status === "Sending"}>
      <style>{`
.juFollowUpComposer{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juFollowUpComposer,.juFollowUpComposer *{box-sizing:border-box}
.juFollowUpComposer :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juFollowUpComposer button,.juFollowUpComposer .jr{display:flex;gap:7px;align-items:center}
.juFollowUpComposer button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juFollowUpComposer button:hover{background-color:var(--fog)}
.juFollowUpComposer button:active{scale:.91 .85;transition-duration:.09s}
.juFollowUpComposer button:disabled{opacity:.45;cursor:default}
.juFollowUpComposer :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juFollowUpComposer .roundJ{flex:none;width:36px;height:36px;padding:0}
.juFollowUpComposer .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juFollowUpComposer .softJ{background:var(--fog)}
.juFollowUpComposer .mutedJ{opacity:.63;font-size:12px}
.juFollowUpComposer .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juFollowUpComposer.stackJ{flex-direction:column;align-items:stretch}
.juFollowUpComposer .popJ{animation:FollowUpComposerpop .46s both}
@keyframes FollowUpComposerpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juFollowUpComposer form{padding:5px 5px 5px 14px;border-radius:30px;transform-origin:left bottom}
.juFollowUpComposer button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juFollowUpComposer button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juFollowUpComposer button:disabled{scale:1}
.juFollowUpComposer button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juFollowUpComposer button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juFollowUpComposer .jr>svg,.juFollowUpComposer button>svg{flex-shrink:0}
.juFollowUpComposer form{gap:8px;padding:5px 5px 5px 13px}.juFollowUpComposer form:focus-within{background:color-mix(in srgb,var(--inkJ) 9%,transparent)}.juFollowUpComposer form input:focus-visible{outline:none}.juFollowUpComposer .jr{min-height:25px}
.juFollowUpComposer .jr{min-width:0;overflow-wrap:anywhere}
@media(prefers-reduced-motion:reduce){.juFollowUpComposer,.juFollowUpComposer *,.juFollowUpComposer *::after,.juFollowUpComposer *::before{transition:none!important;animation:none!important}}`}</style>
      <div className="jr">
        <JellyAgent size={24} />
        {answer}
      </div>
      {open ? (
        <form
          className="jr popJ softJ"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <input
            autoFocus
            readOnly={status === "Sending"}
            className="growJ"
            value={text}
            aria-label="Follow-up"
            placeholder="Ask a follow-up"
            onKeyDown={(e) => {
              if (e.key === "Escape" && !e.nativeEvent.isComposing) {
                e.stopPropagation();
                toggle(false);
              }
            }}
            onChange={(e) => set(e.target.value)}
          />
          <button
            type="button"
            disabled={!text.trim() || status === "Sending"}
            aria-label="Send"
            className="roundJ darkJ"
            onClick={send}
          >
            <JellySend size={19} color="#FFFFFF" />
          </button>
        </form>
      ) : (
        <button
          type="button"
          className="softJ"
          onClick={() => {
            toggle(true);
            if (!pending.current) update("");
          }}
        >
          <JellyReply size={18} />
          Follow up
        </button>
      )}
      {status && (
        <small role="status" className="popJ">
          {status}
        </small>
      )}
    </div>
  );
}
