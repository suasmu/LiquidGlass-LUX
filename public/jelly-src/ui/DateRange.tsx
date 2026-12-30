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
import { JellyCalendar } from "madeofjelly";
type Props = { onApply: (start: string, end: string) => void };
const day = (y: number, m: number, d: number) => new Date(y, m, d, 12);
const step = (d: Date, n: number) =>
  day(d.getFullYear(), d.getMonth(), d.getDate() + n);
const iso = (d: Date) =>
  [
    String(d.getFullYear()).padStart(4, "0"),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
const fmt = (d: Date) =>
  d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
export function DateRange({ onApply }: Props) {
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
  const [saved, save] = React.useState<Date[]>([]),
    [draft, update] = React.useState<Date[]>([]);
  const [cursor, set] = React.useState(() => day(2000,0,1)),
    [preview, peek] = React.useState("");
  const [today, setToday] = React.useState("");
  const y = cursor.getFullYear(),
    m = cursor.getMonth();
  const first = day(y, m, 1),
    base = step(first, -first.getDay());
  const lo = draft[0] ? iso(draft[0]) : "",
    hi = draft[1] ? iso(draft[1]) : preview;
  function change(d: Date, focus = false) {
    set(d);
    peek("");
    if (focus)
      requestAnimationFrame(() =>
        modal.current
          ?.querySelector<HTMLButtonElement>('[data-date="' + iso(d) + '"]')
          ?.focus({ preventScroll: true }),
      );
  }
  function month(n: number, focus = false) {
    change(
      day(y, m + n, Math.min(cursor.getDate(), day(y, m + n + 1, 0).getDate())),
      focus,
    );
  }
  function pick(d: Date) {
    if (draft.length !== 1) update([d]);
    else update(iso(d) < lo ? [d, draft[0]] : [draft[0], d]);
    change(d);
  }
  return (
    <div className="juDateRange">
      <style dangerouslySetInnerHTML={{ __html: `
 .juDateRange{color:var(--jelly-ink,#19191e);font:inherit;font-weight:560;letter-spacing:-.025em;font-size:15px;max-width:100%}
 .juDateRange button{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:none;background:none;cursor:pointer;color:inherit;font:inherit;letter-spacing:inherit;padding:0;border-radius:99px;transition:transform .32s cubic-bezier(.18,1.6,.4,1),background .16s}
 .juDateRange .shell{min-height:44px;padding:0 16px;background:var(--jelly-fill,#f4f4f6);font-variant-numeric:tabular-nums}
 .juDateRange button:active{transform:scale(.91,.85)}
 .juDateRange button:focus-visible{outline:2px dashed currentColor;outline-offset:1px}
 .juDateRange dialog{box-sizing:border-box;width:min(366px,94vw);max-width:94vw;max-height:92dvh;overflow:auto;color:#19191e;background:white;padding:clamp(13px,4vw,22px);border:0;border-radius:28px;margin:auto;box-shadow:0 15px 80px #16162520}
 .juDateRange dialog::backdrop{background:#16162336;backdrop-filter:blur(6px)}
 .juDateRange .month,.juDateRange .actionsRow{display:flex;align-items:center;gap:6px}
 .juDateRange .month strong{font-weight:640;font-size:19px;letter-spacing:-.045em;margin-right:auto}
 .juDateRange .month button{width:34px;height:34px;background:#f5f5f7}
 .juDateRange .days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));row-gap:4px;align-items:center;margin:12px 0 15px}
 .juDateRange .days small{font-size:12px;text-align:center;color:#777780;padding:6px 0}
 .juDateRange .days button{height:100%;width:100%;font-size:14px;position:relative;font-variant-numeric:tabular-nums}
 .juDateRange .cell{aspect-ratio:1.08;position:relative}
 .juDateRange .cell[data-range=true]{background:#ffeaf0}
 .juDateRange .cell:nth-child(7n+1),.juDateRange .cell[data-edge=start]{border-radius:99px 0 0 99px}
 .juDateRange .cell:nth-child(7n),.juDateRange .cell[data-edge=end]{border-radius:0 99px 99px 0}
 .juDateRange [data-dim=true]{color:#a5a5af}
 .juDateRange dialog button:hover{background:#f3f3f6}
 .juDateRange .days button[aria-pressed=true]{background:#ff4769;color:white}
 .juDateRange button[aria-current=date]:after{content:"";position:absolute;bottom:3px;background:currentColor;width:4px;height:4px;border-radius:8px}
 .juDateRange .actionsRow{justify-content:flex-end;border-top:1px solid #eeeef1;padding-top:14px}
 .juDateRange .actionsRow button{padding:0 12px;height:38px;font-size:14px}
 .juDateRange .actionsRow .confirm{background:#1c1c22;color:white}
 .juDateRange .confirm:disabled{opacity:.4;cursor:default}
 .juDateRange .rangeLabel{font-size:13px;color:#686873;flex:1;font-variant-numeric:tabular-nums}
 @media(prefers-reduced-motion:no-preference){.juDateRange .days,.juDateRange dialog[open],.juDateRange .days button[aria-pressed=true]{animation:juReveal .28s cubic-bezier(.18,1.35,.32,1)}}
 @keyframes juReveal{from{opacity:0;transform:translateY(3px) scale(.955)}}
 @media(prefers-reduced-motion:reduce){.juDateRange *{animation:none!important;transition:none!important}}
 ` }} />
      <button
        type="button"
        className="shell"
        aria-haspopup="dialog"
        onClick={() => {
          update(saved);
          const now = new Date();
          setToday(iso(now));
          change(saved[0] ?? now);
          modal.current?.showModal();
        }}
      >
        <JellyCalendar size={21} trigger="hover" />
        {saved.length ? fmt(saved[0]) + " – " + fmt(saved[1]) : "Date range"}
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
          if (dismiss) e.currentTarget.close();
        }}
        ref={modal}
        aria-label="Date range"
        aria-describedby={id}
      >
        <div className="month">
          <strong aria-live="polite">
            {first.toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            })}
          </strong>
          {[-1, 1].map((n) => (
            <button
              type="button"
              aria-label={n < 0 ? "Previous month" : "Next month"}
              key={n}
              onClick={() => month(n)}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                aria-hidden="true"
                style={n < 0 ? { transform: "rotate(180deg)" } : undefined}
              >
                <path
                  d="M6 3l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </button>
          ))}
        </div>
        <div className="days" key={y + "-" + m} onPointerLeave={() => peek("")}>
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
            <small key={d}>{d}</small>
          ))}
          {Array.from({ length: 42 }, (_, i) => {
            const d = step(base, i),
              date = iso(d),
              end = draft[1] && iso(draft[1]);
            const a = hi && hi < lo ? hi : lo,
              b = hi && hi < lo ? lo : hi;
            return (
              <div
                className="cell"
                key={date}
                data-edge={date === a ? "start" : date === b ? "end" : ""}
                data-range={!!b && a !== b && date >= a && date <= b}
              >
                <button
                  type="button"
                  aria-label={date}
                  data-date={date}
                  data-dim={d.getMonth() !== m}
                  tabIndex={date === iso(cursor) ? 0 : -1}
                  aria-pressed={date === lo || date === end}
                  aria-current={date === today ? "date" : undefined}
                  onPointerEnter={() => {
                    if (draft.length === 1) peek(date);
                  }}
                  onClick={() => pick(d)}
                  onKeyDown={(e) => {
                    const delta: Record<string, number> = {
                      ArrowLeft: -1,
                      ArrowRight: 1,
                      ArrowUp: -7,
                      ArrowDown: 7,
                      Home: -d.getDay(),
                      End: 6 - d.getDay(),
                    };
                    if (e.key in delta) {
                      e.preventDefault();
                      change(step(d, delta[e.key]), true);
                    }
                    if (e.key === "PageUp" || e.key === "PageDown") {
                      e.preventDefault();
                      month(e.key === "PageUp" ? -1 : 1, true);
                    }
                  }}
                >
                  {d.getDate()}
                </button>
              </div>
            );
          })}
        </div>
        <div className="actionsRow">
          <span className="rangeLabel" role="status" id={id}>
            {draft.length
              ? draft.map(fmt).join(" – ") + (draft.length === 1 ? " – …" : "")
              : "Select dates"}
          </span>
          <button type="button" onClick={() => modal.current?.close()}>
            Cancel
          </button>
          <button
            type="button"
            className="confirm"
            disabled={draft.length !== 2}
            onClick={() => {
              save(draft);
              onApply(lo, iso(draft[1]));
              modal.current?.close();
            }}
          >
            Apply
          </button>
        </div>
      </dialog>
    </div>
  );
}
