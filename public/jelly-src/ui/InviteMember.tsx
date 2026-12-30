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
import { JellyInvite, JellyMail } from "madeofjelly";

type Props = {
  onInvite: (email: string, role: string) => Promise<void>;
  roles?: string[];
};
export function InviteMember({ onInvite, roles = ["Member", "Admin"] }: Props) {
  const backdrop = React.useRef(false);
  function outside(e: React.MouseEvent<HTMLDialogElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    return (
      e.target === e.currentTarget &&
      (e.clientX < r.left ||
        e.clientX >= r.right ||
        e.clientY < r.top ||
        e.clientY >= r.bottom)
    );
  }
  const modal = React.useRef<HTMLDialogElement>(null);
  const id = React.useId();

  const [email, write] = React.useState(""),
    [role, choose] = React.useState(roles[0]),
    [state, set] = React.useState("idle");
  const busy = state === "busy";
  return (
    <div className="juInviteMember">
      <style>{`
.juInviteMember{--surface:var(--jelly-fill,#f4f4f6);--ink:var(--jelly-ink,#1b1b20);--spring:cubic-bezier(.21,1.53,.36,1);position:relative;display:inline-flex;align-items:center;justify-content:center;max-width:100%;color:var(--ink);font:inherit;font-size:15px;font-weight:570;letter-spacing:-.025em;line-height:1.25;text-align:left}
.juInviteMember, .juInviteMember *{box-sizing:border-box}
.juInviteMember button,.juInviteMember input,.juInviteMember select,.juInviteMember textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;margin:0;background:none;min-width:0}
.juInviteMember input,.juInviteMember textarea{font-weight:450;font-size:16px}
.juInviteMember button,.juInviteMember .row{display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.juInviteMember button{cursor:pointer;padding:0 15px;min-height:40px;border-radius:99px;transition:transform .4s var(--spring),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juInviteMember button:disabled{opacity:.48;cursor:default}
.juInviteMember button:hover:not(:disabled){background:#9595aa16}
.juInviteMember button:active:not(:disabled){transform:scale(.94,.87);transition-duration:.1s}
.juInviteMember :focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juInviteMember input:focus,.juInviteMember textarea:focus{outline:none}
.juInviteMember .shell{max-width:100%;background:var(--surface);border-radius:24px;min-height:44px;transition:box-shadow .22s,transform .38s var(--spring)}
.juInviteMember button.solid{color:var(--jelly-fill,#fff);background:var(--ink)}
.juInviteMember button.solid:hover:not(:disabled){background:var(--ink);opacity:.88}
.juInviteMember .pop{animation:InviteMemberPop .42s var(--spring)}
.juInviteMember .fail{color:#dd385e;font-size:13px}
.juInviteMember .field{width:100%;padding:10px;background:#9292a310;border-radius:12px}
.juInviteMember [hidden]{display:none!important}
@keyframes InviteMemberPop{from{opacity:0;transform:translateY(5px) scale(.89);filter:blur(3px)}}

.juInviteMember dialog{margin:auto;border:0;border-radius:26px;width:min(352px,92vw);max-height:86dvh;overflow:auto;background:var(--surface);color:inherit;padding:22px;box-shadow:0 18px 85px #1113}
.juInviteMember dialog::backdrop{background:#17172840;backdrop-filter:blur(5px)}
.juInviteMember dialog[open]{animation:InviteMemberPop .34s var(--spring)}
.juInviteMember dialog h3{font:inherit;font-size:20px;font-weight:650;letter-spacing:-.04em;margin:0 0 15px}
.juInviteMember dialog p{line-height:1.45;overflow-wrap:anywhere}
.juInviteMember dialog form{display:grid;gap:10px}
.juInviteMember dialog .buttons{display:flex;justify-content:flex-end;gap:4px;margin-top:12px}
.juInviteMember dialog input:focus{outline:none;box-shadow:inset 0 0 0 1px #80808035}
.juInviteMember .field{margin-top:6px}
@media(prefers-reduced-motion:reduce){.juInviteMember, .juInviteMember *{transition:none!important;animation:none!important}}`}</style>
      <button
        type="button"
        className="shell"
        aria-haspopup="dialog"
        onClick={() => {
          set("idle");
          write("");
          choose(roles[0]);
          modal.current?.showModal();
        }}
      >
        <JellyInvite size={21} trigger="hover" />
        Invite member
      </button>
      <dialog
        onPointerDown={(e) => {
          backdrop.current = e.button === 0 && outside(e);
        }}
        onPointerCancel={() => {
          backdrop.current = false;
        }}
        onClick={(e) => {
          const dismiss = backdrop.current && outside(e);
          backdrop.current = false;
          if (dismiss && !busy) e.currentTarget.close();
        }}
        ref={modal}
        aria-labelledby={id}
        onCancel={(e) => {
          if (busy) e.preventDefault();
        }}
      >
        <h3 id={id}>
          {state === "done" ? "Invitation ready" : "Invite a teammate"}
        </h3>
        {state === "done" ? (
          <>
            <JellyMail size={36} />
            <p role="status">
              {email} · {role}
            </p>
            <button
              type="button"
              className="solid"
              onClick={() => modal.current?.close()}
            >
              Done
            </button>
          </>
        ) : (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (busy || !role) return;
              set("busy");
              try {
                await onInvite(email, role);
                set("done");
              } catch {
                set("error");
              }
            }}
          >
            <label>
              Email
              <input
                className="field"
                type="email"
                placeholder="you@company.com"
                required
                value={email}
                disabled={busy}
                onChange={(e) => write(e.target.value)}
              />
            </label>
            <div>
              Role
              <Pick
                options={roles}
                selected={role}
                label="Role"
                disabled={busy}
                commit={choose}
              />
            </div>
            {state === "error" && (
              <span role="alert" className="fail">
                Invite failed. Try again.
              </span>
            )}
            <div className="buttons">
              <button
                type="button"
                disabled={busy}
                onClick={() => modal.current?.close()}
              >
                Cancel
              </button>
              <button className="solid" disabled={busy || !role}>
                {busy ? "Sending…" : "Send invite"}
              </button>
            </div>
          </form>
        )}
      </dialog>
    </div>
  );
}

