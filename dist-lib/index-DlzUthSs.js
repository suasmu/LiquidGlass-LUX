import { shallowRef as Kt, onMounted as io, onScopeDispose as Ql, toValue as Jl, defineComponent as qt, computed as Pe, watch as mt, openBlock as L, createElementBlock as V, h as Ba, isVNode as Qn, Text as _i, Comment as Hi, Fragment as Yt, useAttrs as Is, createBlock as Ze, unref as U, normalizeClass as Oe, createSlots as mn, withCtx as Ee, createVNode as He, renderSlot as Nt, createCommentVNode as at, normalizeProps as sn, guardReactiveProps as nn, useModel as bo, withKeys as qi, createElementVNode as W, renderList as va, normalizeStyle as lt, createTextVNode as da, toDisplayString as We, mergeModels as ro, ref as Dt, onUnmounted as $o, mergeProps as Ta, nextTick as pr, watchEffect as Vi, provide as gn, useId as vn, resolveDynamicComponent as Ya, onUpdated as ec, markRaw as tc, resolveComponent as ac, inject as $s, cloneVNode as oc, onBeforeUnmount as sc, withModifiers as nc, TransitionGroup as rc, isRef as ic, Teleport as lc } from "vue";
import { createAccordionController as cc, Accordion as uc, AccordionItem as dc, AccordionHeader as hc, AccordionTrigger as fc, AccordionPanel as pc } from "@ui-sdk/vue/accordion";
import { Button as mc } from "@ui-sdk/vue/button";
import { Toolbar as gc, ToolbarSeparator as vc, ToolbarButton as Yi } from "@ui-sdk/vue/toolbar";
import { Carousel as bc, CarouselViewport as xc, CarouselContent as wc, CarouselItem as yc, CarouselPrevious as Mc, CarouselNext as kc, CarouselPlayToggle as Sc, CarouselIndicatorGroup as Tc, CarouselIndicator as Ec } from "@ui-sdk/vue/carousel";
import { Checkbox as Rc } from "@ui-sdk/vue/checkbox";
import { DateInputSegment as Ki, createDateInputController as Cc, DateInput as Ac } from "@ui-sdk/vue/date-input";
import { TimeInputSegment as ji, createTimeInputController as Lc, TimeInput as Fc } from "@ui-sdk/vue/time-input";
import { DialogClose as Pc, DialogDescription as $c, DialogTitle as Bc, DialogContent as zc, DialogBackdrop as Ic, Dialog as Oc } from "@ui-sdk/vue/dialog";
import { AlertDialogClose as Dc, AlertDialogDescription as Nc, AlertDialogTitle as Uc, AlertDialogContent as Wc, AlertDialogBackdrop as Gc, AlertDialog as Xc } from "@ui-sdk/vue/alert-dialog";
import { MenuSub as Zi, MenuSubTrigger as Qi, MenuSubContent as Ji, MenuItem as el, Menu as _c, MenuTrigger as Jn, MenuContent as tl, MenuItemIndicator as al, MenuCheckboxItem as Hc, MenuRadioGroup as qc, MenuRadioItem as Vc, MenuGroup as Yc, MenuGroupLabel as Kc, MenuShortcut as jc, MenuSeparator as Zc } from "@ui-sdk/vue/menu";
import { Field as ol, FieldLabel as sl, FieldError as Qc } from "@ui-sdk/vue/field";
import { createInputController as Jc, InputGroup as eu, Input as tu } from "@ui-sdk/vue/input";
import { Popover as au, PopoverTrigger as ou, PopoverContent as su } from "@ui-sdk/vue/popover";
import { createCommandController as nu, Command as ru, CommandInput as iu, CommandList as lu, CommandItem as cu, CommandEmpty as uu } from "@ui-sdk/vue/command";
import { Select as du, SelectLabel as hu, SelectTrigger as fu, SelectValue as pu, SelectContent as mu, SelectList as gu, SelectItem as vu } from "@ui-sdk/vue/select";
import { sheetPhysics as bu, createDrawerController as xu, Drawer as wu, DrawerOutlet as yu, DrawerBackdrop as Mu, DrawerContent as ku, DrawerHandle as Su, DrawerTitle as Tu, DrawerDescription as Eu, DrawerClose as Ru } from "@ui-sdk/vue/drawer";
import { Slider as Cu, SliderTrack as Au, SliderThumb as Lu } from "@ui-sdk/vue/slider";
import { scrubTo as Fu } from "@ui-sdk/core/number";
import { Switch as Pu } from "@ui-sdk/vue/switch";
import { SegmentedControl as $u, SegmentedControlItem as Bu } from "@ui-sdk/vue/segmented-control";
import { Toast as zu, ToastTitle as Iu, ToastDescription as Ou, ToastClose as Ar, ToastAction as Du, ToastRegion as Nu, toast as nl } from "@ui-sdk/vue/toast";
const Uu = ["TopLeft", "TopRight", "BottomRight", "BottomLeft"];
function Lr(e, t, a) {
  const s = e.borderRadius;
  if (s && !s.includes("%") && !s.includes(" ") && !s.includes("/")) return Math.min(parseFloat(s) || 0, t / 2, a / 2);
  const o = e.borderTopLeftRadius;
  return !o.includes("%") && !o.includes(" ") && o === e.borderTopRightRadius && o === e.borderBottomRightRadius && o === e.borderBottomLeftRadius ? Math.min(parseFloat(o) || 0, t / 2, a / 2) : Uu.map((n) => {
    const [l = "0", u = l] = e[`border${n}Radius`].split(" ");
    return { x: Math.max(0, ts(l, t)), y: Math.max(0, ts(u, a)) };
  });
}
const rl = (e) => typeof e == "number" ? e > 0 : e.some((t) => t.x > 0 && t.y > 0), Wu = (e, t) => typeof e == "number" ? Math.max(0, e - t) : e.map((a) => ({ x: Math.max(0, a.x - t), y: Math.max(0, a.y - t) })), Rs = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function No(e, t) {
  const a = [];
  let s = 0, o = 0;
  for (let n = 0; n < e.length; n++) {
    const l = e[n];
    l === "(" ? s++ : l === ")" ? s-- : l === t && s === 0 && (a.push(e.slice(o, n)), o = n + 1);
  }
  return a.push(e.slice(o)), a.map((n) => n.trim()).filter(Boolean);
}
const ts = (e, t) => e.endsWith("%") ? t * parseFloat(e) / 100 : parseFloat(e) || 0;
function os(e, t) {
  if (!e) return t / 2;
  const a = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);
  return a ? t * Number(a[1]) / 100 + (a[2] === "-" ? -1 : 1) * Number(a[3]) : /^-?[\d.]/.test(e) ? ts(e, t) : e === "left" || e === "top" ? 0 : e === "right" || e === "bottom" ? t : t / 2;
}
function mr(e, t, a) {
  let [s, o, n, l] = No(e, " ");
  return l ? [s === "right" ? t - os(o, t) : os(o, t), n === "bottom" ? a - os(l, a) : os(l, a)] : ((s === "top" || s === "bottom" || o === "left" || o === "right") && ([s, o] = [o, s]), [os(s, t), os(o, a)]);
}
const Fr = /* @__PURE__ */ new WeakMap();
function hs(e, t = "") {
  const a = Fr.get(e);
  if (a && a.key === t) return a.ok;
  let s = !1;
  try {
    const o = document.createElement("canvas");
    o.width = o.height = 1;
    const n = o.getContext("2d", { willReadFrequently: !0 });
    n && (n.drawImage(e, 0, 0, 1, 1), n.getImageData(0, 0, 1, 1), s = !0);
  } catch {
  }
  return Fr.set(e, { key: t, ok: s }), s;
}
const Sn = /* @__PURE__ */ new WeakMap();
function gr(e, t) {
  if (e.complete) return e.naturalWidth > 0;
  if (!t) return !1;
  let a = Sn.get(e);
  if (!a) {
    const s = a = /* @__PURE__ */ new Set();
    Sn.set(e, s), e.addEventListener(
      "load",
      () => {
        Sn.delete(e), s.forEach((o) => o());
      },
      { once: !0 }
    );
  }
  return a.add(t), !1;
}
const il = (e) => {
  try {
    const t = new URL(e, location.href);
    return t.protocol === "data:" || t.protocol === "blob:" || t.origin === location.origin;
  } catch {
    return !1;
  }
}, Us = /* @__PURE__ */ new Map();
function ll(e) {
  let t = Us.get(e);
  return t || (Us.size > 200 && Us.clear(), t = new Image(), il(e) || (t.crossOrigin = "anonymous"), t.decoding = "async", t.src = e, Us.set(e, t)), t;
}
const Pr = 4e6, Gu = 8e6, ss = /* @__PURE__ */ new Map(), Tn = /* @__PURE__ */ new WeakMap(), En = /* @__PURE__ */ new WeakSet(), $r = /* @__PURE__ */ new WeakMap();
let Rn = 0, Cn = 0;
function Xu(e, t) {
  const { naturalWidth: a, naturalHeight: s, src: o } = e;
  if (a * s > 1e6 && typeof createImageBitmap == "function" && !En.has(e)) {
    const n = ss.get(e);
    if (n)
      return ss.delete(e), ss.set(e, n), n;
    const l = Tn.get(e);
    if (t && l)
      return l.add(t), null;
    if (t && Cn < 2 && typeof fetch == "function" && performance.now() >= ($r.get(e) ?? 0)) {
      const u = /* @__PURE__ */ new Set([t]);
      Tn.set(e, u), Cn++;
      const r = Math.min(1, Math.sqrt(Pr / (a * s)));
      return fetch(o, { credentials: il(o) ? "same-origin" : "omit", cache: "force-cache" }).then((i) => i.ok ? i.blob() : Promise.reject()).then((i) => createImageBitmap(i, {
        resizeWidth: Math.max(1, Math.floor(a * r)),
        resizeHeight: Math.max(1, Math.floor(s * r)),
        resizeQuality: "medium"
      })).then((i) => {
        const c = i.width * i.height;
        if (c > Pr) {
          i.close(), En.add(e);
          return;
        }
        for (; Rn + c > Gu; ) {
          const h = ss.entries().next().value;
          if (!h) break;
          const [f, M] = h;
          Rn -= M.width * M.height, ss.delete(f), $r.set(f, performance.now() + 5e3), M.close();
        }
        ss.set(e, i), Rn += c;
      }).catch(() => En.add(e)).finally(() => {
        Cn--, Tn.delete(e), u.forEach((i) => i());
      }), null;
    }
  }
  return hs(e) ? e : null;
}
function Br(e, t, a, s, o, n, l) {
  const u = l.objectFit;
  let r = o.w, i = o.h;
  if (u !== "fill") {
    const M = Math.min(o.w / a, o.h / s), w = u === "cover" ? Math.max(o.w / a, o.h / s) : u === "none" ? 1 : u === "scale-down" ? Math.min(1, M) : M;
    r = a * w, i = s * w;
  }
  const [c, h] = mr(l.objectPosition, o.w - r, o.h - i), f = rl(n) || r > o.w + 0.5 || i > o.h + 0.5;
  f && (e.save(), e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, n), e.clip()), e.drawImage(t, o.x + c, o.y + h, r, i), f && e.restore();
}
const zr = /* @__PURE__ */ new WeakMap();
let Ir = !1;
function _u(e, t, a, s, o, n) {
  if (Ir) return;
  const l = `${a}|${n}|${Math.round(s.w)}x${Math.round(s.h)}`;
  let u = zr.get(t);
  if (!u || u.key !== l) {
    const r = t.cloneNode(!0), i = [t, ...t.querySelectorAll("*")], c = [r, ...r.querySelectorAll("*")];
    i.forEach((f, M) => {
      const w = getComputedStyle(f), v = c[M];
      v.removeAttribute("class"), v.style.fill = w.fill, v.style.stroke = w.stroke, v.style.animation = "none";
    }), r.setAttribute("xmlns", "http://www.w3.org/2000/svg"), r.setAttribute("width", String(s.w)), r.setAttribute("height", String(s.h)), r.style.color = a;
    const h = new Image();
    h.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(r))}`, u = { key: l, image: h }, zr.set(t, u);
  }
  gr(u.image, o) && (hs(u.image) ? e.drawImage(u.image, s.x, s.y, s.w, s.h) : Ir = !0);
}
function Or(e, t) {
  const a = [];
  for (const s of e) {
    const o = No(s, " "), n = [];
    for (; o.length && /^-?[\d.]+(%|px)$/.test(o[o.length - 1]); ) n.unshift(o.pop());
    if (!o.length) continue;
    const l = o.join(" ").replace(/currentcolor/gi, t);
    n.length || a.push({ color: l, at: null, px: !1 });
    for (const u of n) a.push({ color: l, at: parseFloat(u), px: u.endsWith("px") });
  }
  return a.length > 1 ? a : null;
}
function cl(e, t) {
  const a = /^url\((['"]?)(.*)\1\)$/.exec(e);
  if (a) return { kind: "url", src: a[2] };
  const s = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);
  if (!s) return null;
  const o = !!s[1], n = No(s[3], ","), l = n[0] ?? "", u = l.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), r = u === "" && l !== "";
  if (s[2] === "linear") {
    let w = Math.PI, v = "", y = r;
    if (/^to\s/.test(u)) {
      const S = /top/.test(u) ? "t" : /bottom/.test(u) ? "b" : "", k = /left/.test(u) ? "l" : /right/.test(u) ? "r" : "";
      S && k ? v = S + k : w = { t: 0, r: Math.PI / 2, b: Math.PI, l: Math.PI * 1.5 }[S || k] ?? Math.PI, y = !0;
    } else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(u)) {
      const S = parseFloat(u);
      w = u.endsWith("turn") ? S * Math.PI * 2 : u.endsWith("grad") ? S * Math.PI / 200 : u.endsWith("rad") ? S : S * Math.PI / 180, y = !0;
    }
    const m = Or(y ? n.slice(1) : n, t);
    return m && { kind: "linear", repeating: o, stops: m, angle: w, corner: v };
  }
  const i = r || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(u), [c = "", h = "center"] = i ? u.split(/\s*\bat\s+/) : [], f = c.match(/-?[\d.]+(px|%)/g) ?? [], M = Or(i ? n.slice(1) : n, t);
  return M && {
    kind: "radial",
    repeating: o,
    stops: M,
    circle: /circle/.test(c) || f.length === 1,
    extent: /(closest|farthest)-(side|corner)/.exec(c)?.[0] ?? "farthest-corner",
    size: f,
    at: h
  };
}
const Ws = /* @__PURE__ */ new Map();
function Hu(e) {
  const t = e.backgroundImage, a = /currentcolor/i.test(t) ? `${t}|${e.color}` : t;
  let s = Ws.get(a);
  return s || (Ws.size > 300 && Ws.clear(), s = No(t, ",").map((o) => cl(o, e.color)), Ws.set(a, s)), s;
}
function Dr(e) {
  const t = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);
  if (t) return `rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;
  const a = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);
  return a ? `${a[1]} / 0)` : e;
}
function Nr(e, t, a, s = 1) {
  const o = e.map((c) => c.at === null ? null : c.px ? c.at / Math.max(t, 1e-6) : c.at / 100);
  o[0] === null && (o[0] = 0), o[o.length - 1] === null && (o[o.length - 1] = 1);
  for (let c = 1; c < o.length; c++) {
    if (o[c] === null) {
      let h = c;
      for (; o[h] === null; ) h++;
      const f = o[c - 1], M = Math.max(o[h], f);
      for (let w = c; w < h; w++) o[w] = f + (M - f) * (w - c + 1) / (h - c + 1);
    }
    o[c] = Math.max(o[c], o[c - 1]);
  }
  let n = [];
  e.forEach((c, h) => {
    const f = o[h], M = e[h - 1], w = e[h + 1], v = !Rs(c.color), y = v && !!M && Rs(M.color), m = v && !!w && Rs(w.color);
    y && n.push([f, Dr(M.color)]), m && n.push([f, Dr(w.color)]), !y && !m && n.push([f, c.color]);
  });
  let l = n[0][0], u = n[n.length - 1][0];
  const r = u - l;
  if (a && r > 1e-4) {
    const c = Math.floor(-l / r), h = Math.ceil((s - l) / r) - c;
    if (h > 200) return null;
    const f = n;
    n = [];
    for (let M = c; M < c + h; M++) for (const [w, v] of f) n.push([w + M * r, v]);
    l += c * r, u = l + h * r;
  }
  const i = Math.max(u - l, 0.02 / Math.max(t, 1e-6));
  return { from: l, to: l + i, stops: n.map(([c, h]) => [Math.min(1, Math.max(0, (c - l) / i)), h]) };
}
function ul(e, t, a, s) {
  if (t.kind === "linear") {
    let w = t.angle;
    if (t.corner) {
      const R = Math.atan2(s, a);
      w = { tr: R, br: Math.PI - R, bl: Math.PI + R, tl: -R }[t.corner] ?? R;
    }
    const v = Math.sin(w), y = Math.cos(w), m = Math.abs(a * v) + Math.abs(s * y), S = Nr(t.stops, m, t.repeating);
    if (!S) return;
    const k = (R) => a / 2 + v * m * (R - 0.5), g = (R) => s / 2 - y * m * (R - 0.5), b = e.createLinearGradient(k(S.from), g(S.from), k(S.to), g(S.to));
    for (const [R, d] of S.stops) b.addColorStop(R, d);
    e.fillStyle = b, e.fillRect(0, 0, a, s);
    return;
  }
  const [o, n] = mr(t.at, a, s), l = [Math.abs(o), Math.abs(a - o)], u = [Math.abs(n), Math.abs(s - n)], r = t.extent.startsWith("closest") ? Math.min : Math.max;
  let i = r(...l), c = r(...u);
  if (t.size.length ? (i = ts(t.size[0], a), c = t.size[1] ? ts(t.size[1], s) : i) : t.circle ? i = c = t.extent.endsWith("corner") ? Math.hypot(i, c) : r(i, c) : t.extent.endsWith("corner") && (i *= Math.SQRT2, c *= Math.SQRT2), i < 0.01 || c < 0.01) return;
  const h = Nr(t.stops, i, t.repeating, Math.hypot(Math.max(...l) / i, Math.max(...u) / c));
  if (!h) return;
  const f = Math.max(0, i * h.from), M = e.createRadialGradient(0, 0, f, 0, 0, Math.max(i * h.to, f + 1e-3));
  for (const [w, v] of h.stops) M.addColorStop(w, v);
  e.save(), e.translate(o, n), e.scale(1, c / i), e.fillStyle = M, e.fillRect(-o, -n * i / c, a, s * i / c), e.restore();
}
function qu(e, t, a, s, o) {
  const n = Hu(t), l = No(t.backgroundSize, ","), u = No(t.backgroundPosition, ","), r = No(t.backgroundRepeat, ",");
  for (let i = n.length - 1; i >= 0; i--) {
    const c = n[i];
    if (!c) continue;
    let h = null, f = a.w, M = a.h;
    if (c.kind === "url") {
      const F = ll(c.src);
      if (!gr(F, o) || (h = Xu(F, o), !h)) continue;
      f = F.naturalWidth, M = F.naturalHeight;
    }
    const w = l[i % l.length] ?? "auto";
    if (w === "cover" || w === "contain") {
      const F = (w === "cover" ? Math.max : Math.min)(a.w / f, a.h / M);
      f *= F, M *= F;
    } else {
      const [F = "auto", D = "auto"] = No(w, " "), Z = f / M;
      F !== "auto" && (f = ts(F, a.w)), D !== "auto" && (M = ts(D, a.h)), h && F !== "auto" && D === "auto" && (M = f / Z), h && F === "auto" && D !== "auto" && (f = M * Z);
    }
    if (!(f >= 0.5 && M >= 0.5)) continue;
    const [v, y] = mr(u[i % u.length] ?? "0% 0%", a.w - f, a.h - M), m = r[i % r.length] ?? "repeat", [S, k = S] = m.split(" "), g = m !== "repeat-y" && S !== "no-repeat", b = m !== "repeat-x" && k !== "no-repeat", R = a.x + v, d = a.y + y, x = g ? Math.floor((s.x - R) / f) : 0, T = g ? Math.floor((s.x + s.w - R - 0.01) / f) : 0, A = b ? Math.floor((s.y - d) / M) : 0, O = b ? Math.floor((s.y + s.h - d - 0.01) / M) : 0;
    if (!((T - x + 1) * (O - A + 1) > 400))
      try {
        for (let F = A; F <= O; F++)
          for (let D = x; D <= T; D++)
            e.save(), e.translate(R + D * f, d + F * M), h ? e.drawImage(h, 0, 0, f, M) : ul(e, c, f, M), e.restore();
      } catch {
        e.restore();
      }
  }
}
function Vu(e, t, a, s, o, n, l, u) {
  const r = t.textContent ?? "";
  let i = r.replace(/\s+/g, " ").trim();
  if (!i) return;
  u.selectNodeContents(t);
  const c = [...u.getClientRects()].filter((k) => k.width > 0.5);
  if (!c.some(l)) return;
  const h = a.textTransform;
  h === "uppercase" ? i = i.toLocaleUpperCase(n) : h === "lowercase" ? i = i.toLocaleLowerCase(n) : h === "capitalize" && (i = i.replace(/(^|\s)(\S)/g, (k, g, b) => g + b.toUpperCase()));
  const f = a.direction === "rtl";
  e.font = `${a.fontStyle} ${a.fontWeight} ${a.fontSize} ${a.fontFamily}`, "letterSpacing" in e && (e.letterSpacing = a.letterSpacing === "normal" ? "0px" : a.letterSpacing), e.direction = f ? "rtl" : "ltr", e.textAlign = "left", e.fillStyle = a.color, e.textBaseline = "alphabetic";
  const M = e.measureText("Hgİş"), w = M.fontBoundingBoxAscent, v = M.fontBoundingBoxDescent, y = e.measureText(" ").width, m = i.split(" ");
  let S = 0;
  c.forEach((k, g) => {
    let b = "";
    if (g === c.length - 1) b = m.slice(S).join(" ");
    else
      for (; S < m.length; ) {
        const x = b ? `${b} ${m[S]}` : m[S];
        if (b && e.measureText(x).width > k.width + 1) break;
        b = x, S++;
      }
    if (!b || !l(k)) return;
    const R = g === 0 && !f && /^\s/.test(r) && k.width - e.measureText(b).width > y * 0.5 ? y : 0, d = k.top - o + (k.height - (w + v)) / 2 + w;
    e.fillText(b, k.left - s + R, d);
  });
}
let zo;
function Yu(e, t, a, s) {
  const o = e.getTransform(), n = o.a, l = o.d, u = Math.max(0, Math.floor(t.x * n + o.e)), r = Math.max(0, Math.floor(t.y * l + o.f)), i = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * n + o.e)) - u, c = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * l + o.f)) - r;
  if (i < 1 || c < 1) return;
  const h = Math.ceil(s * n * 3);
  zo ??= document.createElement("canvas"), zo.width = i + 2 * h, zo.height = c + 2 * h;
  const f = zo.getContext("2d");
  f && (f.imageSmoothingEnabled = !1, f.drawImage(e.canvas, u, r, i, c, h, h, i, c), f.drawImage(zo, h, h, 1, c, 0, h, h, c), f.drawImage(zo, h + i - 1, h, 1, c, h + i, h, h, c), f.drawImage(zo, 0, h, i + 2 * h, 1, 0, 0, i + 2 * h, h), f.drawImage(zo, 0, h + c - 1, i + 2 * h, 1, 0, h + c, i + 2 * h, h), e.save(), e.beginPath(), e.roundRect(t.x, t.y, t.w, t.h, a), e.clip(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1, e.clearRect(u, r, i, c), e.filter = `blur(${s * n}px)`, e.drawImage(zo, u - h, r - h), e.restore());
}
function Ku(e, t) {
  const a = e.maskImage || e.webkitMaskImage;
  if (!a || a === "none" || !a.includes("gradient(") || No(a, ",").length !== 1) return null;
  const s = e.maskSize || "auto", o = e.maskPosition || "0% 0%";
  if (s !== "auto" && s !== "auto auto" || !/^(0%|0px) (0%|0px)$/.test(o)) return null;
  const l = /gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(a) ? t.w : t.h, u = a.replace(
    /clamp\(\s*([\d.]+)px\s*,\s*([\d.]+)%\s*,\s*([\d.]+)px\s*\)/g,
    (i, c, h, f) => `${Math.max(Number(c), Math.min(l * Number(h) / 100, Number(f)))}px`
  ).replace(
    /calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,
    (i, c, h, f) => `${l * Number(c) / 100 + (h === "-" ? -1 : 1) * Number(f)}px`
  );
  if (/\b(?:calc|clamp)\(/.test(u)) return null;
  const r = cl(u, e.color);
  return r && r.kind !== "url" ? r : null;
}
const ju = [];
let An = 0;
function Zu(e, t, a, s) {
  const o = e.getTransform(), n = Math.max(0, Math.floor(t.x * o.a + o.e)), l = Math.max(0, Math.floor(t.y * o.d + o.f)), u = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * o.a + o.e)) - n, r = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * o.d + o.f)) - l;
  if (u < 1 || r < 1) return;
  const i = ju[An] ??= [document.createElement("canvas"), document.createElement("canvas")], c = i.map((M) => (M.width = u, M.height = r, M.getContext("2d"))), [h, f] = c;
  if (!h || !f) return void s();
  h.drawImage(e.canvas, n, l, u, r, 0, 0, u, r), e.save(), e.beginPath(), e.rect(t.x, t.y, t.w, t.h), e.clip(), An++;
  try {
    s();
  } finally {
    An--, e.restore();
  }
  f.drawImage(e.canvas, n, l, u, r, 0, 0, u, r);
  try {
    for (const [M, w] of [
      [h, "destination-out"],
      [f, "destination-in"]
    ])
      M.globalCompositeOperation = w, M.setTransform(o.a, 0, 0, o.d, o.e - n + t.x * o.a, o.f - l + t.y * o.d), ul(M, a, t.w, t.h), M.setTransform(1, 0, 0, 1, 0, 0), M.globalCompositeOperation = "source-over";
  } catch {
    return;
  }
  e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1, e.filter = "none", e.clearRect(n, l, u, r), e.drawImage(i[0], n, l), e.globalCompositeOperation = "lighter", e.drawImage(i[1], n, l), e.restore();
}
function Qu(e, t) {
  const a = e.position !== "static", s = (a || t) && e.zIndex !== "auto" && parseInt(e.zIndex, 10) || 0;
  return s ? [s < 0 ? 0 : 3, s] : [a || e.opacity !== "1" || e.transform !== "none" || e.filter !== "none" || e.isolation === "isolate" || (e.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
function Ju(e, t) {
  if (!e || e === "none") return null;
  const a = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);
  if (a) {
    const v = new Path2D();
    return v.addPath(new Path2D(a[1]), new DOMMatrix().translate(t.x, t.y)), v;
  }
  const s = /^inset\((.*)\)$/s.exec(e);
  if (!s) return null;
  const [o, n = ""] = s[1].split(/\s+round\s+/), l = (v, y) => v.endsWith("%") ? parseFloat(v) / 100 * y : parseFloat(v) || 0, u = o.trim().split(/\s+/), r = l(u[0], t.h), i = l(u[1] ?? u[0], t.w), c = l(u[2] ?? u[0], t.h), h = l(u[3] ?? u[1] ?? u[0], t.w), f = Math.max(0, t.w - h - i), M = Math.max(0, t.h - r - c), w = new Path2D();
  return w.roundRect(t.x + h, t.y + r, f, M, Math.min(n ? l(n.trim().split(/\s+/)[0], Math.min(f, M)) : 0, f / 2, M / 2)), w;
}
const ed = ["Top", "Right", "Bottom", "Left"], ns = (e, t) => [2 * e[0] - t[0], 2 * e[1] - t[1]], Ur = (e) => e.width <= 0 || e.height <= 0 || e.width <= 1 && e.height <= 1;
let Ln;
function td(e) {
  if (Ln?.of === e) return Ln.is;
  let t;
  try {
    t = Intl.getCanonicalLocales(e)[0];
  } catch {
  }
  return Ln = { of: e, is: t }, t;
}
function Po(e, t, a) {
  const { origin: s, region: o, pinnedIn: n, skip: l, onStale: u, cacheKey: r = document.documentElement.className, found: i } = a, c = s.left, h = s.top, f = [], M = (g) => !o || g.right > o.left && g.left < o.right && g.bottom > o.top && g.top < o.bottom, w = (g, b) => g.hasAttribute("data-glass-snapshot-overflow") && b.overflow === "visible", v = td(document.documentElement.lang), y = document.createRange(), m = (g, b, R = !1, d = getComputedStyle(g), x) => {
    if (l?.(g)) return;
    const T = d.display;
    if (T === "none" || d.visibility === "hidden") return;
    const A = b * Number(d.opacity);
    if (A < 0.01) return;
    const O = R || g === t ? "" : d.position;
    if (O === "fixed" || O === "sticky") {
      f.push({ element: g, opacity: b }), i?.pinned.push(g);
      return;
    }
    const F = () => {
      const H = /flex|grid/.test(T), te = [];
      if (d.contentVisibility === "hidden") return;
      const le = g instanceof HTMLDetailsElement && !g.open ? g.querySelector(":scope > summary") : void 0;
      for (const q of g.childNodes) {
        if (le !== void 0 && q !== le) continue;
        if (!(q instanceof Element)) {
          te.push({ node: q, childStyle: null, layer: 1, z: 0 });
          continue;
        }
        const I = getComputedStyle(q);
        let we;
        const me = I.position;
        if (me !== "fixed" && me !== "sticky" && I.display !== "contents" && (we = q.getBoundingClientRect(), (Ur(we) || !M(we)) && !w(q, I)))
          continue;
        const [se, ge] = Qu(I, H);
        te.push({ node: q, childStyle: I, layer: se, z: ge, rect: we });
      }
      te.sort((q, I) => q.layer - I.layer || q.z - I.z);
      for (const { node: q, childStyle: I, rect: we } of te)
        I ? m(q, A, !1, I, we) : q.nodeType === Node.TEXT_NODE && (e.globalAlpha = A, Vu(e, q, d, c, h, v, M, y));
    };
    if (T === "contents") {
      F();
      return;
    }
    const D = x ?? g.getBoundingClientRect();
    if (Ur(D) || !M(D)) {
      w(g, d) && F();
      return;
    }
    if (i) {
      if (R) i.touched = !0;
      else if (!i.loose) {
        const H = g.style;
        i.loose = d.animationName !== "none" || d.backgroundImage !== "none" && d.backgroundAttachment.includes("fixed") || !!H && !!(H.transform || H.translate || H.rotate || H.scale);
      }
    }
    const Z = { x: D.left - c, y: D.top - h, w: D.width, h: D.height }, oe = Ju(d.clipPath, Z);
    oe && (e.save(), e.clip(oe));
    try {
      const H = Ku(d, Z);
      H ? Zu(e, Z, H, () => k(g, d, D, Z, A, F, T === "inline")) : k(g, d, D, Z, A, F, T === "inline");
    } finally {
      oe && e.restore();
    }
  }, S = (g, b, R) => {
    const d = g.backgroundClip !== "text", x = d ? g.backgroundColor : "";
    if (d && Rs(x) && (e.beginPath(), e.roundRect(b.x, b.y, b.w, b.h, R()), e.fillStyle = x, e.fill()), d && g.backgroundImage !== "none") {
      const T = { ...b };
      o && (T.x = Math.max(b.x, o.left - c), T.y = Math.max(b.y, o.top - h), T.w = Math.min(b.x + b.w, o.right - c) - T.x, T.h = Math.min(b.y + b.h, o.bottom - h) - T.y);
      const A = g.backgroundAttachment.includes("fixed") ? { x: -c, y: -h, w: innerWidth, h: innerHeight } : b;
      e.save(), e.beginPath(), e.roundRect(b.x, b.y, b.w, b.h, R()), e.clip(), qu(e, g, A, T, u), e.restore();
    }
    if (g.borderWidth !== "0px") {
      const T = ed.map((te) => ({ width: parseFloat(g[`border${te}Width`]) || 0, line: g[`border${te}Style`], color: g[`border${te}Color`] })), [A, O, F, D] = T.map((te) => te.width), Z = T.every((te) => te.width === A && te.line === T[0].line && te.color === T[0].color), oe = [[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, b.y + b.h], [b.x, b.y + b.h]], H = [[b.x + D, b.y + A], [b.x + b.w - O, b.y + A], [b.x + b.w - O, b.y + b.h - F], [b.x + D, b.y + b.h - F]];
      T.forEach(({ width: te, line: le, color: q }, I) => {
        if (!(!(te > 0) || le === "none" || !Rs(q) || Z && I > 0)) {
          if (e.save(), e.beginPath(), Z) e.roundRect(b.x + te / 2, b.y + te / 2, b.w - te, b.h - te, Wu(R(), te / 2));
          else {
            const [we, me, se, ge] = [oe[I], oe[(I + 1) % 4], H[(I + 1) % 4], H[I]];
            rl(R()) && (e.roundRect(b.x, b.y, b.w, b.h, R()), e.clip(), e.beginPath());
            for (const [ze, Ge] of [ns(we, ge), ns(me, se), ns(se, me), ns(ge, we)]) e.lineTo(ze, Ge);
            e.clip(), e.beginPath();
            const ht = [(we[0] + ge[0]) / 2, (we[1] + ge[1]) / 2], Te = [(me[0] + se[0]) / 2, (me[1] + se[1]) / 2];
            e.moveTo(...ns(ht, Te)), e.lineTo(...ns(Te, ht));
          }
          e.lineWidth = te, e.strokeStyle = q, e.setLineDash(le === "dashed" ? [4, 3] : []), e.stroke(), e.restore();
        }
      });
    }
  }, k = (g, b, R, d, x, T, A) => {
    let O;
    const F = () => O ??= Lr(b, R.width, R.height), D = /blur\(([\d.]+)px\)/.exec(b.backdropFilter);
    D && Yu(e, d, F(), Number(D[1])), e.globalAlpha = x;
    const Z = A ? g.getClientRects() : void 0;
    if (Z && Z.length > 1) {
      const H = (b.boxDecorationBreak || b.getPropertyValue("-webkit-box-decoration-break")) === "clone", te = b.direction === "rtl";
      let le = 0;
      for (const I of Z) le += I.width;
      let q = 0;
      for (const I of Z) {
        const we = { x: I.left - c, y: I.top - h, w: I.width, h: I.height };
        e.save(), e.beginPath(), e.rect(we.x, we.y, we.w, we.h), e.clip(), H || (we.x -= te ? le - q - I.width : q, we.w = le), q += I.width;
        let me;
        S(b, we, () => me ??= Lr(b, we.w, we.h)), e.restore();
      }
    } else S(b, d, F);
    if (g instanceof SVGSVGElement) {
      _u(e, g, b.color, d, u, r);
      return;
    }
    if (g instanceof HTMLCanvasElement) {
      g.width && g.height && hs(g) && e.drawImage(g, d.x, d.y, d.w, d.h);
      return;
    }
    if (g instanceof HTMLImageElement) {
      const H = g.currentSrc || g.src;
      if (!H) return;
      const te = g.complete && g.naturalWidth && hs(g, H) ? g : ll(H);
      gr(te, u) && hs(te, H) && Br(e, te, te.naturalWidth, te.naturalHeight, d, F(), b);
      return;
    }
    if (g instanceof HTMLVideoElement) {
      g.readyState >= 2 && g.videoWidth && hs(g, g.currentSrc) && Br(e, g, g.videoWidth, g.videoHeight, d, F(), b);
      return;
    }
    const oe = g !== t && b.overflow !== "visible" && g !== document.body && g !== document.documentElement;
    oe && (e.save(), e.beginPath(), e.roundRect(d.x, d.y, d.w, d.h, F()), e.clip()), T(), oe && e.restore();
  };
  m(t, 1);
  for (let g = 0; g < f.length; g++) {
    if (n) {
      const b = f[g].element.getBoundingClientRect();
      if (!(b.right > n.left && b.left < n.right && b.bottom > n.top && b.top < n.bottom)) continue;
    }
    m(f[g].element, f[g].opacity, !0);
  }
  e.globalAlpha = 1;
}
function Os(e, t, a, s, o) {
  Po(e, t, {
    ...o,
    origin: a,
    region: { left: a.left - s, top: a.top - s, right: a.left + a.width + s, bottom: a.top + a.height + s }
  });
}
function xt(e, t, { omega: a, zeta: s }, o) {
  const n = e.x - t;
  if (s > 0.9995) {
    const r = e.v + a * n, i = Math.exp(-a * o);
    e.x = t + (n + r * o) * i, e.v = (e.v - a * r * o) * i;
  } else {
    const r = a * Math.sqrt(1 - s * s), i = (e.v + s * a * n) / r, c = Math.exp(-s * a * o), h = Math.cos(r * o), f = Math.sin(r * o), M = (n * h + i * f) * c;
    e.x = t + M, e.v = c * r * (i * h - n * f) - s * a * M;
  }
  const l = Math.max(1, Math.abs(t)), u = Math.abs(e.x - t) < 5e-4 * l && Math.abs(e.v) < 5e-3 * l;
  return u && (e.x = t, e.v = 0), !u;
}
const fs = {
  /** One press, at the centre of the light. Presses that land before the last has faded add up, to `stack` presses at most. */
  amount: 3.55,
  stack: 3,
  /**
   * A choice made inside an open surface: this much of a press, and a light of its own size. It
   * is a wide, soft light around the choice (`selectReach` at first, `selectSpread` more as it
   * fades, both × the control's height) and it leaves as the surface starts back in.
   */
  select: 0.45,
  selectReach: 1.6,
  selectSpread: 1.2,
  /** A choice's light is gone once the surface is this far back in (0–1 of the way open; higher = it leaves sooner). */
  selectLeave: 0.5,
  /** The light's reach at first, and how much further it spreads as it fades (both × the control's height). */
  reach: 1.65,
  spread: 3,
  /** It stays for at least this long (seconds), comes up at `riseSpeed`, fades at `fadeSpeed` and spreads at `spreadSpeed` (springs: higher = faster). */
  hold: 0.2,
  riseSpeed: 60,
  fadeSpeed: 5.5,
  spreadSpeed: 5,
  /**
   * The press that opens a surface: its light grows with the surface until it covers it whole
   * (its reach ends at `cover` × the surface's diagonal). It lets go once the surface is this
   * far open (0–1) and fades at `coverFadeSpeed`: a flash, not a wash.
   */
  cover: 0.9,
  coverUntil: 0.1,
  coverFadeSpeed: 10,
  /** How much of the light spills past an open surface's edge (0 = none). */
  halo: 0.35
}, ea = {
  /**
   * How much of a neighbour shows on the rim's line (1 at most: the line is the rim light's own,
   * as thin as the one that leans towards the cursor), and in the band that begins inside it.
   */
  line: 1,
  band: 0.7,
  /**
   * How deep that band goes: this × the glass's shorter half (or its reach, on taller glass).
   * The rim's edge looks `reach` far; the look shortens with depth and ends here, so a
   * neighbour's picture fills the band where it is near and thins out where the rim turns
   * away from it: a crescent on a round glass.
   */
  depth: 0.58,
  /** How fast the picture fades from the rim inwards, an exponent (1 = evenly, higher = it keeps closer to the rim). */
  fall: 1,
  /** How soft the picture is: the patch each point gathers, × the reach (0 = a sharp mirror). */
  soft: 1,
  /** How much more than its plain difference from the surface a neighbour counts. */
  gain: 1.8,
  /** How much a darker neighbour dims the rim (× the above; 0 = not at all). */
  dim: 0.65,
  /**
   * Glass that lies on a picture (a photo, a coloured block) mirrors what differs from that
   * picture, not from the page: what is under it shows through and is no neighbour, so the tint
   * covers the glass to its edge. The picture counts from this much difference from the page's
   * surface (0–1; below it, it is a neighbour's colour reaching in), and in full from `underFull`.
   */
  under: 0.08,
  underFull: 0.24,
  /** How far the rim's edge looks: this × the glass's height, between `reachMin` and `reachMax` px. */
  reach: 0.55,
  reachMin: 24,
  reachMax: 96,
  /** What a point gathers along its look: shares from its near part, from further out and from its far end. */
  near: 0.25,
  mid: 0.35,
  far: 0.4,
  /** The rim light's far side: its brightness (× the lit side's), and how much of the surroundings' colour it takes (0 = always white). */
  bounce: 0.6,
  tint: 1,
  /**
   * A new picture of the surroundings does not take the old one's place at once: the rim goes
   * over to it in this long (ms), slowly out of the old colours and slowly into the new ones, as
   * a breath (0 = at once). The two pictures are mixed into the one the glass reads, a few
   * thousand texels: the glass itself reads no more than before. A picture that shows what the
   * last one showed starts nothing.
   */
  fade: 600
}, rn = { ...fs, reach: 0.7, spread: 0.7, riseSpeed: 24, coverUntil: 0.5 }, ad = { hold: 0.05, riseSpeed: 90, fadeSpeed: 11, spreadSpeed: 10 }, er = { ...fs, stack: 3.5, hold: 0.5 }, od = { ...rn, stack: er.stack, hold: er.hold }, Ao = {
  /** How white the glass is under the pointer at full light (0–1): on a light page, and on a dark one. */
  strength: 0.3,
  strengthDark: 0.16,
  /** How much of the full light a press brings. */
  press: 1,
  /** The light's radius: `size ×` the glass's longer side, between `sizeMin` and `sizeMax` px. */
  size: 0.9,
  sizeMin: 36,
  sizeMax: 180,
  /** A press comes up in about `rise` seconds, overshooting a little (`riseBounce`: 0 = none), and sinks back in `fade` seconds, without bounce. */
  rise: 0.24,
  riseBounce: 0.2,
  fade: 0.42
}, ga = {
  press: { omega: 16, zeta: 0.6 },
  hoverX: { omega: 17, zeta: 0.42 },
  hoverY: { omega: 12, zeta: 0.34 },
  /** A droplet separating from the body: slow, one small overshoot. */
  dropletOut: { omega: 5, zeta: 0.72 },
  /** The droplet melting back in (pointer leaves or presses). */
  dropletIn: { omega: 13, zeta: 0.7 },
  /** A row of droplets budding off (BUD): the body pulling back, a droplet on its way out, and all of it going back in. */
  budBody: { omega: 9, zeta: 0.6 },
  budOut: { omega: 10.8, zeta: 0.75 },
  budIn: { omega: 31.46, zeta: 1 },
  /** A lens sliding to the newly selected option. */
  slide: { omega: 14, zeta: 0.75 },
  /** A dragged lens following the finger. */
  drag: { omega: 40, zeta: 0.999 }
}, Ua = {
  /**
   * Glass whose longer side is at most this (px) is small: it follows the pointer from the point
   * it was pressed at. Larger glass moves only once the pointer is past its edge, by how far past.
   */
  smallUntil: 72,
  /** The furthest the pull moves small glass, px: `smallReach + smallReachPerPx × its longer side`. */
  smallReach: 4,
  smallReachPerPx: 0.15,
  /** The same for larger glass, `reachMax` at most. */
  reach: 3,
  reachPerPx: 0.04,
  reachMax: 10,
  /** How fast the band stiffens: 0.55 is a scroll view's. */
  resistance: 0.55,
  /** Following the pointer takes `follow + followPerPx × the longer side` seconds, without bounce (larger glass is heavier). */
  follow: 0.18,
  followPerPx: 5e-4,
  /** Let go: back to rest in about `release` seconds, overshooting like gel (`releaseBounce`: 0 = none, towards 1 = more). */
  release: 0.5,
  releaseBounce: 0.42,
  /**
   * The stretch along one axis: `stretch × the pull ÷ the glass's size that way`, plus
   * `stretchPerSpeed ×` the pull's own speed and `stretchPerDrift ×` the speed the glass's place
   * on the page moves at (px/s). Small glass stretches by `smallStretchMax` at most, larger by
   * `stretchMax`. Across, the glass thins by the square root of the stretch.
   */
  stretch: 0.5,
  stretchPerSpeed: 7e-5,
  stretchPerDrift: 5e-5,
  smallStretchMax: 0.2,
  stretchMax: 0.12,
  /** The drift speed is smoothed in at this rate while held, and dies out at `driftOut` (per second). */
  driftIn: 12,
  driftOut: 10
}, qo = {
  on: !0,
  /**
   * How soft the bridge is: `reach ×` the shorter glass's height, between `reachMin` and
   * `reachMax` px. Two glasses begin to melt once the gap between them is under this (it eases in
   * until the gap is half of it), and join into one once the gap is under half of it.
   */
  reach: 1.2,
  reachMin: 2,
  reachMax: 6,
  /**
   * How much of the light of a press on one glass runs on into a glass it has melted into, once
   * the bridge between them has some body (0 = none: each keeps its own light; 1 = all of it, as
   * one body). Short of that, the light crosses only where the two meet.
   */
  light: 0.07,
  /** That light fades as it goes into the other glass, as a reflection would: it is down to a third this far from where the two meet (× that glass's half height). */
  lightFade: 1
};
function dl(e) {
  return Math.min(Math.max(qo.reach * e, qo.reachMin), Math.max(qo.reachMin, qo.reachMax));
}
const Lo = {
  /**
   * The body has pulled back for this long (seconds) before the first droplet shows. The others
   * follow it together, `lead` later, each of them `stagger` after the one before: the first is
   * out and free of the body while the rest are still a small cluster at its end.
   */
  wait: 0.117,
  lead: 0.05,
  stagger: 0.02,
  /** Where the others start from: this share of the way from the first droplet's place to their own (0 = all out of the first, 1 = each in its place). */
  from: 0.5,
  /** A droplet's size as it comes out (× its own). It is full size this far along its way (0–1), each one after the first that much later. */
  seed: 0.35,
  grown: 0.55,
  grownStep: 0.05,
  /** The furthest a droplet swings past its place (× its way there). The canvas keeps room for it. */
  overshoot: 0.06,
  /** The bridge between a droplet and what it buds from: its softness at most, × the glass's height at rest. */
  softness: 0.26
}, ps = /* @__PURE__ */ new WeakSet(), xs = {
  /** The stretch (Select, Dropdown Menu): 2.12 × as fast opening (in place by 250 ms), 1.12 × closing (gone by 200 ms). */
  stretch: { open: 2.12, close: 1.12 },
  /** The morph (Popover, Dropdown Menu `over`): the way down included, in place by 250 ms; back in by 200 ms. */
  morph: { open: 3.4, close: 2.08 },
  /** The growing menu (Menu): MENU.open and MENU.close in place of Glass HQ's 0.42 and 0.32. */
  menu: { open: 0.4, close: 0.27 }
};
let vr = "default";
const tr = /* @__PURE__ */ new Set(), qg = () => vr;
function Vg(e) {
  vr = e, typeof document < "u" && (e === "quick" ? document.documentElement.dataset.glassTempo = "quick" : delete document.documentElement.dataset.glassTempo), tr.forEach((t) => t());
}
function sd(e) {
  return tr.add(e), () => {
    tr.delete(e);
  };
}
const br = (e) => e ?? vr, hl = `[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;
function ln(e, t, a = 0.55) {
  return t > 0 ? Math.sign(e) * t * (1 - 1 / (Math.abs(e) * a / t + 1)) : 0;
}
const nd = {
  /** How heavy the two halves are. Heavier glass is thrown less by a jolt and swings back slower. */
  weight: 6,
  /** The panel opening: speed, and damping (below 1 it overshoots as it lands). */
  openSpeed: 11,
  openDamping: 1,
  /** Closing replays the opening backwards, at closeSpeed / openSpeed × its pace (equal = the same pace). */
  closeSpeed: 26,
  /** The panel lets go of the trigger once it is this far open (0–1). */
  detachAt: 0.1,
  /** How fast the neck thins once it lets go (lower = a slower snap). */
  snapSpeed: 5.6,
  /** Bridge softness in px at full strength, and how far the panel leans back towards the trigger. */
  neckSoftness: 50,
  neckPull: 11,
  /** The jolt when the neck snaps: its strength, how fast it swings, how soon it dies out (higher = sooner). */
  kick: 6,
  recoilSpeed: 4,
  recoilDamping: 1,
  /** How far each half is thrown by a jolt, and how far the trigger sags while attached (px). */
  triggerJolt: 0,
  panelJolt: 0,
  triggerSag: 6,
  /** The list: how far open the panel is when the first option appears (0–1), the delay between options and each one's fade (seconds). */
  itemsAt: 0.85,
  itemsGap: 0.06,
  itemsFade: 0.22,
  /**
   * Small controls only: a single icon, or a label of about five letters (up to roughly twice as
   * wide as they are tall). The bridge is as wide as the whole control there, so it gets its own
   * softness in px (in place of neckSoftness), a fade of that softness towards the control's far
   * edge (0–1, and how far in it recovers, × the height) and a neck no thinner than this × the
   * height, at first and once it has gathered. Wider controls keep the values above.
   */
  smallNeckSoftness: 14,
  smallEdgeFade: 1,
  smallEdgeReach: 0.5,
  smallNeck: 0.6,
  smallNeckWide: 1.2
}, Ht = {
  /** The side that grows the most: its speed, and damping (below 1 it lands past the surface and comes back). */
  openSpeed: 30,
  openDamping: 1,
  /** The other side follows on a slower spring with more bounce. */
  crossSpeed: 16,
  crossDamping: 0.58,
  /**
   * While the first side runs ahead of the other, the glass is this much thinner across (× how
   * far ahead, 0–1); as the other catches up and passes it, as much wider.
   */
  pinch: 0,
  /** Corners, frost and the content's focus follow at this speed, without a bounce. */
  calmSpeed: 12,
  /** Closing replays the opening backwards, at this × its pace. */
  closePace: 1.7,
  /** The control's label is gone once the surface is this far out (0–1). */
  labelOut: 0.02,
  /** The content fades in with the calm follow, and is fully visible once that is this far (0–1). */
  contentFade: 0.75,
  /** How soft the label gets as it goes, and the content as it starts (a blur, CSS px). */
  labelBlur: 0,
  contentBlur: 5.5,
  /** How much of the surface's growth the content takes: 1 = it is as small as the glass is, 0 = full size from the start, only cut to the glass. */
  zoom: 1,
  /** How the surface starts, in the control's middle: 0 = a circle as tall as the control, 1 = the control's own box. */
  seed: 1,
  /** It stays round all the way until the calm follow is this far (0–1); its own corners come after. */
  cornersFrom: 0.3,
  /**
   * Its weight. At the press the control is thrown down (`kick`: how hard; `throw`: how far a
   * throw of 1 carries it, CSS px) and swings back at `swingSpeed`, dying out by `swingDamping`
   * (below 1 it swings to and fro). Heavier glass is thrown less and swings slower.
   */
  weight: 8,
  kick: 8,
  swingSpeed: 17.5,
  swingDamping: 0.6,
  throw: 80,
  /** The surface comes out this long after the press (seconds): the control is thrown first. */
  openDelay: 0.1,
  /**
   * The surface's way into place: as it grows it is carried up to `drop` CSS px above its place
   * (negative: below), and comes down `dropDelay` seconds after the press on a soft spring
   * (`dropSpeed`; `dropDamping` 1 = no bounce). 0 px = it grows where it is.
   */
  drop: 60,
  dropDelay: 0.2,
  dropSpeed: 9,
  dropDamping: 1,
  /** Asked to close, the surface stays as it is this long (seconds) before it goes back in. */
  closeDelay: 0,
  /**
   * `closeSoft: 1`: closing is a motion of its own (`0`: the opening played backwards). The
   * surface goes back into the control on one spring with no bounce (`closeSpeed`), slowing as it
   * lands, and the control stays still: it is not thrown, does not swell and does not light up. The content
   * does not wait for the glass: it is gone `closeFade` seconds after the close begins. A choice's
   * light comes into the control with the surface and narrows to `closeGlowReach` (× the control's
   * height) as it does, so it does not flood the control. `closeKick`:
   * with the opening played backwards, how much of the throw the control takes once the surface
   * is back in (× `kick`; 0 = it stays still).
   */
  closeSoft: 1,
  closeSpeed: 14,
  closeFade: 0.12,
  closeGlowReach: 1,
  /** The control's own glass (clear, lit) gives way to the card's between these two points of the calm follow (0–1). */
  frostFrom: 0,
  frostTo: 0.05
}, ca = {
  /**
   * The pace of the opening, a spring's period in seconds (`open`) and its bounce: what lies on
   * the glass follows it (the label, the content, the frost, the corners). 0.94 settles in about
   * 0.59 s, as Popover's shape does.
   */
  open: 0.94,
  openBounce: 0.18,
  /** Closing: one spring for everything. 0.56 settles in about 0.42 s, as Popover's closing does. */
  close: 0.56,
  closeBounce: 0.1,
  /**
   * The shape, opening, along the way to the menu: the edge that leads (`reach`, a period in
   * seconds, and how far past the menu it lands, `reachBounce`) and the size (`size`,
   * `sizeBounce`). The size is there first and the edge lands past its place, so the whole body
   * is thrown past the menu and comes back.
   */
  reach: 0.43,
  reachBounce: 0.47,
  size: 0.33,
  sizeBounce: 0,
  /** The same across it: slower, and only a little past the menu. */
  reachAcross: 0.54,
  reachAcrossBounce: 0.28,
  sizeAcross: 0.58,
  sizeAcrossBounce: 0.2,
  /**
   * On the way the corners stay round: no tighter than `round` × the shape's shorter side (0.5: a
   * pill), until the pace is `roundFrom` of the way (0–1), easing to the menu's own corners by `roundUntil`.
   */
  round: 0.5,
  roundFrom: 0.55,
  roundUntil: 0.85,
  /** The control's label goes between these two points of the way (0–1), softening by `labelBlur` CSS px. */
  labelFrom: 0.01,
  labelTo: 0.12,
  labelBlur: 3,
  /** The menu's content shows between these two points, coming out of a blur of `contentBlur` CSS px (0 = none: the cheapest). */
  contentFrom: 0.3,
  contentTo: 0.7,
  /** Closing, the content does not wait for the glass: it is gone this long (seconds) after the close begins. */
  closeFade: 0.12,
  contentBlur: 8,
  /**
   * The content shows larger than it is by `contentZoom` (0.2: a fifth), from the edge by the
   * control, and is its own size by the end of the way; it starts to settle `contentZoomFrom` of the way along.
   */
  contentZoom: 0.22,
  contentZoomFrom: 0.45,
  /** The control's glass (clear, lit) gives way to the card's between these two points. */
  frostFrom: 0,
  frostTo: 0.3
}, $e = (e, t, a) => e + (t - e) * a, j = (e, t = 0, a = 1) => Math.max(t, Math.min(a, e)), gt = (e, t, a) => {
  const s = j((a - e) / (t - e));
  return s * s * (3 - 2 * s);
}, _o = (e, t, a) => [$e(e[0], t[0], a), $e(e[1], t[1], a), $e(e[2], t[2], a)], ms = (e) => `rgb(${Math.round(e[0] * 255)} ${Math.round(e[1] * 255)} ${Math.round(e[2] * 255)})`, rd = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function Yo(e) {
  for (let t = e; t; t = t.parentElement) {
    const a = getComputedStyle(t).backgroundColor;
    if (rd(a)) return a;
  }
  return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
}
const ks = 120, Wr = ["uDrops[0]", "uDrops[1]", "uDrops[2]", "uDrops[3]"], id = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`, ld = `#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`, cd = `#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform vec4 uIridescence;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform vec4 uBackRect;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st * uBackRect.zw + uBackRect.xy, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  // Opposite faces of the bevel catch cool and warm colours. A white glint sits just outside
  // the coloured band, falling away as the bevel turns away from the light.
  if (uIridescence.x > 0.0 && dist > -uIridescence.w * uCssPx) {
    vec2 lamp = normalize(mix(uIridescence.yz, lightDir, uLightMix * 0.38));
    float incidence = dot(dir, lamp);
    float flank = smoothstep(-0.72, 0.72, dot(dir, vec2(-lamp.y, lamp.x)));
    float arc = smoothstep(0.18, 0.95, abs(incidence));
    float rimPx = max(-dist, 0.0) / uCssPx;
    vec3 cool = mix(vec3(0.20, 0.86, 1.0), vec3(0.60, 0.53, 1.0), flank);
    vec3 warm = mix(vec3(1.0, 0.87, 0.35), vec3(1.0, 0.64, 0.39), flank);
    vec3 spectrum = mix(warm, cool, smoothstep(-0.4, 0.4, incidence));
    float bandPx = rimPx * (8.5 / uIridescence.w);
    float fringe = smoothstep(0.25, 1.8, bandPx) * (1.0 - smoothstep(2.6, 8.5, bandPx));
    glass = mix(glass, spectrum, uIridescence.x * fringe * (0.06 + 0.94 * arc));
    float glint = (1.0 - smoothstep(0.15, 1.45, abs(rimPx - 0.65))) * pow(abs(incidence), 9.0);
    glass = mix(glass, vec3(1.0), glint * uIridescence.x * 0.78);
  }
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;
function ud() {
  const e = document.createElement("canvas"), t = e.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1, depth: !1, stencil: !1 });
  if (!t) return null;
  const a = (p, E) => {
    const B = t.createShader(p);
    return B ? (t.shaderSource(B, E), t.compileShader(B), B) : null;
  }, s = a(t.VERTEX_SHADER, id), o = a(t.FRAGMENT_SHADER, cd), n = t.createProgram();
  if (!s || !o || !n) return null;
  if (t.attachShader(n, s), t.attachShader(n, o), t.linkProgram(n), !t.getProgramParameter(n, t.LINK_STATUS)) {
    for (const p of [s, o]) t.getShaderParameter(p, t.COMPILE_STATUS) || console.warn("[liquid-glass] shader failed to compile", t.getShaderInfoLog(p));
    return null;
  }
  t.useProgram(n), t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), t.STATIC_DRAW);
  const l = t.getAttribLocation(n, "a");
  t.enableVertexAttribArray(l), t.vertexAttribPointer(l, 2, t.FLOAT, !1, 0, 0);
  const u = () => {
    const p = document.createElement("canvas");
    return { canvas: p, ctx: p.getContext("2d") };
  }, r = (p) => {
    t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, p ? t.LINEAR_MIPMAP_LINEAR : t.LINEAR);
  }, i = (p) => {
    const E = t.createTexture();
    return t.bindTexture(t.TEXTURE_2D, E), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, 1, 1, 0, t.RGBA, t.UNSIGNED_BYTE, new Uint8Array(4)), r(p), p && t.generateMipmap(t.TEXTURE_2D), E;
  }, c = u(), h = (p, E, B, G) => p.tex && p.w === E && p.h === B ? (t.bindTexture(t.TEXTURE_2D, p.tex), !1) : (p.tex && t.deleteTexture(p.tex), p.tex = t.createTexture(), t.bindTexture(t.TEXTURE_2D, p.tex), r(G), t.texStorage2D(t.TEXTURE_2D, G ? Math.floor(Math.log2(Math.max(E, B))) + 1 : 1, t.RGBA8, E, B), p.w = E, p.h = B, !0), f = (p, E, B, G) => {
    const Y = E.width, z = E.height;
    if (h(p, Y, z, B) && (G = null), G && c.ctx) {
      const C = Math.min(Y, Math.max(c.canvas.width, G.w)), $ = Math.min(z, Math.max(c.canvas.height, G.h));
      (c.canvas.width !== C || c.canvas.height !== $) && (c.canvas.width = C, c.canvas.height = $), G = { x: Math.min(G.x, Y - C), y: Math.min(G.y, z - $), w: C, h: $ };
      const _ = c.ctx;
      _.globalCompositeOperation = "copy", _.imageSmoothingEnabled = !1, _.drawImage(E, G.x, G.y, G.w, G.h, 0, 0, G.w, G.h), t.texSubImage2D(t.TEXTURE_2D, 0, G.x, z - G.y - G.h, t.RGBA, t.UNSIGNED_BYTE, c.canvas);
    } else
      G = null, t.texSubImage2D(t.TEXTURE_2D, 0, 0, 0, t.RGBA, t.UNSIGNED_BYTE, E);
    return B && t.generateMipmap(t.TEXTURE_2D), G ?? null;
  }, M = u(), w = u();
  if (!M.ctx || !w.ctx) return null;
  const v = 12, y = /* @__PURE__ */ new Map();
  let m = 0;
  const S = (p, E) => {
    const B = u();
    return B.canvas.width = p, B.canvas.height = E, B;
  }, k = (p, E, B, G) => {
    const Y = `${p}x${E}|${B}x${G}`;
    let z = y.get(Y);
    if (!z) {
      if (y.size >= v) {
        let C = "", $ = 1 / 0;
        for (const [ee, be] of y) be.used < $ && ([C, $] = [ee, be.used]);
        const _ = y.get(C);
        for (const ee of _ ? [_.back, _.front] : []) ee && (ee.canvas.width = ee.canvas.height = 0);
        y.delete(C);
      }
      y.set(Y, z = { back: S(p, E), front: null, used: 0 });
    }
    return B && !z.front && (z.front = S(B, G)), z.used = ++m, z;
  }, g = { most: 2 }, b = (p, E) => {
    const B = p.refraction;
    if (!B || p.blob?.material || j(B.blurMix ?? 1) < 1) return 0;
    const G = Math.max(0, B.blur ?? 0) * Math.min(1, Math.max(0.05, p.tune?.frostEdge ?? 1)) * E;
    return G > 0 ? j(Math.floor(Math.log2(G * 0.8) - 0.5), 0, g.most) : 0;
  }, R = /* @__PURE__ */ new Map(), d = u();
  if (!d.ctx) return null;
  const x = [], T = /* @__PURE__ */ new Map(), A = 0.5, O = /* @__PURE__ */ new Set(), F = 0.25, D = 2, Z = document.createElement("canvas"), oe = Z.getContext("2d", { willReadFrequently: !0 }), H = (p) => {
    if (!oe) return null;
    const E = Math.max(1, Math.round(p.width * F)), B = Math.max(1, Math.round(p.height * F));
    return (Z.width < E || Z.height < B) && (Z.width = Math.max(Z.width, E), Z.height = Math.max(Z.height, B)), oe.globalCompositeOperation = "copy", oe.imageSmoothingQuality = "high", oe.drawImage(p, 0, 0, p.width, p.height, 0, 0, E, B), oe.getImageData(0, 0, E, B).data;
  }, te = (p, E) => {
    if (p.length !== E.length) return !0;
    for (let B = 0; B < p.length; B++) if (Math.abs(p[B] - E[B]) > D) return !0;
    return !1;
  };
  let le;
  const q = () => {
    if (le !== void 0) return le;
    le = null;
    const p = a(t.FRAGMENT_SHADER, ld), E = t.createProgram(), B = t.createFramebuffer();
    return !p || !E || !B || (t.attachShader(E, s), t.attachShader(E, p), t.bindAttribLocation(E, l, "a"), t.linkProgram(E), !t.getProgramParameter(E, t.LINK_STATUS)) ? null : (t.useProgram(E), t.uniform1i(t.getUniformLocation(E, "uWas"), 4), t.uniform1i(t.getUniformLocation(E, "uNext"), 5), t.useProgram(n), le = { program: E, at: t.getUniformLocation(E, "uMix"), fbo: B, sure: !1 });
  }, I = (p) => {
    [p.pic, p.next] = [p.next, p.pic], p.since = 0;
  }, we = (p, E, B, G) => {
    const Y = q();
    if (!Y) return I(p);
    if (t.activeTexture(t.TEXTURE4), t.bindTexture(t.TEXTURE_2D, p.was.tex), t.activeTexture(t.TEXTURE5), t.bindTexture(t.TEXTURE_2D, p.next.tex), t.activeTexture(t.TEXTURE2), h(p.pic, p.w, p.h, !0), t.bindFramebuffer(t.FRAMEBUFFER, Y.fbo), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, p.pic.tex, 0), !Y.sure && (Y.sure = !0, t.checkFramebufferStatus(t.FRAMEBUFFER) !== t.FRAMEBUFFER_COMPLETE))
      return t.bindFramebuffer(t.FRAMEBUFFER, null), le = null, I(p);
    t.viewport(0, 0, p.w, p.h), t.useProgram(Y.program), t.uniform4f(Y.at, p.dx, p.dy, E, 0), t.drawArrays(t.TRIANGLES, 0, 3), t.bindFramebuffer(t.FRAMEBUFFER, null), t.useProgram(n), t.viewport(0, 0, B, G), t.generateMipmap(t.TEXTURE_2D);
  }, me = 400, se = 2e3;
  let ge = !1, ht = !1;
  const Te = { back: i(!0), front: i(!1) };
  t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, Te.front), t.activeTexture(t.TEXTURE0);
  const ze = 120, Ge = { reach: 48, after: 600 };
  t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, !0), t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), t.uniform1i(t.getUniformLocation(n, "uBack"), 0), t.uniform1i(t.getUniformLocation(n, "uFront"), 1), t.uniform1i(t.getUniformLocation(n, "uAround"), 2);
  const Qe = { area: 15e4, sigma: 5, texel: 2.5, most: 3 };
  t.uniform1i(t.getUniformLocation(n, "uFrostPic"), 3);
  const ot = t.getUniformLocation(n, "uFrostPass");
  let Wt = 0;
  const Me = { tex: null, fbo: null, w: 0, h: 0, broken: !1 }, et = (p, E) => {
    if (Me.broken) return !1;
    if (Me.tex && Me.w >= p && Me.h >= E) return !0;
    const B = Math.max(Me.w, p), G = Math.max(Me.h, E);
    return Me.tex && t.deleteTexture(Me.tex), Me.tex = t.createTexture(), t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, Me.tex), r(!1), t.texStorage2D(t.TEXTURE_2D, 1, t.RGBA8, B, G), Me.fbo ??= t.createFramebuffer(), t.bindFramebuffer(t.FRAMEBUFFER, Me.fbo), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, Me.tex, 0), Me.broken = t.checkFramebufferStatus(t.FRAMEBUFFER) !== t.FRAMEBUFFER_COMPLETE, t.bindFramebuffer(t.FRAMEBUFFER, null), Me.w = B, Me.h = G, !Me.broken;
  }, Re = /* @__PURE__ */ new Map(), qe = (p) => (Re.has(p) || Re.set(p, t.getUniformLocation(n, p)), Re.get(p) ?? null), Ct = [], Je = [], fe = [], P = (p, E, B, G, Y) => {
    Je.push(p), fe.push(B === void 0 ? 1 : G === void 0 ? 2 : Y === void 0 ? 3 : 4), Ct.push(E, B ?? 0, G ?? 0, Y ?? 0);
  }, ce = /* @__PURE__ */ new Map(), Xe = () => {
    for (let p = 0; p < Je.length; p++) {
      const E = p * 4, B = Ct[E], G = Ct[E + 1], Y = Ct[E + 2], z = Ct[E + 3];
      let C = ce.get(Je[p]);
      if (C && C[0] === B && C[1] === G && C[2] === Y && C[3] === z) continue;
      C ? [C[0], C[1], C[2], C[3]] = [B, G, Y, z] : ce.set(Je[p], C = [B, G, Y, z]);
      const $ = qe(Je[p]);
      fe[p] === 1 ? t.uniform1f($, B) : fe[p] === 2 ? t.uniform2f($, B, G) : fe[p] === 3 ? t.uniform3f($, B, G, Y) : t.uniform4f($, B, G, Y, z);
    }
  }, ft = /* @__PURE__ */ new WeakMap(), N = /* @__PURE__ */ new Set(), Ve = window.matchMedia("(prefers-reduced-motion: reduce)");
  let yt = !1;
  const ct = document.createElement("canvas");
  ct.width = ct.height = 1;
  const ra = ct.getContext("2d", { willReadFrequently: !0 }), oa = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, Et = /* @__PURE__ */ new Map(), st = (p) => {
    if (!ra) return [1, 1, 1, 1];
    const E = oa.test(p) && !/currentcolor/i.test(p), B = E ? Et.get(p) : void 0;
    if (B) return [B[0], B[1], B[2], B[3]];
    const G = document.createElement("span");
    G.style.color = p, document.body.appendChild(G);
    const Y = getComputedStyle(G).color;
    G.remove(), ra.clearRect(0, 0, 1, 1), ra.fillStyle = Y, ra.fillRect(0, 0, 1, 1);
    const [z, C, $, _] = ra.getImageData(0, 0, 1, 1).data;
    return E && (Et.size > 400 && Et.clear(), Et.set(p, [z / 255, C / 255, $ / 255, _ / 255])), [z / 255, C / 255, $ / 255, _ / 255];
  }, tt = { x: 0, y: 0, active: !1, moved: !1, mix: 0 }, dt = { x: 0, y: 0, over: null, id: -1 }, Ut = /* @__PURE__ */ new Map();
  let Rt = !1;
  const vt = (p) => p.canvas.parentElement, jt = (p) => !!p.blob && Math.abs(dt.x - (p.sx - p.bodyX + p.blob.x)) <= p.blob.hx && Math.abs(dt.y - (p.sy + p.blob.y)) <= p.blob.hy, ua = (p, E) => {
    if ((Math.abs(dt.x - E.sx) > E.hx || Math.abs(dt.y - E.sy) > E.hy) && !jt(E)) return !1;
    if (E.free) return !0;
    const B = vt(p);
    return !!B && dt.over instanceof Node && B.contains(dt.over) && !B.matches(':disabled, [data-disabled], [aria-disabled="true"]');
  }, ha = (p) => {
    const E = vt(p);
    for (const [B, G] of Ut) {
      const Y = vt(B);
      if (B !== p && !G.free && B.visible && E && Y && Y !== E && E.contains(Y) && ua(B, G)) return !1;
    }
    return !0;
  }, nt = (p, E, B) => {
    const G = Ut.get(p);
    if (!G) return !1;
    const Y = G.press || G.key, z = Y ? Ao.press : 0;
    if (B) {
      const C = G.glow.x !== z;
      return G.glow.x = z, G.glow.v = 0, C;
    }
    return xt(G.glow, z, Y ? { omega: 2 * Math.PI / Math.max(Ao.rise, 0.01), zeta: j(1 - Ao.riseBounce, 0.05, 1) } : { omega: 2 * Math.PI / Math.max(Ao.fade, 0.01), zeta: 1 }, E);
  }, kt = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", ut = /* @__PURE__ */ new Map(), ie = (p, E = !1) => {
    if (E) return { ...ie(p), ...ad };
    if (p <= 0) return fs;
    if (p >= 1) return rn;
    const B = { ...fs };
    for (const G of Object.keys(B)) B[G] = $e(fs[G], rn[G], p);
    return B;
  }, Q = (p, E, B, G, Y, z = !1, C = !1) => {
    const $ = vt(p);
    if (!$) return null;
    let _ = ut.get(p);
    _ || ut.set(p, _ = { glow: { x: 0, v: 0 }, spread: { x: 0, v: 0 }, x: 0, y: 0, hold: 0, level: 0, small: 0, height: 0, by: -1, key: !1, choice: !1, halo: !1, brief: !1 });
    const ee = $.getBoundingClientRect();
    _.glow.x < 0.08 && (_.spread.x = _.spread.v = 0), _.x = E === void 0 ? 0 : j(E - (ee.left + ee.width / 2), -ee.width / 2, ee.width / 2), _.y = B === void 0 ? 0 : j(B - (ee.top + ee.height / 2), -ee.height / 2, ee.height / 2), _.choice = !!G, _.halo = z, _.brief = C, _.height = (G ?? Y ?? $).offsetHeight, _.small = G ? 0 : 1 - gt(2, 2.4, (Y ?? $).offsetWidth / Math.max(_.height, 1));
    const be = ie(_.small, _.brief);
    return _.level = Math.min(Math.max(_.glow.x, 0) + (G ? be.select : 1), be.stack), _.hold = be.hold, Fe(), _;
  }, J = (p, E, B) => {
    const G = ut.get(p);
    if (!G) return !1;
    if (B) {
      const ee = G.glow.x !== 0;
      return G.glow.x = G.glow.v = G.spread.x = G.spread.v = G.hold = 0, ee;
    }
    const Y = G.by !== -1 || G.key || G.hold > 0, z = G.hold > 0;
    G.hold = Math.max(0, G.hold - E);
    const C = ie(G.small, G.brief), $ = xt(G.glow, Y ? G.level : 0, { omega: Y ? C.riseSpeed : C.fadeSpeed, zeta: 1 }, E), _ = xt(G.spread, Y || G.glow.x > 4e-3 ? 1 : 0, { omega: C.spreadSpeed, zeta: 1 }, E);
    return z || $ || _ && G.glow.x > 4e-3;
  }, re = (p) => {
    const E = ut.get(p);
    if (!E || E.glow.x <= 4e-3) return;
    const B = ie(E.small, E.brief), G = Math.max(0.5, p.grow ?? 1), Y = j(E.spread.x), z = E.choice ? B.selectReach + B.selectSpread * Y : B.reach + B.spread * Y;
    return { x: E.x / G, y: E.y / G, r: E.height * z, amount: Math.max(0, E.glow.x) * B.amount, blob: 1, halo: E.halo ? { around: "body", amount: B.halo } : void 0 };
  }, xe = /* @__PURE__ */ new Map(), Ne = (p) => {
    let E = xe.get(p);
    return E || xe.set(p, E = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, by: null, driftX: 0, driftY: 0, own: null, moved: "", scaled: "" }), E;
  }, Ye = (p, E) => {
    const B = p.getBoundingClientRect();
    return { x: B.left + B.width / 2 - E.x.x, y: B.top + B.height / 2 - E.y.x };
  }, Ue = (p, E) => {
    E.by = null, p.held = !1;
  }, Pt = (p, E, B) => {
    const G = xe.get(p);
    if (!G && p.grow === void 0) return !1;
    const Y = vt(p);
    if (!Y) return !1;
    const z = G ?? Ne(p);
    z.by && p.pull !== !0 && Ue(p, z);
    let C = 1, $ = 1, _ = !1;
    if (B)
      z.x.x = z.x.v = z.y.x = z.y.v = z.driftX = z.driftY = 0;
    else if (z.by || z.x.x !== 0 || z.y.x !== 0 || z.x.v !== 0 || z.y.v !== 0 || z.driftX !== 0 || z.driftY !== 0) {
      const pt = Math.max(Y.offsetWidth, 1), bt = Math.max(Y.offsetHeight, 1), Ke = Math.max(pt, bt), zt = Ke <= Ua.smallUntil;
      let je = 0, na = 0;
      const Gt = z.by;
      if (Gt) {
        const Ot = Ye(Y, z), Ma = zt ? Gt.nowX - Gt.x - (Ot.x - Gt.cx) : Gt.nowX - j(Gt.nowX, Ot.x - pt / 2, Ot.x + pt / 2), Mt = zt ? Gt.nowY - Gt.y - (Ot.y - Gt.cy) : Gt.nowY - j(Gt.nowY, Ot.y - bt / 2, Ot.y + bt / 2), Oa = zt ? Ua.smallReach + Ua.smallReachPerPx * Ke : Math.min(Ua.reachMax, Ua.reach + Ua.reachPerPx * Ke);
        je = ln(Ma, Oa, Ua.resistance), na = ln(Mt, Oa, Ua.resistance), E > 0 && (z.driftX += ((Ot.x - Gt.lastX) / E - z.driftX) * Math.min(1, E * Ua.driftIn), z.driftY += ((Ot.y - Gt.lastY) / E - z.driftY) * Math.min(1, E * Ua.driftIn)), Gt.lastX = Ot.x, Gt.lastY = Ot.y;
      } else
        z.driftX = Math.abs(z.driftX) < 1 ? 0 : z.driftX * Math.exp(-E * Ua.driftOut), z.driftY = Math.abs(z.driftY) < 1 ? 0 : z.driftY * Math.exp(-E * Ua.driftOut);
      const ya = Gt ? { omega: 2 * Math.PI / (Ua.follow + Ua.followPerPx * Gt.size), zeta: 1 } : { omega: 2 * Math.PI / Ua.release, zeta: 1 - Ua.releaseBounce }, Fa = xt(z.x, je, ya, E), It = xt(z.y, na, ya, E), ia = zt ? Ua.smallStretchMax : Ua.stretchMax, aa = (Ot, Ma, Mt) => Math.min(ia, Ua.stretch * Math.abs(Ot.x) / Ma + Ua.stretchPerSpeed * Math.abs(Ot.v) + Ua.stretchPerDrift * Math.abs(Mt)), pa = aa(z.x, pt, z.driftX), Zt = aa(z.y, bt, z.driftY);
      C = (1 + pa) / Math.sqrt(1 + Zt), $ = (1 + Zt) / Math.sqrt(1 + pa), _ = !!Gt || Fa || It || z.driftX !== 0 || z.driftY !== 0;
    }
    const ee = Math.abs(z.x.x) > 0.01 || Math.abs(z.y.x) > 0.01, be = `${z.x.x.toFixed(3)}px`, ue = `${z.y.x.toFixed(3)}px`, K = ee ? z.own ? `calc(${z.own[0]} + ${be}) calc(${z.own[1] ?? "0px"} + ${ue})` : `${be} ${ue}` : "", de = p.grow ?? 1, Ae = Math.abs(C - 1) < 1e-4 && Math.abs($ - 1) < 1e-4, Be = Ae ? de === 1 ? "" : de.toFixed(4) : `${(de * C).toFixed(5)} ${(de * $).toFixed(5)}`;
    (K !== z.moved || Be !== z.scaled) && (_ = !0), K !== z.moved && (Y.style.translate = z.moved = K), Be !== z.scaled && (Y.style.scale = z.scaled = Be);
    const wt = p.pulled ?? (p.pulled = { x: 0, y: 0, sx: 1, sy: 1 });
    return wt.x = ee ? z.x.x : 0, wt.y = ee ? z.y.x : 0, wt.sx = Ae ? 1 : C, wt.sy = Ae ? 1 : $, _;
  }, Vt = (p) => {
    const E = tt.x - p.screenX, B = tt.y - p.screenY, G = Math.hypot(E, B), Y = p.cursorLight ? tt.mix : 0;
    return { aim: Y > 0 && G > 0.5 ? Math.round(Math.atan2(B, E) * (360 / Math.PI)) * Math.PI / 360 : -Math.PI / 2, mix: Y };
  }, Aa = (p, E) => {
    const B = E.pointerLight !== !1 ? j(p.glow.x) : 0;
    if (B <= 0) return null;
    const G = 0.2126 * E.surface[0] + 0.7152 * E.surface[1] + 0.0722 * E.surface[2], Y = p.onBlob && p.blob ? Math.max(p.blob.hx, p.blob.hy) : Math.max(E.hx, E.hy), z = j(Ao.size * 2 * Y, Ao.sizeMin, Math.max(Ao.sizeMin, Ao.sizeMax));
    return [p.x, p.y, z, B * j($e(Ao.strengthDark, Ao.strength, gt(0.25, 0.6, G)))];
  }, ba = 4, xa = Array.from(
    { length: ba },
    (p, E) => ["uNear", "uNearShape", "uNearTint", "uNearLine", "uNearLook", "uNearShade", "uNearMirror", "uNearGlow", "uNearLight"].map((B) => `${B}[${E}]`)
  ), wa = Array.from({ length: ba }, (p, E) => `uNearPair[${E}]`), Ea = xa[0].length * 4 + 2, fa = (p) => p.refraction ? p.strength * Math.max(0, p.tune?.mirror ?? 1) * j((1 - p.refraction.frost) / 0.4) : 0, Ga = (p) => {
    const E = p.reflection ? j(p.reflection.height * ea.reach, ea.reachMin, Math.max(ea.reachMin, ea.reachMax)) : 0;
    return { deep: Math.max(0.01, ea.depth) * Math.max(1, Math.min(p.hx, p.hy, E || 1 / 0)), reach: fa(p) > 0 && p.reflection ? E : 0, soft: Math.max(0, ea.soft) * E };
  }, La = /* @__PURE__ */ new Map();
  let Ha = /* @__PURE__ */ new Set(), za = !1;
  const Ka = (p, E) => {
    const B = vt(p);
    if (!B || !E || E.width < 2 || E.height < 2) return null;
    const G = E.scale && E.scale > 0 ? E.scale : 1, Y = Math.max(0, Math.min(E.radius, E.hx - 0.5, E.hy - 0.5)), z = E.refraction ? (E.band ?? 0) * E.unit : 0;
    return {
      v: p,
      m: E,
      host: B,
      g: G,
      sx: E.screenX,
      sy: E.screenY,
      x: E.screenX + E.bodyX * G,
      y: E.screenY,
      hx: Math.max(E.hx, 0.5 * E.unit) * G,
      hy: Math.max(E.hy, 0.5 * E.unit) * G,
      r: Y * G,
      fr: Math.min(Math.max(Y, z), Math.max(0, Math.min(E.hx, E.hy) - 0.5)) * G,
      rest: ks * E.unit * G,
      du: E.unit * G
    };
  }, lo = (p) => Number.parseInt(getComputedStyle(p).zIndex) || 0, X = (p, E, B, G, Y) => {
    const z = 1 / p.du, C = E.m, $ = C.refraction, _ = C.border ? Math.max(0, C.borderWidth ?? 1) : 0, ee = C.border ?? C.color;
    Y.push((E.x - p.sx) * z, (E.y - p.sy) * z, E.hx * z, E.hy * z), Y.push(E.r * z, E.fr * z, Math.max(B * z, 1e-3), Math.max(C.bevel, 2) * E.du * z), Y.push(C.color[0], C.color[1], C.color[2], $ ? j($.frost) : 0), Y.push(ee[0], ee[1], ee[2], _ > 0 ? j(C.borderAlpha ?? 1) : 0), Y.push(($?.refract ?? 0) * E.du * z, $ ? 1 : 0, _ * E.g * z, Vt(C).aim), Y.push(C.shadow * C.strength, C.shadowSoftness * E.du * z, C.shadowOffset * E.du * z, E.du * z);
    const be = Ga(C), ue = fa(p.m);
    Y.push(be.deep * E.g * z, be.reach * E.g * z, be.soft * E.g * z, ue > 0 ? fa(C) / ue : 0);
    const K = C.glow ?? re(E.v);
    K ? Y.push((E.sx + K.x * E.g - p.sx) * z, (E.sy + K.y * E.g - p.sy) * z, K.r * E.g * z, Math.max(0, K.amount)) : Y.push(0, 0, 1, 0);
    const de = Ut.get(E.v), Ae = de ? Aa(de, C) : null;
    Ae ? Y.push((E.sx + Ae[0] * E.g - p.sx) * z, (E.sy + Ae[1] * E.g - p.sy) * z, Ae[2] * E.g * z, Ae[3]) : Y.push(0, 0, 1, 0);
    const [Be, wt] = [lo(p.host), lo(E.host)];
    Y.push((Be !== wt ? wt > Be : p.host.compareDocumentPosition(E.host) & Node.DOCUMENT_POSITION_FOLLOWING) ? 1 : 0, G);
  }, ne = (p) => {
    const E = [], B = /* @__PURE__ */ new Set();
    for (const C of N) {
      if (C.button !== !0 || !C.visible) continue;
      B.add(C);
      let $ = p.get(C);
      $ === void 0 && p.set(C, $ = C.lens(!1));
      const _ = Ka(C, $);
      _ && E.push(_);
    }
    Ha = B;
    const G = /* @__PURE__ */ new Set(), Y = /* @__PURE__ */ new Set(), z = /* @__PURE__ */ new Set();
    for (const C of E) {
      const $ = [];
      for (const K of E) {
        if (K === C || C.host.contains(K.host) || K.host.contains(C.host)) continue;
        const de = dl(Math.min(C.rest, K.rest));
        if (de <= 0) continue;
        const Ae = Math.max(Math.abs(K.x - C.x) - C.hx - K.hx, Math.abs(K.y - C.y) - C.hy - K.hy), Be = de * (1 - gt(0.5, 1, Ae / de));
        Be > 0.05 && $.push({ b: K, gap: Ae, k: Be, join: (1 - gt(de / 4, de / 2, Ae)) * j(qo.light) });
      }
      $.sort((K, de) => K.gap - de.gap);
      const _ = [], ee = [];
      for (const { b: K, k: de, join: Ae } of $.slice(0, ba))
        X(C, K, de, Ae, _), ee.push(K.host);
      const be = La.get(C.v);
      ((be?.length ?? 0) !== _.length || _.some((K, de) => K !== be[de])) && G.add(C.v), _.length ? (La.set(C.v, _), z.add(C.v)) : La.delete(C.v);
      const ue = C.v.near ?? [];
      (ue.length !== ee.length || ee.some((K) => !ue.includes(K))) && (C.v.near = ee.length ? ee : void 0, Y.add(C.v));
    }
    for (const C of [...La.keys()])
      z.has(C) || (La.delete(C), G.add(C));
    return { changed: G, regrouped: Y };
  }, ae = { grain: 32, most: 0.85 }, De = (p, E, B, G, Y, z) => {
    const C = E.refraction;
    if (!C?.part || z || (C.blur ?? 0) > 0 || (C.radial ?? 0) > 0 || C.bezel && C.bezel.depth > 0 || C.magnify <= -1 || E.blob || E.droplet && E.droplet.r > 0 || E.droplets?.length || p.button === !0 && qo.on && La.get(p)?.length) return null;
    const $ = E.unit, _ = C.magnify >= 0 ? 1 : 1 / (1 + C.magnify), ee = Math.max(E.hx, $ / 2) + 2, be = Math.max(E.hy, $ / 2) + 2, ue = Math.abs(C.refract) * (1 + 0.35 * Math.abs(C.dispersion)) * $, K = Math.max(C.blurCenter, C.blurEdge) + Math.log2(Math.max($ * B / 2.27, 1e-3)), de = 2 ** (Math.ceil(Math.max(K, 0)) + 2) + 4, Ae = (Ke, zt, je) => {
      const na = Math.max(0, Math.floor(j(Ke * B, 0, je) - de)), Gt = Math.min(je, Math.ceil(j(zt * B, 0, je) + de)), ya = Math.min(je, Math.ceil((Gt - na) / ae.grain) * ae.grain);
      return [Math.max(0, Math.min(na, je - ya)), ya];
    }, [Be, wt] = Ae(E.cx + Math.min(0, _ * (E.bodyX - ee)) - ue, E.cx + Math.max(0, _ * (E.bodyX + ee)) + ue, G), [pt, bt] = Ae(E.cy - _ * be - ue, E.cy + _ * be + ue, Y);
    return wt * bt < ae.most * G * Y ? { x: Be, y: pt, w: wt, h: bt } : null;
  }, Ie = (p, E) => !p || !!E && p.x <= E.x && p.y <= E.y && p.x + p.w >= E.x + E.w && p.y + p.h >= E.y + E.h, Se = { pad: 3, most: 0.85 }, Ce = (p, E, B, G, Y, z) => {
    if (Y || z || p.blob || p.droplet && p.droplet.r > 0 || p.droplets?.length) return null;
    const C = p.unit, $ = Math.max(p.hx / C, 0.5), _ = Math.max(p.hy / C, 0.5);
    let ee = $, be = _, ue = _;
    if (p.shadow * p.strength > 0) {
      const Ke = p.shadowSoftness, zt = p.shadowOffset;
      if (!(Ke > 0) || !Number.isFinite(zt)) return null;
      ee = $ + 1.5 * Ke, be = _ + Math.max(0, Ke - zt, 1.5 * Ke - 1.6 * zt), ue = _ + Math.max(0, Ke + zt, 1.5 * Ke + 1.6 * zt);
    }
    const K = C * E, de = (p.cx + p.bodyX) / C, Ae = p.cy / C, Be = Math.max(0, Math.floor((de - ee) * K) - Se.pad), wt = Math.min(B, Math.ceil((de + ee) * K) + Se.pad), pt = Math.max(0, Math.floor((Ae - be) * K) - Se.pad), bt = Math.min(G, Math.ceil((Ae + ue) * K) + Se.pad);
    return wt > Be && bt > pt && (wt - Be) * (bt - pt) < Se.most * B * G ? { x: Be, y: pt, w: wt - Be, h: bt - pt } : null;
  }, rt = (p, E, B, G, Y = !1, z = !1) => {
    const C = G !== void 0 ? G : p.lens(E);
    let $ = ft.get(p);
    if ($ || ft.set(p, $ = { sent: [], box: "" }), !C || C.width < 2 || C.height < 2) {
      p.ctx.clearRect(0, 0, p.canvas.width, p.canvas.height), $.sent.length = 0;
      return;
    }
    const _ = `${C.left}|${C.top}|${C.width}|${C.height}`;
    if (_ !== $.box) {
      $.box = _;
      const ye = p.canvas.style;
      ye.left = `${C.left}px`, ye.top = `${C.top}px`, ye.width = `${C.width}px`, ye.height = `${C.height}px`;
    }
    const ee = Math.min(window.devicePixelRatio || 1, 2), be = Math.max(2, Math.round(C.width * ee)), ue = Math.max(2, Math.round(C.height * ee));
    (p.canvas.width !== be || p.canvas.height !== ue) && (p.canvas.width = be, p.canvas.height = ue, $.sent.length = 0);
    const K = C.unit, de = C.refraction;
    let Ae = !0, Be, wt;
    const pt = !!de && de.paint.length > 1, bt = b(C, ee), Ke = de?.viewport, zt = Math.max(A, ee / 2 ** bt), je = de?.part ? De(p, C, ee, be, ue, bt) : null;
    if (de) {
      Be = R.get(p), Be || R.set(p, Be = { back: { tex: null, w: 0, h: 0 }, front: { tex: null, w: 0, h: 0 }, w: 0, h: 0, skip: 0, at: 0, held: null, near: -1 / 0 });
      const ye = performance.now(), eo = Be.w === be && Be.h === ue && Be.skip === bt, Qa = Ie(Be.held, je);
      tt.active && Math.abs(tt.x - C.screenX) <= C.width / 2 + Ge.reach && Math.abs(tt.y - C.screenY) <= C.height / 2 + Ge.reach && (Be.near = ye);
      const ho = z && ye - Be.near > Ge.after;
      if (Ae = !B && eo && Qa && (Y || ho || ye - Be.at < ze), Ke) {
        const to = Math.ceil(Ke.width * zt), ao = Math.ceil(Ke.height * zt);
        if (Ae = !Ke.stale && Be.back.w === to && Be.back.h === ao, !Ae) {
          wt = k(to, ao, 0, 0);
          const Pa = wt.back.ctx;
          Pa.setTransform(1, 0, 0, 1, 0, 0), Pa.clearRect(0, 0, to, ao), Pa.setTransform(to / Ke.width, 0, 0, ao / Ke.height, 0, 0), de.paint(Pa, w.ctx);
        }
      } else if (!Ae) {
        const to = bt ? Math.max(2, Math.ceil(be / 2 ** bt)) : be, ao = bt ? Math.max(2, Math.ceil(ue / 2 ** bt)) : ue, Pa = k(to, ao, pt ? be : 0, pt ? ue : 0);
        Pa.back.ctx.setTransform(1, 0, 0, 1, 0, 0), Pa.back.ctx.clearRect(0, 0, to, ao), bt ? Pa.back.ctx.setTransform(to / C.width, 0, 0, ao / C.height, 0, 0) : Pa.back.ctx.setTransform(ee, 0, 0, ee, 0, 0), pt && Pa.front && (Pa.front.ctx.setTransform(1, 0, 0, 1, 0, 0), Pa.front.ctx.clearRect(0, 0, be, ue), Pa.front.ctx.setTransform(ee, 0, 0, ee, 0, 0)), Ae = de.paint(Pa.back.ctx, (Pa.front ?? w).ctx) === !1 && eo && Qa, Ae || (wt = Pa, Be.w = be, Be.h = ue, Be.skip = bt, Be.at = ye);
      }
    }
    Ct.length = Je.length = fe.length = 0;
    const na = de ? j((1 - de.frost) / 0.4) : 0, Gt = C.strength * Math.max(0, C.tune?.mirror ?? 1) * na, ya = Gt > 1e-3 ? C.reflection : void 0;
    if (E && C.reflection && !ya) {
      const ye = T.get(p);
      ye && (ye.due = !0);
    }
    let Fa, It = !1, ia, aa = -1;
    if (Ke)
      P("uAroundBox", -Ke.x / K, -Ke.y / K, Ke.width / K, Ke.height / K), P("uAroundScale", zt * K), P("uReach", ya ? j(ya.height * ea.reach, ea.reachMin, ea.reachMax) / K : 0);
    else if (ya) {
      let ye = T.get(p);
      ye || (q(), T.set(
        p,
        ye = {
          pic: { tex: null, w: 0, h: 0 },
          was: { tex: null, w: 0, h: 0 },
          next: { tex: null, w: 0, h: 0 },
          since: 0,
          over: 0,
          even: !1,
          dx: 0,
          dy: 0,
          glance: null,
          w: 0,
          h: 0,
          at: 0,
          left: 0,
          top: 0,
          reach: 0,
          due: !0,
          timer: 0,
          busy: !1
        }
      )), ia = ye;
      const eo = ye, Qa = j(ya.height * ea.reach, ea.reachMin, Math.max(ea.reachMin, ea.reachMax)), ho = Math.max(2, Math.ceil((C.width + 2 * Qa) * A)), to = Math.max(2, Math.ceil((C.height + 2 * Qa) * A)), ao = performance.now();
      if ((E || ya.live && B || ye.w !== ho || ye.h !== to || ye.reach !== Qa) && (ye.due = !0), !(ye.due && ye.w && p.around === "moving" && !ya.live)) {
        if (ye.due && ye.w && ge && !ya.live && ao - ye.at < se)
          ye.busy = !0;
        else if (ye.due && ye.w && ao - ye.at < me)
          ye.timer || (ye.timer = window.setTimeout(
            () => {
              eo.timer = 0, T.get(p) === eo && (p.repaint = !0, Fe());
            },
            me - (ao - ye.at)
          ));
        else if (ye.due) {
          ye.due = !1, (d.canvas.width !== ho || d.canvas.height !== to) && (d.canvas.width = ho, d.canvas.height = to);
          const Pa = d.ctx;
          Pa.setTransform(1, 0, 0, 1, 0, 0), Pa.clearRect(0, 0, ho, to), Pa.setTransform(A, 0, 0, A, Qa * A, Qa * A), ya.paint(Pa, Qa), Fa = ye, ye.since && ao - ye.since >= ye.over && I(ye);
          const Rr = Math.max(0, ya.live ? Math.min(ea.fade, me) : ea.fade), Cr = ye.pic.tex !== null && ye.w === ho && ye.h === to && ye.reach === Qa, Zl = document.documentElement.getAttribute("data-sweep") !== "navigation", kn = Rr > 0 && Zl ? H(d.canvas) : null;
          Cr && kn && ye.glance && te(kn, ye.glance) && q() ? (It = !0, ye.since = ao, ye.over = Rr, ye.even = !!ya.live, ye.dx = (C.left - ye.left) * A / ho, ye.dy = -(C.top - ye.top) * A / to) : Cr || (ye.since = 0), ye.glance = kn, ye.w = ho, ye.h = to, ye.at = ao, ye.left = C.left, ye.top = C.top, ye.reach = Qa, x.push(ye), Ae = !1;
        }
      }
      if (ye.since) {
        Ae = !1;
        const Pa = (ao - ye.since) / ye.over;
        aa = Pa >= 1 ? 1 : ye.even ? Pa : 0.5 - 0.5 * Math.cos(Math.PI * Pa), Pa < 1 && O.add(p);
      }
      P("uAroundBox", (ye.left - C.left - ye.reach) / K, (ye.top - C.top - ye.reach) / K, ye.w / A / K, ye.h / A / K), P("uAroundScale", A * K), P("uReach", Qa / K);
    } else
      P("uAroundBox", 0, 0, 1, 1), P("uAroundScale", 1), P("uReach", 0);
    P("uTextured", de ? 1 : 0), P("uRefract", de?.refract ?? 0), P("uMag", de?.magnify ?? 0), P("uDisp", de?.dispersion ?? 0), P("uBlurCenter", de?.blurCenter ?? 0), P("uBlurEdge", de?.blurEdge ?? 0), P("uBlurShift", Math.log2(Math.max(K * ee / 2.27, 1e-3))), P("uFrost", de?.frost ?? 0), Ke ? P(
      "uBackRect",
      Ke.x / Ke.width,
      1 - (Ke.y + C.height) / Ke.height,
      C.width / Ke.width,
      C.height / Ke.height
    ) : P("uBackRect", 0, 0, 1, 1), P("uBackSkip", Ke ? Math.log2(ee / zt) : bt), P("uFrostBlur", Math.max(0, de?.blur ?? 0) / K), P("uFrostMix", j(de?.blurMix ?? 1));
    const pa = Math.max(0, de?.radial ?? 0);
    P("uRadial", pa * window.innerWidth / K, pa * window.innerHeight / K);
    const Zt = de?.bezel && de.bezel.depth > 0 ? de.bezel : void 0;
    P("uBezel", Zt ? Zt.depth / K : 0, Zt ? Zt.bend / K : 0, Zt ? j(Zt.zoom ?? 1, 0.25, 8) : 1, Zt ? Math.max(0, Zt.split ?? 0) : 0), P("uBezelShine", Zt ? j(Zt.shine ?? 0) : 0), P("uCssPx", 1 / K), P("uSize", be, ue), P("uRoom", Math.max(0, C.room?.x ?? 0) * ee, Math.max(0, C.room?.top ?? 0) * ee), P("uUnit", K * ee), P("uDevicePx", 1 / (K * ee)), P("uCenter", C.cx / K, C.cy / K), P("uHalf", Math.max(C.hx / K, 0.5), Math.max(C.hy / K, 0.5));
    const Ot = Math.max(0, Math.min(C.radius, C.hx - 0.5, C.hy - 0.5) / K);
    P("uRadius", Ot);
    const Ma = de ? Zt ? Zt.depth / K : C.band ?? 0 : 0;
    P("uBand", Ma);
    const Mt = (ye) => Math.min(Math.max(ye, Ma), Math.max(0, (Math.min(C.hx, C.hy) - 0.5) / K));
    P("uFieldRadius", Mt(Ot));
    const [Oa, la, Xt, Da] = C.corners ? C.corners.map((ye) => Math.max(0, Math.min(ye, C.hx - 0.5, C.hy - 0.5) / K)) : [Ot, Ot, Ot, Ot];
    P("uCorners", Oa, la, Xt, Da), P("uFieldCorners", Mt(Oa), Mt(la), Mt(Xt), Mt(Da)), P("uBodyX", C.bodyX / K), P("uDrop", (C.droplet?.x ?? 0) / K, (C.droplet?.r ?? 0) / K, (C.droplet?.k ?? 0) / K);
    const ma = C.droplets, Xa = ma ? Math.min(Wr.length, ma.length) : 0;
    P("uDropCount", Xa);
    for (let ye = 0; ye < Xa; ye++) P(Wr[ye], ma[ye].x / K, ma[ye].y / K, ma[ye].r / K, ma[ye].k / K);
    const _t = C.blob;
    P("uBlob", (_t?.x ?? 0) / K, (_t?.y ?? 0) / K, (_t?.hx ?? 0) / K, (_t?.hy ?? 0) / K), P("uBlobShape", (_t?.r ?? 0) / K, (_t?.k ?? 0) / K), P("uBlobNeck", (_t?.neck?.x ?? 0) / K, (_t?.neck?.w ?? 0) / K), P("uBlobFade", _t?.fade?.amount ?? 0, _t?.fade?.reach ?? 0.5);
    const $t = _t?.material;
    P("uBlobMat", j($t?.frost ?? 0), Math.max(0, $t?.blur ?? 0) / K, Math.max(0.05, $t?.bendCurve ?? 1.6), 0.35 * Math.max(0.05, $t?.bendDepth ?? 1)), P("uBlobLine", Math.max(0, $t?.borderWidth ?? 0) / K, j($t?.borderAlpha ?? 0), $t ? 1 : 0, j($t?.borderShade ?? 1));
    const Ja = $t?.color ?? C.color;
    P("uBlobLook", Ja[0], Ja[1], Ja[2], Math.max(0, $t?.saturation ?? C.tune?.saturation ?? 1)), P("uBevel", Math.max(C.bevel, 2));
    const Na = C.tune ?? {};
    P("uRim", 0.55 * C.strength * (Na.rim ?? 1)), P("uCaustic", 0.08 * C.strength * (Na.caustic ?? 1)), P("uInner", 0.1 * C.strength * (Na.inner ?? 1)), P("uTopRefl", 0.3 * C.strength * (Na.reflection ?? 1)), P("uTopBase", 0.02 * C.strength * (Na.reflection ?? 1)), P("uRimWidth", Math.max(0.05, Na.rimWidth ?? 1)), P("uFresnel", 0.02 * (Na.fresnel ?? 1));
    const so = Na.iridescence, qa = so?.angle ?? 0;
    P("uIridescence", j(so?.intensity ?? 0), Math.cos(qa), Math.sin(qa), Math.max(0.1, so?.width ?? 8.5));
    const co = C.reflection ? j(C.reflection.height * ea.reach, ea.reachMin, Math.max(ea.reachMin, ea.reachMax)) : 0, Ro = Math.max(0.01, ea.depth) * Math.max(1, Math.min(C.hx, C.hy, co || 1 / 0)) / K;
    P("uMirror", j(ea.line) * Gt, ea.band * Gt, Ro, j(ea.dim)), P("uSoft", Math.max(0, ea.soft) * co / K);
    const Va = Math.max(ea.near + ea.mid + ea.far, 1e-3);
    P("uSeen", ea.near / Va, ea.mid / Va, ea.far / Va, Math.max(0, ea.gain)), P("uBounce", Math.max(0, ea.bounce), j(ea.tint) * na), P("uFall", Math.max(0.05, ea.fall)), P("uUnder", Math.max(0, ea.under), Math.max(ea.under + 1e-3, ea.underFull)), P("uBendCurve", Math.max(0.05, Na.bendCurve ?? 1.6)), P("uEdgeBand", 0.35 * Math.max(0.05, Na.bendDepth ?? 1)), P("uSaturation", Math.max(0, Na.saturation ?? 1)), P("uFrostEdge", Math.max(0.05, Na.frostEdge ?? 1)), P("uShadow", C.shadow * C.strength), P("uShadowSoft", C.shadowSoftness), P("uShadowOffset", C.shadowOffset), P("uShadowFlush", C.shadowFlush ? 1 : 0), P("uSurface", ...C.surface), P("uColor", ...C.color), P("uEdgeClear", C.edgeClear), P("uBorder", ...C.border ?? C.color);
    const Za = C.outline && C.outline.alpha > 0 ? Math.max(0, C.outline.width) : 0;
    P("uBorderWidth", C.border ? (Math.max(0, C.borderWidth ?? 1) + Za) / K : 0), P("uOutline", ...C.outline?.color ?? C.color, Za ? j(C.outline.alpha) : 0), P("uOutlineWidth", Za / K), P("uBorderAlpha", j(C.borderAlpha ?? 1));
    const { aim: To, mix: Ko } = Vt(C);
    P("uLightDir", Math.cos(To), Math.sin(To)), P("uLightMix", Ko);
    const xo = C.glow ?? re(p);
    P("uGlow", (xo?.x ?? 0) / K, (xo?.y ?? 0) / K, (xo?.r ?? 0) / K, Math.max(0, xo?.amount ?? 0)), P("uGlowHalo", xo?.halo ? xo.halo.around === "blob" && _t ? 2 : 1 : 0, j(xo?.halo?.amount ?? 0)), P("uGlowBlob", j(xo?.blob ?? 1));
    let ka = Ut.get(p);
    const Sa = C.lightOf && C.lightOf !== p ? Ut.get(C.lightOf) : void 0;
    if (Sa)
      ka = { ...Sa, x: Sa.x + Sa.sx - Sa.bodyX - C.screenX, y: Sa.y + Sa.sy - C.screenY };
    else if (C.pointerLight !== !1) {
      if (!ka) {
        const eo = vt(p);
        ka = { glow: { x: 0, v: 0 }, x: 0, y: 0, press: !1, key: !1, free: !!eo && getComputedStyle(eo).pointerEvents === "none", sx: 0, sy: 0, hx: 0, hy: 0, bodyX: 0, blob: null, onBlob: !1 }, Ut.set(p, ka);
      }
      ka.sx = C.screenX + C.bodyX, ka.sy = C.screenY, ka.hx = C.hx, ka.hy = C.hy, ka.bodyX = C.bodyX, ka.blob = _t ? { x: _t.x, y: _t.y, hx: _t.hx, hy: _t.hy } : null;
      const ye = ka.press || dt.id !== -1 && ua(p, ka) && ha(p);
      ye !== ka.press && (Rt = !0), ye && (!ka.press || C.pointerLight === "follow") && (ka.x = dt.x - C.screenX, ka.y = dt.y - C.screenY, ka.onBlob = jt(ka) && (Math.abs(dt.x - ka.sx) > ka.hx || Math.abs(dt.y - ka.sy) > ka.hy)), ka.press = ye;
    }
    const ja = ka ? Aa(ka, C) : null;
    ja ? P("uLight", ja[0] / K, ja[1] / K, ja[2] / K, ja[3]) : P("uLight", 0, 0, 1, 0);
    const fo = p.button === !0 && qo.on ? La.get(p) : void 0, Bo = fo ? Math.min(ba, fo.length / Ea) : 0;
    P("uNearCount", Bo), Bo && P("uNearFade", Math.max(0.01, qo.lightFade));
    for (let ye = 0; ye < Bo; ye++) {
      const eo = xa[ye];
      for (let Qa = 0; Qa < eo.length; Qa++) {
        const ho = ye * Ea + Qa * 4;
        P(eo[Qa], fo[ho], fo[ho + 1], fo[ho + 2], fo[ho + 3]);
      }
      P(wa[ye], fo[ye * Ea + Ea - 2], fo[ye * Ea + Ea - 1]);
    }
    if (Ae && $.sent.length === Ct.length && Ct.every((ye, eo) => ye === $.sent[eo])) return;
    $.sent = Ct.slice();
    const Ns = de && !_t?.material ? Math.max(0, de.blur ?? 0) * Math.min(1, Math.max(0.05, Na.frostEdge ?? 1)) * ee : 0, uo = Ns >= Qe.sigma && 4 * C.hx * C.hy * ee * ee >= Qe.area ? Math.min(Qe.most, Math.floor(Ns / Qe.texel)) : 0, Go = uo >= 2 ? Math.ceil(be / uo) + 1 : 0, Co = uo >= 2 ? Math.ceil(ue / uo) + 1 : 0, wo = uo >= 2 && et(Go, Co);
    if ((e.width < be || e.height < ue) && (e.width = Math.max(e.width, be), e.height = Math.max(e.height, ue)), t.viewport(0, 0, be, ue), t.activeTexture(t.TEXTURE0), Be && wt ? Be.held = f(Be.back, wt.back.canvas, !0, je) : t.bindTexture(t.TEXTURE_2D, Be?.back.tex ?? Te.back), t.activeTexture(t.TEXTURE1), Be && wt?.front && pt ? f(Be.front, wt.front.canvas, !1) : t.bindTexture(t.TEXTURE_2D, pt && Be?.front.tex || Te.front), Fa && It ? ([Fa.pic, Fa.was] = [Fa.was, Fa.pic], t.activeTexture(t.TEXTURE5), f(Fa.next, d.canvas, !0)) : Fa && (t.activeTexture(Fa.since ? t.TEXTURE5 : t.TEXTURE2), f(Fa.since ? Fa.next : Fa.pic, d.canvas, !0)), ia?.since && (aa >= 1 ? I(ia) : we(ia, aa, be, ue)), t.activeTexture(t.TEXTURE2), t.bindTexture(t.TEXTURE_2D, (Ke ? Be?.back.tex : ia?.pic.tex) || Te.back), Xe(), wo) {
      const ye = 1 / (uo * Me.w), eo = 1 / (uo * Me.h);
      t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, Te.front), t.bindFramebuffer(t.FRAMEBUFFER, Me.fbo), t.invalidateFramebuffer(t.FRAMEBUFFER, [t.COLOR_ATTACHMENT0]), t.viewport(0, 0, Go, Co), t.uniform4f(ot, 1, uo, ye, eo), t.drawArrays(t.TRIANGLES, 0, 3), t.bindFramebuffer(t.FRAMEBUFFER, null), t.viewport(0, 0, be, ue), t.bindTexture(t.TEXTURE_2D, Me.tex), t.uniform4f(ot, 2, uo, ye, eo), Wt = 2;
    } else Wt && (t.uniform4f(ot, 0, 1, 0, 0), Wt = 0);
    const Mn = Ke && !wt ? j(Math.ceil((Ke.height - Ke.y) * ee), 1, ue) : ue, no = Mn < ue ? { x: 0, y: 0, w: be, h: Mn } : Ce(C, ee, be, ue, Bo, !!xo?.halo);
    no && (t.enable(t.SCISSOR_TEST), t.scissor(no.x, ue - no.y - no.h, no.w, no.h)), t.drawArrays(t.TRIANGLES, 0, 3), p.ctx.clearRect(0, 0, be, Mn), no ? (t.disable(t.SCISSOR_TEST), p.ctx.drawImage(e, no.x, e.height - ue + no.y, no.w, no.h, no.x, no.y, no.w, no.h)) : p.ctx.drawImage(e, 0, e.height - ue, be, ue, 0, 0, be, ue), p.drawn?.();
  }, At = /* @__PURE__ */ new Set(), ke = (p) => {
    let E = !1;
    for (const B of [...At])
      B(p) ? E = !0 : At.delete(B);
    return E;
  };
  let St = !1, Lt = 0;
  const Qt = (p) => {
    const E = Lt ? Math.min((p - Lt) / 1e3, 0.03333333333333333) : 0.016666666666666666;
    Lt = p, St = ke(E), St ? requestAnimationFrame(Qt) : Lt = 0;
  }, sa = () => {
    St || !At.size || (St = !0, requestAnimationFrame(Qt));
  };
  let it = 0, Tt = 0;
  const he = (p) => {
    if (it = 0, yt) return;
    const E = Tt ? Math.min((p - Tt) / 1e3, 1 / 30) : 1 / 60;
    Tt = p;
    const B = Ve.matches, G = tt.active && !B ? 1 : 0, Y = tt.mix;
    tt.mix += (G - tt.mix) * Math.min(1, E * 6), Math.abs(tt.mix - G) < 2e-3 && (tt.mix = G);
    const z = tt.moved || tt.mix !== Y;
    tt.moved = !1;
    let C = tt.mix !== G;
    ge = ht || C, ke(E) && (C = ge = !0);
    const $ = [];
    let _ = !1, ee = !1, be = za;
    za = !1;
    for (const ue of N) {
      const K = ue.step(E, B), de = Pt(ue, E, B), Ae = K || de, Be = nt(ue, E, B), wt = J(ue, E, B), pt = Be || wt;
      (Ae || pt) && (C = ge = !0);
      const bt = ue.button === !0;
      bt && ue.visible !== Ha.has(ue) && (be = !0);
      let Ke = O.delete(ue);
      if (!ue.visible) continue;
      const zt = ue.repaint === !0;
      if (ue.around === "changed") {
        const je = T.get(ue);
        je && _ ? ee = !0 : (ue.around = void 0, je && (_ = Ke = je.due = !0));
      }
      if (Ae || pt || ue.dirty || zt || z || Ke) {
        const je = !(Ae || pt || ue.dirty || zt || z), na = ue.dirty;
        ue.dirty = !1, ue.repaint = !1;
        const Gt = !(Ae || pt || na || zt);
        bt ? $.push({ v: ue, refresh: na, repaint: Ae || na || zt, kept: je, lightOnly: Gt }) : rt(ue, na, Ae || na || zt, void 0, je, Gt);
      }
    }
    if ($.length || be) {
      const ue = /* @__PURE__ */ new Map();
      for (const Ae of $) ue.set(Ae.v, Ae.v.lens(Ae.refresh));
      const { changed: K, regrouped: de } = ne(ue);
      for (const Ae of $) rt(Ae.v, Ae.refresh, Ae.repaint || de.has(Ae.v), ue.get(Ae.v), Ae.kept, Ae.lightOnly && !K.has(Ae.v) && !de.has(Ae.v));
      for (const Ae of K) Ae.visible && !$.some((Be) => Be.v === Ae) && rt(Ae, !1, de.has(Ae), ue.get(Ae));
    }
    if (Rt && (C = !0), Rt = !1, C) for (const ue of x) ue.busy = !0;
    if (x.length = 0, ht = C, C) Fe();
    else {
      it || (Tt = 0);
      let ue = !1;
      for (const [K, de] of T)
        de.busy && (de.busy = !1, de.due = !0, de.at = 0, K.repaint = !0, ue = !0);
      ue && Fe();
    }
    (O.size || ee) && Fe();
  }, Fe = () => {
    !it && !yt && (it = requestAnimationFrame(he));
  }, _e = () => {
    for (const p of N) p.dirty = !0;
    Fe();
  }, Ft = 120, Bt = { at: 0, timer: 0, boxes: /* @__PURE__ */ new Set(), beside: /* @__PURE__ */ new Set() }, ve = () => {
    const p = Ft - (performance.now() - Bt.at);
    if (p > 1) {
      Bt.timer = window.setTimeout(ve, p);
      return;
    }
    Bt.timer = 0, Bt.boxes.clear();
    let E = !1;
    for (const B of Bt.beside)
      N.has(B) && (B.around = "changed", E = !0);
    Bt.beside.clear(), E && Fe();
  };
  window.addEventListener(
    "scroll",
    (p) => {
      const E = p.target instanceof Element ? p.target : null;
      if (!(!E || !T.size)) {
        if (!Bt.boxes.has(E)) {
          Bt.boxes.add(E);
          let B;
          for (const [G, Y] of T) {
            if (!G.visible || !Y.w || Bt.beside.has(G) || E.contains(G.canvas)) continue;
            B ??= E.getBoundingClientRect();
            const z = G.canvas.getBoundingClientRect();
            B.right > z.left - Y.reach && B.left < z.right + Y.reach && B.bottom > z.top - Y.reach && B.top < z.bottom + Y.reach && (Bt.beside.add(G), G.around = "moving");
          }
        }
        Bt.at = p.timeStamp, Bt.timer || (Bt.timer = window.setTimeout(ve, Ft));
      }
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointermove",
    (p) => {
      p.pointerType === "mouse" && (tt.x = p.clientX, tt.y = p.clientY, tt.active = !0, tt.moved = !0, Fe());
    },
    { passive: !0 }
  ), document.documentElement.addEventListener("pointerleave", () => {
    tt.active = !1, tt.moved = !0, Fe();
  }), window.addEventListener(
    "pointerdown",
    (p) => {
      if (p.button !== 0 || Ve.matches || !(p.target instanceof Node) || ps.has(p)) return;
      let E = null, B = null;
      for (const z of N) {
        const C = vt(z);
        if (!(z.pull !== !0 || !C || !C.contains(p.target) || C.matches(':disabled, [data-disabled], [aria-disabled="true"]'))) {
          if (xe.get(z)?.by) return;
          (!B || B.contains(C)) && (E = z, B = C);
        }
      }
      if (!E || !B) return;
      const G = Ne(E);
      if (!G.moved) {
        const z = getComputedStyle(B).translate;
        G.own = !z || z === "none" ? null : z.split(" ");
      }
      const Y = Ye(B, G);
      G.by = { id: p.pointerId, x: p.clientX, y: p.clientY, nowX: p.clientX, nowY: p.clientY, cx: Y.x, cy: Y.y, lastX: Y.x, lastY: Y.y, size: Math.max(B.offsetWidth, B.offsetHeight) }, G.driftX = G.driftY = 0, E.held = !0, Fe();
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointermove",
    (p) => {
      for (const E of xe.values())
        E.by?.id === p.pointerId && (E.by.nowX = p.clientX, E.by.nowY = p.clientY, Fe());
    },
    { passive: !0, capture: !0 }
  );
  const Le = (p) => {
    for (const [E, B] of xe)
      B.by?.id === p.pointerId && (Ue(E, B), Fe());
  };
  window.addEventListener("pointerup", Le, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Le, { passive: !0, capture: !0 });
  const pe = () => {
    tt.moved = !0, Fe();
  };
  window.addEventListener(
    "pointermove",
    (p) => {
      p.pointerId === dt.id && (dt.x = p.clientX, dt.y = p.clientY, dt.over = p.target, pe());
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointerdown",
    (p) => {
      p.button !== 0 || ps.has(p) || (dt.x = p.clientX, dt.y = p.clientY, dt.over = p.target, dt.id = p.pointerId, pe());
    },
    { passive: !0, capture: !0 }
  );
  const Ra = (p) => {
    if (p.pointerId === dt.id) {
      dt.id = -1;
      for (const E of Ut.values()) E.press = !1;
      pe();
    }
  };
  window.addEventListener("pointerup", Ra, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Ra, { passive: !0, capture: !0 }), window.addEventListener(
    "pointerdown",
    (p) => {
      if (p.button !== 0 || ps.has(p) || !(p.target instanceof Node)) return;
      const E = p.target instanceof Element ? p.target.closest(kt) : null, B = E && !E.matches('[data-disabled], [aria-disabled="true"]') ? E : null;
      let G = null, Y = null;
      for (const C of N) {
        const $ = vt(C);
        !$ || $.matches(':disabled, [data-disabled], [aria-disabled="true"]') || (C.button === !0 ? !(C.pressArea ?? $).contains(p.target) : !B || C.choices === !1 || !C.visible || !$.contains(B)) || (!Y || Y.contains($)) && (G = C, Y = $);
      }
      const z = G && Q(G, p.clientX, p.clientY, G.button === !0 ? void 0 : B ?? void 0);
      z && (z.by = p.pointerId);
    },
    { passive: !0, capture: !0 }
  );
  const Wa = (p) => {
    for (const E of ut.values())
      E.by === p.pointerId && (E.by = -1, Fe());
  };
  window.addEventListener("pointerup", Wa, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Wa, { passive: !0, capture: !0 });
  const Ia = (p) => {
    if (p.key !== " " && p.key !== "Enter") return;
    const E = p.type === "keydown";
    if (E && p.repeat) return;
    if (!E) {
      for (const $ of ut.values()) $.key = !1;
      return Fe();
    }
    const B = document.activeElement;
    if (!B) return;
    const G = B.closest(kt), Y = G && !G.matches('[data-disabled], [aria-disabled="true"]') ? G : null;
    let z = null, C = null;
    for (const $ of N) {
      const _ = vt($);
      if (!(!_ || _.matches(':disabled, [data-disabled], [aria-disabled="true"]')))
        if ($.button === !0) {
          if (!B.contains($.canvas)) continue;
          const ee = Q($);
          ee && (ee.key = !0);
        } else Y && $.choices !== !1 && $.visible && _.contains(Y) && (!C || C.contains(_)) && (z = $, C = _);
    }
    if (z && Y) {
      const $ = Y.getBoundingClientRect(), _ = Q(z, $.left + $.width / 2, $.top + $.height / 2, Y);
      _ && (_.key = !0);
    }
    Fe();
  };
  window.addEventListener("keydown", Ia, !0), window.addEventListener("keyup", Ia, !0), window.addEventListener(
    "focusout",
    () => {
      for (const p of ut.values()) p.key = !1;
      Fe();
    },
    !0
  );
  const Jt = (p) => {
    if (p.key !== " " && p.key !== "Enter") return;
    const E = p.type === "keydown";
    if (E && p.repeat) return;
    const B = document.activeElement;
    for (const [G, Y] of Ut) {
      const z = E && !Y.free && !!B && B.contains(G.canvas);
      z && !Y.key && !Y.press && (Y.x = Y.bodyX, Y.y = 0), Y.key = z;
    }
    Fe();
  };
  return window.addEventListener("keydown", Jt, !0), window.addEventListener("keyup", Jt, !0), window.addEventListener(
    "focusout",
    () => {
      for (const p of Ut.values()) p.key = !1;
      Fe();
    },
    !0
  ), new MutationObserver(_e).observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["class", "data-theme", "style"]
  }), new MutationObserver(_e).observe(document.body, { attributes: !0, attributeFilter: ["data-theme"], subtree: !0 }), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", _e), window.addEventListener("resize", _e, { passive: !0 }), e.addEventListener("webglcontextlost", () => {
    yt = !0;
    for (const p of N)
      p.lost(), p.ctx.clearRect(0, 0, p.canvas.width, p.canvas.height);
    for (const [p, E] of xe) {
      const B = vt(p);
      p.held = !1, B && E.moved && (B.style.translate = ""), B && E.scaled && (B.style.scale = "");
    }
    xe.clear(), sa(), Qs = void 0;
  }), {
    add: (p) => {
      N.add(p), za = !0, Fe();
    },
    remove: (p) => {
      N.delete(p), Ut.delete(p), ut.delete(p), p.button === !0 && (za = !0, Fe()), La.delete(p), Ha.delete(p), p.near = void 0;
      const E = xe.get(p);
      if (E) {
        xe.delete(p), p.held = !1;
        const Y = vt(p);
        Y && E.moved && (Y.style.translate = ""), Y && E.scaled && (Y.style.scale = "");
      }
      const B = T.get(p);
      B && (T.delete(p), O.delete(p), clearTimeout(B.timer), t.deleteTexture(B.pic.tex), t.deleteTexture(B.was.tex), t.deleteTexture(B.next.tex));
      const G = R.get(p);
      G && (R.delete(p), t.deleteTexture(G.back.tex), t.deleteTexture(G.front.tex));
    },
    wake: Fe,
    light: (p, E) => {
      p.button === !0 || E?.press ? Q(p, void 0, void 0, void 0, E?.on, E?.press === !0 && p.button !== !0, E?.brief) : Q(p, void 0, void 0, E?.on ?? vt(p) ?? void 0, void 0, !1, E?.brief);
    },
    lit: (p) => (ut.get(p)?.glow.x ?? 0) > 4e-3 || (Ut.get(p)?.glow.x ?? 0) > 4e-3,
    drive: (p) => (At.add(p), yt ? sa() : Fe(), () => {
      At.delete(p);
    }),
    resolveColor: st
  };
}
let Qs;
function ko() {
  return typeof window > "u" ? null : (Qs === void 0 && (Qs = ud()), Qs);
}
const ar = /* @__PURE__ */ new WeakMap(), dd = 1.08, hd = 1.04, fd = 0.08, pd = 6, md = 0.25, fl = /* @__PURE__ */ new WeakMap(), pl = (e) => fl.get(e)?.(), gd = 0.16, vd = 0.15, bd = { x: 24, y: 20 }, xd = { amount: 0.5, in: 30, out: 5, even: 4, back: 12 }, Js = { after: 120, apart: 50 };
let Gr = 0, ml = 0;
function gl(e, t) {
  const a = () => {
    const s = Math.max(Gr, ml + Js.after) - performance.now();
    if (s > 0) return e(window.setTimeout(a, s));
    Gr = performance.now() + Js.apart, e(0), t();
  };
  e(window.setTimeout(a, Js.after));
}
const wd = 24, yd = 128, Md = `
${hl}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`, Gs = /* @__PURE__ */ new WeakSet();
function Vo(e) {
  const t = ko();
  if (!t || Gs.has(e)) return;
  Gs.add(e);
  const a = /* @__PURE__ */ new Map();
  let s = 0;
  t.drive((o) => {
    if (e.getAttribute("data-glass-frozen") === "true")
      return Gs.delete(e), !1;
    let n = !1;
    const l = e.querySelectorAll("[data-glass-host]");
    for (const u of e.matches("[data-glass-host]") ? [e, ...l] : l) {
      const r = u.getBoundingClientRect(), i = `${r.left.toFixed(2)}|${r.top.toFixed(2)}|${r.width.toFixed(2)}|${r.height.toFixed(2)}`;
      i !== a.get(u) && (a.set(u, i), u.dispatchEvent(new Event("glass-measure")), n = !0);
    }
    return s = n ? 0 : s + o, s < 0.25 && e.isConnected ? !0 : (Gs.delete(e), !1);
  });
}
function Ds() {
  if (document.getElementById("liquid-glass-styles")) return;
  const e = document.createElement("style");
  e.id = "liquid-glass-styles", e.textContent = Md, document.head.append(e);
}
function xr(e) {
  const t = Kt("default");
  let a;
  return io(() => {
    const s = () => {
      t.value = br();
    };
    s(), a = sd(s);
  }), Ql(() => a?.()), () => Jl(e) ?? t.value;
}
const Xr = {
  PRESS_SCALE: dd,
  HOVER_SCALE: hd,
  HOVER_GROW: fd,
  MAX_GROW_PX: pd,
  DROPLET_GAP: md,
  PULSE: gd,
  NOD_AT: vd,
  PULSE_KICK: bd,
  PULSE_BEND: xd,
  SETTLE: Js,
  GROW: wd,
  GROW_WIDE: yd,
  lightOf: fl,
  markMoved: (e) => {
    ml = e;
  }
}, So = /* @__PURE__ */ qt({
  __name: "GlassLayer",
  props: {
    material: { default: "clear" },
    droplet: { default: "none" },
    tint: { default: 0.6 },
    blur: { default: 0 },
    backdrop: {},
    live: { type: Boolean, default: !1 },
    slack: { default: 0 },
    except: {},
    trigger: {},
    disabled: { type: Boolean, default: !1 },
    swell: { type: Boolean, default: !0 },
    pulse: {},
    pulseHold: {},
    pull: { type: Boolean, default: !0 },
    restHeight: {},
    optics: {}
  },
  setup(e) {
    const {
      PRESS_SCALE: t,
      HOVER_SCALE: a,
      HOVER_GROW: s,
      MAX_GROW_PX: o,
      DROPLET_GAP: n,
      PULSE: l,
      NOD_AT: u,
      PULSE_KICK: r,
      PULSE_BEND: i,
      SETTLE: c,
      GROW: h,
      GROW_WIDE: f,
      lightOf: M
    } = Xr, w = e, v = Kt(), y = Pe(() => Math.max(0, typeof w.slack == "number" ? w.slack : w.slack.x ?? 0)), m = Pe(() => Math.max(0, typeof w.slack == "number" ? w.slack : w.slack.y ?? 0)), S = Pe(() => typeof w.slack == "object" && !!w.slack.fixedWidth);
    let k = null, g = null, b = null;
    return io(Ds), mt([() => w.droplet, () => w.tint, () => w.blur, () => w.optics, () => w.restHeight], () => k?.(), { flush: "post" }), mt(() => w.droplet, (R, d) => {
      d !== "none" && R !== "none" && b?.();
    }, { flush: "post" }), mt(() => w.pulse, () => g?.(), { flush: "post" }), mt(() => [
      v.value,
      w.material,
      w.backdrop,
      w.live,
      y.value,
      m.value,
      S.value,
      w.except,
      w.trigger,
      w.disabled,
      w.swell,
      w.pull
    ], ([R, d, x, T, A, O, F, D, Z, oe, H, te], le, q) => {
      const I = R?.parentElement, we = R?.getContext("2d"), me = oe ? null : ko();
      if (!R || !I || !we || !me) return;
      const se = d === "clear", ge = se && !T && I.hasAttribute("data-glass-viewport"), ht = ea.reachMax + 32;
      let Te = 0, ze = 0, Ge = !1, Qe = null, ot = null, Wt = [1, 1, 1], Me = [
        [1, 1, 1],
        [1, 1, 1]
      ], et = null, Re = 1, qe = null, Ct = !1, Je = 1, fe = !1, P = !1, ce = !1, Xe = !1, ft = !1;
      const N = {
        canvas: document.createElement("canvas"),
        ctx: null,
        key: "",
        at: 0,
        stale: !0,
        /** The surface colour the picture was last filled with. */
        fill: "",
        // Where the glass and the page were when the picture was taken, and what the walk found:
        // elements pinned to the viewport, and whether everything else scrolls as one piece.
        size: "",
        lx: 0,
        ly: 0,
        sx: 0,
        sy: 0,
        pinned: [],
        /** Those of them the glass touched when the picture was taken, the only ones painted into it, and where, measured from the glass's place then. */
        painted: [],
        pins: [],
        rigid: !1,
        // A picture with room to spare (`slack`): how much each way (device px), the scale and offset
        // it was drawn at, and the part of the page it holds, measured from where the glass was.
        ex: 0,
        ey: 0,
        a: 1,
        d: 1,
        e: 0,
        f: 0,
        box: { left: 0, top: 0, right: 0, bottom: 0 },
        /** The size of the glass's canvas and the place the picture was read from, the last time it was. */
        read: "",
        /** A scroll asked for the frame being drawn: the page went by as one piece, nothing behind the glass changed. */
        scrolled: !1,
        /** Last time a box scrolled under this glass. The picture follows that motion until it rests. */
        under: 0,
        followTimer: 0,
        timer: 0,
        /** The glass this one melted into when the picture was taken (COHESION): left out of it. */
        near: void 0
      }, Ve = { x: 0, v: 0 }, yt = { x: 0, v: 0 }, ct = { x: 0, v: 0 }, ra = { x: 1, v: 0 }, oa = { x: 0, v: 0 };
      let Et = [];
      const st = [], tt = (Se, Ce, rt, At) => {
        const ke = `${Ce.toFixed(1)}|${rt.toFixed(3)}|${At.toFixed(3)}`;
        if (st[Se] === ke) return;
        st[Se] = ke;
        const St = Et[Se].el.style;
        St.setProperty("--glass-drop-x", `${Ce.toFixed(1)}px`), St.setProperty("--glass-drop-size", rt.toFixed(3)), St.setProperty("--glass-drop-out", At.toFixed(3));
      };
      let dt = 0, Ut = 0;
      const Rt = [];
      let vt = 0, jt = 0, ua = 0, ha = !1;
      const nt = () => {
        ha = !1, Xe ? (yt.v += r.x, ct.v += r.y) : ua = l;
      };
      let kt = 0, ut = 0, ie = "", Q = "", J = "";
      const re = (Se) => {
        ie !== Se && (ie = Se, Se ? I.style.setProperty("--glass-bend", Se) : I.style.removeProperty("--glass-bend"));
      }, xe = () => 1 + 2 * o / Math.max(Te, 1), Ne = I.closest('[data-glass-scroll="settled"]'), Ye = (Se) => {
        if (x) return I.closest(x) ?? document.body;
        const Ce = I.closest("[data-glass-snapshot-root]");
        if (!Ce) return document.body;
        if (Ce.getAttribute("data-glass-snapshot-root") === "isolated") return Ce;
        const rt = Ce.getBoundingClientRect();
        return Se.left >= rt.left && Se.top >= rt.top && Se.right <= rt.right && Se.bottom <= rt.bottom ? Ce : document.body;
      }, Ue = {
        canvas: R,
        ctx: we,
        dirty: !0,
        visible: !1,
        // What this glass is, for the light of a press (see GLOW in engine.ts): one that swells is a
        // button and takes the flash of a press; one that holds still (a card) is a surface.
        button: H,
        // A button is pulled after the pointer that holds it (PULL); glass that holds still (a card) is not.
        pull: te && H,
        grow: 1,
        step: (Se, Ce) => {
          if (Ce || Ne?.inert) {
            Ve.x = yt.x = ct.x = Ve.v = yt.v = ct.v = 0, oa.x = Ge && w.droplet === "apart" ? 1 : 0, oa.v = 0;
            for (const ve of Rt)
              ve.x = oa.x, ve.v = 0;
            return vt = oa.x ? 0 : 1, ut = Xe ? 1 : 0, jt = ua = kt = 0, ha = !1, re(""), ra.x = 1, Ue.grow = 1, Je !== 1 && (Ue.dirty = !0), Je = 1, !1;
          }
          const rt = jt > 0;
          jt = Math.max(0, jt - Se);
          const At = ua > 0;
          ua = Math.max(0, ua - Se);
          const ke = Xe || rt || At ? 1 : 0, St = ce || H && Ue.held === !0 || rt, Lt = St ? Math.min(t, xe()) : ke ? Math.min(a, xe()) : 1, Qt = xt(Ve, St ? 1 : 0, ga.press, Se), sa = xt(yt, ke, ga.hoverX, Se), it = xt(ct, ke, ga.hoverY, Se), Tt = xt(ra, Lt, ga.press, Se), he = w.droplet === "apart" && Ue.visible && !ce, Fe = Et.length > 0;
          let _e = Ge ? xt(oa, he ? 1 : 0, Fe ? he ? ga.budBody : ga.budIn : he ? ga.dropletOut : ga.dropletIn, Se) : !1;
          Ut = Fe && he ? Ut + Se : 0;
          for (let ve = 0; ve < Et.length; ve++) {
            const Le = he && Ut >= Lo.wait + (ve ? Lo.lead + (ve - 1) * Lo.stagger : 0);
            (xt(Rt[ve] ??= { x: 0, v: 0 }, Le ? 1 : 0, Le ? ga.budOut : ga.budIn, Se) || he && !Le) && (_e = !0);
          }
          vt = j(vt + (he ? -1 : 1) * Se * 12), ha && (he || oa.x < u) && nt(), kt = j(kt + ((rt ? 1 : 0) - kt) * Math.min(1, Se * (rt ? i.in : i.out))), !rt && kt < 4e-3 && (kt = 0), ut = j(ut + (ke - ut) * Math.min(1, Se * (ke > ut ? i.even : i.back)));
          const Ft = kt * i.amount * 2 * s;
          re(kt ? `${(1 + Ft * (yt.x - ut) * ze / Math.max(Te, 1)).toFixed(4)} ${(1 + Ft * (ct.x - ut)).toFixed(4)}` : ""), Ue.grow = ra.x;
          const Bt = 1 - Je > 4e-3;
          return Je = Bt ? Je + (1 - Je) * Math.min(1, Se * 14) : 1, Qt || sa || it || Tt || _e || rt || At || ha || kt > 0 || Bt || se && T && Ue.visible;
        },
        lens: (Se) => {
          if (Se) {
            Te = I.offsetWidth, ze = I.offsetHeight;
            const It = getComputedStyle(I), ia = (Mt) => Mt.endsWith("%") ? Math.min(Te, ze) * parseFloat(Mt) / 100 : parseFloat(Mt) || 0, aa = ia(It.borderTopLeftRadius);
            Qe = aa >= Math.min(Te, ze) / 2 - 0.5 ? null : aa;
            const pa = [aa, ia(It.borderTopRightRadius), ia(It.borderBottomRightRadius), ia(It.borderBottomLeftRadius)];
            ot = Qe !== null && pa.some((Mt) => Math.abs(Mt - aa) > 0.01) ? pa : null;
            const Zt = Ge, Ot = w.droplet === "none" ? [] : [...I.children].filter((Mt) => Mt.hasAttribute("data-glass-drop"));
            Ge = Ot.length > 0, Et = Ot.length > 1 ? Ot.map((Mt) => ({ x: Mt.offsetLeft + I.clientLeft + Mt.offsetWidth / 2 - Te / 2, y: Mt.offsetTop + I.clientTop + Mt.offsetHeight / 2 - ze / 2, r: Mt.offsetWidth / 2, el: Mt })).sort((Mt, Oa) => Mt.x - Oa.x).slice(0, 4) : [], st.length = 0, dt = Et.length ? Math.max(0, Te / 2 - (Et[0].x - Et[0].r - Math.max(0, Et[1].x - Et[1].r - Et[0].x - Et[0].r))) : 0, Ge !== Zt && me.wake();
            const Ma = me.resolveColor(Yo(I.parentElement));
            if (Wt = [Ma[0], Ma[1], Ma[2]], se) {
              const Mt = w.optics, Oa = 0.2126 * Wt[0] + 0.7152 * Wt[1] + 0.0722 * Wt[2], la = Mt?.tintColor || getComputedStyle(I).getPropertyValue("--glass-tint").trim() || (Oa > 0.5 ? "" : Mt?.dark?.tintColor ?? ""), Xt = la ? me.resolveColor(la) : null, Da = Xt ? [Xt[0], Xt[1], Xt[2]] : Oa > 0.5 ? [1, 1, 1] : [0, 0, 0], ma = 0.2126 * Da[0] + 0.7152 * Da[1] + 0.0722 * Da[2] > 0.5 ? "light" : "dark";
              I.dataset.glassTone !== ma && (I.dataset.glassTone = ma), Ct = ma === "dark", Me = [Da, Da];
              const Xa = Ct ? { ...Mt, ...Mt?.dark } : Mt, _t = Xa?.borderColor && (Xa.borderAlpha ?? 0) > 0 ? me.resolveColor(Xa.borderColor) : null;
              et = _t ? [[_t[0], _t[1], _t[2]], [_t[0], _t[1], _t[2]]] : null, Re = _t ? j((Xa?.borderAlpha ?? 0) * _t[3]) : 1;
              const $t = (Xa?.outlineAlpha ?? 0) > 0 ? me.resolveColor(Xa?.outlineColor || "#000000") : null;
              qe = $t ? { color: [$t[0], $t[1], $t[2]], alpha: j((Xa?.outlineAlpha ?? 0) * $t[3]) } : null, Je = 1, P = !0;
            } else {
              const Mt = "glassReady" in I.dataset, Oa = I.style.transition;
              I.style.transition = "none", Mt && delete I.dataset.glassReady;
              const la = getComputedStyle(I), Xt = me.resolveColor(la.backgroundColor), Da = la.borderTopStyle === "solid" && parseFloat(la.borderTopWidth) || 0, ma = me.resolveColor(la.borderTopColor), Xa = la.backgroundImage !== "none" || la.borderTopStyle !== "solid" && la.borderTopStyle !== "none";
              Mt && (I.dataset.glassReady = "", getComputedStyle(I).backgroundColor), I.style.transition = Oa;
              const _t = _o(Wt, [Xt[0], Xt[1], Xt[2]], Xt[3]), $t = Da > 0 && ma[3] > 0.02 ? _o(_t, [ma[0], ma[1], ma[2]], ma[3]) : null;
              fe = Xa || Xt[3] < 0.02 && !$t;
              const Ja = P ? _o(Me[0], Me[1], Je) : _t, Na = P && et ? _o(et[0], et[1], Je) : $t ?? _t, so = P && (Ja.some((qa, co) => Math.abs(qa - _t[co]) > 4e-3) || !!et != !!$t);
              Me = [Ja, _t], et = $t ? [Na, $t] : null, Je = so ? 0 : 1, P = !0, so && me.wake();
            }
          }
          if (Te < 2 || ze < 2) return null;
          if (fe)
            return ft && (ft = !1, delete I.dataset.glassReady), null;
          const Ce = j(Ve.x, -0.12, 1.15), rt = Math.max(0.5, ra.x), At = $e(1, Math.min(t, xe()), Ce) / rt, ke = ze * s / rt, St = Et.length > 0, Lt = Ge ? j(oa.x, 0, St ? 1.2 : 1.06) : 0, Qt = St ? dt * Lt : ze * (1 + n) * Lt, sa = Math.max(1, w.restHeight ?? ze), it = ze / 2 * At + ke * ct.x, Tt = (Te / 2 - ze / 2) * At + ke * $e(yt.x - ct.x, yt.x * 0.5, gt(0, 0.15, Lt)), he = St ? Math.ceil((Et[Et.length - 1].x - (Te / 2 - dt)) * Lo.overshoot) + 2 : 0, Fe = Math.max(Te / 2 * At + ke * yt.x, !St && Lt > 1e-3 ? Tt + it : 0), _e = Ue.pulled?.sx ?? 1, Ft = Ue.pulled?.sy ?? 1, Bt = _e === 1 && Ft === 1 ? 0 : Math.max(Te, ze) <= Ua.smallUntil ? Ua.smallStretchMax : Ua.stretchMax, ve = H ? Math.ceil(dl(ze) / 4) + 3 : 0, Le = w.optics, pe = (Le?.shadow ?? 1) > 0, Ra = (H ? 34 : 34 * 0.6) * Math.max(0.05, Le?.shadowSoftness ?? 1) * 1.5, Wa = ((H ? 22 : 22 * 0.5) * Math.max(0, Le?.shadowOffset ?? 1) * 1.6 + Ra) / ks, Ia = pe && (Le?.shadowSoftness ?? 1) > 1 ? Math.ceil(sa * Ra / ks) + 8 : 0, Jt = Le?.bendMode !== "bezel" ? 0 : Le.bendDepth === void 0 ? Math.min(0.3 * Math.min(Te, ze), 36) : j(Le.bendDepth) * Math.min(Te, ze) / 2, p = Jt > 0 ? { depth: Jt, bend: (Le?.refraction ?? 2) * 0.5 * Jt, zoom: Le?.zoom, split: 0.2 * Math.max(0, Le?.dispersion ?? 0.6), shine: Le?.rimShine } : void 0, E = p && p.bend < 0 ? Math.ceil(-p.bend) + 2 : 0, B = (It) => Math.max(8, Math.ceil(Fe * (1 + It) - Te / 2 + 2), ve, he, Ia, E), G = (It) => Math.max(10, Math.ceil(it * (1 + It) - ze / 2 + 2), ve, Math.ceil(Ia / 3), E), Y = B(Bt), z = G(Bt), C = Math.max(pe ? Math.round(sa * Math.max(0.8, Wa + 0.08) + 4) + (Ia ? 8 : 0) : z, E), $ = z + (A > 0 || O > 0 ? (h - (Math.ceil(ze) + z + C) % h) % h : 0), _ = A > 0 && !F ? (f - (Math.ceil(Te) + 2 * Y) % f) % f : 0, ee = `${Y + Te / 2}px ${$ + ze / 2}px`, be = _e === 1 && Ft === 1 ? "" : `${(1 / _e).toFixed(6)} ${(1 / Ft).toFixed(6)}`;
          (be !== Q || be && ee !== J) && (R.style.transformOrigin = J = ee, R.style.scale = Q = be);
          const ue = I.getBoundingClientRect(), K = ge ? Math.floor(ue.left - Y) - ht : 0, de = ge ? {
            x: ue.left - Y - K,
            y: ue.top - $ + ht,
            width: Te + 2 * (Y + ht),
            height: innerHeight + 2 * ht,
            stale: N.stale || K !== N.lx || scrollX !== N.sx || scrollY !== N.sy || N.fill !== ms(Wt) || N.key !== document.documentElement.className
          } : void 0, Ae = j(Ve.x), Be = sa / ks, wt = $e(ks * 0.42, 62, Ae), pt = Qe === null ? 999 : Qe * (it / (ze / 2)), bt = ot ? ot.map((It) => It * (it / (ze / 2))) : void 0, { tint: Ke, blur: zt, optics: je } = w, na = Math.max(j(je?.light ?? 1, 0, 3), 1e-4), Gt = ze * 0.34 * Ft * gt(0, 0.15, Lt) * (1 - gt(0.8, 1, Lt)), ya = Math.hypot(it * Ft, Qt * At * _e / 2) - it * Ft, Fa = St ? Et.flatMap((It, ia) => {
            const aa = Math.min(Rt[ia]?.x ?? 0, 1 + Lo.overshoot), pa = $e(Lo.seed, 1, gt(0, Math.min(1, Lo.grown + ia * Lo.grownStep), aa)), Zt = $e($e(Et[0].x, It.x, j(Lo.from)), It.x, aa);
            if (tt(ia, Zt - It.x, pa, j(aa)), aa <= 1e-3) return [];
            const Ot = sa * Lo.softness * gt(0, 0.15, aa) * (1 - gt(0.8, 1, aa));
            return [{ x: Zt, y: It.y, r: It.r * pa, k: Ot * (1 - 0.6 * vt) }];
          }) : void 0;
          return {
            // The canvas is placed against the padding box; the glass is measured on the border box.
            left: -Y - I.clientLeft,
            top: -$ - I.clientTop,
            width: Te + 2 * Y + _,
            height: ze + $ + C,
            // Keep the shadow's fade boundary fixed when a drag expands the canvas.
            room: Bt ? { x: Y - B(0), top: z - G(0) } : void 0,
            unit: Be,
            cx: Y + Te / 2,
            cy: $ + ze / 2,
            hx: ((Te / 2 - Qt / 2) * At + ke * yt.x) * _e,
            hy: it * Ft,
            radius: pt,
            corners: bt,
            bodyX: -Qt / 2 * At * _e,
            droplets: Fa,
            droplet: !St && Lt > 1e-3 ? {
              x: Tt * _e,
              r: it * Ft,
              k: $e(Gt, Math.min(Gt, 4 * ya), vt)
            } : void 0,
            // Shading bands deeper than a square corner would meet in diagonal seams: the bevel
            // stays within the corner, and the bend keeps the depth it has on a pill.
            bevel: (Qe === null ? wt : Math.min(wt, pt / Be * 1.2)) * Math.max(0.05, je?.bevel ?? 1),
            band: Qe === null || Ge ? void 0 : wt * 0.35 * Math.max(0.05, je?.bendDepth ?? 1),
            shadow: 0.12 * $e(0.55, 1, Ae) * Math.max(0, je?.shadow ?? 1) / na,
            shadowSoftness: 34 * $e(0.6, 1, Ae) * Math.max(0.05, je?.shadowSoftness ?? 1),
            shadowOffset: 22 * $e(0.5, 1, Ae) * Math.max(0, je?.shadowOffset ?? 1),
            shadowFlush: je?.shadowFlush,
            strength: na,
            tune: je && {
              rim: je.rim,
              rimWidth: je.rimWidth,
              fresnel: je.fresnel,
              inner: je.inner,
              reflection: je.reflection,
              caustic: je.caustic,
              mirror: je.mirror,
              bendCurve: je.bendCurve,
              bendDepth: je.bendDepth,
              saturation: je.saturation,
              frostEdge: je.frostEdge
            },
            color: _o(Me[0], Me[1], Je),
            border: et ? _o(et[0], et[1], Je) : void 0,
            borderAlpha: se ? Re : void 0,
            borderWidth: se ? je?.borderWidth : void 0,
            outline: se && qe ? { ...qe, width: Math.max(0, je?.outlineWidth ?? 1) } : void 0,
            surface: Wt,
            edgeClear: 0.2,
            cursorLight: je?.cursorLight ?? !0,
            pointerLight: !0,
            // What the rim of clear glass mirrors: the page around it. Tinted glass mirrors nothing.
            reflection: se ? {
              height: sa,
              live: T,
              paint: (It, ia) => {
                const aa = I.getBoundingClientRect(), pa = { left: aa.left + (aa.width - Te) / 2 - Y, top: aa.top + (aa.height - ze) / 2 - $, width: Te + 2 * Y + _, height: ze + $ + C };
                Os(It, Ye(aa), pa, ia, {
                  skip: (Zt) => Zt === I || Zt.hasAttribute("data-glass-skip") || !!D && Zt.matches(D),
                  onStale: Vt
                });
              }
            } : void 0,
            refraction: se ? {
              viewport: de,
              paint: (It) => {
                if (de) {
                  clearTimeout(N.timer), N.stale = !1, N.lx = K, N.sx = scrollX, N.sy = scrollY, N.fill = ms(Wt), N.key = document.documentElement.className, Po(It, Ye(ue), {
                    origin: { left: K, top: -ht },
                    region: { left: K, top: -ht, right: K + de.width, bottom: de.height - ht },
                    skip: (Sa) => Sa === I || Sa.hasAttribute("data-glass-skip") || !!D && Sa.matches(D),
                    onStale: X
                  });
                  return;
                }
                It.translate(Y, $);
                const ia = ms(Wt), aa = ia !== N.fill;
                N.fill = ia, It.fillStyle = ia, It.fillRect(-Y, -$, Te + 2 * Y + _, ze + $ + C);
                const pa = I.getBoundingClientRect(), Zt = pa.left + (pa.width - Te) / 2, Ot = pa.top + (pa.height - ze) / 2, Ma = It.canvas, Mt = `${Ma.width}:${Ma.height}:${Math.round(Zt * 2)}:${Math.round(Ot * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, Oa = performance.now();
                N.ctx || (N.ctx = N.canvas.getContext("2d"));
                const la = { left: Zt - Y, top: Ot - $, right: Zt + Te + Y, bottom: Ot + ze + C }, Xt = Zt - N.lx + scrollX - N.sx, Da = Ot - N.ly + scrollY - N.sy, ma = N.pinned.filter((Sa) => {
                  const ja = Sa.getBoundingClientRect();
                  return ja.width > 0 && ja.height > 0 && ja.right > la.left && ja.left < la.right && ja.bottom > la.top && ja.top < la.bottom;
                }), Xa = scrollX === N.sx && scrollY === N.sy ? ma.every((Sa) => N.painted.includes(Sa)) : N.rigid && !ma.length && !N.pins.some((Sa) => Sa.right > Xt - Y && Sa.left < Xt + Te + Y && Sa.bottom > Da - $ && Sa.top < Da + ze + C), _t = !T && Xa && N.size === `${Ma.width}:${Ma.height}` && Math.abs(Xt) < 0.05 && Math.abs(Da) < 0.05, $t = It.getTransform(), Ja = Mt !== N.key, Na = !T && N.ex + N.ey > 0 && Xa && $t.a === N.a && $t.d === N.d && Xt - Y > N.box.left - 0.05 && Da - $ > N.box.top - 0.05 && Xt + Te + Y < N.box.right + 0.05 && Da + ze + C < N.box.bottom + 0.05, so = N.scrolled;
                N.scrolled = !1;
                const qa = N.under > 0 && Oa - N.under < 80;
                N.near !== Ue.near && (N.near = Ue.near, N.stale = !0);
                const co = Oa - N.at > (T || qa ? 12 : 120), Ro = _t && so, Va = !!N.ctx && (N.stale || (Na && !qa ? aa : Ja && !_t || co && !Ro));
                if (clearTimeout(N.timer), N.timer = 0, N.ctx && Va) {
                  N.stale = !1, N.key = Mt, N.at = Oa, N.size = `${Ma.width}:${Ma.height}`, N.lx = Zt, N.ly = Ot, N.sx = scrollX, N.sy = scrollY;
                  const Sa = T ? 0 : A, ja = T ? 0 : O, fo = Math.round(Sa * $t.a), Bo = Math.round(ja * $t.d);
                  N.ex = fo, N.ey = Bo, N.a = $t.a, N.d = $t.d, N.e = $t.e, N.f = $t.f, N.box = { left: -Y - Sa, top: -$ - ja, right: Te + Y + Sa, bottom: ze + C + ja };
                  const Ns = { left: la.left - Sa, top: la.top - ja, right: la.right + Sa, bottom: la.bottom + ja };
                  (N.canvas.width !== Ma.width + 2 * fo || N.canvas.height !== Ma.height + 2 * Bo) && (N.canvas.width = Ma.width + 2 * fo, N.canvas.height = Ma.height + 2 * Bo);
                  const uo = N.ctx;
                  uo.setTransform(1, 0, 0, 1, 0, 0), uo.clearRect(0, 0, N.canvas.width, N.canvas.height), uo.setTransform($t.a, $t.b, $t.c, $t.d, $t.e + fo, $t.f + Bo);
                  const Go = { pinned: [], touched: !1, loose: !1 };
                  Po(uo, Ye(pa), {
                    origin: { left: Zt, top: Ot },
                    region: Ns,
                    // (What is pinned to the viewport is pictured where the glass itself is, not in the room around it.)
                    pinnedIn: la,
                    skip: (Co) => Co === I || Co.hasAttribute("data-glass-skip") || !!Ue.near?.includes(Co) || !!D && Co.matches(D),
                    onStale: () => {
                      N.stale = !0, Ue.dirty = !0, me.wake();
                    },
                    found: Go
                  }), N.pinned = Go.pinned, N.rigid = !Go.loose, N.painted = [], N.pins = [];
                  for (const Co of Go.touched ? Go.pinned : []) {
                    const wo = Co.getBoundingClientRect();
                    wo.width > 0 && wo.height > 0 && wo.right > la.left && wo.left < la.right && wo.bottom > la.top && wo.top < la.bottom && (N.painted.push(Co), N.pins.push({ left: wo.left - Zt, top: wo.top - Ot, right: wo.right - Zt, bottom: wo.bottom - Ot }));
                  }
                }
                It.save(), It.setTransform(1, 0, 0, 1, 0, 0);
                const Za = Na && !Va, To = Za ? -Math.round(N.ex + N.a * Xt + N.e - $t.e) : -N.ex, Ko = Za ? -Math.round(N.ey + N.d * Da + N.f - $t.f) : -N.ey;
                It.drawImage(N.canvas, To, Ko), It.restore(), (Za ? !_t || !so && Oa - N.at > c.after : Ro && co && !Va) && gl(
                  (Sa) => N.timer = Sa,
                  () => {
                    N.stale = !0, Ue.repaint = !0, me.wake();
                  }
                );
                const xo = `${Ma.width}:${Ma.height}:${To}:${Ko}`, ka = xo !== N.read;
                return N.read = xo, Za && ka && Xr.markMoved(Oa), Va || aa || ka;
              },
              refract: $e(44, 37, Ae) * Math.max(0, je?.refraction ?? 1),
              magnify: Math.max(0, je?.magnify ?? 0),
              dispersion: Math.max(0, je?.dispersion ?? 0.12),
              blurCenter: Math.max(0, je?.clearBlur ?? 0.35),
              blurEdge: Math.max(0, je?.clearBlurEdge ?? 2.2),
              frost: j(Ct ? je?.dark?.tint ?? Ke : Ke),
              blur: zt,
              blurMix: je?.frostMix,
              radial: je?.bendMode === "radial" ? 0.065 * Math.max(0, je?.refraction ?? 1) : void 0,
              bezel: p
            } : void 0,
            screenX: ue.left + ue.width / 2,
            screenY: ue.top + ue.height / 2,
            // The host's scale on screen (its own and its ancestors'), without a pull's stretch, which the canvas undoes.
            scale: ue.width / Math.max(Te * _e, 1e-3)
          };
        },
        drawn: () => {
          ar.get(R)?.(), !ft && (ft = !0, I.dataset.glassReady = "");
        },
        lost: () => {
          delete I.dataset.glassReady, Ue.grow = 1;
        }
      }, Pt = () => I.matches(":disabled, [aria-disabled='true']"), Vt = () => {
        Ue.dirty = !0, me.wake();
      };
      k = Vt, b = () => {
        !H || I.matches(":disabled") || (Ge && w.droplet === "merged" && oa.x >= u ? ha = !0 : nt(), Vt());
      }, g = () => {
        !H || I.matches(":disabled") || (Xe && (yt.v += r.x, ct.v += r.y), jt = Math.max(0, w.pulseHold ?? l), me.light(Ue), Vt());
      }, M.set(I, () => {
        me.light(Ue), Vt();
      });
      const Aa = () => M.delete(I), ba = () => {
        !H || Pt() || (ce = !0, me.wake());
      }, xa = () => {
        ce = !1, me.wake();
      }, wa = (Se) => {
        !H || Se.pointerType !== "mouse" || Pt() || (Xe = !0, Vt());
      }, Ea = () => {
        ce = !1, Xe = !1, Vt();
      }, fa = (Z ? I.closest(Z) : null) ?? I;
      fa !== I && (Ue.pressArea = fa), fa.addEventListener("pointerdown", ba), fa.addEventListener("pointerup", xa), fa.addEventListener("pointercancel", xa), fa.addEventListener("pointerenter", wa), fa.addEventListener("pointerleave", Ea);
      const Ga = T ? null : I.parentElement?.closest("[data-glass-frozen]");
      let La = !1;
      const Ha = () => {
        Ue.visible = La && Ga?.getAttribute("data-glass-frozen") !== "true", Vt();
      }, za = new IntersectionObserver(([Se]) => {
        La = Se.isIntersecting, Ha();
      });
      za.observe(I);
      const Ka = new ResizeObserver(() => {
        ge && (N.stale = !0), Vt();
      });
      Ka.observe(I);
      const lo = () => {
        N.stale = !0, Ue.repaint = !0, me.wake();
      }, X = () => {
        clearTimeout(N.timer), N.timer = window.setTimeout(lo, c.after);
      }, ne = ge ? () => {
        Ue.repaint = !0, me.wake(), ft && X();
      } : Vt;
      I.addEventListener("glass-measure", ne);
      const ae = new MutationObserver(Ha);
      Ga && ae.observe(Ga, { attributes: !0, attributeFilter: ["data-glass-frozen"] }), ae.observe(I, {
        childList: !0,
        attributes: !0,
        attributeFilter: ["class", "disabled", "aria-pressed", "aria-checked", "aria-selected", "aria-expanded", "data-state"]
      });
      let De = 0;
      const Ie = (Se) => {
        const Ce = Se.target instanceof Element ? Se.target : null;
        if (ge && Ce) {
          if (Ce.closest("[data-glass-skip]")) return;
          N.stale = !0;
        }
        if (!Ce && Ne) {
          clearTimeout(De), Ue.visible && (De = window.setTimeout(lo, 100));
          return;
        }
        if (!Ce) N.scrolled = !0;
        else if (Ce.contains(I)) N.stale = !0;
        else {
          const rt = Ce.getBoundingClientRect(), At = R.getBoundingClientRect();
          if (!(rt.right > At.left && rt.left < At.right && rt.bottom > At.top && rt.top < At.bottom)) return;
          N.under = performance.now(), clearTimeout(N.followTimer), N.followTimer = window.setTimeout(() => {
            N.followTimer = 0, N.under = 0, N.stale = !0, Ue.repaint = !0, me.wake();
          }, 48);
        }
        Ue.repaint = !0, me.wake();
      };
      se && (addEventListener("scroll", Ie, { passive: !0, capture: !0 }), I.addEventListener("glass-refresh", lo)), me.add(Ue), q(() => {
        if (me.remove(Ue), clearTimeout(De), clearTimeout(N.timer), clearTimeout(N.followTimer), za.disconnect(), Ka.disconnect(), I.removeEventListener("glass-measure", ne), ae.disconnect(), removeEventListener("scroll", Ie, { capture: !0 }), I.removeEventListener("glass-refresh", lo), fa.removeEventListener("pointerdown", ba), fa.removeEventListener("pointerup", xa), fa.removeEventListener("pointercancel", xa), fa.removeEventListener("pointerenter", wa), fa.removeEventListener("pointerleave", Ea), !I.closest("[data-glass-leaving]")) {
          we.clearRect(0, 0, R.width, R.height), delete I.dataset.glassReady, delete I.dataset.glassTone, I.style.removeProperty("--glass-bend");
          for (const Se of Et) for (const Ce of ["--glass-drop-x", "--glass-drop-size", "--glass-drop-out"]) Se.el.style.removeProperty(Ce);
          R.style.scale = "";
        }
        k = null, g = null, b = null, Aa();
      });
    }, { flush: "post" }), (R, d) => (L(), V("canvas", {
      ref_key: "canvasRef",
      ref: v,
      "aria-hidden": "true",
      style: { position: "absolute", "z-index": "-1", "max-width": "none", "pointer-events": "none", width: "0", height: "0" }
    }, null, 512));
  }
});
function or(e) {
  if (Array.isArray(e)) {
    const t = e.flatMap((a) => {
      const s = or(a);
      return Array.isArray(s) ? s : s == null || s === !1 ? [] : [s];
    });
    return t.length === 1 ? t[0] : t;
  }
  return Qn(e) ? e.type === _i ? String(e.children ?? "") : e.type === Hi ? null : e.type === Yt ? or(e.children) : e : e;
}
function en(e, t) {
  if (Object.is(e, t)) return !0;
  if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((o, n) => en(o, t[n]));
  if (!Qn(e) || !Qn(t) || e.type !== t.type || e.key !== t.key) return !1;
  const a = e.props ?? {}, s = t.props ?? {};
  for (const o of /* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(s)])) {
    const n = a[o], l = s[o];
    if (o === "icon") {
      if (!en(n, l)) return !1;
    } else if ((n === null || typeof n != "object") && (l === null || typeof l != "object") && !Object.is(n, l) && !(typeof n == "function" && typeof l == "function"))
      return !1;
  }
  return typeof e.children == "string" || typeof t.children == "string" ? e.children === t.children : Array.isArray(e.children) && Array.isArray(t.children) ? en(e.children, t.children) : !0;
}
const Cs = qt({
  name: "GlassSwap",
  props: { content: null },
  setup(e, { slots: t }) {
    let a, s = 0, o = !1;
    return () => {
      const n = or(e.content ?? t.default?.());
      if (Array.isArray(n)) return n.map((l, u) => Ba(Cs, { key: u, content: l }));
      if (o && !en(a, n) && s++, o = !0, a = n, !s || n == null || typeof n == "boolean") return n;
      if (typeof n == "string" || typeof n == "number") {
        const l = String(n);
        return [
          Ba(
            "span",
            { key: s, "aria-hidden": !0 },
            Array.from(l, (u, r) => Ba("span", { key: r, "data-glass-letter": "", style: { "--glass-c": r } }, u))
          ),
          Ba("span", { class: "sr-only" }, l)
        ];
      }
      return Ba("span", { key: s, "data-glass-in": "", style: { display: "inline-flex" } }, [n]);
    };
  }
}), as = /* @__PURE__ */ qt({
  __name: "GlassButton",
  props: {
    material: {},
    variant: {},
    size: { default: "md" },
    iconPosition: { default: "end" },
    tint: {},
    pull: { type: Boolean, default: !0 },
    swell: { type: Boolean, default: !0 },
    live: { type: Boolean },
    tempo: {},
    type: { default: "button" },
    disabled: { type: Boolean }
  },
  setup(e) {
    const t = e, a = Is(), s = Pe(() => t.material ?? t.variant ?? "clear"), o = {
      sm: "h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",
      md: "h-10 gap-2 px-5 text-sm [&_svg]:size-4",
      lg: "h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",
      xl: "h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"
    }, n = {
      // Text follows the glass's own tone once it draws, so it reads on any backdrop.
      clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
      tinted: ""
    }, l = () => `inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(String(a.class ?? "")) ? "" : "rounded-full"} font-semibold whitespace-nowrap select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${o[t.size]} ${n[s.value]}`;
    return (u, r) => (L(), Ze(U(mc), {
      "data-glass-host": "",
      class: Oe(["glass-native", l()]),
      "data-glass-tempo": e.tempo,
      type: e.type,
      disabled: e.disabled
    }, mn({
      default: Ee(() => [
        He(So, {
          material: s.value,
          tint: e.tint,
          pull: e.pull,
          swell: e.swell,
          live: e.live
        }, null, 8, ["material", "tint", "pull", "swell", "live"]),
        u.$slots.icon && e.iconPosition === "start" ? (L(), Ze(U(Cs), { key: 0 }, {
          default: Ee(() => [
            Nt(u.$slots, "icon")
          ]),
          _: 3
        })) : at("", !0),
        He(U(Cs), null, {
          default: Ee(() => [
            Nt(u.$slots, "default")
          ]),
          _: 3
        }),
        u.$slots.icon && e.iconPosition === "end" ? (L(), Ze(U(Cs), { key: 1 }, {
          default: Ee(() => [
            Nt(u.$slots, "icon")
          ]),
          _: 3
        })) : at("", !0)
      ]),
      _: 2
    }, [
      u.$slots.render ? {
        name: "render",
        fn: Ee((i) => [
          Nt(u.$slots, "render", sn(nn(i)))
        ]),
        key: "0"
      } : void 0
    ]), 1032, ["class", "data-glass-tempo", "type", "disabled"]));
  }
}), vl = { seconds: 0.45, closeSeconds: 0.45, ease: [0.645, 0.045, 0.355, 1] }, kd = { seconds: 0.3, closeSeconds: 0.25 }, Sd = 300, _r = { bounce: 20, flat: 35 }, Fn = { stiffness: 545, bounce: 35, flat: 47 }, Hr = 10, qr = 18, Td = 0.6, Ed = 10.25, Rd = {
  bendMode: "radial",
  borderColor: "#000000",
  borderAlpha: 0.08,
  borderWidth: 0.3,
  frostMix: 0.89,
  frostEdge: 1.15,
  saturation: 1.5,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: !1,
  shadow: 0
}, Cd = { tintColor: "#000000", borderColor: "#ffffff", borderAlpha: 0.79 }, Ad = { y: 256 }, sr = "[data-glass-accordion-item]", Ld = { x: 320, y: 256 }, nr = "[data-glass-accordion-item],[data-glass-accordion-control]", Fd = "px-6 rounded-none first:rounded-t-[18px] last:rounded-b-[18px] data-[open]:my-[10px] data-[open]:rounded-[18px] [[data-open]+&]:rounded-t-[18px] has-[+[data-open]]:rounded-b-[18px] [[data-closed]+&]:data-[closed]:-mt-px", Pd = "border border-black/8 bg-white/(--glass-accordion-tint) text-neutral-900 backdrop-blur-(--glass-accordion-blur) backdrop-saturate-150 dark:border-white/8 dark:bg-black/(--glass-accordion-tint) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", $d = "transition-[opacity,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:blur-[2px] group-data-[starting-style]/panel:opacity-0 group-data-[starting-style]/panel:blur-[2px] motion-reduce:blur-none! motion-reduce:transition-none", Bd = "group/item w-fit max-w-full rounded-[28px]", zd = "bg-white/(--glass-accordion-tint) text-neutral-900 ring-1 ring-black/8 backdrop-blur-(--glass-accordion-blur) backdrop-saturate-150 dark:bg-black/(--glass-accordion-tint) dark:text-white dark:ring-white/8 data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", Id = "flex w-max max-w-[calc(100cqw-3rem)] rounded-[inherit] group-data-[open]/item:absolute group-data-[open]/item:start-0 group-data-[open]/item:top-0", bl = "flex box-border min-h-14 w-full min-w-0 origin-left cursor-pointer items-center gap-3 rounded-[inherit] py-2.5 ps-3.5 pe-8 text-left text-base font-medium whitespace-normal text-balance @max-[20rem]:pe-4 @max-[20rem]:gap-2 outline-none transition-[opacity,scale,visibility] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] group-data-[open]/item:invisible group-data-[open]/item:scale-90 group-data-[open]/item:opacity-0 group-data-[open]/item:delay-[0s,0s,150ms] group-data-[open]/item:duration-[150ms,150ms,0s] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 motion-reduce:group-data-[open]/item:scale-100 rtl:origin-right", Od = bl + " delay-[200ms,200ms,0s] duration-[300ms,300ms,0s] ease-out", Dd = bl + " delay-[150ms,150ms,0s] duration-[150ms,150ms,0s] ease-[cubic-bezier(0.23,1,0.32,1)]", Nd = "group/panel absolute start-0 top-0 w-max max-w-[min(25rem,100cqw-3rem)] rounded-[inherit] outline-none transition-[visibility] duration-[450ms] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] data-[open]:relative data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none", Ud = "group/panel absolute start-0 top-0 w-max max-w-[min(25rem,100cqw-3rem)] rounded-[inherit] outline-none transition-[visibility] duration-[250ms] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] data-[open]:relative data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none", Wd = "flex flex-col gap-3 p-7 text-base text-pretty transition-[opacity,translate] delay-150 duration-[400ms] ease-out group-data-[closed]/panel:translate-y-4 group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:delay-0 group-data-[closed]/panel:duration-150 group-data-[starting-style]/panel:translate-y-4 group-data-[starting-style]/panel:opacity-0 motion-reduce:group-data-[closed]/panel:translate-y-0 motion-reduce:group-data-[starting-style]/panel:translate-y-0", Gd = "flex flex-col gap-3 p-7 text-base text-pretty transition-[opacity,translate] delay-100 duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-data-[closed]/panel:translate-y-4 group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:delay-0 group-data-[closed]/panel:duration-[120ms] group-data-[starting-style]/panel:translate-y-4 group-data-[starting-style]/panel:opacity-0 motion-reduce:group-data-[closed]/panel:translate-y-0 motion-reduce:group-data-[starting-style]/panel:translate-y-0", Vr = "inline-flex shrink-0 scale-90 opacity-0 transition-[opacity,scale] duration-150 ease-out data-[shown]:scale-100 data-[shown]:opacity-100 data-[shown]:duration-[250ms,150ms] motion-reduce:scale-100", Ho = (e) => `${e.toFixed(2)}px`, Ss = (e, t) => e.querySelector(`:scope > [data-glass-accordion-clip] > [data-glass-accordion-${t}]`);
function xl(e) {
  let t = !1, a = null, s = 0, o = 0;
  const n = (l) => {
    const u = Math.min(0.064, Math.max(0, (l - o) / 1e3));
    o = l, t = e(u), s = t ? requestAnimationFrame(n) : 0;
  };
  return {
    run() {
      if (t) return;
      t = !0;
      const l = ko();
      l ? a = l.drive((u) => t = e(u)) : (o = performance.now(), s = requestAnimationFrame(n));
    },
    stop() {
      a?.(), cancelAnimationFrame(s);
    }
  };
}
function cn(e, t, a) {
  for (const s of e) {
    const o = s.getBoundingClientRect(), n = `${o.left.toFixed(2)}|${o.top.toFixed(2)}|${o.width.toFixed(2)}|${o.height.toFixed(2)}`;
    !t.has(s) && n === a.get(s) || (a.set(s, n), s.dispatchEvent(new Event("glass-measure")));
  }
}
function Xd(e, t, a, s) {
  const o = (l, u, r) => 3 * l * r * (1 - r) ** 2 + 3 * u * r * r * (1 - r) + r ** 3, n = (l, u, r) => 3 * l * (1 - r) ** 2 + 6 * (u - l) * r * (1 - r) + 3 * (1 - u) * r * r;
  return (l) => {
    if (l <= 0) return 0;
    if (l >= 1) return 1;
    let u = l;
    for (let r = 0; r < 8; r++) {
      const i = n(e, a, u);
      if (Math.abs(i) < 1e-6) break;
      u = Math.min(1, Math.max(0, u - (o(e, a, u) - l) / i));
    }
    return o(t, s, u);
  };
}
const wl = Xd(...vl.ease), Yr = () => ({ from: 0, to: 0, x: 0, t: 0, d: 0, k: 1 });
function Kr(e, t, a, s) {
  const o = e.t < e.d && Math.abs(a - e.from) < 0.5, n = e.d > 0 ? wl(Math.min(1, e.t / e.d)) : 1;
  e.k = o ? Math.min(1, Math.max(0, n * e.k + (1 - e.k))) : 1, e.from = e.x = t, e.to = a, e.t = 0, e.d = (a >= t ? s.seconds : s.closeSeconds) * e.k;
}
function jr(e, t) {
  return e.t += t, e.t >= e.d ? (e.x = e.to, !1) : (e.x = e.from + (e.to - e.from) * wl(e.t / e.d), !0);
}
function _d(e, t, a) {
  const s = /* @__PURE__ */ new WeakMap(), o = /* @__PURE__ */ new WeakMap(), n = window.matchMedia("(prefers-reduced-motion: reduce)");
  let l = "";
  const u = (M) => [...e.querySelectorAll(M)].filter((w) => w.closest("[data-glass-accordion]") === e), r = (M, w) => {
    M.style.width = w.moving ? Ho(w.width.x) : "", M.style.height = w.moving ? Ho(w.height.x) : "";
  }, i = xl((M) => {
    const w = u(nr), v = /* @__PURE__ */ new Set();
    let y = !1;
    for (const m of w) {
      const S = s.get(m);
      if (!S?.moving) continue;
      const k = jr(S.width, M), g = jr(S.height, M);
      S.moving = k || g, r(m, S), v.add(m), y ||= S.moving;
    }
    return cn(w, v, o), y;
  }), c = (M) => {
    const w = u(sr), v = w.map((d) => ({ value: d.getAttribute("data-glass-accordion-item") ?? "", disabled: d.hasAttribute("data-disabled") })).filter((d) => d.value), y = JSON.stringify(v);
    y !== l && (l = y, t(v));
    const m = /* @__PURE__ */ new Set();
    let S = null, k = null, g = !1;
    for (const d of w) {
      const x = d.hasAttribute("data-open"), T = s.get(d);
      if (!T) {
        s.set(d, { open: x, width: Yr(), height: Yr(), moving: !1 });
        continue;
      }
      if (x === T.open) continue;
      T.open = x, x ? S = d : k = d, x && pl(d);
      const A = Ss(d, "heading"), O = Ss(d, "panel"), F = x ? A : O, D = x ? O : A, Z = !!D && !M && !n.matches;
      if (D && Z) {
        const oe = F ?? D, H = T.moving ? { width: T.width.x, height: T.height.x } : { width: oe.offsetWidth, height: oe.offsetHeight }, te = a() ? kd : vl;
        Kr(T.width, H.width, D.offsetWidth, te), Kr(T.height, H.height, D.offsetHeight, te);
      }
      T.moving = Z, r(d, T), m.add(d), g ||= T.moving;
    }
    cn(u(nr), m, o), g && i.run();
    const b = document.activeElement;
    if (!(b instanceof HTMLElement) || !e.contains(b)) return;
    const R = !!b.closest("[data-glass-accordion-heading]");
    S && R ? Ss(S, "panel")?.focus({ preventScroll: !0 }) : k && !R && !w.some((d) => d.hasAttribute("data-open")) && Ss(k, "heading")?.querySelector("button")?.focus({ preventScroll: !0 });
  };
  c(!0);
  const h = (M) => M instanceof HTMLElement && (M.matches("[data-glass-accordion-item],[data-glass-accordion-panel]") || !!M.querySelector(sr)), f = new MutationObserver((M) => {
    M.some((w) => w.type === "attributes" || [...w.addedNodes, ...w.removedNodes].some(h)) && c(!1);
  });
  return f.observe(e, { subtree: !0, childList: !0, attributes: !0, attributeFilter: ["data-open", "data-disabled"] }), () => {
    f.disconnect(), i.stop();
  };
}
const ws = (e) => ({ x: e, v: 0, to: e });
function Zr(e, t, a, s) {
  if (e.x === e.to && e.v === 0) return !1;
  const o = Math.max(1, Math.ceil(s / 25e-5)), n = s / o;
  for (let l = 0; l < o; l++)
    e.v += (-t * (e.x - e.to) - a * e.v) * n, e.x += e.v * n;
  return Math.abs(e.x - e.to) < 0.05 && Math.abs(e.v) < 0.5 ? (e.x = e.to, e.v = 0, !1) : !0;
}
function Hd(e, t) {
  const a = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new WeakMap(), o = window.matchMedia("(prefers-reduced-motion: reduce)"), n = () => [...e.children].filter((h) => h.hasAttribute("data-glass-accordion-item")), l = (h) => Ss(h, "panel"), u = (h, f) => {
    const M = h.style;
    if (f.marginTop.x !== f.marginTop.to || f.marginBottom.x !== f.marginBottom.to || f.top.x !== f.top.to || f.bottom.x !== f.bottom.to) {
      const y = Ho(Math.max(0, f.top.x)), m = Ho(Math.max(0, f.bottom.x));
      M.marginTop = Ho(f.marginTop.x), M.marginBottom = Ho(f.marginBottom.x), M.borderTopLeftRadius = M.borderTopRightRadius = y, M.borderBottomLeftRadius = M.borderBottomRightRadius = m;
    } else
      M.marginTop = M.marginBottom = M.borderTopLeftRadius = M.borderTopRightRadius = M.borderBottomLeftRadius = M.borderBottomRightRadius = "";
    const v = l(h);
    v && (v.style.height = f.settled ? "" : Ho(Math.max(0, f.height.x)), v.style.marginBottom = f.settled || f.height.x >= 0 ? "" : Ho(f.height.x));
  }, r = xl((h) => {
    const { k: f, c: M } = t(), w = n(), v = /* @__PURE__ */ new Set();
    let y = !1;
    for (const m of w) {
      const S = a.get(m);
      if (!S) continue;
      const k = [S.height, S.marginTop, S.marginBottom, S.top, S.bottom], g = k.map((x) => x.x), b = Zr(S.height, f, M, h), R = [S.marginTop, S.marginBottom, S.top, S.bottom].map((x) => Zr(x, f, M, h)).some(Boolean), d = !b && S.height.to > 0 && !S.settled;
      d && (S.settled = !0), u(m, S), (d || k.some((x, T) => x.x !== g[T])) && v.add(m), y ||= b || R;
    }
    return cn(w, v, s), y;
  }), i = (h) => {
    const f = n(), M = f.map((y) => y.hasAttribute("data-open")), w = /* @__PURE__ */ new Set();
    let v = !1;
    f.forEach((y, m) => {
      const S = m > 0 && M[m - 1], k = m < f.length - 1 && M[m + 1], g = {
        marginTop: M[m] ? Hr : m === 0 || S ? 0 : -1,
        marginBottom: M[m] ? Hr : 0,
        top: M[m] || m === 0 || S ? qr : 0,
        bottom: M[m] || m === f.length - 1 || k ? qr : 0
      }, b = l(y);
      let R = a.get(y);
      if (!R) {
        R = { height: ws(0), settled: M[m], open: M[m], marginTop: ws(g.marginTop), marginBottom: ws(g.marginBottom), top: ws(g.top), bottom: ws(g.bottom) }, a.set(y, R);
        return;
      }
      M[m] && !R.open && !h && !o.matches && pl(y), R.open = M[m], R.marginTop.to = g.marginTop, R.marginBottom.to = g.marginBottom, R.top.to = g.top, R.bottom.to = g.bottom, M[m] ? R.settled || (R.height.to = b?.firstElementChild?.offsetHeight ?? 0) : (R.settled && (R.height.x = b?.offsetHeight ?? 0, R.height.v = 0, R.settled = !1), R.height.to = 0);
      const d = [R.height, R.marginTop, R.marginBottom, R.top, R.bottom], x = h || o.matches;
      if (x) {
        for (const A of d)
          A.x = A.to, A.v = 0;
        M[m] && (R.settled = !0);
      }
      const T = d.some((A) => A.x !== A.to || A.v !== 0);
      u(y, R), (T || x) && w.add(y), v ||= T;
    }), cn(f, w, s), v && r.run();
  };
  i(!0);
  const c = new MutationObserver((h) => {
    h.some((f) => f.type === "attributes" || [...f.addedNodes, ...f.removedNodes].some((M) => M instanceof HTMLElement && (M.hasAttribute("data-glass-accordion-item") || M.hasAttribute("data-glass-accordion-panel")))) && i(!1);
  });
  return c.observe(e, { subtree: !0, childList: !0, attributes: !0, attributeFilter: ["data-open"] }), () => {
    c.disconnect(), r.stop();
  };
}
const qd = ["role"], Vd = {
  key: 0,
  "aria-hidden": "true",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "1.5",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  class: "pointer-events-none size-7 shrink-0"
}, Yd = {
  key: 1,
  "aria-hidden": "true",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  class: "pointer-events-none mt-1 size-4 shrink-0 opacity-60 transition-transform duration-200 group-aria-expanded/trigger:rotate-180 motion-reduce:transition-none"
}, Kd = { key: 0 }, jd = {
  key: 0,
  class: "absolute top-0 right-0 flex flex-col gap-2"
}, Zd = ["data-shown"], Qd = ["data-shown"], Yg = /* @__PURE__ */ qt({
  __name: "GlassAccordion",
  props: /* @__PURE__ */ ro({
    items: {},
    multiple: { type: Boolean },
    variant: { default: "pills" },
    bounce: { type: Boolean, default: !0 },
    tint: { default: Td },
    blur: { default: Ed },
    optics: {},
    tempo: {}
  }, {
    modelValue: { default: () => [] },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, a = bo(e, "modelValue"), s = Kt(), o = Kt(), n = Kt([]), l = xr(() => t.tempo), u = Pe(() => l() === "quick"), r = cc(), i = Pe(() => t.variant === "tiles"), c = Pe(() => ({
      ...Rd,
      ...t.optics,
      dark: {
        ...Cd,
        tint: t.tint,
        ...t.optics?.borderColor ? { borderColor: t.optics.borderColor } : null,
        ...t.optics?.borderAlpha !== void 0 ? { borderAlpha: t.optics.borderAlpha } : null,
        ...t.optics?.dark
      }
    })), h = Pe(() => ({
      "--glass-accordion-tint": Math.min(1, Math.max(0, t.tint)) * 100 + "%",
      "--glass-accordion-blur": Math.max(0, t.blur) + "px"
    }));
    mt([s, o, i], ([v, y, m], S, k) => {
      const g = m ? y : v?.querySelector("[data-accordion-root]");
      if (!g) return;
      k(m ? Hd(g, () => u.value ? { k: Fn.stiffness, c: t.bounce ? Fn.bounce : Fn.flat } : { k: Sd, c: t.bounce ? _r.bounce : _r.flat }) : _d(g, (R) => {
        n.value = R;
      }, () => u.value));
    }, { flush: "post" });
    function f(v) {
      let y = n.value.findIndex((m) => a.value.includes(m.value));
      if (y !== -1) {
        do
          y += v;
        while (n.value[y]?.disabled);
        return n.value[y];
      }
    }
    function M(v) {
      const y = f(v);
      y && r.setValue([y.value]);
    }
    function w(v) {
      i.value || !a.value.length || v?.defaultPrevented || r.closeAll() && v?.preventDefault();
    }
    return (v, y) => (L(), V("div", {
      ref_key: "root",
      ref: s,
      class: "w-full min-w-0 max-w-lg [overflow-wrap:anywhere]"
    }, [
      He(U(uc), {
        modelValue: a.value,
        "onUpdate:modelValue": y[1] || (y[1] = (m) => a.value = m),
        controller: U(r),
        multiple: e.multiple,
        "data-accordion-root": "",
        "data-glass-accordion": i.value ? void 0 : "",
        class: Oe(i.value ? "flex w-full flex-col" : "@container relative isolate w-full"),
        onKeydown: qi(w, ["esc"])
      }, {
        default: Ee(() => [
          W("div", {
            ref_key: "itemList",
            ref: o,
            role: i.value ? void 0 : "list",
            class: Oe(i.value ? "contents" : "flex flex-col items-start gap-3")
          }, [
            (L(!0), V(Yt, null, va(e.items, (m) => (L(), Ze(U(dc), {
              key: m.value,
              value: m.value,
              disabled: m.disabled,
              role: i.value ? void 0 : "listitem",
              "data-glass-host": "",
              "data-glass-accordion-item": i.value ? "" : m.value,
              class: Oe(i.value ? [U(Fd), U(Pd)] : [U(Bd), U(zd)]),
              style: lt(h.value)
            }, {
              default: Ee(() => [
                He(So, {
                  material: "clear",
                  tint: e.tint,
                  blur: e.blur,
                  swell: !1,
                  slack: i.value ? U(Ad) : U(Ld),
                  except: i.value ? U(sr) : U(nr),
                  optics: c.value
                }, null, 8, ["tint", "blur", "slack", "except", "optics"]),
                y[4] || (y[4] = W("span", {
                  "aria-hidden": "true",
                  class: "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_1px_2px_rgb(0_0_0/0.05)]",
                  style: { zIndex: -2 }
                }, null, -1)),
                W("div", {
                  "data-glass-accordion-clip": "",
                  class: Oe(i.value ? "contents" : "relative size-full overflow-hidden rounded-[inherit]")
                }, [
                  He(U(hc), {
                    "data-glass-accordion-heading": i.value ? void 0 : "",
                    class: Oe(i.value ? "flex" : U(Id))
                  }, {
                    default: Ee(() => [
                      He(U(fc), {
                        class: Oe(["glass-native", i.value ? "group/trigger flex flex-1 cursor-pointer items-start justify-between gap-4 rounded-lg py-2.5 text-left text-base font-semibold outline-none hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] data-[disabled]:cursor-not-allowed data-[disabled]:no-underline data-[disabled]:opacity-40" : u.value ? U(Dd) : U(Od)])
                      }, {
                        default: Ee(() => [
                          i.value ? at("", !0) : (L(), V("svg", Vd, [...y[2] || (y[2] = [
                            W("circle", {
                              cx: "12",
                              cy: "12",
                              r: "10"
                            }, null, -1),
                            W("path", { d: "M8 12h8M12 8v8" }, null, -1)
                          ])])),
                          da(" " + We(m.title) + " ", 1),
                          i.value ? (L(), V("svg", Yd, [...y[3] || (y[3] = [
                            W("path", { d: "m6 9 6 6 6-6" }, null, -1)
                          ])])) : at("", !0)
                        ]),
                        _: 2
                      }, 1032, ["class"])
                    ]),
                    _: 2
                  }, 1032, ["data-glass-accordion-heading", "class"]),
                  He(U(pc), {
                    "data-glass-accordion-panel": "",
                    tabindex: i.value ? void 0 : -1,
                    class: Oe(i.value ? ["group/panel overflow-hidden transition-[visibility] data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none", u.value ? "duration-400" : "duration-700"] : u.value ? U(Ud) : U(Nd))
                  }, {
                    default: Ee(() => [
                      W("div", {
                        class: Oe(i.value ? ["pb-2.5 text-base leading-relaxed text-current/70", U($d)] : u.value ? U(Gd) : U(Wd))
                      }, [
                        i.value ? at("", !0) : (L(), V("strong", Kd, We(m.title), 1)),
                        Nt(v.$slots, m.value, {}, () => [
                          da(We(m.content), 1)
                        ])
                      ], 2)
                    ]),
                    _: 2
                  }, 1032, ["tabindex", "class"])
                ], 2)
              ]),
              _: 2
            }, 1032, ["value", "disabled", "role", "data-glass-accordion-item", "class", "style"]))), 128))
          ], 10, qd),
          i.value ? at("", !0) : (L(), V("div", jd, [
            (L(), V(Yt, null, va([{ label: "上一项", icon: "↑", offset: -1 }, { label: "下一项", icon: "↓", offset: 1 }], (m) => W("span", {
              key: m.label,
              "data-shown": a.value.length ? "" : void 0,
              class: Oe(U(Vr))
            }, [
              He(as, {
                "data-glass-accordion-control": "",
                class: "w-9 px-0",
                size: "sm",
                "aria-label": m.label,
                inert: !a.value.length,
                disabled: !f(m.offset),
                onClick: (S) => M(m.offset)
              }, {
                default: Ee(() => [
                  da(We(m.icon), 1)
                ]),
                _: 2
              }, 1032, ["aria-label", "inert", "disabled", "onClick"])
            ], 10, Zd)), 64)),
            W("span", {
              "data-shown": a.value.length ? "" : void 0,
              class: Oe(U(Vr))
            }, [
              He(as, {
                "data-glass-accordion-control": "",
                class: "w-9 px-0",
                size: "sm",
                "aria-label": "关闭",
                inert: !a.value.length,
                onClick: y[0] || (y[0] = (m) => w())
              }, {
                default: Ee(() => [...y[5] || (y[5] = [
                  da("×", -1)
                ])]),
                _: 1
              }, 8, ["inert"])
            ], 10, Qd)
          ]))
        ]),
        _: 3
      }, 8, ["modelValue", "controller", "multiple", "data-glass-accordion", "class"])
    ], 512));
  }
}), Eo = Math.PI * 2, { sin: po, cos: Io, sqrt: Pn } = Math, Qr = [0.72, 0.94, 0.82, 0.96, 0.52], tn = /* @__PURE__ */ new Set();
let us = 0;
const Jr = 1e3 / 60;
let Ts = 0;
function yl(e) {
  us = requestAnimationFrame(yl), !(e + 0.5 < Ts) && (Ts = (e - Ts >= Jr ? e : Ts) + Jr, tn.forEach((t) => t(e)));
}
function ei(e, t) {
  t ? (tn.add(e), us || (us = requestAnimationFrame(yl))) : (tn.delete(e), !tn.size && us && (cancelAnimationFrame(us), us = 0, Ts = 0));
}
function Jd(e, t) {
  const a = t < 28 ? 6 : t < 48 ? 9 : 13, s = a * 2, o = a * s, n = Array.from({ length: a }, (m, S) => {
    const k = (S + 0.5) / a, g = 2 * k - 1;
    return { v: k, y: g, radius: Pn(1 - g * g) };
  }), l = new Float32Array(o * 3), u = new Float32Array(l.length), r = Math.floor(s * 0.8), i = a + 3, c = new Float64Array(9);
  let h = -1, f = 0, M, w, v = 0, y = 1;
  return (m, S, k, g) => {
    const b = (S * 1.55 + 2.4) % 6;
    if (m === "writing" && w === m && y === 1 && b >= h && b < f && e.fillStyle === M) return;
    m === "writing" && (h = b, f = 6, M = e.fillStyle), w && w !== m && (u.set(l.subarray(0, v * 3)), u.fill(0, v * 3), y = 0), w = m, y = g ? 1 : Math.min(1, y + k / 0.45);
    const R = y * y * (3 - 2 * y), d = e.canvas.width / 2;
    e.setTransform(d, 0, 0, d, d, d), e.clearRect(-1, -1, 2, 2), e.lineWidth = 0.018;
    const x = 0.35 + 0.28 * po(S * 0.85), T = Io(x), A = po(x), O = S * 2.3 - Math.PI / 2, F = m === "idle" ? 0.5 + 0.5 * po(S * 1.8) : 0, D = m === "planning" ? 0.46 + 0.1 * po(S * 2) : 0;
    if (m === "listening")
      for (let H = 0; H < c.length; H++) {
        const te = (H - 4) / 4;
        c[H] = 0.14 + (0.9 - 0.75 * te * te) * (0.58 + 0.42 * po(S * 5 + H * 2.3));
      }
    let Z = 0;
    const oe = m === "idle" ? s * 2 + 1 : m === "listening" ? 9 * a : m === "planning" ? s * 3 : m === "solving" ? i : m === "writing" ? r * Qr.length : m === "working" ? a * 3 : o;
    v = R < 1 ? o : oe;
    for (let H = 0; H < v; H++) {
      const te = H % s / s, le = n[Math.floor(H / s)], q = le.v, I = Eo * te;
      let we = I + S * 0.68, { y: me, radius: se } = le, ge = 1, ht = !1, Te = 1;
      switch (m) {
        case "idle": {
          ht = !0, we = 0;
          const Re = H * Math.PI / s, qe = H === 0 ? 0 : 0.62 + 0.25 * F;
          se = qe * Io(Re), me = qe * po(Re), ge = H === 0 ? 1 : 0.8 - 0.4 * F, Te = H === 0 ? 2 + F : 1;
          break;
        }
        case "listening": {
          ht = !0;
          const Re = H % 9, qe = (Re - 4) / 4;
          we = 0, se = qe, me = (Math.floor(H / 9) % a * 2 / (a - 1) - 1) * c[Re], Te = 1.35;
          break;
        }
        case "thinking":
          te === 0 && (Z = q * 2 + 0.4 * po(S + q * Eo)), we += Z, me += 0.24 * se * po(we * 2 + S * 1.6 + q * 3), ge = 0.72 + 0.28 * Io(we + q * 4);
          break;
        case "planning": {
          ht = !0, we = 0;
          const Re = Math.floor(H / s) % 3, qe = 1 - 4 * Math.abs(te - 0.5);
          se = qe, me = (Re - 1) * D + (te < 0.5 ? -0.36 : 0.36) * (1 - Math.abs(qe)), ge = 0.7 + 0.3 * Io(S * 3 - Re * 2), Te = 1.36;
          break;
        }
        case "searching": {
          ht = !0, we = 0;
          const Re = I + Math.floor(H / s) % 2 * Math.PI / s, qe = q + 0.5 / a, Ct = ((O - Re) % Eo + Eo) % Eo;
          if (se = qe * Io(Re), me = qe * po(Re), ge = (qe > 0.99 ? 0.58 : 0.1) + 0.77 * Math.exp(-Ct * 1.55), H < a)
            se = Io(O) * H / a, me = po(O) * H / a, ge = 1;
          else if (H % s === 0 && Math.floor(H / s) % 2 === 1) {
            const Je = H / s * 2.4;
            se = qe * Io(Je), me = qe * po(Je);
            const fe = ((O - Je) % Eo + Eo) % Eo;
            ge = 0.28 + 0.72 * Math.exp(-fe), Te = 1.8;
          }
          break;
        }
        case "connecting":
          we = Eo * H / o * 2 + S * 1.4 + H % 2 * Math.PI, me = 2 * H / o - 1, se = 0.82 * Pn(1 - me * me), ge = H % 3 === 0 ? 1 : 0.24;
          break;
        case "working": {
          ht = !0;
          const Re = Math.floor(H / 3) % a / (a - 1), qe = H % 3 * Eo / 3 + S * 2.6 - Re * 2.75, Ct = 0.15 + 0.82 * Re;
          we = 0, se = Ct * Io(qe), me = Ct * po(qe), ge = 1 - Re * 0.48, Te = 1.55;
          break;
        }
        case "solving":
          we = H * 2.4 + S * 0.84, me = (H % i + 0.5) * 2 / i - 1, se = Pn(1 - me * me), Te = 1.85;
          break;
        case "writing": {
          ht = !0, we = 0;
          const Re = Math.floor(H / r), qe = H % r / (r - 1), Ct = Qr[Re] ?? 0;
          me = (Math.min(4, Re) - 2) * 0.35, se = (qe * 2 - 1) * 0.93 + me * me * 0.42;
          const Je = b - Re - qe;
          qe <= Ct && Je < 0.12 && (f = Math.min(f, Re + qe + (Je < 0 ? 0 : 0.12))), ge = qe > Ct ? 0 : Je < 0 ? 0.16 : Je < 0.12 ? 1 : 0.72, Te = Je >= 0 && Je < 0.12 ? 1.9 : 1.25;
          break;
        }
      }
      H >= oe && (ge = 0);
      const ze = ht ? se : se * Io(we), Ge = ht ? 0 : se * po(we), Qe = H * 3, ot = ht ? 1 : (Ge * T + me * A + 1) / 2, Wt = l[Qe] = u[Qe] * (1 - R) + ze * 0.86 * R, Me = l[Qe + 1] = u[Qe + 1] * (1 - R) + (ht ? me : me * T - Ge * A) * 0.86 * R, et = l[Qe + 2] = u[Qe + 2] * (1 - R) + (0.26 + 0.74 * ot) * ge * R;
      if (!(et < 0.01)) {
        if (m === "solving" && H < i) {
          e.globalAlpha = et * 0.5 * R, e.beginPath();
          for (let Re = 0; Re < Qe; Re += 3) {
            const qe = Wt - l[Re], Ct = Me - l[Re + 1];
            qe * qe + Ct * Ct > 0.84 * 0.84 || (e.moveTo(l[Re], l[Re + 1]), e.lineTo(Wt, Me));
          }
          e.stroke();
        }
        e.globalAlpha = Math.min(1, et), e.beginPath(), e.arc(Wt, Me, (0.245 + 0.21 * et) * Te / a, 0, Eo), e.fill();
      }
    }
  };
}
const eh = ["data-glass-host"], th = {
  key: 2,
  class: "glass-thinking-sr"
}, ah = /* @__PURE__ */ qt({
  __name: "GlassThinkingOrbs",
  props: {
    state: { default: "thinking" },
    size: { default: 40 },
    color: {},
    speed: { default: 1 },
    label: {},
    tint: {},
    live: { type: Boolean },
    shimmer: { type: Boolean, default: !0 },
    paused: { type: Boolean }
  },
  setup(e) {
    const t = e, a = Dt(), s = Dt(), o = Pe(() => Math.max(12, Math.min(256, t.size)));
    let n, l, u, r;
    const i = Dt(!0);
    let c = 0, h = 0, f = !1;
    function M(y) {
      const m = Math.max(0, Math.min(0.08, (y - h) / 1e3));
      if (h = y, c += m * t.speed, r?.(t.state, c, m, !1), t.shimmer && s.value) {
        const S = Math.min(1, c % 2.2 / 1.7160000000000002);
        (S < 1 || f) && (s.value.style.backgroundPositionX = (100 * (1 - S)).toFixed(2) + "%"), f = S < 1;
      }
    }
    function w() {
      const y = t.paused || t.speed <= 0 || !!u?.matches, m = i.value && !document.hidden && !!r;
      if (ei(M, m && !y), !m) return;
      const S = a.value, k = S?.getContext("2d");
      S && k && (k.fillStyle = k.strokeStyle = getComputedStyle(S).color), h = performance.now(), y && r?.(t.state, c, 0, !0);
    }
    function v() {
      const y = a.value, m = y?.getContext("2d");
      !y || !m || (y.width = y.height = Math.round(o.value * Math.min(3, Math.max(2, window.devicePixelRatio))), r = Jd(m, o.value), w());
    }
    return io(() => {
      l = new MutationObserver(w), l.observe(document.documentElement, { attributes: !0, attributeFilter: ["class", "data-theme"] }), l.observe(a.value.parentElement, { attributes: !0, attributeFilter: ["data-glass-tone"] }), u = matchMedia("(prefers-reduced-motion: reduce)"), u.addEventListener("change", w), document.addEventListener("visibilitychange", w), typeof IntersectionObserver < "u" && (n = new IntersectionObserver(([y]) => {
        i.value = y.isIntersecting, w();
      }), n.observe(a.value)), v();
    }), mt(o, v), mt(() => [t.state, t.color, t.speed, t.paused, t.label], w, { flush: "post" }), $o(() => {
      n?.disconnect(), l?.disconnect(), u?.removeEventListener("change", w), document.removeEventListener("visibilitychange", w), ei(M, !1);
    }), (y, m) => (L(), V("span", {
      class: Oe(["glass-thinking-orbs", e.label && "glass-native glass-thinking-pill rounded-full border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900"]),
      "data-glass-host": e.label ? "" : void 0,
      role: "status",
      "aria-atomic": "true"
    }, [
      e.label ? (L(), Ze(So, {
        key: 0,
        material: "clear",
        tint: e.tint,
        live: e.live
      }, null, 8, ["tint", "live"])) : at("", !0),
      W("canvas", {
        ref_key: "canvas",
        ref: a,
        class: "glass-thinking-particles",
        "aria-hidden": "true",
        style: lt({ width: o.value + "px", height: o.value + "px", color: e.color })
      }, null, 4),
      e.label ? (L(), V("span", {
        key: 1,
        ref_key: "text",
        ref: s,
        class: Oe({ "glass-thinking-shimmer": e.shimmer && !e.paused && e.speed > 0 && i.value })
      }, We(e.label), 3)) : (L(), V("span", th, We(e.state), 1))
    ], 10, eh));
  }
}), Uo = (e, t) => {
  const a = e.__vccOpts || e;
  for (const [s, o] of t)
    a[s] = o;
  return a;
}, Kg = /* @__PURE__ */ Uo(ah, [["__scopeId", "data-v-a145ff43"]]), $a = {
  span: 420,
  reach: 1.15,
  in: 360,
  release: 220,
  run: 1100,
  ramp: 140,
  ringIn: 120,
  peek: 0.08,
  tight: 28,
  pull: 0.16,
  falloff: 0.45,
  haze: 16,
  crest: 22,
  trough: 8,
  wake: 14,
  split: 2
}, oh = 120, sh = `#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`, nh = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px
uniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    // (A box of room around what was pressed lets the picture go softly, over its room: light
    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)
    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`, Xs = 0.19;
function rh(e, t, a, s) {
  const o = (u) => u * e * Math.exp(-u / a) + t * Math.exp(-2 * u / a);
  if (e * a / Math.E + t * Math.exp(-96 / a) < Xs) return 0;
  if (o(s) >= Xs) return s;
  let n = Math.min(a, s);
  if (o(n) < Xs) return n;
  let l = s;
  for (let u = 0; u < 24; u++) {
    const r = (n + l) / 2;
    o(r) >= Xs ? n = r : l = r;
  }
  return l;
}
let rs, Es = null;
function Ml() {
  if (rs !== void 0) return rs;
  rs = null;
  const e = document.createElement("canvas"), t = e.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1, depth: !1, stencil: !1 }), a = document.createElement("canvas"), s = a.getContext("2d");
  if (!t || !s) return null;
  const o = (c, h) => {
    const f = t.createShader(c);
    return f ? (t.shaderSource(f, h), t.compileShader(f), f) : null;
  }, n = o(t.VERTEX_SHADER, sh), l = o(t.FRAGMENT_SHADER, nh), u = t.createProgram();
  if (!n || !l || !u) return null;
  if (t.attachShader(u, n), t.attachShader(u, l), t.linkProgram(u), !t.getProgramParameter(u, t.LINK_STATUS)) {
    for (const c of [n, l]) t.getShaderParameter(c, t.COMPILE_STATUS) || console.warn("[liquid-glass] gather shader failed to compile", t.getShaderInfoLog(c));
    return null;
  }
  t.useProgram(u), t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), t.STATIC_DRAW);
  const r = t.getAttribLocation(u, "aPos");
  t.enableVertexAttribArray(r), t.vertexAttribPointer(r, 2, t.FLOAT, !1, 0, 0), t.uniform1i(t.getUniformLocation(u, "uPage"), 0);
  const i = {};
  for (const c of ["uRes", "uDpr", "uO", "uSpan", "uReach", "uScale", "uGather", "uHaze", "uFront", "uWidth", "uRing", "uLean", "uWave", "uSplit", "uKeep", "uKeepR", "uKeepSoft"]) i[c] = t.getUniformLocation(u, c);
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.setAttribute("data-glass-gather", ""), e.style.cssText = "position:fixed;z-index:2147482999;pointer-events:none;margin:0", e.addEventListener("webglcontextlost", () => {
    ds?.end(), Es = null, rs = null;
  }), rs = { canvas: e, gl: t, at: i, tex: null, tw: 0, th: 0, picture: a, ctx: s }, rs;
}
let ds = null;
const wr = (e, t) => Math.min(2, devicePixelRatio || 1, Math.sqrt(15e5 / (e * t)));
function ih(e) {
  e.tex && e.gl.deleteTexture(e.tex), e.tex = null, e.tw = e.th = 0, e.canvas.width = e.canvas.height = 1, e.picture.width = e.picture.height = 0;
}
const $n = (e) => e * e * (3 - 2 * e);
function kl(e, t, a, s, o) {
  if (!Sl()) return null;
  const n = ko(), l = Ml();
  if (!n || !l) return null;
  const { canvas: u, gl: r, at: i, picture: c, ctx: h } = l, f = Math.max(120, t.span ?? $a.span), M = f * $a.reach, w = Math.max(0, Math.floor(e.x - M)), v = Math.max(0, Math.ceil(t.above ?? 0), Math.floor(e.y - M)), y = Math.min(innerWidth, Math.ceil(e.x + M)), m = Math.min(innerHeight, Math.ceil(e.y + M)), S = y - w, k = m - v;
  if (S < 8 || k < 8) return null;
  const g = wr(S, k), b = ds?.gather ?? 0;
  ds?.end();
  const R = (Me) => Me.hasAttribute("data-glass-skip") || !!t.skip?.(Me), d = [w, v, S, k, g, scrollX, scrollY].join(","), x = !!s && Es?.key === d && Es.keep === t.keep;
  Es = null;
  let T = !1;
  const A = () => {
    T = !1, c.width !== F && (c.width = F), c.height !== D && (c.height = D), h.setTransform(g, 0, 0, g, 0, 0), h.fillStyle = Yo(document.body), h.fillRect(0, 0, S, k), Po(h, document.body, { origin: { left: w, top: v }, region: { left: w, top: v, right: y, bottom: m }, skip: R, onStale: (() => {
      T = !0;
    }) }), r.texSubImage2D(r.TEXTURE_2D, 0, 0, 0, r.RGBA, r.UNSIGNED_BYTE, c), r.generateMipmap(r.TEXTURE_2D);
  }, O = () => document.getAnimations().some((Me) => {
    if (Me.playState !== "running") return !1;
    const et = Me.effect?.target;
    if (!et) return !1;
    for (let qe = et; qe; qe = qe.parentElement) if (R(qe)) return !1;
    const Re = et.getBoundingClientRect();
    return Re.width > 0 && Re.height > 0 && Re.right > w && Re.left < y && Re.bottom > v && Re.top < m;
  }), F = Math.max(1, Math.round(S * g)), D = Math.max(1, Math.round(k * g));
  u.width !== F && (u.width = F), u.height !== D && (u.height = D), u.style.left = `${w}px`, u.style.top = `${v}px`, u.style.width = `${S}px`, u.style.height = `${k}px`, r.viewport(0, 0, u.width, u.height), r.activeTexture(r.TEXTURE0), !l.tex || l.tw !== F || l.th !== D ? (l.tex && r.deleteTexture(l.tex), l.tex = r.createTexture(), r.bindTexture(r.TEXTURE_2D, l.tex), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR_MIPMAP_LINEAR), r.texStorage2D(r.TEXTURE_2D, Math.floor(Math.log2(Math.max(F, D))) + 1, r.RGBA8, F, D), l.tw = F, l.th = D) : r.bindTexture(r.TEXTURE_2D, l.tex), x || A();
  let Z = performance.now();
  const oe = j(f / 600, 0.25, 1), H = 0.5 * M / Math.sqrt($a.tight);
  r.uniform2f(i.uRes, S, k), r.uniform1f(i.uDpr, g), r.uniform2f(i.uO, e.x - w, e.y - v), r.uniform1f(i.uSpan, f), r.uniform1f(i.uReach, M), r.uniform1f(i.uScale, oe), r.uniform1f(i.uWidth, H);
  const te = $a.pull, le = $a.falloff * f, q = (t.haze ?? $a.haze) * oe;
  r.uniform2f(i.uLean, te, $a.falloff), r.uniform4f(i.uWave, t.haze ?? $a.haze, $a.crest, $a.trough, $a.wake), r.uniform1f(i.uSplit, $a.split);
  const I = t.keep && parseFloat(getComputedStyle(t.keep).borderTopLeftRadius) || 0, we = Math.max(0, t.soft ?? 0);
  let me = "";
  const se = () => {
    const Me = t.keep?.getBoundingClientRect(), et = Me ? `${Me.left},${Me.top},${Me.width},${Me.height}` : "";
    if (!Me || et === me) return;
    me = et, r.uniform4f(i.uKeep, Me.left + Me.width / 2 - w, Me.top + Me.height / 2 - v, Me.width / 2, Me.height / 2), r.uniform1f(i.uKeepR, Math.min(Me.width / 2, Me.height / 2, I));
    const Re = t.keep instanceof HTMLElement && t.keep.offsetWidth ? Me.width / t.keep.offsetWidth : 1;
    r.uniform1f(i.uKeepSoft, we * Re);
  };
  r.uniform4f(i.uKeep, 0, 0, 0, 0), r.uniform1f(i.uKeepR, 0), r.uniform1f(i.uKeepSoft, 0), se();
  const ge = performance.now();
  let ht = !1, Te = () => {
  };
  const ze = () => {
    ht || (ht = !0, Te(), removeEventListener("scroll", Ge, { capture: !0 }), removeEventListener("resize", ze), u.remove(), ds === Qe && (ds = null, Es || ih(l)));
  }, Ge = () => {
    s?.() || ze();
  }, Qe = { end: ze, gather: b };
  ds = Qe;
  let ot = !0;
  const Wt = () => {
    if (ht) return !1;
    const Me = performance.now();
    s?.() || (T ? A() : Me - Z >= oh && (Z = Me, O() && A())), t.keep?.isConnected && !s?.() && se();
    const et = a(Me - ge, b, M);
    if (!et)
      return ze(), !1;
    Qe.gather = et.gather;
    const Re = et.ring > 0 ? M : rh(Math.abs(et.gather) * te, Math.abs(et.haze) * q, le, M);
    if (Re <= 0)
      return ot || (ot = !0, r.clearColor(0, 0, 0, 0), r.clear(r.COLOR_BUFFER_BIT)), !0;
    ot = !1, r.uniform1f(i.uGather, et.gather), r.uniform1f(i.uHaze, et.haze), r.uniform1f(i.uFront, et.front), r.uniform1f(i.uRing, et.ring), r.clearColor(0, 0, 0, 0), r.clear(r.COLOR_BUFFER_BIT);
    const qe = Math.max(0, Math.floor((e.x - w - Re - 1) * g)), Ct = Math.min(u.width, Math.ceil((e.x - w + Re + 1) * g)), Je = Math.max(0, Math.floor((e.y - v - Re - 1) * g)), fe = Math.min(u.height, Math.ceil((e.y - v + Re + 1) * g)), P = Ct - qe < u.width || fe - Je < u.height;
    return P && (r.enable(r.SCISSOR_TEST), r.scissor(qe, u.height - fe, Math.max(0, Ct - qe), Math.max(0, fe - Je))), r.drawArrays(r.TRIANGLES, 0, 3), P && r.disable(r.SCISSOR_TEST), !0;
  };
  return addEventListener("scroll", Ge, { capture: !0, passive: !0 }), addEventListener("resize", ze), r.clearColor(0, 0, 0, 0), r.clear(r.COLOR_BUFFER_BIT), document.body.appendChild(u), Te = n.drive(Wt), { end: ze, canvas: u };
}
function Sl() {
  return typeof window > "u" || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches ? !1 : !!ko() && !!Ml();
}
function lh(e, t = {}) {
  let a = 1;
  const s = kl(e, t, (o, n, l) => {
    if (o < $a.in) {
      const f = o / $a.in;
      return a = n + (1 - n) * $n(f) * f, { gather: a, haze: a, front: 0, ring: 0 };
    }
    const u = o - $a.in, r = j(u / $a.run);
    if (r >= 1) return null;
    const i = a * Math.max(0, 1 - u / $a.release) ** 2, c = ($a.peek + (1 - $a.peek) * (1 - (1 - r) ** 2.4)) * l, h = (1 - r) ** 1.2 * $n(j(u / $a.ramp)) * $n(j(u / $a.ringIn));
    return { gather: i, haze: i, front: c, ring: h };
  });
  return s && s.end;
}
const ti = 2;
function ch(e, t = {}) {
  let a = 0, s = 0, o = 0, n = 0, l = !1;
  const u = kl(
    e,
    t,
    (r, i, c) => ({ gather: a, haze: s, front: o * c, ring: n }),
    () => l
  );
  return u && {
    lean: (r, i = r) => {
      a = j(r, 0, ti), s = j(i);
    },
    ripple: (r, i) => {
      o = j(r), n = j(i, 0, ti);
    },
    still: () => {
      l = !0;
    },
    end: u.end,
    canvas: u.canvas
  };
}
const Bs = {
  colorful: {
    colors: [
      [255, 201, 21],
      [126, 196, 255],
      [180, 40, 230],
      [235, 100, 160],
      [255, 176, 122],
      [154, 160, 255],
      [127, 217, 238]
    ],
    ahead: [255, 122, 182],
    behind: [90, 190, 255]
  },
  green: {
    colors: [
      [53, 186, 0],
      [140, 235, 90],
      [0, 196, 110],
      [190, 250, 130],
      [40, 160, 60],
      [110, 225, 160],
      [90, 210, 40]
    ],
    ahead: [196, 255, 120],
    behind: [0, 150, 70]
  },
  ocean: {
    colors: [
      [40, 120, 255],
      [90, 200, 255],
      [20, 80, 200],
      [120, 230, 240],
      [60, 150, 255],
      [150, 180, 255],
      [0, 180, 220]
    ],
    ahead: [150, 230, 255],
    behind: [30, 70, 220]
  },
  sunset: {
    colors: [
      [255, 140, 60],
      [255, 90, 120],
      [255, 200, 80],
      [240, 70, 90],
      [255, 170, 120],
      [220, 90, 200],
      [255, 120, 80]
    ],
    ahead: [255, 220, 120],
    behind: [200, 60, 160]
  },
  mono: {
    colors: [
      [240, 240, 245],
      [200, 205, 215],
      [255, 255, 255],
      [170, 175, 190],
      [225, 228, 235],
      [190, 195, 205],
      [245, 245, 250]
    ],
    ahead: [255, 255, 255],
    behind: [160, 165, 180]
  }
}, Tl = {
  colorful: {
    colors: [
      [255, 186, 0],
      [70, 160, 255],
      [180, 40, 230],
      [235, 90, 150],
      [255, 140, 80],
      [120, 110, 255],
      [40, 190, 220]
    ],
    ahead: [235, 90, 150],
    behind: [70, 160, 255]
  },
  green: {
    colors: [
      [53, 186, 0],
      [40, 160, 60],
      [0, 196, 110],
      [90, 210, 40],
      [0, 150, 70],
      [60, 200, 120],
      [70, 180, 20]
    ],
    ahead: [53, 186, 0],
    behind: [0, 150, 70]
  },
  ocean: {
    colors: [
      [40, 120, 255],
      [20, 80, 200],
      [60, 150, 255],
      [0, 140, 220],
      [30, 70, 220],
      [90, 130, 255],
      [0, 160, 230]
    ],
    ahead: [60, 150, 255],
    behind: [30, 70, 220]
  },
  sunset: {
    colors: [
      [255, 140, 60],
      [255, 90, 120],
      [240, 150, 40],
      [240, 70, 90],
      [255, 120, 80],
      [220, 90, 200],
      [235, 100, 60]
    ],
    ahead: [255, 140, 60],
    behind: [200, 60, 160]
  },
  mono: {
    colors: [
      [150, 154, 162],
      [120, 124, 134],
      [175, 178, 186],
      [105, 109, 118],
      [140, 144, 152],
      [165, 168, 176],
      [128, 132, 140]
    ],
    ahead: [175, 178, 186],
    behind: [100, 104, 112]
  }
};
function uh(e) {
  for (const t in Bs) if (Bs[t] === e) return Tl[t];
  return e;
}
const is = { colour: 0.6, blur: 0.35, trail: 0.5 };
function dh(e) {
  const t = { ...e };
  return t.strength *= is.colour, t.rimStrength *= is.colour, t.hairlineOpacity *= is.colour, t.gatherGlow *= is.colour, t.blur *= is.blur, t.blurBehind *= is.trail, (e.palette === Bs.mono || e.palette === Tl.mono) && (t.hairlineOpacity = 0), t.palette = uh(e.palette), t;
}
function hh(e) {
  const t = {
    type: e,
    anticipation: 0.5,
    travel: 2.28,
    launchGap: 0,
    linger: -0.35,
    rimFade: 3.03,
    returnSpeed: 1.45,
    pull: 24,
    inhale: 56,
    gatherGlow: 0.33,
    gatherDots: 1,
    amplitude: 34,
    lensWidth: 150,
    aberration: 0.78,
    swell: 22,
    blur: 18,
    blurAhead: 90,
    blurBehind: 240,
    lead: 130,
    tail: 300,
    strength: 0.92,
    rimWidth: 14,
    rimUnevenness: 1,
    rimStrength: 0.82,
    rimSoftness: 343,
    cornerRadius: 62,
    rimPulse: 0.6,
    hairlineWidth: 1.5,
    hairlineOpacity: 0.9,
    hairlineWhite: 0.95,
    hairlineLinger: 0.47,
    hairlineFade: 3,
    orientation: 0.5,
    particleCount: 64,
    particleSize: 1.8,
    particleReach: 150,
    particleFlight: 30,
    particleGap: 24,
    particleLife: 2.19,
    particleSpread: 1,
    palette: Bs.colorful
  };
  return e !== "center" ? t : {
    ...t,
    anticipation: 0.25,
    travel: 3.43,
    rimFade: 2.51,
    hairlineLinger: 0.96,
    strength: 0.6,
    rimStrength: 0.6,
    aberration: 0,
    gatherGlow: 0,
    gatherDots: 0,
    particleCount: 89,
    particleLife: 3.93,
    particleSpread: 0.64,
    palette: Bs.green,
    cornerRadius: 48,
    pull: 14.4,
    inhale: 33.6,
    amplitude: 20.4,
    lensWidth: 90,
    swell: 13.2,
    blur: 10.8,
    blurAhead: 54,
    blurBehind: 144,
    lead: 78,
    tail: 180,
    rimSoftness: 205.8,
    particleReach: 90,
    particleFlight: 18,
    particleGap: 11
  };
}
function El(e) {
  return e.anticipation + Math.max(e.travel * 0.6, e.linger + e.rimFade, e.linger + e.hairlineLinger + e.hairlineFade, e.particleLife);
}
function yr(e, t, a, s) {
  const o = (n, l, u) => {
    const r = 1 - n;
    return 3 * r * r * n * l + 3 * r * n * n * u + n * n * n;
  };
  return (n) => {
    if (n <= 0) return 0;
    if (n >= 1) return 1;
    let l = 0, u = 1;
    for (let r = 0; r < 24; r++) {
      const i = (l + u) / 2;
      o(i, e, a) < n ? l = i : u = i;
    }
    return o((l + u) / 2, t, s);
  };
}
const Rl = yr(0.22, 1, 0.36, 1);
let ys = [0.22, 1, 0.36, 1], ai = Rl;
function fh(e) {
  const t = e.easeX1 ?? 0.22, a = e.easeY1 ?? 1, s = e.easeX2 ?? 0.36, o = e.easeY2 ?? 1;
  return t === 0.22 && a === 1 && s === 0.36 && o === 1 ? Rl : ((t !== ys[0] || a !== ys[1] || s !== ys[2] || o !== ys[3]) && (ys = [t, a, s, o], ai = yr(Math.min(Math.max(t, 0), 1), a, Math.min(Math.max(s, 0), 1), o)), ai);
}
const oi = yr(0.42, 0, 0.58, 1), oo = (e, t, a) => {
  const s = Math.min(Math.max((a - e) / (t - e), 0), 1);
  return s * s * (3 - 2 * s);
};
function Cl() {
  return {
    ox: 0,
    oy: 0,
    tilt: 0,
    spine: 0,
    radius: 0,
    moved: 0,
    squash: 1,
    time: 0,
    energy: 0,
    swell: 0,
    width: 0,
    height: 0,
    gravity: 0,
    glow: 0,
    clearRadius: 0,
    hairClearRadius: 0,
    rim: 0,
    sparkle: 0,
    flying: 0,
    launched: !1,
    hasCleared: !1,
    ring: !1,
    sideways: !1,
    hold: 0
  };
}
const un = 60, ph = 1.4, mh = 0.22, gh = 0.5, vh = 100, bh = 0.45, xh = 0.2, wh = 0.55;
function yh(e, t, a, s, o, n, l) {
  const u = El(o), r = Math.min(Math.max(e, 0), 1) * u, i = r - o.anticipation, c = oo(0, Math.max(o.anticipation, 1e-3), r), h = Math.min(Math.max(i / o.travel, 0), 1), f = fh(o)(h), M = o.type === "center", w = o.type === "horizontal", v = M ? 1 : ph, y = t.x + t.w / 2, m = t.y + t.h / 2, S = Math.min(t.w, t.h) / 2, k = w ? t.h : t.w, g = M ? 0 : Math.max(0, k / 2 - S), b = w ? Math.PI / 2 : 0, R = Math.cos(b), d = Math.sin(b);
  let x = 0;
  const T = x * k / 2 * o.orientation, A = x * o.orientation * bh, O = b + A, F = oo(0, 0.45, f), D = Math.cos(O), Z = Math.sin(O);
  let oe = 0;
  for (let ht = 0; ht < 4; ht++) {
    const Te = (ht & 1 ? a : 0) - y - T * R, ze = (ht & 2 ? s : 0) - m - T * d;
    oe = Math.max(oe, Math.hypot((D * Te + Z * ze) * v, -Z * Te + D * ze));
  }
  const H = oe + (o.swell + un) * v, te = 1 - oo(xh, wh, h), le = S + Math.max(o.launchGap, 0), q = i < 0 ? le + o.inhale * (1 - c) : le + (H + vh - le) * f, I = Math.min(gh * Math.max(o.gatherGlow, 0), 1), we = S - o.rimSoftness, me = oe + (o.rimSoftness + o.swell) * v, se = l ?? Cl(), ge = oo(0, 0.1, f);
  return se.ox = y + T * ge * R, se.oy = m + T * ge * d, se.tilt = b + A * ge, se.spine = g * (1 - F), se.radius = q, se.moved = f, se.squash = 1 + (v - 1) * oo(0, 0.5, f), se.time = r, se.energy = oo(0, 0.05, h) * te, se.swell = o.swell * oo(0, 0.3, f), se.width = a, se.height = s, se.gravity = o.pull * c * (1 - oo(0, mh, i)), se.glow = i < 0 ? I * c : (I + (1 - I) * oo(0, 0.07, h)) * te, se.clearRadius = we + (me - we) * oi((i - o.linger) / Math.max(o.rimFade, 0.01)), se.hairClearRadius = we + (me - we) * oi((i - o.linger - o.hairlineLinger) / Math.max(o.hairlineFade, 0.01)), se.rim = o.rimStrength * oo(0, 0.1, h) * (1 - oo(0.9, 1, r / u)), se.sparkle = oo(0, Math.max(o.anticipation, 1e-3) * 0.35, r), se.flying = Math.max(i, 0), se.launched = i > 0, se.hasCleared = q > H, se.ring = M, se.sideways = w, se.hold = M ? S : 0, se;
}
const gs = 7, Mh = new Float32Array(gs * 3), Bn = (e, t, a) => {
  const s = Math.sin(e * t + a) * 43758.5453;
  return s - Math.floor(s);
};
function si(e, t, a, s, o) {
  const n = Math.max(t / 2 - s, 0), l = Math.max(a / 2 - s, 0), u = 4 * (n + l + 0.5 * Math.PI * s), r = Mh;
  for (let i = 0; i < gs; i++) {
    const c = Bn(i, 12.9898, 1.3), h = Bn(i, 78.233, 4.1), f = Bn(i, 39.425, 2.7), M = u * (i + 0.35 * c) / gs + e * (-22 + 44 * h) * (1 + 2 * o), w = u / gs * (0.2 + 0.25 * f), v = (0.25 + 0.3 * o) * Math.sin(e * (1.1 + 1.2 * c) * (1 + o) + i * 2.4);
    r[i * 3] = M, r[i * 3 + 1] = w, r[i * 3 + 2] = (0.2 + 2.6 * h) * (1 + v);
  }
  return r;
}
const kh = 0.22, Sh = 0.3, _s = (e, t, a) => {
  const s = Math.sin(e * 12.9898 + t * 78.233 + a * 37.719) * 43758.5453;
  return s - Math.floor(s);
};
function Th(e) {
  const t = [];
  for (let a = 0; a < Math.round(e.particleCount); a++) {
    const s = a + 1, o = (l) => s * l % 1, n = o(0.5497004779);
    t.push({
      index: s,
      column: (o(0.7548776662) * 2 - 1) * 0.92,
      heading: o(0.7548776662) * 2 * Math.PI,
      pace: 0.35 + 0.72 * Math.sqrt(o(0.8191725134)),
      drift: 15 + 50 * o(0.6710436067),
      sway: 3 + 11 * o(0.4142135624),
      swayRate: 2.5 + 3.5 * o(0.7320508076),
      twinkleRate: 8 + 12 * o(0.2360679775),
      phase: o(0.6180339887) * 2 * Math.PI,
      life: e.particleLife * (0.4 + 0.6 * o(0.6457513111)),
      size: e.particleSize * (0.55 + 0.45 * n * n),
      brightness: 0.3 + 0.7 * o(0.6055512755),
      hop: 0.16 + 0.14 * o(0.1231056256),
      hopOffset: o(0.472135955)
    });
  }
  return t;
}
function Eh(e, t, a, s, o = { x: 0, y: 0, a: 0 }) {
  const n = 0.5 + 0.5 * Math.sin(t.time * e.twinkleRate + e.phase), l = e.brightness * (0.7 + 0.3 * n), u = Math.min(Math.max(s.particleSpread, 0), 1), r = a.x + a.w / 2, i = a.y + a.h / 2;
  if (!t.launched) {
    const k = t.time / e.hop + e.hopOffset, g = Math.floor(k), b = k - g, R = oo(0, 0.25, b) * (1 - oo(0.55, 1, b)), d = 1 - oo(s.anticipation * 0.75, s.anticipation, t.time), x = t.sparkle * R * d * l * s.gatherDots;
    if (t.ring) {
      const se = _s(e.index, g, 1) * 2 * Math.PI, ge = Math.min(a.w, a.h) / 2 + s.particleGap + s.particleFlight, Te = ge + Math.max(s.particleReach - ge, 0) * _s(e.index, g, 2) - s.particleFlight * b * b;
      return o.x = r + Math.cos(se) * Te, o.y = i + Math.sin(se) * Te, o.a = x, o;
    }
    const T = (t.sideways ? a.h : a.w) / 2, A = (t.sideways ? a.w : a.h) / 2, O = (_s(e.index, g, 1) * 2 - 1) * (T + 24), F = s.particleGap + s.particleFlight, D = F + Math.max(s.particleReach - F, 0) * _s(e.index, g, 2), Z = Math.min(a.w, a.h) / 2, oe = A + D, H = Math.min(Math.max(O, -T + Z), T - Z), te = t.sideways ? r + oe : r + O, le = t.sideways ? i + O : i - oe, q = (t.sideways ? r + A : r + H) - te, I = (t.sideways ? i + H : i - A) - le, we = Math.max(Math.hypot(q, I), 1), me = s.particleFlight * b * b;
    return o.x = te + q / we * me, o.y = le + I / we * me, o.a = x, o;
  }
  const h = (1 - oo(e.life * 0.55, e.life, t.flying)) * l, f = e.sway * Math.sin(e.swayRate * t.flying + e.phase) * Math.min(t.flying / 0.25, 1);
  if (t.ring) {
    const k = Math.min(a.w, a.h) / 2, g = k + ((t.radius - k) * e.pace + e.drift * t.flying) * u, b = Math.cos(e.heading), R = Math.sin(e.heading);
    return o.x = t.ox + b * g - R * f, o.y = t.oy + R * g + b * f, o.a = h, o;
  }
  const M = Math.min(a.w, a.h) / 2, w = 1 + kh * t.moved * e.pace * u, v = e.column * (t.sideways ? a.h : a.w) / 2 * w + f, y = (M + (t.radius - M) * e.pace * u) * (1 - Sh * e.column * e.column) + e.drift * t.flying * u, m = Math.cos(t.tilt), S = Math.sin(t.tilt);
  return o.x = t.ox + m * v + S * y, o.y = t.oy + S * v - m * y, o.a = h, o;
}
function zn(e) {
  const t = (r) => {
    const i = r / 255;
    return i <= 0.04045 ? i / 12.92 : Math.pow((i + 0.055) / 1.055, 2.4);
  }, [a, s, o] = [t(e[0]), t(e[1]), t(e[2])], n = Math.cbrt(0.4122214708 * a + 0.5363325363 * s + 0.0514459929 * o), l = Math.cbrt(0.2119034982 * a + 0.6806995451 * s + 0.1073969566 * o), u = Math.cbrt(0.0883024619 * a + 0.2817188376 * s + 0.6299787005 * o);
  return [0.2104542553 * n + 0.793617785 * l - 0.0040720468 * u, 1.9779984951 * n - 2.428592205 * l + 0.4505937099 * u, 0.0259040371 * n + 0.7827717662 * l - 0.808675766 * u];
}
const In = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`, Rh = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`, Ch = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`, Ah = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform int uCarryOld;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform vec3 uLumps[${gs}];
out vec4 outColor;

const float coverZone = ${un.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${gs}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (uCarryOld == 1 ? 1.0 : (1.0 - smoothstep(0.9, 1.0, cover))) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * (1.0 - uLight) * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`, Lh = `#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`, Fh = `#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
uniform float uLight;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  // white particles on a dark surface, near-black on a light one
  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);
}`;
function ni(e, t, a) {
  const s = e.createShader(t);
  if (e.shaderSource(s, a), e.compileShader(s), !e.getShaderParameter(s, e.COMPILE_STATUS))
    throw new Error(`${t === e.VERTEX_SHADER ? "vertex" : "fragment"} shader: ${e.isContextLost() ? "context lost" : e.getShaderInfoLog(s)}`);
  return s;
}
function Hs(e, t, a) {
  const s = e.createProgram();
  if (e.attachShader(s, ni(e, e.VERTEX_SHADER, t)), e.attachShader(s, ni(e, e.FRAGMENT_SHADER, a)), e.bindAttribLocation(s, 0, "aPos"), e.bindAttribLocation(s, 0, "aDot"), e.linkProgram(s), !e.getProgramParameter(s, e.LINK_STATUS)) throw new Error(e.getProgramInfoLog(s) || "link");
  const o = /* @__PURE__ */ new Map();
  return { p: s, loc: (l) => (o.has(l) || o.set(l, e.getUniformLocation(s, l)), o.get(l)) };
}
const Ph = ["uC0", "uC1", "uC2", "uR0", "uR1", "uR2"], jo = 7;
function ri(e) {
  const t = e;
  return {
    w: t.naturalWidth || t.videoWidth || t.displayWidth || t.width || 1,
    h: t.naturalHeight || t.videoHeight || t.displayHeight || t.height || 1
  };
}
class $h {
  constructor(t, a = {}) {
    this.canvas = t, this.alpha = !!a.alpha;
    const s = t.getContext("webgl2", {
      antialias: !1,
      premultipliedAlpha: !0,
      alpha: this.alpha,
      depth: !1,
      stencil: !1,
      preserveDrawingBuffer: !1
    });
    if (this.ok = !!s, this.gl = s, !s) {
      this.quad = this.dots = null, this.main = this.blur = this.copy = this.dot = null;
      return;
    }
    this.main = Hs(s, In, Ah), this.blur = Hs(s, In, Rh), this.copy = Hs(s, In, Ch), this.dot = Hs(s, Lh, Fh), this.quad = s.createBuffer(), s.bindBuffer(s.ARRAY_BUFFER, this.quad), s.bufferData(s.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), s.STATIC_DRAW), this.dots = s.createBuffer();
  }
  canvas;
  gl;
  quad;
  dots;
  main;
  blur;
  copy;
  dot;
  screens = { content: null, revealed: null };
  blank = null;
  sizePt = { w: 1, h: 1 };
  farBlur = -1;
  /* Reused every frame, so a wave allocates nothing as it plays. */
  field = new Float32Array(19);
  dotsSize = 0;
  pal = new Float32Array(27);
  palKey = null;
  ahead = new Float32Array(3);
  behind = new Float32Array(3);
  alpha;
  ok;
  /** True once the browser has taken the context away; make a new renderer
      on the canvas when `webglcontextrestored` fires. */
  get lost() {
    return !this.ok || this.gl.isContextLost();
  }
  /** The largest picture a screen can hold, per side, in pixels. */
  get maxTextureSize() {
    return this.ok ? this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE) : 0;
  }
  /** Whether a screen has been given for this slot. */
  has(t) {
    return !!this.screens[t];
  }
  texture(t, a, s, o = !1) {
    const n = this.gl, l = n.createTexture();
    return n.bindTexture(n.TEXTURE_2D, l), n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), s ? n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, s) : n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, t, a, 0, n.RGBA, n.UNSIGNED_BYTE, null), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, o ? n.LINEAR_MIPMAP_LINEAR : n.LINEAR), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MAG_FILTER, n.LINEAR), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE), o && n.generateMipmap(n.TEXTURE_2D), l;
  }
  target(t, a) {
    const s = this.gl, o = this.texture(t, a), n = s.createFramebuffer();
    return s.bindFramebuffer(s.FRAMEBUFFER, n), s.framebufferTexture2D(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, o, 0), { tex: o, fb: n, w: t, h: a };
  }
  drop(t) {
    t && (this.gl.deleteTexture(t.tex), this.gl.deleteFramebuffer(t.fb));
  }
  quadDraw(t) {
    const a = this.gl;
    a.useProgram(t.p), a.bindBuffer(a.ARRAY_BUFFER, this.quad), a.enableVertexAttribArray(0), a.vertexAttribPointer(0, 2, a.FLOAT, !1, 0, 0), a.drawArrays(a.TRIANGLE_STRIP, 0, 4);
  }
  /** A blurred copy of `sharp` into `into` (made, or remade at a new size):
      downsampled so the kernel stays short, then blurred along x and y.
      `sigmaPt` is the blur radius in points. */
  blurred(t, a, s, o, n) {
    const l = this.gl, u = a / this.sizePt.w, r = o * u, i = Math.max(1, Math.round(r / 5)), c = Math.max(1, Math.round(a / i)), h = Math.max(1, Math.round(s / i));
    let f = n;
    (!f || f.w !== c || f.h !== h) && (this.drop(f), f = this.target(c, h));
    const M = this.scratch(c, h);
    l.viewport(0, 0, c, h), l.bindFramebuffer(l.FRAMEBUFFER, f.fb), l.activeTexture(l.TEXTURE0), l.bindTexture(l.TEXTURE_2D, t), l.useProgram(this.copy.p), l.uniform1i(this.copy.loc("uTex"), 0), l.uniform1f(this.copy.loc("uLod"), Math.log2(i)), this.quadDraw(this.copy);
    const w = r / i;
    return l.useProgram(this.blur.p), l.uniform1i(this.blur.loc("uTex"), 0), l.uniform1f(this.blur.loc("uSigma"), Math.max(w, 0.01)), l.bindFramebuffer(l.FRAMEBUFFER, M.fb), l.bindTexture(l.TEXTURE_2D, f.tex), l.uniform2f(this.blur.loc("uStep"), 1 / c, 0), this.quadDraw(this.blur), l.bindFramebuffer(l.FRAMEBUFFER, f.fb), l.bindTexture(l.TEXTURE_2D, M.tex), l.uniform2f(this.blur.loc("uStep"), 0, 1 / h), this.quadDraw(this.blur), l.bindFramebuffer(l.FRAMEBUFFER, null), f;
  }
  /** A scratch target per size, kept for the next blur. */
  scratches = /* @__PURE__ */ new Map();
  scratch(t, a) {
    const s = `${t}x${a}`;
    let o = this.scratches.get(s);
    return o || (o = this.target(t, a), this.scratches.set(s, o)), o;
  }
  /** A screen — any picture WebGL can read, drawn at the backing resolution —
        with its blurred copies. `widthPt` × `heightPt` is the wave's area.
  
        With only the content given, both sides of the wave show it, as both
        sides of the app's wave show the same morphing view; give the revealed
        screen too and the wave carries one into the other. Called again while
        a screen changes: the textures are refilled in place. */
  setScreen(t, a, s, o, n = "content") {
    if (!this.ok) return;
    const l = this.gl, { w: u, h: r } = ri(t);
    this.sizePt.w = a, this.sizePt.h = s;
    let i = this.screens[n];
    i && (i.w !== u || i.h !== r) && (this.dropScreen(i), i = null), i ? (l.bindTexture(l.TEXTURE_2D, i.sharp), l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), l.texImage2D(l.TEXTURE_2D, 0, l.RGBA, l.RGBA, l.UNSIGNED_BYTE, t), l.generateMipmap(l.TEXTURE_2D)) : i = { sharp: this.texture(u, r, t, !0), near: null, far: null, w: u, h: r }, i.near = this.blurred(i.sharp, i.w, i.h, jo, i.near), i.far = this.blurred(i.sharp, i.w, i.h, Math.max(o, jo), i.far), this.screens[n] = i, this.farBlur = o;
  }
  /** The wave's area in points, where no screen has said it: a renderer
      over a page can draw the colour alone. */
  setSize(t, a) {
    this.sizePt.w = Math.max(t, 1), this.sizePt.h = Math.max(a, 1);
  }
  /** Lets a screen go: the revealed one, to go back to one screen on both
      sides, or the content, to draw the colour alone. */
  clearScreen(t) {
    this.ok && (this.dropScreen(this.screens[t]), this.screens[t] = null);
  }
  dropScreen(t) {
    t && (this.gl.deleteTexture(t.sharp), this.drop(t.near), this.drop(t.far));
  }
  /** Writes `source` over part of a screen, its top left corner at pixel
      (x, y): a part of the element that changes while the wave is out, such
      as a canvas animating under it. Call `reblur` once the frame's patches
      are in, so the blurred copies carry them too. */
  patchScreen(t, a, s, o) {
    if (!this.ok) return;
    const n = this.screens[t];
    if (!n) return;
    const { w: l, h: u } = ri(a);
    if (s < 0 || o < 0 || s + l > n.w || o + u > n.h) return;
    const r = this.gl;
    r.bindTexture(r.TEXTURE_2D, n.sharp), r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), r.texSubImage2D(r.TEXTURE_2D, 0, s, o, r.RGBA, r.UNSIGNED_BYTE, a), r.generateMipmap(r.TEXTURE_2D);
  }
  /** Remakes a screen's blurred copies from its sharp one, after patches. */
  reblur(t) {
    if (!this.ok) return;
    const a = this.screens[t];
    a && (a.near = this.blurred(a.sharp, a.w, a.h, jo, a.near), a.far = this.blurred(a.sharp, a.w, a.h, Math.max(this.farBlur, jo), a.far));
  }
  /** Remake the far copies when the style's blur radius moves. */
  setBlur(t) {
    if (!(!this.ok || t === this.farBlur)) {
      this.farBlur = t;
      for (const a of [this.screens.content, this.screens.revealed])
        a && (a.far = this.blurred(a.sharp, a.w, a.h, Math.max(t, jo), a.far));
    }
  }
  /** Empties the canvas: over a page, the page alone shows. */
  clear() {
    if (!this.ok) return;
    const t = this.gl;
    t.bindFramebuffer(t.FRAMEBUFFER, null), t.viewport(0, 0, this.canvas.width, this.canvas.height), t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT);
  }
  /** A single clear texel, bound where a screen is missing. */
  blankTexture() {
    if (!this.blank) {
      const t = this.gl;
      this.blank = t.createTexture(), t.bindTexture(t.TEXTURE_2D, this.blank), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, 1, 1, 0, t.RGBA, t.UNSIGNED_BYTE, new Uint8Array(4)), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.NEAREST), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.NEAREST);
    }
    return this.blank;
  }
  /** One frame. `front` null draws the content at rest — or, over a page,
        nothing: the page is the picture.
  
        Without a content screen an opaque renderer has nothing to draw; one
        over a page draws the colour, the rim and the dots alone. */
  render(t, a, s, o, n = {}) {
    if (!this.ok) return;
    const l = this.screens.content;
    if (!l && !this.alpha) return;
    if (!t && this.alpha && (n.floor ?? 0) < 1) {
      this.clear();
      return;
    }
    const u = n.same ? l : this.screens.revealed ?? l, r = this.gl, i = this.canvas.width, c = this.canvas.height;
    r.bindFramebuffer(r.FRAMEBUFFER, null), r.viewport(0, 0, i, c), r.disable(r.BLEND);
    const h = this.main;
    r.useProgram(h.p);
    const f = l ? null : this.blankTexture();
    for (let g = 0; g < 6; g++) {
      const b = g < 3 ? l : u, R = b ? g % 3 === 0 ? b.sharp : g % 3 === 1 ? b.near.tex : b.far.tex : f;
      r.activeTexture(r.TEXTURE0 + g), r.bindTexture(r.TEXTURE_2D, R), r.uniform1i(h.loc(Ph[g]), g);
    }
    r.uniform2f(h.loc("uSize"), this.sizePt.w, this.sizePt.h), r.uniform2f(h.loc("uPx"), i, c);
    const M = !!t;
    if (r.uniform1i(h.loc("uLive"), M ? 1 : 0), !t) {
      r.uniform1i(h.loc("uRevealed"), 0), this.quadDraw(h);
      return;
    }
    const w = l ? Math.min(Math.max(n.gain ?? 1, 0), 1) : 0, v = t.energy * w, y = t.gravity * w, m = this.field;
    m[0] = t.ox, m[1] = t.oy, m[2] = t.spine, m[3] = t.radius, m[4] = t.squash, m[5] = t.time, m[6] = v, m[7] = t.swell, m[8] = t.width, m[9] = t.height, m[10] = y, m[11] = t.glow, m[12] = t.clearRadius, m[13] = t.rim, m[14] = t.tilt, m[15] = t.ring ? 1 : 0, m[16] = t.hold, m[17] = t.launched ? 1 : 0, m[18] = t.hairClearRadius, r.uniform1fv(h.loc("uF"), m);
    const S = v > 0;
    r.uniform1i(h.loc("uContent"), t.hasCleared ? 0 : 1), r.uniform1i(h.loc("uRevealed"), t.launched ? 1 : 0), r.uniform1i(h.loc("uLens"), S || y > 0 ? 1 : 0), r.uniform1i(h.loc("uSame"), n.same || u === l ? 1 : 0), r.uniform1i(h.loc("uRound"), n.round ? 1 : 0), r.uniform1f(h.loc("uFloor"), Math.min(Math.max(n.floor ?? (this.alpha ? 0 : 1), 0), 1)), r.uniform1f(h.loc("uRelease"), Math.max(n.release ?? 0, 0)), r.uniform1i(h.loc("uCarryOld"), n.carryOld ? 1 : 0), r.uniform1f(h.loc("uAmplitude"), a.amplitude), r.uniform1f(h.loc("uLensWidth"), a.lensWidth), r.uniform1f(h.loc("uAberration"), a.aberration), r.uniform1f(h.loc("uBlur"), S ? Math.max(a.blur, jo) : 0), r.uniform1f(h.loc("uBlurAhead"), a.blurAhead), r.uniform1f(h.loc("uBlurBehind"), a.blurBehind), r.uniform1f(h.loc("uNear"), jo);
    const k = Math.min(a.palette.colors.length, 9);
    if (this.palKey !== a.palette) {
      this.palKey = a.palette;
      for (let g = 0; g < k; g++) this.pal.set(zn(a.palette.colors[g]), g * 3);
      this.ahead.set(zn(a.palette.ahead)), this.behind.set(zn(a.palette.behind));
    }
    if (r.uniform3fv(h.loc("uPal"), this.pal), r.uniform1i(h.loc("uPalCount"), Math.max(k, 1)), r.uniform3fv(h.loc("uAhead"), this.ahead), r.uniform3fv(h.loc("uBehind"), this.behind), r.uniform1f(h.loc("uLead"), a.lead), r.uniform1f(h.loc("uTail"), a.tail), r.uniform1f(h.loc("uStrength"), a.strength), r.uniform1f(h.loc("uRimWidth"), a.rimWidth), r.uniform1f(h.loc("uRimSoftness"), a.rimSoftness), r.uniform1f(h.loc("uCorner"), a.cornerRadius), r.uniform1f(h.loc("uUneven"), a.rimUnevenness), r.uniform1f(h.loc("uPulse"), a.rimPulse), r.uniform1f(h.loc("uHairW"), a.hairlineWidth), r.uniform1f(h.loc("uHairO"), a.hairlineOpacity), r.uniform1f(h.loc("uHairWhite"), a.hairlineWhite), r.uniform1f(h.loc("uLight"), n.light ? 1 : 0), r.uniform3fv(h.loc("uLumps"), s), this.quadDraw(h), o && o.count > 0) {
      const g = this.dot;
      r.enable(r.BLEND), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.useProgram(g.p), r.uniform2f(g.loc("uSize"), this.sizePt.w, this.sizePt.h);
      const b = i / this.sizePt.w;
      r.uniform1f(g.loc("uScale"), b), r.uniform1f(g.loc("uLight"), n.light ? 1 : 0), r.uniform1f(g.loc("uPoint"), Math.ceil((a.particleSize + 1) * b) + 2), r.bindBuffer(r.ARRAY_BUFFER, this.dots), this.dotsSize < o.data.length && (r.bufferData(r.ARRAY_BUFFER, o.data.byteLength, r.DYNAMIC_DRAW), this.dotsSize = o.data.length), r.bufferSubData(r.ARRAY_BUFFER, 0, o.data, 0, o.count * 3), r.enableVertexAttribArray(0), r.vertexAttribPointer(0, 3, r.FLOAT, !1, 0, 0), r.drawArrays(r.POINTS, 0, o.count), r.disable(r.BLEND);
    }
  }
  /** Draws a frame nobody sees. A driver puts off the last of the work on a
      program until it first draws with it, and that would otherwise land in
      the first frame of the first wave. Call it with the screens in, at
      rest: the canvas is left clear. */
  prime(t, a, s, o, n = {}) {
    if (!this.ok) return;
    const l = this.gl;
    l.enable(l.SCISSOR_TEST), l.scissor(0, 0, 1, 1), this.render(t, a, s, o, n), l.disable(l.SCISSOR_TEST), this.clear();
  }
  /** Release page-sized textures between turns, keeping compiled programs for the next one. */
  releaseScreens() {
    this.clearScreen("content"), this.clearScreen("revealed");
    for (const t of this.scratches.values()) this.drop(t);
    this.scratches.clear();
  }
  /* Frees the textures and programs, but keeps the context: React's strict
     mode mounts the same canvas again straight after, and a lost context
     would not come back. The canvas going away frees it. */
  dispose() {
    if (!this.ok) return;
    const t = this.gl;
    this.releaseScreens(), this.blank && t.deleteTexture(this.blank), this.blank = null;
    for (const a of [this.main, this.blur, this.copy, this.dot]) t.deleteProgram(a.p);
    t.deleteBuffer(this.quad), t.deleteBuffer(this.dots);
  }
}
const Bh = ["top", "bottom", "left", "right", "center"], Al = {
  look: "wave",
  wave: {},
  letGo: 240,
  from: "top",
  colors: null,
  edge: 0,
  tones: 1,
  soft: 0,
  dusk: 0,
  wake: 600,
  line: 30,
  dots: 0.5,
  linger: 0.5,
  drag: 0.2,
  dragCurve: 3,
  dragHaze: 1,
  warm: 3e3,
  gather: 1500,
  hold: 1.35,
  strike: 1.8,
  sink: 0,
  beat: 0,
  snap: 700,
  ripple: 1,
  rippleRun: 900,
  release: 1200,
  run: 1700,
  ramp: 140,
  peek: 0.08,
  tight: 15,
  curve: 0.4,
  alpha: 1.1,
  brightness: 1.8,
  dim: 1.8,
  swell: 0.3,
  palette: {
    a: [0.3868, 0.4775, 0.9051],
    b: [0.3987, 0.2431, 0.0931],
    c: [0.5, 0.5, 0.5],
    d: [0.4333, 0.0268, 0.7671]
  }
}, zh = `
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`, rr = 200, As = ["pointerdown", "wheel", "keydown"], Ih = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`, Oh = `
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`;
let ls;
function Dh() {
  if (ls !== void 0) return ls;
  ls = null;
  const e = document.createElement("canvas"), t = e.getContext("webgl", { alpha: !0, antialias: !1, premultipliedAlpha: !0, depth: !1, stencil: !1 });
  if (!t) return null;
  const a = (r, i) => {
    const c = t.createShader(r);
    return c ? (t.shaderSource(c, i), t.compileShader(c), c) : null;
  }, s = a(t.VERTEX_SHADER, Ih), o = a(t.FRAGMENT_SHADER, Oh), n = t.createProgram();
  if (!s || !o || !n) return null;
  if (t.attachShader(n, s), t.attachShader(n, o), t.linkProgram(n), !t.getProgramParameter(n, t.LINK_STATUS))
    return console.warn("[sweep] the band shader failed to compile", t.getShaderInfoLog(o)), null;
  t.useProgram(n), t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), t.STATIC_DRAW);
  const l = t.getAttribLocation(n, "a");
  t.enableVertexAttribArray(l), t.vertexAttribPointer(l, 2, t.FLOAT, !1, 0, 0);
  const u = {};
  for (const r of ["uRes", "uTime", "uProgress", "uAlpha", "uTight", "uTravel", "uHue", "uBrightness", "uSwell", "uCurve", "uCenter", "uFrom", "uOrigin", "uEdge", "uWake", "uLine", "uDots", "uDpr", "uLinger", "uUnder", "uUnderR", "uUnderA", "uDusk", "uTones", "uStops", "uC0", "uC1", "uC2", "uC3", "uPalA", "uPalB", "uPalC", "uPalD"]) u[r] = t.getUniformLocation(n, r);
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.setAttribute("data-sweep-band", ""), e.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0", e.addEventListener("webglcontextlost", () => {
    e.remove(), ls = void 0;
  }), Ll(), ls = { canvas: e, gl: t, at: u, hue: Math.random() * 0.4, born: performance.now() }, ls;
}
function Ll() {
  if (document.querySelector("style[data-sweep-css]")) return;
  const e = document.createElement("style");
  e.setAttribute("data-sweep-css", ""), e.textContent = zh, document.head.appendChild(e);
}
function dn(e) {
  const t = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT);
  let a = t.nextNode();
  for (; a; ) {
    let s = !0;
    if (!e.has(a) && !a.hasAttribute("data-glass-gather") && !a.hasAttribute("data-sweep-band")) {
      const o = getComputedStyle(a), n = o.getPropertyValue("view-transition-name");
      n && n !== "none" && (a.setAttribute("data-sweep-unnamed", ""), e.add(a)), s = o.display !== "none";
    }
    a = s ? t.nextNode() : Nh(t);
  }
}
function Nh(e) {
  do
    if (e.nextSibling()) return e.currentNode;
  while (e.parentNode());
  return null;
}
function Fl(e) {
  for (const t of e) t.removeAttribute("data-sweep-unnamed");
  e.clear();
}
let Ms;
const Uh = 393 * 852, Wh = 2e6, Gh = { anticipation: 0, pull: 0, inhale: 0, gatherGlow: 0, gatherDots: 0 };
function Xh() {
  if (Ms !== void 0) return Ms;
  Ms = null;
  const e = document.createElement("canvas"), t = new $h(e, { alpha: !0 });
  if (!t.ok) return null;
  e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.setAttribute("data-sweep-band", ""), e.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";
  const a = document.createElement("canvas");
  a.setAttribute("aria-hidden", "true"), a.setAttribute("data-glass-skip", ""), a.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none";
  const s = { canvas: e, renderer: t, picture: a, cut: null };
  e.addEventListener("webglcontextlost", () => {
    e.remove(), a.remove(), Ms = void 0;
  }), Ll();
  try {
    const o = document.createElement("style");
    o.setAttribute("data-sweep-cut", ""), document.head.appendChild(o);
    const n = o.sheet;
    n && (n.insertRule("html[data-sweep]::view-transition-old(root) {}", 0), n.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}", 1), s.cut = [n.cssRules[0], n.cssRules[1]]);
  } catch {
  }
  return Ms = s, s;
}
const _h = (e) => {
  const [t, a, s] = $l(e);
  return [t * 255, a * 255, s * 255];
}, qs = (e, t, a) => [e[0] + (t[0] - e[0]) * a, e[1] + (t[1] - e[1]) * a, e[2] + (t[2] - e[2]) * a];
function Hh(e, t) {
  if (e) {
    const [s, o, n, l] = [0, 1, 2, 3].map((u) => _h(e[u % e.length]));
    return { colors: [o, n, s, l, o, qs(n, l, 0.5), qs(o, s, 0.5)], ahead: l, behind: s };
  }
  const a = (s) => [0, 1, 2].map((o) => j(t.a[o] + t.b[o] * Math.cos(2 * Math.PI * (t.c[o] * s + t.d[o]))) * 255);
  return { colors: [0, 1, 2, 3, 4, 5, 6].map((s) => a(s / 7)), ahead: qs(a(0.2), [255, 255, 255], 0.45), behind: qs(a(0.7), [0, 0, 0], 0.3) };
}
let Zo = null;
function qh(e) {
  if (!Zo) {
    const n = document.createElement("canvas");
    n.width = n.height = 1, Zo = n.getContext("2d", { willReadFrequently: !0 });
  }
  if (!Zo) return !1;
  Zo.clearRect(0, 0, 1, 1), Zo.fillStyle = e, Zo.fillRect(0, 0, 1, 1);
  const [t, a, s] = Zo.getImageData(0, 0, 1, 1).data, o = (n) => (n /= 255) <= 0.04045 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
  return 0.2126 * o(t) + 0.7152 * o(a) + 0.0722 * o(s) > 0.3;
}
function Vh({ point: e, keep: t, under: a, work: s, change: o, S: n, from: l, colors: u, taken: r, finishOnInput: i, engine: c, w: h }) {
  Do = !0;
  const f = t instanceof HTMLElement ? t : null, M = f?.contains(document.activeElement) ? document.activeElement : null;
  f && (f.inert = !0);
  const w = () => {
    !f || !f.inert || (f.inert = !1, M?.isConnected && document.activeElement === document.body && M.focus({ preventScroll: !0 }));
  }, { canvas: v, renderer: y, picture: m } = h, S = document.documentElement, k = innerWidth, g = innerHeight, b = devicePixelRatio || 1, R = typeof document.startViewTransition == "function" && k * g * b * b <= Wh, d = r?.lean.canvas.isConnected ? r : null, x = !d;
  let T = d?.lean ?? null;
  const A = d?.gather ?? 0, O = d?.haze ?? 0, F = zl(t, e, n.sink, A), D = () => n.beat > 0 ? Qo(n.beat) : void 0, Z = l === "center", oe = Z ? "center" : l === "left" || l === "right" ? "horizontal" : "vertical", H = l === "right", te = l === "top", le = j(Math.sqrt(k * g / Uh), 0.6, 2.2), q = k / le, I = g / le, we = hh(oe), me = we;
  for (const [Q, J] of Object.entries({ ...Z && !x ? Gh : null, ...n.wave })) typeof J == "number" && Number.isFinite(J) && (me[Q] = J);
  we.palette = Hh(u, n.palette), we.cornerRadius = 0, we.hairlineWidth /= Math.sqrt(le), we.particleSize /= Math.sqrt(le);
  const se = qh(Yo(document.body)), ge = se ? dh(we) : we, ht = El(ge), Te = Th(ge), ze = { data: new Float32Array(Te.length * 3), count: 0 }, Ge = Cl(), Qe = { x: 0, y: 0, a: 0 }, ot = Z && a?.isConnected ? a.getBoundingClientRect() : null, Wt = H ? k - e.x : e.x, Me = te ? g - e.y : e.y;
  let et;
  if (Z) et = ot && ot.width > 0 ? { x: ot.left, y: ot.top, w: ot.width, h: ot.height } : { x: Wt - 29 * le, y: Me - 29 * le, w: 58 * le, h: 58 * le };
  else if (oe === "horizontal") {
    const Q = g - 48 * le;
    et = { x: -20 * le, y: (g - Q) / 2, w: 40 * le, h: Q };
  } else {
    const Q = k - 48 * le;
    et = { x: (k - Q) / 2, y: g - 20 * le, w: Q, h: 40 * le };
  }
  const Re = { x: et.x / le, y: et.y / le, w: et.w / le, h: et.h / le }, qe = wr(k, g), Ct = Math.max(1, Math.round(k * qe)), Je = Math.max(1, Math.round(g * qe)), fe = (Q) => Q.hasAttribute("data-glass-skip") || R && Q === t, P = () => {
    m.remove(), m.width = m.height = 0;
  }, ce = (Q) => {
    m.isConnected || document.body.appendChild(m), (m.width !== Ct || m.height !== Je) && (m.width = Ct, m.height = Je);
    const J = m.getContext("2d");
    return J ? (J.setTransform(H ? -qe : qe, 0, 0, te ? -qe : qe, H ? Ct : 0, te ? Je : 0), J.globalAlpha = 1, J.fillStyle = Yo(document.body), J.fillRect(0, 0, k, g), Po(J, document.body, { origin: { left: 0, top: 0 }, region: { left: 0, top: 0, right: k, bottom: g }, skip: fe }), y.setScreen(m, q, I, ge.blur, Q), !0) : !1;
  };
  v.width = Ct, v.height = Je, v.style.width = `${k}px`, v.style.height = `${g}px`, v.style.transform = H || te ? `scale(${H ? -1 : 1}, ${te ? -1 : 1})` : "", y.clear();
  const Xe = (Q = 0, J = 0) => {
    const re = Ge.radius - un;
    if (re <= 0) return "none";
    const xe = [], Ne = (Pt, Vt) => xe.push(`${(Pt - Q).toFixed(1)}px ${(Vt - J).toFixed(1)}px`);
    for (const [Pt, Vt] of [[-0.02, -0.02], [1.02, -0.02], [1.02, 1.02], [-0.02, 1.02], [-0.02, -0.02]]) Ne(Pt * k, Vt * g);
    const Ye = Math.cos(Ge.tilt), Ue = Math.sin(Ge.tilt);
    for (let Pt = 0; Pt <= 56; Pt++) {
      const Vt = Pt / 56 * Math.PI * 2, Aa = ((Math.cos(Vt) >= 0 ? Ge.spine : -Ge.spine) + re * Math.cos(Vt)) / Ge.squash, ba = re * Math.sin(Vt), xa = (Ge.ox + Ye * Aa - Ue * ba) * le, wa = (Ge.oy + Ue * Aa + Ye * ba) * le;
      Ne(H ? k - xa : xa, te ? g - wa : wa);
    }
    return `polygon(evenodd, ${xe.join(", ")})`;
  }, ft = un + ge.swell + 12;
  let N = "waiting";
  const Ve = performance.now();
  let yt = 0, ct = 0, ra = 0, oa = 1, Et = { gather: A, haze: O }, st = !1, tt = null, dt = null;
  const Ut = /* @__PURE__ */ new Set(), Rt = () => {
    for (const Q of h.cut ?? []) Q.style.clipPath = "";
  }, vt = () => {
    const Q = tt, J = (!!Q || !R && st) && !Ge.hasCleared;
    tt = null, Q?.skipTransition(), R || (ua(), J || y.clearScreen("content")), T?.end(), T = null, w(), J && st && (st = !1, ce("content"), P());
  }, jt = (Q) => {
    vt(), Q instanceof PointerEvent && Q.isPrimary && Q.button === 0 && Bl(Q);
  }, ua = () => {
    const Q = !!tt;
    tt = null, dt?.cancel(), dt = null, Rt();
    for (const J of As) removeEventListener(J, jt, !0);
    S.removeAttribute("data-sweep"), Fl(Ut), t?.removeAttribute("data-sweep-kept"), Q && N === "run" && vt();
  }, ha = () => {
    ra = performance.now(), oa = Et.gather, N = "run";
  }, nt = (Q) => Q.catch(() => {
  }).then(() => {
    Do && (vt(), st = !1, ce("content"), P(), requestAnimationFrame(ha));
  }), kt = () => {
    if (N = "turn", T?.still(), ce("content"), !R) {
      y.setSize(q, I), y.render(null, ge, si(0, q, I, 0, ge.rimPulse), null, { floor: 1 }), document.body.appendChild(v), T?.end(), T = null, S.setAttribute("data-sweep", "");
      let xe = Promise.resolve(), Ne = !1;
      (async () => {
        if (xe = Promise.resolve().then(o), Ne = !await Promise.race([xe.then(() => !0, () => !0), Qo(rr).then(() => !1)]), !!Do) {
          if (Ne) {
            P(), nt(xe);
            return;
          }
          st = ce("revealed"), P();
          for (const Ye of As) addEventListener(Ye, jt, { capture: !0, passive: !0 });
          ha();
        }
      })();
      return;
    }
    document.body.appendChild(v), dn(Ut), S.setAttribute("data-sweep", ""), ot && t?.setAttribute("data-sweep-kept", "");
    let Q = Promise.resolve(), J = !1;
    const re = document.startViewTransition(async () => {
      Q = Promise.resolve().then(o), J = !await Promise.race([Q.then(() => !0, () => !0), Qo(rr).then(() => !1)]), J || (st = ce("revealed"), P(), dn(Ut));
    });
    tt = re, re.finished.catch(() => {
    }).then(ua), re.ready.then(
      () => {
        if (J) {
          re.skipTransition(), P(), nt(Q);
          return;
        }
        if (ot)
          try {
            dt = S.animate({ opacity: [1, 0] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(sweep-keep)" }), dt.pause();
          } catch {
          }
        for (const xe of As) addEventListener(xe, jt, { capture: !0, passive: !0 });
        ha();
      },
      () => {
        P(), nt(Q);
      }
    );
  }, ut = () => {
    T?.end(), T = null, F.end(), tt?.skipTransition(), R || ua(), Rt(), v.remove(), P(), y.releaseScreens(), v.width = v.height = 1, Do = !1, w();
  };
  Promise.all([s, Qo(x ? 0 : n.gather)]).then(D).then(
    () => {
      yt = performance.now(), ct = Et.gather, N = "snap";
    },
    // The work failed: the page is let go and nothing turns.
    ut
  );
  const ie = ot ? Math.max(...[ot.left, ot.right].flatMap((Q) => [ot.top, ot.bottom].map((J) => Math.hypot(Q - (ot.left + ot.width / 2), J - (ot.top + ot.height / 2))))) : 0;
  return c.drive(() => {
    if (!Do) return !1;
    const Q = performance.now();
    let { gather: J, haze: re } = Et;
    if (x && N === "snap")
      return kt(), !0;
    if (x && N === "waiting") return !0;
    if (N === "waiting" || N === "snap") {
      const xe = j((Q - Ve) / (n.gather + n.beat));
      if (J = A + Math.max(0, n.hold - A) * Mo(xe) * xe, re = O, N === "snap") {
        const Ne = Math.max(n.strike, ct), Ye = Ne > 0 ? n.snap * (1 - ct / Ne) : 0, Ue = Ye > 0 ? j((Q - yt) / Ye) : 1;
        if (J = ct + (Ne - ct) * Pl(Ue), re = O + (1 - O) * Mo(Ue), Ue >= 1)
          return Et = { gather: J, haze: re }, T?.lean(J, re), F.to(J), kt(), !0;
      }
    } else if (N === "run") {
      if (y.lost)
        return ut(), !1;
      const xe = Q - ra, Ne = j(xe / (ht * 1e3)), Ye = Math.max(0, 1 - Math.max(0, xe - ge.anticipation * 1e3) / Math.max(1, n.letGo)) ** 2;
      if (J = oa * Ye, re = Math.min(1, oa) * Ye, Ne >= 1)
        return ut(), !1;
      if (yh(Ne, Re, q, I, ge, null, Ge), tt) {
        if (Ge.hasCleared) vt();
        else if (h.cut) {
          h.cut[0].style.clipPath = Xe();
          const Pt = T?.canvas.getBoundingClientRect();
          h.cut[1].style.clipPath = Pt ? Xe(Pt.left, Pt.top) : "";
        }
        dt && (dt.currentTime = Mo(j((Ge.radius * le - ie - 24) / (0.3 * g))) * 1e3);
      } else !R && S.hasAttribute("data-sweep") && Ge.hasCleared && vt();
      let Ue = 0;
      for (const Pt of Te)
        Eh(Pt, Ge, Re, ge, Qe), !(Qe.a <= 2e-3) && (ze.data[Ue * 3] = Qe.x, ze.data[Ue * 3 + 1] = Qe.y, ze.data[Ue * 3 + 2] = Math.floor(Pt.size * 10) + Math.min(Qe.a, 0.999), Ue++);
      ze.count = Ue, y.setSize(q, I), y.setBlur(ge.blur), y.render(Ge, ge, si(Ne * ht, q, I, 0, ge.rimPulse), ze, { floor: 0, gain: 1, round: !0, same: !st, light: se, release: st ? ft : 0, carryOld: !R && st });
    }
    return Et = { gather: J, haze: re }, T?.lean(J, re), F.to(J), !0;
  }), !0;
}
const Mo = (e) => e * e * (3 - 2 * e), Pl = (e) => 1 - (1 - e) ** 3, $l = (e) => {
  const t = e.replace("#", ""), a = parseInt(t.length === 3 ? t.replace(/./g, "$&$&") : t, 16) || 0;
  return [(a >> 16) / 255, (a >> 8 & 255) / 255, (a & 255) / 255];
}, Qo = (e) => new Promise((t) => setTimeout(t, e));
function Bl(e) {
  const t = (o) => {
    if (s(), o.target !== document.documentElement) return;
    const n = document.elementFromPoint(e.clientX, e.clientY);
    !(n instanceof HTMLElement) || n === document.documentElement || (o.stopImmediatePropagation(), n.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({ preventScroll: !0 }), n.click());
  }, a = setTimeout(() => s(), 1500), s = () => {
    clearTimeout(a), removeEventListener("click", t, !0);
  };
  addEventListener("click", t, !0);
}
function Yh({ zone: e, along: t, lag: a, center: s, sideways: o, far: n }) {
  const r = a + e, i = Math.ceil((r + e + 1.5 * t) / 4), c = i * 4, h = document.createElement("canvas");
  h.width = o ? i : 96, h.height = o ? 96 : i;
  const f = h.getContext("2d");
  if (!f) return null;
  const M = f.createImageData(h.width, h.height);
  for (let y = 0; y < 96; y++) {
    const m = j(((y + 0.5) / 96 - s) / 0.5, -1, 1), S = r - a * m * m;
    for (let k = 0; k < i; k++) {
      const g = j(((k + 0.5) * 4 - S + e) / (2 * e)), b = n ? i - 1 - k : k;
      M.data[(o ? y * h.width + b : b * h.width + y) * 4 + 3] = Math.round(255 * g * g * (3 - 2 * g));
    }
  }
  f.putImageData(M, 0, 0);
  const w = h.toDataURL("image/png"), v = new Image();
  return v.src = w, v.decode?.().catch(() => {
  }), { url: w, length: c, crest: r, read: v };
}
let Do = !1;
const Kh = () => typeof document < "u" && !document.hidden && typeof document.startViewTransition == "function" && !matchMedia("(prefers-reduced-motion: reduce)").matches, jh = (e, t, a, s) => ch(e, { span: t ?? Math.min(innerWidth, innerHeight), keep: a, soft: Zh(a), above: s, skip: a && ((o) => o === a) }), Zh = (e) => {
  if (!e?.hasAttribute("data-sweep-keep")) return 0;
  const t = getComputedStyle(e);
  return Math.max(0, Math.min(parseFloat(t.paddingTop), parseFloat(t.paddingRight), parseFloat(t.paddingBottom), parseFloat(t.paddingLeft)) || 0);
};
function zl(e, t, a, s) {
  const o = a > 0 && e instanceof HTMLElement ? e : null;
  if (!o) return { to: (u) => {
  }, end: () => {
  } };
  const n = o.getBoundingClientRect(), l = { origin: o.style.transformOrigin, transform: o.style.transform };
  return o.style.transformOrigin = `${t.x - n.left}px ${t.y - n.top}px`, {
    to: (u) => {
      o.style.transform = `scale(${(1 / (1 + a * $a.pull * Math.max(0, u - s))).toFixed(4)})`;
    },
    end: () => {
      o.style.transformOrigin = l.origin, o.style.transform = l.transform;
    }
  };
}
let ii = null;
function Qh(e) {
  return Jh(e, !1);
}
function Jh({ at: e, keep: t, under: a = t, span: s, above: o, tune: n, work: l, change: u, ...r }, i) {
  const c = { ...Al, ...n }, h = r.from ?? c.from, f = r.colors !== void 0 ? r.colors : c.colors, M = ii;
  ii = null;
  const w = Kh() && !Do ? ko() : null, v = w && c.look === "wave" ? Xh() : null;
  if (w && v) return Vh({ point: e, keep: t, under: a, work: l, change: u, S: c, from: h, colors: f?.length ? f : null, taken: M, finishOnInput: i, engine: w, w: v });
  const y = w && Dh();
  if (!w || !y)
    return M?.lean.end(), !1;
  Do = !0;
  const m = t instanceof HTMLElement ? t : null, S = m?.contains(document.activeElement) ? document.activeElement : null;
  m && (m.inert = !0);
  const { canvas: k, gl: g, at: b } = y, R = document.documentElement, d = innerWidth, x = innerHeight, T = wr(d, x), A = M?.lean.canvas.isConnected ? M : null;
  let O = A ? A.lean : jh(e, s, t, o);
  const F = A?.gather ?? 0, D = A?.haze ?? 0, Z = zl(t, e, c.sink, F), oe = () => c.beat > 0 ? Qo(c.beat) : void 0, H = f?.length ? f : null, te = h === "center", le = h === "left" || h === "right", q = h === "bottom" || h === "right", I = c.wake > 0 && !!H, we = Math.max(0.2, c.linger), me = I ? we : Math.max(0.2, Math.sqrt(4.6 / c.tight)), se = Math.hypot(Math.max(e.x, d - e.x), Math.max(e.y, x - e.y)) / x, ge = te ? { start: 0, end: se + me } : { start: -0.2, end: 1 + me + c.curve }, ht = j(le ? e.y / x : e.x / d), Te = (nt, kt) => {
    const ut = q ? 1 - kt : kt;
    return le ? [ut * d, nt * x] : [nt * d, ut * x];
  }, ze = (nt, kt = 0, ut = 0) => {
    const ie = ge.start + (ge.end - ge.start) * nt, Q = [], J = (re, xe) => Q.push(`${(re - kt).toFixed(1)}px ${(xe - ut).toFixed(1)}px`);
    if (te) {
      const re = [[-0.02, -0.02], [1.02, -0.02], [1.02, 1.02], [-0.02, 1.02], [-0.02, -0.02]];
      for (const [xe, Ne] of re) J(xe * d, Ne * x);
      for (let xe = 0; xe <= 48; xe++) {
        const Ne = xe / 48 * Math.PI * 2;
        J(e.x + Math.cos(Ne) * ie * x, e.y + Math.sin(Ne) * ie * x);
      }
      return `polygon(evenodd, ${Q.join(", ")})`;
    }
    for (let re = 0; re <= 32; re++) {
      const xe = -0.02 + 1.04 * re / 32, Ne = j((xe - ht) / 0.5, -1, 1);
      J(...Te(xe, ie - c.curve * Ne * Ne));
    }
    return J(...Te(1.02, ie + 3)), J(...Te(-0.02, ie + 3)), `polygon(${Q.join(", ")})`;
  }, Ge = le ? d : x, Qe = te ? 0 : Math.max(0, c.soft) * 0.5 * Ge / Math.sqrt(c.tight), ot = Qe > 0 ? Yh({ zone: Qe, along: Ge, lag: c.curve * Ge, center: ht, sideways: le, far: q }) : null, Wt = ((te ? se : 1 + c.curve + Qe / Ge) - ge.start) / (ge.end - ge.start);
  k.width = Math.round(d * T), k.height = Math.round(x * T), k.style.width = `${d}px`, k.style.height = `${x}px`, g.viewport(0, 0, k.width, k.height), g.uniform2f(b.uRes, k.width, k.height), g.uniform1f(b.uTight, c.tight), g.uniform2f(b.uTravel, ge.start, ge.end), g.uniform1f(b.uHue, y.hue), g.uniform1f(b.uBrightness, R.getAttribute("data-theme") === "dark" ? c.dim : c.brightness), g.uniform1f(b.uSwell, c.swell), g.uniform1f(b.uCurve, c.curve), g.uniform1f(b.uCenter, ht), g.uniform1f(b.uFrom, Bh.indexOf(h)), g.uniform2f(b.uOrigin, e.x * T, e.y * T), g.uniform1f(b.uEdge, c.edge * T), g.uniform1f(b.uTones, c.tones), g.uniform1f(b.uWake, c.wake * T), g.uniform1f(b.uLine, Math.max(0.5, c.line) * T), g.uniform1f(b.uDots, c.dots), g.uniform1f(b.uDpr, T), g.uniform1f(b.uLinger, we);
  const Me = te && a ? a.getBoundingClientRect() : null, et = () => {
    const nt = a?.isConnected ? a.getBoundingClientRect() : null;
    if (!a || !nt || nt.width <= 0) return;
    const kt = Math.min(nt.width / 2, nt.height / 2, parseFloat(getComputedStyle(a).borderTopLeftRadius) || 0);
    g.uniform4f(b.uUnder, (nt.left + nt.width / 2) * T, (nt.top + nt.height / 2) * T, nt.width / 2 * T, nt.height / 2 * T), g.uniform1f(b.uUnderR, kt * T);
  };
  g.uniform4f(b.uUnder, 0, 0, 0, 0), Me && et();
  const Re = Me ? Math.max(Math.hypot(Me.left - e.x, Me.top - e.y), Math.hypot(Me.right - e.x, Me.top - e.y), Math.hypot(Me.left - e.x, Me.bottom - e.y), Math.hypot(Me.right - e.x, Me.bottom - e.y)) : 0, qe = [(Re + 24) / (ge.end * x), (Re + 24) / (ge.end * x) + 0.3 / ge.end].map((nt) => j(nt, 0, 0.98)), Ct = (nt) => 1 - Mo(j((nt - qe[0]) / Math.max(1e-3, qe[1] - qe[0])));
  if (g.uniform1f(b.uStops, H ? 1 : 0), H) for (let nt = 0; nt < 4; nt++) g.uniform3f(b[`uC${nt}`], ...$l(H[nt % H.length]));
  const { a: Je, b: fe, c: P, d: ce } = c.palette;
  g.uniform3f(b.uPalA, Je[0], Je[1], Je[2]), g.uniform3f(b.uPalB, fe[0], fe[1], fe[2]), g.uniform3f(b.uPalC, P[0], P[1], P[2]), g.uniform3f(b.uPalD, ce[0], ce[1], ce[2]), g.clearColor(0, 0, 0, 0), g.clear(g.COLOR_BUFFER_BIT), document.body.appendChild(k);
  const Xe = c.hold >= c.strike;
  let ft = "waiting";
  const N = performance.now();
  let Ve = 0, yt = 0, ct = 0, ra = 1, oa = 1, Et = { gather: F, haze: D, progress: 0, strength: 0 }, st = null, tt = [];
  const dt = /* @__PURE__ */ new Set(), Ut = () => {
    st?.skipTransition(), O?.end(), O = null;
  }, Rt = (nt) => {
    Ut(), nt instanceof PointerEvent && nt.isPrimary && nt.button === 0 && Bl(nt);
  }, vt = () => {
    st = null;
    for (const nt of tt) nt.cancel();
    tt = [];
    for (const nt of As) removeEventListener(nt, Rt, !0);
    R.removeAttribute("data-sweep"), Fl(dt), t?.removeAttribute("data-sweep-kept"), ft === "run" && Ut();
  }, jt = () => {
    ct = performance.now(), ra = Et.strength, oa = Et.gather, ft = "run";
  }, ua = () => {
    ft = "turn", O?.still(), dn(dt), R.setAttribute("data-sweep", ""), Me && t?.setAttribute("data-sweep-kept", "");
    let nt = Promise.resolve(), kt = !1;
    const ut = document.startViewTransition(async () => {
      nt = Promise.resolve().then(u), kt = !await Promise.race([nt.then(() => !0, () => !0), Qo(rr).then(() => !1)]), kt || dn(dt);
    });
    st = ut, ut.finished.catch(() => {
    }).then(vt), ut.ready.then(
      () => {
        if (kt) {
          ut.skipTransition(), nt.catch(() => {
          }).then(() => {
            Ut(), requestAnimationFrame(jt);
          });
          return;
        }
        const ie = (xe, Ne = 0, Ye = 0) => {
          try {
            const Ue = R.animate({ clipPath: [ze(0, Ne, Ye), ze(1, Ne, Ye)] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: xe });
            Ue.pause(), tt.push(Ue);
          } catch {
          }
        }, Q = (xe, Ne = 0, Ye = 0) => {
          if (!ot) return !1;
          try {
            const Ue = (ba) => {
              const xa = (ge.start + (ge.end - ge.start) * ba) * Ge - ot.crest, wa = q ? Ge - xa - ot.length : xa;
              return le ? `${(wa - Ne).toFixed(1)}px ${-Ye}px` : `${-Ne}px ${(wa - Ye).toFixed(1)}px`;
            }, Pt = le ? `${ot.length}px ${x}px` : `${d}px ${ot.length}px`, Vt = `url("${ot.url}")`, Aa = R.animate(
              { maskImage: [Vt, Vt], maskSize: [Pt, Pt], maskRepeat: ["no-repeat", "no-repeat"], maskPosition: [Ue(0), Ue(1)] },
              { duration: 1e3, fill: "both", easing: "linear", pseudoElement: xe }
            );
            return Aa.pause(), tt.push(Aa), !0;
          } catch {
            return !1;
          }
        }, J = (xe, Ne = 0, Ye = 0) => {
          Q(xe, Ne, Ye) || ie(xe, Ne, Ye);
        };
        J("::view-transition-old(root)");
        const re = O?.canvas.getBoundingClientRect();
        if (re && J("::view-transition-new(sweep-lean)", re.left, re.top), Me)
          try {
            const xe = R.animate({ opacity: [1, 1, 0, 0], offset: [0, qe[0], qe[1], 1] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(sweep-keep)" });
            xe.pause(), tt.push(xe);
          } catch {
          }
        for (const xe of As) addEventListener(xe, Rt, { capture: !0, passive: !0 });
        jt();
      },
      // No transition after all (the browser skipped it): the band still runs, over the new page.
      () => nt.catch(() => {
      }).then(() => {
        Ut(), jt();
      })
    );
  }, ha = () => {
    O?.end(), O = null, Z.end(), st?.skipTransition(), k.remove(), k.width = k.height = 1, Do = !1, m && (m.inert = !1, S?.isConnected && document.activeElement === document.body && S.focus({ preventScroll: !0 }));
  };
  return Promise.all([l, Qo(c.gather)]).then(oe).then(
    () => {
      Ve = performance.now(), yt = Et.gather, ft = "snap";
    },
    // The work failed: the page is let go and nothing turns.
    ha
  ), w.drive(() => {
    if (!Do) return !1;
    const nt = performance.now();
    let { gather: kt, haze: ut, progress: ie, strength: Q } = Et, J = { along: 0, ring: 0 };
    if (ft === "waiting" || ft === "snap") {
      const re = j((nt - N) / (c.gather + c.beat));
      if (kt = F + Math.max(0, c.hold - F) * Mo(re) * re, ut = Xe ? Math.max(D, Math.min(1, kt)) : D, Q = (Xe ? 1 : 0.55) * Mo(re), ie = c.peek * Mo(re), ft === "snap") {
        const xe = Math.max(c.strike, yt), Ne = xe > 0 ? c.snap * (1 - yt / xe) : 0, Ye = Ne > 0 ? j((nt - Ve) / Ne) : 1;
        kt = yt + (xe - yt) * Pl(Ye), ut = D + (1 - D) * Mo(Ye), Q = Math.max(Q, Mo(Ye)), Ye >= 1 && ua();
      }
    } else if (ft === "run") {
      const re = nt - ct, xe = j(re / c.run), Ne = Math.max(0, 1 - re / c.release) ** 2;
      kt = oa * Ne, ut = Math.min(1, oa) * Ne;
      const Ye = c.rippleRun > 0 ? j(re / c.rippleRun) : 1;
      J = { along: $a.peek + (1 - $a.peek) * (1 - (1 - Ye) ** 2.4), ring: c.ripple * (1 - Ye) ** 1.2 * Mo(j(re / c.ramp)) }, ie = c.peek + (1 - c.peek) * (1 - (1 - xe) ** 2.4), Q = (I ? 1 - Mo(j((xe - 0.7) / 0.3)) : (1 - xe) ** 1.2) * (ra + (1 - ra) * Mo(j(re / c.ramp)));
      for (const Ue of tt) Ue.currentTime = j(ie) * 1e3;
      if (st && ie >= Wt && Ut(), xe >= 1)
        return ha(), !1;
    }
    return Et = { gather: kt, haze: ut, progress: ie, strength: Q }, O?.lean(kt, ut), Z.to(kt), O?.ripple(J.along, J.ring), g.uniform1f(b.uTime, (nt - y.born) / 1e3), g.uniform1f(b.uProgress, ie), g.uniform1f(b.uAlpha, j(Q * c.alpha, 0, 1.5)), g.uniform1f(b.uUnderA, ft === "run" ? Ct(ie) : 1), g.uniform1f(b.uDusk, j(c.dusk) * j(kt)), Me && et(), g.clear(g.COLOR_BUFFER_BIT), g.drawArrays(g.TRIANGLE_STRIP, 0, 4), !0;
  }), !0;
}
function ef(e, t = Al.from) {
  const a = e.getBoundingClientRect(), s = t === "center" && e.matches('[role="slider"]'), o = { x: s ? a.right - a.height / 2 : a.left + a.width / 2, y: a.top + a.height / 2 };
  let n = 0;
  for (const c of document.querySelectorAll("[data-sweep-above]")) n = Math.max(n, c.getBoundingClientRect().bottom);
  const l = n < o.y ? n : 0, u = t === "top" ? { x: o.x, y: l } : t === "bottom" ? { x: o.x, y: innerHeight } : t === "left" ? { x: 0, y: o.y } : t === "right" ? { x: innerWidth, y: o.y } : o, r = t === "center" && n < o.y ? (o.y - n) / $a.reach : 1 / 0, i = s && e.querySelector('[data-glass-slide="disc"]') || e;
  return { at: u, keep: e.closest("[data-sweep-keep]") ?? e, under: i, span: Math.min(innerWidth, innerHeight, r), above: l, from: t };
}
const tf = ["type", "data-state", "aria-busy", "aria-disabled", "disabled"], af = ["data-glass-letter"], of = ["data-glass-in"], sf = ["data-glass-in"], nf = { class: "sr-only" }, rf = {
  role: "status",
  class: "sr-only"
}, lf = 0.54, cf = 0.6, uf = `
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`, On = "duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", jg = /* @__PURE__ */ qt({
  __name: "GlassActionButton",
  props: {
    action: {},
    onAction: {},
    label: { default: "继续" },
    pendingLabel: {},
    successLabel: {},
    errorLabel: {},
    retryLabel: {},
    resetAfter: { default: 0 },
    resetKey: {},
    sweep: { type: [Boolean, Object], default: !1 },
    material: { default: "clear" },
    size: { default: "md" },
    tint: {},
    disabled: { type: Boolean },
    type: { default: "button" }
  },
  emits: ["success", "error", "actionError"],
  setup(e, { expose: t, emit: a }) {
    const s = {
      sm: { host: "h-8 pl-4 text-[13px]", drop: "size-8 [&_svg]:size-3.5", apart: 52, merged: 30, cap: 32 },
      md: { host: "h-10 pl-5 text-sm", drop: "size-10 [&_svg]:size-4", apart: 65, merged: 36, cap: 40 },
      lg: { host: "h-12 pl-6 text-[15px]", drop: "size-12 [&_svg]:size-[18px]", apart: 78, merged: 42, cap: 48 }
    }, o = {
      // Text follows the glass's own tone once it draws, so it reads on any backdrop.
      clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
      tinted: ""
    }, n = { duration: 0.25, gap: 0.01 }, l = (F) => `linear-gradient(${F},transparent,#000 8px,#000 calc(100% - 8px),transparent)`, u = {
      maskImage: `${l("to right")},${l("to bottom")}`,
      maskComposite: "intersect",
      WebkitMaskImage: `${l("to right")},${l("to bottom")}`,
      WebkitMaskComposite: "source-in"
    }, r = { scale: "var(--glass-bend, 1)" }, i = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": !0 }, c = e, h = a, f = Dt("idle"), M = Dt(!1), w = Dt(!1), v = Dt(0), y = Dt(), m = Kt();
    let S = !0, k = 0, g;
    const b = Pe(() => s[c.size]), R = Pe(() => {
      if (f.value === "pending") return c.pendingLabel;
      if (f.value === "success") return c.successLabel;
      if (M.value) return c.errorLabel ?? c.retryLabel;
    }), d = Pe(() => R.value ?? c.label), x = Pe(() => R.value ?? ""), T = Pe(() => {
      const F = w.value ? n.duration + n.gap * Math.max(0, Array.from(d.value).length - 1) : 0;
      return Math.max(F, w.value ? lf : 0) + cf;
    });
    io(() => {
      if (document.getElementById("liquid-glass-letters")) return;
      const F = document.createElement("style");
      F.id = "liquid-glass-letters", F.textContent = uf, document.head.append(F);
    }), $o(() => {
      S = !1, g?.();
    }), mt(m, (F, D, Z) => {
      if (!F) return;
      const oe = new ResizeObserver(() => {
        y.value = F.offsetWidth;
      });
      oe.observe(F), Z(() => oe.disconnect());
    }, { flush: "post" }), mt([f, () => c.resetAfter], ([F, D], Z, oe) => {
      if (F !== "success" || !D) return;
      const H = setTimeout(() => {
        f.value = "idle";
      }, D);
      oe(() => clearTimeout(H));
    });
    function A() {
      k++, g?.(), g = void 0, f.value = "idle", M.value = !1;
    }
    mt(() => c.resetKey, A), t({ reset: A });
    function O(F) {
      const D = F.currentTarget, Z = c.onAction ?? c.action;
      if (f.value !== "idle" || c.disabled || !Z) return;
      const oe = ++k, H = () => S && oe === k;
      w.value = !0, M.value = !1, f.value = "pending";
      const te = new Promise((se, ge) => {
        g = () => ge(new Error("Action reset")), Promise.resolve(Z()).then(se, ge);
      }), le = () => {
        H() && (g = void 0, f.value = "success", v.value++, h("success"));
      }, q = (se) => {
        H() && (g = void 0, f.value = "idle", M.value = !0, h("actionError", se), h("error", se));
      }, I = c.sweep === !0 ? {} : c.sweep || null;
      if (!I) return void te.then(le, q);
      const we = async () => {
        if (le(), !H()) return;
        const se = await I.change?.();
        return await pr(), se;
      }, me = ef(D, I.from);
      c.material === "clear" && (me.under = null), Qh({ ...me, colors: I.colors, tune: I.tune, work: te, change: we }) ? te.catch(q) : te.then(we, q);
    }
    return (F, D) => (L(), V("button", {
      type: e.type,
      "data-glass-host": "",
      "data-glass-tempo": "quick",
      "data-state": f.value,
      "aria-busy": f.value === "pending",
      "aria-disabled": f.value !== "idle" || void 0,
      disabled: e.disabled,
      onClick: O,
      style: lt({ paddingRight: b.value.merged + "px" }),
      class: Oe(["glass-native inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default", [b.value.host, o[e.material]]])
    }, [
      He(So, {
        material: e.material,
        tint: e.tint,
        droplet: f.value === "idle" ? "apart" : "merged",
        pulse: v.value,
        "pulse-hold": T.value
      }, null, 8, ["material", "tint", "droplet", "pulse", "pulse-hold"]),
      W("span", {
        "aria-hidden": "true",
        class: Oe(["relative -m-4 inline-flex overflow-hidden p-4 transition-[width]", On]),
        style: lt({ boxSizing: "content-box", width: y.value === void 0 ? void 0 : y.value + "px", ...u, ...r })
      }, [
        W("span", {
          ref_key: "sizer",
          ref: m,
          class: "invisible absolute"
        }, [
          R.value === void 0 ? Nt(F.$slots, "default", {}, () => [
            da(We(d.value), 1)
          ], void 0, 0) : (L(), V(Yt, { key: 1 }, [
            da(We(d.value), 1)
          ], 64))
        ], 512),
        R.value !== void 0 || !F.$slots.default ? (L(), V("span", { key: f.value }, [
          (L(!0), V(Yt, null, va(Array.from(d.value), (Z, oe) => (L(), V("span", {
            key: oe,
            "data-glass-letter": w.value ? "" : void 0,
            style: lt({ "--glass-c": oe })
          }, We(Z), 13, af))), 128))
        ])) : (L(), V("span", {
          key: f.value + "-slot",
          "data-glass-in": w.value ? "" : void 0
        }, [
          Nt(F.$slots, "default")
        ], 8, of))
      ], 4),
      W("span", {
        "aria-hidden": "true",
        class: Oe(["shrink-0 transition-[width]", On]),
        style: lt({ width: (f.value === "idle" ? b.value.apart - b.value.merged : 0) + "px" })
      }, null, 4),
      f.value === "idle" ? (L(), V("span", {
        key: 0,
        "aria-hidden": "true",
        "data-glass-fallback": "",
        class: "pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",
        style: lt({ right: b.value.cap + "px" })
      }, null, 4)) : at("", !0),
      W("span", {
        "aria-hidden": "true",
        "data-glass-drop": "",
        class: Oe(["pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0", [On, b.value.drop]]),
        style: lt({ ...r, translate: f.value === "idle" ? void 0 : "-3px" })
      }, [
        (L(), V("span", {
          key: f.value,
          class: "flex",
          "data-glass-in": w.value ? "" : void 0
        }, [
          f.value === "pending" ? (L(), V("svg", Ta({ key: 0 }, i, {
            "stroke-width": "2.5",
            "data-glass-spin": ""
          }), [...D[0] || (D[0] = [
            W("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" }, null, -1)
          ])], 16)) : f.value === "success" ? (L(), V("svg", Ta({ key: 1 }, i, { "stroke-width": "2.5" }), [...D[1] || (D[1] = [
            W("path", {
              "data-glass-draw": "",
              d: "M4.5 12.75l6 6 9-13.5"
            }, null, -1)
          ])], 16)) : Nt(F.$slots, "icon", {}, () => [
            (L(), V("svg", Ta(i, { "stroke-width": "2" }), [...D[2] || (D[2] = [
              W("path", { d: "M4 12h14" }, null, -1),
              W("path", { d: "m11 5 7 7-7 7" }, null, -1)
            ])], 16))
          ], void 0, 2)
        ], 8, sf))
      ], 6),
      W("span", nf, [
        Nt(F.$slots, "default", {}, () => [
          da(We(c.label), 1)
        ])
      ]),
      W("span", rf, We(x.value), 1)
    ], 14, tf));
  }
}), df = {
  "data-glass-host": "",
  class: "pointer-events-none inline-flex h-[22px] w-16 items-center overflow-visible rounded-full bg-[#3291FF] text-xs leading-none font-semibold tracking-[-0.01em] [:where(&)]:text-white"
}, hf = { class: "sr-only" }, ff = {
  "aria-hidden": "true",
  "data-glass-fallback": "",
  class: "flex w-full overflow-hidden rounded-full [mask-image:linear-gradient(to_right,transparent,#000_18%,#000_82%,transparent)] motion-reduce:hidden"
}, pf = {
  "data-glass-marquee": "",
  class: "flex w-max shrink-0 items-center"
}, mf = { class: "px-1" }, gf = {
  "aria-hidden": "true",
  "data-glass-fallback": "",
  class: "hidden w-full text-center motion-reduce:block"
}, Dn = 80, vf = 3.5, bf = 1.6, Zg = /* @__PURE__ */ qt({
  __name: "GlassBadge",
  props: {
    text: {},
    dotColor: {},
    speed: { default: 0.4 },
    tint: { default: 0.82 }
  },
  setup(e) {
    const t = Dn * 1.35 / 120, a = e, s = Kt();
    return io(Ds), mt(() => [s.value, a.text, a.dotColor, a.speed, a.tint], ([o, n, l, u, r], i, c) => {
      const h = o?.parentElement, f = o?.getContext("2d"), M = ko();
      if (!o || !h || !f || !M) return;
      let w = 0, v = 0, y = [1, 1, 1], m = "blue", S = "white", k = "white", g = "600 12px sans-serif", b = 0, R = !1, d = 1, x = !1;
      const T = { canvas: document.createElement("canvas"), small: document.createElement("canvas"), stale: !0, at: 0 }, A = () => {
        w = h.offsetWidth, v = h.offsetHeight;
        const le = M.resolveColor(Yo(h.parentElement));
        y = [le[0], le[1], le[2]];
        const q = "glassReady" in h.dataset;
        q && delete h.dataset.glassReady;
        const I = getComputedStyle(h), we = M.resolveColor(I.backgroundColor);
        q && (h.dataset.glassReady = ""), m = ms([we[0], we[1], we[2]]), S = I.color, k = l ?? I.color, g = `${I.fontWeight} ${I.fontSize} ${I.fontFamily}`, T.stale = !0;
      }, O = {
        canvas: o,
        ctx: f,
        dirty: !0,
        visible: !1,
        step: (le, q) => (R = q, q || !O.visible ? !1 : (d += ((x ? vf : 1) - d) * Math.min(1, le * bf), b += le * u * d, !0)),
        lens: (le) => {
          if ((le || !w) && A(), w < 2 || v < 2) return null;
          const q = 6, I = 8, we = Math.round(v * 0.9 + 6), me = h.getBoundingClientRect();
          return {
            left: -q,
            top: -I,
            width: w + 2 * q,
            height: v + I + we,
            unit: v / Dn,
            cx: q + w / 2,
            cy: I + v / 2,
            hx: w / 2,
            hy: v / 2,
            radius: 999,
            bodyX: 0,
            bevel: Dn * 0.42,
            shadow: 0.1,
            shadowSoftness: 30 * t,
            shadowOffset: 12 * t,
            strength: 1,
            color: y,
            surface: y,
            edgeClear: 0,
            refraction: {
              paint: (se) => {
                const ge = se.getTransform().a;
                se.translate(q, I);
                const ht = performance.now(), Te = se.canvas.width, ze = se.canvas.height;
                if (T.stale || ht - T.at > 500) {
                  T.stale = !1, T.at = ht;
                  const ot = Math.max(1, Math.round(Te / 4)), Wt = Math.max(1, Math.round(ze / 4));
                  T.small.width = ot, T.small.height = Wt;
                  const Me = T.small.getContext("2d");
                  if (Me) {
                    Me.setTransform(ge / 4, 0, 0, ge / 4, q * ge / 4, I * ge / 4), Me.fillStyle = ms(y), Me.fillRect(-q, -I, Te, ze);
                    const et = h.offsetParent ?? document.body;
                    Po(Me, et, {
                      origin: { left: me.left, top: me.top },
                      region: { left: me.left - q, top: me.top - I, right: me.right + q, bottom: me.bottom + we },
                      skip: (Re) => Re === h,
                      onStale: () => {
                        T.stale = !0, O.dirty = !0, M.wake();
                      }
                    });
                  }
                }
                se.save(), se.setTransform(1, 0, 0, 1, 0, 0), se.imageSmoothingQuality = "high", se.drawImage(T.small, 0, 0, Te, ze), se.restore(), se.globalAlpha = r, se.fillStyle = m, se.fillRect(-q, -I, w + 2 * q, v + I + we), se.globalAlpha = 1, se.font = g, se.textBaseline = "middle", se.fillStyle = S;
                const Ge = v / 2 + 0.5;
                if (R) {
                  se.textAlign = "center", se.fillText(n, w / 2, Ge);
                  return;
                }
                const Qe = se.measureText(n).width + 12;
                se.textAlign = "left";
                for (let ot = -(b % 1 * Qe) - Qe; ot < w + Qe; ot += Qe)
                  se.fillStyle = S, se.fillText(n, ot + 6, Ge), se.fillStyle = k, se.fillRect(ot - 2, v / 2 - 1.5, 4, 4);
              },
              refract: 22 * t,
              magnify: 0.1,
              dispersion: 0.12,
              blurCenter: 0,
              blurEdge: 2.2,
              frost: 0
            },
            cursorLight: !0,
            pointerLight: !0,
            // What the rim of a clear badge mirrors: the page around it. A badge in its own
            // colour (`tint` above a clear button's 0.6) mirrors nothing.
            reflection: r > 0.6 ? void 0 : {
              height: v,
              paint: (se, ge) => {
                Os(se, document.body, { left: me.left - q, top: me.top - I, width: w + 2 * q, height: v + I + we }, ge, {
                  skip: (ht) => ht === h || ht.hasAttribute("data-glass-skip"),
                  onStale: F
                });
              }
            },
            screenX: me.left + w / 2,
            screenY: me.top + v / 2
          };
        },
        drawn: () => {
          h.dataset.glassReady = "";
        },
        lost: () => {
          delete h.dataset.glassReady;
        }
      }, F = () => {
        O.dirty = !0, M.wake();
      }, D = new IntersectionObserver(([le]) => {
        O.visible = le.isIntersecting, F();
      });
      D.observe(h);
      const Z = new ResizeObserver(F);
      Z.observe(h);
      const oe = h.offsetParent;
      oe && Z.observe(oe);
      const H = (le) => {
        le.pointerType === "mouse" && (x = !0);
      }, te = () => {
        x = !1;
      };
      oe?.addEventListener("pointerenter", H), oe?.addEventListener("pointerleave", te), M.add(O), c(() => {
        M.remove(O), f.clearRect(0, 0, o.width, o.height), D.disconnect(), Z.disconnect(), oe?.removeEventListener("pointerenter", H), oe?.removeEventListener("pointerleave", te), delete h.dataset.glassReady;
      });
    }, { flush: "post" }), (o, n) => (L(), V("span", df, [
      W("canvas", {
        ref_key: "canvasRef",
        ref: s,
        "aria-hidden": "true",
        style: { position: "absolute", "max-width": "none", "pointer-events": "none", width: "0", height: "0" }
      }, null, 512),
      W("span", hf, We(e.text), 1),
      W("span", ff, [
        W("span", pf, [
          (L(), V(Yt, null, va(4, (l) => W("span", {
            key: l,
            class: "flex items-center"
          }, [
            W("span", mf, We(e.text), 1),
            W("span", {
              class: "size-1",
              style: lt({ background: e.dotColor ?? "currentColor" })
            }, null, 4)
          ])), 64))
        ])
      ]),
      W("span", gf, We(e.text), 1)
    ]));
  }
}), li = 120, ci = 0.6, _a = { tint: 0.6, darkTint: 0.6, dark: [0, 0, 0], blur: 10.25, frostMix: 0.89, frostEdge: 1.15, saturation: 1.5, bendCurve: 12, bendDepth: 0.7 }, xf = 0.92, Oo = { alpha: 0.08, darkAlpha: 0.79, width: 0.3 }, an = {
  tint: _a.tint,
  blur: _a.blur,
  optics: {
    borderColor: "#000000",
    borderAlpha: Oo.alpha,
    borderWidth: Oo.width,
    frostMix: _a.frostMix,
    frostEdge: _a.frostEdge,
    saturation: _a.saturation,
    bendDepth: _a.bendDepth,
    bendCurve: _a.bendCurve,
    dark: { tintColor: "#000000", borderColor: "#ffffff", borderAlpha: Oo.darkAlpha }
  }
}, Vs = 16, wf = 1, Nn = 28, yf = 56, Ca = nd, Un = ":is([role=option],[role=menuitem],[data-glass-item])", Il = 7, ui = (e) => Math.min(e, Il) * Ca.itemsGap + Math.max(Ca.itemsFade, 0.01), di = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", Mf = ":is([role=listbox],[role=menu],[data-glass-list])", hi = 0.07, Ol = ["--glass-ride-x", "--glass-ride-y", "--glass-zoom", "--glass-clip", "--glass-soft"], kf = { omega: 28, zeta: 1 }, Sf = { omega: 16, zeta: 1 }, Tf = 0.3, fi = 1.08, Ef = 1.04, Rf = 0.08, Cf = 6, Af = 0.16, Wn = { lift: 0.55, bloom: 7, alpha: 0.65 }, Gn = { duration: 0.4, gap: 0.01, blur: 10 }, Ys = 1.06, Lf = 2, pi = (e, t) => e * (window.devicePixelRatio || 1) >= Lf ? `blur(${e.toFixed(t)}px)` : "";
function Ff(e, t, a, s, o) {
  const n = Math.min(e.r, e.hx, e.hy), l = (i) => {
    const c = Math.abs(t * i) + s * i, h = Math.abs(a * i) + o * i;
    if (c > e.hx + 0.5 || h > e.hy + 0.5) return !1;
    const f = c - (e.hx - n), M = h - (e.hy - n);
    return f <= 0 || M <= 0 || f * f + M * M <= (n + 0.5) * (n + 0.5);
  };
  if (l(1)) return 1;
  let u = 0.2, r = 1;
  for (let i = 0; i < 12; i++) {
    const c = (u + r) / 2;
    l(c) ? u = c : r = c;
  }
  return u;
}
const Pf = `
${hl}
${[...Ol, "--glass-list-lit"].map((e) => `@property ${e}{syntax:'*';inherits:false}`).join(`
`)}
[data-glass-popup]{isolation:isolate;overflow:visible!important;background:transparent;border:0}
[data-glass-popup][data-glass-off]{background:rgb(255 255 255 / .86);border:1px solid rgb(0 0 0 / .1);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
:is(.dark,[data-theme=dark]) [data-glass-popup][data-glass-off]{background:rgb(23 23 23 / .86);border-color:rgb(255 255 255 / .14);color:white}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:var(--glass-out,0)}
[data-glass-popup]:not([data-glass-off]) :is([role=option],[role=menuitem],[data-glass-item]){--glass-in:clamp(0,calc((var(--glass-items,0) - min(var(--glass-i,0),${Il}) * var(--glass-gap)) / var(--glass-fade)),1);opacity:calc(var(--glass-base,1) * var(--glass-in));translate:0 calc((1 - var(--glass-in)) * 6px)}
[data-glass-popup] :is([role=option],[role=menuitem],[data-glass-item])[data-disabled]{--glass-base:.4}
[data-glass-popup][data-glass-arriving] :is([role=listbox],[role=menu],[data-glass-list]){overflow:hidden}
[data-glass-popup][data-glass-off] :is([role=listbox],[role=menu],[data-glass-list]){transition:opacity .16s ease}
[data-glass-popup][data-glass-off]:is([data-starting-style],[data-ending-style]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:0}
[data-glass-anchor]>:not(canvas){translate:0 var(--glass-sway-y,0px);scale:var(--glass-sway-sx,1) var(--glass-sway-sy,1);filter:var(--glass-lit,none)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){translate:var(--glass-ride-x,0px) var(--glass-ride-y,0px);scale:var(--glass-zoom,1);clip-path:var(--glass-clip,none);filter:var(--glass-list-lit,) var(--glass-soft,)}
[data-glass-anchor][data-glass-morphing]>:not(canvas){filter:var(--glass-lit,) blur(var(--glass-label-blur,0px)) opacity(var(--glass-label,1))}
[data-glass-hold]{position:absolute;width:0;height:0;opacity:1;pointer-events:none}
[data-glass-card-shadow]{position:absolute;inset:0;z-index:-2;border-radius:inherit;pointer-events:none;opacity:0;box-shadow:0 20px 48px oklch(0 0 0 / .105),0 3px 10px oklch(0 0 0 / .045)}
[data-glass-popup][data-glass-tone=dark]>[data-glass-card-shadow]{box-shadow:0 22px 55px oklch(0 0 0 / .34)}
[data-glass-popup][data-glass-off]>[data-glass-card-shadow]{opacity:1!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${Gn.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${Gn.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${Gn.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
[data-glass-popup][data-glass-off] :is([role=listbox],[role=menu],[data-glass-list]){transition:none}
[data-glass-popup][data-glass-off][data-open] :is([role=listbox],[role=menu],[data-glass-list]){opacity:1}
}
`, mi = () => ({ canvas: document.createElement("canvas"), ctx: null, key: "", at: 0, stale: !0, fill: "", size: "", left: 0, top: 0, sx: 0, sy: 0, pinned: [], rigid: !1, scrolled: !1, timer: 0 });
function $f(e, t, a) {
  let s;
  const o = () => br(s) === "quick", n = t === "morph", l = t === "grow", u = a === "bottom" ? -1 : 1;
  let r = null, i = null, c = null, h = null, f = null, M = null;
  const w = { x: 0, v: 0 }, v = { x: 0, v: 0 }, y = { x: 0, v: 0 }, m = { x: 0, v: 0 }, S = { x: 0, v: 0 }, k = { x: 0, v: 0 }, g = { x: 0, v: 0 }, b = { x: 0, v: 0 }, R = { x: 0, v: 0 }, d = [k, g, b, R];
  let x = 0;
  const T = { x: 0, v: 0 };
  let A = 0, O = !1;
  const F = { x: 0, v: 0 }, D = { x: 0, v: 0 }, Z = { x: 0, v: 0 }, oe = { x: 1, v: 0 }, H = { x: 0, v: 0 }, te = { x: 0, v: 0 }, le = { x: 0, y: 0 };
  let q = 0, I = !1, we = !1, me = "";
  const se = (X) => {
    me !== X && (me = X, i && (X ? i.dataset.glassLabel = X : delete i.dataset.glassLabel));
  };
  let ge = 0;
  const ht = (X, ne) => 1 - gt(2, 2.4, X / Math.max(ne, 1)), Te = () => {
    const X = n ? er : fs, ne = n ? od : rn;
    if (ge <= 0) return X;
    if (ge >= 1) return ne;
    const ae = { ...X };
    for (const De of Object.keys(ae)) ae[De] = $e(X[De], ne[De], ge);
    return ae;
  };
  let ze = 0, Ge = !1, Qe = !1, ot = !1, Wt = !1, Me = 0, et = !0, Re = !1, qe = !1, Ct = !1, Je = !1, fe = !1, P = [], ce = 0, Xe = null, ft = !1, N = !1, Ve = 1, yt = [1, 1, 1], ct = [1, 1, 1], ra = ci, oa = _a.tint, Et = [1, 1, 1], st = !0, tt = 24;
  const dt = () => !!c && c.hasAttribute("data-open") && !c.hasAttribute("data-ending-style"), Ut = () => h?.getAnimations().forEach((X) => X.finish());
  let Rt = 0, vt = 0, jt = -1, ua = -1;
  const ha = (X, ne, ae, De) => {
    if (!c) return !1;
    if (l) {
      const Lt = ae ? X : gt(ca.contentFrom, Math.max(ca.contentTo, ca.contentFrom + 0.01), j(w.x));
      vt = !ae && !X ? Math.min(Lt, Math.max(0, vt - ne / Math.max(ca.closeFade, 0.01))) : Lt, Rt = vt > 0 ? 99 : 0;
    } else if (n) {
      const Lt = ae ? X : gt(0, Math.max(Ht.contentFade, 0.01), j(S.x));
      vt = !ae && !X && Ht.closeSoft > 0.5 ? Math.min(Lt, Math.max(0, vt - ne / Math.max(Ht.closeFade, 0.01))) : Lt, Rt = vt > 0 ? 99 : 0;
    } else De !== void 0 ? (Rt = De, vt = Math.max(0, vt - ne / hi)) : ae ? (Rt = X ? 99 : 0, vt = X) : X ? (vt = 1, w.x > Ca.itemsAt && (Rt = Math.min(Rt + ne, 99))) : (vt = Math.max(0, vt - ne / hi), vt || (Rt = 0));
    const Ie = c.style, Se = (Lt, Qt) => {
      Ie.getPropertyValue(Lt) !== Qt && Ie.setProperty(Lt, Qt);
    }, Ce = c.querySelectorAll(Un), rt = Ce.length;
    if (Rt === 0) jt = -1;
    else if (jt < 0 || rt !== ua) {
      jt = 0, ua = rt;
      for (const Lt of Ce) jt = Math.max(jt, parseFloat(Lt.style.getPropertyValue("--glass-i") || getComputedStyle(Lt).getPropertyValue("--glass-i")) || 0);
    }
    const At = Math.max(Ca.itemsFade, 0.01), ke = ui(Math.max(jt, rt));
    Se("--glass-items", (jt < 0 ? Rt : Math.min(Rt, ke)).toFixed(3)), Se("--glass-out", vt.toFixed(3)), Se("--glass-gap", String(Ca.itemsGap)), Se("--glass-fade", String(At));
    const St = !n && !l && (!!X || De !== void 0) && Rt < ke;
    return St !== "glassArriving" in c.dataset && (St ? c.dataset.glassArriving = "" : delete c.dataset.glassArriving), n || l ? !1 : X ? St : vt > 0;
  }, nt = /* @__PURE__ */ new WeakMap(), kt = (X, ne, ae) => {
    let De = nt.get(X);
    De || nt.set(X, De = {}), De[ne] !== ae && (De[ne] = ae, X.style.setProperty(ne, ae));
  };
  let ut = null;
  const ie = () => ut?.isConnected && c?.contains(ut) ? ut : ut = c?.querySelector(Mf) ?? null, Q = () => {
    const X = c?.getBoundingClientRect();
    return X && X.width > 2 && X.height > 2 ? X : null;
  };
  let J = !1;
  const re = () => {
    f && (f.dirty = !0), M && (M.dirty = !0), r?.wake();
  }, xe = (X, ne, ae = 1, De = !1, Ie = !De && !dt()) => {
    if (!i || l && De) return;
    l && (Ie = !1);
    const Se = i.getBoundingClientRect();
    H.x < 0.08 && (te.x = te.v = 0);
    const Ce = De ? 1 / 0 : 0.5;
    le.x = X === void 0 ? 0 : j(X - (Se.left + Se.width / 2), -Se.width * Ce, Se.width * Ce), le.y = ne === void 0 ? 0 : j(ne - (Se.top + Se.height / 2), -Se.height * Ce, Se.height * Ce), ge = ht(i.offsetWidth, i.offsetHeight);
    const rt = Te();
    ze = Math.min(Math.max(H.x, 0) + ae * (De ? rt.select : 1), rt.stack), I = Ie, we = De, q = rt.hold;
  }, Ne = (X) => {
    const ne = I && dt(), ae = Te(), De = ne ? w.x < ae.coverUntil : Qe || f?.held === !0 || q > 0;
    q = Math.max(0, q - X);
    const Ie = xt(H, De ? ze : 0, { omega: De ? ae.riseSpeed : ne ? ae.coverFadeSpeed : ae.fadeSpeed, zeta: 1 }, X), Se = xt(te, De || H.x > 4e-3 ? 1 : 0, { omega: ae.spreadSpeed, zeta: 1 }, X);
    return q > 0 || Ie || Se && H.x > 4e-3;
  }, Ye = () => 1 + 2 * Cf / Math.max(i?.offsetWidth ?? 1, 1), Ue = (X, ne) => {
    if (!i) return !1;
    const ae = !dt() && w.x < 4e-3;
    if (ne)
      return F.x = D.x = Z.x = F.v = D.v = Z.v = oe.v = 0, oe.x = 1, H.x = H.v = te.x = te.v = q = 0, f && (f.grow = 1), Me = 0, et = ae, se(""), !1;
    ae && !et && (n && Ht.closeSoft > 0.5 || (Me = Af), n && se("in")), ae || se(""), et = ae;
    const De = Me > 0;
    Me = Math.max(0, Me - X);
    const Ie = (Ge || De) && ae ? 1 : 0;
    f && (f.pull = ae);
    const Se = (Qe || f?.held === !0) && ae, Ce = Se ? Math.min(fi, Ye()) : Ie ? Math.min(Ef, Ye()) : 1, rt = xt(F, Se ? 1 : 0, ga.press, X), At = xt(D, Ie, ga.hoverX, X), ke = xt(Z, Ie, ga.hoverY, X), St = xt(oe, Ce, ga.press, X);
    f && (f.grow = oe.x);
    const Lt = Ne(X);
    return rt || At || ke || St || Lt || De;
  }, Pt = () => ({
    frost: oa,
    blur: _a.blur,
    bendCurve: _a.bendCurve,
    bendDepth: _a.bendDepth,
    borderAlpha: st ? Oo.alpha : Oo.darkAlpha,
    borderWidth: Oo.width,
    color: Et,
    saturation: _a.saturation,
    borderShade: st ? 0 : 1
  }), Vt = () => {
    if (!i) return null;
    const X = i.getBoundingClientRect(), ne = Math.max(0.5, Number(oe.x.toFixed(4))), ae = { x: f?.pulled?.sx ?? 1, y: f?.pulled?.sy ?? 1 }, De = i.offsetWidth, Ie = i.offsetHeight, Ce = Math.abs(De - X.width) >= 1 || Math.abs(Ie - X.height) >= 1 || ne !== 1 || ae.x !== 1 || ae.y !== 1 ? new DOMRect(X.x + (X.width - De) / 2, X.y + (X.height - Ie) / 2, De, Ie) : X;
    if (Ce.width < 2 || Ce.height < 2) return null;
    ge = ht(Ce.width, Ce.height);
    const rt = $e(1, Math.min(fi, Ye()), j(F.x, -0.12, 1.15)), At = Ce.height * Rf, ke = Q(), St = j(v.x, 0, 1.1), Lt = Math.round(y.x * 128) / 128, Qt = n ? 0 : Lt;
    ke && (Ve = ke.top < Ce.top ? -1 : 1);
    const sa = ke ? St * gt(0, 0.6, j(w.x)) : 0, it = {
      cx: Ce.left + Ce.width / 2,
      // (A morphing control is thrown down by its own weight at the press, before its surface comes out.)
      cy: Ce.top + Ce.height / 2 + Ve * (Ca.triggerSag * sa - Ca.triggerJolt * Qt) + (n ? u * Ht.throw * Lt : 0),
      hx: (Ce.width / 2 * rt + At * D.x) * ae.x - 1.5 * sa + 3.2 * Qt,
      hy: (Ce.height / 2 * rt + At * Z.x) * ae.y + sa - 2 * Qt
    };
    let Tt, he = 0;
    if (qe = !1, ke && !n && !l) {
      const _ = j(w.x, -0.04, 1.08), ee = j(_), be = Ve < 0 ? Ce.top : Ce.bottom, ue = Ve < 0 ? ke.bottom : ke.top, K = Ve < 0 ? ke.top : ke.bottom, de = Ve * Ca.panelJolt * Qt * gt(0, 0.35, ee), Ae = $e(be - Ve * 6, ue - Ve * Ca.neckPull * St, gt(0, Tf, ee)) + de, Be = $e(be - Ve, K, _) + de * 0.5, wt = $e(Ce.width * 0.3, ke.width / 2, _) * (1 - 0.012 * Qt), pt = Math.max(Math.abs(Be - Ae) / 2, 0.5);
      he = gt(0, 48, Ve * (Be - be));
      const bt = 1 - gt(2, 2.4, Ce.width / Ce.height), Ke = Math.max($e(Ca.neckSoftness, Ca.smallNeckSoftness, bt) * St * gt(0, 90, Ve * (Be - be)), 0.05);
      qe = Ke > 2 * Math.max(Ve * (Ae - (it.cy + Ve * it.hy)), 0), Tt = {
        x: $e(it.cx, ke.left + ke.width / 2, ee) - it.cx,
        y: (Ae + Be) / 2 - it.cy,
        hx: wt,
        hy: pt,
        // Still attached, the panel is rounder: surface tension lets go as the neck does.
        r: Math.min($e(tt, tt * 1.8, St), wt, pt),
        k: Ke,
        // The bridge spans the whole trigger at first and gathers into a neck at its middle. On a
        // small control a neck that narrow would stand out as a ridge: there it is no thinner
        // than the control's height allows, and the softness fades towards its far edge.
        neck: { x: 0, w: Math.max(Ce.width * $e(0.2, 0.6, j(St)), bt * Ce.height * $e(Ca.smallNeck, Ca.smallNeckWide, j(St))) },
        fade: { amount: j(Ca.smallEdgeFade) * bt, reach: Ca.smallEdgeReach },
        // One surface from start to finish: the card's glass, melted into the control's at the neck.
        material: Pt()
      };
    }
    let Fe;
    if (ke && n && c) {
      const _ = Math.abs(ke.height - Ce.height) >= Math.abs(ke.width - Ce.width), ee = w.x, be = m.x, ue = j(1 - Ht.pinch * (ee - be), 0.5, 1.3), K = Math.max($e($e(Math.min(it.hx, it.hy), it.hx, j(Ht.seed)), ke.width / 2, _ ? be : ee) * (_ ? ue : 1), 1), de = Math.max($e(it.hy, ke.height / 2, _ ? ee : be) * (_ ? 1 : ue), 1), Ae = $e(it.cx, ke.left + ke.width / 2, _ ? be : ee), Be = $e(it.cy, ke.top + ke.height / 2, _ ? ee : be) - u * Ht.drop * (j(ee) - Math.min(T.x, j(ee))), wt = Math.min($e(Math.min(K, de), tt, gt(Math.min(Ht.cornersFrom, 0.99), 1, j(S.x))), K, de), pt = ie();
      he = gt(0, 48, 2 * Math.max(K - it.hx, de - it.hy)), Tt = { x: Ae - it.cx, y: Be - it.cy, hx: K, hy: de, r: wt, k: 0.05, material: Pt() };
      const bt = K / (ke.width / 2), Ke = de / (ke.height / 2), zt = Math.sqrt(bt * Ke);
      Fe = {
        cx: Ae,
        cy: Be,
        hx: K,
        hy: de,
        r: wt,
        // The content is as large as the glass is far along (MORPH.zoom of that: 0 keeps it full size),
        // side by side: it takes the swing of each, as far as its text can stretch without showing it.
        zoomX: $e(1, j(zt * j(bt / zt, 1 / Ys, Ys), 0.1, 1.5), j(Ht.zoom)),
        zoomY: $e(1, j(zt * j(Ke / zt, 1 / Ys, Ys), 0.1, 1.5), j(Ht.zoom)),
        list: pt && { L: ke.left + c.clientLeft + pt.offsetLeft, T: ke.top + c.clientTop + pt.offsetTop, W: pt.offsetWidth, H: pt.offsetHeight }
      };
    }
    let _e;
    if (ke && l && c) {
      const _ = w.x, ee = ke.top >= Ce.bottom - 0.5 || ke.bottom <= Ce.top + 0.5, be = ke.left >= Ce.right - 0.5 || ke.right <= Ce.left + 0.5, ue = Math.abs(ke.left + ke.width / 2 - it.cx) / Math.max(ke.width, 1), K = Math.abs(ke.top + ke.height / 2 - it.cy) / Math.max(ke.height, 1), de = ee === be ? K >= ue : ee, Ae = (ia, aa, pa, Zt, Ot, Ma) => {
        const Mt = Zt - aa, Oa = j(Math.abs(pa - ia) / Math.max(Math.abs(Mt), 1)), la = $e(Ot, Ma, Oa);
        return { half: Math.max(aa + Mt * la, 0.5), mid: ia + (pa - ia) * Ot + Oa * Math.sign(pa - ia) * Mt * (Ot - la) };
      }, Be = Ae(it.cx, it.hx, ke.left + ke.width / 2, ke.width / 2, de ? b.x : k.x, de ? R.x : g.x), wt = Ae(it.cy, it.hy, ke.top + ke.height / 2, ke.height / 2, de ? k.x : b.x, de ? g.x : R.x), pt = Be.half, bt = wt.half, Ke = Be.mid, zt = wt.mid, je = Math.min(pt, bt), na = j(_), Gt = $e(Math.min(it.hx, it.hy), Math.min(tt, je), na), ya = Math.min(je, Math.max(Gt, 2 * ca.round * je)), Fa = Math.min(je, $e(Gt, ya, 1 - gt(ca.roundFrom, Math.max(ca.roundUntil, ca.roundFrom + 0.01), na))), It = ie();
      he = gt(0, 48, 2 * Math.max(pt - it.hx, bt - it.hy)), Tt = { x: Ke - it.cx, y: zt - it.cy, hx: pt, hy: bt, r: Fa, k: 0.05, material: Pt() }, _e = { cx: Ke, cy: zt, hx: pt, hy: bt, r: Fa, alongY: de, dir: Math.sign(de ? ke.top + ke.height / 2 - it.cy : ke.left + ke.width / 2 - it.cx) || 1, list: It && { L: ke.left + c.clientLeft + It.offsetLeft, T: ke.top + c.clientTop + It.offsetTop, W: It.offsetWidth, H: It.offsetHeight } };
    }
    const Ft = j(w.x), Bt = ke ? l ? gt(ca.frostFrom, Math.max(ca.frostTo, ca.frostFrom + 0.01), Ft) : n ? gt(Ht.frostFrom, Math.max(Ht.frostTo, Ht.frostFrom + 0.01), j(S.x)) : (1 - gt(0, 0.35, j(St))) * gt(0.35, 0.8, Ft) : 0, ve = { y: it.cy - (Ce.top + Ce.height / 2), sx: 1 + (3.2 * Qt - 1.5 * sa) / (Ce.width / 2), sy: 1 + (sa - 2 * Qt) / (Ce.height / 2) }, Le = ke ? 0.75 * Ve * Ca.panelJolt * Qt * gt(0, 0.35, j(w.x)) : 0, pe = Te(), Ra = I && Tt && pe.cover > 0 ? gt(0, 1, Ft) : 0, Wa = j(te.x), Ia = n && we && Ht.closeSoft > 0.5 && !dt(), Jt = Ia ? 1 - gt(0, 1, Ft) : 0, p = Ce.height * ne * (we ? pe.selectReach + pe.selectSpread * Wa : pe.reach + pe.spread * Wa), E = H.x > 4e-3 ? {
      x: $e($e(le.x, 0, Jt), Tt?.x ?? 0, Ra),
      y: $e($e(le.y - ve.y, 0, Jt), Tt?.y ?? 0, Ra),
      r: $e($e(p, Math.min(p, Ce.height * ne * Ht.closeGlowReach), Jt), Math.max(p, 2 * pe.cover * Math.hypot(Tt?.hx ?? 0, Tt?.hy ?? 0)), Ra),
      amount: Math.max(0, H.x) * pe.amount * (we && !Ia ? gt(Math.min(pe.selectLeave, 0.99), 1, Ft) : 1),
      blob: I || we ? 1 : 0,
      spill: pe.halo
    } : void 0, B = { hostLeft: i.clientLeft, hostTop: i.clientTop, left: c?.clientLeft ?? 0, top: c?.clientTop ?? 0 }, G = !!Fe && ft && (Ft >= 4e-3 || dt()), Y = window.devicePixelRatio || 1, z = (_) => Math.round(_ * Y) / Y, C = { left: z(Ce.left), top: z(Ce.top), right: z(Ce.right), bottom: z(Ce.bottom) }, $ = !!_e && Bt >= 0.999 && Ft >= ca.labelTo;
    return { a: Ce, c: ke, sc: ne, stretch: ae, seam: C, body: it, blob: Tt, t: Ft, card: Bt, out: he, sway: ve, ride: Le, lit: E, edge: B, morph: Fe, grow: _e, onPanel: G, parted: l ? $ : n ? !!Tt && Bt >= 0.999 : Bt > 0 && !qe };
  };
  let Aa = null, ba = !1;
  const xa = () => (ba || (ba = !0, Aa = Vt(), queueMicrotask(() => ba = !1)), Aa), wa = (X) => {
    const ne = (he, Fe, _e, Ft) => {
      he && (_e === Ft ? he.style.removeProperty(Fe) : he.style.getPropertyValue(Fe) !== _e && he.style.setProperty(Fe, _e));
    }, ae = ie();
    if (ne(i, "--glass-sway-y", `${X.sway.y.toFixed(2)}px`, "0.00px"), ne(i, "--glass-sway-sx", X.sway.sx.toFixed(4), "1.0000"), ne(i, "--glass-sway-sy", X.sway.sy.toFixed(4), "1.0000"), l) {
      const he = X.grow ? gt(ca.labelFrom, Math.max(ca.labelTo, ca.labelFrom + 0.01), X.t) : 0;
      i && he > 0 != "glassMorphing" in i.dataset && (he > 0 ? i.dataset.glassMorphing = "" : delete i.dataset.glassMorphing), ne(i, "--glass-label", (1 - he).toFixed(3), "1.000"), ne(i, "--glass-label-blur", `${(ca.labelBlur * he).toFixed(2)}px`, "0.00px");
      const Fe = X.grow, _e = Fe?.list, Ft = j((X.t - ca.contentZoomFrom) / Math.max(1 - ca.contentZoomFrom, 0.01)), Bt = Fe && _e && vt > 0 ? 1 + ca.contentZoom * (1 - Ft) ** 1.5 : 1, ve = Math.abs(Bt - 1) > 5e-4, Le = Fe && _e && ve && !Fe.alongY ? Fe.dir * (Bt - 1) * _e.W / 2 : 0, pe = Fe && _e && ve && Fe.alongY ? Fe.dir * (Bt - 1) * _e.H / 2 : 0;
      ne(ae, "--glass-zoom", ve ? Bt.toFixed(4) : "", ""), ne(ae, "--glass-ride-x", Le ? `${Le.toFixed(2)}px` : "", ""), ne(ae, "--glass-ride-y", pe ? `${pe.toFixed(2)}px` : "", "");
      const Ra = _e ? _e.L + _e.W / 2 : 0, Wa = _e ? _e.T + _e.H / 2 : 0, Ia = Fe && _e ? [_e.H / 2 + (Fe.cy - Fe.hy - pe - Wa) / Bt, _e.W / 2 - (Fe.cx + Fe.hx - Le - Ra) / Bt, _e.H / 2 - (Fe.cy + Fe.hy - pe - Wa) / Bt, _e.W / 2 + (Fe.cx - Fe.hx - Le - Ra) / Bt] : null, Jt = !!Fe && !!Ia && vt > 0 && Ia.some((E) => E > 0.5);
      ne(ae, "--glass-clip", Jt ? `inset(${Ia.map((E) => `${E.toFixed(1)}px`).join(" ")} round ${(Fe.r / Bt).toFixed(1)}px)` : "", "");
      const p = vt > 0 && vt < 1 ? ca.contentBlur * (1 - vt) : 0;
      ne(ae, "--glass-soft", pi(p, 1), "");
      return;
    }
    if (!n) return ne(ae, "--glass-ride-y", `${X.ride.toFixed(2)}px`, "0.00px");
    const De = gt(0, Ht.labelOut, X.t);
    i && De > 0 != "glassMorphing" in i.dataset && (De > 0 ? i.dataset.glassMorphing = "" : delete i.dataset.glassMorphing), ne(i, "--glass-label", (1 - De).toFixed(3), "1.000"), ne(i, "--glass-label-blur", `${(Ht.labelBlur * De).toFixed(2)}px`, "0.00px");
    const Ie = X.morph, Se = Ie?.list, Ce = (he, Fe) => {
      if (!X.lit) return "";
      const _e = Math.hypot(he - X.lit.x, Fe - X.lit.y) / Math.max(X.lit.r, 1), Ft = X.lit.amount * Math.exp(-_e * _e);
      return Ft < 0.02 ? "" : `brightness(${(1 + Ft * Wn.lift).toFixed(3)}) drop-shadow(0 0 ${(Wn.bloom * Math.min(Ft, 1)).toFixed(1)}px rgb(255 255 255 / ${(Wn.alpha * Math.min(Ft / 2, 1)).toFixed(3)}))`;
    };
    if (ne(i, "--glass-lit", Ce(0, 0), ""), ne(ae, "--glass-list-lit", Ie && X.lit?.blob ? Ce(Ie.cx - X.body.cx, Ie.cy - X.body.cy) : "", ""), !Ie || !Se || !X.c || Math.abs(w.x - 1) < 1e-3 && Math.abs(m.x - 1) < 1e-3 && S.x > 0.999 && T.x > 0.9995) {
      for (const he of Ol) ne(ae, he, "", "");
      return;
    }
    const rt = Ff(Ie, (Se.L + Se.W / 2 - (X.c.left + X.c.width / 2)) * Ie.zoomX, (Se.T + Se.H / 2 - (X.c.top + X.c.height / 2)) * Ie.zoomY, Se.W / 2 * Ie.zoomX, Se.H / 2 * Ie.zoomY), At = Ie.zoomX * rt, ke = Ie.zoomY * rt, St = Se.L + Se.W / 2, Lt = Se.T + Se.H / 2, Qt = Ie.cx + (St - (X.c.left + X.c.width / 2)) * At, sa = Ie.cy + (Lt - (X.c.top + X.c.height / 2)) * ke, it = [Se.H / 2 + (Ie.cy - Ie.hy - sa) / ke, Se.W / 2 - (Ie.cx + Ie.hx - Qt) / At, Se.H / 2 - (Ie.cy + Ie.hy - sa) / ke, Se.W / 2 + (Ie.cx - Ie.hx - Qt) / At], Tt = Ht.contentBlur * (1 - gt(0, 1, j(S.x)));
    ne(ae, "--glass-ride-x", `${(Qt - St).toFixed(2)}px`, ""), ne(ae, "--glass-ride-y", `${(sa - Lt).toFixed(2)}px`, ""), ne(ae, "--glass-zoom", `${At.toFixed(4)} ${ke.toFixed(4)}`, ""), ne(ae, "--glass-clip", `inset(${it.map((he) => `${he.toFixed(1)}px`).join(" ")} round ${(Ie.r / At).toFixed(1)}px / ${(Ie.r / ke).toFixed(1)}px)`, ""), ne(ae, "--glass-soft", pi(Tt, 2), "");
  }, Ea = (X, ne, ae, De, Ie = 0) => {
    const Se = ne.a.height * ne.sc / li;
    return {
      width: X.W,
      height: X.H,
      unit: Se,
      cx: ne.body.cx - X.L,
      cy: ne.body.cy - X.T,
      hx: ne.body.hx,
      hy: ne.body.hy,
      radius: 999,
      bodyX: 0,
      blob: ne.blob,
      bevel: li * 0.42,
      // The engine scales the shadow with `strength`, so both leave together as the card arrives.
      shadow: 0.12 * $e(0.55, 1, ne.t),
      shadowSoftness: 34 * $e(0.6, 1, ne.t),
      shadowOffset: 22 * $e(0.5, 1, ne.t),
      strength: 1 - Ie,
      // (Only the surface is frosted, so its rim's frost can be set for the whole lens.)
      tune: { bendCurve: $e(1.6, _a.bendCurve, Ie), bendDepth: $e(1, _a.bendDepth, Ie), saturation: $e(1, _a.saturation, Ie), frostEdge: _a.frostEdge, fresnel: 1 - Ie },
      color: Ie > 0 ? _o(ct, Et, Ie) : ct,
      border: Ie > 0 ? st ? [0, 0, 0] : [1, 1, 1] : void 0,
      borderAlpha: Ie > 0 ? Ie * (st ? Oo.alpha : Oo.darkAlpha) : void 0,
      borderWidth: Ie > 0 ? Oo.width : void 0,
      surface: yt,
      edgeClear: 0.2,
      cursorLight: Ie < 0.5,
      // The light may spill past the surface's edge, never past the control's.
      glow: ne.lit && (ne.blob && !ne.parted && ne.lit.blob ? { ...ne.lit, halo: { around: "blob", amount: ne.out * ne.lit.spill } } : ne.lit),
      refraction: {
        paint: (Ce) => {
          const rt = ms(yt), At = rt !== ae.fill;
          ae.fill = rt, Ce.fillStyle = rt, Ce.fillRect(0, 0, X.W, X.H);
          const ke = Ce.canvas, St = `${ke.width}:${ke.height}:${X.L}:${X.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`, Lt = performance.now();
          ae.ctx || (ae.ctx = ae.canvas.getContext("2d"));
          const Qt = { left: X.L, top: X.T, right: X.L + X.W, bottom: X.T + X.H }, sa = ae.rigid && ae.size === `${ke.width}:${ke.height}` && Math.abs(X.L - ae.left + scrollX - ae.sx) < 0.05 && Math.abs(X.T - ae.top + scrollY - ae.sy) < 0.05 && !ae.pinned.some((Fe) => {
            const _e = Fe.getBoundingClientRect();
            return _e.width > 0 && _e.height > 0 && _e.right > Qt.left && _e.left < Qt.right && _e.bottom > Qt.top && _e.top < Qt.bottom;
          }), it = Lt - ae.at > 120, Tt = sa && ae.scrolled;
          ae.scrolled = !1;
          const he = !!ae.ctx && (ae.stale || St !== ae.key && !sa || !Re && it && !Tt);
          if (clearTimeout(ae.timer), ae.timer = 0, Tt && it && !he && !Re && gl(
            (Fe) => ae.timer = Fe,
            () => {
              ae.stale = !0, f && (f.repaint = !0), M && (M.repaint = !0), r?.wake();
            }
          ), ae.ctx && he) {
            ae.stale = !1, ae.key = St, ae.at = Lt, ae.size = `${ke.width}:${ke.height}`, ae.left = X.L, ae.top = X.T, ae.sx = scrollX, ae.sy = scrollY, (ae.canvas.width !== ke.width || ae.canvas.height !== ke.height) && (ae.canvas.width = ke.width, ae.canvas.height = ke.height), ae.ctx.setTransform(1, 0, 0, 1, 0, 0), ae.ctx.clearRect(0, 0, ke.width, ke.height), ae.ctx.setTransform(Ce.getTransform());
            const Fe = { pinned: [], touched: !1, loose: !1 };
            Po(ae.ctx, document.body, {
              origin: { left: X.L, top: X.T },
              region: Qt,
              skip: (_e) => _e === i || _e === c || _e.hasAttribute("data-glass-skip"),
              onStale: () => {
                ae.stale = !0, De();
              },
              found: Fe
            }), ae.pinned = Fe.pinned, ae.rigid = !Fe.loose && !Fe.touched;
          }
          return Ce.save(), Ce.setTransform(1, 0, 0, 1, 0, 0), Ce.drawImage(ae.canvas, 0, 0), Ce.restore(), he || At;
        },
        refract: 44,
        magnify: 0,
        dispersion: $e(0.12, 0, Ie),
        blurCenter: 0.35,
        blurEdge: 2.2,
        frost: $e(ra, oa, Ie),
        blur: _a.blur * Ie,
        blurMix: _a.frostMix
      },
      screenX: ne.body.cx,
      screenY: ne.body.cy
    };
  }, fa = (X, ne) => ({
    height: ne,
    paint: (ae, De) => {
      Os(ae, document.body, { left: X.L, top: X.T, width: X.W, height: X.H }, De, {
        skip: (Ie) => Ie === i || Ie === c || Ie.hasAttribute("data-glass-skip"),
        onStale: re
      });
    }
  }), Ga = (X, ne) => X.grow && X.blob ? {
    cx: X.grow.cx - ne.L,
    cy: X.grow.cy - ne.T,
    hx: X.grow.hx,
    hy: X.grow.hy,
    radius: X.grow.r,
    blob: void 0,
    // (Kept inside the glass: a growing surface has no halo.)
    glow: X.lit && { ...X.lit, x: X.lit.x - X.blob.x, y: X.lit.y - X.blob.y, halo: void 0 },
    // Where this lens is on screen: the engine's light of a press (LIGHT) is measured from here.
    screenX: X.grow.cx,
    screenY: X.grow.cy
  } : null, La = () => {
    if (!i || !r) return;
    const X = r.resolveColor(Yo(i.parentElement));
    yt = [X[0], X[1], X[2]];
    let ne = 0.2126 * X[0] + 0.7152 * X[1] + 0.0722 * X[2] > 0.5;
    if (ct = ne ? [1, 1, 1] : [0, 0, 0], ra = ci, oa = ne ? _a.tint : _a.darkTint, Et = ne ? [1, 1, 1] : _a.dark, "glassFill" in i.dataset) {
      const De = "glassReady" in i.dataset;
      De && delete i.dataset.glassReady;
      const Ie = r.resolveColor(getComputedStyle(i).backgroundColor);
      De && (i.dataset.glassReady = ""), Ie[3] > 0.02 && (ct = [Ie[0], Ie[1], Ie[2]], ra = 1, oa = xf, Et = ct, ne = 0.2126 * ct[0] + 0.7152 * ct[1] + 0.0722 * ct[2] > 0.5);
    }
    st = ne;
    const ae = ne ? "light" : "dark";
    if (i.dataset.glassTone !== ae && (i.dataset.glassTone = ae), c) {
      c.dataset.glassTone !== ae && (c.dataset.glassTone = ae), tt = parseFloat(getComputedStyle(c).borderTopLeftRadius) || 24;
      const De = `${i.offsetWidth}px`;
      e && c.style.width !== De && (c.style.width = De);
    }
  }, Ha = (X) => {
    const ne = X?.parentElement, ae = X?.getContext("2d");
    if (r = ko(), !X || !ne || !ae || !r) return () => {
    };
    const De = r;
    i = ne, c && delete c.dataset.glassOff, ne.dataset.glassAnchor = "", s && (ne.dataset.glassTempo = s);
    const Ie = mi(), Se = [Ie], Ce = (ve, Le) => {
      const pe = dt() ? 1 : 0, Ra = !!Q();
      if (Le) {
        w.x = m.x = S.x = T.x = pe, w.v = m.v = S.v = T.v = v.x = v.v = y.x = y.v = 0;
        for (const z of d) z.x = pe, z.v = 0;
        return J = !1, ha(pe, ve, !0), P = [], Xe = null, pe || Ut(), Re = !1;
      }
      if (pe && w.x === 0 && !Je) {
        !Qe && !q && H.x < 0.08 && xe(void 0, void 0, 1, !1, !0);
        for (const z of [...Se, za]) z && (z.stale = !0);
        P = [], ce = 0;
      }
      if (l) {
        if (Je = !!pe, pe && !Ra) return Re = !0;
        const z = pe ? { omega: 2 * Math.PI / Math.max(o() ? xs.menu.open : ca.open, 0.05), zeta: 1 - j(ca.openBounce, 0, 0.95) } : { omega: 2 * Math.PI / Math.max(o() ? xs.menu.close : ca.close, 0.05), zeta: 1 - j(ca.closeBounce, 0, 0.95) };
        Re = xt(w, pe, z, ve);
        const C = o() ? xs.menu.open / Math.max(ca.open, 0.05) : 1, $ = (K, de) => pe ? { omega: 2 * Math.PI / Math.max(K * C, 0.05), zeta: 1 - j(de, 0, 0.95) } : z, _ = xt(k, pe, $(ca.reach, ca.reachBounce), ve), ee = xt(g, pe, $(ca.size, ca.sizeBounce), ve), be = xt(b, pe, $(ca.reachAcross, ca.reachAcrossBounce), ve), ue = xt(R, pe, $(ca.sizeAcross, ca.sizeAcrossBounce), ve);
        if (Re = Re || _ || ee || be || ue, ha(pe, ve, !1), !pe && w.x <= 0.012 && Math.abs(w.v) <= 0.15) {
          w.x = w.v = 0;
          for (const K of d) K.x = K.v = 0;
          O || (O = !0, ha(0, ve, !0), Ut(), re()), Re = !1;
        } else O = !1;
        return Re;
      }
      if (o()) {
        const z = n ? xs.morph : xs.stretch;
        ve *= pe ? z.open : z.close;
      }
      if (pe) A = 0, J = !1;
      else if (n && Xe === null && w.x > 4e-3 && A < Ht.closeDelay)
        return A += ve, Re = !0;
      const Wa = n && Ht.closeSoft > 0.5;
      if (!pe && Xe === null && P.length > 1 && w.x > 4e-3 && !Wa) {
        const z = ui(Math.max(jt, c?.querySelectorAll(Un).length ?? 0));
        let C = P.length - 1;
        const $ = (_) => n ? Math.abs(_.open - 1) < 0.012 && Math.abs(_.cross - 1) < 0.012 && _.calm > 0.95 && Math.abs(_.rc) < 0.01 && _.drop > 0.995 : _.open >= 0.995 && _.bridge <= 0.02 && _.reveal >= z;
        for (; C > 0 && $(P[C]); ) C--;
        Xe = P[Math.min(C + 1, P.length - 1)].t;
      }
      if (pe && Xe !== null) {
        const z = Xe;
        P = P.filter((C) => C.t <= z), ce = z, Xe = null, w.v = m.v = S.v = v.v = y.v = 0, Je = w.x > 0.02;
      }
      if (Xe !== null) {
        if (Xe -= ve * (n ? Ht.closePace : Ca.closeSpeed / Math.max(Ca.openSpeed, 0.1)), Xe <= 0)
          return Xe = null, P = [], w.x = w.v = m.x = m.v = S.x = S.v = T.x = T.v = v.x = v.v = y.x = y.v = 0, Je = fe = Ct = !1, ha(0, ve, !0), Ut(), re(), Re = J;
        let z = P.length - 2;
        for (; z > 0 && P[z].t > Xe; ) z--;
        const C = P[z], $ = P[z + 1], _ = j((Xe - C.t) / Math.max($.t - C.t, 1e-4));
        return w.x = $e(C.open, $.open, _), v.x = $e(C.bridge, $.bridge, _), y.x = $e(C.rc, $.rc, _), m.x = $e(C.cross, $.cross, _), S.x = $e(C.calm, $.calm, _), T.x = $e(C.drop, $.drop, _), T.v = 0, w.v = m.v = S.v = v.v = y.v = 0, fe = C.snapped, Ct = qe, ha(0, ve, !1, $e(C.reveal, $.reveal, _)), Re = !0;
      }
      if (n) {
        const z = { omega: Wa ? Ht.closeSpeed : Ht.openSpeed * 1.5, zeta: 1 }, C = Math.max(Ht.weight, 0.1);
        pe && !Je && (Je = !0, w.x > 0.02 ? x = Math.max(Ht.openDelay, Ht.dropDelay) : (x = 0, y.v += Ht.kick / C)), pe || (Je = !1);
        const $ = pe === 1 && x < Ht.openDelay;
        pe && (x += ve);
        const _ = $ || xt(w, pe, pe ? { omega: Ht.openSpeed, zeta: Ht.openDamping } : z, ve), ee = $ || xt(m, pe, pe ? { omega: Ht.crossSpeed, zeta: Ht.crossDamping } : z, ve), be = $ || xt(S, pe, pe ? { omega: Ht.calmSpeed, zeta: 1 } : z, ve), ue = pe === 1 && x >= Ht.dropDelay, K = pe === 1 && !ue || xt(T, ue ? 1 : pe, pe ? { omega: Ht.dropSpeed, zeta: Math.min(Ht.dropDamping, 1) } : z, ve);
        let de = xt(y, 0, pe || J ? { omega: Ht.swingSpeed / Math.sqrt(C), zeta: Math.min(Ht.swingDamping, 0.999) } : z, ve);
        return de && Math.abs(y.x) < 6e-3 && Math.abs(y.v) < 0.02 && (y.x = y.v = 0, de = !1), ha(pe, ve, !1), !pe && Math.max(w.x, m.x, S.x) < 4e-3 ? ((w.x || m.x || S.x) && (de = J), w.x = w.v = m.x = m.v = S.x = S.v = T.x = T.v = 0, de || (y.x = y.v = 0, J = !1), (J || !O) && (Ut(), re()), O = !J, Re = J) : (O = !1, Re = _ || ee || be || de || K, pe && Re && P.length < 1500 && (ce += ve, P.push({ t: ce, open: w.x, bridge: 0, rc: y.x, reveal: Rt, snapped: !1, cross: m.x, calm: S.x, drop: T.x })), Re);
      }
      const Ia = Math.max(Ca.weight, 0.1), Jt = Ca.kick / Ia, p = xt(w, pe, pe ? { omega: Ca.openSpeed, zeta: Ca.openDamping } : { omega: Ca.closeSpeed, zeta: 0.7 }, ve), E = Ra && (pe ? w.x < Ca.detachAt : !0), B = xt(v, E ? 1 : 0, E || !pe ? kf : fe ? Sf : { omega: Ca.snapSpeed, zeta: 1 }, ve);
      pe && !Je && w.x > 0.02 && (Je = !0, y.v += Jt * 0.5), pe || (Je = fe = !1), Ct && !qe && pe && !fe && (fe = !0, y.v += Jt), !Ct && qe && !pe && (y.v += Jt * 0.5), Ct = qe;
      let G = xt(y, 0, { omega: Ca.recoilSpeed / Math.sqrt(Ia), zeta: Math.min(Ca.recoilDamping, 0.999) }, ve);
      G && Math.abs(y.x) < 6e-3 && Math.abs(y.v) < 0.02 && (y.x = y.v = 0, G = !1);
      const Y = ha(pe, ve, !1);
      return !pe && w.x < 4e-3 && Ut(), Re = p || B || G || Y, pe && Re && P.length < 1500 && (ce += ve, P.push({ t: ce, open: w.x, bridge: v.x, rc: y.x, reveal: Rt, snapped: fe, cross: 0, calm: 0, drop: 0 })), Re;
    }, rt = {
      canvas: X,
      ctx: ae,
      dirty: !0,
      visible: !1,
      // The light around a choice is the engine's on a growing surface; the others bring their own (see `light`).
      choices: l,
      // Shut, the control is a button, pulled after the pointer that holds it (see stepSwell).
      pull: !0,
      grow: 1,
      // The one place the springs advance; the popup's view reports the same answer.
      step: (ve, Le) => {
        const pe = dt(), Ra = Le || pe !== Wt && ot;
        Wt = pe;
        const Wa = Ce(ve, Ra);
        return Ue(ve, Ra) || Wa;
      },
      lens: (ve) => {
        ve && La();
        const Le = xa();
        if (!Le || (wa(Le), Le.onPanel || Le.grow && Le.parted && ft)) return null;
        const { a: pe } = Le, Ra = n ? Math.ceil(Math.abs(Ht.throw) * Ht.kick / (Math.sqrt(Math.max(Ht.weight, 0.1)) * Math.max(Ht.swingSpeed, 1))) : 0, Wa = Math.ceil(Math.max(0, Le.stretch.x - 1) * pe.width * 0.5), Ia = Math.ceil(Math.max(0, Le.stretch.y - 1) * pe.height * 0.5), Jt = {
          L: Math.floor(pe.left - Vs - Wa),
          T: Math.floor(pe.top - Vs - Ra - Ia),
          W: Math.ceil(pe.width + 2 * (Vs + Wa)) + 1,
          H: Math.ceil(pe.height * 1.8 + 2 * (Vs + Ia) + Ra) + 1
        }, p = Le.sc * Le.stretch.x, E = Le.sc * Le.stretch.y;
        kt(X, "transform-origin", `${pe.left + pe.width / 2 - Jt.L}px ${pe.top + pe.height / 2 - Jt.T}px`), kt(X, "scale", p === 1 && E === 1 ? "" : p === E ? (1 / p).toFixed(6) : `${(1 / p).toFixed(6)} ${(1 / E).toFixed(6)}`);
        const B = wf;
        return kt(
          X,
          "clip-path",
          Le.c && ft && !Le.parted ? `inset(${Le.seam.top - Jt.T - B}px ${Jt.L + Jt.W - Le.seam.right - B}px ${Jt.T + Jt.H - Le.seam.bottom - B}px ${Le.seam.left - Jt.L - B}px)` : ""
        ), {
          ...Ea(Jt, Le, Ie, re, Le.grow ? Le.card : 0),
          // What the control's rim mirrors while it is clear glass: the page around it. (Painted in its own fill it mirrors nothing, and neither does the surface: it is unlit.)
          reflection: fa(Jt, pe.height),
          blob: Le.parted ? void 0 : Le.blob,
          ...Ga(Le, Jt),
          left: Jt.L - pe.left - Le.edge.hostLeft,
          top: Jt.T - pe.top - Le.edge.hostTop
        };
      },
      drawn: () => {
        N || (N = !0, ne.dataset.glassReady = "");
      },
      lost: () => {
        N = !1, delete ne.dataset.glassReady, rt.grow = 1, delete ne.dataset.glassMorphing, c && (c.dataset.glassOff = ""), Ut();
      }
    };
    f = rt;
    const At = () => ne.matches(":disabled, [aria-disabled='true']"), ke = (ve) => {
      At() || ve.button > 0 || ps.has(ve) || (Qe = !0, xe(ve.clientX, ve.clientY), re());
    }, St = () => {
      Qe = !1, re();
    };
    let Lt = null;
    const Qt = (ve) => {
      if (ps.has(ve) || ve.button !== 0 || ve.pointerType === "touch" || !(ve.target instanceof Element)) return;
      const Le = ve.target.closest("[aria-haspopup]");
      !Le || !ne.contains(Le) || Le.matches(":disabled, [data-disabled], [aria-disabled='true']") || Le.getAttribute("aria-expanded") === "true" || dt() || (ve.stopPropagation(), Lt = { id: ve.pointerId, control: Le }, ke(ve));
    }, sa = (ve) => {
      const Le = Lt;
      if (!Le || ve.pointerId !== Le.id || (Lt = null, Qe = !1, re(), ve.type !== "pointerup" || !(ve.target instanceof Node) || !Le.control.contains(ve.target))) return;
      const pe = new PointerEvent("pointerdown", {
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        pointerId: ve.pointerId,
        pointerType: ve.pointerType,
        isPrimary: ve.isPrimary,
        button: 0,
        buttons: 1,
        // (As a mouse reports a press: one with no pressure reads as an assistive tool's.)
        pressure: 0.5,
        width: ve.width,
        height: ve.height,
        clientX: ve.clientX,
        clientY: ve.clientY,
        screenX: ve.screenX,
        screenY: ve.screenY,
        ctrlKey: ve.ctrlKey,
        shiftKey: ve.shiftKey,
        altKey: ve.altKey,
        metaKey: ve.metaKey
      });
      ps.add(pe), Le.control.dispatchEvent(pe), re();
    }, it = (ve) => {
      ve.pointerType !== "mouse" || At() || (Ge = !0, re());
    }, Tt = () => {
      Qe = Ge = !1, re();
    }, he = () => {
      ot = !0;
    }, Fe = () => {
      ot = !1;
    };
    addEventListener("keydown", he, { capture: !0 }), addEventListener("pointerdown", Fe, { capture: !0 }), ne.addEventListener("pointerdown", Qt, { capture: !0 }), addEventListener("pointerup", sa, { capture: !0 }), addEventListener("pointercancel", sa, { capture: !0 }), ne.addEventListener("pointerdown", ke), ne.addEventListener("pointerup", St), ne.addEventListener("pointercancel", St), ne.addEventListener("pointerenter", it), ne.addEventListener("pointerleave", Tt);
    const _e = new IntersectionObserver(([ve]) => {
      rt.visible = ve.isIntersecting, re();
    });
    _e.observe(ne);
    const Ft = new ResizeObserver(re);
    Ft.observe(ne);
    const Bt = (ve) => {
      if (!(ve.target instanceof Element))
        for (const Le of [...Se, za]) Le && (Le.scrolled = !0);
      f && (f.repaint = !0), M && (M.repaint = !0), De.wake();
    };
    return addEventListener("scroll", Bt, { passive: !0, capture: !0 }), De.add(rt), () => {
      removeEventListener("keydown", he, { capture: !0 }), removeEventListener("pointerdown", Fe, { capture: !0 }), ne.removeEventListener("pointerdown", Qt, { capture: !0 }), removeEventListener("pointerup", sa, { capture: !0 }), removeEventListener("pointercancel", sa, { capture: !0 }), ne.removeEventListener("pointerdown", ke), ne.removeEventListener("pointerup", St), ne.removeEventListener("pointercancel", St), ne.removeEventListener("pointerenter", it), ne.removeEventListener("pointerleave", Tt);
      for (const ve of ["--glass-sway-y", "--glass-sway-sx", "--glass-sway-sy", "--glass-label", "--glass-label-blur", "--glass-lit"]) ne.style.removeProperty(ve);
      delete ne.dataset.glassAnchor, delete ne.dataset.glassMorphing, se(""), Qe = Ge = !1, De.remove(rt), ae.clearRect(0, 0, X.width, X.height), _e.disconnect(), Ft.disconnect(), removeEventListener("scroll", Bt, { capture: !0 });
      for (const ve of Se) clearTimeout(ve.timer);
      delete ne.dataset.glassReady, delete ne.dataset.glassTone, f = null, i = null, Re = !1, c && (c.dataset.glassOff = ""), Ut();
    };
  };
  let za = null;
  return { setTrigger: Ha, setPanel: (X, ne, ae) => {
    const De = X?.parentElement, Ie = X?.getContext("2d");
    if (!X || !De || !Ie) return () => {
    };
    const Se = ko();
    if (!Se)
      return De.dataset.glassOff = "", () => {
        delete De.dataset.glassOff;
      };
    r = Se, c = De, De.toggleAttribute("data-glass-off", !i), h = ne;
    const Ce = za = mi(), rt = {
      canvas: X,
      ctx: Ie,
      dirty: !0,
      // An open surface is drawn from its first frame: the observer below answers a frame late,
      // and a morphing surface is the only canvas its control has by then.
      visible: De.hasAttribute("data-open"),
      // The light around a choice is the engine's on a growing surface; the others bring their own (see `light`).
      choices: l,
      step: () => Re,
      lens: (Tt) => {
        Tt && La();
        const he = xa();
        if (!he?.c || he.t < 4e-3 && !dt())
          return ft = !1, null;
        const { a: Fe, c: _e } = he, Ft = Math.floor(Math.min(Fe.left, _e.left) - Nn), Bt = n ? u * Ht.drop : 0, ve = Math.floor(Math.min(Fe.top, _e.top) - Nn - Math.max(Bt, 0)), Le = { L: Ft, T: ve, W: Math.ceil(Math.max(Fe.right, _e.right) + Nn - Ft), H: Math.ceil(Math.max(Fe.bottom, _e.bottom) + yf + Math.max(-Bt, 0) - ve) }, pe = he.seam.left - Ft, Ra = he.seam.top - ve;
        if (kt(X, "clip-path", he.parted || he.morph ? "" : `path(evenodd,"M0 0H${Le.W}V${Le.H}H0Z M${pe} ${Ra}H${he.seam.right - Ft}V${he.seam.bottom - ve}H${pe}Z")`), ae && he.blob) {
          const Jt = he.body.cx + he.blob.x, p = he.body.cy + he.blob.y;
          kt(
            ae,
            "inset",
            `${(p - he.blob.hy - _e.top - he.edge.top).toFixed(1)}px ${(_e.right - Jt - he.blob.hx - he.edge.left).toFixed(1)}px ${(_e.bottom - p - he.blob.hy - he.edge.top).toFixed(1)}px ${(Jt - he.blob.hx - _e.left - he.edge.left).toFixed(1)}px`
          ), kt(ae, "border-radius", `${he.blob.r.toFixed(1)}px`), kt(ae, "opacity", he.out.toFixed(3));
        }
        const Wa = he.parted && he.blob && !he.grow ? {
          cx: he.body.cx + he.blob.x - Le.L,
          cy: he.body.cy + he.blob.y - Le.T,
          hx: he.blob.hx,
          hy: he.blob.hy,
          radius: he.blob.r,
          blob: void 0,
          // The same light, seen from the surface's own centre.
          // (A light kept to the control never reaches it.)
          glow: he.lit && he.lit.blob ? { ...he.lit, x: he.lit.x - he.blob.x, y: he.lit.y - he.blob.y, halo: { around: "body", amount: he.out * he.lit.spill } } : void 0,
          // Where this lens is on screen: the engine's light of a press (LIGHT) is measured from here.
          screenX: he.body.cx + he.blob.x,
          screenY: he.body.cy + he.blob.y
        } : {}, Ia = !he.parted && !he.morph && f ? f : void 0;
        return he.grow ? { ...Ea(Le, he, Ce, re, he.card), ...Ga(he, Le), reflection: he.parted ? void 0 : fa(Le, Fe.height), lightOf: Ia, left: Ft - _e.left - he.edge.left, top: ve - _e.top - he.edge.top } : { ...Ea(Le, he, Ce, re, he.parted ? 1 : he.morph ? he.card : 0), ...Wa, lightOf: Ia, left: Ft - _e.left - he.edge.left, top: ve - _e.top - he.edge.top };
      },
      drawn: () => {
        ft || (ft = !0, f && (f.dirty = !0));
      },
      lost: () => {
        De.dataset.glassOff = "";
      }
    };
    M = rt;
    const At = (Tt) => !!Tt && !Tt.matches("[data-disabled], [aria-disabled='true']"), ke = (Tt) => {
      Tt.button > 0 || !(Tt.target instanceof Element) || !At(Tt.target.closest(di)) || (xe(Tt.clientX, Tt.clientY, 1, !0), re());
    }, St = (Tt) => {
      if (Tt.key !== "Enter" && Tt.key !== " ") return;
      const he = document.activeElement?.closest(di) ?? De.querySelector(`${Un}[data-highlighted]`);
      if (!At(he) || !De.contains(he)) return;
      const Fe = he.getBoundingClientRect();
      xe(Fe.left + Fe.width / 2, Fe.top + Fe.height / 2, 1, !0), re();
    };
    De.addEventListener("pointerdown", ke), De.addEventListener("keydown", St);
    const Lt = /--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g, Qt = new MutationObserver((Tt) => {
      const he = (De.getAttribute("style") ?? "").replace(Lt, "");
      if (Tt.every((Fe) => Fe.attributeName === "style")) {
        Tt.some((Fe) => (Fe.oldValue ?? "").replace(Lt, "") !== he) && (f && (f.repaint = !0), rt.repaint = !0, Se.wake());
        return;
      }
      dt() && (rt.visible = !0), re();
    });
    Qt.observe(De, { attributes: !0, attributeOldValue: !0, attributeFilter: ["data-open", "data-closed", "data-ending-style", "data-side", "style"] });
    const sa = new ResizeObserver(re);
    sa.observe(De);
    const it = new IntersectionObserver(([Tt]) => {
      rt.visible = Tt.isIntersecting, re();
    });
    return it.observe(De), Se.add(rt), re(), () => {
      Se.remove(rt), De.removeEventListener("pointerdown", ke), De.removeEventListener("keydown", St), Ie.clearRect(0, 0, X.width, X.height), Qt.disconnect(), sa.disconnect(), it.disconnect(), delete De.dataset.glassTone, delete De.dataset.glassOff, M = null, clearTimeout(Ce.timer), za = null, ft = !1, c = null, h = null, re();
    };
  }, setTempo: (X) => {
    s = X, i && (X ? i.dataset.glassTempo = X : delete i.dataset.glassTempo);
  } };
}
const Dl = "[position-try-fallbacks:none]! data-[side=bottom]:-translate-y-1/2 data-[side=top]:translate-y-1/2 data-[side=bottom]:[transform:translateY(calc(var(--anchor-height)*-0.5))] data-[side=top]:[transform:translateY(calc(var(--anchor-height)*0.5))]", Nl = "data-[side=bottom]:[transform:translateY(calc(var(--anchor-height)*-1))] data-[side=top]:[transform:translateY(var(--anchor-height))]";
function Mr(e) {
  const t = Pe(() => {
    const { matchWidth: a = !1, opening: s = "stretch", from: o = "top" } = e();
    return $f(a, s, o);
  });
  return Vi(() => t.value.setTempo(e().tempo)), t;
}
function Ul() {
  if (Ds(), document.getElementById("liquid-glass-popup")) return;
  const e = document.createElement("style");
  e.id = "liquid-glass-popup", e.textContent = Pf, document.head.append(e);
}
const vs = /* @__PURE__ */ qt({
  __name: "GlassPopupAnchor",
  props: {
    popup: {}
  },
  setup(e) {
    const t = e, a = Kt();
    return io(Ul), mt(() => [a.value, t.popup], ([s, o], n, l) => {
      s && l(o.setTrigger(s));
    }, { flush: "post" }), (s, o) => (L(), V("canvas", {
      ref_key: "canvas",
      ref: a,
      "aria-hidden": "true",
      style: { position: "absolute", "z-index": "-1", "max-width": "none", "pointer-events": "none", width: "0", height: "0" }
    }, null, 512));
  }
}), Bf = {
  key: 0,
  class: "inline-flex items-center"
}, zf = ["aria-hidden"], If = ["aria-hidden"], Of = ["aria-hidden"], Xn = "duration-[320ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:transition-none", Wl = /* @__PURE__ */ qt({
  __name: "GlassReveal",
  props: {
    word: {},
    shown: { type: Boolean },
    keep: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e, a = Kt(), s = Kt(), o = Dt(), n = Pe(() => "max(var(--glass-open, 0), " + Number(t.shown) + ")"), l = "col-start-1 row-start-1 transition-opacity " + Xn;
    return mt([a, s, () => t.keep], ([u, r], i, c) => {
      if (!u) return;
      const h = () => {
        const M = parseFloat(getComputedStyle(u).width), w = r ? parseFloat(getComputedStyle(r).width) : 0;
        M > 0 && (w > 0 || !r) && (M !== o.value?.word || w !== o.value.icon) && (o.value = { word: M, icon: w });
      };
      h();
      const f = new ResizeObserver(h);
      f.observe(u), r && f.observe(r), c(() => f.disconnect());
    }, { flush: "post" }), (u, r) => e.keep ? (L(), V("span", Bf, [
      Nt(u.$slots, "default"),
      W("span", {
        "aria-hidden": !e.shown,
        class: Oe(["block overflow-hidden [interpolate-size:numeric-only] transition-[width,opacity]", Xn]),
        style: lt(o.value ? { width: "calc(" + o.value.word + "px * " + n.value + ")", opacity: n.value } : { maxWidth: "calc(999px * " + n.value + ")", opacity: n.value })
      }, [
        W("span", {
          ref_key: "text",
          ref: a,
          class: "block w-max ps-[var(--glass-gap,0.5em)] whitespace-nowrap"
        }, We(e.word), 513)
      ], 12, zf)
    ])) : (L(), V("span", {
      key: 1,
      class: Oe(["relative grid items-center overflow-hidden [interpolate-size:numeric-only] transition-[width]", Xn]),
      style: lt({ width: o.value ? (e.shown ? o.value.word : o.value.icon) + "px" : void 0 })
    }, [
      W("span", {
        "aria-hidden": !e.shown,
        class: Oe(["block", [l, o.value || e.shown ? "" : "w-0"]]),
        style: lt({ opacity: e.shown ? 1 : 0 })
      }, [
        W("span", {
          ref_key: "text",
          ref: a,
          class: "block w-max whitespace-nowrap"
        }, We(e.word), 513)
      ], 14, If),
      W("span", {
        ref_key: "mark",
        ref: s,
        "aria-hidden": e.shown,
        class: Oe(["flex w-max items-center justify-self-start", l]),
        style: lt({ opacity: e.shown ? 0 : 1 })
      }, [
        Nt(u.$slots, "default")
      ], 12, Of)
    ], 4));
  }
}), hn = /* @__PURE__ */ Symbol("GlassMenu popup"), kr = /* @__PURE__ */ Symbol("GlassButtonGroup popup"), Df = 1200, Nf = "bg-white text-neutral-900", Uf = "duration-[320ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:transition-none", Qg = /* @__PURE__ */ qt({
  __name: "GlassButtonGroup",
  props: {
    options: {},
    label: {},
    orientation: { default: "horizontal" },
    disabled: { type: Boolean },
    loop: { type: Boolean },
    size: { default: "md" },
    material: { default: "tinted" },
    tint: {},
    tempo: {},
    popup: {}
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const a = {
      sm: { pad: "p-0.5", stacked: "rounded-[16px]" },
      md: { pad: "p-1", stacked: "rounded-[20px]" },
      lg: { pad: "p-1", stacked: "rounded-[24px]" }
    }, s = { sm: "h-3.5", md: "h-4", lg: "h-5" }, o = {
      sm: "h-7 min-w-7 gap-1.5 px-3 text-[13px] [&_svg]:size-3.5",
      md: "h-8 min-w-8 gap-2 px-3.5 text-sm [&_svg]:size-4",
      lg: "h-10 min-w-10 gap-2 px-4.5 text-[15px] [&_svg]:size-[18px]"
    }, n = { sm: 12, md: 14, lg: 18 }, l = { sm: 6, md: 8, lg: 8 }, u = { shadowOffset: 0.35, shadowSoftness: 0.35 }, r = {
      // Text follows the glass's own tone once it draws, so it reads on any backdrop.
      clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
      tinted: ""
    }, i = e, c = t, h = Is(), f = Pe(() => i.orientation === "vertical"), M = Kt(), w = Pe(() => i.popup ?? M.value), v = Dt("");
    let y;
    $o(() => clearTimeout(y));
    const m = () => {
      const b = String(h.class ?? ""), R = i.material === "tinted" && !/(^|\s)!?bg-/.test(b) ? Nf : "", d = /(^|\s)!?rounded-/.test(b) ? "" : f.value ? a[i.size].stacked : "rounded-full";
      return `inline-flex shrink-0 ${f.value ? "flex-col items-stretch" : "items-center"} ${d} ${a[i.size].pad} font-semibold whitespace-nowrap select-none ${r[i.material]} ${R}`;
    }, S = Pe(() => `inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full ${o[i.size]} outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg]:shrink-0`);
    gn(kr, {
      itemClass: S,
      register(b) {
        return M.value = b, () => {
          M.value === b && (M.value = void 0);
        };
      }
    });
    function k(b, R, d, x = 0) {
      const T = b.currentTarget;
      clearTimeout(y);
      const A = () => {
        (d || v.value === R) && (v.value = d ? R : ""), Vo(T.closest('[role="toolbar"]') ?? T.closest("[data-glass-host]") ?? T);
      };
      x ? y = setTimeout(A, x) : A();
    }
    function g(b) {
      return { "--glass-gap": l[i.size] + "px", paddingInline: `calc(${n[i.size]}px * max(var(--glass-open, 0), ${+(v.value === b)}))` };
    }
    return (b, R) => (L(), Ze(U(gc), {
      orientation: e.orientation,
      disabled: e.disabled,
      loop: e.loop,
      "data-glass-host": "",
      "data-glass-tempo": e.tempo,
      "aria-label": e.label,
      class: Oe(m()),
      "data-glass-fill": w.value && e.material === "tinted" ? "" : void 0
    }, {
      default: Ee(() => [
        w.value ? (L(), Ze(vs, {
          key: 0,
          popup: w.value
        }, null, 8, ["popup"])) : (L(), Ze(So, {
          key: 1,
          material: e.material,
          tint: e.tint,
          optics: f.value ? u : void 0
        }, null, 8, ["material", "tint", "optics"])),
        Nt(b.$slots, "default", {}, () => [
          (L(!0), V(Yt, null, va(e.options, (d) => (L(), V(Yt, {
            key: d.value
          }, [
            d.separator ? (L(), Ze(U(vc), {
              key: 0,
              class: Oe(["shrink-0 bg-current opacity-20", f.value ? "mx-2.5 my-0.5 h-px" : ["mx-0.5 w-px", s[e.size]]])
            }, null, 8, ["class"])) : at("", !0),
            He(U(Yi), {
              type: "button",
              disabled: d.disabled,
              "aria-label": d.reveal,
              class: Oe(["glass-native", [S.value, d.reveal ? "transition-[padding] " + Uf : ""]]),
              style: lt(d.reveal ? g(d.value) : void 0),
              onClick: (x) => c("select", d.value),
              onPointerenter: (x) => d.reveal && k(x, d.value, !0),
              onPointerleave: (x) => d.reveal && k(x, d.value, !1, x.pointerType === "touch" ? Df : 0),
              onFocus: (x) => d.reveal && x.currentTarget.matches(":focus-visible") && k(x, d.value, !0),
              onBlur: (x) => d.reveal && k(x, d.value, !1)
            }, {
              default: Ee(() => [
                d.reveal ? (L(), Ze(Wl, {
                  key: 0,
                  word: d.reveal,
                  shown: v.value === d.value,
                  keep: ""
                }, {
                  default: Ee(() => [
                    Nt(b.$slots, "icon", { option: d }, () => [
                      da(We(d.label), 1)
                    ])
                  ]),
                  _: 2
                }, 1032, ["word", "shown"])) : (L(), Ze(U(Cs), { key: 1 }, {
                  default: Ee(() => [
                    da(We(d.label), 1)
                  ]),
                  _: 2
                }, 1024))
              ]),
              _: 2
            }, 1032, ["disabled", "aria-label", "class", "style", "onClick", "onPointerenter", "onPointerleave", "onFocus", "onBlur"])
          ], 64))), 128))
        ])
      ]),
      _: 3
    }, 8, ["orientation", "disabled", "loop", "data-glass-tempo", "aria-label", "class", "data-glass-fill"]));
  }
}), Wf = "0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)", gi = 0.62, Gf = 3, bn = /* @__PURE__ */ qt({
  __name: "GlassCard",
  props: {
    material: { default: "clear" },
    tint: {},
    blur: { default: Gf },
    live: { type: Boolean, default: !1 },
    swell: { type: Boolean, default: !1 },
    optics: {},
    except: {}
  },
  setup(e) {
    const t = {
      bendMode: "bezel",
      borderColor: "#ffffff",
      borderAlpha: 0.32,
      borderWidth: 0.95,
      outlineColor: "#000000",
      outlineAlpha: 0,
      outlineWidth: 0.1,
      frostMix: 1,
      frostEdge: 1,
      saturation: 1.5,
      refraction: 2.15,
      bendDepth: 0.34,
      bendCurve: 12,
      dispersion: 0.32,
      magnify: 0,
      rimShine: 0.74,
      rim: 0.85,
      inner: 0.55,
      mirror: 1.15,
      cursorLight: !1,
      shadow: 0
    }, a = { tintColor: "#20232b", tint: 0.64, borderColor: "#ffffff", borderAlpha: 0.45, outlineColor: "#000000", outlineAlpha: 0.17 }, s = {
      // Text follows the glass's own tone once it draws, so it reads on any backdrop.
      clear: "border border-white/32 bg-white/(--glass-card-tint) text-neutral-900 backdrop-blur-(--glass-card-blur) backdrop-saturate-150 dark:border-white/45 dark:bg-[#20232b]/(--glass-card-tint-dark) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
      tinted: ""
    }, o = e, n = Is(), l = () => /(^|\s)!?rounded-/.test(String(n.class ?? "")) ? "" : "rounded-[28px]", u = Pe(() => ({
      "--glass-card-tint": `${Math.min(1, Math.max(0, o.tint ?? gi)) * 100}%`,
      "--glass-card-tint-dark": `${Math.min(1, Math.max(0, o.tint ?? a.tint)) * 100}%`,
      "--glass-card-blur": `${Math.max(0, o.blur)}px`
    })), r = Pe(() => ({
      ...t,
      light: o.material === "clear" ? 0.55 : 0,
      ...o.optics,
      dark: {
        tintColor: a.tintColor,
        tint: o.tint ?? a.tint,
        borderColor: o.optics?.borderColor ?? a.borderColor,
        borderAlpha: o.optics?.borderAlpha ?? a.borderAlpha,
        outlineColor: o.optics?.outlineColor ?? a.outlineColor,
        outlineAlpha: o.optics?.outlineAlpha ?? a.outlineAlpha,
        ...o.optics?.dark
      }
    }));
    return (i, c) => (L(), V("div", {
      "data-glass-host": "",
      class: Oe([l(), s[e.material]]),
      style: lt(u.value)
    }, [
      He(So, {
        material: e.material,
        tint: e.tint ?? gi,
        blur: e.blur,
        live: e.live,
        swell: e.swell,
        pull: !1,
        optics: r.value,
        except: e.except
      }, null, 8, ["material", "tint", "blur", "live", "swell", "optics", "except"]),
      W("span", {
        "aria-hidden": "true",
        class: "pointer-events-none absolute inset-0 rounded-[inherit]",
        style: lt({ zIndex: -2, boxShadow: `var(--glass-card-shadow, ${Wf})` })
      }, null, 4),
      Nt(i.$slots, "default")
    ], 6));
  }
}), Xf = ["data-vertical"], _f = /* @__PURE__ */ qt({
  __name: "GlassCarouselIndicator",
  props: {
    page: {},
    count: {},
    vertical: { type: Boolean }
  },
  setup(e) {
    const t = e, a = Kt();
    return mt(a, (s, o, n) => {
      if (!s?.parentElement) return;
      const l = s, u = s.parentElement, r = matchMedia("(prefers-reduced-motion: reduce)"), i = { x: 0, v: 0 }, c = { x: 0, v: 0 }, h = { x: 0, v: 0 };
      let f = 0, M = 0, w = 1, v = 0, y = 0;
      function m() {
        const x = j(h.x), T = j(h.x, -0.12, 1.12), A = 1 + 0.78 * T, O = 1 + 0.26 * T, F = `${50 + w * 36 * x}%`;
        l.style.translate = `${i.x}px ${c.x}px`;
        const D = t.vertical ? `${O}, ${A}` : `${A}, ${O}`;
        l.style.transform = `translate(-50%, -50%) scale(${D})`, x > 3e-3 ? (l.style.setProperty("--indicator-glass", x.toFixed(3)), l.style.setProperty("--indicator-shine", F)) : (l.style.removeProperty("--indicator-glass"), l.style.removeProperty("--indicator-shine"));
      }
      const S = () => {
        cancelAnimationFrame(v), v = 0;
      };
      function k(x) {
        const T = Math.max(0, (x - y) / 1e3);
        y = x;
        const A = xt(i, f, ga.slide, T), O = xt(c, M, ga.slide, T), F = t.vertical ? c.v : i.v;
        Math.abs(F) > 20 && (w = Math.sign(F));
        const D = xt(h, j(Math.abs(F) / 160), ga.press, T);
        m(), v = A || O || D ? requestAnimationFrame(k) : 0;
      }
      function g(x) {
        const T = u.querySelector(`[data-carousel-page="${t.page}"]`);
        if (!T) {
          S(), delete l.dataset.positioned;
          return;
        }
        if (f = T.offsetLeft + T.offsetWidth / 2, M = T.offsetTop + T.offsetHeight / 2, x && "positioned" in l.dataset && !r.matches) {
          !v && (f !== i.x || M !== c.x) && (y = performance.now(), v = requestAnimationFrame(k));
          return;
        }
        S(), i.x = f, c.x = M, i.v = c.v = 0, h.x = h.v = 0, m(), l.dataset.positioned = "";
      }
      const b = () => g(!1), R = mt(() => [t.page, t.count, t.vertical], () => g(!0), { flush: "post", immediate: !0 }), d = new ResizeObserver(b);
      d.observe(u), r.addEventListener("change", b), n(() => {
        R(), d.disconnect(), r.removeEventListener("change", b), S();
      });
    }, { flush: "post" }), (s, o) => (L(), V("span", {
      ref_key: "indicator",
      ref: a,
      class: "glass-carousel-indicator",
      "data-vertical": e.vertical || void 0,
      "aria-hidden": "true"
    }, null, 8, Xf));
  }
}), Hf = /* @__PURE__ */ Uo(_f, [["__scopeId", "data-v-1bee3884"]]), qf = {
  key: 0,
  class: "glass-carousel-filter",
  "aria-hidden": "true",
  focusable: "false",
  width: "0",
  height: "0"
}, Vf = ["href"], Yf = ["scale"], Kf = { class: "glass-carousel-frame" }, jf = { class: "glass-carousel-screen" }, Zf = { class: "glass-carousel-face" }, Qf = { class: "glass-carousel-control-shell" }, Jf = {
  key: 0,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2.5",
  "stroke-linecap": "round",
  "aria-hidden": "true"
}, e0 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": "true"
}, t0 = { class: "glass-carousel-dot-row" }, a0 = /* @__PURE__ */ qt({
  __name: "GlassCarousel",
  props: /* @__PURE__ */ ro({
    items: {},
    label: {},
    orientation: { default: "horizontal" },
    defaultPage: {},
    height: { default: "20rem" },
    slideSize: {},
    loop: { type: Boolean },
    fade: { type: Boolean, default: !0 },
    bend: { type: Boolean },
    interval: {},
    autoplay: { type: Boolean },
    labels: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, a = bo(e, "modelValue"), s = Dt(t.autoplay), o = Dt(), n = Dt(!1);
    let l;
    const u = Pe(() => t.orientation === "vertical"), r = Pe(() => t.items.length > 1), i = Pe(() => t.bend && r.value), c = `glass-carousel-bend-${vn()}`, h = Pe(() => {
      const S = [[0, 224], [4, 185], [9, 141], [14, 128], [86, 128], [91, 115], [96, 71], [100, 32]].map(([k, g]) => {
        const b = u.value ? 128 : g, R = u.value ? g : 128;
        return `<stop offset="${k}%" stop-color="rgb(${b},${R},128)"/>`;
      }).join("");
      return "data:image/svg+xml," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">
      <linearGradient id="bend" x2="${u.value ? 0 : 1}" y2="${u.value ? 1 : 0}">
        ${S}
      </linearGradient>
      <rect width="100" height="100" fill="url(#bend)"/>
    </svg>
  `);
    }), f = Pe(() => r.value && (t.autoplay || t.interval !== void 0)), M = Pe(() => {
      const m = t.interval ?? 5e3;
      return Number.isFinite(m) && m > 0 ? m : 5e3;
    }), w = (m) => typeof m == "number" ? `${m}px` : m, v = ["previous", "next"];
    mt(f, (m) => {
      m || (s.value = !1);
    }), mt(() => t.autoplay, (m) => {
      s.value = m;
    });
    function y() {
      n.value = !0;
    }
    return mt(o, (m) => {
      if (l?.disconnect(), !(!m || n.value)) {
        if (typeof IntersectionObserver > "u") {
          y();
          return;
        }
        l = new IntersectionObserver(([S]) => {
          S.isIntersecting && (l?.disconnect(), y());
        }), l.observe(m);
      }
    }, { flush: "post" }), io(() => {
      matchMedia("(prefers-reduced-motion: reduce)").matches && (s.value = !1);
    }), $o(() => {
      l?.disconnect();
    }), (m, S) => (L(), Ze(U(bc), {
      modelValue: a.value,
      "onUpdate:modelValue": S[0] || (S[0] = (k) => a.value = k),
      playing: s.value,
      "onUpdate:playing": S[1] || (S[1] = (k) => s.value = k),
      class: "glass-carousel",
      "data-vertical": u.value || void 0,
      "data-fade": e.fade && r.value || void 0,
      "data-arrived": n.value || void 0,
      style: lt({
        "--glass-carousel-height": w(e.height),
        "--glass-carousel-slide-size": e.slideSize === void 0 ? void 0 : w(e.slideSize)
      }),
      orientation: e.orientation,
      "aria-label": e.label,
      "default-page": e.defaultPage,
      interval: M.value,
      loop: e.loop,
      align: "center",
      "slides-per-page": 1,
      drag: r.value
    }, {
      default: Ee(() => [
        i.value ? (L(), V("svg", qf, [
          W("filter", {
            id: c,
            x: "0",
            y: "0",
            width: "100%",
            height: "100%",
            "color-interpolation-filters": "sRGB"
          }, [
            W("feImage", {
              href: h.value,
              x: "0",
              y: "0",
              width: "100%",
              height: "100%",
              preserveAspectRatio: "none",
              result: "bend"
            }, null, 8, Vf),
            W("feDisplacementMap", {
              in: "SourceGraphic",
              in2: "bend",
              scale: u.value ? 22 : 29,
              xChannelSelector: "R",
              yChannelSelector: "G"
            }, null, 8, Yf)
          ])
        ])) : at("", !0),
        W("div", Kf, [
          W("div", jf, [
            W("div", {
              class: "glass-carousel-optics",
              style: lt(i.value ? { filter: `url(#${c})` } : void 0)
            }, [
              He(U(xc), { class: "glass-carousel-viewport" }, {
                default: Ee(() => [
                  He(U(wc), {
                    class: "glass-carousel-track",
                    "data-glass-snapshot-overflow": ""
                  }, {
                    default: Ee(() => [
                      (L(!0), V(Yt, null, va(e.items, (k, g) => (L(), Ze(U(yc), {
                        key: k.id,
                        "aria-label": k.label,
                        class: "glass-carousel-item"
                      }, {
                        default: Ee(() => [
                          W("div", Zf, [
                            Nt(m.$slots, "default", {
                              item: k,
                              index: g
                            }, () => [
                              da(We(k.label), 1)
                            ], !0)
                          ])
                        ]),
                        _: 2
                      }, 1032, ["aria-label"]))), 128))
                    ]),
                    _: 3
                  })
                ]),
                _: 3
              })
            ], 4)
          ]),
          r.value ? (L(), V(Yt, { key: 0 }, va(v, (k) => He(Ya(k === "previous" ? U(Mc) : U(kc)), {
            key: k,
            "aria-label": e.labels?.[k] ?? (k === "previous" ? "Previous slide" : "Next slide")
          }, {
            render: Ee(({ props: g }) => [
              He(as, Ta({ ref_for: !0 }, g, {
                tint: u.value ? void 0 : 0.3,
                pull: !1,
                class: ["glass-carousel-arrow glass-carousel-chrome", `is-${k}`]
              }), {
                default: Ee(() => [...S[2] || (S[2] = [
                  W("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2",
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "aria-hidden": "true"
                  }, [
                    W("path", { d: "m9 5 7 7-7 7" })
                  ], -1)
                ])]),
                _: 1
              }, 16, ["tint", "class"])
            ]),
            _: 2
          }, 1032, ["aria-label"])), 64)) : at("", !0)
        ]),
        r.value ? (L(), V("div", {
          key: 1,
          ref_key: "controls",
          ref: o,
          class: "glass-carousel-controls"
        }, [
          W("div", Qf, [
            f.value ? (L(), Ze(U(Sc), {
              key: 0,
              "aria-label": s.value ? e.labels?.pause ?? "Pause slideshow" : e.labels?.play ?? "Play slideshow"
            }, {
              render: Ee(({ props: k }) => [
                He(as, Ta(k, { class: "glass-carousel-play glass-carousel-chrome" }), {
                  default: Ee(() => [
                    s.value ? (L(), V("svg", Jf, [...S[3] || (S[3] = [
                      W("path", { d: "M9 6v12m6-12v12" }, null, -1)
                    ])])) : (L(), V("svg", e0, [...S[4] || (S[4] = [
                      W("path", { d: "M9 5.8a.75.75 0 0 0-1.15.63v11.14a.75.75 0 0 0 1.15.63l8.6-5.57a.75.75 0 0 0 0-1.26Z" }, null, -1)
                    ])]))
                  ]),
                  _: 1
                }, 16)
              ]),
              _: 1
            }, 8, ["aria-label"])) : at("", !0),
            W("div", {
              class: Oe(["glass-carousel-pill glass-carousel-chrome", { "has-play": f.value }]),
              "data-glass-host": ""
            }, [
              He(So, { swell: !1 }),
              He(U(Tc), {
                "aria-label": e.labels?.pages ?? "Choose a slide",
                "aria-orientation": e.orientation,
                class: "glass-carousel-dots"
              }, {
                default: Ee(({ state: k }) => [
                  W("div", t0, [
                    He(Hf, {
                      page: k.page,
                      count: k.pageCount ?? 0,
                      vertical: u.value
                    }, null, 8, ["page", "count", "vertical"]),
                    (L(!0), V(Yt, null, va(k.pageCount ?? 0, (g) => (L(), Ze(U(Ec), {
                      key: g,
                      page: g,
                      "data-carousel-page": g,
                      "aria-label": `${e.labels?.page ?? "Slide"} ${g}`,
                      class: "glass-carousel-dot"
                    }, {
                      default: Ee(() => [...S[5] || (S[5] = [
                        W("span", {
                          class: "glass-carousel-dot-mark",
                          "aria-hidden": "true"
                        }, null, -1)
                      ])]),
                      _: 1
                    }, 8, ["page", "data-carousel-page", "aria-label"]))), 128))
                  ])
                ]),
                _: 1
              }, 8, ["aria-label", "aria-orientation"])
            ], 2)
          ])
        ], 512)) : at("", !0)
      ]),
      _: 3
    }, 8, ["modelValue", "playing", "data-vertical", "data-fade", "data-arrived", "style", "orientation", "aria-label", "default-page", "interval", "loop", "drag"]));
  }
}), Jg = /* @__PURE__ */ Uo(a0, [["__scopeId", "data-v-6f48a899"]]);
function fn(e, t, a, s, o, n) {
  const l = Math.max(0, Math.min(n, s / 2, o / 2));
  e.beginPath(), e.roundRect(t, a, Math.max(s, 0), Math.max(o, 0), l);
}
function Gl(e, t) {
  const { x: a, y: s, length: o, height: n, fillEnd: l } = t;
  fn(e, a, s - n / 2, o, n, n / 2), e.fillStyle = t.track, e.fill();
  const u = Math.max(a + n, l);
  l <= a || (t.fillOpacity ?? 1) <= 0 || (e.save(), e.globalAlpha = t.fillOpacity ?? 1, fn(e, a, s - n / 2, u - a, n, n / 2), e.fillStyle = t.accent, e.fill(), e.restore());
}
function Sr(e, t) {
  return {
    ...e,
    refraction: e.refraction * t,
    restRefraction: e.restRefraction * t,
    bevelWidth: e.bevelWidth * t,
    shadowSoftness: e.shadowSoftness * t,
    shadowOffset: e.shadowOffset * t
  };
}
function Jo(e, t, a, s, o) {
  const n = e.x - t;
  if (s > 0.9995) {
    const u = e.v + a * n, r = Math.exp(-a * o);
    e.x = t + (n + u * o) * r, e.v = (e.v - a * u * o) * r;
  } else {
    const u = a * Math.sqrt(1 - s * s), r = (e.v + s * a * n) / u, i = Math.exp(-s * a * o), c = Math.cos(u * o), h = Math.sin(u * o), f = (n * c + r * h) * i;
    e.x = t + f, e.v = i * u * (r * c - n * h) - s * a * f;
  }
  const l = Math.abs(e.x - t) < 5e-4 * Math.max(1, Math.abs(t)) && Math.abs(e.v) < 5e-3;
  return l && (e.x = t, e.v = 0), !l;
}
const bs = { omega: 16, zeta: 0.6 }, yo = (e, t, a) => e + (t - e) * a, es = (e) => Math.max(0, Math.min(1, e)), xn = {
  refraction: 37,
  restRefraction: 6,
  bevelWidth: 62,
  cornerRadius: 126,
  magnification: 0,
  dispersion: 0.12,
  blurCenter: 0.35,
  blurEdge: 2.2,
  frostBlur: 4,
  rimIntensity: 0.55,
  topReflection: 0.3,
  innerShading: 0.1,
  causticStrength: 0.08,
  shadowOpacity: 0.12,
  shadowSoftness: 34,
  shadowOffset: 22
};
function Tr(e, t, a, s, o = xn) {
  const n = Math.max(-0.12, Math.min(1.15, e)), l = es(e), u = yo(t.w / 2, a.w / 2, n), r = yo(t.h / 2, a.h / 2, n), i = s * (1 - l), c = 1 - i;
  return {
    hx: u,
    hy: r,
    radius: Math.min(yo(t.h / 2, o.cornerRadius, l), Math.min(u, r) - 1),
    bevel: Math.max(yo(t.h * 0.42, o.bevelWidth, l), 2),
    refract: yo(o.restRefraction, o.refraction, l) * yo(0.06, 1, c),
    mag: o.magnification * l,
    disp: o.dispersion * c,
    blurCenter: yo(o.blurCenter, o.frostBlur, i),
    blurEdge: yo(o.blurEdge, o.frostBlur, i),
    frost: i,
    rim: o.rimIntensity * yo(0.04, 1, c),
    caustic: o.causticStrength * c,
    // A fully frosted (white) pill is flat: no inner shading bands or top dimming.
    inner: o.innerShading * c,
    topRefl: o.topReflection * c,
    // Only clear glass casts a shadow; a frosted pill sits flat.
    shadowOpacity: o.shadowOpacity * yo(0.55, 1, l) * c,
    shadowSoftness: o.shadowSoftness * yo(0.6, 1, l),
    shadowOffset: o.shadowOffset * yo(0.5, 1, l)
  };
}
function Er(e) {
  const t = Kt(), a = Kt(!1);
  let s;
  mt(t, (n, l, u) => {
    if (!n) return;
    let r = !1;
    import("./runtime-Br5TNMus.js").then(({ getGlassRuntime: i }) => i()).then((i) => i.createView(n, e)).then((i) => {
      r ? i.dispose() : (s = i, a.value = !0, i.invalidate());
    }).catch(() => {
      r || (a.value = !1);
    }), u(() => {
      r = !0, s?.dispose(), s = void 0, a.value = !1;
    });
  }, { flush: "post" });
  const o = () => s?.invalidate();
  return ec(o), { canvasRef: t, ready: a, invalidate: o };
}
const o0 = ["data-theme"], s0 = ["for"], n0 = { class: "text-[13px] leading-5 font-medium text-neutral-900 dark:text-white" }, r0 = {
  key: 0,
  class: "text-[12px] text-neutral-500"
}, mo = 100, cs = 1.2, i0 = 0.55, ev = /* @__PURE__ */ qt({
  __name: "GlassCheckbox",
  props: /* @__PURE__ */ ro({
    label: { default: "记住此设备" },
    description: {},
    theme: {},
    color: {},
    shape: { default: "rounded" },
    size: { default: "md" },
    disabled: { type: Boolean },
    required: { type: Boolean },
    name: {},
    swell: { default: 1.18 }
  }, {
    modelValue: { type: Boolean, required: !0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = { sm: 18, md: 22, lg: 28 }, a = { x: 40, top: 40, bottom: 120 }, s = e, o = bo(e, "modelValue"), n = vn(), l = Pe(() => {
      const w = t[s.size], v = w / mo;
      return {
        box: w,
        unit: v,
        radius: s.shape === "circle" ? mo / 2 : 30,
        width: (mo + a.x * 2) * v,
        height: (mo + a.top + a.bottom) * v
      };
    }), u = { fill: { x: o.value ? 1 : 0, v: 0 }, press: { x: 0, v: 0 } };
    let r = !1;
    function i(w, v, y, m, S) {
      if (v <= 0.02) return;
      const k = [
        [-0.27, 0.02],
        [-0.08, 0.2],
        [0.29, -0.2]
      ].map(([R, d]) => [y + R * S, m + d * S]), g = Math.hypot(k[1][0] - k[0][0], k[1][1] - k[0][1]), b = Math.hypot(k[2][0] - k[1][0], k[2][1] - k[1][1]);
      w.save(), w.strokeStyle = "#ffffff", w.lineWidth = S * 0.13, w.lineCap = "round", w.lineJoin = "round", w.setLineDash([g + b, g + b]), w.lineDashOffset = (g + b) * (1 - v), w.beginPath(), w.moveTo(k[0][0], k[0][1]), w.lineTo(k[1][0], k[1][1]), w.lineTo(k[2][0], k[2][1]), w.stroke(), w.restore();
    }
    const { canvasRef: c, ready: h, invalidate: f } = Er(() => {
      const { width: w, height: v, unit: y } = l.value;
      return {
        width: w,
        height: v,
        unit: y,
        cursorLight: !0,
        step(m, S) {
          const k = u;
          if (S)
            return k.fill = { x: o.value ? 1 : 0, v: 0 }, k.press = { x: r ? 1 : 0, v: 0 }, !1;
          const g = Jo(k.fill, o.value ? 1 : 0, 18, 1, m), b = Jo(k.press, r ? 1 : 0, bs.omega, bs.zeta, m);
          return g || b;
        },
        draw(m, S, k) {
          const { box: g, radius: b, unit: R } = l.value, { color: d, swell: x } = s, T = u, A = a.x * R, O = a.top * R, F = b / mo * g;
          fn(m, A, O, g, g, F), m.fillStyle = k.well, m.fill();
          const D = es(T.fill.x);
          D > 0 && (m.save(), m.globalAlpha = D, fn(m, A, O, g, g, F), m.fillStyle = d ?? k.accent, m.fill(), i(m, D, A + g / 2, O + g / 2, g), m.restore());
          const Z = Sr(xn, mo * cs * x / 120), oe = { ...Z, restRefraction: Z.refraction * i0, cornerRadius: b * cs * x }, H = Tr(T.press.x, { w: mo * cs, h: mo * cs }, { w: mo * cs * x, h: mo * cs * x }, 0, oe);
          return H.radius = b * (H.hy / (mo / 2)), { ...H, x: a.x + mo / 2, y: a.top + mo / 2, stretchX: 1, stretchY: 1, shiftX: 0 };
        }
      };
    });
    function M(w) {
      r = w, f();
    }
    return (w, v) => (L(), V("div", {
      "data-theme": e.theme,
      class: "inline-flex items-start gap-3"
    }, [
      He(U(Rc), {
        id: U(n),
        checked: o.value,
        disabled: e.disabled,
        required: e.required,
        name: e.name,
        onCheckedChange: v[0] || (v[0] = (y) => o.value = y === !0),
        onPointerdown: v[1] || (v[1] = (y) => M(!0)),
        onPointerup: v[2] || (v[2] = (y) => M(!1)),
        onPointerleave: v[3] || (v[3] = (y) => M(!1)),
        onPointercancel: v[4] || (v[4] = (y) => M(!1)),
        class: "glass-native relative shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]",
        style: lt({ width: l.value.box + "px", height: l.value.box + "px", borderRadius: l.value.radius + "%" })
      }, {
        default: Ee(() => [
          U(h) ? at("", !0) : (L(), V("span", {
            key: 0,
            "aria-hidden": "true",
            class: Oe(["absolute inset-0 grid place-items-center rounded-[inherit] text-white", o.value ? "bg-[#3291FF]" : "bg-neutral-600"])
          }, We(o.value ? "✓" : ""), 3)),
          W("canvas", {
            ref_key: "canvasRef",
            ref: c,
            "aria-hidden": "true",
            class: "pointer-events-none absolute",
            style: lt({
              left: -40 * l.value.unit + "px",
              top: -40 * l.value.unit + "px",
              width: l.value.width + "px",
              height: l.value.height + "px"
            })
          }, null, 4)
        ]),
        _: 1
      }, 8, ["id", "checked", "disabled", "required", "name", "style"]),
      e.label ? (L(), V("label", {
        key: 0,
        for: U(n),
        class: "relative flex cursor-pointer flex-col justify-center select-none",
        style: lt({ minHeight: l.value.box + "px" })
      }, [
        W("span", n0, We(e.label), 1),
        e.description ? (L(), V("span", r0, We(e.description), 1)) : at("", !0)
      ], 12, s0)) : at("", !0)
    ], 8, o0));
  }
}), l0 = { class: "glass-counter" }, c0 = ["data-counter-place"], u0 = { class: "glass-counter-value" }, d0 = { key: 1 }, h0 = { class: "sr-only" }, f0 = /* @__PURE__ */ qt({
  __name: "GlassCounter",
  props: {
    value: {},
    follow: { type: Boolean },
    locales: {},
    format: {}
  },
  setup(e) {
    const t = e, a = Dt(), s = Pe(() => new Intl.NumberFormat(t.locales, t.format)), o = Pe(() => {
      const { locale: b, numberingSystem: R } = s.value.resolvedOptions(), d = new Intl.NumberFormat(b, { numberingSystem: R, useGrouping: !1 });
      return Array.from({ length: 10 }, (x, T) => d.format(T));
    }), n = Pe(() => {
      const b = s.value.formatToParts(t.value);
      let R = b.reduce((A, O) => O.type === "integer" ? A + [...O.value].length : A, 0), d = 0, x = 0;
      const T = b.flatMap((A, O) => A.type === "integer" || A.type === "fraction" || A.type === "exponentInteger" ? [...A.value].map((F) => ({
        char: F,
        digit: o.value.indexOf(F),
        key: A.type === "integer" ? `int-${R--}` : A.type === "fraction" ? `frac-${d++}` : `exp-${x++}`
      })) : [{ char: A.value, digit: -1, key: `text-${O}` }]);
      return { text: b.map((A) => A.value).join(""), cells: T };
    }), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set(), r = (b) => (b % 10 + 10) % 10;
    let i = 0, c = t.value, h, f, M = !0, w;
    function v(b) {
      b.position = b.digit, b.cell.removeAttribute("data-rolling");
    }
    function y(b, R) {
      const d = Math.min(1, Math.max(0, (R - b.begun) / b.duration));
      return b.position = b.target + (b.from - b.target) * (1 - d) ** 3, d < 1;
    }
    function m(b) {
      const R = Math.floor(b.position);
      if (b.painted !== R) {
        b.painted = R;
        const d = b.strip.children;
        for (let x = 0; x < d.length; x++) d[x].textContent = o.value[r(R + x - 1)];
      }
      b.strip.style.transform = `translateY(${(-100 * (1 + b.position - R)).toFixed(2)}%)`, b.cell.hasAttribute("data-rolling") || b.cell.setAttribute("data-rolling", "");
    }
    function S(b) {
      i = 0;
      for (const R of u)
        y(R, b) ? m(R) : (v(R), u.delete(R));
      u.size && (i = requestAnimationFrame(S));
    }
    function k() {
      i && cancelAnimationFrame(i), i = 0;
      for (const b of u) v(b);
      u.clear();
    }
    function g() {
      const b = a.value;
      if (!b || !h) return;
      const R = performance.now(), d = t.follow && t.value < c ? -1 : 1;
      c = t.value;
      const x = w !== o.value;
      w = o.value;
      const T = M && !h.matches && !x, A = new Map([...b.querySelectorAll("[data-counter-place]")].map((O) => [O.dataset.counterPlace, O]));
      for (const [O, F] of l)
        A.get(O) !== F.cell && (u.delete(F), l.delete(O));
      for (const { key: O, digit: F } of n.value.cells) {
        const D = A.get(O);
        if (!D) continue;
        const Z = l.get(O);
        if (!Z) {
          l.set(O, { cell: D, strip: D.lastElementChild, digit: F, position: F, from: F, target: F, begun: 0, duration: 0, painted: void 0 });
          continue;
        }
        if (x && (Z.painted = void 0), !T) {
          Z.digit = F, v(Z), u.delete(Z);
          continue;
        }
        if (F === Z.digit) continue;
        const oe = u.has(Z) && y(Z, R), H = oe ? Z.position : Z.digit, te = r((F - H) * d), le = oe && te > 9.5 ? te - 10 : te;
        if (Z.digit = F, Math.abs(le) < 1e-3) {
          v(Z), u.delete(Z);
          continue;
        }
        Z.from = H, Z.target = H + le * d, Z.begun = R, Z.duration = oe ? Math.min(220, 75 + 28 * Math.abs(le)) : 125 + 35 * Math.abs(le), u.add(Z), m(Z);
      }
      u.size && !i && (i = requestAnimationFrame(S));
    }
    return mt([n, () => t.value], g, { flush: "post" }), io(() => {
      h = matchMedia("(prefers-reduced-motion: reduce)"), h.addEventListener("change", k), a.value && typeof IntersectionObserver < "u" && (f = new IntersectionObserver(([b]) => {
        M = b.isIntersecting, M || k();
      }), f.observe(a.value)), g();
    }), $o(() => {
      k(), f?.disconnect(), h?.removeEventListener("change", k);
    }), (b, R) => (L(), V("span", l0, [
      W("span", {
        ref_key: "reel",
        ref: a,
        "aria-hidden": "true",
        class: "glass-counter-reel"
      }, [
        (L(!0), V(Yt, null, va(n.value.cells, ({ key: d, char: x, digit: T }) => (L(), V(Yt, { key: d }, [
          T >= 0 ? (L(), V("span", {
            key: 0,
            "data-counter-place": d,
            class: "glass-counter-cell"
          }, [
            W("span", u0, We(x), 1),
            R[0] || (R[0] = W("span", { class: "glass-counter-strip" }, [
              W("span"),
              W("span"),
              W("span")
            ], -1))
          ], 8, c0)) : (L(), V("span", d0, We(x), 1))
        ], 64))), 128))
      ], 512),
      W("span", h0, We(n.value.text), 1)
    ]));
  }
}), p0 = /* @__PURE__ */ Uo(f0, [["__scopeId", "data-v-9cc10c46"]]), ta = {
  row: 36,
  angle: 20 * Math.PI / 180,
  radius: 3.36,
  depth: 4,
  fade: 1.5,
  drag: 42,
  friction: 3,
  spring: { omega: 17.5, zeta: 1.04 },
  set: { omega: 12.75, zeta: 1.04 },
  stretch: { limit: 3, resistance: 0.5 },
  wheel: 60,
  wheelSpring: { omega: 52.5, zeta: 1.18 },
  stagger: 0.07,
  intro: 6,
  reveal: { duration: 0.36, ease: "cubic-bezier(.22,1,.36,1)", turn: 0.12 }
}, ir = 5, Ls = ir * 2 + 1, m0 = (e) => {
  const t = new MutationObserver(e);
  return t.observe(document.documentElement, { attributes: !0, attributeFilter: ["lang"] }), () => t.disconnect();
}, vi = (e) => `opacity ${ta.reveal.duration}s ${ta.reveal.ease} ${e * ta.stagger}s`, zs = (e, t) => (e % t + t) % t, Fo = (e) => String(e).padStart(2, "0"), g0 = (e, t) => new Date(Date.UTC(e, t, 0)).getUTCDate(), Fs = (e, t) => Math.round((t - e.min) / e.step), pn = (e, t) => e.min + (e.cyclic ? zs(t, e.count) : Math.max(0, Math.min(e.count - 1, t))) * e.step;
function lr(e, t, a) {
  const s = /* @__PURE__ */ new Date(), o = {};
  for (const M of e) M.editable && (o[M.type] = a[M.type] ?? M.value ?? void 0);
  const n = (M) => e.some((w) => w.type === M), l = n("dayPeriod"), u = n("hour") ? l ? (o.hour ?? (s.getHours() % 12 || 12)) % 12 + ((o.dayPeriod ?? (s.getHours() >= 12 ? 1 : 0)) === 1 ? 12 : 0) : o.hour ?? s.getHours() : 0;
  let r = `${Fo(u)}:${Fo(o.minute ?? 0)}`;
  if (n("second") && (r += `:${Fo(o.second ?? 0)}`), t === "time") return r;
  const i = o.year ?? s.getFullYear(), c = o.month ?? s.getMonth() + 1, h = Math.min(o.day ?? s.getDate(), g0(i, c)), f = `${String(i).padStart(4, "0")}-${Fo(c)}-${Fo(h)}`;
  return t === "date" ? f : `${f}T${r}`;
}
function v0(e, t) {
  const a = /* @__PURE__ */ new Date();
  a.setMinutes(Math.round(a.getMinutes() / t) * t, 0, 0);
  const s = `${Fo(a.getHours())}:${Fo(a.getMinutes())}`, o = `${a.getFullYear()}-${Fo(a.getMonth() + 1)}-${Fo(a.getDate())}`;
  return e === "time" ? s : e === "date" ? o : `${o}T${s}`;
}
class b0 {
  reels = /* @__PURE__ */ new Map();
  raf = 0;
  last = 0;
  reduced = !1;
  commit = () => {
  };
  /** When a key last went down in a reel: a value that changes just after it is the key's. */
  keyAt = -1 / 0;
  wake() {
    this.raf || typeof window > "u" || (this.last = performance.now(), this.raf = requestAnimationFrame(this.frame));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  frame = (t) => {
    this.raf = 0;
    const a = Math.min(0.05, Math.max(0, (t - this.last) / 1e3));
    this.last = t;
    let s = !1;
    for (const o of this.reels.values())
      this.step(o, a) && (s = !0), this.draw(o);
    s && this.wake();
  };
  /** Sends a reel to an entry on the spring, from where it is and as fast as it goes. */
  settle(t, a, { commit: s = !1, wait: o = 0, pace: n = ta.spring } = {}) {
    t.target = a, t.pace = n, t.commit = s, t.wait = o, t.motion = "spring", t.spring.x = t.pos, this.reduced && (t.wait = 0), this.wake();
  }
  /** The entry a reel would land on from where it is, going `delta` entries on (clamped when it ends). */
  land(t, a) {
    const s = Math.round(a);
    return t.spec.cyclic ? s : Math.max(0, Math.min(t.spec.count - 1, s));
  }
  step(t, a) {
    if (t.motion === "rest" || t.motion === "drag") return !1;
    if (t.wait > 0)
      return t.wait -= a, !0;
    if (this.reduced && t.motion !== "wheel")
      return t.pos = t.target, this.rest(t);
    if (t.motion === "glide") {
      const o = (t.target - t.pos) * Math.exp(-t.rate * a);
      return t.pos = t.target - o, t.spring.v = t.rate * o, Math.abs(o) < 2e-3 ? (t.pos = t.target, this.rest(t)) : !0;
    }
    if (t.motion === "wheel") {
      t.wheelIdle += a;
      const o = t.wheelIdle > 0.15;
      o && (t.wheelTarget = this.land(t, t.wheelTarget));
      const n = !this.reduced && xt(t.spring, t.wheelTarget, ta.wheelSpring, a);
      return t.pos = this.reduced ? this.land(t, t.wheelTarget) : t.spring.x, !n && o ? (t.target = t.wheelTarget, this.rest(t)) : !0;
    }
    const s = xt(t.spring, t.target, t.pace, a);
    return t.pos = t.spring.x, s || !this.rest(t);
  }
  /** The reel has landed: keep its position small, and hand UI SDK the entry if the user turned it there. */
  rest(t) {
    const { spec: a } = t;
    if (t.motion = "rest", t.spring.v = 0, a.cyclic) {
      const s = zs(t.target, a.count);
      t.pos += s - t.target, t.target = s;
    }
    if (t.spring.x = t.pos, t.commit) {
      t.commit = !1;
      const s = pn(a, t.target);
      s !== t.value && (t.value = s, this.commit(a.type, s));
    }
    return !1;
  }
  /** Lays the reel's rows on the drum: up and down a circle, narrowed by perspective, faded as they turn away. */
  draw(t) {
    const { row: a, angle: s, radius: o, depth: n, fade: l } = ta, u = o * a, r = n * u, i = Math.round(t.pos);
    for (let c = -ir; c <= ir; c++) {
      const h = i + c, f = zs(h, Ls), w = (h - t.pos) * s, y = t.spec.cyclic || h >= 0 && h < t.spec.count ? t.spec.label(pn(t.spec, h)) : "", m = Math.abs(w) < Math.PI / 2 - 1e-3, S = Math.cos(w), k = r / (r + u * (1 - S)), g = m ? `translate3d(0px, ${(u * Math.sin(w)).toFixed(2)}px, 0px) scale(${k.toFixed(4)}, ${(k * S).toFixed(4)})` : "scale(0)", b = m ? Math.pow(S, l).toFixed(3) : "0";
      for (const [R, d] of [
        [t.drum, !1],
        [t.lens, !0]
      ]) {
        const x = R[f];
        x && (t.shown[f + (d ? Ls : 0)] !== y && (x.textContent = y, t.shown[f + (d ? Ls : 0)] = y), x.style.transform = g, x.style.opacity = d ? m ? "1" : "0" : b);
      }
    }
  }
}
function x0(e, t, a, s) {
  const { type: o } = e;
  if (o === "month") {
    const u = new Intl.DateTimeFormat(t, { month: "short", timeZone: "UTC" }), r = Array.from({ length: 12 }, (i, c) => u.format(Date.UTC(2001, c, 1)));
    return { type: o, min: 1, count: 12, step: 1, cyclic: !0, label: (i) => r[i - 1] ?? "" };
  }
  if (o === "year") return { type: o, min: s[0], count: s[1] - s[0] + 1, step: 1, cyclic: !1, label: String };
  if (o === "dayPeriod") {
    const u = new Intl.DateTimeFormat(t, { hour: "numeric", hour12: !0, timeZone: "UTC" }), r = (c) => u.formatToParts(Date.UTC(2001, 0, 1, c)).find((h) => h.type === "dayPeriod")?.value ?? (c < 12 ? "AM" : "PM"), i = [r(9), r(21)];
    return { type: o, min: 0, count: 2, step: 1, cyclic: !1, label: (c) => i[c] ?? "" };
  }
  const n = o === "minute" ? a : 1, l = o === "minute" || o === "second" || o === "hour" && e.min === 0;
  return {
    type: o,
    min: e.min,
    count: Math.floor((e.max - e.min) / n) + 1,
    step: n,
    cyclic: !0,
    label: (u) => l ? Fo(u) : String(u)
  };
}
function bi(e) {
  return Array.from(e.reels.values()).map(
    (t) => ({ type: t.spec.type, value: t.value, editable: !0, key: t.spec.type, text: "", min: t.spec.min, max: t.spec.min + (t.spec.count - 1) * t.spec.step, empty: t.value === null, label: "" })
  );
}
function w0(e, t) {
  const a = performance.now() - e.keyAt < 250 ? ta.spring : ta.set;
  let s = 0;
  for (const o of t) {
    const n = e.reels.get(o.type);
    if (!n || o.value === null) continue;
    const l = n.spec.cyclic ? Fs(n.spec, o.value) : Math.max(0, Math.min(n.spec.count - 1, Fs(n.spec, o.value))), u = n.spec.cyclic ? zs(n.target, n.spec.count) : n.target;
    if (n.value = o.value, l === u || n.motion === "drag") continue;
    let r = l;
    if (n.spec.cyclic) {
      const i = n.spec.count;
      let c = zs(l - u, i);
      c > i / 2 && (c -= i), r = n.target + c;
    }
    e.settle(n, r, { wait: s * ta.stagger, pace: a }), s++;
  }
}
const y0 = /* @__PURE__ */ qt({
  __name: "GlassReelRow",
  props: {
    reels: {},
    segments: {},
    height: {}
  },
  emits: ["segments"],
  setup(e, { emit: t }) {
    const a = e, s = t;
    return mt(() => a.segments, (o) => {
      s("segments", o), typeof window < "u" && w0(a.reels, o.filter((n) => n.editable));
    }, { flush: "post", immediate: !0 }), (o, n) => (L(), V(Yt, null, [
      W("div", {
        "aria-hidden": "true",
        class: "pointer-events-none absolute inset-x-0 z-[1] rounded-xl bg-black/[0.05] dark:bg-white/[0.1]",
        style: lt({ top: e.height / 2 - U(ta).row / 2 + "px", height: U(ta).row + "px" })
      }, null, 4),
      Nt(o.$slots, "default")
    ], 64));
  }
}), M0 = ["data-reel"], xi = "absolute inset-x-0 top-1/2 text-center whitespace-nowrap will-change-transform", k0 = /* @__PURE__ */ qt({
  __name: "GlassReelColumn",
  props: {
    segment: {},
    disabled: { type: Boolean },
    readOnly: { type: Boolean },
    order: {},
    reels: {},
    locale: {},
    step: {},
    years: {},
    mode: {},
    ctl: {},
    height: {},
    playing: { type: Boolean }
  },
  setup(e) {
    const t = e, a = Kt(), s = Kt(), o = Kt(), n = Pe((v) => {
      const y = t.segment;
      return v && v.type === y.type && v.min === y.min && v.max === y.max ? v : y;
    }), l = Pe(() => x0(n.value, t.locale, t.step, t.years)), u = Pe(() => {
      const v = l.value;
      return Array.from({ length: Math.min(v.count, 400) }, (y, m) => v.label(v.min + m * v.step));
    }), r = { height: ta.row + "px", marginTop: -ta.row / 2 + "px", lineHeight: ta.row + "px", opacity: 0 };
    mt([a, s, o, l], ([v, y, m, S]) => {
      if (!v || !y || !m) return;
      const { reels: k, segment: g } = t;
      let b = k.reels.get(g.type);
      const R = g.value === null ? 0 : Fs(S, g.value), d = S.cyclic ? R : Math.max(0, Math.min(S.count - 1, R));
      if (!b)
        b = {
          spec: S,
          pos: d,
          target: d,
          value: g.value,
          motion: "rest",
          spring: { x: d, v: 0 },
          pace: ta.spring,
          rate: ta.friction,
          wait: 0,
          commit: !1,
          wheelTarget: d,
          wheelIdle: 0,
          drag: null,
          el: null,
          drum: [],
          lens: [],
          shown: []
        }, k.reels.set(g.type, b);
      else if (b.spec !== S) {
        const x = b.motion === "rest";
        b.spec = S, x && (b.pos = b.target = b.spring.x = d);
      }
      b.el = v ?? null, b.drum = Array.from(y?.children ?? []), b.lens = Array.from(m?.children ?? []), b.shown = [], k.draw(b);
    }, { flush: "post" }), $o(() => {
      t.reels.reels.delete(t.segment.type);
    }), mt([a, l], ([v, y], m, S) => {
      if (!v) return;
      const { reels: k, segment: g } = t, b = (R) => {
        const d = k.reels.get(g.type);
        if (!d || t.disabled || t.readOnly) return;
        R.preventDefault();
        const x = R.deltaMode === 1 ? R.deltaY * 16 : R.deltaMode === 2 ? R.deltaY * v.clientHeight : R.deltaY;
        d.motion !== "wheel" && (d.wheelTarget = d.motion === "rest" ? d.target : d.pos, d.spring.x = d.pos), d.motion = "wheel", d.commit = !0, d.wait = 0, d.wheelIdle = 0, d.wheelTarget += x / ta.wheel, y.cyclic || (d.wheelTarget = Math.max(0, Math.min(y.count - 1, d.wheelTarget))), k.wake();
      };
      v.addEventListener("wheel", b, { passive: !1 }), S(() => v.removeEventListener("wheel", b));
    }, { flush: "post" });
    const i = ta.drag, c = (v) => {
      const { reels: y, segment: m, disabled: S, readOnly: k, ctl: g, mode: b } = t, R = y.reels.get(m.type);
      if (!R || S || v.button !== 0) return;
      v.preventDefault();
      const d = v.currentTarget.querySelector("input");
      if (d && (d.dataset.pressed = "", d.focus({ preventScroll: !0 })), k) return;
      const x = v.currentTarget;
      x.setPointerCapture(v.pointerId), R.motion = "drag", R.wait = 0, R.drag = { y0: v.clientY, pos0: R.pos, samples: [{ t: performance.now(), y: v.clientY }], moved: 0, pointer: v.pointerId }, x.closest("[data-slot]")?.setAttribute("data-dragging", "");
    }, h = (v) => {
      const { reels: y, segment: m, disabled: S, readOnly: k, ctl: g, mode: b } = t, R = y.reels.get(m.type), d = R?.drag;
      if (!R || !d || d.pointer !== v.pointerId) return;
      d.moved = Math.max(d.moved, Math.abs(v.clientY - d.y0)), d.samples.push({ t: performance.now(), y: v.clientY }), d.samples.length > 8 && d.samples.shift();
      const x = d.pos0 - (v.clientY - d.y0) / i, { limit: T, resistance: A } = ta.stretch, O = R.spec.count - 1;
      R.pos = R.spec.cyclic ? x : x < 0 ? -ln(-x, T, A) : x > O ? O + ln(x - O, T, A) : x, y.draw(R);
    }, f = (v) => {
      const { reels: y, segment: m, disabled: S, readOnly: k, ctl: g, mode: b } = t, R = y.reels.get(m.type), d = R?.drag;
      if (!R || !d || d.pointer !== v.pointerId) return;
      R.drag = null, v.currentTarget.closest("[data-slot]")?.removeAttribute("data-dragging");
      const { spec: T } = R;
      if (d.moved < 4 && v.type === "pointerup") {
        const te = v.currentTarget.getBoundingClientRect(), le = ta.radius * ta.row, q = Math.max(-1, Math.min(1, (v.clientY - (te.top + te.height / 2)) / le)), I = Math.asin(q) / ta.angle;
        y.settle(R, y.land(R, R.pos + I), { commit: !0 });
        return;
      }
      const A = performance.now(), O = d.samples.filter((te) => A - te.t < 60), F = O[0], D = O[O.length - 1], Z = F && D ? (D.t - F.t) / 1e3 : 0, oe = Z > 4e-3 ? -((D.y - F.y) / i) / Z : 0;
      if (R.spring.v = oe, !(!T.cyclic && (R.pos < 0 || R.pos > T.count - 1)) && Math.abs(oe) > 0.5) {
        const te = y.land(R, R.pos + oe / ta.friction), le = oe / (te - R.pos);
        if (le > 1 && le < 8) {
          R.target = te, R.rate = le, R.motion = "glide", R.commit = !0, R.wait = 0, y.wake();
          return;
        }
        y.settle(R, te, { commit: !0 }), R.spring.v = oe;
        return;
      }
      y.settle(R, y.land(R, R.pos), { commit: !0 });
    }, M = (v) => {
      const { reels: y, segment: m, disabled: S, readOnly: k, ctl: g, mode: b } = t, R = l.value;
      if (y.keyAt = performance.now(), v.key !== "Shift" && v.target instanceof HTMLElement && delete v.target.dataset.pressed, k || S || m.value === null) return;
      const d = Fs(R, m.value);
      let x = null;
      if (R.type === "year") {
        const T = { ArrowUp: 1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[v.key];
        v.key === "Home" ? x = 0 : v.key === "End" ? x = R.count - 1 : T && (x = Math.max(0, Math.min(R.count - 1, d + T)));
      } else if (R.step > 1) {
        const T = { ArrowUp: 1, ArrowDown: -1, PageUp: 3, PageDown: -3 }[v.key];
        T && (x = d + T);
      }
      x !== null && (v.preventDefault(), v.stopPropagation(), g.setValue(lr(bi(y), b, { [R.type]: pn(R, x) })));
    }, w = (v) => {
      const { reels: y, segment: m, ctl: S, mode: k } = t, g = l.value;
      delete v.currentTarget.dataset.pressed, !(g.step === 1 || m.value === null || m.value % g.step === 0) && S.setValue(lr(bi(y), k, { minute: pn(g, Fs(g, m.value)) }));
    };
    return (v, y) => (L(), V("div", {
      ref_key: "el",
      ref: a,
      "data-reel": e.segment.type,
      onPointerdown: c,
      onPointermove: h,
      onPointerup: f,
      onPointercancel: f,
      onKeydownCapture: M,
      class: "relative cursor-grab touch-none px-2 text-lg tabular-nums in-data-dragging:cursor-grabbing in-data-disabled:cursor-default in-data-disabled:opacity-50",
      style: lt({ height: e.height + "px", "--reel-i": e.order })
    }, [
      W("span", {
        "aria-hidden": "true",
        class: "invisible grid font-medium",
        style: lt({ height: U(ta).row + "px", lineHeight: U(ta).row + "px", marginTop: e.height / 2 - U(ta).row / 2 + "px" })
      }, [
        (L(!0), V(Yt, null, va(u.value, (m, S) => (L(), V("span", {
          key: S,
          class: "col-start-1 row-start-1 whitespace-nowrap"
        }, We(m), 1))), 128))
      ], 4),
      W("span", {
        ref_key: "drum",
        ref: s,
        "aria-hidden": "true",
        "data-reel-drum": "",
        class: "pointer-events-none absolute inset-x-2 inset-y-0 z-0 text-neutral-500 in-data-reel-intro:opacity-0 dark:text-neutral-400",
        style: lt({ transition: U(vi)(e.playing ? e.order : 0) })
      }, [
        (L(!0), V(Yt, null, va(U(Ls), (m) => (L(), V("span", {
          key: m,
          "data-reel-item": "",
          class: Oe(xi),
          style: r
        }))), 128))
      ], 4),
      W("span", {
        ref_key: "lens",
        ref: o,
        "aria-hidden": "true",
        "data-reel-drum": "",
        "data-reel-window": "",
        class: "pointer-events-none absolute inset-x-2 z-[2] overflow-hidden font-medium text-neutral-900 in-data-reel-intro:opacity-0 in-data-invalid:text-[#FF3B30] dark:text-white dark:in-data-invalid:text-[#FF453A]",
        style: lt({ top: e.height / 2 - U(ta).row / 2 + "px", height: U(ta).row + "px", transition: U(vi)(e.playing ? e.order : 0) })
      }, [
        (L(!0), V(Yt, null, va(U(Ls), (m) => (L(), V("span", {
          key: m,
          "data-reel-item": "",
          class: Oe(xi),
          style: lt({ ...r, top: U(ta).row / 2 + "px" })
        }, null, 4))), 128))
      ], 4),
      (L(), Ze(Ya(e.mode === "time" ? U(ji) : U(Ki)), {
        segment: e.segment,
        inputmode: "none",
        onBlur: w,
        class: "glass-native absolute inset-0 z-[3] size-full cursor-[inherit] appearance-none rounded-xl bg-transparent text-transparent caret-transparent outline-none! placeholder:text-transparent selection:bg-transparent data-pressed:opacity-0 focus-visible:not-data-pressed:ring-2 focus-visible:not-data-pressed:ring-[#3291FF]"
      }, null, 40, ["segment"]))
    ], 44, M0));
  }
}), S0 = ["data-reel-intro"], tv = /* @__PURE__ */ qt({
  __name: "GlassDateReel",
  props: /* @__PURE__ */ ro({
    label: { default: "选择日期" },
    mode: { default: "datetime" },
    min: {},
    max: {},
    startYear: {},
    endYear: {},
    locale: {},
    hourCycle: {},
    minuteStep: { default: 1 },
    intro: { type: Boolean, default: !0 },
    unavailable: {},
    name: {},
    form: {},
    disabled: { type: Boolean },
    readOnly: { type: Boolean },
    required: { type: Boolean },
    defaultValue: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, a = bo(e, "modelValue"), s = Kt(), o = Pe(() => t.mode === "time" ? Lc() : Cc()), n = tc(new b0()), l = Dt("en-US"), u = Pe(() => t.locale ?? l.value), r = a.value === void 0 && t.defaultValue === void 0 ? v0(t.mode, t.minuteStep) : t.defaultValue, i = Dt(t.intro ? "wait" : "done"), c = 2 * ta.radius * ta.row, h = Pe(() => {
      const v = (/* @__PURE__ */ new Date()).getFullYear();
      return [t.startYear ?? (Number(t.min?.slice(0, 4)) || v - 100), t.endYear ?? (Number(t.max?.slice(0, 4)) || v + 20)];
    }), f = Pe(() => ({
      min: t.min ?? (t.mode !== "time" && t.startYear ? t.startYear + "-01-01" : void 0),
      max: t.max ?? (t.mode !== "time" && t.endYear ? t.endYear + "-12-31" : void 0)
    }));
    let M;
    io(() => {
      const v = () => {
        l.value = document.documentElement.lang || navigator.language;
      };
      v();
      const y = m0(v), m = window.matchMedia("(prefers-reduced-motion: reduce)"), S = () => {
        n.reduced = m.matches;
      };
      S(), m.addEventListener("change", S), M = () => {
        y(), m.removeEventListener("change", S), n.stop();
      };
    }), $o(() => M?.()), mt(s, (v, y, m) => {
      if (!v || i.value !== "wait") return;
      const S = new IntersectionObserver(
        (k) => {
          if (!k.some((b) => b.isIntersecting)) return;
          S.disconnect();
          let g = 0;
          for (const b of n.reels.values()) {
            const { spec: R } = b, d = b.target;
            let x = d - ta.intro - g;
            !R.cyclic && x < 0 && (x = d + ta.intro + g < R.count ? d + ta.intro + g : d === 0 ? Math.min(R.count - 1, 1) : 0), b.pos = x, b.motion = "glide", b.rate = ta.friction, b.wait = g * ta.stagger + ta.reveal.turn, b.commit = !1, n.draw(b), g++;
          }
          i.value = "play", n.wake();
        },
        { threshold: 0.5 }
      );
      S.observe(v), m(() => S.disconnect());
    }, { flush: "post" });
    function w(v) {
      n.commit = (y, m) => o.value.setValue(lr(v, t.mode, { [y]: m }));
    }
    return (v, y) => (L(), V("div", {
      ref_key: "root",
      ref: s,
      "data-reel-intro": i.value === "wait" ? "" : void 0,
      class: "relative inline-flex select-none"
    }, [
      (L(), Ze(Ya(e.mode === "time" ? U(Fc) : U(Ac)), Ta({
        controller: o.value,
        "model-value": a.value,
        "onUpdate:modelValue": y[0] || (y[0] = (m) => a.value = m),
        "default-value": U(r)
      }, f.value, {
        locale: u.value,
        "hour-cycle": e.hourCycle,
        disabled: e.disabled,
        "read-only": e.readOnly,
        required: e.required,
        name: e.name,
        form: e.form,
        "aria-label": e.label,
        granularity: e.mode === "date" ? "day" : "minute",
        unavailable: e.mode === "time" ? void 0 : e.unavailable,
        class: "relative isolate flex"
      }), {
        default: Ee(({ state: m }) => [
          He(y0, {
            reels: U(n),
            segments: m.segments,
            height: c,
            onSegments: w
          }, {
            default: Ee(() => [
              (L(!0), V(Yt, null, va(m.segments.filter((S) => S.editable), (S, k) => (L(), Ze(k0, {
                key: S.type,
                segment: S,
                disabled: m.disabled,
                "read-only": m.readOnly,
                order: k,
                reels: U(n),
                locale: u.value,
                step: e.minuteStep,
                years: h.value,
                mode: e.mode,
                ctl: o.value,
                height: c,
                playing: i.value === "play"
              }, null, 8, ["segment", "disabled", "read-only", "order", "reels", "locale", "step", "years", "mode", "ctl", "playing"]))), 128)),
              (L(!0), V(Yt, null, va(m.segments.filter((S) => !S.editable), (S) => (L(), Ze(Ya(e.mode === "time" ? U(ji) : U(Ki)), {
                key: S.key,
                segment: S,
                class: "hidden"
              }, null, 8, ["segment"]))), 128))
            ]),
            _: 2
          }, 1032, ["reels", "segments"])
        ]),
        _: 1
      }, 16, ["controller", "model-value", "default-value", "locale", "hour-cycle", "disabled", "read-only", "required", "name", "form", "aria-label", "granularity", "unavailable"]))
    ], 8, S0));
  }
}), T0 = { class: "-mx-2 grid auto-cols-fr grid-flow-col gap-2.5" }, E0 = 0.3, R0 = 0.6, C0 = 10.25, A0 = "[transition:opacity_.2s_ease-out,scale_.6s_linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1)] data-[starting-style]:scale-[0.92] data-[starting-style]:opacity-0 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[ending-style]:[transition:opacity_.15s_cubic-bezier(0.23,1,0.32,1),scale_.15s_cubic-bezier(0.23,1,0.32,1)] motion-reduce:scale-100!", L0 = "flex-col gap-4 rounded-[38px] px-[22px] pt-[23px] pb-3.5", wi = "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-[15px] font-semibold whitespace-nowrap outline-none transition-[background-color,scale] duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.97] motion-reduce:active:scale-100 disabled:cursor-not-allowed disabled:opacity-40 data-[pending]:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0", av = /* @__PURE__ */ qt({
  __name: "GlassDialog",
  props: /* @__PURE__ */ ro({
    title: {},
    description: {},
    confirmLabel: { default: "确定" },
    cancelLabel: {},
    dim: { default: E0 },
    tint: { default: R0 },
    blur: { default: C0 },
    optics: {},
    inline: { type: Boolean },
    modal: { type: Boolean, default: !0 },
    alert: { type: Boolean }
  }, {
    modelValue: { type: Boolean, required: !0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = { borderColor: "#000000", borderAlpha: 0.08, borderWidth: 0.3, frostMix: 0.89, frostEdge: 1.15, bendDepth: 0.7, bendCurve: 12 }, a = { tintColor: "#000000", borderColor: "#ffffff", borderAlpha: 0.79 }, s = { dialog: "w-[min(28rem,calc(100%-2rem))]", alert: "w-[min(20rem,calc(100%-2rem))]" }, o = {
      quiet: "bg-current/10 hover:bg-current/15",
      solid: "bg-[#0088ff] text-white hover:brightness-95 group-data-[glass-tone=dark]/glass:bg-[#0091ff] group-data-[glass-tone=dark]/glass:hover:brightness-110"
    }, n = e, l = bo(e, "modelValue"), u = Pe(() => n.alert ? { root: Xc, backdrop: Gc, content: Wc, title: Uc, description: Nc, close: Dc } : { root: Oc, backdrop: Ic, content: zc, title: Bc, description: $c, close: Pc }), r = Pe(() => ({
      ...t,
      ...n.optics,
      dark: {
        ...a,
        ...n.optics?.borderColor ? { borderColor: n.optics.borderColor } : null,
        ...n.optics?.borderAlpha !== void 0 ? { borderAlpha: n.optics.borderAlpha } : null,
        ...n.optics?.dark
      }
    })), i = Pe(() => n.inline ? "absolute z-50" : "fixed"), c = Pe(() => n.inline ? "max-h-[calc(100%-2rem)]" : "max-h-[calc(100dvh-2rem)]");
    function h(f) {
      !f.metaKey || f.key !== "." || (f.preventDefault(), f.currentTarget?.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", bubbles: !0, cancelable: !0 })));
    }
    return (f, M) => (L(), Ze(Ya(u.value.root), Ta({
      modelValue: l.value,
      "onUpdate:modelValue": M[0] || (M[0] = (w) => l.value = w)
    }, e.alert ? {} : { modal: e.modal }), {
      default: Ee(() => [
        (e.alert || e.modal) && e.dim > 0 ? (L(), Ze(Ya(u.value.backdrop), {
          key: 0,
          "data-glass-skip": "",
          class: Oe(["inset-0 m-0 size-auto border-0 bg-black/(--glass-dialog-dim) p-0 transition-opacity duration-200 ease-out data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[starting-style]:opacity-0", i.value]),
          style: lt({ "--glass-dialog-dim": Math.min(1, e.dim) * 100 + "%" })
        }, null, 8, ["class", "style"])) : at("", !0),
        (L(), Ze(Ya(u.value.content), {
          "data-glass-skip": "",
          inline: e.inline,
          onKeydown: h
        }, {
          render: Ee(({ props: w, children: v }) => [
            He(bn, Ta(w, {
              tint: e.tint,
              blur: e.blur,
              optics: r.value,
              class: ["group/glass inset-0 m-auto flex h-fit overflow-visible! text-[15px] outline-none", [i.value, c.value, s[e.alert ? "alert" : "dialog"], L0, A0]]
            }), {
              default: Ee(() => [
                (L(), Ze(Ya(v)))
              ]),
              _: 2
            }, 1040, ["tint", "blur", "optics", "class"])
          ]),
          default: Ee(() => [
            M[1] || (M[1] = W("span", {
              "aria-hidden": "true",
              class: "pointer-events-none absolute inset-0 -z-[3] rounded-[inherit] shadow-[0_28px_70px_rgb(0_0_0/0.16)]"
            }, null, -1)),
            (L(), Ze(Ya(u.value.title), { class: "text-[17px] leading-[22px] font-semibold text-pretty" }, {
              default: Ee(() => [
                da(We(e.title), 1)
              ]),
              _: 1
            })),
            e.description ? (L(), Ze(Ya(u.value.description), {
              key: 0,
              class: "-mt-2.5 text-[15px] leading-5 text-pretty opacity-70"
            }, {
              default: Ee(() => [
                da(We(e.description), 1)
              ]),
              _: 1
            })) : at("", !0),
            Nt(f.$slots, "default"),
            Nt(f.$slots, "actions", {}, () => [
              W("div", T0, [
                e.cancelLabel ? (L(), Ze(Ya(u.value.close), {
                  key: 0,
                  "data-glass-pick": "",
                  class: Oe(["glass-native", [wi, o.quiet]])
                }, {
                  default: Ee(() => [
                    da(We(e.cancelLabel), 1)
                  ]),
                  _: 1
                }, 8, ["class"])) : at("", !0),
                (L(), Ze(Ya(u.value.close), {
                  "data-glass-pick": "",
                  class: Oe(["glass-native", [wi, o.solid]])
                }, {
                  default: Ee(() => [
                    da(We(e.confirmLabel), 1)
                  ]),
                  _: 1
                }, 8, ["class"]))
              ])
            ])
          ]),
          _: 3
        }, 40, ["inline"]))
      ]),
      _: 3
    }, 16, ["modelValue"]));
  }
}), F0 = { class: "flex flex-col" }, yi = "relative flex h-10 cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 font-medium whitespace-nowrap outline-none select-none data-[disabled]:cursor-not-allowed data-[highlighted]:bg-current/10 [&_svg]:size-4 [&_svg]:shrink-0", P0 = "min-w-44 rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", $0 = "overflow-visible! origin-(--transform-origin) transition-[opacity,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] data-[ending-style]:duration-100 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.97] data-[starting-style]:opacity-0 motion-reduce:scale-100! data-[glass-tone=dark]:[&_[data-destructive]]:text-red-400", B0 = /* @__PURE__ */ qt({
  __name: "GlassMenuItem",
  props: {
    item: {},
    index: {}
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const a = t;
    return (s, o) => {
      const n = ac("GlassMenuItem", !0);
      return e.item.items?.length ? (L(), Ze(U(Zi), { key: 0 }, {
        default: Ee(() => [
          He(U(Qi), {
            "data-glass-item": "",
            disabled: e.item.disabled,
            style: lt({ "--glass-i": e.index ?? 0 }),
            class: Oe(["data-[open]:bg-current/10", yi])
          }, {
            default: Ee(() => [
              da(We(e.item.label) + " ", 1),
              o[1] || (o[1] = W("svg", {
                "aria-hidden": "true",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                class: "ml-auto opacity-50 rtl:-scale-x-100"
              }, [
                W("path", { d: "M9 6l6 6-6 6" })
              ], -1))
            ]),
            _: 1
          }, 8, ["disabled", "style"]),
          He(U(Ji), {
            "data-glass-skip": "",
            "side-offset": 14,
            "align-offset": -6
          }, {
            render: Ee(({ props: l, children: u }) => [
              He(bn, Ta(l, {
                tint: U(an).tint,
                blur: U(an).blur,
                optics: U(an).optics,
                class: [P0, $0]
              }), {
                default: Ee(() => [
                  (L(), Ze(Ya(u)))
                ]),
                _: 2
              }, 1040, ["tint", "blur", "optics", "class"])
            ]),
            default: Ee(() => [
              W("div", F0, [
                (L(!0), V(Yt, null, va(e.item.items, (l, u) => (L(), Ze(n, {
                  key: l.value,
                  item: l,
                  index: u,
                  onSelect: o[0] || (o[0] = (r) => a("select", r))
                }, null, 8, ["item", "index"]))), 128))
              ])
            ]),
            _: 1
          })
        ]),
        _: 1
      })) : (L(), Ze(U(el), {
        key: 1,
        disabled: e.item.disabled,
        "data-destructive": e.item.destructive ? "" : void 0,
        style: lt({ "--glass-i": e.index ?? 0 }),
        "on-select": () => a("select", e.item.value),
        class: Oe([yi, "data-[destructive]:text-red-600 group-data-[glass-tone=dark]/glass:data-[destructive]:text-red-400"])
      }, {
        default: Ee(() => [
          da(We(e.item.label), 1)
        ]),
        _: 1
      }, 8, ["disabled", "data-destructive", "style", "on-select"]));
    };
  }
}), wn = /* @__PURE__ */ qt({
  __name: "GlassPopupSurface",
  props: {
    popup: {}
  },
  setup(e) {
    const t = e, a = Kt(), s = Kt(), o = Kt();
    return mt(() => [a.value, s.value, o.value, t.popup], ([n, l, u, r], i, c) => {
      n && l && u && c(r.setPanel(n, l, u));
    }, { flush: "post" }), (n, l) => (L(), V(Yt, null, [
      W("canvas", {
        ref_key: "canvas",
        ref: a,
        "aria-hidden": "true",
        style: { position: "absolute", "z-index": "-1", "max-width": "none", "pointer-events": "none", width: "0", height: "0" }
      }, null, 512),
      W("span", {
        ref_key: "hold",
        ref: s,
        "aria-hidden": "true",
        "data-glass-hold": ""
      }, null, 512),
      W("span", {
        ref_key: "shadow",
        ref: o,
        "aria-hidden": "true",
        "data-glass-card-shadow": ""
      }, null, 512)
    ], 64));
  }
}), z0 = { class: "sr-only" }, Xl = /* @__PURE__ */ qt({
  __name: "GlassPopupText",
  props: {
    text: {},
    delay: { default: 0 }
  },
  setup(e) {
    return (t, a) => (L(), V("span", null, [
      W("span", z0, We(e.text), 1),
      W("span", {
        "aria-hidden": "true",
        style: lt({ "--glass-at": e.delay + "s" })
      }, [
        (L(!0), V(Yt, null, va(Array.from(e.text), (s, o) => (L(), V("span", {
          key: o,
          "data-glass-char": "",
          style: lt({ "--glass-c": o })
        }, We(s), 5))), 128))
      ], 4)
    ]));
  }
}), I0 = { class: "inline-flex items-center gap-[inherit]" }, O0 = {
  "data-glass-list": "",
  class: "flex flex-col"
}, _l = /* @__PURE__ */ qt({
  inheritAttrs: !1,
  __name: "GlassMenu",
  props: {
    label: {},
    items: {},
    mode: { default: "grow" },
    over: {},
    from: { default: "top" },
    tempo: {},
    side: { default: "bottom" },
    align: {},
    sideOffset: {}
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const a = e, s = t, o = Mr(() => ({
      opening: a.mode === "grow" ? "grow" : a.over ? "morph" : "stretch",
      from: a.from,
      get tempo() {
        return a.tempo;
      }
    }));
    return gn(hn, o), (n, l) => (L(), Ze(U(_c), Ta(n.$attrs, {
      items: e.label === void 0 && !n.$slots.anchor && !n.$slots.trigger ? e.items : void 0
    }), {
      default: Ee(() => [
        e.label === void 0 && !n.$slots.anchor && !n.$slots.trigger ? Nt(n.$slots, "default", {}, void 0, void 0, 0) : (L(), V(Yt, { key: 1 }, [
          n.$slots.anchor ? Nt(n.$slots, "anchor", { popup: U(o) }, void 0, void 0, 0) : (L(), Ze(U(Jn), {
            key: 1,
            "data-glass-host": "",
            class: Oe(["glass-native inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 px-5 whitespace-nowrap text-neutral-900 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0", e.mode === "grow" ? "h-12 text-[15px] font-medium" : "h-10 text-sm font-semibold"])
          }, {
            default: Ee(() => [
              He(vs, { popup: U(o) }, null, 8, ["popup"]),
              W("span", I0, [
                Nt(n.$slots, "trigger", {}, () => [
                  e.over ? (L(), Ze(Xl, {
                    key: 0,
                    text: e.label ?? ""
                  }, null, 8, ["text"])) : (L(), V(Yt, { key: 1 }, [
                    da(We(e.label), 1)
                  ], 64))
                ])
              ])
            ]),
            _: 3
          }, 8, ["class"])),
          He(U(tl), {
            "data-glass-popup": "",
            "data-glass-skip": "",
            side: e.over === "center" ? "bottom" : e.side,
            align: e.align ?? (e.mode === "grow" ? "start" : "center"),
            "side-offset": e.sideOffset ?? (e.mode === "grow" ? 8 : e.over ? 0 : 12),
            class: Oe(["group/glass min-w-44 rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", e.over && e.sideOffset === void 0 ? e.over === "center" ? U(Dl) : U(Nl) : ""])
          }, {
            default: Ee(() => [
              He(wn, { popup: U(o) }, null, 8, ["popup"]),
              W("div", O0, [
                Nt(n.$slots, "default", {}, () => [
                  (L(!0), V(Yt, null, va(e.items, (u, r) => (L(), Ze(B0, {
                    key: u.value,
                    item: u,
                    index: r,
                    onSelect: l[0] || (l[0] = (i) => s("select", i))
                  }, null, 8, ["item", "index"]))), 128))
                ])
              ])
            ]),
            _: 3
          }, 8, ["side", "align", "side-offset", "class"])
        ], 64))
      ]),
      _: 3
    }, 16, ["items"]));
  }
}), ov = /* @__PURE__ */ qt({
  __name: "GlassDropdownMenu",
  props: {
    label: {},
    items: {},
    over: {},
    from: {},
    tempo: {}
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const a = t;
    return (s, o) => (L(), Ze(_l, {
      label: e.label,
      items: e.items,
      over: e.over,
      from: e.from,
      tempo: e.tempo,
      mode: "dropdown",
      onSelect: o[0] || (o[0] = (n) => a("select", n))
    }, mn({ _: 2 }, [
      s.$slots.anchor ? {
        name: "anchor",
        fn: Ee((n) => [
          Nt(s.$slots, "anchor", sn(nn(n)))
        ]),
        key: "0"
      } : void 0,
      s.$slots.trigger ? {
        name: "trigger",
        fn: Ee(() => [
          Nt(s.$slots, "trigger")
        ]),
        key: "1"
      } : void 0,
      s.$slots.default ? {
        name: "default",
        fn: Ee(() => [
          Nt(s.$slots, "default")
        ]),
        key: "2"
      } : void 0
    ]), 1032, ["label", "items", "over", "from", "tempo"]));
  }
}), D0 = {
  sm: { h: 32, pad: 12, text: "text-[16px] sm:text-[13px]", icon: "[&_svg]:size-3.5" },
  md: { h: 40, pad: 16, text: "text-[16px] sm:text-sm", icon: "[&_svg]:size-4" },
  lg: { h: 48, pad: 18, text: "text-[16px]", icon: "[&_svg]:size-[18px]" }
}, N0 = 1.25, Mi = {
  outlineColor: "#000000",
  outlineAlpha: 0.13,
  outlineWidth: 0.85,
  inner: 0.25,
  reflection: 0.25,
  caustic: 0.25,
  rim: 0.75,
  mirror: 0.25,
  saturation: 2,
  shadow: 1.74,
  shadowSoftness: 4.17,
  shadowOffset: 1.82,
  shadowFlush: !0
}, U0 = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/70 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/70 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
}, ki = "ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", _n = { x: [0, -2, 2, -2, 2, 0], ms: 200, ease: "cubic-bezier(.42,0,1,1)" }, cr = {
  from: { y: 20, scale: 0.9, blur: 4 },
  spring: { bounce: 0.2, visualDuration: 0.2 },
  hideAfter: 2e3,
  leave: { y: -20, scale: 1.4, blur: 12, ms: 300, ease: "cubic-bezier(0,0,.58,1)" }
};
function W0({ bounce: e, visualDuration: t }) {
  const a = 2 * Math.PI / (t * 1.2), s = Math.min(1, Math.max(0.05, 1 - e)), o = a * Math.sqrt(Math.max(1e-6, 1 - s * s)), n = (i) => Math.exp(-s * a * i) * (Math.cos(o * i) + s * a / o * Math.sin(o * i)), l = Math.log(1e3 * Math.hypot(1, s * a / o)) / (s * a), u = 48, r = Array.from({ length: u + 1 }, (i, c) => (c === u ? 1 : 1 - n(l * c / u)).toFixed(4));
  return { ms: Math.round(l * 1e3), easing: `linear(${r.join(", ")})` };
}
const ur = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function dr(e) {
  const t = document.timeline.currentTime;
  return t !== null && (e.startTime = t), e;
}
const G0 = /* @__PURE__ */ qt({
  __name: "GlassInputErrorPill",
  props: {
    content: {},
    leaving: { type: Boolean }
  },
  emits: ["gone"],
  setup(e, { emit: t }) {
    const a = e, s = t, o = Kt();
    let n;
    return io(() => {
      const l = o.value;
      if (!l) return;
      const { from: u, spring: r } = cr, i = W0(r);
      n = ur() ? l.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: "ease-out" }) : dr(l.animate([
        { opacity: 0, transform: `translateY(${u.y}px) scale(${u.scale})`, filter: `blur(${u.blur}px)` },
        { opacity: 1, transform: "translateY(0px) scale(1)", filter: "blur(0px)" }
      ], { duration: i.ms, easing: i.easing }));
    }), $o(() => n?.cancel()), mt(() => a.leaving, (l, u, r) => {
      const i = o.value;
      if (!l || !i) return;
      const { leave: c } = cr;
      n && n.playState !== "finished" && n.commitStyles(), n?.cancel();
      const h = ur() ? i.animate([{ opacity: 0 }], { duration: 150, easing: "ease-out", fill: "forwards" }) : dr(i.animate(
        [{ opacity: 0, transform: `translateY(${c.y}px) scale(${c.scale})`, filter: `blur(${c.blur}px)` }],
        { duration: c.ms, easing: c.ease, fill: "forwards" }
      ));
      h.onfinish = () => s("gone"), r(() => h.cancel());
    }, { flush: "post" }), (l, u) => (L(), V("span", {
      ref_key: "element",
      ref: o,
      class: "[grid-area:1/1] rounded-full bg-[#CE2C3C1F] px-3.5 py-1.5 text-sm leading-5 tracking-[0.02em] whitespace-nowrap text-[#A12D39] backdrop-blur-[3px] dark:bg-[#FF5C6C29] dark:text-[#FFA3AC]"
    }, We(e.content), 513));
  }
}), X0 = {
  key: 0,
  class: "flex shrink-0 items-center whitespace-nowrap opacity-60 select-none"
}, _0 = {
  key: 1,
  class: "flex shrink-0 items-center whitespace-nowrap opacity-60 select-none"
}, H0 = ["aria-label", "aria-hidden", "tabindex"], q0 = { class: "relative h-0" }, V0 = {
  "aria-hidden": "true",
  class: "pointer-events-none absolute inset-x-0 top-1 z-10 grid justify-items-center"
}, Y0 = /* @__PURE__ */ qt({
  inheritAttrs: !1,
  __name: "GlassInput",
  props: /* @__PURE__ */ ro({
    label: {},
    placeholder: {},
    error: {},
    name: {},
    type: { default: "text" },
    disabled: { type: Boolean },
    required: { type: Boolean },
    readOnly: { type: Boolean },
    size: { default: "md" },
    clearable: { type: Boolean, default: !0 },
    clearLabel: { default: "清空" },
    shake: { type: Boolean, default: !0 },
    material: { default: "clear" },
    tint: { default: 0.74 },
    blur: { default: 3.5 },
    optics: {},
    inputClass: {}
  }, {
    modelValue: { required: !0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, a = bo(e, "modelValue"), s = Is(), o = Pe(() => D0[t.size]), n = Pe(() => ({ ...Mi, ...t.optics, dark: { ...Mi.dark, ...t.optics?.dark } })), l = Pe(() => t.clearable && a.value !== "" && !t.disabled && !t.readOnly), u = Kt(), r = Jc(), i = Kt([]);
    let c = -1 / 0, h = 0;
    function f(y) {
      y && (c = performance.now()), i.value = [
        ...i.value.map((m) => m.leaving ? m : { ...m, leaving: !0 }),
        ...y ? [{ key: ++h, content: y, leaving: !1 }] : []
      ];
    }
    mt(() => t.error, (y) => {
      (!y || performance.now() - c > 150) && f(y);
    }, { flush: "post" });
    const M = Pe(() => i.value.find((y) => !y.leaving)?.key);
    mt(M, (y, m, S) => {
      if (!y) return;
      const k = setTimeout(() => {
        i.value = i.value.map((g) => g.key === y ? { ...g, leaving: !0 } : g);
      }, cr.hideAfter);
      S(() => clearTimeout(k));
    });
    function w(y) {
      i.value = i.value.filter((m) => m.key !== y);
    }
    function v(y) {
      r.clear({ reason: "clear-press", event: y }), r.focus();
    }
    return mt([u, () => t.shake], ([y, m], S, k) => {
      const g = y?.querySelector("input");
      if (!y || !g) return;
      let b;
      const R = () => {
        !m || ur() || b?.playState === "running" && Number(b.currentTime ?? 0) < 60 || (b?.cancel(), b = dr(y.animate(_n.x.map((A) => ({ transform: "translateX(" + A + "px)", easing: _n.ease })), { duration: _n.ms })));
      };
      let d = g.getAttribute("aria-invalid") === "true";
      const x = new MutationObserver(() => {
        const A = g.getAttribute("aria-invalid") === "true";
        A && !d && R(), d = A;
      });
      x.observe(g, { attributes: !0, attributeFilter: ["aria-invalid"] });
      const T = () => {
        R(), performance.now() - c > 100 && f(t.error || g.validationMessage);
      };
      g.addEventListener("invalid", T), k(() => {
        x.disconnect(), g.removeEventListener("invalid", T), b?.cancel();
      });
    }, { flush: "post" }), (y, m) => (L(), V("div", {
      ref_key: "host",
      ref: u,
      class: "max-w-full"
    }, [
      He(U(ol), {
        invalid: !!e.error,
        class: "glass-input-field grid max-w-full grid-cols-1 gap-2"
      }, {
        default: Ee(() => [
          e.label ? (L(), Ze(U(sl), {
            key: 0,
            class: "glass-input-label text-sm font-medium text-neutral-900 dark:text-white"
          }, {
            default: Ee(() => [
              da(We(e.label), 1)
            ]),
            _: 1
          })) : at("", !0),
          He(U(eu), {
            "data-glass-host": "",
            style: lt({ height: o.value.h + "px", paddingInline: o.value.pad + "px" }),
            class: Oe(["group/glass relative inline-flex shrink-0 cursor-text items-center gap-2 rounded-full has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-40", [o.value.text, o.value.icon, /(^|\s)!?(w-|max-w-full)/.test(String(U(s).class ?? "")) ? "" : "w-72 max-w-full", U(U0)[e.material], U(s).class]])
          }, {
            default: Ee(() => [
              He(So, {
                material: e.material,
                tint: e.tint,
                blur: e.blur,
                swell: !1,
                droplet: e.clearable ? l.value ? "apart" : "merged" : "none",
                optics: n.value
              }, null, 8, ["material", "tint", "blur", "droplet", "optics"]),
              y.$slots.start ? (L(), V("span", X0, [
                Nt(y.$slots, "start", {}, void 0, !0)
              ])) : at("", !0),
              He(U(tu), {
                controller: U(r),
                modelValue: a.value,
                "onUpdate:modelValue": m[0] || (m[0] = (S) => a.value = S),
                placeholder: e.placeholder,
                name: e.name,
                required: e.required,
                type: e.type,
                disabled: e.disabled,
                "read-only": e.readOnly,
                class: Oe(["glass-native glass-input-native h-full min-w-0 flex-1 bg-transparent font-medium placeholder:font-normal placeholder:text-current/50 disabled:cursor-not-allowed", e.inputClass])
              }, null, 8, ["controller", "modelValue", "placeholder", "name", "required", "type", "disabled", "read-only", "class"]),
              y.$slots.end ? (L(), V("span", _0, [
                Nt(y.$slots, "end", {}, void 0, !0)
              ])) : at("", !0),
              e.clearable ? (L(), V(Yt, { key: 2 }, [
                W("span", {
                  "aria-hidden": "true",
                  class: Oe(["-ml-2 shrink-0 transition-[width] duration-300", U(ki)]),
                  style: lt({ width: (l.value ? o.value.h * U(N0) - o.value.pad / 2 : 0) + "px" })
                }, null, 6),
                W("button", {
                  type: "button",
                  "data-glass-drop": "",
                  "aria-label": e.clearLabel,
                  "aria-hidden": !l.value || void 0,
                  tabindex: l.value ? 0 : -1,
                  onClick: v,
                  style: lt({ width: o.value.h + "px", height: o.value.h + "px" }),
                  class: Oe(["glass-native absolute top-1/2 -translate-y-1/2 grid cursor-pointer place-items-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]", [e.material === "clear" ? "-right-px" : "right-0", l.value ? "" : "pointer-events-none"]])
                }, [
                  W("span", {
                    "aria-hidden": "true",
                    class: Oe(["grid place-items-center transition-[opacity,scale,filter]", [U(ki), l.value ? "scale-100 opacity-70 blur-none delay-150 duration-300" : "scale-[.4] opacity-0 blur-[6px] duration-150 motion-reduce:scale-100 motion-reduce:blur-none"]])
                  }, [...m[1] || (m[1] = [
                    W("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2.25",
                      "stroke-linecap": "round",
                      "aria-hidden": "true"
                    }, [
                      W("path", { d: "M7 7l10 10M17 7 7 17" })
                    ], -1)
                  ])], 2)
                ], 14, H0)
              ], 64)) : at("", !0)
            ]),
            _: 3
          }, 8, ["style", "class"]),
          He(U(Qc), { class: "sr-only" }, {
            default: Ee(() => [
              da(We(e.error), 1)
            ]),
            _: 1
          }),
          W("div", q0, [
            W("div", V0, [
              (L(!0), V(Yt, null, va(i.value, (S) => (L(), Ze(G0, {
                key: S.key,
                content: S.content,
                leaving: S.leaving,
                onGone: (k) => w(S.key)
              }, null, 8, ["content", "leaving", "onGone"]))), 128))
            ])
          ])
        ]),
        _: 3
      }, 8, ["invalid"])
    ], 512));
  }
}), sv = /* @__PURE__ */ Uo(Y0, [["__scopeId", "data-v-93b36702"]]), yn = "relative flex h-10 cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 font-medium whitespace-nowrap outline-none select-none data-[disabled]:cursor-not-allowed data-[highlighted]:bg-current/10 [&_svg]:size-4 [&_svg]:shrink-0", Hl = "min-w-44 rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", K0 = "glass-native inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 text-[15px] font-medium whitespace-nowrap text-neutral-900 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0", j0 = "overflow-visible! origin-(--transform-origin) transition-[opacity,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] data-[ending-style]:duration-100 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.97] data-[starting-style]:opacity-0 motion-reduce:transition-none motion-reduce:scale-100! data-[glass-tone=dark]:[&_[data-destructive]]:text-red-400", nv = _l;
function Wo(e, t, a, s = !1) {
  const o = (n, { attrs: l, slots: u }) => Ba(e, Ta({ class: t, "data-glass-item": s ? "" : void 0 }, l), a ? { ...u, default: (r) => [u.default?.(r), a()] } : u);
  return o.inheritAttrs = !1, o;
}
function ql(e, t) {
  return Ba("svg", {
    "aria-hidden": !0,
    class: t,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": 2,
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  }, [Ba("path", { d: e })]);
}
const rv = qt({
  name: "GlassMenuTrigger",
  inheritAttrs: !1,
  props: { asChild: Boolean },
  setup(e, { attrs: t, slots: a }) {
    const s = $s(hn, null), o = $s(kr, null);
    Vi((l) => {
      e.asChild && s && o && l(o.register(s.value));
    });
    const n = (l) => Ba("span", { class: "inline-flex items-center gap-[inherit]" }, l == null ? [] : [l]);
    return () => {
      if (!e.asChild) {
        const l = /(^|\s)!?px-/.test(Oe(t.class));
        return Ba(Jn, Ta({ class: [K0, !l && "px-5"], "data-glass-host": "" }, t), {
          default: (u) => [
            s && Ba(vs, { popup: s.value }),
            n(a.default?.(u))
          ]
        });
      }
      return Ba(Jn, t, {
        render: ({ props: l, state: u }) => {
          const r = a.default?.({ state: u })?.filter((M) => M.type !== Hi && !(M.type === _i && !String(M.children).trim())), i = r?.length === 1 ? r[0] : void 0;
          if (!i) return [];
          if (!s || o) return oc(i, l, !0);
          const c = (M) => [Ba(vs, { popup: s.value }), n(M)], h = Ta({ "data-glass-host": "" }, i.props ?? {}, l);
          if (typeof i.type == "string") return Ba(i.type, h, c(i.children));
          const f = i.children;
          return Ba(i.type, h, {
            ...f,
            default: (...M) => c(f?.default?.(...M))
          });
        }
      });
    };
  }
}), iv = qt({
  name: "GlassMenuContent",
  inheritAttrs: !1,
  setup(e, { attrs: t, slots: a }) {
    const s = $s(hn, null);
    return gn(hn, null), io(Ul), () => Ba(tl, Ta({
      side: "bottom",
      align: "start",
      sideOffset: 8,
      class: ["group/glass", Hl, !s && "bg-white/90 backdrop-blur-md dark:bg-neutral-900/90 dark:text-white"],
      "data-glass-popup": s ? "" : void 0,
      "data-glass-skip": ""
    }, t), {
      default: (o) => [
        s && Ba(wn, { popup: s.value }),
        Ba("div", { "data-glass-list": "", class: "flex flex-col" }, a.default?.(o))
      ]
    });
  }
}), lv = Wo(
  el,
  yn + " data-[destructive]:text-red-600 group-data-[glass-tone=dark]/glass:data-[destructive]:text-red-400"
), cv = Wo(
  Hc,
  yn,
  () => Ba(al, { class: "ml-auto pl-4" }, { default: () => ql("M5 12.5l4.5 4.5L19 7.5") }),
  !0
), uv = Wo(qc, "flex flex-col"), dv = Wo(
  Vc,
  yn,
  () => Ba(al, { class: "ml-auto pl-4" }, { default: () => Ba("span", { "aria-hidden": !0, class: "block size-2 rounded-full bg-current" }) }),
  !0
), hv = Wo(Yc, "flex flex-col"), fv = Wo(Kc, "px-3.5 pt-2 pb-1 text-xs font-medium opacity-55 select-none"), pv = Wo(jc, "ml-auto pl-6 text-[13px] font-normal tracking-wide opacity-50"), mv = Wo(Zc, "mx-3.5 my-1 h-px shrink-0 bg-current/15"), gv = Zi, vv = Wo(
  Qi,
  yn + " data-[open]:bg-current/10",
  () => ql("M9 6l6 6-6 6", "ml-auto opacity-50 rtl:-scale-x-100"),
  !0
), Z0 = (e, { attrs: t, slots: a }) => Ba(Ji, Ta({
  sideOffset: 14,
  alignOffset: -6,
  "data-glass-skip": "",
  class: [Hl, j0]
}, t), {
  render: ({ props: s, children: o }) => Ba(bn, Ta(an, s), { default: () => [Ba(o)] }),
  default: (s) => Ba("div", { class: "flex flex-col" }, [a.default?.(s)])
});
Z0.inheritAttrs = !1;
const Q0 = (e, { attrs: t, slots: a }) => {
  const s = $s(kr, null);
  return Ba(Yi, Ta({ type: "button", class: ["glass-native", s?.itemClass.value] }, t), a);
};
Q0.inheritAttrs = !1;
const J0 = { class: "inline-flex items-center gap-[inherit]" }, ep = {
  "data-glass-list": "",
  class: "flex flex-col gap-3"
}, bv = /* @__PURE__ */ qt({
  __name: "GlassPopover",
  props: /* @__PURE__ */ ro({
    label: { default: "浮层" },
    trigger: {},
    from: { default: "bottom" },
    over: { default: "center" },
    tempo: {},
    side: { default: "bottom" },
    align: { default: "center" },
    sideOffset: {}
  }, {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, a = bo(e, "modelValue"), s = Mr(() => ({ opening: "morph", from: t.from, tempo: t.tempo }));
    return (o, n) => (L(), Ze(U(au), {
      modelValue: a.value,
      "onUpdate:modelValue": n[0] || (n[0] = (l) => a.value = l)
    }, {
      default: Ee(() => [
        He(U(ou), {
          "data-glass-host": "",
          class: "glass-native inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 px-5 text-[15px] font-medium whitespace-nowrap text-neutral-900 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0"
        }, {
          default: Ee(() => [
            He(vs, { popup: U(s) }, null, 8, ["popup"]),
            W("span", J0, [
              Nt(o.$slots, "trigger", {}, () => [
                He(Xl, {
                  text: e.trigger ?? e.label
                }, null, 8, ["text"])
              ])
            ])
          ]),
          _: 3
        }),
        He(U(su), {
          "data-glass-popup": "",
          "data-glass-skip": "",
          "aria-label": e.label,
          side: e.over === "center" ? "bottom" : e.side,
          align: e.align,
          "side-offset": e.sideOffset ?? 0,
          class: Oe(["group/glass w-72 max-w-[calc(100vw-1rem)] rounded-[26px] p-4 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", e.sideOffset === void 0 ? e.over === "center" ? U(Dl) : U(Nl) : ""])
        }, {
          default: Ee(() => [
            He(wn, { popup: U(s) }, null, 8, ["popup"]),
            W("div", ep, [
              Nt(o.$slots, "default")
            ])
          ]),
          _: 3
        }, 8, ["aria-label", "side", "align", "side-offset", "class"])
      ]),
      _: 3
    }, 8, ["modelValue"]));
  }
}), Xo = 48, tp = 4, ap = {
  opening: { mass: 1, stiffness: 545, damping: 47 },
  closing: { mass: 1, stiffness: 841, damping: 58 },
  rowMs: 250,
  rowBackMs: 200
}, go = {
  /** The gap between droplets, and between the field and the first one (px). */
  gap: 8,
  /** The field keeps at least this much of itself (px) when its droplets are out: fewer come out of a narrow one. */
  bodyMin: 120,
  /**
   * The field growing into its results, and shutting over them: its height rides a spring with
   * some weight. More `mass` makes it slower to start and to stop (and, past what `damping`
   * holds, it swings past its place before it settles); more `stiffness` pulls it there harder;
   * more `damping` calms it. Shutting is the softer of the two, so an emptied field never snaps.
   */
  opening: { mass: 7, stiffness: 586, damping: 132 },
  closing: { mass: 4, stiffness: 307, damping: 132 },
  /** Typed in while its droplets are out, the field takes them back in first: it opens this much later (ms). */
  meltMs: 91,
  /** The text's own room follows the field's end: over this long as the droplets come out (ms), and this long as they go back in. */
  rowMs: 500,
  rowBackMs: 248,
  /**
   * A droplet's icon rides with its droplet and comes in as it lands: it begins to show once the
   * droplet is `iconFrom` of the way out (0–1) and is all there at `iconTo`. On the way it fades
   * up, grows from its own centre (from `iconScale` × its size) and clears out of `iconBlur` px
   * of blur. Each droplet has its own way out, so the icons come in order.
   */
  iconFrom: 0.7,
  iconTo: 0.99,
  iconScale: 0.4,
  iconBlur: 7,
  /** A placeholder too long for the field flows through it at this speed (px a second), its two copies this far apart (px). */
  flowSpeed: 44,
  flowGap: 40,
  /** With `arrive`: the field comes in over this long (ms), from this much larger (×). */
  arriveMs: 149,
  arriveScale: 1.1
}, Si = "linear-gradient(to right,transparent,#000 14px,#000 calc(100% - 14px),transparent)", op = { maskImage: Si, WebkitMaskImage: Si }, sp = `
@keyframes glass-search-in{from{opacity:0;scale:var(--glass-search-from,1.1);filter:blur(4px)}}
[data-glass-arrive]{animation:glass-search-in var(--glass-search-ms,149ms) cubic-bezier(.2,.9,.3,1.12)}
@keyframes glass-search-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-arrive]{animation:glass-search-fade .15s ease-out}}
`, Ti = {
  outlineColor: "#000000",
  outlineAlpha: 0.13,
  outlineWidth: 0.85,
  inner: 0.25,
  reflection: 0.25,
  caustic: 0.25,
  rim: 0.75,
  mirror: 0.25,
  saturation: 2,
  shadow: 1.74,
  shadowSoftness: 4.17,
  shadowOffset: 1.82,
  shadowFlush: !0
}, np = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/70 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/70 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
}, rp = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": !0 }, ip = ["data-state"], lp = ["aria-label"], cp = {
  key: 1,
  "aria-hidden": "true",
  class: "pointer-events-none absolute inset-0 flex items-center overflow-hidden font-medium whitespace-pre"
}, up = { class: "invisible" }, dp = { class: "rounded-[5px] bg-current/15" }, hp = { class: "truncate font-normal opacity-50" }, fp = {
  key: 1,
  class: "flex gap-1.5 overflow-x-auto px-3 pt-2.5 [scrollbar-width:none]"
}, pp = ["tabindex", "onClick"], mp = {
  "aria-hidden": "true",
  class: "grid size-7 shrink-0 place-items-center [&_svg]:size-5"
}, gp = { class: "min-w-0 flex-1" }, vp = { class: "block truncate text-[15px] leading-5 font-medium" }, bp = {
  key: 0,
  class: "block truncate text-xs leading-4 opacity-60"
}, xp = {
  key: 0,
  class: "shrink-0 pr-1 text-xs opacity-50"
}, wp = {
  key: 2,
  "aria-hidden": "true",
  class: "max-h-[min(20rem,60vh)] overflow-hidden p-1.5"
}, yp = ["data-highlighted"], Mp = { class: "grid size-7 shrink-0 place-items-center [&_svg]:size-5" }, kp = { class: "min-w-0 flex-1" }, Sp = { class: "block truncate text-[15px] leading-5 font-medium" }, Tp = {
  key: 0,
  class: "block truncate text-xs leading-4 opacity-60"
}, Ep = {
  key: 0,
  class: "shrink-0 pr-1 text-xs opacity-50"
}, Rp = ["aria-label", "title", "aria-hidden", "tabindex", "onClick"], Ei = "flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl px-2.5 py-1.5 outline-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 data-[highlighted]:bg-current/10 data-[pending]:opacity-60", Ri = "glass-native inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-current/10 pr-2.5 pl-2 text-[13px] font-medium whitespace-nowrap outline-none select-none hover:bg-current/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] [&_svg]:size-3.5 [&_svg]:shrink-0", Cp = /* @__PURE__ */ qt({
  __name: "GlassSearch",
  props: /* @__PURE__ */ ro({
    layers: {},
    items: {},
    label: {},
    placeholder: {},
    onAction: {},
    defaultLayer: { default: null },
    layersAfter: { default: 2e3 },
    arrive: { type: Boolean },
    empty: { default: "没有找到匹配项" },
    limit: { default: 50 },
    material: { default: "clear" },
    tint: { default: 0.74 },
    blur: { default: 3.5 },
    optics: {},
    tempo: {}
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ro(["select", "layerChange", "queryChange"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const a = (fe) => fe.normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i").toLowerCase();
    function s(fe, P) {
      if (!P) return 1;
      const ce = a(fe.label);
      return ce.startsWith(P) ? 5 : ce.split(/[\s\-_./]+/).some((Xe) => Xe.startsWith(P)) ? 4 : ce.includes(P) ? 3 : fe.keywords?.some((Xe) => a(Xe).includes(P)) ? 2 : 0;
    }
    const o = e, n = t, l = bo(e, "modelValue"), { gap: u, bodyMin: r, meltMs: i } = go, c = xr(() => o.tempo), h = Pe(() => c() === "quick" ? ap : go), f = Pe(() => ({ ...Ti, ...o.optics, dark: { ...Ti.dark, ...o.optics?.dark } })), M = nu(), w = Dt(o.defaultLayer), v = Pe(() => o.layers ?? [{ value: "components", label: "组件", items: o.items }]), y = Pe(() => v.value.find((fe) => fe.value === w.value) ?? null), m = Pe(() => l.value !== "" || y.value !== null);
    let S = 0;
    mt([l, w], () => {
      S++;
    }, { flush: "sync" }), $o(() => {
      S++;
    });
    function k(fe) {
      w.value = fe, n("layerChange", fe), M.focus();
    }
    function g(fe) {
      l.value = fe, n("queryChange", fe);
    }
    const b = Kt({}), R = Dt(0);
    mt([l, w, m, v], ([fe, P, ce, Xe], ft, N) => {
      if (!ce) {
        b.value = {};
        return;
      }
      const Ve = Xe.filter((ct) => ct.search && (!P || ct.value === P));
      if (!Ve.length) return;
      const yt = new AbortController();
      R.value = Ve.length;
      for (const ct of Ve)
        Promise.resolve().then(() => ct.search(fe, yt.signal)).then((ra) => {
          yt.signal.aborted || (b.value = { ...b.value, [ct.value]: ra });
        }, () => {
        }).finally(() => {
          yt.signal.aborted || R.value--;
        });
      N(() => {
        yt.abort(), R.value = 0;
      });
    });
    const d = Pe(() => {
      if (!m.value) return { rows: [], answered: /* @__PURE__ */ new Set() };
      const fe = a(l.value.trim()), P = /* @__PURE__ */ new Set(), ce = [];
      for (const Xe of v.value) {
        if (y.value && Xe !== y.value) continue;
        const ft = (Xe.items ?? []).map((Ve) => ({ item: Ve, score: s(Ve, fe) })), N = (b.value[Xe.value] ?? []).map((Ve) => ({ item: Ve, score: Math.max(1, s(Ve, fe)) }));
        for (const { item: Ve, score: yt } of [...ft, ...N]) {
          const ct = Xe.value + ":" + Ve.value;
          yt <= 0 || P.has(ct) || (P.add(ct), ce.push({ key: ct, item: Ve, layer: Xe, score: yt }));
        }
      }
      return { rows: ce.sort((Xe, ft) => ft.score - Xe.score).slice(0, Math.max(1, o.limit)), answered: new Set(ce.map((Xe) => Xe.layer)) };
    }), x = Pe(() => d.value.rows), T = Pe(() => y.value ? [] : v.value.filter((fe) => d.value.answered.has(fe))), A = Pe(() => x.value[0]), O = Pe(() => {
      const fe = l.value, P = A.value?.item.label;
      return P && fe && fe.length < 32 && P.length > fe.length && a(P.slice(0, fe.length)) === a(fe) ? P.slice(fe.length) : "";
    }), F = Pe(() => R.value > 0), D = Pe(() => m.value && (x.value.length > 0 || !F.value)), Z = Dt(!1), oe = Kt({ rows: x.value, chips: T.value, root: !y.value });
    mt([D, x, T, y], ([fe, P, ce, Xe], [ft]) => {
      fe && (oe.value = { rows: P, chips: ce, root: !Xe }), fe !== ft && (Z.value = !fe);
    }, { flush: "sync" });
    const H = Kt(), te = Kt(), le = Kt(), q = Dt(0), I = Dt(0);
    mt([le, H], ([fe, P], ce, Xe) => {
      if (!fe || !P) return;
      const ft = new ResizeObserver(() => {
        q.value = fe.offsetHeight, I.value = P.offsetWidth;
      });
      ft.observe(fe), ft.observe(P), Xe(() => ft.disconnect());
    }, { flush: "post" });
    const we = Dt(!1), me = Dt(!1), se = Dt(!1), ge = Pe(() => {
      const fe = Math.min(tp, Math.floor((I.value - r) / (Xo + u)));
      return v.value.length > 1 && fe > 1 ? v.value.slice(0, fe) : [];
    }), ht = Pe(() => (we.value || me.value) && !m.value && ge.value.length > 0);
    mt([ht, () => o.layersAfter], ([fe, P], ce, Xe) => {
      if (!fe) {
        se.value = !1;
        return;
      }
      const ft = setTimeout(() => {
        se.value = !0;
      }, Math.max(0, P));
      Xe(() => clearTimeout(ft));
    });
    const Te = Pe(() => ht.value && se.value), ze = Pe(() => ge.value.length * (Xo + u)), Ge = `(var(--glass-drop-out, 1) - ${go.iconFrom}) / ${Math.max(0.01, go.iconTo - go.iconFrom)}`, Qe = Dt(!1);
    mt(Te, (fe, P, ce) => {
      if (Qe.value = !fe, fe) return;
      const Xe = setTimeout(() => {
        Qe.value = !1;
      }, i);
      ce(() => clearTimeout(Xe));
    }, { flush: "sync" });
    const ot = { x: Xo, v: 0 }, Wt = Pe(() => Xo + (D.value && !Qe.value ? q.value : 0));
    mt([H, te, Wt, D, h], ([fe, P, ce, Xe, ft], N, Ve) => {
      if (!fe || !P) return;
      const yt = () => {
        ot.x = ce, ot.v = 0, fe.style.height = P.style.height = ce + "px", fe.dispatchEvent(new Event("glass-measure")), Xe || (Z.value = !1);
      };
      if (matchMedia("(prefers-reduced-motion: reduce)").matches || Xe && Math.abs(ot.v) <= 0.5 && ot.x > Xo + 0.5) return yt();
      const ct = (tt) => {
        const { mass: dt, stiffness: Ut, damping: Rt } = Xe ? ft.opening : ft.closing, vt = Math.max(0.05, dt), jt = Math.max(1, Ut), ua = xt(ot, ce, { omega: Math.sqrt(jt / vt), zeta: Math.max(0.05, Rt) / (2 * Math.sqrt(jt * vt)) }, Math.min(tt, 1 / 30));
        return P.style.height = fe.style.height, fe.style.height = Math.max(Xo * 0.85, ot.x).toFixed(2) + "px", fe.dispatchEvent(new Event("glass-measure")), ua || yt(), ua;
      }, ra = ko();
      if (ra) {
        Ve(ra.drive(ct));
        return;
      }
      let oa = 0, Et = 0;
      const st = (tt) => {
        const dt = Et ? (tt - Et) / 1e3 : 0.016666666666666666;
        Et = tt, ct(dt) && (oa = requestAnimationFrame(st));
      };
      oa = requestAnimationFrame(st), Ve(() => cancelAnimationFrame(oa));
    }, { flush: "post" });
    const Me = Kt(), et = Kt(), Re = Dt(0);
    mt([Me, et], ([fe, P], ce, Xe) => {
      if (!fe || !P) return;
      const ft = () => {
        Re.value = P.offsetWidth > fe.clientWidth + 0.5 ? P.offsetWidth : 0;
      }, N = new ResizeObserver(ft);
      N.observe(fe), N.observe(P), Xe(() => N.disconnect());
    }, { flush: "post" }), io(() => {
      if (document.getElementById("liquid-glass-search")) return;
      const fe = document.createElement("style");
      fe.id = "liquid-glass-search", fe.textContent = sp, document.head.append(fe);
    });
    function qe(fe) {
      const P = fe.currentTarget, ce = P.selectionStart === l.value.length && P.selectionEnd === l.value.length;
      O.value && A.value && (fe.key === "Tab" && !fe.shiftKey || fe.key === "ArrowRight" && ce) ? (fe.preventDefault(), g(A.value.item.label)) : fe.key === "Backspace" && !l.value && y.value ? (fe.preventDefault(), k(null)) : fe.key === "Escape" && (l.value || y.value) && (fe.preventDefault(), l.value ? g("") : k(null));
    }
    function Ct(fe) {
      fe.target instanceof Element && fe.target.closest('button, input, [role="option"]') || (fe.preventDefault(), M.focus());
    }
    function Je(fe) {
      const P = x.value.find((ft) => ft.key === fe);
      if (!P) return;
      const ce = ++S, Xe = o.onAction?.(P.item, P.layer);
      return Promise.resolve(Xe).then(async () => {
        n("select", P.item.value), await pr(), ce === S && g("");
      }, () => {
      }), Xe;
    }
    return (fe, P) => (L(), Ze(U(ru), {
      controller: U(M),
      query: l.value,
      filter: !1,
      status: F.value ? "loading" : "idle",
      "on-action": Je,
      onQueryChange: g,
      onFocusin: P[1] || (P[1] = (ce) => we.value = !0),
      onFocusout: P[2] || (P[2] = (ce) => !ce.currentTarget.contains(ce.relatedTarget) && (we.value = !1)),
      onPointerenter: P[3] || (P[3] = (ce) => ce.pointerType === "mouse" && (me.value = !0)),
      onPointerleave: P[4] || (P[4] = (ce) => me.value = !1),
      "data-glass-arrive": e.arrive ? "" : void 0,
      "data-glass-search-expanded": D.value || Z.value ? "" : void 0,
      style: lt(e.arrive ? { "--glass-search-from": U(go).arriveScale, "--glass-search-ms": U(go).arriveMs + "ms" } : void 0),
      class: Oe(["relative h-12 w-80 max-w-full", D.value || Z.value ? "z-20" : ""])
    }, {
      default: Ee(() => [
        W("div", {
          ref_key: "host",
          ref: H,
          "data-glass-host": "",
          "data-state": D.value ? "open" : "closed",
          onPointerdown: Ct,
          class: Oe(["group/glass absolute inset-x-0 top-0 h-12 cursor-text rounded-[24px] text-[16px]", U(np)[e.material]])
        }, [
          He(So, {
            material: e.material,
            tint: e.tint,
            blur: e.blur,
            swell: !1,
            droplet: Te.value ? "apart" : "merged",
            "rest-height": U(Xo),
            optics: f.value
          }, null, 8, ["material", "tint", "blur", "droplet", "rest-height", "optics"]),
          W("div", {
            ref_key: "clip",
            ref: te,
            class: "absolute inset-x-0 top-0 h-12 overflow-hidden rounded-[inherit]"
          }, [
            W("div", {
              class: "flex h-12 items-center gap-2.5 pl-4 transition-[padding] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",
              style: lt({ paddingRight: (Te.value ? ze.value + 8 : 14) + "px", transitionDuration: (Te.value ? h.value.rowMs : h.value.rowBackMs) + "ms" })
            }, [
              (L(), V("svg", Ta(U(rp), {
                class: ["size-[18px] shrink-0", we.value ? "search-icon-focused" : "opacity-60"]
              }), [...P[5] || (P[5] = [
                W("circle", {
                  cx: "11",
                  cy: "11",
                  r: "7"
                }, null, -1),
                W("path", { d: "m20 20-3.5-3.5" }, null, -1)
              ])], 16)),
              y.value ? (L(), V("button", {
                key: 0,
                type: "button",
                "aria-label": y.value.label,
                "aria-pressed": "true",
                class: Oe(Ri),
                onClick: P[0] || (P[0] = (ce) => k(null))
              }, [
                y.value.icon ? (L(), Ze(Ya(y.value.icon), { key: 0 })) : at("", !0),
                da(We(y.value.label), 1)
              ], 8, lp)) : at("", !0),
              W("div", {
                ref_key: "room2",
                ref: Me,
                class: "relative h-full min-w-0 flex-1"
              }, [
                He(U(iu), {
                  "aria-label": e.label,
                  "aria-expanded": D.value,
                  placeholder: e.placeholder,
                  autocomplete: "off",
                  autocorrect: "off",
                  spellcheck: !1,
                  enterkeyhint: "search",
                  onKeydown: qe,
                  class: "glass-native search-input relative h-full w-full bg-transparent font-medium placeholder:text-transparent"
                }, null, 8, ["aria-label", "aria-expanded", "placeholder"]),
                e.placeholder ? (L(), V("span", {
                  key: 0,
                  "aria-hidden": "true",
                  class: "pointer-events-none absolute inset-0 flex items-center overflow-hidden whitespace-pre text-current/50",
                  style: lt(Re.value && !l.value ? U(op) : void 0)
                }, [
                  W("span", {
                    ref_key: "sizer",
                    ref: et,
                    class: "invisible absolute"
                  }, We(e.placeholder), 513),
                  l.value ? at("", !0) : (L(), V(Yt, { key: 0 }, [
                    Re.value ? (L(), V("span", {
                      key: 0,
                      "data-glass-marquee": "",
                      class: "flex w-max",
                      style: lt({ "--glass-marquee-duration": ((Re.value + U(go).flowGap) / Math.max(1, U(go).flowSpeed)).toFixed(2) + "s" })
                    }, [
                      (L(), V(Yt, null, va(2, (ce) => W("span", {
                        key: ce,
                        style: lt({ paddingRight: U(go).flowGap + "px" })
                      }, We(e.placeholder), 5)), 64))
                    ], 4)) : (L(), V(Yt, { key: 1 }, [
                      da(We(e.placeholder), 1)
                    ], 64))
                  ], 64))
                ], 4)) : at("", !0),
                O.value ? (L(), V("span", cp, [
                  W("span", up, We(l.value), 1),
                  W("span", dp, We(O.value), 1),
                  W("span", hp, " — " + We(A.value?.layer.label), 1)
                ])) : at("", !0)
              ], 512),
              D.value && A.value && !Qe.value && (A.value.item.icon || A.value.layer.icon) ? (L(), V("span", {
                key: A.value.key,
                "aria-hidden": "true",
                class: "grid size-6 shrink-0 place-items-center [&_svg]:size-5"
              }, [
                (L(), Ze(Ya(A.value.item.icon ?? A.value.layer.icon)))
              ])) : at("", !0)
            ], 4),
            W("div", {
              ref_key: "body",
              ref: le
            }, [
              D.value || Z.value ? (L(), V("div", {
                key: 0,
                "aria-hidden": "true",
                class: Oe(["mx-4 h-px bg-current/10 transition-opacity duration-200 ease-out motion-reduce:transition-none", D.value ? "opacity-100" : "opacity-0"])
              }, null, 2)) : at("", !0),
              (D.value || Z.value) && oe.value.chips.length > 1 ? (L(), V("div", fp, [
                (L(!0), V(Yt, null, va(oe.value.chips, (ce) => (L(), V("button", {
                  key: ce.value,
                  type: "button",
                  "data-glass-pick": "",
                  "aria-pressed": "false",
                  tabindex: D.value ? 0 : -1,
                  class: Oe(Ri),
                  onClick: (Xe) => k(ce.value)
                }, [
                  ce.icon ? (L(), Ze(Ya(ce.icon), { key: 0 })) : at("", !0),
                  da(We(ce.label), 1)
                ], 8, pp))), 128))
              ])) : at("", !0),
              He(U(lu), {
                class: Oe(["max-h-[min(20rem,60vh)] overflow-y-auto overscroll-contain outline-none", D.value && x.value.length ? "p-1.5" : ""])
              }, {
                default: Ee(() => [
                  (L(!0), V(Yt, null, va(D.value ? x.value : [], (ce) => (L(), Ze(U(cu), {
                    key: ce.key,
                    value: ce.key,
                    label: ce.item.label,
                    disabled: ce.item.disabled,
                    "data-glass-item": "",
                    class: Oe(Ei)
                  }, {
                    default: Ee(() => [
                      W("span", mp, [
                        (L(), Ze(Ya(ce.item.icon ?? ce.layer.icon)))
                      ]),
                      W("span", gp, [
                        W("span", vp, We(ce.item.label), 1),
                        ce.item.description ? (L(), V("span", bp, We(ce.item.description), 1)) : at("", !0)
                      ]),
                      oe.value.root ? (L(), V("span", xp, We(ce.layer.label), 1)) : at("", !0)
                    ]),
                    _: 2
                  }, 1032, ["value", "label", "disabled"]))), 128))
                ]),
                _: 1
              }, 8, ["class"]),
              Z.value && oe.value.rows.length ? (L(), V("div", wp, [
                (L(!0), V(Yt, null, va(oe.value.rows, (ce, Xe) => (L(), V("div", {
                  key: ce.key,
                  "data-highlighted": Xe === 0 ? "" : void 0,
                  class: Oe(Ei)
                }, [
                  W("span", Mp, [
                    (L(), Ze(Ya(ce.item.icon ?? ce.layer.icon)))
                  ]),
                  W("span", kp, [
                    W("span", Sp, We(ce.item.label), 1),
                    ce.item.description ? (L(), V("span", Tp, We(ce.item.description), 1)) : at("", !0)
                  ]),
                  oe.value.root ? (L(), V("span", Ep, We(ce.layer.label), 1)) : at("", !0)
                ], 8, yp))), 128))
              ])) : at("", !0),
              D.value && !F.value && !x.value.length ? (L(), Ze(U(uu), {
                key: 3,
                class: "px-4 py-6 text-center text-sm opacity-60"
              }, {
                default: Ee(() => [
                  da(We(e.empty), 1)
                ]),
                _: 1
              })) : at("", !0)
            ], 512)
          ], 512),
          (L(!0), V(Yt, null, va(ge.value, (ce, Xe) => (L(), V("button", {
            key: ce.value,
            type: "button",
            "data-glass-drop": "",
            "aria-label": ce.label,
            title: ce.label,
            "aria-pressed": "false",
            "aria-hidden": !Te.value || void 0,
            tabindex: Te.value ? 0 : -1,
            onClick: (ft) => k(ce.value),
            style: lt({ right: (ge.value.length - 1 - Xe) * (U(Xo) + U(u)) + "px", translate: "var(--glass-drop-x, 0px) 0", scale: "var(--glass-drop-size, 1)" }),
            class: Oe(["glass-native absolute top-0 grid size-12 cursor-pointer place-items-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] [&_svg]:size-5", Te.value ? "" : "pointer-events-none [[data-glass-host]:not([data-glass-ready])_&]:opacity-0"])
          }, [
            P[6] || (P[6] = W("span", {
              "aria-hidden": "true",
              "data-glass-fallback": "",
              class: "absolute inset-0 -z-10 rounded-full border border-black/10 bg-white/70 backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/70"
            }, null, -1)),
            W("span", {
              "aria-hidden": "true",
              class: "grid place-items-center",
              style: lt({ opacity: "clamp(0, " + Ge + ", 1)", scale: "calc(" + U(go).iconScale + " + " + (1 - U(go).iconScale) + " * clamp(0, " + Ge + ", 1))", filter: "blur(calc((1 - clamp(0, " + Ge + ", 1)) * " + U(go).iconBlur + "px))" })
            }, [
              ce.icon ? (L(), Ze(Ya(ce.icon), { key: 0 })) : (L(), V(Yt, { key: 1 }, [
                da(We(ce.label.slice(0, 1)), 1)
              ], 64))
            ], 4)
          ], 14, Rp))), 128))
        ], 42, ip)
      ]),
      _: 1
    }, 8, ["controller", "query", "status", "data-glass-arrive", "data-glass-search-expanded", "style", "class"]));
  }
}), xv = /* @__PURE__ */ Uo(Cp, [["__scopeId", "data-v-1e6820f2"]]), Ap = {
  key: 0,
  "aria-hidden": "true",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  class: "size-4 shrink-0"
}, wv = /* @__PURE__ */ qt({
  __name: "GlassSelect",
  props: /* @__PURE__ */ ro({
    label: {},
    options: {},
    placeholder: {},
    name: {},
    disabled: { type: Boolean },
    required: { type: Boolean },
    tempo: {},
    compact: { type: Boolean }
  }, {
    modelValue: { required: !0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, a = bo(e, "modelValue"), s = Mr(() => ({
      matchWidth: !t.compact,
      get tempo() {
        return t.tempo;
      }
    }));
    return (o, n) => (L(), Ze(U(du), {
      value: a.value,
      items: e.compact ? e.options : void 0,
      placeholder: e.placeholder,
      disabled: e.disabled,
      name: e.name,
      required: e.required,
      onValueChange: n[0] || (n[0] = (l) => a.value = typeof l == "string" ? l : null)
    }, {
      default: Ee(() => [
        W("div", {
          class: Oe(["flex max-w-full flex-col", e.compact ? "items-start" : "w-64 gap-2"])
        }, [
          He(U(hu), {
            class: Oe(e.compact ? "sr-only" : "text-sm font-medium text-neutral-900 dark:text-white")
          }, {
            default: Ee(() => [
              da(We(e.label), 1)
            ]),
            _: 1
          }, 8, ["class"]),
          He(U(fu), {
            "data-glass-host": "",
            class: Oe(["glass-native relative flex h-12 cursor-pointer items-center rounded-full border border-black/10 bg-white/60 text-[15px] font-medium text-neutral-900 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", e.compact ? "justify-center gap-1.5 px-3" : "w-full justify-between pr-4 pl-5"])
          }, {
            default: Ee(() => [
              He(vs, { popup: U(s) }, null, 8, ["popup"]),
              He(U(pu), {
                class: Oe({ "sr-only": o.$slots.trigger })
              }, null, 8, ["class"]),
              Nt(o.$slots, "trigger", {}, () => [
                n[1] || (n[1] = W("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  class: "size-4 shrink-0 opacity-60"
                }, [
                  W("path", { d: "m6 9 6 6 6-6" })
                ], -1))
              ])
            ]),
            _: 3
          }, 8, ["class"])
        ], 2),
        He(U(mu), {
          "data-glass-popup": "",
          "data-glass-skip": "",
          "side-offset": 12,
          class: Oe(["rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", { "min-w-36": e.compact }])
        }, {
          default: Ee(() => [
            He(wn, { popup: U(s) }, null, 8, ["popup"]),
            He(U(gu), { class: "max-h-72 overflow-y-auto rounded-[18px] outline-none" }, {
              default: Ee(() => [
                (L(!0), V(Yt, null, va(e.options, (l, u) => (L(), Ze(U(vu), {
                  key: l.value,
                  value: l.value,
                  disabled: l.disabled,
                  style: lt({ "--glass-i": u }),
                  class: "relative flex h-10 cursor-pointer items-center justify-between gap-2 rounded-2xl px-3.5 font-medium outline-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 data-[highlighted]:bg-black/8 data-[selected]:font-semibold dark:data-[highlighted]:bg-white/12"
                }, {
                  default: Ee(() => [
                    W("span", null, We(l.label), 1),
                    e.compact && a.value === l.value ? (L(), V("svg", Ap, [...n[2] || (n[2] = [
                      W("path", { d: "m5 12 4 4L19 6" }, null, -1)
                    ])])) : at("", !0)
                  ]),
                  _: 2
                }, 1032, ["value", "disabled", "style"]))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["class"])
      ]),
      _: 3
    }, 8, ["value", "items", "placeholder", "disabled", "name", "required"]));
  }
}), Lp = ["data-glass-frozen"], Fp = {
  "data-glass-host": "",
  "data-glass-viewport": "",
  class: "glass-sheet-surface",
  "aria-hidden": "true"
}, Pp = {
  key: 1,
  class: "glass-sheet-handle",
  "aria-hidden": "true"
}, $p = {
  class: "glass-sheet-heading",
  "data-drawer-no-drag": ""
}, Bp = {
  class: "glass-sheet-body",
  "data-drawer-no-drag": ""
}, zp = {
  key: 2,
  class: "glass-sheet-footer",
  "data-drawer-no-drag": ""
}, yv = /* @__PURE__ */ qt({
  inheritAttrs: !1,
  __name: "GlassSheet",
  props: {
    modelValue: { type: Boolean },
    title: {},
    description: {},
    snapPoints: { default: () => [0.6, 0.9] },
    snap: {},
    draggable: { type: Boolean, default: !0 },
    dismissible: { type: Boolean, default: !0 },
    showClose: { type: Boolean, default: !0 },
    tempo: {},
    speed: {},
    closeLabel: { default: "Close" },
    handleLabel: { default: "Resize sheet" },
    tint: { default: 0.74 },
    blur: { default: 12 },
    dim: { default: 0.28 },
    live: { type: Boolean },
    optics: {}
  },
  emits: ["update:modelValue", "update:snap", "openChangeComplete"],
  setup(e, { emit: t }) {
    const a = e, s = t, o = Pe(() => {
      const v = [...new Set(a.snapPoints.filter((y) => y > 0 && y <= 1))];
      return v.length ? v.sort((y, m) => y - m) : [0.6];
    }), n = Pe(() => a.snap === void 0 ? void 0 : o.value.includes(a.snap) ? a.snap : o.value[0]), l = xr(() => a.tempo), u = Pe(() => {
      const v = a.speed !== void 0 && Number.isFinite(a.speed) ? Math.min(3, Math.max(0.5, a.speed)) : l() === "quick" ? 2 : 1;
      return { response: bu.ios.response / v };
    }), r = xu();
    function i() {
      a.modelValue && n.value !== void 0 && r.getSnapPoint() !== n.value && r.setSnapPoint(n.value);
    }
    mt([n, () => a.modelValue], i, { flush: "post" });
    function c(v) {
      a.modelValue && (M.value = void 0), !(typeof v != "number" || v === n.value) && (s("update:snap", v), pr(i));
    }
    const h = Pe(() => ({
      bendMode: "bezel",
      bendDepth: 0.12,
      refraction: 1.6,
      dispersion: 0.22,
      saturation: 1.4,
      rimShine: 0.68,
      light: 0.5,
      shadow: 0,
      cursorLight: !1,
      borderColor: "#ffffff",
      borderAlpha: 0.55,
      ...a.optics,
      dark: { tintColor: "#161821", borderAlpha: a.optics?.borderAlpha ?? 0.3, ...a.optics?.dark }
    })), f = Kt(), M = Kt();
    mt(() => a.modelValue, (v) => {
      if (v) {
        const y = n.value ?? r.getSnapPoint(), m = typeof y == "number" && o.value.includes(y) ? y : o.value[0];
        M.value = m / o.value[o.value.length - 1] * 100 + "%";
      } else f.value && (M.value = getComputedStyle(f.value).height);
    }, { immediate: !0 });
    function w(v) {
      v && a.modelValue && (M.value = void 0), s("openChangeComplete", v);
    }
    return mt([() => a.tint, () => a.blur, () => a.optics], () => {
      if (a.modelValue)
        for (const v of f.value?.querySelectorAll("[data-glass-host]:not([data-glass-viewport])") ?? [])
          v.dispatchEvent(new Event("glass-refresh"));
    }, { flush: "post" }), mt(f, (v, y, m) => {
      if (!v?.parentElement) return;
      const S = v.parentElement, k = () => {
        a.modelValue && S.hasAttribute("data-dragging") && (M.value = void 0), (a.modelValue || a.live) && Vo(v);
      }, g = new MutationObserver(k);
      g.observe(S, { attributes: !0, attributeFilter: ["style", "data-open", "data-dragging", "data-snap-point"] }), k(), m(() => g.disconnect());
    }, { flush: "post" }), (v, y) => (L(), Ze(U(wu), {
      "model-value": e.modelValue,
      modal: e.modelValue,
      driver: "pointer",
      "snap-points": o.value,
      controller: U(r),
      "default-snap-point": n.value,
      dismissible: e.dismissible,
      physics: u.value,
      "onUpdate:modelValue": y[0] || (y[0] = (m) => s("update:modelValue", m)),
      "onUpdate:snapPoint": c,
      onOpenChangeComplete: w
    }, {
      default: Ee(() => [
        v.$slots.background ? (L(), Ze(U(yu), {
          key: 0,
          class: "glass-sheet-background"
        }, {
          default: Ee(() => [
            Nt(v.$slots, "background")
          ]),
          _: 3
        })) : at("", !0),
        He(U(Mu), {
          "data-glass-skip": "",
          class: "glass-sheet-backdrop",
          style: lt({ "--sheet-dim": Math.max(0, Math.min(1, e.dim)) })
        }, null, 8, ["style"]),
        He(U(ku), Ta(v.$attrs, {
          class: "glass-sheet",
          "data-glass-skip": "",
          "data-drawer-no-drag": e.draggable ? void 0 : "",
          style: { height: o.value[o.value.length - 1] * 100 + "%", "--sheet-tint": Math.max(0, Math.min(1, e.tint)), "--sheet-blur": Math.max(0, e.blur) + "px" }
        }), {
          default: Ee(() => [
            W("div", {
              ref_key: "frame",
              ref: f,
              class: "glass-sheet-frame",
              "data-glass-snapshot-root": "isolated",
              "data-glass-frozen": !e.modelValue && !e.live,
              style: lt({ height: M.value })
            }, [
              W("div", Fp, [
                He(So, {
                  backdrop: "body",
                  swell: !1,
                  pull: !1,
                  tint: e.tint,
                  blur: e.blur,
                  live: e.live,
                  optics: h.value
                }, null, 8, ["tint", "blur", "live", "optics"])
              ]),
              o.value.length > 1 ? (L(), Ze(U(Su), {
                key: 0,
                class: "glass-sheet-handle",
                "aria-label": e.handleLabel
              }, null, 8, ["aria-label"])) : e.draggable ? (L(), V("div", Pp)) : at("", !0),
              W("div", $p, [
                W("div", null, [
                  He(U(Tu), { class: "glass-sheet-title" }, {
                    default: Ee(() => [
                      da(We(e.title), 1)
                    ]),
                    _: 1
                  }),
                  e.description ? (L(), Ze(U(Eu), {
                    key: 0,
                    class: "glass-sheet-description"
                  }, {
                    default: Ee(() => [
                      da(We(e.description), 1)
                    ]),
                    _: 1
                  })) : at("", !0)
                ]),
                e.showClose ? (L(), Ze(U(Ru), {
                  key: 0,
                  class: "glass-sheet-close",
                  "aria-label": e.closeLabel
                }, {
                  default: Ee(() => [...y[1] || (y[1] = [
                    W("svg", {
                      "aria-hidden": "true",
                      width: "18",
                      height: "18",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2.3",
                      "stroke-linecap": "round"
                    }, [
                      W("path", { d: "m6 6 12 12M18 6 6 18" })
                    ], -1)
                  ])]),
                  _: 1
                }, 8, ["aria-label"])) : at("", !0)
              ]),
              W("div", Bp, [
                Nt(v.$slots, "default")
              ]),
              v.$slots.footer ? (L(), V("div", zp, [
                Nt(v.$slots, "footer")
              ])) : at("", !0)
            ], 12, Lp)
          ]),
          _: 3
        }, 16, ["data-drawer-no-drag", "style"])
      ]),
      _: 3
    }, 8, ["model-value", "modal", "snap-points", "controller", "default-snap-point", "dismissible", "physics"]));
  }
}), Ip = {
  key: 0,
  class: "flex items-center justify-between px-1 text-[13px] font-medium"
}, Op = {
  key: 1,
  class: "text-neutral-500 tabular-nums"
}, Dp = {
  key: 0,
  "aria-hidden": "true",
  class: "pointer-events-none absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 rounded-full bg-neutral-600"
}, Ci = 32, Np = 22, Mv = /* @__PURE__ */ qt({
  __name: "GlassSlider",
  props: /* @__PURE__ */ ro({
    label: { default: "音量" },
    min: { default: 0 },
    max: { default: 100 },
    step: { default: 1 },
    name: {},
    disabled: { type: Boolean },
    theme: {},
    color: {},
    size: { default: "md" },
    showValue: { type: Boolean, default: !0 },
    rollValue: { type: Boolean },
    restFrost: { default: 1 },
    lensScale: { default: 1 },
    refraction: { default: 37 },
    dispersion: { default: 0.12 },
    rimIntensity: { default: 0.55 },
    magnification: { default: 0 },
    motionStretch: { default: 3 },
    motionSmoothing: { default: 30 },
    pressSpeed: { default: bs.omega },
    pressBounce: { default: 1 - bs.zeta }
  }, {
    modelValue: { required: !0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = { w: 245, h: 120 }, a = { w: 132, h: 68 }, s = a.h / t.h, o = { x: 80, top: 80, bottom: 220 }, n = { sm: 8, md: 12, lg: 18, xl: 26 }, l = { useGrouping: !1, maximumFractionDigits: 20 }, u = e, r = bo(e, "modelValue"), i = Pe(() => r.value === 0 ? 0 : r.value), c = Dt(0), h = Pe(() => {
      const { size: d, min: x, max: T, lensScale: A, refraction: O, dispersion: F, rimIntensity: D, magnification: Z } = u, oe = c.value, H = n[d] / Ci, te = Math.max(oe / H, 1), le = a.h * H + 8, q = T > x ? es((r.value - x) / (T - x)) : 0, I = Math.min(1, Math.max(s, A)) || 1, we = { ...xn, refraction: O, dispersion: F, rimIntensity: D, magnification: Z }, me = I === 1 ? we : Sr(we, I), se = I === 1 ? t : { w: t.w * I, h: t.h * I };
      return { areaW: oe, unit: H, areaH: le, length: te, fraction: q, scale: I, optics: me, held: se };
    }), f = { value: { x: h.value.fraction, v: 0 }, press: { x: 0, v: 0 }, stretch: 0, pressed: !1 };
    let M = null;
    function w() {
      const { length: d, scale: x, optics: T, held: A } = h.value, O = Tr(f.press.x, a, A, u.restFrost, T), F = es(f.press.x), D = O.hx * (1 - 0.44 * F);
      return { lens: O, x: Math.min(d - D, Math.max(D, f.value.x * d - Np * x * F)) };
    }
    const { canvasRef: v, ready: y, invalidate: m } = Er(() => {
      const { areaW: d, unit: x } = h.value;
      return {
        width: d + o.x * 2 * x,
        height: (o.top + o.bottom) * x,
        unit: x,
        cursorLight: !0,
        step(T, A) {
          const { length: O, fraction: F } = h.value, { motionSmoothing: D, motionStretch: Z, pressBounce: oe, pressSpeed: H } = u, te = f, le = te.pressed ? 1 : 0;
          if (A)
            return te.value = { x: F, v: 0 }, te.press = { x: le, v: 0 }, te.stretch = 0, !1;
          const q = Jo(te.value, F, Math.max(D, 0.01), 1, T), I = te.value.v * O, we = Math.max(-0.04, Math.min(0.04, I * 3e-5 * Z));
          te.stretch += (we - te.stretch) * Math.min(1, T * 18);
          const me = Math.min(1, Math.max(0.05, 1 - oe)), se = Jo(te.press, le, Math.max(H, 0.01), me, T);
          return q || se || Math.abs(te.stretch) > 1e-4;
        },
        draw(T, A, O) {
          const { unit: F, length: D, areaW: Z } = h.value, { color: oe } = u, H = f;
          Gl(T, {
            x: o.x * F,
            y: o.top * F,
            length: Z,
            height: Ci * F,
            fillEnd: (o.x + H.value.x * D) * F,
            track: O.track,
            accent: oe ?? O.accent
          });
          const { lens: te, x: le } = w();
          return {
            ...te,
            x: o.x + le,
            y: o.top,
            stretchX: 1 + Math.abs(H.stretch),
            stretchY: 1 - Math.abs(H.stretch) * 0.45,
            shiftX: H.stretch * -60,
            // The resting thumb is a white pill in both themes; it turns to glass only while held.
            frostCenter: "#ffffff",
            frostEdge: "#e9ebef"
          };
        }
      };
    });
    mt(v, (d, x, T) => {
      const A = d?.parentElement;
      if (!A) return;
      const O = () => {
        c.value = A.offsetWidth;
      };
      O();
      const F = new ResizeObserver(O);
      F.observe(A), T(() => F.disconnect());
    }, { flush: "post" });
    const S = (d) => {
      const { min: x, max: T, step: A } = u, O = x + es(d) * (T - x);
      r.value = Fu(O, { min: x, max: T, step: A }).value, m();
    }, k = (d) => d.clientX - d.currentTarget.getBoundingClientRect().left, g = (d) => {
      if (u.disabled || d.button !== 0 || M) return;
      const { areaW: x, fraction: T, unit: A } = h.value;
      d.currentTarget.setPointerCapture(d.pointerId), f.pressed = !0, m();
      const F = k(d), { lens: D, x: Z } = w();
      let oe = T;
      Math.abs(F / A - Z) > D.hx + 8 && (oe = F / x, S(oe)), M = { id: d.pointerId, startX: F, startFraction: oe, before: r.value, moved: !1 }, d.preventDefault();
    }, b = (d) => {
      const x = M;
      if (!x || d.pointerId !== x.id) return;
      const { areaW: T } = h.value, A = k(d) - x.startX;
      Math.abs(A) > 3 && (x.moved = !0), S(x.startFraction + A / T);
    }, R = (d) => {
      const x = M;
      x && d.pointerId !== x.id || (x && d.type === "pointercancel" && !x.moved && (r.value = x.before), M = null, f.pressed = !1, m());
    };
    return (d, x) => (L(), Ze(U(ol), {
      "data-theme": e.theme,
      class: "flex w-full max-w-md flex-col gap-2"
    }, {
      default: Ee(() => [
        e.label || e.showValue ? (L(), V("div", Ip, [
          He(U(sl), { class: "text-neutral-900 dark:text-white" }, {
            default: Ee(() => [
              da(We(e.label), 1)
            ]),
            _: 1
          }),
          e.showValue && e.rollValue ? (L(), Ze(p0, {
            key: 0,
            value: i.value,
            follow: "",
            format: l,
            class: "text-neutral-500"
          }, null, 8, ["value"])) : e.showValue ? (L(), V("span", Op, We(i.value), 1)) : at("", !0)
        ])) : at("", !0),
        He(U(Cu), {
          value: r.value,
          min: e.min,
          max: e.max,
          step: e.step,
          "large-step": (e.max - e.min) / 10,
          name: e.name,
          disabled: e.disabled,
          class: "flex items-center gap-4 text-neutral-500",
          onValueChange: x[0] || (x[0] = (T) => r.value = Number(T))
        }, {
          default: Ee(() => [
            Nt(d.$slots, "start-icon"),
            He(U(Au), {
              onPointerdown: g,
              onPointermove: b,
              onPointerup: R,
              onPointercancel: R,
              class: "relative flex-1 cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full select-none active:cursor-grabbing has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-[#3291FF]",
              style: lt({ height: h.value.areaH + "px" })
            }, {
              default: Ee(() => [
                U(y) ? at("", !0) : (L(), V("span", Dp, [
                  W("span", {
                    class: "absolute inset-y-0 left-0 rounded-full bg-[#3291FF]",
                    style: lt({ width: h.value.fraction * 100 + "%" })
                  }, null, 4),
                  W("span", {
                    class: "absolute top-1/2 h-5 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-sm",
                    style: lt({ left: h.value.fraction * 100 + "%" })
                  }, null, 4)
                ])),
                W("canvas", {
                  ref_key: "canvasRef",
                  ref: v,
                  "aria-hidden": "true",
                  class: "pointer-events-none absolute",
                  style: lt({
                    left: -80 * h.value.unit + "px",
                    top: h.value.areaH / 2 - o.top * h.value.unit + "px",
                    width: h.value.areaW + o.x * 2 * h.value.unit + "px",
                    height: (o.top + o.bottom) * h.value.unit + "px"
                  })
                }, null, 4),
                He(U(Lu), { class: "pointer-events-none size-px" })
              ]),
              _: 1
            }, 8, ["style"]),
            Nt(d.$slots, "end-icon")
          ]),
          _: 3
        }, 8, ["value", "min", "max", "step", "large-step", "name", "disabled"])
      ]),
      _: 3
    }, 8, ["data-theme"]));
  }
}), Up = ["tabindex", "aria-label", "aria-valuenow", "aria-valuetext", "aria-busy", "aria-disabled", "data-state", "data-disabled"], Wp = {
  "aria-hidden": "true",
  "data-glass-slide": "track",
  class: "absolute inset-y-0 right-0 left-0"
}, Gp = {
  "data-glass-slide": "status",
  class: "absolute top-0 right-full flex h-full items-center pr-3 text-neutral-900 opacity-0 dark:text-white"
}, Xp = ["data-glass-in"], _p = {
  key: 0,
  class: "relative"
}, Hp = { class: "motion-safe:text-neutral-400 dark:motion-safe:text-neutral-500" }, qp = { class: "absolute inset-0 [transform:translateX(75%)]" }, Vp = {
  "data-glass-slide": "glyph",
  class: "flex"
}, Yp = ["d"], Kp = ["stroke-width"], jp = ["d"], Zp = {
  role: "status",
  class: "sr-only"
}, Hn = 80, Ai = 0.12, Qp = 0.2, Jp = 0.12, em = 0.2, tm = 0.74, am = 0.043, om = 1.35, sm = 0.8, nm = 0.78, qn = 16, rm = 0.75, im = 1.15, lm = 0.2, cm = 0.6, um = "transition-[filter] duration-200 [[data-glass-traveling]_&]:[filter:drop-shadow(0_0_5px_rgb(255_255_255/0.35))]", dm = 0.8, hm = 6, Ks = "inset(8px 0 round 999px)", fm = 0.9, pm = 4200, mm = 0.6, Li = 0.25, Fi = 4, gm = 0.75, vm = 0.09, Pi = 0.12, bm = 29, xm = 18.7, wm = 0.99, $i = "absolute flex items-center justify-center overflow-hidden px-2", Bi = "absolute inset-0 flex items-center justify-center opacity-0", kv = /* @__PURE__ */ qt({
  __name: "GlassSlideToConfirm",
  props: {
    label: { default: "滑动确认" },
    onConfirm: {},
    onConfirmError: {},
    pendingLabel: {},
    successLabel: {},
    errorLabel: {},
    threshold: { default: 0.9 },
    resetAfter: { default: 0 },
    hint: { type: Boolean, default: !0 },
    shimmer: { type: Boolean, default: !0 },
    size: { default: "md" },
    fillClassName: { default: "bg-[#3291FF] text-white" },
    fill: { type: Boolean, default: !0 },
    mirror: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    confirmedLabel: {}
  },
  setup(e, { expose: t }) {
    const a = { speed: 0.6, from: 0.5, window: 80 }, s = Hn * 1.35 / 120, o = { omega: 17, zeta: 0.8 }, n = { omega: 24, zeta: 0.32 }, l = { seconds: 2, spread: 2, reach: 75 }, u = (q) => {
      const I = `linear-gradient(90deg,#0000,#000,#0000) center / ${2 * l.spread * q}px 100% no-repeat`;
      return { mask: I, WebkitMask: I };
    }, r = { omega: 18, zeta: 1 }, i = { omega: 40, zeta: 1 }, c = { omega: 20, zeta: 1 }, h = { omega: 30, zeta: 1 }, f = { omega: 13.4, zeta: 1 }, M = { omega: 22, zeta: 0.75 }, w = {
      sm: { host: "h-10 text-[13px] [&_svg]:size-4", thumb: "size-8", fill: "h-12 w-8", label: "left-10", copy: "left-9 h-10" },
      md: { host: "h-12 text-sm [&_svg]:size-[18px]", thumb: "size-10", fill: "h-14 w-10", label: "left-12", copy: "left-11 h-12" },
      lg: { host: "h-14 text-[15px] [&_svg]:size-5", thumb: "size-12", fill: "h-16 w-12", label: "left-14", copy: "left-[52px] h-14" },
      xl: { host: "h-24 text-[20px] [&_svg]:size-8", thumb: "size-[88px]", fill: "h-[104px] w-[88px]", label: "left-24", copy: "left-[92px] h-24" }
    }, v = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" }, y = [9.5, 5.5, 16, 12, 9.5, 18.5], m = [4.5, 12.75, 10.5, 18.75, 19.5, 5.25], S = (q) => {
      const I = y.map((we, me) => +$e(we, m[me], q).toFixed(2));
      return `M${I[0]} ${I[1]}L${I[2]} ${I[3]}L${I[4]} ${I[5]}`;
    }, k = e, g = Kt(), b = Kt(), R = Dt("idle"), d = Dt(!1), x = Dt(!1), T = Dt("");
    let A = null, O = !0;
    const F = Pe(() => w[k.size]), D = Pe(() => d.value ? k.errorLabel ?? k.label : k.label), Z = Pe(() => k.shimmer && !d.value && !k.disabled), oe = Pe(() => R.value === "pending" ? k.pendingLabel ?? "" : R.value === "success" ? k.successLabel ?? k.confirmedLabel ?? "已确认" : "");
    function H(q) {
      R.value = "idle", d.value = q, A?.unlock();
    }
    async function te() {
      x.value = !0, d.value = !1, R.value = "pending";
      try {
        await k.onConfirm?.(), O && (R.value = "success");
      } catch (q) {
        O && H(!0), k.onConfirmError?.(q);
      }
    }
    const le = () => ({
      run: te,
      threshold: k.threshold,
      hint: k.hint,
      disabled: k.disabled,
      state: R.value,
      fill: k.fill,
      mirror: k.mirror,
      shimmers: Z.value
    });
    return io(Ds), $o(() => {
      O = !1;
    }), mt([R, Z, () => k.disabled], () => A?.wake(), { flush: "post" }), mt(oe, (q) => {
      q && (T.value = q);
    }, { flush: "sync" }), mt([R, () => k.resetAfter], ([q, I], we, me) => {
      if (q !== "success" || !I) return;
      const se = setTimeout(() => H(!1), I);
      me(() => clearTimeout(se));
    }), t({ reset: () => {
      R.value !== "pending" && H(!1);
    } }), mt([g, b], ([q, I], we, me) => {
      const se = I?.getContext("2d");
      if (!q || !I || !se) return;
      const ge = ($) => q.querySelector(`[data-glass-slide="${$}"]`), ht = ge("track"), Te = ge("bed"), ze = ge("label"), Ge = ge("fill"), Qe = ge("copy"), ot = ge("status"), Wt = ge("thumb"), Me = ge("disc"), et = ge("done"), Re = ge("mark"), qe = ge("glyph"), Ct = ge("spinner"), Je = ge("check");
      if (!ht || !Te || !ze || !Ge || !Qe || !ot || !Wt || !Me || !et || !Re || !Ct || !Je) return;
      const fe = Re.querySelector('[data-glass-slide="ink"]'), P = Je.querySelector("path");
      let ce = ko();
      const Xe = window.matchMedia("(prefers-reduced-motion: reduce)");
      let ft = 0, N = 0, Ve = 0, yt = 0, ct = 1, ra = [1, 1, 1], oa = [0.2, 0.57, 1], Et = [1, 1, 1], st = "none", tt = le().state !== "idle", dt = tt, Ut = !1, Rt = 0, vt = 0, jt = -1, ua = [], ha = 0, nt = 0, kt = !1, ut = !1, ie = "";
      const Q = { x: 0, v: 0 }, J = { x: 0, v: 0 };
      let re = 1, xe = 1, Ne = 0;
      const Ye = { x: 0, v: 0 };
      let Ue = 8, Pt = 8, Vt = !1, Aa = "", ba = !1, xa = !1;
      const wa = { x: 0, v: 0 }, Ea = { x: tt ? 1 : 0, v: 0 }, fa = { x: 0, v: 0 }, Ga = { x: 0, v: 0 }, La = { x: 0, v: 0 }, Ha = { x: 0, v: 0 }, za = { x: 0, v: 0 }, Ka = { x: 0, v: 0 };
      let lo = le().state === "success", X = "", ne = !1, ae = !1, De = [];
      const Ie = () => {
        const $ = ge("band"), _ = $?.firstElementChild, ee = !!$ && !!_ && le().shimmers && pe.visible && !ne && !Xe.matches;
        if (ee === ae || (ae = ee, De.forEach((de) => de.cancel()), De = [], !ee || !$ || !_)) return;
        const be = `translateX(${l.reach}%)`, ue = "translateX(-75%)", K = { duration: l.seconds * 1e3, iterations: 1 / 0 };
        De = [$.animate({ transform: [ue, be] }, K), _.animate({ transform: [be, ue] }, K)];
      };
      let Se = null, Ce = null, rt = "";
      const At = () => {
        rt = "";
      }, ke = ($, _) => {
        const ee = ae ? ge("band") : null, be = ee?.firstElementChild;
        if (!ee || !be) return;
        const ue = be.getBoundingClientRect(), K = ee.getBoundingClientRect(), de = Math.ceil(ue.width), Ae = Math.ceil(ue.height), Be = (Se ??= document.createElement("canvas")).getContext("2d"), wt = (Ce ??= document.createElement("canvas")).getContext("2d");
        if (!Be || !wt || !de || !Ae) return;
        const pt = Math.min(2, window.devicePixelRatio || 1);
        Se.width = Math.ceil(de * pt), Se.height = Math.ceil(Ae * pt);
        const bt = getComputedStyle(be), Ke = `${de}|${Ae}|${pt}|${be.textContent}|${bt.color}|${bt.font}|${bt.letterSpacing}|${bt.textTransform}|${bt.direction}|${document.documentElement.lang}`;
        Ke !== rt && (rt = Ke, Ce.width = Se.width, Ce.height = Se.height, wt.setTransform(pt, 0, 0, pt, 0, 0), Po(wt, be, { origin: ue })), Be.drawImage(Ce, 0, 0), Be.setTransform(pt, 0, 0, pt, 0, 0);
        const zt = K.left + K.width / 2 - ue.left, je = l.spread * (be.textContent ?? "").length, na = Be.createLinearGradient(zt - je, 0, zt + je, 0);
        if (na.addColorStop(0, "rgba(0,0,0,0)"), na.addColorStop(0.5, "#000"), na.addColorStop(1, "rgba(0,0,0,0)"), Be.globalCompositeOperation = "destination-in", Be.fillStyle = na, Be.fillRect(0, 0, de, Ae), $.save(), Aa !== "hidden") {
          const Gt = Ge.getBoundingClientRect().right - _.left;
          $.beginPath(), $.rect(Gt, -1e4, 2e4, 2e4), $.clip();
        }
        $.globalAlpha = Number(ze.style.opacity || 1), $.drawImage(Se, ue.left - _.left, ue.top - _.top, de, Ae), $.restore();
      }, St = () => {
        if (ft = q.offsetWidth, N = q.offsetHeight, Ve = Wt.offsetWidth, yt = (N - Ve) / 2, ct = Math.max(1, ft - N), Ue = Math.max(0, -Te.offsetTop), Pt = Math.max(0, yt - Ge.offsetTop), q.style.setProperty("--glass-slide-ink", getComputedStyle(Ge).color), Qe.style.width = `${ft - N}px`, dt && st === "none" && (Q.x = J.x = ct), ce) {
          const $ = ce.resolveColor(getComputedStyle(Me).backgroundColor);
          ra = [$[0], $[1], $[2]];
          const _ = ce.resolveColor(getComputedStyle(et).backgroundColor);
          oa = [_[0], _[1], _[2]];
          const ee = ce.resolveColor(Yo(q.parentElement));
          Et = [ee[0], ee[1], ee[2]];
        }
      }, Lt = () => {
        const $ = j(Q.x / ct), _ = j(Ea.x), ee = _ * ct, be = Ve / 2, ue = st === "drag" ? 0 : Math.max(0, -Q.x), K = Math.min(lm, im * ue / Ve), de = Math.max(Q.x, -(yt + be * K));
        Ne = de;
        const Ae = Math.min(0, Ne + be * K), Be = Math.max(0, J.x - ee - Ae), wt = Math.max(0, Ne - ee - Ae), pt = wt - Be, bt = 12 * $, Ke = j(Math.abs(Q.v) / (22 * Ve)), zt = Math.min(qn, rm * Math.min(yt, Math.max(0, -de))), je = Math.min(qn, nm * Math.max(0, de - ct));
        re = (1 + Qp * Ke) * (1 - K) * (1 + Pi * za.x), xe = (1 - Jp * Ke) * (1 + cm * K) * (1 + Pi * Ka.x), Me.style.scale = Math.abs(re - 1) > 4e-3 || Math.abs(xe - 1) > 4e-3 ? `${re.toFixed(3)} ${xe.toFixed(3)}` : "";
        const na = String(+((1 - 0.7 * $) * (1 - gt(0, 1 / 3, _))).toFixed(3)), Gt = Math.max(0, Ye.x) * am * N * (1 + sm * Ke), ya = om * Ve / 2;
        Wt.style.translate = `${Ne.toFixed(2)}px`, ht.style.left = `${(ee - zt).toFixed(2)}px`, ht.style.right = `${(-je).toFixed(2)}px`, Ge.style.translate = `${(ee + Ae).toFixed(2)}px`, Ge.style.width = `${(Math.max(Be, wt) + Ve).toFixed(2)}px`;
        const Fa = Gt * dm;
        if (pt > 0.5 || Fa > 0.02) {
          const Xt = Be + be, Da = wt + be, ma = (Va) => Fa * Math.exp(-(((Va - Da) / ya) ** 2)), Xa = Math.max(1, Math.round((Xt - be) / 6));
          let _t = "", $t = "";
          for (let Va = 0; Va <= Xa; Va++) {
            const Za = be + (Xt - be) * Va / Xa, To = ma(Za);
            _t += `L${Za.toFixed(1)} ${(Pt - To).toFixed(2)}`, $t = `L${Za.toFixed(1)} ${(Pt + Ve + To).toFixed(2)}${$t}`;
          }
          let Ja = Xt, Na = "", so = "";
          if (pt > 0.5) {
            const Va = Math.min(em * pt, tm * be), Za = (Xt + pt / 2).toFixed(1), To = (Pt + Va).toFixed(2), Ko = (Pt + Ve - Va).toFixed(2);
            Na = `C${Za} ${To} ${Za} ${To} ${Da.toFixed(1)} ${(Pt - ma(Da)).toFixed(2)}`, so = `C${Za} ${Ko} ${Za} ${Ko} ${Xt.toFixed(1)} ${(Pt + Ve + ma(Xt)).toFixed(2)}`, Ja = Da;
          }
          const qa = ma(be), co = ma(Ja), Ro = (Va) => `A${be} ${(be + Va).toFixed(2)} 0 0 1 `;
          Ge.style.clipPath = `path('M${be} ${(Pt - qa).toFixed(2)}${_t}${Na}${Ro(co)}${Ja.toFixed(1)} ${(Pt + Ve + co).toFixed(2)}${so}${$t}${Ro(qa)}${be} ${(Pt - qa).toFixed(2)}Z')`, Vt = !0;
        } else Vt && (Ge.style.clipPath = Ks, Vt = !1);
        const It = Math.max(Be, wt) - 0.5, ia = le().fill ? $e(ut ? j(wa.x) : 0, 1, j(It / hm)) : 0, aa = ia < 0.01 ? "hidden" : ia > 0.99 ? "" : String(+ia.toFixed(3));
        aa !== Aa && (Aa = aa, Ge.style.visibility = aa === "hidden" ? "hidden" : "", Ge.style.opacity = aa === "hidden" ? "" : aa);
        const pa = ft - ee + zt + je;
        if (Gt > 0.02 && pa - N > 1) {
          const Xt = N / 2, Da = yt + Ne + Ve / 2 - ee + zt, ma = (qa) => Gt * Math.exp(-(((qa - Da) / ya) ** 2)), Xa = Math.max(2, Math.round((pa - N) / 6));
          let _t = "", $t = "";
          for (let qa = 0; qa <= Xa; qa++) {
            const co = Xt + (pa - N) * qa / Xa, Ro = ma(co);
            _t += `L${co.toFixed(1)} ${(Ue - Ro).toFixed(2)}`, $t = `L${co.toFixed(1)} ${(Ue + N + Ro).toFixed(2)}${$t}`;
          }
          const Ja = ma(Xt), Na = ma(pa - Xt), so = (qa) => `A${Xt} ${(Xt + qa).toFixed(2)} 0 0 1 `;
          Te.style.clipPath = `path('M${Xt} ${(Ue - Ja).toFixed(2)}${_t}${so(Na)}${(pa - Xt).toFixed(1)} ${(Ue + N + Na).toFixed(2)}${$t}${so(Ja)}${Xt} ${(Ue - Ja).toFixed(2)}Z')`, xa = !0;
        } else xa && (Te.style.clipPath = Ks, xa = !1);
        ze.style.translate = `${bt.toFixed(2)}px`, ze.style.opacity = na, ne = +na < 0.01, Qe.style.translate = `${(bt - ee - Ae).toFixed(2)}px`, Qe.style.opacity = na, ot.style.opacity = String(+gt(0.5, 1, _).toFixed(3));
        const Zt = +j(fa.x).toFixed(3), Ot = +j(Ga.x).toFixed(3), Ma = +j(La.x).toFixed(3), Mt = +j(Ha.x).toFixed(3), Oa = `${Zt} ${Ot} ${Ma} ${Mt} ${ut}`;
        if (Oa !== X) {
          if (X = Oa, et.style.opacity = ut ? "0" : String(+Math.sqrt(Ot).toFixed(3)), Te.style.opacity = Ot > 0 ? String(+(1 - Ot).toFixed(3)) : "", Me.style.opacity = Ot > 0 && !ut ? String(+(1 - Ot).toFixed(3)) : "", Re.style.opacity = String(+((1 - Zt) * (1 - Mt)).toFixed(3)), Ct.style.opacity = String(Zt), Je.style.opacity = String(+((1 - Zt) * Mt).toFixed(3)), fe && P) {
            const Xt = S(Ma);
            fe.setAttribute("d", Xt), P.setAttribute("d", Xt);
          } else if (qe) {
            const Xt = Mt > 0 && Mt < 1;
            qe.style.scale = Xt ? String(+$e(1, Li, Mt).toFixed(3)) : "", qe.style.filter = Xt ? `blur(${+(Fi * Mt).toFixed(2)}px)` : "", Je.style.scale = Xt ? String(+$e(Li, 1, Mt).toFixed(3)) : "", Je.style.filter = Xt ? `blur(${+(Fi * (1 - Mt)).toFixed(2)}px)` : "";
          }
        }
        const la = String(Math.round($ * 100));
        la !== ie && q.setAttribute("aria-valuenow", ie = la);
      }, Qt = () => {
        ut && (ut = !1, wa.x = wa.v = 0, delete q.dataset.glassMoving, delete q.dataset.glassTraveling, pe.dirty = !0);
      }, sa = () => {
        ut || !ce || !pe.visible || Xe.matches || (St(), ut = !0);
      }, it = () => {
        tt = !0, st = "none", q.style.cursor = "";
      };
      let Tt = null, he = !1;
      const Fe = ($, _) => (Tt = he && ut ? q.getBoundingClientRect() : null, he = _e($, _), he), _e = ($, _) => {
        let ee = tt ? ct : 0;
        st === "drag" ? ee = Rt < 0 ? yt * Rt / (Ve / 2 - Rt) : Math.min(Rt, ct) : st === "keys" ? ee = nt * ct : st === "hold" && (ha = _ ? 1 : Math.min(1, ha + $ / fm), ee = ha * ct, ha >= 1 && it());
        let be = !1;
        if (_)
          Q.x = J.x = ee, Q.v = J.v = Ye.x = Ye.v = 0, Qt();
        else {
          const je = st === "drag" || st === "hold";
          st !== "none" && (ba = !1);
          const na = xt(Q, ee, je ? ga.drag : ba ? M : ga.slide, $);
          na || (ba = !1);
          const Gt = ut && (je || Math.abs(Q.x - ee) > Ve * 0.06), ya = ut && xt(wa, Gt ? 1 : 0, ga.press, $);
          if (ut) {
            const ia = tt && st === "none" && !le().fill && wa.x > 0.5;
            !Gt && !ia ? delete q.dataset.glassTraveling : "glassMoving" in q.dataset && (q.dataset.glassTraveling = "");
          }
          const Fa = xt(J, Q.x, o, $), It = xt(Ye, je ? 1 : 0, n, $);
          be = na || ya || Fa || It;
        }
        tt && !dt && !Ut && Math.abs(Q.x - ct) <= Ve * 0.06 && (dt = !0, kt = !0, le().run());
        const ue = dt ? 1 : 0;
        let K = !1;
        _ ? (Ea.x = ue, Ea.v = 0) : K = xt(Ea, ue, f, $);
        let de = !1;
        Ut && Ea.x <= vm && (Ut = tt = !1, de = ba = !0);
        const Ae = le().state, Be = Ae === "success" && st === "none" && Ea.x > wm;
        Be && !lo && !_ && (za.v += bm, Ka.v += xm, ce?.light(pe, { on: Me, press: !0, brief: !0 })), lo = Be;
        const wt = Ae === "pending" && Ea.x > mm ? 1 : 0, pt = Be || Ae !== "success" && Ga.x > 0.5 && Ea.x > gm ? 1 : 0, bt = Be ? 1 : 0;
        let Ke = !1;
        if (_)
          fa.x = wt, Ga.x = Ha.x = pt, La.x = bt, za.x = Ka.x = 0, fa.v = Ga.v = La.v = Ha.v = za.v = Ka.v = 0;
        else {
          const je = xt(fa, wt, wt ? r : i, $), na = xt(Ga, pt, i, $), Gt = xt(La, bt, c, $), ya = xt(Ha, pt, fe ? i : h, $), Fa = xt(za, 0, ga.hoverX, $), It = xt(Ka, 0, ga.hoverY, $);
          Ke = je || na || Gt || ya || Fa || It;
        }
        Lt(), Ie();
        const zt = ae && ut && wa.x > 0.05;
        return be || K || Ke || de || zt || st === "hold" && !_;
      };
      let Ft = 0, Bt = 0;
      const ve = ($) => {
        Ft = 0;
        const _ = Bt ? Math.min(($ - Bt) / 1e3, 1 / 30) : 1 / 60;
        Bt = $, Fe(_, Xe.matches) ? Ft = requestAnimationFrame(ve) : Bt = 0;
      }, Le = () => {
        ce ? ce.wake() : Ft || (Ft = requestAnimationFrame(ve));
      }, pe = {
        canvas: I,
        ctx: se,
        dirty: !1,
        visible: !1,
        step: Fe,
        lens: ($) => {
          if (!ut || !ce) return null;
          $ && (St(), At());
          const _ = j(wa.x, -0.12, 1.15), ee = j(wa.x), be = 1 - ee, ue = le().state !== "idle" ? 72 : 0, K = Math.round(Ve * 0.75 + 12) + qn + ue, de = Math.round(Ve * 0.3 + 6) + ue, Ae = Math.round(Ve * 1.1 + 8) + ue, Be = !$ && Tt || q.getBoundingClientRect();
          Tt = null;
          const wt = yt + Ne + Ve / 2, pt = ce;
          return {
            left: -K,
            top: -de,
            width: ft + 2 * K,
            height: N + de + Ae,
            unit: Ve / Hn,
            cx: K + wt,
            cy: de + N / 2,
            hx: Ve / 2 * (1 + Ai * _) * re,
            hy: Ve / 2 * (1 + Ai * _) * xe,
            radius: 999,
            bodyX: 0,
            bevel: $e(Hn * 0.42, 62 * s, ee),
            shadow: 0.12 * $e(0.55, 1, ee),
            shadowSoftness: 34 * s * $e(0.6, 1, ee),
            shadowOffset: 22 * s * $e(0.5, 1, ee),
            strength: 1,
            color: _o(ra, oa, j(Ga.x)),
            surface: Et,
            edgeClear: 0,
            refraction: {
              // What lies beneath the thumb: the track, the label and the fill.
              paint: (bt) => {
                bt.translate(K, de), Po(bt, q, {
                  origin: Be,
                  skip: (Ke) => Ke === I || Ke === Wt || Ke.dataset.glassSlide === "band",
                  onStale: () => {
                    pe.dirty = !0, pt.wake();
                  }
                }), ke(bt, Be);
              },
              refract: $e(6, 37, ee) * s * $e(0.06, 1, ee),
              magnify: 0.12 * ee,
              dispersion: 0.12 * ee,
              blurCenter: $e(0.35, 4, be),
              blurEdge: $e(2.2, 4, be),
              frost: be,
              // The track is painted whole on every frame the thumb moves, and the thumb reads only
              // what lies around it: only that part is uploaded.
              part: !0
            },
            cursorLight: !0,
            pointerLight: !0,
            // With `mirror`, what the thumb's rim mirrors while it is held (clear): the page around the track.
            reflection: le().mirror ? {
              height: Ve,
              paint: (bt, Ke) => {
                Os(bt, document.body, { left: Be.left - K, top: Be.top - de, width: ft + 2 * K, height: N + de + Ae }, Ke, {
                  skip: (zt) => zt === I || zt === Wt || zt.hasAttribute("data-glass-skip"),
                  onStale: () => {
                    pe.dirty = !0, pt.wake();
                  }
                });
              }
            } : void 0,
            screenX: Be.left + wt,
            screenY: Be.top + N / 2
          };
        },
        // The flat disc hides only once the lens has drawn its first frame. The icon takes the
        // fill's text colour only while the glass is clear, never on the frosted glass at rest.
        drawn: () => {
          !ut || "glassMoving" in q.dataset || (q.dataset.glassMoving = "", (st !== "none" || wa.x > 0.05) && (q.dataset.glassTraveling = ""));
        },
        // The GPU context is gone: the plain disc takes over, on our own loop.
        lost: () => {
          ce = null, Qt(), Le();
        }
      }, Ra = () => !tt && !le().disabled && le().state === "idle", Wa = ($) => $.clientX - q.getBoundingClientRect().left, Ia = ($) => {
        if (st !== "drag" || $.pointerId !== jt) return;
        Rt = Wa($) - vt;
        const _ = $.timeStamp;
        for (ua.push({ x: Rt, t: _ }); ua.length > 2 && _ - ua[0].t > a.window; ) ua.shift();
        Rt >= ct && it(), Le();
      }, Jt = ($) => {
        if (st !== "drag" || $.pointerId !== jt) return;
        jt = -1, q.style.cursor = "";
        const _ = j(Rt, 0, ct) / ct, ee = ua[0], be = ee && $.timeStamp - ee.t > 0 && $.timeStamp - ee.t <= a.window * 2 ? (Rt - ee.x) / ($.timeStamp - ee.t) : 0;
        ua = [], $.type === "pointerup" && (_ >= le().threshold || _ >= a.from && be >= a.speed) ? it() : st = "none", Le();
      }, p = ($) => {
        if ($.button !== 0 || st === "drag" || !Ra()) return;
        const _ = Wa($), ee = yt + Q.x;
        if (!(_ < ee - 10 || _ > ee + Ve + 10)) {
          kt = !0, st = "drag", jt = $.pointerId, vt = _ - Q.x, Rt = Q.x, ua = [{ x: Q.x, t: $.timeStamp }];
          try {
            q.setPointerCapture($.pointerId);
          } catch {
          }
          q.style.cursor = "grabbing", sa(), Le();
        }
      }, E = ($) => {
        if (!Ra()) return;
        const _ = $.key, ee = _ === "ArrowRight" || _ === "ArrowUp" ? 0.1 : _ === "ArrowLeft" || _ === "ArrowDown" ? -0.1 : _ === "PageUp" ? 0.25 : _ === "PageDown" ? -0.25 : 0, be = _ === " " || _ === "Enter";
        !ee && !be && _ !== "Home" && _ !== "End" || ($.preventDefault(), !(st === "drag" || be && $.repeat) && (kt = !0, be ? (st = "hold", ha = j(Q.x / ct)) : (nt = _ === "Home" ? 0 : _ === "End" ? 1 : j((st === "keys" ? nt : 0) + ee), st = "keys", nt >= 0.999 ? it() : nt <= 1e-3 && (st = "none")), sa(), Le()));
      }, B = () => {
        st !== "hold" && st !== "keys" || (st = "none", Le());
      }, G = ($) => {
        st === "hold" && ($.key === " " || $.key === "Enter") && B();
      };
      A = {
        unlock: () => {
          tt && (dt = !1, Ut = !0, st = "none", Le());
        },
        wake: () => {
          k.disabled && !dt && !Ut && (jt !== -1 && q.hasPointerCapture(jt) && q.releasePointerCapture(jt), jt = -1, ua = [], q.style.cursor = "", st = "none", tt = !1), Ie(), Le();
        }
      }, q.addEventListener("pointerdown", p), q.addEventListener("pointermove", Ia), q.addEventListener("pointerup", Jt), q.addEventListener("pointercancel", Jt), q.addEventListener("keydown", E), q.addEventListener("keyup", G), q.addEventListener("blur", B);
      const Y = new IntersectionObserver(([$]) => {
        pe.visible = $.isIntersecting, pe.visible && (sa(), pe.dirty = !0, Le()), Ie();
      });
      Y.observe(q);
      const z = new ResizeObserver(() => {
        St(), Lt(), ut && (pe.dirty = !0), Le();
      });
      z.observe(q), document.fonts?.addEventListener("loadingdone", At);
      const C = setInterval(() => {
        kt || !le().hint || !Ra() || st !== "none" || !pe.visible || Xe.matches || document.hidden || (Q.v = 8 * Ve, Le());
      }, pm);
      St(), Lt(), ce?.add(pe), me(() => {
        ce?.remove(pe), cancelAnimationFrame(Ft), clearInterval(C), De.forEach(($) => $.cancel()), se.clearRect(0, 0, I.width, I.height), Y.disconnect(), z.disconnect(), document.fonts?.removeEventListener("loadingdone", At), q.removeEventListener("pointerdown", p), q.removeEventListener("pointermove", Ia), q.removeEventListener("pointerup", Jt), q.removeEventListener("pointercancel", Jt), q.removeEventListener("keydown", E), q.removeEventListener("keyup", G), q.removeEventListener("blur", B), q.style.cursor = "", delete q.dataset.glassMoving, delete q.dataset.glassTraveling, q.style.removeProperty("--glass-slide-ink"), A = null;
      });
    }, { flush: "post" }), (q, I) => (L(), V("div", {
      ref_key: "rootRef",
      ref: g,
      role: "slider",
      tabindex: e.disabled ? -1 : 0,
      "aria-label": e.label,
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": R.value === "idle" ? 0 : 100,
      "aria-valuetext": oe.value || void 0,
      "aria-busy": R.value === "pending",
      "aria-disabled": e.disabled || R.value !== "idle" || void 0,
      "data-glass-host": "",
      "data-state": R.value,
      "data-disabled": e.disabled ? "" : void 0,
      class: Oe(["relative isolate block w-full cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full font-medium whitespace-nowrap text-neutral-600 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 aria-disabled:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-300", F.value.host])
    }, [
      W("canvas", {
        ref_key: "canvasRef",
        ref: b,
        "aria-hidden": "true",
        style: { position: "absolute", "z-index": "30", "max-width": "none", "pointer-events": "none", width: "0", height: "0" }
      }, null, 512),
      W("span", Wp, [
        W("span", {
          "data-glass-slide": "bed",
          class: "absolute inset-x-0 -inset-y-2 rounded-full bg-black/[0.06] dark:bg-white/[0.1]",
          style: lt({ clipPath: Ks })
        }, null, 4),
        W("span", {
          "data-glass-slide": "done",
          class: Oe(["absolute inset-0 rounded-full opacity-0", e.fillClassName])
        }, null, 2),
        W("span", Gp, [
          (L(), V("span", {
            key: T.value,
            "data-glass-in": x.value ? "" : void 0
          }, We(T.value), 9, Xp))
        ])
      ]),
      W("span", {
        "aria-hidden": "true",
        "data-glass-slide": "label",
        class: Oe(["inset-y-0 right-0", [$i, F.value.label, d.value ? "text-red-600 dark:text-red-400" : ""]])
      }, [
        Z.value ? (L(), V("span", _p, [
          W("span", Hp, We(D.value), 1),
          W("span", {
            "data-glass-slide": "band",
            class: "absolute inset-0 [transform:translateX(-75%)] text-black motion-reduce:hidden dark:text-white",
            style: lt(u(D.value.length))
          }, [
            W("span", qp, We(D.value), 1)
          ], 4)
        ])) : (L(), V(Yt, { key: 1 }, [
          da(We(D.value), 1)
        ], 64))
      ], 2),
      W("span", {
        "aria-hidden": "true",
        "data-glass-slide": "fill",
        class: Oe(["absolute -top-1 left-1 overflow-hidden rounded-full", [F.value.fill, e.fillClassName]]),
        style: lt({ clipPath: Ks })
      }, [
        W("span", {
          "data-glass-slide": "copy",
          class: Oe(["top-1", [$i, F.value.copy]])
        }, We(D.value), 3)
      ], 6),
      W("span", {
        "aria-hidden": "true",
        "data-glass-slide": "thumb",
        class: Oe(["absolute top-1 left-1 z-40 flex items-center justify-center text-neutral-900 transition-colors duration-150 [&_svg]:shrink-0", [F.value.thumb, e.fill ? "[[data-glass-traveling]_&]:text-[color:var(--glass-slide-ink)]" : "dark:[[data-glass-traveling]_&]:text-white"]])
      }, [
        I[1] || (I[1] = W("span", {
          "data-glass-slide": "disc",
          class: "absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.14),0_3px_8px_rgb(0_0_0/0.12)] [[data-glass-moving]_&]:opacity-0"
        }, null, -1)),
        W("span", {
          "data-glass-slide": "mark",
          class: Oe(["relative flex", e.mirror ? um : ""])
        }, [
          W("span", Vp, [
            Nt(q.$slots, "icon", {}, () => [
              (L(), V("svg", Ta(v, { "stroke-width": "2.25" }), [
                W("path", {
                  "data-glass-slide": "ink",
                  d: S(0)
                }, null, 8, Yp)
              ], 16))
            ])
          ])
        ], 2),
        W("span", {
          "data-glass-slide": "spinner",
          class: Oe(Bi)
        }, [
          (L(), V("svg", Ta(v, {
            "stroke-width": "2.5",
            "data-glass-spin": ""
          }), [...I[0] || (I[0] = [
            W("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" }, null, -1)
          ])], 16))
        ]),
        W("span", {
          "data-glass-slide": "check",
          class: Oe([Bi, "text-[color:var(--glass-slide-ink)]"])
        }, [
          (L(), V("svg", Ta(v, {
            "stroke-width": q.$slots.icon ? 2.5 : 2.25
          }), [
            W("path", {
              d: S(1)
            }, null, 8, jp)
          ], 16, Kp))
        ])
      ], 2),
      W("span", Zp, We(oe.value || (d.value ? e.errorLabel ?? "" : "")), 1)
    ], 10, Up));
  }
}), ym = ["data-open"], Mm = { class: "glass-swipe-window" }, km = {
  key: 0,
  class: "glass-swipe-leading"
}, Sm = {
  class: "glass-swipe-copy",
  dir: "auto"
}, Tm = {
  key: 1,
  class: "glass-swipe-trailing"
}, Em = ["aria-label", "aria-expanded", "aria-controls"], Rm = {
  viewBox: "0 0 24 24",
  width: "18",
  height: "18",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "aria-hidden": "true"
}, Cm = {
  key: 0,
  d: "m10 6 6 6-6 6"
}, Am = {
  key: 1,
  d: "M5 12h.01m6.99 0h.01m6.99 0h.01"
}, Lm = ["id", "inert", "aria-hidden"], zi = 4, Vn = 8, Fm = 16, Pm = 84, Yn = 8, $m = /* @__PURE__ */ qt({
  __name: "GlassSwipeListRow",
  props: {
    item: {},
    actions: {},
    open: { type: Boolean },
    radius: {},
    actionRadius: {},
    openLabel: {},
    closeLabel: {},
    tint: {},
    blur: {},
    live: { type: Boolean }
  },
  emits: ["update:open", "action"],
  setup(e, { emit: t }) {
    const a = e, s = t, o = vn(), n = Dt(), l = Dt(), u = Dt(), r = Dt(!1), i = (d) => typeof d == "number" ? `${d}px` : d, c = (d) => d.material ?? (d.color ? "tinted" : "clear");
    function h(d) {
      const x = c(d) === "clear";
      return {
        borderRadius: i(d.radius ?? a.actionRadius),
        "--glass-tint": x ? d.color : void 0,
        "--glass-swipe-action-tint": x ? `${Math.min(1, Math.max(0, d.tint ?? 0.6)) * 100}%` : void 0,
        backgroundColor: x ? void 0 : d.color,
        color: !x && d.color ? "#fff" : void 0
      };
    }
    let f;
    sc(() => {
      f?.listeners.abort(), n.value?.setAttribute("data-glass-leaving", "");
    }), mt(() => a.open, (d) => {
      d && (r.value = !0), !a.live && n.value && Vo(n.value);
    }, { immediate: !0, flush: "post" });
    function M(d) {
      const x = n.value;
      if (f || !d.isPrimary || d.button !== 0 || !l.value || !x) return;
      const T = d.target instanceof Element && d.target.closest("button, a, input, textarea, select, [contenteditable]");
      if (T && T !== u.value) return;
      const A = l.value.getBoundingClientRect().width + Yn;
      if (A <= Yn) return;
      d.pointerType === "mouse" && !T && (d.preventDefault(), x.setPointerCapture(d.pointerId));
      const O = getComputedStyle(x).transform, F = O === "none" ? 0 : -new DOMMatrixReadOnly(O).m41, D = Math.max(0, Math.min(A, F)), Z = new AbortController();
      f = {
        listeners: Z,
        pointer: d.pointerId,
        pointerType: d.pointerType,
        x: d.clientX,
        y: d.clientY,
        reveal: A,
        start: D,
        extreme: D
      };
      const oe = { signal: Z.signal, capture: !0 }, H = d.pointerType === "mouse" ? window : x;
      H.addEventListener("pointermove", v, oe), H.addEventListener("pointerup", S, oe), H.addEventListener("pointercancel", S, oe), window.addEventListener("blur", m, { signal: Z.signal });
    }
    function w(d, x) {
      const T = x.clientX - d.x, A = Math.max(0, Math.min(d.reveal, d.start - T));
      if (d.targetOpen === void 0) {
        const D = x.clientY - d.y;
        if (Math.abs(T) <= Math.abs(D)) {
          Math.abs(D) >= Vn && d.pointerType !== "mouse" && m();
          return;
        }
        if (Math.abs(T) < (d.pointerType === "mouse" ? zi : Vn)) return;
        d.targetOpen = T < 0;
      }
      const O = A - d.extreme, F = d.pointerType === "mouse" && d.extreme === d.start ? zi : Fm;
      return Math.abs(O) >= F && (d.targetOpen = O > 0), d.extreme = d.targetOpen ? Math.max(d.extreme, A) : Math.min(d.extreme, A), A;
    }
    function v(d) {
      const x = f, T = n.value;
      if (!x || !T || x.pointer !== d.pointerId || x.pointerType === "mouse" && !(d.buttons & 1)) return;
      const A = x.targetOpen === void 0, O = w(x, d);
      O !== void 0 && (A && (r.value = !0, T.dataset.dragging = "", T.hasPointerCapture(d.pointerId) || T.setPointerCapture(d.pointerId)), T.style.transform = `translateX(${-O}px)`, a.live || Vo(T));
    }
    function y(d) {
      const x = f;
      if (x?.pointerType !== "touch" || !d.cancelable || d.touches.length !== 1) return;
      const T = d.touches[0], A = Math.abs(T.clientX - x.x), O = Math.abs(T.clientY - x.y);
      (x.targetOpen !== void 0 || A >= Vn && A > O) && d.preventDefault();
    }
    function m() {
      f?.listeners.abort(), f = void 0;
      const d = n.value;
      d?.hasAttribute("data-dragging") && (delete d.dataset.dragging, d.style.removeProperty("transform"), a.live || Vo(d));
    }
    function S(d) {
      const x = f;
      !x || x.pointer !== d.pointerId || d.type === "lostpointercapture" && x.pointerType === "mouse" || (d.type === "pointerup" && x.targetOpen === void 0 && w(x, d), m(), d.type === "pointerup" && x.targetOpen !== void 0 && s("update:open", x.targetOpen));
    }
    function k(d) {
      f?.pointer === d.pointerId && f.pointerType !== "mouse" && f.targetOpen === void 0 && m();
    }
    function g(d) {
      a.open && (d.stopPropagation(), u.value?.focus({ preventScroll: !0 }), s("update:open", !1));
    }
    function b(d) {
      const x = d.target, T = l.value;
      !(x instanceof HTMLElement) || !x.matches(":focus-visible") || !T || T.scrollWidth <= T.clientWidth || x.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
    function R(d) {
      l.value?.contains(document.activeElement) && u.value?.focus({ preventScroll: !0 }), s("action", d);
    }
    return (d, x) => (L(), V("li", {
      class: "glass-swipe-row",
      "data-open": e.open || void 0,
      style: lt({ "--glass-swipe-actions-width": `${e.actions.length * (Pm + Yn)}px` }),
      onKeydown: qi(g, ["esc"])
    }, [
      W("div", Mm, [
        W("div", {
          ref_key: "track",
          ref: n,
          class: "glass-swipe-track",
          onTouchmove: y,
          onLostpointercapture: nc(S, ["self"]),
          onPointerleave: k
        }, [
          He(bn, {
            class: "glass-swipe-card",
            except: ".glass-swipe-actions",
            tint: e.tint,
            blur: e.blur,
            live: e.live,
            swell: "",
            style: lt({ borderRadius: i(e.radius) }),
            onPointerdown: M
          }, {
            default: Ee(() => [
              d.$slots.leading ? (L(), V("div", km, [
                Nt(d.$slots, "leading", {}, void 0, !0)
              ])) : at("", !0),
              W("div", Sm, [
                W("strong", null, We(e.item.title), 1),
                W("p", null, We(e.item.description), 1)
              ]),
              d.$slots.trailing ? (L(), V("div", Tm, [
                Nt(d.$slots, "trailing", {}, void 0, !0)
              ])) : at("", !0),
              e.actions.length ? (L(), V("button", {
                key: 2,
                ref_key: "toggle",
                ref: u,
                class: "glass-swipe-toggle",
                type: "button",
                "aria-label": `${e.open ? e.closeLabel : e.openLabel}: ${e.item.title}`,
                "aria-expanded": e.open,
                "aria-controls": U(o),
                onClick: x[0] || (x[0] = (T) => s("update:open", !e.open))
              }, [
                (L(), V("svg", Rm, [
                  e.open ? (L(), V("path", Cm)) : (L(), V("path", Am))
                ]))
              ], 8, Em)) : at("", !0)
            ]),
            _: 3
          }, 8, ["tint", "blur", "live", "style"]),
          e.actions.length ? (L(), V("div", {
            key: 0,
            id: U(o),
            ref_key: "lane",
            ref: l,
            class: "glass-swipe-actions",
            inert: !e.open,
            "aria-hidden": !e.open || void 0,
            onFocusin: b
          }, [
            r.value ? (L(!0), V(Yt, { key: 0 }, va(e.actions, (T) => (L(), Ze(as, {
              key: T.id,
              class: Oe(["glass-swipe-action", { "glass-swipe-action-tint": c(T) === "clear" && (T.tint !== void 0 || T.color) }]),
              type: "button",
              material: c(T),
              tint: T.tint,
              pull: !1,
              live: e.live,
              disabled: T.disabled,
              style: lt(h(T)),
              onClick: (A) => R(T)
            }, {
              default: Ee(() => [
                da(We(T.label), 1)
              ]),
              _: 2
            }, 1032, ["class", "material", "tint", "live", "disabled", "style", "onClick"]))), 128)) : at("", !0)
          ], 40, Lm)) : at("", !0)
        ], 544)
      ])
    ], 44, ym));
  }
}), Bm = /* @__PURE__ */ Uo($m, [["__scopeId", "data-v-9e2152b2"]]);
function Ii(e, t, a) {
  const s = Math.max(0, a - Math.abs(e - t));
  return Math.max(e, t) + s * s / (4 * a);
}
function zm(e, t, a, s, o, n) {
  const l = new Path2D();
  if (e < a * 0.24)
    return l.arc(0, 0, a, 0, Math.PI * 2), l;
  const u = e + Math.max(a, s, o, t), r = Math.min(320, Math.ceil(u * 4)), i = a * a * 0.86, c = [];
  for (let h = 0; h <= r; h++) {
    const f = u * (2 * h / r - 1), M = Math.abs(f) - e, w = Math.sin(Math.PI * Math.min(1, Math.abs(f) / e)), v = t * Math.abs(t) * (1 - 0.46 * w) - Math.max(M, 0) ** 2, y = (f < 0 ? s : o) ** 2 - M ** 2, m = Ii(Ii(v, y, i), a * a - f * f, i);
    if (m > 0 && h < r) {
      const S = Math.sqrt(m), k = n * Math.sign(f) * gt(0, e, Math.abs(f));
      c.length || l.moveTo(f - u / r, k), l.lineTo(f, k - S), c.push(f, k + S);
    } else if (c.length) {
      l.lineTo(f - u / r, n * Math.sign(f) * gt(0, e, Math.abs(f)));
      for (let S = c.length - 2; S >= 0; S -= 2) l.lineTo(c[S], c[S + 1]);
      l.closePath(), c.length = 0;
    }
  }
  return l;
}
function Im(e) {
  const t = document.createElement("canvas");
  t.width = 20, t.height = 5;
  const a = t.getContext("2d");
  if (!a) return;
  const s = e.getBoundingClientRect();
  a.scale(t.width / s.width, t.height / s.height);
  try {
    Po(a, e, { origin: s, region: s });
  } catch {
    return;
  }
  return t;
}
function Om(e, t, a, s) {
  const o = Im(t), n = Math.max(1, Math.min((a - 28) / 2, (s - 20) / 2)), l = Math.max(0, a / 2 - 14 - n), u = 620;
  return {
    duration: u,
    draw(r) {
      const i = r / u, c = gt(0.02, 0.32, i), h = gt(0.2, 0.82, i), f = gt(0.71, 1, i), M = gt(0.56, 1, i);
      if (t.style.opacity = String(1 - c), t.style.transform = `scale(${1 - 0.1 * c}, ${1 - 0.36 * c})`, e.clearRect(0, 0, a, s), f > 0.995) return M;
      const w = l * (1 - h), v = n * (1 - gt(0.06, 0.5, i) - gt(0.47, 0.59, i)), y = n * Math.min(1 - M, (1 - c * 0.42 + gt(0.56, 0.72, i) * 0.16) * (1 - f)), m = y * $e(1, 0.62, c), S = y * $e(1, 0.78, c), k = -Math.sin(h * Math.PI) * y * 0.48, g = zm(w, v, y, m, S, k), b = Math.max(y, v), R = w + b;
      e.save(), e.translate(a / 2, $e(s / 2, 10, M)), e.globalAlpha = c * (1 - f);
      const d = e.createLinearGradient(0, -b, 0, b);
      d.addColorStop(0, "#ffffffed"), d.addColorStop(0.16, "#c9edff9e"), d.addColorStop(0.48, "#82b5e452"), d.addColorStop(0.82, "#5276b688"), d.addColorStop(1, "#edffffee"), e.fillStyle = d, e.fill(g), e.save(), e.clip(g), o && (e.globalAlpha *= 0.64 - 0.46 * h, e.drawImage(o, -R, -b, 2 * R, 2 * b), e.scale(1, -1), e.drawImage(o, -R, -b, 2 * R, b * 0.56)), e.restore(), e.lineJoin = "round", e.strokeStyle = "#26406542", e.lineWidth = 1.4, e.stroke(g), e.clip(g);
      const x = e.createLinearGradient(-R, -b, R, b);
      x.addColorStop(0, "#39608655"), x.addColorStop(0.42, "#80baff55"), x.addColorStop(0.72, "#33518977"), x.addColorStop(1, "#b9faff83"), e.lineWidth = Math.min(6, y * 0.32), e.strokeStyle = x, e.stroke(g), e.lineWidth *= 0.48, e.strokeStyle = "#ffffffc9", e.stroke(g);
      const T = gt(y, 2 * y, w);
      for (const [A, O, F, D] of [[-w, -k, m, T], [w, k, S, T], [0, 0, y, 1]])
        e.globalAlpha = c * (1 - f) * D, e.fillStyle = "#ffffffef", e.beginPath(), e.ellipse(A - F * 0.29, O - F * 0.62, F * 0.29, F * 0.085, -0.37, 0, Math.PI * 2), e.fill(), e.fillStyle = "#cefcffbb", e.beginPath(), e.ellipse(A + F * 0.31, O + F * 0.58, F * 0.4, F * 0.1, -0.5, 0, Math.PI * 2), e.fill();
      return e.restore(), M;
    }
  };
}
const hr = 250, Vl = 260, Ps = 36, js = 32;
function Dm() {
  const e = document.createElement("canvas");
  e.width = e.height = 32;
  const t = e.getContext("2d");
  if (!t) return;
  const a = t.createRadialGradient(16, 16, 0, 16, 16, 16);
  return a.addColorStop(0, "#fff"), a.addColorStop(0.13, "#e3faff"), a.addColorStop(0.27, "#73d4ffd9"), a.addColorStop(0.43, "#6099ff66"), a.addColorStop(1, "#806fff00"), t.fillStyle = a, t.fillRect(0, 0, 32, 32), e;
}
function Yl(e, t, a, s = 0) {
  const o = document.createElement("canvas"), n = o.getContext("2d");
  if (!n) return;
  const l = a + 2 * s, u = Math.min(devicePixelRatio, 2, 2048 / t, 1024 / l);
  return o.width = Math.ceil(t * u), o.height = Math.ceil(l * u), n.scale(u, u), o.style.cssText = `position:absolute;pointer-events:none;inset:-${s}px 0 auto;width:100%;height:${l}px;z-index:1`, e.append(o), n;
}
function Nm(e, t, a) {
  const s = Yl(e, t, a, js);
  if (!s) return;
  const o = Dm(), n = e.previousElementSibling ? 0 : js + 2, l = ["#fff", "#bbecff", "#77dcff", "#428dff", "#9082ff"], u = Array.from({ length: Math.min(640, Math.round(t * a / 60)) }, () => {
    const r = 14 + Math.random() * (t - 28), i = 15 + Math.random() * (a - 30), c = hr * (t + Ps - r) / (t + 2 * Ps);
    return {
      x: r,
      y: i,
      start: c + (Math.random() - 0.5) * 32,
      life: Vl * (0.55 + Math.random() * 0.45),
      dx: -10 - Math.random() * 54,
      dy: (Math.random() - 0.74) * 54,
      size: 0.45 + Math.random() ** 3 * 1.5,
      color: l[Math.floor(Math.random() * l.length)]
    };
  });
  return (r) => {
    s.clearRect(0, 0, t, a + 2 * js);
    for (const i of u) {
      const c = (r - i.start) / i.life;
      if (c < 0 || c >= 1) continue;
      const h = c * (2 - c), f = i.x + h * i.dx, M = js + i.y + h * i.dy - 13 * c * c, w = i.size * (1 - c * 0.65);
      if (s.globalAlpha = gt(0, 0.14, c) * (1 - gt(0.22, 1, c)) * j(f / 16) * gt(n, n + 16, M), o && i.size > 1.1) {
        const v = w * 3.25;
        s.drawImage(o, f - v, M - v, 2 * v, 2 * v);
      } else
        s.fillStyle = i.color, s.fillRect(f - w, M - w, w * 2, w * 2);
    }
  };
}
function Um(e, t, a, s, o) {
  const n = a.style;
  if (e === "liquid") {
    const u = Yl(t, s, o);
    if (u) return Om(u, a, s, o);
    e = "scale";
  }
  if (e === "slide")
    return t.style.overflow = "clip", {
      duration: 380,
      draw(u) {
        const r = j(u / 245);
        return n.transform = `translateX(${-100 * r * (0.48 + 0.52 * r)}%)`, n.opacity = String(1 - gt(0.55, 1, r)), gt(145, 380, u);
      }
    };
  if (e === "scale")
    return {
      duration: 330,
      draw(u) {
        const r = gt(0, 240, u);
        return n.transform = `scale(${1 - r * 0.48})`, n.opacity = String(1 - r), gt(85, 330, u);
      }
    };
  if (e === "fold")
    return n.transformOrigin = "50% 10px", {
      duration: 360,
      draw(u) {
        const r = gt(0, 360, u), i = r * Math.PI / 2;
        return n.transform = `perspective(520px) rotateX(${-i}rad)`, n.opacity = String(1 - gt(0.76, 1, r)), 1 - Math.cos(i) / (1 + o * Math.sin(i) / 520);
      }
    };
  const l = Nm(t, s, o);
  return n.maskImage = `linear-gradient(to right, #000 calc(50% - ${Ps}px), transparent calc(50% + ${Ps}px))`, n.maskSize = `calc(200% + ${Ps * 2}px) 100%`, {
    duration: hr + Vl,
    draw(u) {
      const r = j(u / hr);
      return n.maskPosition = `${r * 100}% 0`, n.opacity = String(1 - gt(0.12, 1, r)), n.translate = `${-r * 16}px 0`, l?.(u), gt(155, 425, u);
    }
  };
}
function Wm(e, t, a) {
  const s = e, o = s.parentElement, n = s.firstElementChild;
  if (!o || !s.isConnected) return t();
  if (s.contains(document.activeElement)) {
    const m = s.querySelector(".glass-swipe-toggle"), S = Array.from(o.querySelectorAll(".glass-swipe-row:not([inert]) .glass-swipe-toggle")), k = m ? S.indexOf(m) : -1;
    (S[k + 1] ?? S[k - 1] ?? o).focus({ preventScroll: !0 });
  }
  if (s.inert = !0, s.setAttribute("data-glass-skip", ""), window.matchMedia?.("(prefers-reduced-motion: reduce)").matches || document.hidden) return t();
  const l = s.getBoundingClientRect();
  if (!l.width || !l.height || l.bottom <= 0 || l.top >= innerHeight || l.right <= 0 || l.left >= innerWidth) return t();
  const u = s.offsetWidth, r = getComputedStyle(s), i = parseFloat(r.height), c = parseFloat(r.marginBottom), h = i + parseFloat(r.marginTop) + c, f = getComputedStyle(o).rowGap, M = Um(a, s, n, u, i), w = br() === "quick" ? 1.5 : 1, v = performance.now();
  function y(m) {
    if (!s.isConnected) return t();
    const S = Math.max(0, m - v) * w;
    if (S >= M.duration) {
      t(), o?.childElementCount && Vo(o);
      return;
    }
    const k = M.draw(S);
    if (k > 0) {
      s.style.height = `${i - h * k}px`;
      const g = s.previousElementSibling || s.nextElementSibling;
      f !== "normal" && (s.style.marginBottom = g ? `calc(${c}px - ${f} * ${k})` : "");
    }
    requestAnimationFrame(y);
  }
  requestAnimationFrame(y);
}
const Gm = /* @__PURE__ */ qt({
  __name: "GlassSwipeList",
  props: /* @__PURE__ */ ro({
    items: {},
    actions: {},
    exitAnimation: { default: "particles" },
    gap: { default: 12 },
    radius: { default: 22 },
    tint: {},
    blur: {},
    live: { type: Boolean },
    actionRadius: { default: 18 },
    openLabel: { default: "Show actions" },
    closeLabel: { default: "Hide actions" }
  }, {
    openItem: { default: null },
    openItemModifiers: {}
  }),
  emits: /* @__PURE__ */ ro(["action"], ["update:openItem"]),
  setup(e, { emit: t }) {
    const a = e, s = t, o = bo(e, "openItem");
    function n(i) {
      return i.actions ?? a.actions ?? [];
    }
    mt(() => o.value === null || a.items.some((i) => i.id === o.value && n(i).length > 0), (i) => {
      i || (o.value = null);
    }, { immediate: !0 });
    function l(i, c) {
      (c || o.value === i) && (o.value = c ? i : null);
    }
    function u(i, c) {
      o.value = null, s("action", i, c);
    }
    function r(i, c) {
      Wm(i, c, a.exitAnimation);
    }
    return (i, c) => (L(), Ze(rc, {
      tag: "ul",
      class: "glass-swipe-list",
      role: "list",
      tabindex: "-1",
      css: !1,
      style: lt({ gap: typeof e.gap == "number" ? `${e.gap}px` : e.gap }),
      onLeave: r
    }, {
      default: Ee(() => [
        (L(!0), V(Yt, null, va(e.items, (h) => (L(), Ze(Bm, {
          key: h.id,
          item: h,
          actions: n(h),
          open: o.value === h.id,
          radius: e.radius,
          "action-radius": e.actionRadius,
          tint: e.tint,
          blur: e.blur,
          live: e.live,
          "open-label": e.openLabel,
          "close-label": e.closeLabel,
          "onUpdate:open": (f) => l(h.id, f),
          onAction: (f) => u(f, h)
        }, mn({ _: 2 }, [
          i.$slots.leading ? {
            name: "leading",
            fn: Ee(() => [
              Nt(i.$slots, "leading", { item: h }, void 0, !0)
            ]),
            key: "0"
          } : void 0,
          i.$slots.trailing ? {
            name: "trailing",
            fn: Ee(() => [
              Nt(i.$slots, "trailing", { item: h }, void 0, !0)
            ]),
            key: "1"
          } : void 0
        ]), 1032, ["item", "actions", "open", "radius", "action-radius", "tint", "blur", "live", "open-label", "close-label", "onUpdate:open", "onAction"]))), 128))
      ]),
      _: 3
    }, 8, ["style"]));
  }
}), Sv = /* @__PURE__ */ Uo(Gm, [["__scopeId", "data-v-3e3b40e0"]]), Xm = ["data-theme"], _m = ["for"], Hm = { class: "text-[13px] font-medium text-neutral-900 dark:text-white" }, qm = {
  key: 0,
  class: "text-[12px] text-neutral-500"
}, Tv = /* @__PURE__ */ qt({
  __name: "GlassSwitch",
  props: /* @__PURE__ */ ro({
    label: { default: "通知" },
    description: {},
    theme: {},
    color: {},
    size: { default: "md" },
    labelSide: { default: "right" },
    disabled: { type: Boolean },
    name: {},
    lensScale: { default: 1.55 },
    refraction: { default: 26 },
    knobBounce: { default: 0.3 }
  }, {
    modelValue: { type: Boolean, required: !0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = { w: 137, h: 60 }, a = { w: 81, h: 51 }, s = (t.h - a.h) / 2, o = { x: 60, top: 50, bottom: 130 }, n = { sm: 22, md: 28, lg: 36 }, l = { speed: 0.11, window: 80 }, u = e, r = bo(e, "modelValue"), i = vn(), c = Pe(() => {
      const d = n[u.size] / t.h;
      return { unit: d, w: t.w * d, h: t.h * d };
    }), h = t.w - a.w - s * 2, f = { pos: { x: r.value ? 1 : 0, v: 0 }, press: { x: 0, v: 0 }, pressed: !1, dragPos: null };
    let M = null, w = !1;
    const { canvasRef: v, ready: y, invalidate: m } = Er(() => {
      const { unit: d } = c.value;
      return {
        width: (t.w + o.x * 2) * d,
        height: (t.h + o.top + o.bottom) * d,
        unit: d,
        cursorLight: !0,
        step(x, T) {
          const A = f, O = A.dragPos ?? (r.value ? 1 : 0);
          if (T)
            return A.pos = { x: O, v: 0 }, A.press = { x: A.pressed ? 1 : 0, v: 0 }, !1;
          const F = A.dragPos === null && Math.abs(A.pos.x - O) > 0.08, D = A.dragPos !== null ? Jo(A.pos, O, 40, 1, x) : Jo(A.pos, O, 15, 1 - u.knobBounce, x), Z = Jo(A.press, A.pressed || F ? 1 : 0, bs.omega, bs.zeta, x);
          return D || Z;
        },
        draw(x, T, A) {
          const { lensScale: O, refraction: F, color: D } = u, { unit: Z, w: oe, h: H } = c.value, te = f;
          Gl(x, {
            x: o.x * Z,
            y: (o.top + t.h / 2) * Z,
            length: oe,
            height: H,
            fillEnd: (o.x + t.w) * Z,
            track: A.track,
            accent: D ?? A.accent,
            fillOpacity: es(te.pos.x)
          });
          const le = a.h * O / 120, q = { ...Sr(xn, le), refraction: F, cornerRadius: 999 };
          return {
            ...Tr(te.press.x, a, { w: a.w * O, h: a.h * O }, 1, q),
            x: o.x + s + a.w / 2 + te.pos.x * h,
            y: o.top + t.h / 2,
            stretchX: 1,
            stretchY: 1,
            shiftX: 0,
            // The resting knob stays a white pill in both themes.
            frostCenter: "#ffffff",
            frostEdge: "#e9ebef"
          };
        }
      };
    }), S = (d) => d.clientX - d.currentTarget.getBoundingClientRect().left, k = (d) => {
      u.disabled || d.button !== 0 || M || (d.currentTarget.setPointerCapture(d.pointerId), f.pressed = !0, M = { id: d.pointerId, startX: S(d), startPos: r.value ? 1 : 0, moved: !1, trail: [{ x: S(d), t: d.timeStamp }] }, m());
    }, g = (d) => {
      const x = M;
      if (!x || d.pointerId !== x.id) return;
      for (x.trail.push({ x: S(d), t: d.timeStamp }); x.trail.length > 2 && d.timeStamp - x.trail[0].t > l.window; ) x.trail.shift();
      const T = S(d) - x.startX;
      !x.moved && Math.abs(T) < 3 || (x.moved = !0, f.dragPos = es(x.startPos + T / (h * c.value.unit)), m());
    }, b = (d) => {
      const x = M;
      if (x && d.pointerId !== x.id) return;
      M = null;
      const T = f;
      if (T.pressed = !1, m(), !x) return;
      if (d.type === "pointercancel") {
        T.dragPos = null;
        return;
      }
      const A = x.trail[0], O = d.timeStamp - A.t, F = O > 0 && O <= l.window * 2 ? (S(d) - A.x) / O : 0, D = x.moved ? Math.abs(F) >= l.speed ? F > 0 : (T.dragPos ?? 0) > 0.5 : !r.value;
      T.dragPos = null, w = !0, r.value = D, m();
    };
    function R(d, x) {
      if (w) {
        w = !1, x.cancel();
        return;
      }
      r.value = d;
    }
    return (d, x) => (L(), V("div", {
      "data-theme": e.theme,
      class: Oe(["inline-flex items-center", [e.label ? "gap-3" : "", e.labelSide === "left" ? "flex-row-reverse" : ""]])
    }, [
      He(U(Pu), {
        id: U(i),
        checked: r.value,
        disabled: e.disabled,
        name: e.name,
        onCheckedChange: R,
        onPointerdown: k,
        onPointermove: g,
        onPointerup: b,
        onPointercancel: b,
        class: "glass-native relative shrink-0 cursor-pointer touch-none rounded-full disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]",
        style: lt({ width: c.value.w + "px", height: c.value.h + "px" })
      }, {
        default: Ee(() => [
          U(y) ? at("", !0) : (L(), V("span", {
            key: 0,
            class: Oe(["absolute inset-0 rounded-full", r.value ? "bg-[#3291FF]" : "bg-neutral-600"]),
            "aria-hidden": "true"
          }, [
            W("span", {
              class: Oe(["absolute inset-y-[7.5%] w-[59%] rounded-full bg-white shadow-sm", r.value ? "right-[3.3%]" : "left-[3.3%]"])
            }, null, 2)
          ], 2)),
          W("canvas", {
            ref_key: "canvasRef",
            ref: v,
            "aria-hidden": "true",
            class: "pointer-events-none absolute",
            style: lt({
              left: -60 * c.value.unit + "px",
              top: -50 * c.value.unit + "px",
              width: (t.w + o.x * 2) * c.value.unit + "px",
              height: (t.h + o.top + o.bottom) * c.value.unit + "px"
            })
          }, null, 4)
        ]),
        _: 1
      }, 8, ["id", "checked", "disabled", "name", "style"]),
      e.label ? (L(), V("label", {
        key: 0,
        for: U(i),
        class: "relative flex cursor-pointer flex-col select-none"
      }, [
        W("span", Hm, We(e.label), 1),
        e.description ? (L(), V("span", qm, We(e.description), 1)) : at("", !0)
      ], 8, _m)) : at("", !0)
    ], 10, Xm));
  }
}), Kn = 80, Oi = 0.12, Vm = 0.35, Di = 1.15, Ym = 100, Km = 80, Ni = '[role="radio"], [role="tab"], [data-glass-option]', Kl = /* @__PURE__ */ qt({
  __name: "GlassTravelLens",
  props: {
    value: {},
    orientation: {},
    disabled: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = Kn * 1.35 / 120;
    function a(c, h, f) {
      const M = getComputedStyle(c).borderTopLeftRadius;
      return M.endsWith("%") ? Math.min(h, f) * parseFloat(M) / 100 : parseFloat(M) || 0;
    }
    const s = /* @__PURE__ */ new WeakMap();
    function o(c, h, f, M, w, v, y, m) {
      let S = s.get(h);
      S || s.set(h, S = /* @__PURE__ */ new Map());
      let k = S.get(f);
      if (!k) {
        const g = h.cloneNode(!0);
        g.removeAttribute("class"), g.setAttribute("xmlns", "http://www.w3.org/2000/svg"), g.setAttribute("width", String(v)), g.setAttribute("height", String(y)), g.style.color = f, k = new Image(), k.onload = m, k.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(g))}`, S.set(f, k);
      }
      k.complete && k.naturalWidth && c.drawImage(k, M, w, v, y);
    }
    const n = (c) => !!c && c !== "transparent" && !/rgba\(.*,\s*0\)$/.test(c) && !/\/\s*0\)$/.test(c);
    function l(c, h, f, M, w, v) {
      const y = f.getBoundingClientRect();
      let m;
      try {
        m = Intl.getCanonicalLocales(document.documentElement.lang)[0];
      } catch {
      }
      const S = (k) => {
        if (k instanceof HTMLCanvasElement || k.hasAttribute("data-glass-highlight") || k.hasAttribute("data-glass-lens-skip")) return;
        const g = getComputedStyle(k);
        if (g.display === "none" || g.visibility === "hidden" || g.opacity === "0") return;
        const b = k.getBoundingClientRect(), R = b.left - y.left, d = b.top - y.top;
        if (k instanceof SVGSVGElement) {
          if (b.width < 1 || b.height < 1) return;
          o(c, k, w(g.color), R, d, b.width, b.height, v), o(h, k, M, R, d, b.width, b.height, v);
          return;
        }
        if (g.display !== "contents" && b.width > 1 && b.height > 1) {
          const x = Math.min(parseFloat(g.borderTopLeftRadius) || 0, b.width / 2, b.height / 2);
          n(g.backgroundColor) && (c.beginPath(), c.roundRect(R, d, b.width, b.height, x), c.fillStyle = g.backgroundColor, c.fill());
          const T = parseFloat(g.borderTopWidth) || 0;
          T > 0 && g.borderTopStyle !== "none" && n(g.borderTopColor) && (c.beginPath(), c.roundRect(R + T / 2, d + T / 2, b.width - T, b.height - T, Math.max(0, x - T / 2)), c.lineWidth = T, c.strokeStyle = g.borderTopColor, c.stroke());
        }
        for (const x of k.childNodes)
          if (x instanceof Element) S(x);
          else if (x.nodeType === Node.TEXT_NODE && x.textContent?.trim()) {
            const T = document.createRange();
            T.selectNodeContents(x);
            const A = T.getBoundingClientRect();
            if (A.width < 1) continue;
            const O = x.textContent.trim(), F = g.textTransform === "uppercase" ? O.toLocaleUpperCase(m) : g.textTransform === "lowercase" ? O.toLocaleLowerCase(m) : O;
            for (const [D, Z] of [
              [c, w(g.color)],
              [h, M]
            ]) {
              D.font = `${g.fontStyle} ${g.fontWeight} ${g.fontSize} ${g.fontFamily}`, D.letterSpacing = g.letterSpacing === "normal" ? "0px" : g.letterSpacing, D.textAlign = "left", D.textBaseline = "alphabetic";
              const oe = D.measureText(F);
              D.fillStyle = Z;
              const H = D.globalAlpha;
              D.globalAlpha = H * Number(g.opacity), D.fillText(F, A.left - y.left, A.top - y.top + (A.height - oe.fontBoundingBoxAscent - oe.fontBoundingBoxDescent) / 2 + oe.fontBoundingBoxAscent), D.globalAlpha = H;
            }
          }
      };
      S(f);
    }
    const u = e, r = Kt();
    let i = null;
    return io(Ds), mt(() => u.value, () => i?.(!0), { flush: "post" }), mt(() => [r.value, u.disabled, u.orientation], ([c, h, f], M, w) => {
      const v = c?.parentElement, y = c?.getContext("2d"), m = h ? null : ko();
      if (!c || !v || !y || !m) return;
      const S = window.matchMedia("(prefers-reduced-motion: reduce)"), k = v.hasAttribute("data-glass-tab-track"), g = k ? v.parentElement?.querySelector(":scope > canvas") : null;
      let b = null, R = !1, d = !1, x = !1, T = -1, A = !1, O = null, F = null, D = !1, Z = !1, oe = 0, H = 0, te = null, le = [0, 0, 0], q = 1, I = [1, 1, 1], we = "white", me = [1, 1, 1];
      const se = (ie) => {
        const [Q, J, re] = ie.map((xe) => xe <= 0.04045 ? xe / 12.92 : ((xe + 0.055) / 1.055) ** 2.4);
        return 0.2126 * Q + 0.7152 * J + 0.0722 * re;
      }, ge = (ie) => {
        const Q = m.resolveColor(ie), J = se([0, 1, 2].map((xe) => $e(me[xe], Q[xe], Q[3]))), re = se(me);
        return (Math.max(J, re) + 0.05) / (Math.min(J, re) + 0.05);
      }, ht = (ie) => ge(we) >= ge(ie) ? we : ie, Te = { x: 0, v: 0 }, ze = { x: 0, v: 0 }, Ge = { x: 0, v: 0 }, Qe = { x: 0, v: 0 }, ot = { x: 0, v: 0 }, Wt = { x: 0, v: 0 }, Me = { x: 0, v: 0 }, et = { x: 1, v: 0 }, Re = (ie) => {
        Te.x = ie.x, ze.x = ie.y, Ge.x = ie.w, Qe.x = ie.h, ot.x = ie.r ?? Math.min(ie.w, ie.h) / 2, Te.v = ze.v = Ge.v = Qe.v = ot.v = 0;
      }, qe = () => [...v.querySelectorAll(Ni)].map((ie) => {
        const Q = v.getBoundingClientRect(), J = ie.getBoundingClientRect();
        return { el: ie, x: J.left - Q.left + J.width / 2, y: J.top - Q.top + J.height / 2, w: J.width, h: J.height };
      }), Ct = (ie) => ie.length >= 2 && Math.min(...ie.map((Q) => Q.x + Q.w / 2)) > Math.max(...ie.map((Q) => Q.x - Q.w / 2)) && Math.max(...ie.map((Q) => Q.y)) - Math.min(...ie.map((Q) => Q.y)) > 0.5, Je = () => {
        if (f === "vertical" || f === "horizontal") d = f === "vertical";
        else {
          const ie = v.getAttribute("aria-orientation") ?? v.getAttribute("data-orientation");
          d = ie === "vertical" || ie === "horizontal" ? ie === "vertical" : Ct(qe());
        }
        v.style.touchAction = d ? "pan-x" : "pan-y";
      }, fe = (ie, Q, J, re, xe) => {
        if (d) {
          const Ye = J.map((Ue) => Ue.y);
          return { x: re.x, y: j(Q, Math.min(...Ye), Math.max(...Ye)), w: re.w, h: re.h, r: xe };
        }
        const Ne = J.map((Ye) => Ye.x);
        return { x: j(ie, Math.min(...Ne), Math.max(...Ne)), y: re.y, w: re.w, h: re.h, r: xe };
      }, P = (ie, Q, J = qe()) => {
        const re = d && Ct(J);
        let xe = null, Ne = 1 / 0;
        for (const Ye of J) {
          const Ue = d ? Math.abs(Ye.y - Q) + (re ? 0 : Math.max(0, Math.abs(Ye.x - ie) - Ye.w / 2) * 4) : Math.abs(Ye.x - ie) + Math.abs(Ye.y - Q) * 4;
          Ue < Ne && (Ne = Ue, xe = Ye);
        }
        return xe;
      }, ce = () => {
        R = !1, Wt.x = Wt.v = 0, Me.x = Me.v = 0, D = Z = !1, et.x = 1, et.v = 0, te?.cancel(), te = null, b && Re(b), delete v.dataset.glassMoving, delete v.dataset.glassTraveling, N.dirty = !0, setTimeout(() => {
          const ie = v.querySelector("[data-glass-highlight]")?.parentElement;
          !R && ie && (we = getComputedStyle(ie).color);
        }, 400);
      };
      let Xe = !1;
      const ft = () => {
        R || !b || (Re(b), R = !0);
      }, N = {
        canvas: c,
        ctx: y,
        dirty: !1,
        visible: !1,
        step: (ie, Q) => {
          if (!R || !b) return !1;
          if (Q)
            return ce(), !1;
          let J = b;
          const re = !k || v.hasAttribute("data-glass-preview"), xe = re && (O !== null || F !== null);
          if (xe) {
            const La = qe(), Ha = O ?? Te.x, za = F ?? ze.x, Ka = P(Ha, za, La);
            Ka && La.length && (J = fe(Ha, za, La, Ka, b.r));
          } else D && (J = { x: Te.x, y: ze.x, w: Ge.x, h: Qe.x, r: b.r });
          const Ne = xe || k && x ? ga.drag : ga.slide, Ye = xt(Te, J.x, k ? ga.drag : Ne, ie), Ue = k && xt(
            Me,
            xe ? j(Math.abs(Te.v) / 1600) : 0,
            xe ? ga.drag : ga.press,
            ie
          ), Pt = xt(ze, J.y, Ne, ie), Vt = xt(Ge, J.w, Ne, ie), Aa = xt(Qe, J.h, Ne, ie), ba = J.r !== null && xt(ot, J.r, Ne, ie), xa = !xe && Math.hypot(Te.x - J.x, ze.x - J.y) > (d ? b.h : b.w) * 0.06;
          !k && Xe && !xa && !x && !D && !Z && m.light(N, { brief: !0 }), Xe = xa;
          const wa = x && re || xa || D;
          !wa || Z ? delete v.dataset.glassTraveling : "glassMoving" in v.dataset && (v.dataset.glassTraveling = "");
          const Ea = xt(Wt, wa ? 1 : 0, ga.press, ie), fa = xt(et, Z ? 0 : 1, ga.press, ie);
          if (Z && et.x < 0.02)
            return ce(), !1;
          const Ga = Ye || Pt || Vt || Aa || Ea || ba || fa || Ue;
          return !Ga && !x && !D && !m.lit(N) && ce(), Ga;
        },
        lens: () => {
          if (!R || !b) return null;
          const ie = j(et.x, 0, 1.15);
          if (ie < 0.02) return null;
          const Q = j(Wt.x, -0.12, Di), J = j(Wt.x), re = k ? gt(0.1, 0.8, J) : J, xe = 1 - re, Ne = k ? Math.max(16, Math.ceil(b.w / 2 * Oi * Di) + 6) : 16, Ye = Math.max(b.h, Qe.x), Ue = Math.round(Ye * 0.3 + 6), Pt = Math.round(Ye * 1.1 + 8), Vt = v.getBoundingClientRect(), Aa = xe * q, ba = re + Aa;
          (q < 1 || c.style.opacity) && (c.style.opacity = ba < 1 ? String(ba) : "");
          const xa = Qe.x / Kn * ie, wa = 1 + Vm * Q, Ea = Math.min(4, Ge.x * 0.04) * Me.x * J, fa = Ge.x / 2 * (1 + Oi * Q) * ie + Ea, Ga = Qe.x / 2 * wa * ie - Ea * 0.4, La = 0.6 * Math.min(fa, Ga) / xa, Ha = k ? J * J : J, za = $e(Kn * 0.42, 62 * t, J), Ka = b.r === null, lo = Ka ? 999 : Math.min(ot.x * wa * ie, fa, Ga);
          return {
            left: -Ne,
            top: -Ue,
            width: v.offsetWidth + 2 * Ne,
            height: v.offsetHeight + Ue + Pt,
            unit: xa,
            cx: Ne + Te.x,
            cy: Ue + ze.x,
            hx: fa,
            hy: Ga,
            radius: lo,
            bodyX: 0,
            // Shading deeper than a square corner would meet in diagonal seams: the bevel stays
            // within the corner, and the bend keeps the depth it has on a pill.
            bevel: Ka ? za : Math.min(za, lo / xa * 1.2),
            band: k ? La : Ka ? void 0 : za * 0.35,
            shadow: 0.12 * $e(0.55, 1, J),
            shadowSoftness: 34 * t * $e(0.6, 1, J),
            shadowOffset: 22 * t * $e(0.5, 1, J),
            strength: J,
            // A narrow glint keeps the rim visible even over a blank part of the bar.
            tune: k ? { iridescence: { intensity: 0.32 * J, angle: -0.35, width: 3 } } : void 0,
            color: le,
            surface: I,
            edgeClear: 0,
            refraction: {
              paint: (X, ne) => {
                if (X.translate(Ne, Ue), ne.translate(Ne, Ue), g) {
                  const ae = g.getBoundingClientRect();
                  X.drawImage(g, ae.left - Vt.left, ae.top - Vt.top, ae.width, ae.height);
                }
                l(X, ne, v, we, ht, () => {
                  N.dirty = !0, m.wake();
                });
              },
              refract: k ? La * 0.31 * Ha : $e(6, 37, J) * t * $e(0.06, 1, J),
              magnify: 0.12 * Ha,
              dispersion: (k ? 0.2 : 0.12) * Ha,
              // The tab bar fades back to live text. Keep its texture sharp through
              // that handoff and soften only the bent pixels at the rim.
              blurCenter: k ? 0 : $e(0.35, 4, xe),
              blurEdge: k ? 0.8 : $e(2.2, 4, xe),
              frost: ba > 0 ? Aa / ba : 0
            },
            cursorLight: !0,
            pointerLight: k ? "follow" : !0,
            // What the lens's rim mirrors while it travels (clear): the page around the options.
            reflection: {
              height: Ye,
              paint: (X, ne) => {
                Os(X, document.body, { left: Vt.left - Ne, top: Vt.top - Ue, width: v.offsetWidth + 2 * Ne, height: v.offsetHeight + Ue + Pt }, ne, {
                  skip: (ae) => ae === c || ae.hasAttribute("data-glass-skip") || ae.hasAttribute("data-glass-lens-skip"),
                  onStale: () => {
                    N.dirty = !0, m.wake();
                  }
                });
              }
            },
            screenX: Vt.left + Te.x,
            screenY: Vt.top + ze.x
          };
        },
        // The flat highlight hides only once the lens has drawn its first frame.
        drawn: () => {
          !R || "glassMoving" in v.dataset || (v.dataset.glassMoving = "", v.dataset.glassTraveling = "");
        },
        lost: () => {
          clearTimeout(oe), clearTimeout(H), x = !1, T = -1, O = F = null, ce();
        }
      }, Ve = () => {
        const ie = v.querySelector("[data-glass-highlight]"), Q = ie?.parentElement;
        if (!ie || !Q) return null;
        const J = v.getBoundingClientRect(), re = Q.getBoundingClientRect();
        if (re.width < 2 || re.height < 2) return null;
        const xe = m.resolveColor(getComputedStyle(ie).backgroundColor);
        le = [xe[0], xe[1], xe[2]], q = xe[3];
        const Ne = m.resolveColor(Yo(v.parentElement));
        I = [Ne[0], Ne[1], Ne[2]];
        const Ye = m.resolveColor(getComputedStyle(v).backgroundColor);
        me = [$e(Ne[0], Ye[0], Ye[3]), $e(Ne[1], Ye[1], Ye[3]), $e(Ne[2], Ye[2], Ye[3])];
        const Ue = getComputedStyle(Q);
        R || (we = Ue.color);
        let Pt = a(ie, re.width, re.height);
        (Ue.overflowX !== "visible" || Ue.overflowY !== "visible") && (Pt = Math.max(Pt, a(Q, re.width, re.height)));
        const Vt = re.width, Aa = re.height;
        return { x: re.left - J.left + Vt / 2, y: re.top - J.top + Aa / 2, w: Vt, h: Aa, r: Pt >= Math.min(Vt, Aa) / 2 - 0.5 ? null : Pt };
      }, yt = (ie) => {
        const Q = we, J = b, re = Ve();
        if (!(re && J && Math.abs(re.x - J.x) < 0.5 && Math.abs(re.y - J.y) < 0.5 && Math.abs(re.w - J.w) < 0.5 && Math.abs(re.h - J.h) < 0.5 && re.r === J.r)) {
          if (!ie && R && J && re) {
            O === null && F === null && !D && (Te.x += re.x - J.x, ze.x += re.y - J.y, Ge.x += re.w - J.w, Qe.x += re.h - J.h), b = re, N.repaint = !0, m.wake();
            return;
          }
          if (D && (D = Z = !1, clearTimeout(H), te?.cancel(), te = null), !ie || A || !re || !J || !N.visible || S.matches) {
            b = re, R && (!x || k && !re) && ce();
            return;
          }
          we = Q, ft(), b = re, m.wake();
        }
      };
      i = yt, yt(!1);
      let ct = 0, ra = 0, oa = !1;
      const Et = (ie) => ie.clientX - v.getBoundingClientRect().left, st = (ie) => ie.clientY - v.getBoundingClientRect().top, tt = () => {
        if (oe = 0, !x || R || !b || !N.visible) return;
        const ie = qe();
        if (!ie.length) return;
        const Q = O ?? ct, J = F ?? ra, re = P(Q, J, ie);
        if (!re) return;
        Re(fe(Q, J, ie, re, b.r)), et.x = et.v = 0, Wt.x = 1, Wt.v = 0, D = R = !0, O = Q, F = J;
        const xe = v.querySelector("[data-glass-highlight]");
        te = xe?.animate([{ opacity: getComputedStyle(xe).opacity }, { opacity: 0 }], { duration: 140, easing: "ease-out", fill: "both" }) ?? null, m.wake();
      }, dt = () => {
        H = 0, !(!D || x) && (Z = !0, te?.reverse(), m.wake());
      }, Ut = (ie) => {
        if (ie.pointerId !== T) return;
        const Q = Et(ie), J = st(ie);
        !oa && Math.abs(d ? J - ra : Q - ct) < 4 || (oa = !0, d ? F = J : O = Q, oe && (clearTimeout(oe), tt()), m.wake());
      }, Rt = (ie) => {
        if (ie.pointerId === T) {
          if (T = -1, removeEventListener("pointermove", Ut), removeEventListener("pointerup", Rt), removeEventListener("pointercancel", Rt), clearTimeout(oe), oe = 0, x = !1, oa && (O !== null || F !== null) && ie.type === "pointerup") {
            const Q = P(O ?? Te.x, F ?? ze.x);
            Q && !Q.el.hasAttribute("data-glass-option") && !Q.el.querySelector("[data-glass-highlight]") ? (Q.el.dispatchEvent(new MouseEvent("mousedown", { bubbles: !0, cancelable: !0, button: 0 })), Q.el.click()) : D = !1;
          }
          D && (ie.type === "pointercancel" ? dt() : H = window.setTimeout(dt, Km)), O = F = null, m.wake();
        }
      }, vt = (ie) => {
        if (A = !1, ie.button !== 0 || T !== -1 || S.matches || !b || !N.visible || k && !ie.isPrimary) return;
        const Q = ie.target instanceof Element ? ie.target.closest(Ni) : null;
        if (!Q || Q.matches("[data-glass-option]:disabled")) return;
        clearTimeout(oe), clearTimeout(H), Z && ce(), Je(), x = !0, T = ie.pointerId, oa = !1, ct = Et(ie), ra = st(ie), !k && !R && !Q.querySelector("[data-glass-highlight]") && !Q.matches(':disabled, [aria-disabled="true"], [data-disabled]') ? oe = window.setTimeout(tt, Ym) : ft(), addEventListener("pointermove", Ut), addEventListener("pointerup", Rt), addEventListener("pointercancel", Rt), m.wake();
      }, jt = () => {
        A = !0;
      }, ua = (ie) => {
        T !== -1 && ie.preventDefault();
      };
      v.addEventListener("pointerdown", vt), k && v.addEventListener("lostpointercapture", Rt), v.addEventListener("keydown", jt, { capture: !0 }), v.addEventListener("dragstart", ua);
      const ha = v.style.touchAction;
      Je();
      const nt = new MutationObserver(() => Je());
      nt.observe(v, { attributes: !0, attributeFilter: ["aria-orientation", "data-orientation"] });
      const kt = new IntersectionObserver(([ie]) => {
        N.visible = ie.isIntersecting;
      });
      kt.observe(v);
      const ut = new ResizeObserver(() => {
        Je(), yt(!1);
      });
      ut.observe(v), m.add(N), g && ar.set(g, () => {
        R && (N.repaint = !0, m.wake());
      }), w(() => {
        g && ar.delete(g), m.remove(N), y.clearRect(0, 0, c.width, c.height), c.style.opacity = "", kt.disconnect(), ut.disconnect(), nt.disconnect(), v.removeEventListener("pointerdown", vt), k && v.removeEventListener("lostpointercapture", Rt), v.removeEventListener("keydown", jt, { capture: !0 }), v.removeEventListener("dragstart", ua), removeEventListener("pointermove", Ut), removeEventListener("pointerup", Rt), removeEventListener("pointercancel", Rt), clearTimeout(oe), clearTimeout(H), te?.cancel(), v.style.touchAction = ha, i = null, delete v.dataset.glassMoving, delete v.dataset.glassTraveling;
      });
    }, { flush: "post" }), (c, h) => (L(), V("canvas", {
      ref_key: "canvasRef",
      ref: r,
      "aria-hidden": "true",
      style: { position: "absolute", "z-index": "30", "max-width": "none", "pointer-events": "none", width: "0", height: "0" }
    }, null, 512));
  }
}), jm = ["aria-label", "data-mode", "data-inline", "data-compact", "data-narrow", "data-split"], Zm = ["data-glass-preview", "data-pointer-focus"], Qm = ["disabled", "aria-label", "aria-current", "data-active", "onPointerdown", "onClick"], Jm = {
  key: 0,
  class: "bar-highlight",
  "data-glass-highlight": "",
  "aria-hidden": "true"
}, eg = {
  key: 1,
  class: "bar-icon",
  "aria-hidden": "true"
}, tg = { class: "bar-label" }, ag = ["aria-label", "aria-pressed"], og = /* @__PURE__ */ qt({
  __name: "GlassTabBar",
  props: {
    modelValue: {},
    items: {},
    label: { default: "Navigation" },
    mode: { default: "both" },
    inline: { type: Boolean },
    collapseOnScroll: { type: Boolean, default: !0 },
    scrollTarget: {},
    searchLabel: {},
    searchActive: { type: Boolean },
    tint: { default: 0.7 },
    blur: { default: 7 },
    live: { type: Boolean }
  },
  emits: ["update:modelValue", "search"],
  setup(e, { emit: t }) {
    const a = e, s = t, o = Dt(), n = Dt(), l = Dt(null), u = Pe(() => l.value ?? a.modelValue);
    let r = null;
    const i = Dt(!1), c = Dt(!1), h = Pe(() => typeof a.mode == "string" ? a.mode : a.mode.expanded ?? "both"), f = Pe(() => c.value ? typeof a.mode == "object" && a.mode.collapsed ? a.mode.collapsed : h.value === "text" ? "text" : "icon" : h.value), M = Dt(0), w = Pe(() => !!a.searchLabel && M.value > 0 && M.value < 320), v = Pe(() => {
      if (c.value || a.searchActive) return !0;
      const x = w.value || h.value !== "both" ? 70 : 80;
      return M.value > 0 && M.value < x + 8 + a.items.length * 44;
    }), y = {
      shadow: 1.25,
      saturation: 1.5,
      inner: 0.42,
      reflection: 0.5,
      rim: 0.65,
      borderColor: "#ffffff",
      borderAlpha: 0.9,
      borderWidth: 1,
      dark: { borderAlpha: 0.52 }
    };
    function m() {
      o.value?.dispatchEvent(new Event("glass-refresh"));
    }
    mt([() => a.modelValue, () => a.searchActive], m, { flush: "post" }), io(() => {
      mt(() => !!a.searchLabel, (x, T, A) => {
        const O = o.value;
        if (!x || !O) return;
        const F = new ResizeObserver(([D]) => {
          M.value = D.contentRect.width;
        });
        F.observe(O), A(() => {
          F.disconnect(), M.value = 0;
        });
      }, { immediate: !0 }), mt(() => a.scrollTarget, (x, T, A) => {
        if (!x || x.contains(o.value ?? null)) return;
        const O = new MutationObserver(m);
        O.observe(x, { childList: !0, subtree: !0, characterData: !0 }), A(() => O.disconnect());
      }, { immediate: !0 }), mt(() => [a.scrollTarget, a.inline, a.collapseOnScroll], ([x, T, A], O, F) => {
        if (c.value = !1, !A || T && !x) return;
        const D = x ?? window, Z = () => Math.max(0, x ? x.scrollTop : window.scrollY);
        let oe = Z();
        const H = () => {
          const te = Z();
          te <= 4 || te <= oe - 12 ? c.value = !1 : te >= oe + 24 && (c.value = !0), oe = c.value ? Math.max(oe, te) : Math.min(oe, te);
        };
        D.addEventListener("scroll", H, { passive: !0 }), F(() => D.removeEventListener("scroll", H));
      }, { immediate: !0 });
    });
    function S(x) {
      !x.disabled && x.value !== a.modelValue && s("update:modelValue", x.value);
    }
    function k(x, T) {
      !n.value || r !== null || T.disabled || !x.isPrimary || x.button !== 0 || x.defaultPrevented || (n.value.setPointerCapture(x.pointerId), r = x.pointerId, i.value = !0, l.value = T.value);
    }
    function g(x) {
      const T = n.value;
      if (!T) return;
      const A = T.getBoundingClientRect();
      if (x.clientY < A.top - 12 || x.clientY > A.bottom + 12) return;
      const O = T.querySelectorAll("[data-glass-option]");
      for (const [F, D] of O.entries()) {
        const Z = D.getBoundingClientRect();
        if (x.clientX >= Z.left && x.clientX < Z.right) {
          const oe = a.items[F];
          return oe && !oe.disabled ? { item: oe, button: D } : void 0;
        }
      }
    }
    function b(x) {
      r === x.pointerId && (l.value = g(x)?.item.value ?? null);
    }
    function R(x) {
      if (r !== x.pointerId) return;
      r = null, l.value = null;
      const T = x.type === "pointerup" ? g(x) : void 0, A = T?.button ?? n.value?.querySelector("[aria-current]:enabled");
      A && (T || n.value?.contains(document.activeElement)) ? (A.focus({ preventScroll: !0 }), i.value = document.activeElement === A) : i.value = !1, T && S(T.item);
    }
    function d(x) {
      if (i.value = !1, !n.value || x.altKey || x.ctrlKey || x.metaKey) return;
      const T = Array.from(n.value.querySelectorAll("[data-glass-option]:enabled")), A = T.indexOf(x.target);
      if (A < 0) return;
      const O = x.key === "Home" ? 0 : x.key === "End" ? T.length - 1 : x.key === "ArrowRight" ? (A + 1) % T.length : x.key === "ArrowLeft" ? (A + T.length - 1) % T.length : -1;
      O < 0 || (x.preventDefault(), T[O].focus({ preventScroll: !0 }));
    }
    return (x, T) => (L(), V("nav", {
      ref_key: "bar",
      ref: o,
      class: "glass-tab-bar",
      "data-glass-host": "",
      "aria-label": e.label,
      "data-mode": x.$slots.icon ? f.value : "text",
      style: lt({ "--bar-tint": e.tint, "--bar-blur": Math.max(0, e.blur) + "px" }),
      "data-inline": e.inline || void 0,
      "data-compact": c.value || void 0,
      "data-narrow": w.value || void 0,
      "data-split": !!e.searchLabel && !v.value || void 0
    }, [
      He(So, {
        swell: !1,
        pull: !1,
        optics: y,
        tint: e.tint,
        blur: e.blur,
        live: e.live,
        droplet: e.searchLabel ? v.value ? "merged" : "apart" : "none"
      }, null, 8, ["tint", "blur", "live", "droplet"]),
      W("div", {
        ref_key: "track",
        ref: n,
        class: "bar-track",
        "data-glass-tab-track": "",
        "data-glass-preview": l.value ?? void 0,
        "data-pointer-focus": i.value || void 0,
        onFocusout: T[0] || (T[0] = (A) => i.value = !1),
        onKeydown: d,
        onPointermove: b,
        onPointerup: R,
        onPointercancel: R,
        onLostpointercapture: R
      }, [
        He(Kl, {
          value: u.value,
          orientation: "horizontal"
        }, null, 8, ["value"]),
        (L(!0), V(Yt, null, va(e.items, (A, O) => (L(), V("button", {
          key: A.value,
          class: "bar-item",
          type: "button",
          "data-glass-option": "",
          disabled: A.disabled,
          "aria-label": A.label,
          "aria-current": e.modelValue === A.value ? "page" : void 0,
          "data-active": u.value === A.value || void 0,
          onPointerdown: (F) => k(F, A),
          onClick: (F) => S(A)
        }, [
          u.value === A.value ? (L(), V("span", Jm)) : at("", !0),
          x.$slots.icon && f.value !== "text" ? (L(), V("span", eg, [
            Nt(x.$slots, "icon", {
              item: A,
              index: O,
              active: u.value === A.value
            }, void 0, !0)
          ])) : at("", !0),
          W("span", tg, We(A.label), 1)
        ], 40, Qm))), 128))
      ], 40, Zm),
      e.searchLabel ? (L(), V("button", {
        key: 0,
        class: "bar-search",
        type: "button",
        "data-glass-drop": "",
        "aria-label": e.searchLabel,
        "aria-pressed": e.searchActive,
        onClick: T[1] || (T[1] = (A) => s("search"))
      }, [
        Nt(x.$slots, "search", {}, () => [
          T[2] || (T[2] = W("svg", {
            "aria-hidden": "true",
            width: "25",
            height: "25",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2.3",
            "stroke-linecap": "round"
          }, [
            W("circle", {
              cx: "10",
              cy: "10",
              r: "7"
            }),
            W("path", { d: "m15.5 15.5 5.5 5.5" })
          ], -1))
        ], !0)
      ], 8, ag)) : at("", !0)
    ], 12, jm));
  }
}), Ev = /* @__PURE__ */ Uo(og, [["__scopeId", "data-v-2c41f549"]]), sg = {
  key: 1,
  class: "relative z-20 flex"
}, ng = {
  key: 2,
  class: "relative z-20"
}, Rv = /* @__PURE__ */ qt({
  __name: "GlassTabs",
  props: /* @__PURE__ */ ro({
    options: {},
    label: { default: "切换选项" },
    orientation: { default: "horizontal" },
    name: {},
    size: { default: "md" },
    highlightClassName: { default: "bg-white dark:bg-neutral-700" }
  }, {
    modelValue: { required: !0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, a = bo(e, "modelValue"), s = Is(), o = {
      sm: "h-7 px-3 text-xs gap-1.5 [&_svg]:size-3.5",
      md: "h-8 px-3.5 text-[13px] gap-1.5 [&_svg]:size-4",
      lg: "h-10 px-4 text-sm gap-2 [&_svg]:size-4"
    }, n = {
      sm: "rounded-[18px]",
      md: "rounded-[20px]",
      lg: "rounded-[24px]"
    }, l = () => {
      const r = t.orientation === "vertical", i = /(^|\s)!?rounded-/.test(String(s.class ?? "")) ? "" : r ? n[t.size] : "rounded-full";
      return `relative isolate inline-flex ${r ? "flex-col items-stretch" : "items-center"} gap-1 ${i} bg-black/[0.05] p-1 dark:bg-white/[0.08]`;
    }, u = (r) => `relative inline-flex cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap transition-colors duration-200 outline-none [[data-glass-moving]_&]:transition-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] [&_svg]:shrink-0 ${o[t.size]} ${r ? "text-neutral-900 dark:text-white [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400" : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"}`;
    return (r, i) => (L(), Ze(U($u), {
      modelValue: a.value,
      "onUpdate:modelValue": i[0] || (i[0] = (c) => a.value = c),
      "aria-label": e.label,
      orientation: e.orientation,
      name: e.name,
      "data-glass-host": "",
      class: Oe(l())
    }, {
      default: Ee(() => [
        He(Kl, {
          value: a.value,
          orientation: e.orientation
        }, null, 8, ["value", "orientation"]),
        (L(!0), V(Yt, null, va(e.options, (c) => (L(), Ze(U(Bu), {
          key: c.value,
          class: Oe(["glass-native", u(c.value === a.value)]),
          value: c.value,
          "aria-label": c["aria-label"]
        }, {
          default: Ee(() => [
            c.value === a.value ? (L(), V("span", {
              key: 0,
              "aria-hidden": "true",
              "data-glass-highlight": "",
              class: Oe(["absolute inset-0 rounded-full [[data-glass-moving]_&]:opacity-0", e.highlightClassName])
            }, null, 2)) : at("", !0),
            r.$slots.icon ? (L(), V("span", sg, [
              Nt(r.$slots, "icon", { option: c })
            ])) : at("", !0),
            c.label ? (L(), V("span", ng, We(c.label), 1)) : at("", !0)
          ]),
          _: 2
        }, 1032, ["value", "aria-label", "class"]))), 128))
      ]),
      _: 3
    }, 8, ["modelValue", "aria-label", "orientation", "name", "class"]));
  }
}), rg = 0.6, ig = 10.25, lg = {
  bendMode: "radial",
  borderColor: "#000000",
  borderAlpha: 0.08,
  borderWidth: 0.3,
  frostMix: 0.89,
  frostEdge: 1.15,
  saturation: 1.5,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: !1,
  shadow: 0
}, cg = { tintColor: "#000000", borderColor: "#ffffff", borderAlpha: 0.79 }, ug = { x: 96, y: 240, fixedWidth: !0 }, jn = 10, fr = 44, on = fr + 10, vo = { x: 40, top: 50, bottom: 40, rampX: 143, rampTop: 120, rampBottom: 0, layers: 4, peak: 2 };
function dg(e, t) {
  const a = Math.max(1, Math.round(vo.layers)), s = a * (a + 1) * (2 * a + 1) / 6, o = Math.max(0, e * vo.peak);
  return Array.from({ length: a }, (n, l) => {
    const u = (c, h, f = 0) => `${(Math.max(0, c) * h / a - f).toFixed(1)}px`, r = `linear-gradient(to right, transparent ${u(vo.rampX, l, t.left)}, #000 ${u(vo.rampX, l + 1, t.left)}, #000 calc(100% - ${u(vo.rampX, l + 1, t.right)}), transparent calc(100% - ${u(vo.rampX, l, t.right)}))`, i = `linear-gradient(to bottom, transparent ${u(vo.rampTop, l)}, #000 ${u(vo.rampTop, l + 1)}, #000 calc(100% - ${u(vo.rampBottom, l + 1)}), transparent calc(100% - ${u(vo.rampBottom, l)}))`;
    return { blur: `blur(${(o * (l + 1) / Math.sqrt(s)).toFixed(2)}px)`, mask: `${r}, ${i}` };
  });
}
const Zs = { wait: 0.5, from: 0.8, mass: 1, stiffness: 256, damping: 19.2, haze: 40 }, Zn = { time: 0.15, blur: 10, scale: 1.03 }, Ui = 48;
function hg({ mass: e, stiffness: t, damping: a }) {
  const s = Math.sqrt(Math.max(1, t) / Math.max(0.05, e)), o = Math.max(0.05, a / (2 * Math.sqrt(Math.max(1, t) * Math.max(0.05, e)))), n = Math.min(3, Math.max(0.15, Math.log(500) / (Math.min(o, 1) * s))), l = (i) => {
    if (o < 1) {
      const c = s * Math.sqrt(1 - o * o);
      return 1 - Math.exp(-o * s * i) * (Math.cos(c * i) + o * s / c * Math.sin(c * i));
    }
    return 1 - Math.exp(-s * i) * (1 + s * i);
  }, u = 24, r = Array.from({ length: u + 1 }, (i, c) => c === u ? 1 : Number(l(n * c / u).toFixed(3)));
  return { time: n, easing: `linear(${r.join(",")})` };
}
const fg = "border border-black/8 bg-white/(--glass-toast-tint) text-neutral-900 backdrop-blur-(--glass-toast-blur) backdrop-saturate-150 dark:border-white/8 dark:bg-black/(--glass-toast-tint) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", pg = "absolute inset-x-0 origin-bottom z-[calc(100-var(--glass-toast-index,var(--toast-index)))] h-[calc(var(--glass-toast-open)*var(--toast-height)+(1-var(--glass-toast-open))*var(--toast-front-height))] data-[front]:h-(--toast-height) [translate:var(--toast-swipe-x,0px)_calc(var(--y)+var(--toast-swipe-y,0px))] [scale:calc(1-(1-var(--glass-toast-open))*var(--glass-toast-index,var(--toast-index))*0.05)]", mg = "top-0 [--y:calc(var(--glass-toast-open)*(var(--glass-toast-offset,var(--toast-offset))+var(--glass-toast-index,var(--toast-index))*var(--glass-toast-gap)+var(--glass-toast-head))+(1-var(--glass-toast-open))*var(--glass-toast-index,var(--toast-index))*10px)]", gg = "bottom-0 [--glass-toast-after:max(0,var(--glass-toast-count,var(--toast-count))-1-var(--glass-toast-index,var(--toast-index)))] [--y:calc(-1*(var(--glass-toast-open)*(var(--glass-toast-stack,var(--toast-stack-height))-var(--glass-toast-offset,var(--toast-offset))-var(--toast-height,0px)+var(--glass-toast-after)*var(--glass-toast-gap))+(1-var(--glass-toast-open))*var(--glass-toast-after)*10px))]", vg = "[transition:translate_.45s_cubic-bezier(.22,1,.36,1),scale_.45s_cubic-bezier(.22,1,.36,1),height_.45s_cubic-bezier(.22,1,.36,1),opacity_.25s_ease-out] data-[arriving]:[transition:opacity_.2s_ease-out_var(--glass-toast-wait),scale_var(--glass-toast-time,.6s)_var(--glass-toast-spring,linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1))_var(--glass-toast-wait),translate_.45s_cubic-bezier(.22,1,.36,1),height_.45s_cubic-bezier(.22,1,.36,1)] data-[starting-style]:opacity-0 data-[starting-style]:[transition:none] data-[starting-style]:data-[front]:[scale:var(--glass-toast-from,0.8)] data-[ending-style]:opacity-0 motion-safe:data-[ending-style]:[scale:calc((1-(1-var(--glass-toast-open))*var(--glass-toast-index,var(--toast-index))*0.05)*var(--glass-toast-leave-scale,1.03))] data-[ending-style]:[transition:opacity_var(--glass-toast-leave,.15s)_ease-out,scale_var(--glass-toast-leave,.15s)_ease-out,translate_.3s_cubic-bezier(.32,.72,0,1)] data-[ending-style]:data-[swipe-direction=left]:[translate:-110%_var(--y)] data-[ending-style]:data-[swipe-direction=right]:[translate:110%_var(--y)] data-[ending-style]:data-[swipe-direction=up]:[translate:0_calc(var(--y)-100%)] data-[ending-style]:data-[swipe-direction=down]:[translate:0_calc(var(--y)+100%)] data-[swiping]:[transition:none] motion-reduce:[transition-property:opacity]! motion-reduce:[transition-delay:0s]!", Wi = "inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-[13px] font-semibold whitespace-nowrap outline-none transition-[background-color,scale,opacity] duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.97] motion-reduce:active:scale-100 data-[pending]:opacity-60", bg = { class: "flex min-w-0 flex-1 flex-col gap-0.5 py-0.5 transition-opacity" }, xg = /* @__PURE__ */ qt({
  __name: "GlassToastItem",
  props: {
    data: {},
    side: {},
    gather: { type: Boolean },
    tint: {},
    blur: {},
    optics: {}
  },
  emits: ["seen"],
  setup(e, { emit: t }) {
    const a = e, s = t, o = Kt(), n = Dt(!0);
    function l(r) {
      Vo(r.closest('[data-slot="toast-region"]') ?? r);
    }
    mt(o, (r, i, c) => {
      const h = r?.parentElement;
      if (!h) return;
      l(h);
      const f = () => l(h), M = (A) => A.buttons && l(h);
      h.addEventListener("transitionrun", f), h.addEventListener("pointerdown", f), h.addEventListener("pointermove", M);
      const w = h.closest('[data-slot="toast-region"]');
      let v = { index: "", offset: "", count: "", stack: "" }, y = 0;
      const m = () => {
        y = 0, !h.hasAttribute("data-ending-style") && (v = { index: h.style.getPropertyValue("--toast-index"), offset: h.style.getPropertyValue("--toast-offset"), count: w?.style.getPropertyValue("--toast-count") ?? "", stack: w?.style.getPropertyValue("--toast-stack-height") ?? "" });
      }, S = new MutationObserver(() => {
        if (!h.hasAttribute("data-ending-style")) return void (y ||= requestAnimationFrame(m));
        !v.index || h.style.getPropertyValue("--glass-toast-index") || (h.style.setProperty("--glass-toast-index", v.index), h.style.setProperty("--glass-toast-offset", v.offset || "0px"), v.count && h.style.setProperty("--glass-toast-count", v.count), v.stack && h.style.setProperty("--glass-toast-stack", v.stack));
      });
      S.observe(h, { attributes: !0, attributeFilter: ["style", "data-ending-style"] }), w && S.observe(w, { attributes: !0, attributeFilter: ["style"] }), m(), w && s("seen", w);
      const { gather: k, side: g } = a, b = k && !!w && h.hasAttribute("data-front") && !h.hasAttribute("data-ending-style") && Sl(), R = window.setTimeout(() => {
        if (!b || !w || !h.isConnected || h.hasAttribute("data-ending-style")) return;
        const A = w.getBoundingClientRect(), O = h.offsetHeight, F = Math.max(0, (Number(w.style.getPropertyValue("--toast-count")) || 1) - 1), D = g === "top" ? A.top + O / 2 : w.hasAttribute("data-listed") ? A.top + on + O / 2 : A.bottom - F * 10 - O / 2;
        lh({ x: A.left + A.width / 2, y: D }, { skip: (Z) => Z === w, haze: Zs.haze });
      }, Ui), d = b ? Ui + Math.round($a.in * Zs.wait) : 0, x = hg(Zs);
      h.style.setProperty("--glass-toast-wait", `${d}ms`), h.style.setProperty("--glass-toast-from", String(Zs.from)), h.style.setProperty("--glass-toast-time", `${x.time.toFixed(3)}s`), h.style.setProperty("--glass-toast-spring", x.easing), h.style.setProperty("--glass-toast-leave", `${Zn.time}s`), h.style.setProperty("--glass-toast-leave-blur", `${Zn.blur}px`), h.style.setProperty("--glass-toast-leave-scale", String(Zn.scale));
      const T = window.setTimeout(() => {
        n.value = !1;
      }, d + x.time * 1e3 + 50);
      c(() => {
        clearTimeout(T), clearTimeout(R), cancelAnimationFrame(y), S.disconnect(), h.removeEventListener("transitionrun", f), h.removeEventListener("pointerdown", f), h.removeEventListener("pointermove", M);
      });
    }, { flush: "post" });
    const u = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": !0 };
    return (r, i) => (L(), Ze(U(zu), {
      "data-glass-host": "",
      "data-glass-toast": "",
      "data-arriving": n.value ? "" : void 0,
      class: Oe(["group/toast rounded-[22px] text-sm outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]", [e.side === "top" ? U(mg) : U(gg), U(pg), U(vg), U(fg)]])
    }, {
      default: Ee(() => [
        He(So, {
          material: "clear",
          tint: e.tint,
          blur: e.blur,
          swell: !1,
          slack: U(ug),
          optics: e.optics
        }, null, 8, ["tint", "blur", "slack", "optics"]),
        i[6] || (i[6] = W("span", {
          "aria-hidden": "true",
          class: "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_10px_30px_rgb(0_0_0/0.1)]",
          style: { zIndex: -2 }
        }, null, -1)),
        W("div", {
          ref_key: "inner",
          ref: o,
          class: "flex h-full items-center gap-3 overflow-hidden rounded-[inherit] py-3 pr-3 pl-4 transition-opacity duration-200 group-[:not([data-front])]/toast:opacity-(--glass-toast-open) group-[:not([data-front])]/toast:[transition-delay:calc((1-var(--glass-toast-open))*300ms)] motion-safe:group-data-[ending-style]/toast:[filter:blur(var(--glass-toast-leave-blur,10px))] motion-safe:group-data-[ending-style]/toast:[transition:filter_var(--glass-toast-leave,.15s)_linear(0.2,0.55,0.8,0.93,1)]"
        }, [
          e.data.type === "success" ? (L(), V("svg", Ta({ key: 0 }, u, { class: "size-5 shrink-0" }), [...i[0] || (i[0] = [
            W("circle", {
              cx: "12",
              cy: "12",
              r: "9",
              opacity: ".35"
            }, null, -1),
            W("path", {
              "data-glass-draw": "",
              d: "M8 12.5l2.75 2.75L16 9.5"
            }, null, -1)
          ])], 16)) : e.data.type === "info" ? (L(), V("svg", Ta({ key: 1 }, u, { class: "size-5 shrink-0" }), [...i[1] || (i[1] = [
            W("circle", {
              cx: "12",
              cy: "12",
              r: "9",
              opacity: ".35"
            }, null, -1),
            W("path", { d: "M12 11v5.5M12 7.75v.01" }, null, -1)
          ])], 16)) : e.data.type === "warning" ? (L(), V("svg", Ta({ key: 2 }, u, { class: "size-5 shrink-0" }), [...i[2] || (i[2] = [
            W("path", {
              d: "M12 4.5l8.5 14.5h-17z",
              opacity: ".35"
            }, null, -1),
            W("path", { d: "M12 10.5v3.75M12 16.9v.01" }, null, -1)
          ])], 16)) : e.data.type === "error" ? (L(), V("svg", Ta({ key: 3 }, u, { class: "size-5 shrink-0" }), [...i[3] || (i[3] = [
            W("circle", {
              cx: "12",
              cy: "12",
              r: "9",
              opacity: ".35"
            }, null, -1),
            W("path", { d: "M9 9l6 6M15 9l-6 6" }, null, -1)
          ])], 16)) : e.data.type === "loading" ? (L(), V("svg", Ta({ key: 4 }, u, {
            "data-glass-spin": "",
            class: "size-5 shrink-0"
          }), [...i[4] || (i[4] = [
            W("circle", {
              cx: "12",
              cy: "12",
              r: "9",
              opacity: ".2"
            }, null, -1),
            W("path", { d: "M21 12a9 9 0 0 0-9-9" }, null, -1)
          ])], 16)) : at("", !0),
          Nt(r.$slots, "default", {}, () => [
            W("div", bg, [
              He(U(Iu), { class: "leading-snug font-semibold" }),
              He(U(Ou), { class: "leading-snug opacity-70" })
            ]),
            e.data.cancel ? (L(), Ze(U(Ar), {
              key: 0,
              "data-glass-pick": "",
              action: e.data.cancel.onCancel,
              class: Oe(["glass-native -mx-1.5 px-2.5 opacity-70 hover:opacity-100", U(Wi)])
            }, {
              default: Ee(() => [
                da(We(e.data.cancel.label), 1)
              ]),
              _: 1
            }, 8, ["action", "class"])) : at("", !0),
            He(U(Du), {
              "data-glass-pick": "",
              class: Oe(["glass-native bg-current/10 hover:bg-current/15", U(Wi)])
            }, null, 8, ["class"])
          ])
        ], 512),
        He(U(Ar), {
          "aria-label": "关闭通知",
          class: "glass-native absolute -top-1.5 -left-1.5 z-[1] grid size-5.5 cursor-pointer place-items-center rounded-full bg-white text-neutral-600 opacity-0 shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.12)] outline-none transition-[opacity,scale] duration-150 group-hover/toast:opacity-100 group-focus-visible/toast:opacity-100 group-has-[:focus-visible]/toast:opacity-100 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.92] motion-reduce:active:scale-100 group-[:not([data-front])]/toast:[visibility:var(--glass-toast-behind)] group-data-[ending-style]/toast:invisible! group-data-[glass-tone=dark]/toast:bg-neutral-800 group-data-[glass-tone=dark]/toast:text-neutral-300 group-data-[glass-tone=dark]/toast:shadow-[0_0_0_0.5px_rgb(255_255_255/0.2),0_2px_6px_rgb(0_0_0/0.3)] group-data-[glass-tone=dark]/toast:hover:text-white [@media(hover:none)]:opacity-100"
        }, {
          default: Ee(() => [
            (L(), V("svg", Ta(u, {
              "stroke-width": "2.75",
              class: "pointer-events-none size-2.5"
            }), [...i[5] || (i[5] = [
              W("path", { d: "M6 6l12 12M18 6L6 18" }, null, -1)
            ])], 16))
          ]),
          _: 1
        })
      ]),
      _: 3
    }, 8, ["data-arriving", "class"]));
  }
}), jl = /* @__PURE__ */ Symbol("GlassToastReaching"), Gi = /* @__PURE__ */ qt({
  __name: "GlassToastFace",
  props: {
    word: {},
    at: {}
  },
  setup(e) {
    const t = $s(jl);
    return (a, s) => (L(), Ze(Wl, {
      word: e.word,
      shown: !!U(t) == (e.at === "reach")
    }, {
      default: Ee(() => [
        Nt(a.$slots, "default")
      ]),
      _: 3
    }, 8, ["word", "shown"]));
  }
}), wg = ["inert"], yg = { class: "min-w-0 flex-1 truncate text-[15px] font-semibold" }, Mg = ["d"], Xi = "gap-0! transition-[padding] duration-[320ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:transition-none", kg = /* @__PURE__ */ qt({
  __name: "GlassToastHead",
  props: {
    shown: { type: Boolean },
    side: {},
    lift: {},
    title: {},
    less: {},
    clear: {},
    blur: {}
  },
  emits: ["less", "clear"],
  setup(e, { emit: t }) {
    const a = e, s = t, o = Kt(), n = Kt({ left: 0, right: 0 }), l = Kt(!1);
    gn(jl, l);
    const u = Math.max(0, vo.x), r = Pe(() => dg(a.blur, n.value)), i = Pe(() => "transition-opacity duration-300 ease-out " + (a.shown ? "opacity-100" : "opacity-0")), c = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": !0, class: "pointer-events-none size-3" };
    return mt(o, (h, f, M) => {
      if (!h) return;
      const w = () => {
        const y = h.getBoundingClientRect();
        n.value = { left: Math.max(0, Math.ceil(u - y.left)), right: Math.max(0, Math.ceil(u - (document.documentElement.clientWidth - y.right))) };
      }, v = () => Vo(h);
      w(), window.addEventListener("resize", w), h.addEventListener("transitionrun", v), M(() => {
        window.removeEventListener("resize", w), h.removeEventListener("transitionrun", v);
      });
    }, { flush: "post" }), mt(() => a.shown, (h) => {
      h || (l.value = !1);
    }), (h, f) => (L(), V("div", {
      ref_key: "row",
      ref: o,
      inert: !e.shown,
      class: Oe(["absolute inset-x-0 h-11 transition-[translate] duration-300 ease-out motion-reduce:transition-none", [e.side === "top" ? "top-0" : "bottom-0", e.shown ? "" : "pointer-events-none", !e.shown && !e.lift ? "translate-y-2" : ""]]),
      style: lt(e.lift ? { translate: "0 calc(" + e.lift + " + " + (e.shown ? 0 : 8) + "px)" } : void 0)
    }, [
      W("span", {
        "aria-hidden": "true",
        class: "pointer-events-none absolute",
        style: lt({ top: -U(vo).top + "px", bottom: -U(vo).bottom + "px", left: n.value.left - U(u) + "px", right: n.value.right - U(u) + "px" })
      }, [
        (L(!0), V(Yt, null, va(r.value, (M, w) => (L(), V("span", {
          key: w,
          class: Oe(["absolute inset-0", i.value]),
          style: lt({ backdropFilter: M.blur, WebkitBackdropFilter: M.blur, maskImage: M.mask, WebkitMaskImage: M.mask, maskComposite: "intersect", WebkitMaskComposite: "source-in" })
        }, null, 6))), 128))
      ], 4),
      W("div", {
        class: Oe(["relative flex h-full items-center gap-2 pr-1.5 pl-4 group-has-[[data-glass-toast][data-glass-tone=dark]]/toaster:text-white group-has-[[data-glass-toast][data-glass-tone=light]]/toaster:text-neutral-900", i.value])
      }, [
        W("span", yg, We(e.title), 1),
        e.less ? (L(), Ze(as, {
          key: 0,
          size: "sm",
          tint: 1,
          pull: !1,
          "aria-label": e.less,
          onClick: f[0] || (f[0] = (M) => s("less")),
          class: Oe([Xi, l.value ? "px-2.5!" : "px-3.5!"])
        }, {
          default: Ee(() => [
            He(Gi, {
              word: e.less,
              at: "rest"
            }, {
              default: Ee(() => [
                (L(), V("svg", sn(nn(c)), [
                  W("path", {
                    d: e.side === "top" ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6"
                  }, null, 8, Mg)
                ], 16))
              ]),
              _: 1
            }, 8, ["word"])
          ]),
          _: 1
        }, 8, ["aria-label", "class"])) : at("", !0),
        He(as, {
          size: "sm",
          tint: 1,
          pull: !1,
          "aria-label": e.clear,
          onClick: f[1] || (f[1] = (M) => s("clear")),
          onPointerenter: f[2] || (f[2] = (M) => l.value = !0),
          onPointerleave: f[3] || (f[3] = (M) => l.value = !1),
          onFocus: f[4] || (f[4] = (M) => l.value = M.target.matches(":focus-visible")),
          onBlur: f[5] || (f[5] = (M) => l.value = !1),
          class: Oe([Xi, l.value ? "px-3.5!" : "px-2.5!"])
        }, {
          default: Ee(() => [
            He(Gi, {
              word: e.clear,
              at: "reach"
            }, {
              default: Ee(() => [
                (L(), V("svg", sn(nn(c)), [...f[6] || (f[6] = [
                  W("path", { d: "M6 6l12 12M18 6L6 18" }, null, -1)
                ])], 16))
              ]),
              _: 1
            }, 8, ["word"])
          ]),
          _: 1
        }, 8, ["aria-label", "class"])
      ], 2)
    ], 14, wg));
  }
}), Cv = /* @__PURE__ */ qt({
  __name: "GlassToaster",
  props: {
    gather: { type: Boolean, default: !0 },
    side: { default: "top" },
    align: { default: "end" },
    offset: { default: 16 },
    title: {},
    labels: {},
    expanded: { type: Boolean },
    tint: { default: rg },
    blur: { default: ig },
    optics: {},
    toaster: {},
    maxVisible: {}
  },
  setup(e) {
    const t = e, a = Dt(!1), s = Dt(0), o = Dt(0), n = Kt(), l = Dt(!1), u = Pe(() => t.expanded || a.value && s.value > 1), r = Pe(() => u.value && s.value > 1), i = Pe(() => r.value && o.value > 1), c = { stack: 0, count: 1 };
    let h = { x: 0, y: 0 };
    mt(n, (m, S, k) => {
      const g = m?.querySelector('[data-slot="toast-list"]');
      if (!m || !g) return;
      const b = () => {
        const d = g.querySelectorAll(":scope > :not([data-ending-style])").length;
        s.value = g.children.length, o.value = d;
        const x = parseFloat(m.style.getPropertyValue("--toast-stack-height"));
        d > 1 && x > 0 && Number(m.style.getPropertyValue("--toast-count")) === d && (c.stack = x, c.count = d);
      };
      b();
      const R = new MutationObserver(b);
      R.observe(g, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["data-ending-style"] }), R.observe(m, { attributes: !0, attributeFilter: ["style"] }), k(() => R.disconnect());
    }, { flush: "post" }), mt(s, (m, S, k) => {
      if (m > 1) {
        l.value = !0;
        return;
      }
      a.value = !1;
      const g = setTimeout(() => {
        l.value = !1;
      }, 320);
      k(() => clearTimeout(g));
    });
    const f = Pe(() => ({
      ...lg,
      ...t.optics,
      dark: {
        ...cg,
        ...t.optics?.borderColor ? { borderColor: t.optics.borderColor } : null,
        ...t.optics?.borderAlpha !== void 0 ? { borderAlpha: t.optics.borderAlpha } : null,
        ...t.optics?.dark
      }
    })), M = Pe(() => t.side === "bottom" ? i.value ? `calc(-1 * (var(--toast-stack-height, 0px) + (var(--toast-count, 1) - 1) * ${jn}px + ${on - fr}px))` : -(c.stack + (c.count - 1) * jn + on - fr) + "px" : void 0), w = Pe(() => {
      const m = Math.max(0, t.offset) + "px";
      return {
        inset: "auto",
        [t.side]: t.side === "top" ? `calc(env(safe-area-inset-top, 0px) + ${m})` : `calc(var(--keyboard-inset, 0px) + env(safe-area-inset-bottom, 0px) + ${m})`,
        ...t.align === "center" ? { left: "50%", translate: "-50% 0" } : t.align === "start" ? { insetInlineStart: `calc(env(safe-area-inset-left, 0px) + ${m})` } : { insetInlineEnd: `calc(env(safe-area-inset-right, 0px) + ${m})` },
        "--glass-toast-gap": jn + "px",
        "--glass-toast-open": Number(u.value),
        "--glass-toast-head": r.value ? on + "px" : "0px",
        "--glass-toast-behind": u.value ? "visible" : "hidden",
        "--glass-toast-tint": Math.min(1, Math.max(0, t.tint)) * 100 + "%",
        "--glass-toast-blur": Math.max(0, t.blur) + "px"
      };
    });
    function v(m) {
      u.value || s.value < 2 || m.target.closest("button, a, input, textarea, select") || Math.hypot(m.clientX - h.x, m.clientY - h.y) <= 6 && (a.value = !0);
    }
    function y(m) {
      !u.value && s.value > 1 && m.target.matches(":focus-visible") && (a.value = !0);
    }
    return (m, S) => (L(), V(Yt, null, [
      He(U(Nu), {
        "data-glass-skip": "",
        "data-listed": u.value ? "" : void 0,
        toaster: e.toaster,
        side: e.side,
        align: e.align,
        "max-visible": e.maxVisible,
        expanded: u.value,
        style: lt(w.value),
        onPointerdown: S[1] || (S[1] = (k) => ic(h) ? h.value = { x: k.clientX, y: k.clientY } : h = { x: k.clientX, y: k.clientY }),
        onClick: v,
        onFocusin: y,
        class: "group/toaster m-0 h-(--toast-front-height) [contain:layout] [-webkit-tap-highlight-color:transparent] [interpolate-size:numeric-only] w-[min(22.5rem,calc(100vw-2rem))] overflow-visible border-0 bg-transparent p-0 text-inherit data-[listed]:h-[calc(var(--toast-stack-height)+(var(--toast-count)-1)*var(--glass-toast-gap)+var(--glass-toast-head))]"
      }, {
        default: Ee(({ toast: k, item: g }) => [
          He(xg, {
            data: k,
            side: e.side,
            gather: e.gather,
            tint: e.tint,
            blur: e.blur,
            optics: f.value,
            onSeen: S[0] || (S[0] = (b) => n.value = b)
          }, mn({ _: 2 }, [
            m.$slots.default ? {
              name: "default",
              fn: Ee(() => [
                Nt(m.$slots, "default", {
                  toast: k,
                  item: g
                })
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["data", "side", "gather", "tint", "blur", "optics"])
        ]),
        _: 3
      }, 8, ["data-listed", "toaster", "side", "align", "max-visible", "expanded", "style"]),
      n.value && (s.value > 1 || l.value) ? (L(), Ze(lc, {
        key: 0,
        to: n.value
      }, [
        He(kg, {
          shown: i.value,
          side: e.side,
          lift: M.value,
          title: e.title,
          blur: e.blur,
          less: e.expanded ? void 0 : e.labels?.less ?? "收起",
          clear: e.labels?.clear ?? "清空",
          onLess: S[2] || (S[2] = (k) => a.value = !1),
          onClear: S[3] || (S[3] = (k) => (e.toaster ?? U(nl)).dismiss())
        }, null, 8, ["shown", "side", "lift", "title", "blur", "less", "clear"])
      ], 8, ["to"])) : at("", !0)
    ], 64));
  }
});
function Av(e) {
  return nl.dismiss(e);
}
export {
  xs as $,
  Zs as A,
  Z0 as B,
  vv as C,
  ta as D,
  rv as E,
  bv as F,
  Q0 as G,
  ps as H,
  vs as I,
  wn as J,
  xv as K,
  Ao as L,
  wv as M,
  yv as N,
  kv as O,
  Mv as P,
  Sv as Q,
  Tv as R,
  Ev as S,
  Rv as T,
  Kg as U,
  Cv as V,
  vo as W,
  cr as X,
  _n as Y,
  Zn as Z,
  Yg as _,
  jg as a,
  go as a0,
  ap as a1,
  Al as a2,
  Av as a3,
  ko as a4,
  qg as a5,
  Vg as a6,
  ef as a7,
  Qh as a8,
  Mr as a9,
  Zg as b,
  as as c,
  Qg as d,
  bn as e,
  Jg as f,
  ev as g,
  p0 as h,
  tv as i,
  av as j,
  ov as k,
  sv as l,
  So as m,
  Kl as n,
  nv as o,
  cv as p,
  iv as q,
  hv as r,
  xt as s,
  lv as t,
  fv as u,
  uv as v,
  dv as w,
  mv as x,
  pv as y,
  gv as z
};
