/*!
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
import { useMemo, forwardRef, useEffect, useImperativeHandle, useRef } from "react";

// Render inside your own button. The button keeps its label and existing handlers.
// For manual playback, call ref.current.play() after the action succeeds.
const sizeBox = function opticalBox(name,size){
 const t=Math.max(0,Math.min(1,(32-Number(size))/16))||0
 const airy=['Voice','Attach','Filter','Branch','Tools','Undo','More','ArrowRight','Chevron','Enter','Plus','Check','Sort','Close','Activity','Play','Mic','Retry','Copy']
 const dense=['Stop','Home','Agent','File','Calendar','Terminal','Monitor','Code','Image','App','Table','Model','Board','Inbox','Wallet','Lock','Archive','Database','Billing','Folder','Send','Prompt','Key']
 const gain=airy.includes(name)?.065:dense.includes(name)?-.022:.016
 const r=Math.round(12000/(1+t*gain))/1000
 return [-r,-r,2*r,2*r].join(' ')
};
const artwork = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"64\" height=\"64\" data-color=\"#48B5FF\" viewBox=\"-11.905 -11.905 23.81 23.81\" style=\"overflow:visible\"><g xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#48B5FF\" d=\"M-10.42 3Q-10.42.72-8.31.72Q-6.55.72-6.39 2.78L-6.27 4.32Q-6.15 5.8-4.55 5.8H4.55Q6.15 5.8 6.27 4.32L6.39 2.78Q6.55.72 8.31.72Q10.42.72 10.42 3V4.79Q10.42 9.7 5.51 9.7H-5.51Q-10.42 9.7-10.42 4.79Z\"/><path d=\"M0-8.8V1.25M-4.28-2.34-1.1.89Q0 2.04 1.1.89L4.28-2.34\" fill=\"none\" stroke=\"#48B5FF\" stroke-width=\"3.88\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g opacity=\"0\"><path d=\"M-4-3.4-1.2-.6 4.5-6.4\" fill=\"none\" stroke=\"#48B5FF\" stroke-width=\"3.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></g></svg>";
const defaultParts = undefined;
export const JellyDownload = forwardRef(function JellyDownload(
  { color, endColor = color ? "same" : undefined, partColors = defaultParts, size = 24, speed = 1, trigger = "click", cutout = false, sound = "off", ...props }, ref
) {
  const slot = useRef(null);
  const motion = useRef(null);
  useImperativeHandle(ref, () => ({
    play: () => motion.current?.play(),
    reset: () => motion.current?.reset()
  }), []);
  useEffect(() => {
    const el = slot.current;
    if (!el) return;
    const button = el.closest('button,[role="button"],a[href]') || el;
    const previous = button.getAttribute("aria-pressed");
    el.innerHTML = artwork;
    const svg = el.firstElementChild;
    svg.setAttribute("viewBox", sizeBox("Download",size));
    svg.setAttribute("width", size);
    svg.setAttribute("height", size);
    const valid = value => typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
    const start = valid(color) ? color : svg.getAttribute("data-color");
    const finish = valid(endColor) ? endColor : valid(color) ? start : undefined;
    if (finish) {
      svg.setAttribute("data-start-color", start);
      svg.setAttribute("data-end-color", finish);
    }
    if (partColors) svg.setAttribute("data-part-colors", JSON.stringify(partColors));
    const api = animate(el, Math.max(0.1, Math.min(4, Number(speed) || 1)), trigger, button, cutout ? punch : undefined,
      sound === 'soft' || sound === 'crisp' ? () => playSound(["tap",270,120], sound, samples) : undefined);
    motion.current = api;
    return () => {
      api.destroy();
      motion.current = null;
      if (api.toggle && previous === null) button.removeAttribute("aria-pressed");
      if (api.toggle && previous !== null) button.setAttribute("aria-pressed", previous);
      
    };
  }, [color, endColor, partColors, size, speed, trigger, cutout, sound]);
  const initial = useMemo(() => {
   let html = artwork.replace(/(width|height)="64"/g,(_,key)=>key+'="'+(Number(size)||24)+'"');
   html=html.replace(/viewBox="[^"]+"/,'viewBox="'+sizeBox("Download",size)+'"');
   html=paintSvg(html,"Download",typeof color==='string'&&/^#[0-9a-f]{6}$/i.test(color)?color:/^#[0-9a-f]{6}$/i.test(endColor)?"#48B5FF":undefined,partColors);
   return {__html:html};
  }, [size, color, endColor, partColors]);
  return <span {...props} children={undefined} dangerouslySetInnerHTML={initial} ref={slot} aria-hidden="true" style={{display:"inline-flex", flex:"none", width:size, height:size, ...props.style}} />;
});

function animate(slot, speed = 1, mode = "click", button = slot, cut, sound) {
  const svg = slot.querySelector("svg"), root = svg.firstElementChild, ns = svg.namespaceURI, partMap = svg.hasAttribute("data-part-colors") ? JSON.parse(svg.getAttribute("data-part-colors")) : null, inspect = svg.hasAttribute("data-inspect-parts"), artworkIds = new Map, paintParts = [];
  let paintIndex = 0;
  if (inspect || partMap) for (const n of [ root, ...root.querySelectorAll("[fill],[stroke]") ]) {
    const ids = {};
    for (const key of n.getAttributeNames()) "fill" !== key && "stroke" !== key || (ids[key] = "p" + paintIndex++);
    artworkIds.set(n, ids);
  }
  const reduce = matchMedia("(prefers-reduced-motion:reduce)"), paths = [ ...root.children ];
  function add(tag, attrs, parent = root) {
    const n = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs)) n.setAttribute(key, value);
    return parent.append(n), n;
  }
  let on = !1, tick = 0;
  const box = svg.getAttribute("data-color") || "#339CFF", clamp = n => Math.min(1, Math.max(n, 0)), ease = n => (n = clamp(n)) * n * (3 - 2 * n), scale = (x, y = x) => "scale(" + x + " " + y + ")", move = (x, y) => "translate(" + x + " " + y + ")", rot = a => "rotate(" + a + ")", set = (node, v) => node.setAttribute("transform", v), opacity = (node, x) => node.setAttribute("opacity", clamp(x)), around = (x, y, tr) => move(x, y) + tr + move(-x, -y), beat = (t, a, b, c) => ((t, p = .4) => t < p ? ease(t / p) : 1 - ease((t - p) / (1 - p)))((t - a) / (c - a), (b - a) / (c - a)), colorMap = {}, original = {}, parts = [];
  for (const node of [ root, ...root.querySelectorAll("[fill],[stroke]") ]) for (const key of [ "fill", "stroke" ]) node.getAttribute(key) === box && parts.push([ node, key ]);
  const from = [ 1, 3, 5 ].map(i => parseInt(box.slice(i, i + 2), 16)), to = from.map((c, k) => original.Download === box ? parseInt(colorMap.Download.slice(1 + 2 * k, 3 + 2 * k), 16) : Math.round(.91 * c));
  let previous = "";
  const marks = [], restoreFrame = [], pigments = new Map;
  function palette(name, base, ink) {
    const rgb = [ 1, 3, 5 ].map(i => parseInt(ink.slice(i, i + 2), 16)), light = (.21 * rgb[0] + .72 * rgb[1] + .07 * rgb[2]) / 255, shade = (target, k) => "#" + rgb.map(c => Math.round(c + (target - c) * k).toString(16).padStart(2, "0")).join(""), deep = "Agent" === name ? shade(light < .22 ? 255 : 0, light < .22 ? .39 : .8) : shade(light < .28 ? 255 : 0, .74), lightDetail = "Agent" !== name && light > .73 ? shade(0, .76) : "white", accent = light > .65 ? shade(0, .38) : shade(255, .42);
    return raw => raw === base ? ink : /^(white|#fff|#ffffff)$/i.test(raw) ? lightDetail : /^#[a-f0-9]{6}$/i.test(raw) ? /^#(241535|092443|601142|251852|31223C|361141|302058|54328D)$/i.test(raw) ? deep : "Coin" === name && "#FFF0A0" === raw || "Gem" === name && "#96E6FF" === raw ? lightDetail : [ "Coin", "Gem", "Flame", "Sprout", "Medal", "Trophy", "Rocket", "Lightbulb", "GraduationCap", "PartyPopper" ].includes(name) ? accent : ink : raw;
  }
  marks.push(add("path", {
    fill: "none",
    stroke: "#FFC544",
    d: "M0-1.35V1.35",
    "stroke-width": 1.85,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    opacity: 0
  })), marks.push(add("path", {
    fill: "none",
    stroke: "#FFC544",
    d: "M0-1.35V1.35",
    "stroke-width": 1.85,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    opacity: 0
  }));
  const initialInk = svg.getAttribute("data-start-color") || box, finish = svg.getAttribute("data-end-color"), customPaint = /^#[a-f0-9]{6}$/i.test(finish), inks = [], blend = (a, b, x) => x <= 0 ? a : x >= 1 ? b : "#" + [ 1, 3, 5 ].map(i => {
    const c = parseInt(a.slice(i, i + 2), 16);
    return Math.round(c + (parseInt(b.slice(i, i + 2), 16) - c) * x).toString(16).padStart(2, "0");
  }).join("");
  let carry = 0, lastAmount = 0;
  if (customPaint || inspect || partMap) {
    let motionIndex = 0;
    const identity = x => x, startPaint = customPaint ? palette("Download", box, initialInk) : identity, endPaint = customPaint ? palette("Download", box, finish) : identity, normalize = x => "white" === x || "#fff" === x ? "#FFFFFF" : x.slice(0, 7);
    for (const node of [ root, ...root.querySelectorAll("[fill],[stroke]") ]) for (const key of [ "fill", "stroke" ]) {
      const raw = node.getAttribute(key);
      if (!raw || "none" === raw) continue;
      const id = artworkIds.get(node)?.[key] ?? "m" + motionIndex++;
      if ("white" === raw && svg.hasAttribute("data-mask-white")) continue;
      const setting = partMap?.[id], pair = "string" == typeof setting ? [ setting, setting ] : setting, override = Array.isArray(pair) && 2 === pair.length && pair.every(x => "string" == typeof x && /^#[0-9a-f]{6}$/i.test(x)), start = override ? pair[0] : normalize(startPaint(raw)), end = override ? pair[1] : normalize(endPaint(raw)), visiblePaint = n => [ ...n.children ].some(c => !c.hasAttribute(key) && ("g" === c.localName ? visiblePaint(c) : "clipPath" !== c.localName));
      !inspect || node.closest("clipPath") || "g" === node.localName && !visiblePaint(node) || paintParts.push({
        id: id,
        node: node,
        key: key,
        raw: raw,
        start: start,
        end: end
      }), (customPaint || override) && inks.push([ node, key, start, end, 9 === raw.length ? raw.slice(7) : "" ]);
    }
  }
  function clearFrame() {
    for (let i = restoreFrame.length - 1; i >= 0; i--) {
      const [n, k, x] = restoreFrame[i];
      null == x ? n.removeAttribute(k) : n.setAttribute(k, x);
    }
    restoreFrame.length = 0;
  }
  let frameTime = 1, frameState = 0;
  function paint(t, v) {
    clearFrame(), function(t, v) {
      !function(t, v) {
        const B = (a, b, c) => beat(t, a, b, c), E = (a, b) => ease((t - a) / (b - a)), S = (i, tr = "", alpha = 1) => {
          set(paths[i], tr), opacity(paths[i], alpha);
        };
        switch (clamp(v), clamp(follow), "Download") {
         case "Download":
          {
            const hit = B(.26, .395, .542), ok = E(.33, .524) - E(.69, .86), y = function(...k) {
              const end = k.length - 2, slope = i => (k[i + 3] - k[i + 1]) / (k[i + 2] - k[i]), speed = i => {
                if (!i || i === end) return 0;
                const l = slope(i - 2), r = slope(i);
                return l * r > 0 ? 2 * l * r / (l + r) : 0;
              };
              if (t <= k[0]) return k[1];
              if (t >= k[end]) return k[end + 1];
              let i = 0;
              for (;k[i + 2] < t; ) i += 2;
              const d = k[i + 2] - k[i], u = (t - k[i]) / d;
              return k[i + 1] + (k[i + 3] - k[i + 1]) * ease(u) + d * u * (1 - u) * ((1 - u) * speed(i) - u * speed(i + 2));
            }(0, 0, .137, -1.83, .36, 4.94, .53, 5, .695, 4.36, .896, -.58, 1, 0);
            S(0, around(0, 9.7, scale(1 + .07 * hit, 1 - .197 * hit + .065 * B(.48, .57, .72)))), 
            S(1, move(0, y) + scale(1 - .38 * hit, 1 + .076 * B(.08, .21, .31) - .57 * hit - .38 * B(.67, .75, .86)), 1 - E(.27, .416) + E(.736, .882)), 
            ((i, x, y, p, r = 0) => {
              S(i, move(x, y) + rot(r) + scale(Math.max(.001, p)), 4 * p);
            })(2, 0, 0, ok + .095 * B(.438, .523, .64), -11 * (1 - ok));
            break;
          }
        }
      }(t, v);
    }(t, v), frameTime = t, frameState = v;
  }
  function tint(amount) {
    clearFrame(), customPaint || function(amount) {
      const color = amount <= 0 ? box : "#" + from.map((c, k) => Math.round(c + (to[k] - c) * amount).toString(16).padStart(2, "0")).join("");
      if (previous !== color) for (const [node, key] of parts) node.setAttribute(key, color);
      previous = color;
    }(amount);
    const t = frameTime, v = frameState, B = (a, b, c) => beat(t, a, b, c), E = (a, b) => ease((t - a) / (b - a)), q = (B(.015, .33, .8), 
    B(.16, .49, .87)), mint = (B(.55, .71, .91), clamp(v), "#22CA91"), change = (el, key, value) => {
      restoreFrame.push([ el, key, el.getAttribute(key) ]), el.setAttribute(key, value);
    }, dye = (i, c, k, attr, via) => {
      if (customPaint || k <= 0) return;
      const el = "number" == typeof i ? i < 0 ? root : paths[i] : i;
      let nodes = pigments.get(el);
      nodes || (nodes = [ el, ...el.querySelectorAll("[fill],[stroke]") ], pigments.set(el, nodes));
      for (const node of nodes) for (const key of [ "fill", "stroke" ]) {
        const raw = node.getAttribute(key) || (attr === key && node === el ? box : "");
        if (!/^#[a-f0-9]{6}$/i.test(raw) || "#ffffff" === raw.toLowerCase()) continue;
        const mid = via && 2 * clamp(k), src = mid > 1 ? via : raw, dst = mid && mid <= 1 ? via : c, f = mid ? mid > 1 ? mid - 1 : mid : clamp(k), value = "#" + [ 1, 3, 5 ].map(j => {
          const h = parseInt(src.slice(j, j + 2), 16), l = parseInt(dst.slice(j, j + 2), 16);
          return Math.round(h + (l - h) * f).toString(16).padStart(2, "0");
        }).join("");
        change(node, key, value);
      }
    }, mark = (i, x, y, h, r = 0, z = 1) => {
      const n = marks[i];
      opacity(n, h), set(n, move(x, y) + rot(r) + scale(Math.max(.01, z * (.38 + .62 * h))));
    };
    switch ("Download") {
     case "Download":
      {
        const h = B(.24, .41, .62);
        ((i, x, y, r = 0, sx = 1, sy = sx, cx = 0, cy = 0) => {
          if (!x && !y && !r && 1 === sx && 1 === sy) return;
          const el = i < 0 ? root : paths[i];
          change(el, "transform", move(x, y) + around(cx, cy, rot(r) + scale(sx, sy)) + (el.getAttribute("transform") || ""));
        })(0, 0, .47 * h, 0, 1 + .14 * h, 1 - .18 * h, 0, 8), dye(0, mint, q), dye(2, mint, B(.3, .52, .85));
        for (let i = 0; i < 2; i++) {
          const d = 2 * i - 1;
          mark(i, d * (7 + 5 * E(.28, .66)), 1 - 4 * h, h, 51 * d);
        }
        break;
      }
    }
    if (inks.length || inspect) {
      age < 255 && (amount += carry * (1 - amount)), lastAmount = clamp(amount);
      for (const [node, key, start, end, alpha] of inks) {
        const old = node.getAttribute(key);
        if ("none" === old) continue;
        const next = (start === end ? start : blend(start, end, lastAmount)) + alpha;
        old !== next && node.setAttribute(key, next);
      }
    }
  }
  const wrap = document.createElementNS(ns, "g");
  svg.append(wrap), wrap.append(root);
  const syncCuts = cut?.(svg);
  let pressure = 0, velocity = 0, down = !1, until = 0, clock = 0, position = 1, again = !1, rate = 1, travel = 0, latchV = 0, heldId = null, age = 1 / 0, contactTime = -1 / 0;
  const weight = {
    Reply: 1,
    Repost: .86,
    Like: 1.08,
    Views: .81,
    Bookmark: 1,
    Share: .94,
    Bell: .92,
    Camera: .86,
    Mail: 1.04,
    Lock: .92,
    Music: 1,
    Timer: .86,
    Cloud: 1.16,
    Sun: .95,
    Moon: 1.03
  }.Download ?? 1, fade = {
    Bell: 700,
    Camera: 650,
    Mail: 900,
    Lock: 850,
    Music: 890,
    Timer: 1880
  }.Download ?? 861.4, material = [ .93, 0 ];
  let tail = 0, tailV = 0, phase = 0, phaseV = 0, follow = 0, followV = 0, accent = 1;
  function advance(h, pushing) {
    material && (tailV += (720 * (pressure - tail) - 37 * tailV) * h, tail += h * tailV);
  }
  function renderContact() {
    if (!material) {
      const p = pressure * weight;
      return void set(wrap, move(0, 1.12 * p) + rot(-2.2 * p) + scale(1 - .048 * p, 1 - .159 * p));
    }
    const p = material[0] * pressure, lag = material[0] * (pressure - tail);
    if (material[2]) {
      const spread = .066 * p - .041 * lag;
      return void set(wrap, around(0, material[3], rot(material[1] * (pressure - .56 * lag)) + scale(1 + spread, 1 - .173 * p + .034 * lag)));
    }
    set(wrap, around(0, 7.7, rot(material[1] * (pressure - .44 * lag)) + scale(1 + .044 * p - .044 * lag, 1 - .161 * p + .027 * lag)));
  }
  function rest() {
    pressure = velocity = latchV = travel = 0, age = 1 / 0, again = !1, phase = follow = Number(on), 
    accent = 1, tail = tailV = phaseV = followV = 0, position = 1, renderContact(), 
    paint(position, Number(on)), tint(Number(on)), syncCuts?.();
  }
  function step(time) {
    tick = 0;
    const dt = Math.min(.05, Math.max(1e-4, 1e-9 * Math.round(1e6 * (time - clock))));
    if (clock = time, reduce.matches) return void rest();
    age += 1e3 * dt * speed, again && (age = Math.min(age, fade));
    const pushing = down || time < until, target = pushing ? 1 : 0;
    for (let k = 0; k < 8; k++) {
      const h = dt / 8;
      if (material && material[2]) {
        const stiffness = pushing ? 846 : material[2];
        velocity += ((target - pressure) * stiffness - velocity * (pushing ? 48 : 1.13 * Math.sqrt(stiffness))) * h;
      } else velocity += material ? ((target - pressure) * (pushing ? 1300 : 448) - velocity * (pushing ? 60 : 23.5)) * h : ((target - pressure) * (pushing ? 1700 : 690) - velocity * (pushing ? 69 : 26)) * h;
      pressure += velocity * h, advance(h);
    }
    Math.abs(pressure - target) + Math.abs(velocity) < .007 && (pressure = target, velocity = 0), 
    Math.abs(tail - target) + Math.abs(tailV) < .004 && pressure === target && (tail = target, 
    tailV = 0), renderContact(), position < 1 && (rate += ((again ? material ? 1.29 : 1.36 : 1) - rate) * (1 - Math.exp(18 * -dt)), 
    position = clamp(position + 1e3 * dt * speed * rate / 1460), paint(position, 0), 
    1 === position && again && (position = 0, again = !1, rate = 1, age = Math.min(age, fade)));
    const t = age;
    tint(ease(t / 255) * (1 - ease((t - fade) / 510))), syncCuts?.(), (material && (tailV || tail !== target) || velocity || pressure !== target || !down && pushing || position < 1 || age < fade + 510 || latchV) && (tick = requestAnimationFrame(step));
  }
  function start() {
    tick || (clock = performance.now(), tick = requestAnimationFrame(step));
  }
  function release(e) {
    !down || null != e.pointerId && e.pointerId !== heldId || (heldId = null, down = !1, 
    start());
  }
  function trigger(event) {
    if ("hover" !== mode && sound?.(), event?.isTrusted && 0 === event.detail) return cancelAnimationFrame(tick), 
    tick = 0, void rest();
    reduce.matches ? rest() : (1 === position ? (position = 0, rate = 1, carry = lastAmount, 
    age = 0) : position > .1 && (again = !0, carry = 0, age > fade && (age = 255 * (1 - clamp((age - fade) / 510)))), 
    start());
  }
  function reset() {
    cancelAnimationFrame(tick), tick = 0, on = down = !1, heldId = null, rate = 1, until = 0, 
    rest();
  }
  const pairs = "manual" === mode ? [] : [ [ "pointerdown", function(e) {
    0 === e.button && !1 !== e.isPrimary && null === heldId && (heldId = e.pointerId, 
    down = !0, contactTime = performance.now(), until = contactTime + (material ? material[4] || 78 : 68), 
    reduce.matches || start());
  } ], ...[ "pointercancel", "pointerleave", "pointerup", "blur", "lostpointercapture" ].map(event => [ event, release ]) ];
  if ("click" === mode && pairs.push([ "click", trigger ]), "hover" === mode) {
    let inside = !1;
    const enter = e => {
      "touch" === e.pointerType || inside || e.buttons || (inside = !0, trigger());
    }, leave = () => {
      inside = !1;
    };
    pairs.push([ "pointerenter", enter ], [ "pointerleave", leave ], [ "pointercancel", leave ], [ "blur", leave ], [ "click", e => {
      inside || trigger(e);
    } ]);
  }
  for (const [key, f] of pairs) button.addEventListener(key, f);
  return reset(), {
    play: trigger,
    reset: reset,
    toggle: !1,
    paintParts: paintParts,
    recolor(p, start, end) {
      if (!inspect || !paintParts.includes(p) || ![ start, end ].every(c => /^#[a-f0-9]{6}$/i.test(c))) return;
      const {node: node, key: key, raw: raw} = p, alpha = 9 === raw.length ? raw.slice(7) : "", record = inks.find(r => r[0] === node && r[1] === key);
      record ? (record[2] = start, record[3] = end) : inks.push([ node, key, start, end, alpha ]), 
      p.start = start, p.end = end, node.setAttribute(key, blend(start, end, lastAmount) + alpha);
    },
    destroy() {
      cancelAnimationFrame(tick);
      for (const [key, f] of pairs) button.removeEventListener(key, f);
    }
  };
}

function punch(svg,id){
 const ns=svg.namespaceURI
 const create=tag=>svg.ownerDocument.createElementNS(ns,tag)
 const sync=[],mask=create('mask'),base=create('rect'),outer=create('g')
 mask.id=id||'jelly'+Math.random().toString(36).slice(2)
 mask.setAttribute('maskUnits','userSpaceOnUse')
 for(const el of [base,mask])for(const [k,v] of Object.entries({x:-60,y:-60,width:120,height:120}))el.setAttribute(k,v)
 base.setAttribute('fill','white')
 mask.append(base)
 let cutting=false
 function mirror(el){
  if(['defs','clipPath','mask'].includes(el.localName))return
  const keys=['fill','stroke'].filter(k=>el.getAttribute(k)==='white')
  if(!cutting&&!keys.length&&!el.querySelector('[fill="white"],[stroke="white"]'))return
  if(keys.length)cutting=true
  const copy=el.cloneNode(false)
  for(const k of ['fill','stroke'])if(el.hasAttribute(k)&&el.getAttribute(k)!=='none')copy.setAttribute(k,'white')
  copy.removeAttribute('id')
  for(const child of el.children){const node=mirror(child);if(node)copy.append(node)}
  for(const k of keys){copy.setAttribute(k,'black');el.setAttribute(k,'none')}
  if(keys.length&&!keys.includes('fill'))copy.setAttribute('fill','none')
  sync.push(()=>{for(const k of ['transform','opacity','d','x','y','cx','cy','r','rx','ry','width','height','stroke-dashoffset','stroke-width','fill-opacity','stroke-opacity']){
   const v=el.getAttribute(k)
   if(copy.getAttribute(k)!==v)v==null?copy.removeAttribute(k):copy.setAttribute(k,v)
  }})
  return copy
 }
 const root=svg.firstElementChild,cut=mirror(root)
 if(!cut)return ()=>{}
 mask.append(cut)
 outer.setAttribute('mask','url(#'+mask.id+')')
 outer.append(root)
 svg.append(outer,mask)
 return ()=>{for(const update of sync)update()}
}
function samples([type,f,d],style){
 const sharp=style==='crisp',tau=Math.PI*2
 f*=sharp?1.24:1
 const data=new Float32Array(Math.ceil(d*(sharp?.81:1)*48))
 let seed=1927,low=0,high=0
 for(let i=0;i<data.length;i++){
  const t=i/48000,u=i/data.length
  const next=((seed=Math.imul(1664525,seed)+1013904223>>>0)/2147483648-1)
  low+=.09*(next-low);high+=(sharp?.49:.29)*(next-high)
  const noise=high-low
  const tone=(delay,p,glide,decay)=>{
   const x=t-delay
   return x>0?Math.sin(tau*f*(p*x+glide*.014*(1-Math.exp(-x/.014))))*(1-Math.exp(-x*1500))*Math.exp(-x/decay):0
  }
  let v
  if(type==='paper')v=noise*(.85*Math.sin(Math.PI*u)**2+.36*Math.sin(2*Math.PI*u)**4)+.22*tone(.013,1,.4,.022)
  else if(type==='snap')v=.7*tone(0,1.6,.6,.009)+tone(.029,1,.35,.016)+noise*(Math.exp(-t*165)+1.7*Math.exp(-Math.abs(t-.029)*235))
  else if(type==='bell')v=.63*tone(0,1,0,.048)+.36*tone(.023,1.5,0,.043)
  else v=tone(0,1,type==='pop'?-.61:.83,.026)+.18*tone(.005,2,.4,.012)
  data[i]=v*.14*Math.min(1,i/70,(1-u)*6)
 }
 return data
}
function playSound(preset,style,generate){
 try{
  const key=Symbol.for('madeofjelly.audio')
  const state=window[key]??={ctx:new AudioContext()}
  const ctx=state.ctx
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
  const now=ctx.currentTime
  if(state.last!=null&&now-state.last<.055)return
  state.last=now
  const data=generate(preset,style),b=ctx.createBuffer(1,data.length,48000)
  b.copyToChannel(data,0)
  const src=ctx.createBufferSource()
  src.buffer=b;src.connect(ctx.destination);src.start()
 }catch{}
}
function palette(name,base,ink){
 const rgb=[1,3,5].map(i=>parseInt(ink.slice(i,i+2),16))
 const light=(rgb[0]*.21+rgb[1]*.72+rgb[2]*.07)/255
 const shade=(target,k)=>'#'+rgb.map(c=>Math.round(c+(target-c)*k).toString(16).padStart(2,'0')).join('')
 const deep=name==='Agent'?shade(light<.22?255:0,light<.22?.39:.8):light<.28?shade(255,.74):shade(0,.74)
 const lightDetail=name!=='Agent'&&light>.73?shade(0,.76):'white'
 const accent=light>.65?shade(0,.38):shade(255,.42)
 return raw=>{
   if(raw===base)return ink
   if(/^(white|#fff|#ffffff)$/i.test(raw))return lightDetail
   if(!/^#[a-f0-9]{6}$/i.test(raw))return raw
   if(/^#(241535|092443|601142|251852|31223C|361141|302058|54328D)$/i.test(raw))return deep
   if(name==='Coin'&&raw==='#FFF0A0'||name==='Gem'&&raw==='#96E6FF')return lightDetail
   if(['Coin','Gem','Flame','Sprout','Medal','Trophy','Rocket','Lightbulb','GraduationCap','PartyPopper'].includes(name))return accent
   return ink
 }
}
function paintSvg(html,name,ink,partColors){
 let index=0
 const active=/^#[a-f0-9]{6}$/i.test(ink)
 if(!active&&!partColors)return html
 const base=html.match(/data-color="([^"]+)"/)[1]
 if(!active)ink=base
 const paint=active?palette(name,base,ink):x=>x
 return html.replace('data-color="'+base+'"','data-color="'+ink+'"')
  .replace(/<mask\b[\s\S]*?<\/mask>|(fill|stroke)="([^"]+)"/g,(s,key,v)=>{
    if(!key)return s
    const setting=partColors?.['p'+index++],pair=typeof setting==='string'?[setting,setting]:setting
    if(v==='none')return s
    const next=Array.isArray(pair)&&pair.length===2&&pair.every(x=>typeof x==='string'&&/^#[a-f0-9]{6}$/i.test(x))?pair[0]:paint(v)
    return key+'="'+next+'"'
  })
}