function Pick({
  options,
  selected,
  label,
  commit,
  disabled = false,
}: {
  options: string[];
  selected: string;
  label: string;
  commit: (s: string) => void;
  disabled?: boolean;
}) {
  const id = React.useId(),
    host = React.useRef<HTMLDivElement>(null),
    button = React.useRef<HTMLButtonElement>(null);
  const [open, toggle] = React.useState(false),
    [cursor, move] = React.useState(0),
    [up, flip] = React.useState(false);
  const current = Math.max(0, options.indexOf(selected));
  function show() {
    const rect = button.current!.getBoundingClientRect();
    flip(
      !button.current?.closest("dialog") &&
        innerHeight - rect.bottom < Math.min(options.length * 42, 220) + 22 &&
        rect.top > innerHeight - rect.bottom,
    );
    move(current);
    toggle(true);
  }
  React.useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (!host.current?.contains(e.target as Node)) toggle(false);
    };
    const dialog = host.current?.closest("dialog");
    const hide = () => toggle(false);
    document.addEventListener("pointerdown", close, true);
    dialog?.addEventListener("close", hide);
    return () => {
      document.removeEventListener("pointerdown", close, true);
      dialog?.removeEventListener("close", hide);
    };
  }, [open]);
  React.useEffect(() => {
    if (open)
      host.current
        ?.querySelector("[data-highlight=true]")
        ?.scrollIntoView({ block: "nearest" });
  }, [cursor, open]);
  function pick(i: number) {
    toggle(false);
    if (options[i] !== undefined) commit(options[i]);
    button.current?.focus({ preventScroll: true });
  }
  function icon(i: number) {
    return (
      <i
        className="dot"
        style={{ background: i === 0 ? "#399fff" : "#ff4769" }}
      />
    );
  }
  return (
    <div
      ref={host}
      className="pick"
      data-up={up}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <style>{`
.juInviteMember .pick{position:relative;max-width:100%;font-size:15px}
.juInviteMember .pick button.trigger{display:flex;align-items:center;justify-content:space-between;gap:14px;background:var(--surface);width:100%;padding:0 15px;min-height:44px;box-shadow:0 2px 6px #1515290c,inset 0 0 0 1px #1c1c2607}
.juInviteMember .pick .row{min-width:0}
.juInviteMember .pick .caption{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
.juInviteMember .pick .caret{flex:none;opacity:.6;transition:transform .3s var(--spring)}
.juInviteMember .pick [aria-expanded=true] .caret{transform:rotate(180deg)}
.juInviteMember .pick [role=listbox]{position:absolute;z-index:20;top:calc(100% + 7px);left:50%;translate:-50% 0;width:max(100%,194px);max-width:88vw;padding:6px;background:white;color:#1b1b20;box-shadow:0 10px 36px #16142515,0 2px 8px #1515220a,inset 0 0 0 1px #1919260a;border-radius:21px;max-height:min(236px,45dvh);overflow:auto;transform-origin:50% 0;animation:juInviteMemberOpen .31s cubic-bezier(.19,1.24,.36,1)}
.juInviteMember .pick[data-up=true] [role=listbox]{top:auto;bottom:calc(100% + 7px);transform-origin:50% 100%}
.juInviteMember .pick [role=option]{display:flex;align-items:center;gap:10px;min-height:41px;padding:5px 11px;font-size:14px;cursor:pointer;border-radius:15px;transition:background .13s}
.juInviteMember .pick [data-highlight=true]{background:#f4f4f6}
.juInviteMember .pick .selected{margin-left:auto;color:#1abc86;flex:none}
.juInviteMember .pick .dot{display:block;width:13px;height:13px;border-radius:50%;flex:none;box-shadow:inset 0 0 0 2px #ffffff44}
.juInviteMember .pick b{display:grid;place-items:center;border-radius:50%;color:white;width:25px;height:25px;font-size:12px;flex:none}
.juInviteMember dialog .pick{margin-top:6px}
.juInviteMember dialog .pick .trigger{background:#9292a310;border-radius:13px;box-shadow:none}
.juInviteMember dialog .pick [role=listbox]{position:relative;top:auto;margin:5px 0;width:100%}
@keyframes juInviteMemberOpen{from{opacity:0;transform:scale(.94,.87);filter:blur(3px)}}
`}</style>
      <button
        ref={button}
        className="trigger"
        type="button"
        role="combobox"
        aria-label={label + ", " + (selected || "None")}
        aria-controls={id}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-activedescendant={open ? id + cursor : undefined}
        disabled={disabled || !options.length}
        onClick={() => {
          button.current?.focus({ preventScroll: true });
          if (open) toggle(false);
          else show();
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            e.preventDefault();
            e.stopPropagation();
            toggle(false);
            return;
          }
          if (["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) {
            e.preventDefault();
            if (!open) show();
            move(
              e.key === "Home"
                ? 0
                : e.key === "End"
                  ? options.length - 1
                  : ((open ? cursor : current) +
                      (e.key === "ArrowDown" ? 1 : -1) +
                      options.length) %
                    options.length,
            );
          } else if (open && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            pick(cursor);
          } else if (
            e.key.length === 1 &&
            e.key !== " " &&
            !e.ctrlKey &&
            !e.metaKey
          ) {
            const i = options.findIndex((s) =>
              s.toLowerCase().startsWith(e.key.toLowerCase()),
            );
            if (i >= 0) {
              if (!open) show();
              move(i);
            }
          }
        }}
      >
        <span className="row pop" key={selected}>
          {icon(current)}
          <span className="caption">{selected}</span>
        </span>
        <svg
          className="caret"
          width="12"
          height="12"
          aria-hidden="true"
          viewBox="0 0 12 12"
        >
          <path
            d="M2 4l4 4 4-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {open && (
        <div role="listbox" id={id} aria-label={label}>
          {options.map((o, i) => (
            <div
              role="option"
              key={o}
              id={id + i}
              aria-selected={o === selected}
              data-highlight={cursor === i}
              onPointerMove={() => move(i)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => pick(i)}
            >
              {icon(i)}
              <span className="caption">{o}</span>
              {o === selected && (
                <svg
                  className="selected"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8l3.5 3.5L13 5"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
