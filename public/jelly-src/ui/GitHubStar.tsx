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

MIT License

Copyright (c) 2026 GitHub Inc.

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
import { JellyStar, type JellyHandle } from "madeofjelly";

type Props = Omit<React.ComponentPropsWithoutRef<"a">, "children" | "href"> & {
  repo: string;
  stars: number | null;
};
export function GitHubStar({ repo, stars, ...props }: Props) {
  const id = React.useId();
  const root = React.useRef<HTMLAnchorElement>(null);
  const star = React.useRef<JellyHandle>(null);
  React.useEffect(() => {
    const link = root.current!;
    const body = link.querySelector(".hubBody")!,
      eyes = link.querySelector(".hubEyes")!;
    const face = link.querySelector(".hubFace")!,
      tail = link.querySelector(".hubTail")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let active = false,
      over = false,
      pressed = false,
      frame = 0,
      last = 0;
    // Keep velocity across reversals. The tail and eyes follow the main spring.
    const lift = { x: 0, v: 0 },
      squish = { x: 0, v: 0 },
      follow = { x: 0, v: 0 },
      gaze = { x: 0, v: 0 },
      squeeze = { x: 0, v: 0 };
    const clamp = (x: number) => Math.min(1, Math.max(0, x));
    let holdUntil = 0;
    function draw() {
      const a = lift.x,
        b = squish.x,
        h = follow.x;
      const look = gaze.x,
        shut = clamp(squeeze.x),
        turn = look * (1 - 0.72 * shut);
      body.setAttribute(
        "transform",
        `translate(${16 + 0.65 * look} ${26 - 1.32 * a + 0.63 * b}) rotate(${-5 * a + 7 * look - 2 * b}) scale(${1 + 0.052 * a + 0.089 * b} ${1 + 0.056 * a - 0.146 * b}) translate(-16 -26)`,
      );
      face.setAttribute(
        "transform",
        `translate(${0.78 * turn} ${-0.55 * h + 0.24 * shut})`,
      );
      tail.setAttribute(
        "transform",
        `rotate(${19 * h + 29 * (a - h) - 9 * b} 12 27)`,
      );
      const open = clamp(h * 1.32 + 0.92 * shut);
      eyes.setAttribute("opacity", String(open));
      eyes.setAttribute(
        "transform",
        `translate(${16 + 3.08 * turn} ${16.7 - 0.55 * h - 0.25 * turn + 0.25 * shut}) scale(1 ${Math.max(0.06, open)})`,
      );
      // Bend the same two strokes into squeezed eyelids, without switching glyphs.
      const x = 3.9 - 0.12 * shut,
        tip = x - 1.28 * shut,
        end = x + 1.14 * shut,
        y = 1.22 + 0.24 * shut;
      eyes.setAttribute("fill", "none");
      eyes.setAttribute("stroke-linejoin", "round");
      eyes.setAttribute("stroke-width", String(2.86 - 0.89 * shut));
      eyes.setAttribute(
        "d",
        `M${-end} ${-y}L${-tip} 0L${-end} ${y}M${end} ${-y}L${tip} 0L${end} ${y}`,
      );
    }
    function tick(now: number) {
      const dt = Math.min(0.04, Math.max(0, (now - last) / 1000));
      last = now;
      const count = Math.ceil(dt * 160) || 1;
      const down = pressed || now < holdUntil;
      let moving = down && !pressed;
      for (const [spring, target, k, d] of [
        [lift, +active, 350, 24],
        [squish, +down, 465, 28],
        [follow, +active, 238, 23],
        [gaze, active ? clamp((follow.x - 0.71) / 0.29) : 0, 246, 26],
        [squeeze, +down, 690, 40],
      ] as const) {
        for (let i = 0; i < count; i++) {
          spring.v += (((target - spring.x) * k - d * spring.v) * dt) / count;
          spring.x += (spring.v * dt) / count;
        }
        if (Math.abs(spring.x - target) < 0.001 && Math.abs(spring.v) < 0.015) {
          spring.x = target;
          spring.v = 0;
        } else moving = true;
      }
      draw();
      frame = moving ? requestAnimationFrame(tick) : 0;
    }
    function update() {
      const next = over || link.matches(":focus-visible");
      if (next !== active) {
        active = next;
        if (!motion.matches) {
          star.current?.play();
          squish.v = active ? 20 : 7;
          lift.v = active ? -3.7 : 0;
        }
      }
      if (motion.matches) {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        for (const state of [lift, squish, follow, gaze, squeeze])
          state.x = state.v = 0;
        draw();
        star.current?.reset();
      } else if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    const listeners = new AbortController();
    const opts = { signal: listeners.signal };
    link.addEventListener(
      "pointerenter",
      (e) => {
        if (e.pointerType !== "touch") {
          over = true;
          update();
        }
      },
      opts,
    );
    function down() {
      pressed = true;
      holdUntil = performance.now() + 125;
      update();
    }
    function up() {
      pressed = false;
      update();
    }
    function leave() {
      pressed = over = false;
      holdUntil = 0;
      update();
    }
    link.addEventListener("pointerdown", down, opts);
    link.addEventListener("pointerup", up, opts);
    link.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Enter" && !e.repeat) down();
      },
      opts,
    );
    link.addEventListener("keyup", up, opts);
    for (const name of ["pointercancel", "pointerleave", "blur"])
      link.addEventListener(name, leave, opts);
    link.addEventListener("focus", update, opts);
    motion.addEventListener("change", update, opts);
    return () => {
      listeners.abort();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <a
      ref={root}
      href={
        "https://github.com/" +
        repo.split("/").map(encodeURIComponent).join("/")
      }
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        repo +
        " on GitHub" +
        (stars == null ? "" : ", " + stars + (stars === 1 ? " star" : " stars"))
      }
      {...props}
      data-jelly-star=""
    >
      <style dangerouslySetInnerHTML={{ __html: `
 [data-jelly-star]{display:inline-flex;align-items:center;justify-content:center;height:44px;padding:0 16px;gap:5px;background:var(--jelly-fill,#f3f3f5);color:var(--jelly-ink,#19191e);border-radius:999px;font:inherit;font-weight:620;font-size:15px;letter-spacing:-.02em;text-decoration:none;white-space:nowrap;transform-origin:44% 76%;transition:transform .32s cubic-bezier(.24,1.6,.4,1),background .2s}
 [data-jelly-star]>svg{margin-right:3px}
 [data-jelly-star]:hover{background:var(--jelly-hover,#eaeaee)}
 [data-jelly-star]:focus-visible{outline:3px solid #489dff;outline-offset:3px}
 @media(prefers-reduced-motion:no-preference){[data-jelly-star]:active{transform:scale(.972,.951);transition-duration:.12s}}
 ` }} />
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        style={{ overflow: "visible" }}
        aria-hidden="true"
        fill="currentColor"
        viewBox="0 0 32 32"
      >
        <defs>
          <mask
            id={id}
            maskUnits="userSpaceOnUse"
            x="-2"
            y="-2"
            width="36"
            height="36"
          >
            <rect x="-2" y="-2" width="36" height="36" fill="white" />
            <g fill="black">
              <path d="M11.7 34v-6.8c0-2.15.9-3.6 2.05-4.4h4.5c1.15.8 2.05 2.25 2.05 4.4V34Z" />
              <path
                className="hubTail"
                d="M13.4 27.3Q9.5 28.7 7.8 25.4Q6.65 23.1 5.4 23.1"
                fill="none"
                stroke="black"
                strokeWidth="2.35"
                strokeLinecap="round"
              />
              <path
                className="hubFace"
                d="M6.7 11.5C6.1 9.7 6.05 6.15 7.35 5.91C8.67 5.65 11.13 6.71 12.24 7.53Q16 6.6 19.76 7.53C20.87 6.71 23.33 5.65 24.65 5.91C25.95 6.15 25.9 9.7 25.3 11.5C26.35 12.94 26.78 14.45 26.78 16.25C26.78 21.76 22.51 24 16 24S5.22 21.76 5.22 16.25C5.22 14.45 5.65 12.94 6.7 11.5Z"
              />
            </g>
          </mask>
        </defs>
        <g className="hubBody">
          <path
            mask={`url(#${id})`}
            d="M16 .65C25.5.65 31.4 6.85 31.4 16.3C31.4 25.66 25.25 31.65 16 31.65S.6 25.66.6 16.3C.6 6.85 6.5.65 16 .65Z"
          />
          <path
            className="hubEyes"
            opacity="0"
            d="M12.1 15.55v2.35m7.8-2.35v2.35"
            stroke="currentColor"
            strokeWidth="2.9"
            strokeLinecap="round"
          />
        </g>
      </svg>

      <JellyStar ref={star} size={18} trigger="manual" />
      {stars == null
        ? "–"
        : new Intl.NumberFormat("en", {
            notation: "compact",
            maximumFractionDigits: 1,
          }).format(stars)}
    </a>
  );
}
