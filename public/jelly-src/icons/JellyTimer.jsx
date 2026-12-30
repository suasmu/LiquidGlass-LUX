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
const artwork = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"64\" height=\"64\" data-color=\"#FF602D\" viewBox=\"-11.905 -11.905 23.81 23.81\" style=\"overflow:visible\"><g xmlns=\"http://www.w3.org/2000/svg\" fill=\"#FF602D\">\n<rect x=\"-3.52\" y=\"-11.58\" width=\"7.04\" height=\"2.82\" rx=\"1.41\"/>\n<rect x=\"6.26\" y=\"-8.64\" width=\"4.46\" height=\"2.78\" rx=\"1.39\" transform=\"rotate(43 8.49 -7.25)\"/>\n<circle cy=\"1.6\" r=\"9.32\"/>\n<path d=\"M0 1.6V-3.95\" stroke=\"white\" stroke-width=\"2.18\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/><circle cy=\"1.6\" r=\"1.8\" fill=\"white\"/></g></svg>";
const defaultParts = undefined;
export const JellyTimer = forwardRef(function JellyTimer(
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
    svg.setAttribute("viewBox", sizeBox("Timer",size));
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
      sound === 'soft' || sound === 'crisp' ? () => playSound(["bell",880,148], sound, samples) : undefined);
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
   html=html.replace(/viewBox="[^"]+"/,'viewBox="'+sizeBox("Timer",size)+'"');
   html=paintSvg(html,"Timer",typeof color==='string'&&/^#[0-9a-f]{6}$/i.test(color)?color:/^#[0-9a-f]{6}$/i.test(endColor)?"#FF602D":undefined,partColors);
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
  const stroke = (d, width, color = "#fff") => add("path", {
    d: d,
    fill: "none",
    stroke: color,
    "stroke-width": width,
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  });
  let check, trend, on = !1, tick = 0;
  const box = svg.getAttribute("data-color") || "#339CFF", clamp = n => Math.min(1, Math.max(n, 0)), ease = n => (n = clamp(n)) * n * (3 - 2 * n), scale = (x, y = x) => "scale(" + x + " " + y + ")", move = (x, y) => "translate(" + x + " " + y + ")", rot = a => "rotate(" + a + ")", set = (node, v) => node.setAttribute("transform", v), opacity = (node, x) => node.setAttribute("opacity", clamp(x)), around = (x, y, tr) => move(x, y) + tr + move(-x, -y), windowed = (t, start, end, ramp = .14) => ease((t - start) / ramp) * ease((end - t) / ramp), beat = (t, a, b, c) => ((t, p = .4) => t < p ? ease(t / p) : 1 - ease((t - p) / (1 - p)))((t - a) / (c - a), (b - a) / (c - a));
  trend = stroke("M0-5.2A6.8 6.8 0 1 1-.01-5.2", 1.34), check = stroke("M-3.3 1.3L-.7 3.9 3.8-.9", 2.15);
  const colorMap = {
    Timer: "#FF491D"
  }, parts = [];
  for (const node of [ root, ...root.querySelectorAll("[fill],[stroke]") ]) for (const key of [ "fill", "stroke" ]) node.getAttribute(key) === box && parts.push([ node, key ]);
  const from = [ 1, 3, 5 ].map(i => parseInt(box.slice(i, i + 2), 16)), to = from.map((c, k) => "#FF602D" === box ? parseInt(colorMap.Timer.slice(1 + 2 * k, 3 + 2 * k), 16) : Math.round(.91 * c));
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
    const identity = x => x, startPaint = customPaint ? palette("Timer", box, initialInk) : identity, endPaint = customPaint ? palette("Timer", box, finish) : identity, normalize = x => "white" === x || "#fff" === x ? "#FFFFFF" : x.slice(0, 7);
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
    clearFrame(), function(t) {
      {
        const progress = ease((t - .06) / .387), hit = (windowed(t, .427, .994, .102), beat(t, .478, .638, .8));
        set(paths[0], move(0, 1.65 * beat(t, 0, .059, .138)));
        const angle = (360 * progress - 12 * beat(t, 0, .06, .138)) * Math.PI / 180, m = windowed(t, .438, .981, .156), k = windowed(t, .498, .963, .164), x = -.77 * m, y = 1.6 + 2.43 * m, d = "M" + -3.92 * m + " " + (1.6 - .61 * m) + "L" + x + " " + y + "L" + ((5.55 - 1.1 * windowed(t, .028, .53, .09)) * Math.sin(angle) * (1 - m) + 4.01 * k) + " " + ((1.6 - (5.55 - 1.1 * windowed(t, .028, .53, .09)) * Math.cos(angle)) * (1 - m) + m * (1.58 - 2.57 * k));
        paths[3].setAttribute("d", d), set(paths[4], move(x, y - 1.6) + around(0, 1.6, scale(1 - .4 * m))), 
        opacity(paths[4], 1 - m), ((path, v) => {
          path.setAttribute("pathLength", "1"), path.setAttribute("stroke-dasharray", "1 1"), 
          path.setAttribute("stroke-dashoffset", 1 - clamp(v)), opacity(path, 8 * v);
        })(trend, progress), opacity(trend, .42 * (1 - ease((t - .428) / .122)) * ease(18 * progress)), 
        opacity(check, 0), set(root, around(0, 1.6, scale(1 + .078 * hit - .018 * beat(t, .755, .826, .952))));
      }
      beat(t, 0, .193, .46), beat(t, .407, .557, .765);
    }(t), frameTime = t, frameState = v;
  }
  function tint(amount) {
    clearFrame(), customPaint || function(amount) {
      const color = amount <= 0 ? box : "#" + from.map((c, k) => Math.round(c + (to[k] - c) * amount).toString(16).padStart(2, "0")).join("");
      if (previous !== color) for (const [node, key] of parts) node.setAttribute(key, color);
      previous = color;
    }(amount);
    const t = frameTime, v = frameState, B = (a, b, c) => beat(t, a, b, c), E = (a, b) => ease((t - a) / (b - a)), gold = (B(.015, .33, .8), 
    B(.16, .49, .87), B(.55, .71, .91), clamp(v), "#FFC544"), change = (el, key, value) => {
      restoreFrame.push([ el, key, el.getAttribute(key) ]), el.setAttribute(key, value);
    }, mark = (i, x, y, h, r = 0, z = 1) => {
      const n = marks[i];
      opacity(n, h), set(n, move(x, y) + rot(r) + scale(Math.max(.01, z * (.38 + .62 * h))));
    };
    switch ("Timer") {
     case "Timer":
      {
        const h = E(.4, .54) - E(.84, .99);
        ((i, c, k, attr, via) => {
          if (customPaint || k <= 0) return;
          const el = root;
          let nodes = pigments.get(el);
          nodes || (nodes = [ el, ...el.querySelectorAll("[fill],[stroke]") ], pigments.set(el, nodes));
          for (const node of nodes) for (const key of [ "fill", "stroke" ]) {
            const raw = node.getAttribute(key) || (null === key && node === el ? box : "");
            if (!/^#[a-f0-9]{6}$/i.test(raw) || "#ffffff" === raw.toLowerCase()) continue;
            const mid = via && 2 * clamp(k), src = mid > 1 ? via : raw, dst = mid && mid <= 1 ? via : "#22CA91", f = mid ? mid > 1 ? mid - 1 : mid : clamp(k), value = "#" + [ 1, 3, 5 ].map(j => {
              const h = parseInt(src.slice(j, j + 2), 16), l = parseInt(dst.slice(j, j + 2), 16);
              return Math.round(h + (l - h) * f).toString(16).padStart(2, "0");
            }).join("");
            change(node, key, value);
          }
        })(0, 0, h, 0, gold), ((i, x, y, r = 0, sx = 1, sy = sx, cx = 0, cy = 0) => {
          if (!x && !y && !r && 1 === sx && 1 === sy) return;
          const el = i < 0 ? root : paths[i];
          change(el, "transform", move(x, y) + around(cx, cy, rot(r) + scale(sx, sy)) + (el.getAttribute("transform") || ""));
        })(-1, 0, -1.35 * B(.46, .59, .79) + .42 * B(.71, .78, .93), 0, 1 + .054 * h), ((x, y, h, r = 0, dist = 3) => {
          for (let i = 0; i < 2; i++) {
            const d = i ? 1 : -1, ang = (r + 27 * d) * Math.PI / 180;
            mark(i, x + Math.sin(ang) * (dist + 2 * h), y - Math.cos(ang) * (dist + 2 * h), h, r + 27 * d);
          }
        })(7, -7, B(.44, .56, .77), 41, 3);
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
  let pressure = 0, velocity = 0, down = !1, until = 0, clock = 0, position = 1, again = !1, rate = 1, travel = 0, latchV = 0, heldId = null, age = 1 / 0, contactTime = -1 / 0, tail = 0, tailV = 0, phase = 0, phaseV = 0, follow = 0, followV = 0, accent = 1;
  function advance(h, pushing) {}
  function renderContact() {
    {
      const p = .86 * pressure;
      return void set(wrap, move(0, 1.12 * p) + rot(-2.2 * p) + scale(1 - .048 * p, 1 - .159 * p));
    }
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
    age += 1e3 * dt * speed, again && (age = Math.min(age, 1880));
    const pushing = down || time < until, target = pushing ? 1 : 0;
    for (let k = 0; k < 8; k++) {
      const h = dt / 8;
      velocity += ((target - pressure) * (pushing ? 1700 : 690) - velocity * (pushing ? 69 : 26)) * h, 
      pressure += velocity * h, advance();
    }
    Math.abs(pressure - target) + Math.abs(velocity) < .007 && (pressure = target, velocity = 0), 
    Math.abs(tail - target) + Math.abs(tailV) < .004 && pressure === target && (tail = target, 
    tailV = 0), renderContact(), position < 1 && (rate += ((again ? 1.36 : 1) - rate) * (1 - Math.exp(18 * -dt)), 
    position = clamp(position + 1e3 * dt * speed * rate / 2300), paint(position, 0), 
    1 === position && again && (position = 0, again = !1, rate = 1, age = Math.min(age, 1880)));
    const t = age;
    tint(ease(t / 255) * (1 - ease((t - 1880) / 510))), syncCuts?.(), (velocity || pressure !== target || !down && pushing || position < 1 || age < 2390 || latchV) && (tick = requestAnimationFrame(step));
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
    age = 0) : position > .1 && (again = !0, carry = 0, age > 1880 && (age = 255 * (1 - clamp((age - 1880) / 510)))), 
    start());
  }
  function reset() {
    cancelAnimationFrame(tick), tick = 0, on = down = !1, heldId = null, rate = 1, until = 0, 
    rest();
  }
  const pairs = "manual" === mode ? [] : [ [ "pointerdown", function(e) {
    0 === e.button && !1 !== e.isPrimary && null === heldId && (heldId = e.pointerId, 
    down = !0, contactTime = performance.now(), until = contactTime + 68, reduce.matches || start());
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