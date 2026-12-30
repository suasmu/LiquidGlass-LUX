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

type Props = {
  options: string[];
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
};
export function AssigneePicker({
  options,
  value,
  onChange,
  label = "Assignee Picker",
}: Props) {
  const [local, set] = React.useState(options[0]);
  const selected = value ?? (options.includes(local) ? local : options[0]);

  return (
    <div className="juAssigneePicker">
      <style>{`
.juAssigneePicker{--surface:var(--jelly-fill,#f4f4f6);--ink:var(--jelly-ink,#1b1b20);--spring:cubic-bezier(.21,1.53,.36,1);position:relative;display:inline-flex;align-items:center;justify-content:center;max-width:100%;color:var(--ink);font:inherit;font-size:15px;font-weight:570;letter-spacing:-.025em;line-height:1.25;text-align:left}
.juAssigneePicker, .juAssigneePicker *{box-sizing:border-box}
.juAssigneePicker button,.juAssigneePicker input,.juAssigneePicker select,.juAssigneePicker textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;margin:0;background:none;min-width:0}
.juAssigneePicker input,.juAssigneePicker textarea{font-weight:450;font-size:16px}
.juAssigneePicker button,.juAssigneePicker .row{display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.juAssigneePicker button{cursor:pointer;padding:0 15px;min-height:40px;border-radius:99px;transition:transform .4s var(--spring),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juAssigneePicker button:disabled{opacity:.48;cursor:default}
.juAssigneePicker button:hover:not(:disabled){background:#9595aa16}
.juAssigneePicker button:active:not(:disabled){transform:scale(.94,.87);transition-duration:.1s}
.juAssigneePicker :focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juAssigneePicker input:focus,.juAssigneePicker textarea:focus{outline:none}
.juAssigneePicker .shell{max-width:100%;background:var(--surface);border-radius:24px;min-height:44px;transition:box-shadow .22s,transform .38s var(--spring)}
.juAssigneePicker .round{width:36px;min-height:36px;padding:0;flex:none}
.juAssigneePicker .pop{animation:AssigneePickerPop .42s var(--spring)}
.juAssigneePicker [hidden]{display:none!important}
@keyframes AssigneePickerPop{from{opacity:0;transform:translateY(5px) scale(.89);filter:blur(3px)}}
@media(prefers-reduced-motion:reduce){.juAssigneePicker, .juAssigneePicker *{transition:none!important;animation:none!important}}`}</style>
      <Pick
        options={options}
        selected={selected}
        label={label}
        commit={(v) => {
          set(v);
          onChange?.(v);
        }}
      />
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
      <b style={{ background: ["#ff4769", "#648bff", "#18b986"][i % 3] }}>
        {options[i]?.slice(0, 1)}
      </b>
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
.juAssigneePicker .pick{position:relative;max-width:100%;font-size:15px}
.juAssigneePicker .pick button.trigger{display:flex;align-items:center;justify-content:space-between;gap:14px;background:var(--surface);width:100%;padding:0 14px 0 10px;min-height:44px;box-shadow:0 2px 6px #1515290c,inset 0 0 0 1px #1c1c2607}
.juAssigneePicker .pick .row{min-width:0}
.juAssigneePicker .pick .caption{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
.juAssigneePicker .pick .caret{flex:none;opacity:.6;transition:transform .3s var(--spring)}
.juAssigneePicker .pick [aria-expanded=true] .caret{transform:rotate(180deg)}
.juAssigneePicker .pick [role=listbox]{position:absolute;z-index:20;top:calc(100% + 7px);left:50%;translate:-50% 0;width:max(100%,194px);max-width:88vw;padding:6px;background:white;color:#1b1b20;box-shadow:0 10px 36px #16142515,0 2px 8px #1515220a,inset 0 0 0 1px #1919260a;border-radius:21px;max-height:min(236px,45dvh);overflow:auto;transform-origin:50% 0;animation:juAssigneePickerOpen .31s cubic-bezier(.19,1.24,.36,1)}
.juAssigneePicker .pick[data-up=true] [role=listbox]{top:auto;bottom:calc(100% + 7px);transform-origin:50% 100%}
.juAssigneePicker .pick [role=option]{display:flex;align-items:center;gap:8px;min-height:42px;padding:5px 10px;font-size:14px;cursor:pointer;border-radius:15px;transition:background .13s}
.juAssigneePicker .pick [data-highlight=true]{background:#f4f4f6}
.juAssigneePicker .pick .selected{margin-left:auto;color:#1abc86;flex:none}
.juAssigneePicker .pick .dot{display:block;width:13px;height:13px;border-radius:50%;flex:none;box-shadow:inset 0 0 0 2px #ffffff44}
.juAssigneePicker .pick b{display:grid;place-items:center;border-radius:50%;color:white;width:24px;height:24px;font-size:12px;flex:none}
.juAssigneePicker dialog .pick{margin-top:6px}
.juAssigneePicker dialog .pick .trigger{background:#9292a310;border-radius:13px;box-shadow:none}
.juAssigneePicker dialog .pick [role=listbox]{position:relative;top:auto;margin:5px 0;width:100%}
@keyframes juAssigneePickerOpen{from{opacity:0;transform:scale(.94,.87);filter:blur(3px)}}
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
