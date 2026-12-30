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
import { JellyMail, type JellyHandle } from "madeofjelly";
type Props = {
  onSubscribe: (email: string) => Promise<void>;
  successLabel?: string;
  className?: string;
};
export function Subscribe({
  onSubscribe,
  successLabel = "Check your inbox",
  className,
}: Props) {
  const [state, set] = React.useState<
    "idle" | "open" | "pending" | "error" | "done"
  >("idle");
  const [address, write] = React.useState("");
  const input = React.useRef<HTMLInputElement>(null);
  const openButton = React.useRef<HTMLButtonElement>(null);
  const icon = React.useRef<JellyHandle>(null);
  const busy = React.useRef(false);
  const form = React.useRef<HTMLFormElement>(null);
  const expanded = state !== "idle" && state !== "done";
  const pending = state === "pending";
  const errorId = React.useId();
  function restoreFocus() {
    const node = openButton.current;
    if (!node) return;
    node.dataset.restored = "true";
    node.focus({ preventScroll: true });
  }
  function reset() {
    set("idle");
    write("");
    icon.current?.reset();
    requestAnimationFrame(restoreFocus);
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!expanded || busy.current) return;
    busy.current = true;
    set("pending");
    const restore = form.current?.contains(document.activeElement);
    try {
      await onSubscribe(address.trim());
      set("done");
      write("");
      icon.current?.reset();
      requestAnimationFrame(() => {
        icon.current?.play();
        if (
          restore &&
          (document.activeElement === document.body ||
            form.current?.contains(document.activeElement))
        )
          restoreFocus();
      });
    } catch {
      set("error");
      requestAnimationFrame(() => input.current?.focus());
    } finally {
      busy.current = false;
    }
  }
  return (
    <form
      ref={form}
      data-jelly-sub={state}
      className={className}
      onSubmit={submit}
      onKeyDown={(e) => {
        if (e.key === "Escape" && !pending) {
          e.preventDefault();
          reset();
        }
      }}
    >
      <style>{`
 [data-jelly-sub]{position:relative;display:flex;align-items:center;box-sizing:border-box;border-radius:99px;background:var(--jelly-fill,#f3f3f5);color:var(--jelly-ink,#19191e);font:inherit;font-size:15px;font-weight:620;letter-spacing:-.02em;width:146px;max-width:100%;height:44px;padding:0;margin:0;min-width:0;transition:width .55s cubic-bezier(.22,1.26,.27,1),background .2s}
 [data-jelly-sub]:has(input:not([hidden])){width:292px}
 [data-jelly-sub=done]{width:204px}
 [data-jelly-sub=idle]:hover{background:var(--jelly-hover,#ebebef)}
 [data-jelly-sub] [hidden]{display:none!important}
 [data-jelly-sub] button{border:none;background:transparent;display:flex;align-items:center;justify-content:center;cursor:pointer;-webkit-tap-highlight-color:transparent;padding:0;font:inherit;color:inherit;letter-spacing:inherit;white-space:nowrap;border-radius:99px;transition:transform .26s cubic-bezier(.25,1.45,.35,1)}
 [data-jelly-sub] button:first-of-type{width:100%;height:100%;gap:8px;padding-left:30px}
 [data-jelly-sub] input{box-sizing:border-box;flex:1;min-width:0;width:0;background:transparent;font:inherit;font-weight:450;font-size:16px;letter-spacing:inherit;color:inherit;border:none;padding:0 3px 0 42px;outline:none;height:100%}
 [data-jelly-sub] input:focus-visible{outline:none}
 [data-jelly-sub] button:first-of-type:focus-visible{outline:none;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}
 [data-jelly-sub] button[data-restored]:first-of-type:focus-visible{text-decoration:none}
 [data-jelly-sub] button:focus-visible{outline:2px solid var(--jelly-ink,#33333b);outline-offset:3px}
 [data-jelly-sub] input{caret-color:#0ebc88}
 [data-jelly-sub]:has(input:focus){box-shadow:0 2px 9px #16162a0b,inset 0 0 0 1px #1c1c2114}
 [data-jelly-sub] button[type=submit]{width:36px;height:36px;margin-right:4px;background:#1b1b20;color:white}
 [data-jelly-sub] button[data-cancel]{width:32px;height:36px;font-size:20px;opacity:.6;margin-right:2px}
 [data-jelly-sub] .js-mail{position:absolute;left:14px;width:22px;height:22px;pointer-events:none;display:flex;align-items:center;justify-content:center;transform:translateX(5px);transition:transform .52s cubic-bezier(.2,1.62,.32,1)}
 [data-jelly-sub]:has(input:not([hidden])) .js-mail{transform:translateX(-2px) rotate(-8deg) scale(.92)}
 [data-jelly-sub=done] .js-mail{transform:translateX(10px) rotate(5deg) scale(1.09)}
 [data-jelly-sub=done] button:first-of-type{padding-left:34px}
 [data-jelly-sub] button:disabled{cursor:wait}
 [data-jelly-sub] small{position:absolute;top:calc(100% + 8px);left:0;width:100%;text-align:center;color:#c42d51;font-size:13px}
 @keyframes js-rise{from{opacity:0;transform:translateY(4px);filter:blur(3px)}}
 @media(prefers-reduced-motion:no-preference){[data-jelly-sub] button:active{transform:scale(.94)}[data-jelly-sub] input,[data-jelly-sub] button span[role=status]{animation:js-rise .28s ease-out}}
 @keyframes js-settle{0%{transform:scale(.967,.88)}36%{transform:scale(1.028,1.06)}62%{transform:scale(.992,.981)}100%{transform:none}}
 @keyframes js-send{from{transform:none;opacity:1}to{transform:translateY(-12px) scale(.6);opacity:0}}
 @keyframes js-wait{0%,100%{transform:translateY(1px) scale(.86);opacity:.48}50%{transform:translateY(-2px);opacity:1}}
 [data-jelly-sub] button[type=submit]{position:relative;overflow:hidden}
 .js-wait{display:flex;gap:3px;position:absolute}
 .js-wait i{display:block;width:4px;height:4px;border-radius:100%;background:white}
 [data-jelly-sub=pending] button svg{opacity:0}
 @media(prefers-reduced-motion:no-preference){
 [data-jelly-sub]{transform-origin:center 70%}
 [data-jelly-sub]:has(button:first-of-type:not([hidden]):active){transform:scale(.97,.89);transition:transform .11s ease-out}
 [data-jelly-sub=done],[data-jelly-sub=open],[data-jelly-sub=idle]:has([data-restored]){animation:js-settle .52s ease-out}
 [data-jelly-sub] button[type=submit]:not([hidden]){animation:js-rise .28s .09s backwards}
 [data-jelly-sub=pending] button svg{animation:js-send .17s ease-in}
 .js-wait i{animation:js-wait .58s ease-in-out infinite backwards}
 .js-wait i:nth-child(2){animation-delay:.08s}
 .js-wait i:nth-child(3){animation-delay:.16s}
 }
 @media(prefers-reduced-motion:reduce){[data-jelly-sub],[data-jelly-sub] *{transition:none!important;animation:none!important}}

 `}</style>
      <span className="js-mail" aria-hidden="true">
        <JellyMail size={22} trigger="manual" ref={icon} />
      </span>
      <button
        type="button"
        ref={openButton}
        onBlur={(e) => delete e.currentTarget.dataset.restored}
        hidden={expanded}
        aria-label={state === "done" ? successLabel + ". Reset" : "Subscribe"}
        onPointerEnter={(e) => {
          if (state === "idle" && e.pointerType === "mouse")
            icon.current?.play();
        }}
        onClick={() => {
          if (state === "done") return reset();
          icon.current?.reset();
          set("open");
          requestAnimationFrame(() => input.current?.focus());
        }}
      >
        <span key={state} role="status">
          {state === "done" ? successLabel : "Subscribe"}
        </span>
      </button>
      <input
        ref={input}
        hidden={!expanded}
        disabled={!expanded}
        type="email"
        autoComplete="email"
        required
        aria-label="Email address"
        aria-describedby={errorId}
        aria-invalid={state === "error"}
        readOnly={pending}
        placeholder="you@example.com"
        value={address}
        onChange={(e) => {
          write(e.target.value);
          if (state === "error") set("open");
        }}
      />
      <button
        type="button"
        data-cancel=""
        hidden={!expanded}
        aria-label="Cancel"
        disabled={pending}
        onClick={reset}
      >
        ×
      </button>
      <button
        type="submit"
        hidden={!expanded}
        disabled={pending}
        aria-label={pending ? "Submitting" : "Submit email"}
      >
        {pending && (
          <span aria-hidden="true" className="js-wait">
            <i />
            <i />
            <i />
          </span>
        )}
        <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
          <path
            d="M10 16V4M4 10l6-6 6 6"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.6"
          />
        </svg>
      </button>
      <small role="alert" id={errorId}>
        {state === "error" ? "Couldn’t subscribe. Try again." : ""}
      </small>
    </form>
  );
}
