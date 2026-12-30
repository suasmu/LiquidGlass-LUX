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

export function Resizable({
  initial = 56,
  left,
  right,
  onChange,
}: {
  initial?: number;
  left: React.ReactNode;
  right: React.ReactNode;
  onChange?: (v: number) => void;
}) {
  const clamp = (n: number) => Math.min(80, Math.max(20, n));
  const [value, set] = React.useState(() => clamp(initial)),
    [down, press] = React.useState(false);
  const active = React.useRef<{
    id: number;
    start: number;
    last: number;
    at: number;
    offset: number;
  } | null>(null);
  const rail = React.useRef<HTMLDivElement>(null);
  const thumb = React.useRef<HTMLSpanElement>(null);
  const position = React.useRef(value);
  const motion = React.useRef({
    x: 0,
    v: 0,
    s: 0,
    z: 0,
    speed: 0,
    edge: 0,
    frame: 0,
    last: 0,
  });
  React.useEffect(
    () => () => {
      cancelAnimationFrame(motion.current.frame);
      motion.current.frame = 0;
    },
    [],
  );
  // Keep pointer position exact. Only the grip carries momentum across releases.
  function tick(now: number) {
    const m = motion.current,
      el = thumb.current;
    m.frame = 0;
    if (!el) return;
    const held = !!active.current;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      el.style.transform = "none";
      Object.assign(m, { x: 0, v: 0, s: 0, z: 0, speed: 0, edge: 0, last: 0 });
      return;
    }
    let dt = m.last
      ? Math.min(0.05, Math.max(0, (now - m.last) / 1000))
      : 1 / 60;
    m.last = now;
    while (dt > 0) {
      const h = Math.min(dt, 1 / 120);
      m.speed *= Math.exp(-h * 13);
      const tension = held ? Math.tanh(m.edge * 1.6 - m.speed * 0.85) : 0;
      const squeeze = held ? 0.74 + 0.39 * Math.abs(tension) : 0;
      m.v +=
        ((tension - m.x) * (held ? 1400 : 570) - m.v * (held ? 58 : 18)) * h;
      m.z +=
        ((squeeze - m.s) * (held ? 1060 : 685) - m.z * (held ? 46 : 19)) * h;
      m.x += m.v * h;
      m.s += m.z * h;
      dt -= h;
    }
    const moving = Math.abs(m.v) + Math.abs(m.z) + Math.abs(m.speed) > 0.012;
    if (!held && !moving && Math.abs(m.x) + Math.abs(m.s) < 0.0015) {
      m.x = m.s = m.v = m.z = m.last = 0;
      el.style.transform = "none";
      return;
    }
    const room = Math.min(
      1,
      (Math.min(position.current, 100 - position.current) - 20) / 12,
    );
    el.style.transform = `translateX(${m.x * (1.4 + room * 3.1)}px) rotate(${m.x * (7 + room * 7)}deg) scale(${1 + m.s * 0.29},${1 - m.s * 0.21})`;
    if (!held || moving || Math.abs(m.s - 0.74 - 0.39 * Math.abs(m.x)) > 0.002)
      m.frame = requestAnimationFrame(tick);
    else m.last = 0;
  }
  function wake() {
    if (!motion.current.frame)
      motion.current.frame = requestAnimationFrame(tick);
  }
  function change(next: number) {
    const v = clamp(Math.round(next));
    if (position.current === v) return;
    position.current = v;
    set(v);
    onChange?.(v);
  }
  function move(e: React.PointerEvent) {
    const d = active.current;
    if (!d || d.id !== e.pointerId || !rail.current) return;
    const r = rail.current.getBoundingClientRect();
    const raw = (100 * (e.clientX - r.left - d.offset)) / r.width;
    const speed = (e.clientX - d.last) / Math.max(5, e.timeStamp - d.at);
    const m = motion.current;
    m.speed = m.speed * 0.32 + 0.68 * Math.max(-2, Math.min(2, speed));
    m.edge = Math.tanh((raw - clamp(raw)) / 12);
    d.last = e.clientX;
    d.at = e.timeStamp;
    change(raw);
    wake();
  }
  function settle() {
    active.current = null;
    const m = motion.current;
    m.v += m.speed * 6;
    m.z -= 2;
    m.edge = m.speed = 0;
    press(false);
    wake();
  }
  function release(e: React.PointerEvent) {
    if (active.current?.id !== e.pointerId) return;
    if (e.type === "pointercancel") change(active.current.start);
    settle();
  }
  function key(e: React.KeyboardEvent) {
    const step = e.shiftKey ? 10 : 1;
    const next: Record<string, number> = {
      ArrowRight: value + step,
      ArrowUp: value + step,
      ArrowLeft: value - step,
      ArrowDown: value - step,
      Home: 20,
      End: 80,
    };
    if (e.key === "Escape" && active.current) {
      change(active.current.start);
      settle();
    }
    if (Object.prototype.hasOwnProperty.call(next, e.key)) {
      e.preventDefault();
      change(next[e.key]);
    }
  }

  return (
    <div className="juResizable">
      <style dangerouslySetInnerHTML={{ __html: `
.juResizable{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juResizable,.juResizable *{box-sizing:border-box}
.juResizable button,.juResizable input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juResizable button,.juResizable .jxRow{display:flex;align-items:center;gap:8px}
.juResizable button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juResizable button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juResizable button:disabled{cursor:default;opacity:.56}
.juResizable button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juResizable .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juResizable .jxSoft{background:var(--softFill)}
.juResizable .jxDark{background:var(--pulp);color:var(--milk)}
.juResizable .jxSoft:hover{background:#9393a125}
.juResizable .jxIcon{padding:0;width:34px;flex:none}
.juResizable .jxIn{animation:ResizableIn .46s both}
.juResizable .jxEnd{margin-left:auto}
.juResizable .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juResizable small{font-size:12px;opacity:.66;font-weight:500}
@keyframes ResizableIn{0%{opacity:0;filter:blur(3px);transform:translateY(4px) scale(.87,.72)}42%{opacity:1;filter:none;transform:translateY(-1px) scale(1.025,1.06)}72%{transform:scale(1,.98)}100%{transform:none}}

.juResizable{width:254px}
.juResizable .jxFace{padding:12px 14px}
.juResizable .jxRow>span:has(>svg),.juResizable button>span:has(>svg){display:flex;align-items:center;flex:none}
.juResizable button:hover:not(:disabled){background-color:var(--softFill)}
.juResizable .jxRow>button{min-width:0}
.juResizable .jxRow{min-height:28px}
.juResizable .jxNum{font-variant-numeric:tabular-nums;white-space:nowrap;font-size:12px}
.juResizable .jxExpand{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .36s cubic-bezier(.24,.88,.28,1),opacity .24s}
.juResizable .jxExpand[data-open=true]{grid-template-rows:1fr;opacity:1}
.juResizable .jxExpand>div{overflow:hidden}
.juResizable .jxExpand[data-open=true]>div{animation:ResizableIn .45s}

.juResizable .grip{cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;outline-offset:5px;-webkit-tap-highlight-color:transparent}
.juResizable .grip:active{cursor:grabbing}

.juResizable .jxFace{padding:6px}
.juResizable .split{position:relative;display:flex;height:101px}
.juResizable .pane{background:#399fff17;display:grid;place-items:center;border-radius:17px;min-width:0;overflow:auto}
.juResizable .pane:first-child{padding-right:8px}.juResizable .pane+.pane{padding-left:8px;background:#9571ff18;margin-left:8px;flex:1}
.juResizable .grip{position:absolute;top:0;bottom:0;width:34px;display:grid;place-items:center;translate:-50% 0;cursor:ew-resize}
.juResizable .grip .gum{width:15px;height:38px;background:white;box-shadow:0 1px 6px #24243b20;border-radius:10px;display:grid;place-items:center}
.juResizable .gum:after{content:"";width:3px;height:18px;background:#a5a5b1;border-radius:4px}
.juResizable .gum:after{transition:scale .42s var(--give),background .18s}
.juResizable [data-down=true] .gum:after{scale:1.12 .76}
.juResizable .grip:focus:not(:focus-visible){outline:none}
.juResizable .grip:hover .gum:after,.juResizable .grip[data-down=true] .gum:after{background:#9571ff}

@media(prefers-reduced-motion:reduce){.juResizable,.juResizable *,.juResizable *::before,.juResizable *::after{animation:none!important;transition:none!important}}
` }} />
      <div className="jxFace">
        <div ref={rail} className="split">
          <div className="pane" style={{ width: "calc(" + value + "% - 4px)" }}>
            {left}
          </div>
          <div className="pane">{right}</div>
          <div
            className="grip"
            role="separator"
            tabIndex={0}
            aria-label="Resize panels"
            aria-orientation="vertical"
            aria-valuenow={value}
            aria-valuemin={20}
            aria-valuemax={80}
            data-down={down}
            style={{ left: value + "%" }}
            onKeyDown={key}
            onPointerDown={(e) => {
              if (e.button !== 0 || active.current || !rail.current) return;
              const r = rail.current.getBoundingClientRect(),
                delta = e.clientX - r.left - (r.width * value) / 100;
              active.current = {
                id: e.pointerId,
                start: value,
                last: e.clientX,
                at: e.timeStamp,
                offset: Math.abs(delta) < 16 ? delta : 0,
              };
              e.currentTarget.focus({ preventScroll: true });
              e.currentTarget.setPointerCapture(e.pointerId);
              press(true);
              move(e);
            }}
            onPointerMove={move}
            onPointerUp={release}
            onPointerCancel={release}
            onLostPointerCapture={release}
          >
            <span ref={thumb} className="gum" />
          </div>
        </div>
      </div>
    </div>
  );
}
