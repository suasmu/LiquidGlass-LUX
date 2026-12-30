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
import { JellyImage, JellyFile, JellyCode } from "madeofjelly";
export function ReorderList({
  initial,
  onChange,
}: {
  initial: { id: string; label: string; icon?: "image" | "file" | "code" }[];
  onChange: (ids: string[]) => void;
}) {
  const [items, set] = React.useState(initial);
  const [drag, move] = React.useState<string | null>(null);
  const [message, announce] = React.useState("");
  const rows = React.useRef(new Map<string, HTMLButtonElement>());
  const pitch = 42;
  const current = React.useRef<null | {
    id: string;
    pointer: number;
    from: number;
    to: number;
    scale: number;
    origin: number;
    target: number;
  }>(null);
  // Keep positions in list coordinates so DOM reordering never resets a moving row.
  const order = React.useRef(initial);
  const bodies = React.useRef(
    new Map<
      string,
      { y: number; v: number; lift: number; speed: number; anchor: number }
    >(),
  );
  const frame = React.useRef(0),
    last = React.useRef(0);
  const floating = React.useRef<string | null>(null);
  function paint(dt: number) {
    const d = current.current;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let active = false;
    order.current.forEach(({ id }, i) => {
      const el = rows.current.get(id);
      if (!el) return;
      const base = i * pitch;
      const a = bodies.current.get(id) ?? {
        y: base,
        v: 0,
        lift: 0,
        speed: 0,
        anchor: base,
      };
      bodies.current.set(id, a);
      const held = d?.id === id;
      const goal = !d
        ? base
        : held
          ? d.target
          : base +
            (i > d.from && i <= d.to
              ? -pitch
              : i < d.from && i >= d.to
                ? pitch
                : 0);
      const lift = held ? 1 : 0;
      for (let left = dt; left > 0; left -= 1 / 120) {
        const h = Math.min(left, 1 / 120);
        a.v +=
          ((goal - a.y) * (held ? 3900 : 510) - a.v * (held ? 105 : 25)) * h;
        a.y += a.v * h;
        a.speed += ((lift - a.lift) * 620 - a.speed * 23) * h;
        a.lift += a.speed * h;
      }
      const settled =
        reduced ||
        (Math.abs(goal - a.y) < 0.04 &&
          Math.abs(a.v) < 0.6 &&
          Math.abs(lift - a.lift) < 0.001 &&
          Math.abs(a.speed) < 0.02);
      if (settled) Object.assign(a, { y: goal, v: 0, lift, speed: 0 });
      else active = true;
      if (!held && settled) a.anchor = base;
      const tilt = Math.tanh((a.y - a.anchor) / 48) * 1.15 * a.lift;
      el.style.transform =
        settled && !held && goal === base
          ? "none"
          : `translateY(${a.y - base}px) rotate(${tilt}deg) scale(${1 + a.lift * 0.029},${1 - a.lift * 0.041})`;
      el.style.zIndex =
        floating.current === id && (!settled || held) ? "3" : "";
    });
    return active;
  }
  function wake() {
    if (frame.current) return;
    last.current = performance.now();
    function tick(now: number) {
      frame.current = 0;
      const dt = Math.max(0, Math.min(0.045, (now - last.current) / 1000));
      last.current = now;
      if (paint(dt)) frame.current = requestAnimationFrame(tick);
    }
    frame.current = requestAnimationFrame(tick);
  }
  const useLayout = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;
  useLayout(() => {
    paint(0);
    wake();
  }, [items, drag]);
  function reorder(from: number, to: number) {
    const next = [...order.current];
    if (from === to || to < 0 || to >= next.length) return;
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    floating.current = item.id;
    order.current = next;
    set(next);
    announce(item.label + ", " + (to + 1) + " of " + next.length);
    onChange(next.map((row) => row.id));
  }
  function end(commit: boolean) {
    const d = current.current;
    if (!d) return;
    current.current = null;
    const el = rows.current.get(d.id);
    if (el?.hasPointerCapture(d.pointer)) el.releasePointerCapture(d.pointer);
    const a = bodies.current.get(d.id);
    if (a) a.v = Math.max(-340, Math.min(340, a.v));
    move(null);
    if (commit) reorder(d.from, d.to);
    wake();
  }
  React.useEffect(() => {
    function cancel() {
      end(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && current.current) {
        e.preventDefault();
        cancel();
      }
    }
    window.addEventListener("keydown", escape, true);
    window.addEventListener("blur", cancel);
    return () => {
      window.removeEventListener("keydown", escape, true);
      window.removeEventListener("blur", cancel);
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, []);
  function track(e: React.PointerEvent<HTMLButtonElement>) {
    const d = current.current;
    if (!d || d.pointer !== e.pointerId) return;
    const y = e.clientY / d.scale - d.origin;
    const max = (order.current.length - 1) * pitch;
    const clamped = Math.min(max, Math.max(0, y));
    d.target = clamped + 7 * Math.tanh((y - clamped) / 7);
    // Only the neighbours switch slots. A small dead band prevents chatter.
    while (d.to < order.current.length - 1 && y > (d.to + 0.55) * pitch) d.to++;
    while (d.to > 0 && y < (d.to - 0.55) * pitch) d.to--;
    wake();
  }
  return (
    <div className="juReorderList">
      <style dangerouslySetInnerHTML={{ __html: `
.juReorderList{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juReorderList,.juReorderList *{box-sizing:border-box}
.juReorderList button,.juReorderList input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juReorderList button,.juReorderList .jxRow{display:flex;align-items:center;gap:8px}
.juReorderList button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juReorderList button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juReorderList button:disabled{cursor:default;opacity:.56}
.juReorderList button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juReorderList .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juReorderList .jxSoft{background:var(--softFill)}
.juReorderList .jxDark{background:var(--pulp);color:var(--milk)}
.juReorderList .jxSoft:hover{background:#9393a125}
.juReorderList .jxIcon{padding:0;width:34px;flex:none}
.juReorderList .jxIn{animation:ReorderListIn .46s both}
.juReorderList .jxEnd{margin-left:auto}
.juReorderList .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juReorderList small{font-size:12px;opacity:.66;font-weight:500}
@keyframes ReorderListIn{0%{opacity:0;filter:blur(3px);transform:translateY(4px) scale(.87,.72)}42%{opacity:1;filter:none;transform:translateY(-1px) scale(1.025,1.06)}72%{transform:scale(1,.98)}100%{transform:none}}

.juReorderList{width:254px}
.juReorderList .jxFace{padding:8px}
.juReorderList .jxRow{min-height:34px}
.juReorderList .jxRow>span:has(>svg),.juReorderList button>span:has(>svg){display:flex;flex:none;align-items:center}
.juReorderList .jxRow>button{min-width:0}
.juReorderList button:hover:not(:disabled){background-color:var(--softFill)}
.juReorderList button.jxDark:hover:not(:disabled){background:var(--pulp);opacity:.92}
.juReorderList .jxFold{display:grid;grid-template-rows:0fr;transition:grid-template-rows .34s cubic-bezier(.22,.9,.3,1),opacity .2s,visibility .34s;opacity:0;visibility:hidden}
.juReorderList .jxFold[data-open=true]{grid-template-rows:1fr;opacity:1;visibility:visible}
.juReorderList .jxFold>div{min-height:0;overflow:hidden}
.juReorderList .jxFold[data-open=true]>div{animation:ReorderListIn .44s}

.juReorderList .jxFace{padding:6px 8px}
.juReorderList .item{position:relative;justify-content:flex-start;min-height:38px;height:38px;margin:0;width:100%;padding:0 9px;gap:8px;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;transition:background .18s,box-shadow .3s}
.juReorderList button.item:active:not(:disabled){scale:1;transform:none}
.juReorderList .item+.item{margin-top:4px}
.juReorderList .item[aria-pressed=true],.juReorderList .item[aria-pressed=true]:hover{z-index:3;background:var(--milk);box-shadow:0 5px 16px #1f18351c,0 1px 3px #22163412;scale:1;cursor:grabbing;transition:box-shadow .16s}
.juReorderList .handle{fill:currentColor;opacity:.32;margin-left:auto;transition:transform .32s var(--give),opacity .18s}
.juReorderList .item:hover .handle{opacity:.65;transform:scale(1.12)}
.juReorderList .item[aria-pressed=true] .handle{color:#399fff;opacity:1}
.juReorderList .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}

@media(prefers-reduced-motion:reduce){.juReorderList,.juReorderList *,.juReorderList *::before,.juReorderList *::after{animation:none!important;transition:none!important}}
` }} />
      <div className="jxFace" role="group" aria-label="Reorder items">
        {items.map((item, i) => {
          const Icon =
            item.icon === "image"
              ? JellyImage
              : item.icon === "code"
                ? JellyCode
                : JellyFile;
          const held = drag === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className="item"
              aria-pressed={held}
              aria-label={item.label + ", " + (i + 1) + " of " + items.length}
              aria-keyshortcuts="ArrowUp ArrowDown Home End"
              title="Drag or use arrow keys to reorder"
              ref={(el) => {
                if (el) rows.current.set(item.id, el);
                else rows.current.delete(item.id);
              }}
              onKeyDown={(e) => {
                if (current.current) return;
                const dest: Record<string, number> = {
                  ArrowUp: i - 1,
                  ArrowDown: i + 1,
                  Home: 0,
                  End: items.length - 1,
                };
                if (Object.prototype.hasOwnProperty.call(dest, e.key)) {
                  e.preventDefault();
                  reorder(i, dest[e.key]);
                }
              }}
              onPointerDown={(e) => {
                if (e.button !== 0 || current.current) return;
                e.currentTarget.focus({ preventScroll: true });
                e.currentTarget.setPointerCapture(e.pointerId);
                const target = bodies.current.get(item.id)?.y ?? i * pitch;
                const list = e.currentTarget.parentElement!;
                const scale =
                  list.getBoundingClientRect().height / list.offsetHeight || 1;
                floating.current = item.id;
                current.current = {
                  id: item.id,
                  pointer: e.pointerId,
                  scale,
                  origin: e.clientY / scale - target,
                  target,
                  from: i,
                  to: i,
                };
                move(item.id);
              }}
              onPointerMove={track}
              onPointerUp={(e) => {
                if (current.current?.pointer === e.pointerId) {
                  track(e);
                  end(true);
                }
              }}
              onPointerCancel={(e) => {
                if (current.current?.pointer === e.pointerId) end(false);
              }}
              onLostPointerCapture={(e) => {
                if (current.current?.pointer === e.pointerId) end(false);
              }}
            >
              <Icon size={20} trigger="manual" />
              <span className="jxCut">{item.label}</span>
              <svg
                className="handle"
                width="14"
                height="18"
                viewBox="0 0 14 18"
                aria-hidden="true"
              >
                {[4, 9, 14].flatMap((y) =>
                  [4.5, 9.5].map((x) => (
                    <circle key={x + "-" + y} cx={x} cy={y} r="1.5" />
                  )),
                )}
              </svg>
            </button>
          );
        })}
        <span className="sr" role="status">
          {message}
        </span>
      </div>
    </div>
  );
}
