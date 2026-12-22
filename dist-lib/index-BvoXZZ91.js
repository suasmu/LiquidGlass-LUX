import { shallowRef as Kt, onMounted as io, onScopeDispose as lc, toValue as cc, defineComponent as Ut, computed as Te, watch as ht, openBlock as L, createElementBlock as V, h as Ba, isVNode as rr, Text as Ji, Comment as el, Fragment as Vt, useAttrs as Ws, createBlock as je, unref as N, normalizeClass as ze, createSlots as kn, withCtx as Re, createVNode as Ge, renderSlot as Bt, createCommentVNode as Ye, normalizeProps as pn, guardReactiveProps as mn, useModel as fo, withKeys as tl, createElementVNode as W, renderList as pa, normalizeStyle as Je, createTextVNode as da, toDisplayString as We, mergeModels as so, ref as Nt, onUnmounted as zo, mergeProps as Ta, nextTick as Mr, watchEffect as al, provide as Gs, useId as Ss, resolveDynamicComponent as Ya, onUpdated as uc, inject as Ms, useTemplateRef as dc, markRaw as hc, resolveComponent as fc, cloneVNode as pc, onBeforeUnmount as mc, withModifiers as gc, TransitionGroup as vc, isRef as bc, Teleport as xc } from "vue";
import { createAccordionController as wc, Accordion as yc, AccordionItem as Mc, AccordionHeader as kc, AccordionTrigger as Sc, AccordionPanel as Tc } from "@ui-sdk/vue/accordion";
import { Button as Ec } from "@ui-sdk/vue/button";
import { Toolbar as Rc, ToolbarSeparator as Cc, ToolbarButton as ol } from "@ui-sdk/vue/toolbar";
import { Carousel as Ac, CarouselViewport as Lc, CarouselContent as Fc, CarouselItem as $c, CarouselPrevious as Pc, CarouselNext as Bc, CarouselPlayToggle as zc, CarouselIndicatorGroup as Ic, CarouselIndicator as Oc } from "@ui-sdk/vue/carousel";
import { Radio as Dc, RadioGroup as Nc } from "@ui-sdk/vue/radio";
import { Checkbox as Uc } from "@ui-sdk/vue/checkbox";
import { DateInputSegment as sl, createDateInputController as Wc, DateInput as Gc } from "@ui-sdk/vue/date-input";
import { TimeInputSegment as nl, createTimeInputController as Xc, TimeInput as Hc } from "@ui-sdk/vue/time-input";
import { DialogClose as _c, DialogDescription as qc, DialogTitle as Vc, DialogContent as Yc, DialogBackdrop as Kc, Dialog as jc } from "@ui-sdk/vue/dialog";
import { AlertDialogClose as Zc, AlertDialogDescription as Qc, AlertDialogTitle as Jc, AlertDialogContent as eu, AlertDialogBackdrop as tu, AlertDialog as au } from "@ui-sdk/vue/alert-dialog";
import { MenuSub as rl, MenuSubTrigger as il, MenuSubContent as ll, MenuItem as cl, Menu as ou, MenuTrigger as ir, MenuContent as ul, MenuItemIndicator as dl, MenuCheckboxItem as su, MenuRadioGroup as nu, MenuRadioItem as ru, MenuGroup as iu, MenuGroupLabel as lu, MenuShortcut as cu, MenuSeparator as uu } from "@ui-sdk/vue/menu";
import { Field as hl, FieldLabel as fl, FieldError as du } from "@ui-sdk/vue/field";
import { createInputController as hu, InputGroup as fu, Input as pu } from "@ui-sdk/vue/input";
import { Popover as mu, PopoverTrigger as gu, PopoverContent as vu } from "@ui-sdk/vue/popover";
import { createCommandController as bu, Command as xu, CommandInput as wu, CommandList as yu, CommandItem as Mu, CommandEmpty as ku } from "@ui-sdk/vue/command";
import { Select as Su, SelectLabel as Tu, SelectTrigger as Eu, SelectValue as Ru, SelectContent as Cu, SelectList as Au, SelectItem as Lu } from "@ui-sdk/vue/select";
import { sheetPhysics as Fu, createDrawerController as $u, Drawer as Pu, DrawerOutlet as Bu, DrawerBackdrop as zu, DrawerContent as Iu, DrawerHandle as Ou, DrawerTitle as Du, DrawerDescription as Nu, DrawerClose as Uu } from "@ui-sdk/vue/drawer";
import { Slider as Wu, SliderTrack as Gu, SliderThumb as Xu } from "@ui-sdk/vue/slider";
import { scrubTo as Hu } from "@ui-sdk/core/number";
import { Switch as _u } from "@ui-sdk/vue/switch";
import { SegmentedControl as qu, SegmentedControlItem as Vu } from "@ui-sdk/vue/segmented-control";
import { Toast as Yu, ToastTitle as Ku, ToastDescription as ju, ToastClose as Br, ToastAction as Zu, ToastRegion as Qu, toast as pl } from "@ui-sdk/vue/toast";
const Ju = ["TopLeft", "TopRight", "BottomRight", "BottomLeft"];
function zr(e, t, a) {
  const s = e.borderRadius;
  if (s && !s.includes("%") && !s.includes(" ") && !s.includes("/")) return Math.min(parseFloat(s) || 0, t / 2, a / 2);
  const o = e.borderTopLeftRadius;
  return !o.includes("%") && !o.includes(" ") && o === e.borderTopRightRadius && o === e.borderBottomRightRadius && o === e.borderBottomLeftRadius ? Math.min(parseFloat(o) || 0, t / 2, a / 2) : Ju.map((n) => {
    const [i = "0", u = i] = e[`border${n}Radius`].split(" ");
    return { x: Math.max(0, ns(i, t)), y: Math.max(0, ns(u, a)) };
  });
}
const ml = (e) => typeof e == "number" ? e > 0 : e.some((t) => t.x > 0 && t.y > 0), ed = (e, t) => typeof e == "number" ? Math.max(0, e - t) : e.map((a) => ({ x: Math.max(0, a.x - t), y: Math.max(0, a.y - t) })), Ps = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function Go(e, t) {
  const a = [];
  let s = 0, o = 0;
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    i === "(" ? s++ : i === ")" ? s-- : i === t && s === 0 && (a.push(e.slice(o, n)), o = n + 1);
  }
  return a.push(e.slice(o)), a.map((n) => n.trim()).filter(Boolean);
}
const ns = (e, t) => e.endsWith("%") ? t * parseFloat(e) / 100 : parseFloat(e) || 0;
function is(e, t) {
  if (!e) return t / 2;
  const a = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);
  return a ? t * Number(a[1]) / 100 + (a[2] === "-" ? -1 : 1) * Number(a[3]) : /^-?[\d.]/.test(e) ? ns(e, t) : e === "left" || e === "top" ? 0 : e === "right" || e === "bottom" ? t : t / 2;
}
function kr(e, t, a) {
  let [s, o, n, i] = Go(e, " ");
  return i ? [s === "right" ? t - is(o, t) : is(o, t), n === "bottom" ? a - is(i, a) : is(i, a)] : ((s === "top" || s === "bottom" || o === "left" || o === "right") && ([s, o] = [o, s]), [is(s, t), is(o, a)]);
}
const Ir = /* @__PURE__ */ new WeakMap();
function vs(e, t = "") {
  const a = Ir.get(e);
  if (a && a.key === t) return a.ok;
  let s = !1;
  try {
    const o = document.createElement("canvas");
    o.width = o.height = 1;
    const n = o.getContext("2d", { willReadFrequently: !0 });
    n && (n.drawImage(e, 0, 0, 1, 1), n.getImageData(0, 0, 1, 1), s = !0);
  } catch {
  }
  return Ir.set(e, { key: t, ok: s }), s;
}
const $n = /* @__PURE__ */ new WeakMap();
function Sr(e, t) {
  if (e.complete) return e.naturalWidth > 0;
  if (!t) return !1;
  let a = $n.get(e);
  if (!a) {
    const s = a = /* @__PURE__ */ new Set();
    $n.set(e, s), e.addEventListener(
      "load",
      () => {
        $n.delete(e), s.forEach((o) => o());
      },
      { once: !0 }
    );
  }
  return a.add(t), !1;
}
const gl = (e) => {
  try {
    const t = new URL(e, location.href);
    return t.protocol === "data:" || t.protocol === "blob:" || t.origin === location.origin;
  } catch {
    return !1;
  }
}, Vs = /* @__PURE__ */ new Map();
function vl(e) {
  let t = Vs.get(e);
  return t || (Vs.size > 200 && Vs.clear(), t = new Image(), gl(e) || (t.crossOrigin = "anonymous"), t.decoding = "async", t.src = e, Vs.set(e, t)), t;
}
const Or = 4e6, td = 8e6, ls = /* @__PURE__ */ new Map(), Pn = /* @__PURE__ */ new WeakMap(), Bn = /* @__PURE__ */ new WeakSet(), Dr = /* @__PURE__ */ new WeakMap();
let zn = 0, In = 0;
function ad(e, t) {
  const { naturalWidth: a, naturalHeight: s, src: o } = e;
  if (a * s > 1e6 && typeof createImageBitmap == "function" && !Bn.has(e)) {
    const n = ls.get(e);
    if (n)
      return ls.delete(e), ls.set(e, n), n;
    const i = Pn.get(e);
    if (t && i)
      return i.add(t), null;
    if (t && In < 2 && typeof fetch == "function" && performance.now() >= (Dr.get(e) ?? 0)) {
      const u = /* @__PURE__ */ new Set([t]);
      Pn.set(e, u), In++;
      const r = Math.min(1, Math.sqrt(Or / (a * s)));
      return fetch(o, { credentials: gl(o) ? "same-origin" : "omit", cache: "force-cache" }).then((l) => l.ok ? l.blob() : Promise.reject()).then((l) => createImageBitmap(l, {
        resizeWidth: Math.max(1, Math.floor(a * r)),
        resizeHeight: Math.max(1, Math.floor(s * r)),
        resizeQuality: "medium"
      })).then((l) => {
        const c = l.width * l.height;
        if (c > Or) {
          l.close(), Bn.add(e);
          return;
        }
        for (; zn + c > td; ) {
          const h = ls.entries().next().value;
          if (!h) break;
          const [p, M] = h;
          zn -= M.width * M.height, ls.delete(p), Dr.set(p, performance.now() + 5e3), M.close();
        }
        ls.set(e, l), zn += c;
      }).catch(() => Bn.add(e)).finally(() => {
        In--, Pn.delete(e), u.forEach((l) => l());
      }), null;
    }
  }
  return vs(e) ? e : null;
}
function Nr(e, t, a, s, o, n, i) {
  const u = i.objectFit;
  let r = o.w, l = o.h;
  if (u !== "fill") {
    const M = Math.min(o.w / a, o.h / s), w = u === "cover" ? Math.max(o.w / a, o.h / s) : u === "none" ? 1 : u === "scale-down" ? Math.min(1, M) : M;
    r = a * w, l = s * w;
  }
  const [c, h] = kr(i.objectPosition, o.w - r, o.h - l), p = ml(n) || r > o.w + 0.5 || l > o.h + 0.5;
  p && (e.save(), e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, n), e.clip()), e.drawImage(t, o.x + c, o.y + h, r, l), p && e.restore();
}
const Ur = /* @__PURE__ */ new WeakMap();
let Wr = !1;
function od(e, t, a, s, o, n) {
  if (Wr) return;
  const i = `${a}|${n}|${Math.round(s.w)}x${Math.round(s.h)}`;
  let u = Ur.get(t);
  if (!u || u.key !== i) {
    const r = t.cloneNode(!0), l = [t, ...t.querySelectorAll("*")], c = [r, ...r.querySelectorAll("*")];
    l.forEach((p, M) => {
      const w = getComputedStyle(p), v = c[M];
      v.removeAttribute("class"), v.style.fill = w.fill, v.style.stroke = w.stroke, v.style.animation = "none";
    }), r.setAttribute("xmlns", "http://www.w3.org/2000/svg"), r.setAttribute("width", String(s.w)), r.setAttribute("height", String(s.h)), r.style.color = a;
    const h = new Image();
    h.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(r))}`, u = { key: i, image: h }, Ur.set(t, u);
  }
  Sr(u.image, o) && (vs(u.image) ? e.drawImage(u.image, s.x, s.y, s.w, s.h) : Wr = !0);
}
function Gr(e, t) {
  const a = [];
  for (const s of e) {
    const o = Go(s, " "), n = [];
    for (; o.length && /^-?[\d.]+(%|px)$/.test(o[o.length - 1]); ) n.unshift(o.pop());
    if (!o.length) continue;
    const i = o.join(" ").replace(/currentcolor/gi, t);
    n.length || a.push({ color: i, at: null, px: !1 });
    for (const u of n) a.push({ color: i, at: parseFloat(u), px: u.endsWith("px") });
  }
  return a.length > 1 ? a : null;
}
function bl(e, t) {
  const a = /^url\((['"]?)(.*)\1\)$/.exec(e);
  if (a) return { kind: "url", src: a[2] };
  const s = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);
  if (!s) return null;
  const o = !!s[1], n = Go(s[3], ","), i = n[0] ?? "", u = i.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), r = u === "" && i !== "";
  if (s[2] === "linear") {
    let w = Math.PI, v = "", y = r;
    if (/^to\s/.test(u)) {
      const S = /top/.test(u) ? "t" : /bottom/.test(u) ? "b" : "", k = /left/.test(u) ? "l" : /right/.test(u) ? "r" : "";
      S && k ? v = S + k : w = { t: 0, r: Math.PI / 2, b: Math.PI, l: Math.PI * 1.5 }[S || k] ?? Math.PI, y = !0;
    } else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(u)) {
      const S = parseFloat(u);
      w = u.endsWith("turn") ? S * Math.PI * 2 : u.endsWith("grad") ? S * Math.PI / 200 : u.endsWith("rad") ? S : S * Math.PI / 180, y = !0;
    }
    const g = Gr(y ? n.slice(1) : n, t);
    return g && { kind: "linear", repeating: o, stops: g, angle: w, corner: v };
  }
  const l = r || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(u), [c = "", h = "center"] = l ? u.split(/\s*\bat\s+/) : [], p = c.match(/-?[\d.]+(px|%)/g) ?? [], M = Gr(l ? n.slice(1) : n, t);
  return M && {
    kind: "radial",
    repeating: o,
    stops: M,
    circle: /circle/.test(c) || p.length === 1,
    extent: /(closest|farthest)-(side|corner)/.exec(c)?.[0] ?? "farthest-corner",
    size: p,
    at: h
  };
}
const Ys = /* @__PURE__ */ new Map();
function sd(e) {
  const t = e.backgroundImage, a = /currentcolor/i.test(t) ? `${t}|${e.color}` : t;
  let s = Ys.get(a);
  return s || (Ys.size > 300 && Ys.clear(), s = Go(t, ",").map((o) => bl(o, e.color)), Ys.set(a, s)), s;
}
function Xr(e) {
  const t = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);
  if (t) return `rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;
  const a = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);
  return a ? `${a[1]} / 0)` : e;
}
function Hr(e, t, a, s = 1) {
  const o = e.map((c) => c.at === null ? null : c.px ? c.at / Math.max(t, 1e-6) : c.at / 100);
  o[0] === null && (o[0] = 0), o[o.length - 1] === null && (o[o.length - 1] = 1);
  for (let c = 1; c < o.length; c++) {
    if (o[c] === null) {
      let h = c;
      for (; o[h] === null; ) h++;
      const p = o[c - 1], M = Math.max(o[h], p);
      for (let w = c; w < h; w++) o[w] = p + (M - p) * (w - c + 1) / (h - c + 1);
    }
    o[c] = Math.max(o[c], o[c - 1]);
  }
  let n = [];
  e.forEach((c, h) => {
    const p = o[h], M = e[h - 1], w = e[h + 1], v = !Ps(c.color), y = v && !!M && Ps(M.color), g = v && !!w && Ps(w.color);
    y && n.push([p, Xr(M.color)]), g && n.push([p, Xr(w.color)]), !y && !g && n.push([p, c.color]);
  });
  let i = n[0][0], u = n[n.length - 1][0];
  const r = u - i;
  if (a && r > 1e-4) {
    const c = Math.floor(-i / r), h = Math.ceil((s - i) / r) - c;
    if (h > 200) return null;
    const p = n;
    n = [];
    for (let M = c; M < c + h; M++) for (const [w, v] of p) n.push([w + M * r, v]);
    i += c * r, u = i + h * r;
  }
  const l = Math.max(u - i, 0.02 / Math.max(t, 1e-6));
  return { from: i, to: i + l, stops: n.map(([c, h]) => [Math.min(1, Math.max(0, (c - i) / l)), h]) };
}
function xl(e, t, a, s) {
  if (t.kind === "linear") {
    let w = t.angle;
    if (t.corner) {
      const T = Math.atan2(s, a);
      w = { tr: T, br: Math.PI - T, bl: Math.PI + T, tl: -T }[t.corner] ?? T;
    }
    const v = Math.sin(w), y = Math.cos(w), g = Math.abs(a * v) + Math.abs(s * y), S = Hr(t.stops, g, t.repeating);
    if (!S) return;
    const k = (T) => a / 2 + v * g * (T - 0.5), f = (T) => s / 2 - y * g * (T - 0.5), b = e.createLinearGradient(k(S.from), f(S.from), k(S.to), f(S.to));
    for (const [T, d] of S.stops) b.addColorStop(T, d);
    e.fillStyle = b, e.fillRect(0, 0, a, s);
    return;
  }
  const [o, n] = kr(t.at, a, s), i = [Math.abs(o), Math.abs(a - o)], u = [Math.abs(n), Math.abs(s - n)], r = t.extent.startsWith("closest") ? Math.min : Math.max;
  let l = r(...i), c = r(...u);
  if (t.size.length ? (l = ns(t.size[0], a), c = t.size[1] ? ns(t.size[1], s) : l) : t.circle ? l = c = t.extent.endsWith("corner") ? Math.hypot(l, c) : r(l, c) : t.extent.endsWith("corner") && (l *= Math.SQRT2, c *= Math.SQRT2), l < 0.01 || c < 0.01) return;
  const h = Hr(t.stops, l, t.repeating, Math.hypot(Math.max(...i) / l, Math.max(...u) / c));
  if (!h) return;
  const p = Math.max(0, l * h.from), M = e.createRadialGradient(0, 0, p, 0, 0, Math.max(l * h.to, p + 1e-3));
  for (const [w, v] of h.stops) M.addColorStop(w, v);
  e.save(), e.translate(o, n), e.scale(1, c / l), e.fillStyle = M, e.fillRect(-o, -n * l / c, a, s * l / c), e.restore();
}
function nd(e, t, a, s, o) {
  const n = sd(t), i = Go(t.backgroundSize, ","), u = Go(t.backgroundPosition, ","), r = Go(t.backgroundRepeat, ",");
  for (let l = n.length - 1; l >= 0; l--) {
    const c = n[l];
    if (!c) continue;
    let h = null, p = a.w, M = a.h;
    if (c.kind === "url") {
      const F = vl(c.src);
      if (!Sr(F, o) || (h = ad(F, o), !h)) continue;
      p = F.naturalWidth, M = F.naturalHeight;
    }
    const w = i[l % i.length] ?? "auto";
    if (w === "cover" || w === "contain") {
      const F = (w === "cover" ? Math.max : Math.min)(a.w / p, a.h / M);
      p *= F, M *= F;
    } else {
      const [F = "auto", D = "auto"] = Go(w, " "), Y = p / M;
      F !== "auto" && (p = ns(F, a.w)), D !== "auto" && (M = ns(D, a.h)), h && F !== "auto" && D === "auto" && (M = p / Y), h && F === "auto" && D !== "auto" && (p = M * Y);
    }
    if (!(p >= 0.5 && M >= 0.5)) continue;
    const [v, y] = kr(u[l % u.length] ?? "0% 0%", a.w - p, a.h - M), g = r[l % r.length] ?? "repeat", [S, k = S] = g.split(" "), f = g !== "repeat-y" && S !== "no-repeat", b = g !== "repeat-x" && k !== "no-repeat", T = a.x + v, d = a.y + y, x = f ? Math.floor((s.x - T) / p) : 0, E = f ? Math.floor((s.x + s.w - T - 0.01) / p) : 0, A = b ? Math.floor((s.y - d) / M) : 0, I = b ? Math.floor((s.y + s.h - d - 0.01) / M) : 0;
    if (!((E - x + 1) * (I - A + 1) > 400))
      try {
        for (let F = A; F <= I; F++)
          for (let D = x; D <= E; D++)
            e.save(), e.translate(T + D * p, d + F * M), h ? e.drawImage(h, 0, 0, p, M) : xl(e, c, p, M), e.restore();
      } catch {
        e.restore();
      }
  }
}
function rd(e, t, a, s, o, n, i, u) {
  const r = t.textContent ?? "";
  let l = r.replace(/\s+/g, " ").trim();
  if (!l) return;
  u.selectNodeContents(t);
  const c = [...u.getClientRects()].filter((k) => k.width > 0.5);
  if (!c.some(i)) return;
  const h = a.textTransform;
  h === "uppercase" ? l = l.toLocaleUpperCase(n) : h === "lowercase" ? l = l.toLocaleLowerCase(n) : h === "capitalize" && (l = l.replace(/(^|\s)(\S)/g, (k, f, b) => f + b.toUpperCase()));
  const p = a.direction === "rtl";
  e.font = `${a.fontStyle} ${a.fontWeight} ${a.fontSize} ${a.fontFamily}`, "letterSpacing" in e && (e.letterSpacing = a.letterSpacing === "normal" ? "0px" : a.letterSpacing), e.direction = p ? "rtl" : "ltr", e.textAlign = "left", e.fillStyle = a.color, e.textBaseline = "alphabetic";
  const M = e.measureText("Hgİş"), w = M.fontBoundingBoxAscent, v = M.fontBoundingBoxDescent, y = e.measureText(" ").width, g = l.split(" ");
  let S = 0;
  c.forEach((k, f) => {
    let b = "";
    if (f === c.length - 1) b = g.slice(S).join(" ");
    else
      for (; S < g.length; ) {
        const x = b ? `${b} ${g[S]}` : g[S];
        if (b && e.measureText(x).width > k.width + 1) break;
        b = x, S++;
      }
    if (!b || !i(k)) return;
    const T = f === 0 && !p && /^\s/.test(r) && k.width - e.measureText(b).width > y * 0.5 ? y : 0, d = k.top - o + (k.height - (w + v)) / 2 + w;
    e.fillText(b, k.left - s + T, d);
  });
}
let Oo;
function id(e, t, a, s) {
  const o = e.getTransform(), n = o.a, i = o.d, u = Math.max(0, Math.floor(t.x * n + o.e)), r = Math.max(0, Math.floor(t.y * i + o.f)), l = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * n + o.e)) - u, c = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * i + o.f)) - r;
  if (l < 1 || c < 1) return;
  const h = Math.ceil(s * n * 3);
  Oo ??= document.createElement("canvas"), Oo.width = l + 2 * h, Oo.height = c + 2 * h;
  const p = Oo.getContext("2d");
  p && (p.imageSmoothingEnabled = !1, p.drawImage(e.canvas, u, r, l, c, h, h, l, c), p.drawImage(Oo, h, h, 1, c, 0, h, h, c), p.drawImage(Oo, h + l - 1, h, 1, c, h + l, h, h, c), p.drawImage(Oo, 0, h, l + 2 * h, 1, 0, 0, l + 2 * h, h), p.drawImage(Oo, 0, h + c - 1, l + 2 * h, 1, 0, h + c, l + 2 * h, h), e.save(), e.beginPath(), e.roundRect(t.x, t.y, t.w, t.h, a), e.clip(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1, e.clearRect(u, r, l, c), e.filter = `blur(${s * n}px)`, e.drawImage(Oo, u - h, r - h), e.restore());
}
function ld(e, t) {
  const a = e.maskImage || e.webkitMaskImage;
  if (!a || a === "none" || !a.includes("gradient(") || Go(a, ",").length !== 1) return null;
  const s = e.maskSize || "auto", o = e.maskPosition || "0% 0%";
  if (s !== "auto" && s !== "auto auto" || !/^(0%|0px) (0%|0px)$/.test(o)) return null;
  const i = /gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(a) ? t.w : t.h, u = a.replace(
    /clamp\(\s*([\d.]+)px\s*,\s*([\d.]+)%\s*,\s*([\d.]+)px\s*\)/g,
    (l, c, h, p) => `${Math.max(Number(c), Math.min(i * Number(h) / 100, Number(p)))}px`
  ).replace(
    /calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,
    (l, c, h, p) => `${i * Number(c) / 100 + (h === "-" ? -1 : 1) * Number(p)}px`
  );
  if (/\b(?:calc|clamp)\(/.test(u)) return null;
  const r = bl(u, e.color);
  return r && r.kind !== "url" ? r : null;
}
const cd = [];
let On = 0;
function ud(e, t, a, s) {
  const o = e.getTransform(), n = Math.max(0, Math.floor(t.x * o.a + o.e)), i = Math.max(0, Math.floor(t.y * o.d + o.f)), u = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * o.a + o.e)) - n, r = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * o.d + o.f)) - i;
  if (u < 1 || r < 1) return;
  const l = cd[On] ??= [document.createElement("canvas"), document.createElement("canvas")], c = l.map((M) => (M.width = u, M.height = r, M.getContext("2d"))), [h, p] = c;
  if (!h || !p) return void s();
  h.drawImage(e.canvas, n, i, u, r, 0, 0, u, r), e.save(), e.beginPath(), e.rect(t.x, t.y, t.w, t.h), e.clip(), On++;
  try {
    s();
  } finally {
    On--, e.restore();
  }
  p.drawImage(e.canvas, n, i, u, r, 0, 0, u, r);
  try {
    for (const [M, w] of [
      [h, "destination-out"],
      [p, "destination-in"]
    ])
      M.globalCompositeOperation = w, M.setTransform(o.a, 0, 0, o.d, o.e - n + t.x * o.a, o.f - i + t.y * o.d), xl(M, a, t.w, t.h), M.setTransform(1, 0, 0, 1, 0, 0), M.globalCompositeOperation = "source-over";
  } catch {
    return;
  }
  e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1, e.filter = "none", e.clearRect(n, i, u, r), e.drawImage(l[0], n, i), e.globalCompositeOperation = "lighter", e.drawImage(l[1], n, i), e.restore();
}
function dd(e, t) {
  const a = e.position !== "static", s = (a || t) && e.zIndex !== "auto" && parseInt(e.zIndex, 10) || 0;
  return s ? [s < 0 ? 0 : 3, s] : [a || e.opacity !== "1" || e.transform !== "none" || e.filter !== "none" || e.isolation === "isolate" || (e.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
function hd(e, t) {
  if (!e || e === "none") return null;
  const a = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);
  if (a) {
    const v = new Path2D();
    return v.addPath(new Path2D(a[1]), new DOMMatrix().translate(t.x, t.y)), v;
  }
  const s = /^inset\((.*)\)$/s.exec(e);
  if (!s) return null;
  const [o, n = ""] = s[1].split(/\s+round\s+/), i = (v, y) => v.endsWith("%") ? parseFloat(v) / 100 * y : parseFloat(v) || 0, u = o.trim().split(/\s+/), r = i(u[0], t.h), l = i(u[1] ?? u[0], t.w), c = i(u[2] ?? u[0], t.h), h = i(u[3] ?? u[1] ?? u[0], t.w), p = Math.max(0, t.w - h - l), M = Math.max(0, t.h - r - c), w = new Path2D();
  return w.roundRect(t.x + h, t.y + r, p, M, Math.min(n ? i(n.trim().split(/\s+/)[0], Math.min(p, M)) : 0, p / 2, M / 2)), w;
}
const fd = ["Top", "Right", "Bottom", "Left"], cs = (e, t) => [2 * e[0] - t[0], 2 * e[1] - t[1]], _r = (e) => e.width <= 0 || e.height <= 0 || e.width <= 1 && e.height <= 1;
let Dn;
function pd(e) {
  if (Dn?.of === e) return Dn.is;
  let t;
  try {
    t = Intl.getCanonicalLocales(e)[0];
  } catch {
  }
  return Dn = { of: e, is: t }, t;
}
function Bo(e, t, a) {
  const { origin: s, region: o, pinnedIn: n, skip: i, onStale: u, cacheKey: r = document.documentElement.className, found: l } = a, c = s.left, h = s.top, p = [], M = (f) => !o || f.right > o.left && f.left < o.right && f.bottom > o.top && f.top < o.bottom, w = (f, b) => f.hasAttribute("data-glass-snapshot-overflow") && b.overflow === "visible", v = pd(document.documentElement.lang), y = document.createRange(), g = (f, b, T = !1, d = getComputedStyle(f), x) => {
    if (i?.(f)) return;
    const E = d.display;
    if (E === "none" || d.visibility === "hidden") return;
    const A = b * Number(d.opacity);
    if (A < 0.01) return;
    const I = T || f === t ? "" : d.position;
    if (I === "fixed" || I === "sticky") {
      p.push({ element: f, opacity: b }), l?.pinned.push(f);
      return;
    }
    const F = () => {
      const _ = /flex|grid/.test(E), Q = [];
      if (d.contentVisibility === "hidden") return;
      const se = f instanceof HTMLDetailsElement && !f.open ? f.querySelector(":scope > summary") : void 0;
      for (const q of f.childNodes) {
        if (se !== void 0 && q !== se) continue;
        if (!(q instanceof Element)) {
          Q.push({ node: q, childStyle: null, layer: 1, z: 0 });
          continue;
        }
        const B = getComputedStyle(q);
        let ge;
        const fe = B.position;
        if (fe !== "fixed" && fe !== "sticky" && B.display !== "contents" && (ge = q.getBoundingClientRect(), (_r(ge) || !M(ge)) && !w(q, B)))
          continue;
        const [ne, ve] = dd(B, _);
        Q.push({ node: q, childStyle: B, layer: ne, z: ve, rect: ge });
      }
      Q.sort((q, B) => q.layer - B.layer || q.z - B.z);
      for (const { node: q, childStyle: B, rect: ge } of Q)
        B ? g(q, A, !1, B, ge) : q.nodeType === Node.TEXT_NODE && (e.globalAlpha = A, rd(e, q, d, c, h, v, M, y));
    };
    if (E === "contents") {
      F();
      return;
    }
    const D = x ?? f.getBoundingClientRect();
    if (_r(D) || !M(D)) {
      w(f, d) && F();
      return;
    }
    if (l) {
      if (T) l.touched = !0;
      else if (!l.loose) {
        const _ = f.style;
        l.loose = d.animationName !== "none" || d.backgroundImage !== "none" && d.backgroundAttachment.includes("fixed") || !!_ && !!(_.transform || _.translate || _.rotate || _.scale);
      }
    }
    const Y = { x: D.left - c, y: D.top - h, w: D.width, h: D.height }, oe = hd(d.clipPath, Y);
    oe && (e.save(), e.clip(oe));
    try {
      const _ = ld(d, Y);
      _ ? ud(e, Y, _, () => k(f, d, D, Y, A, F, E === "inline")) : k(f, d, D, Y, A, F, E === "inline");
    } finally {
      oe && e.restore();
    }
  }, S = (f, b, T) => {
    const d = f.backgroundClip !== "text", x = d ? f.backgroundColor : "";
    if (d && Ps(x) && (e.beginPath(), e.roundRect(b.x, b.y, b.w, b.h, T()), e.fillStyle = x, e.fill()), d && f.backgroundImage !== "none") {
      const E = { ...b };
      o && (E.x = Math.max(b.x, o.left - c), E.y = Math.max(b.y, o.top - h), E.w = Math.min(b.x + b.w, o.right - c) - E.x, E.h = Math.min(b.y + b.h, o.bottom - h) - E.y);
      const A = f.backgroundAttachment.includes("fixed") ? { x: -c, y: -h, w: innerWidth, h: innerHeight } : b;
      e.save(), e.beginPath(), e.roundRect(b.x, b.y, b.w, b.h, T()), e.clip(), nd(e, f, A, E, u), e.restore();
    }
    if (f.borderWidth !== "0px") {
      const E = fd.map((Q) => ({ width: parseFloat(f[`border${Q}Width`]) || 0, line: f[`border${Q}Style`], color: f[`border${Q}Color`] })), [A, I, F, D] = E.map((Q) => Q.width), Y = E.every((Q) => Q.width === A && Q.line === E[0].line && Q.color === E[0].color), oe = [[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, b.y + b.h], [b.x, b.y + b.h]], _ = [[b.x + D, b.y + A], [b.x + b.w - I, b.y + A], [b.x + b.w - I, b.y + b.h - F], [b.x + D, b.y + b.h - F]];
      E.forEach(({ width: Q, line: se, color: q }, B) => {
        if (!(!(Q > 0) || se === "none" || !Ps(q) || Y && B > 0)) {
          if (e.save(), e.beginPath(), Y) e.roundRect(b.x + Q / 2, b.y + Q / 2, b.w - Q, b.h - Q, ed(T(), Q / 2));
          else {
            const [ge, fe, ne, ve] = [oe[B], oe[(B + 1) % 4], _[(B + 1) % 4], _[B]];
            ml(T()) && (e.roundRect(b.x, b.y, b.w, b.h, T()), e.clip(), e.beginPath());
            for (const [Ie, Xe] of [cs(ge, ve), cs(fe, ne), cs(ne, fe), cs(ve, ge)]) e.lineTo(Ie, Xe);
            e.clip(), e.beginPath();
            const ft = [(ge[0] + ve[0]) / 2, (ge[1] + ve[1]) / 2], Ee = [(fe[0] + ne[0]) / 2, (fe[1] + ne[1]) / 2];
            e.moveTo(...cs(ft, Ee)), e.lineTo(...cs(Ee, ft));
          }
          e.lineWidth = Q, e.strokeStyle = q, e.setLineDash(se === "dashed" ? [4, 3] : []), e.stroke(), e.restore();
        }
      });
    }
  }, k = (f, b, T, d, x, E, A) => {
    let I;
    const F = () => I ??= zr(b, T.width, T.height), D = /blur\(([\d.]+)px\)/.exec(b.backdropFilter);
    D && id(e, d, F(), Number(D[1])), e.globalAlpha = x;
    const Y = A ? f.getClientRects() : void 0;
    if (Y && Y.length > 1) {
      const _ = (b.boxDecorationBreak || b.getPropertyValue("-webkit-box-decoration-break")) === "clone", Q = b.direction === "rtl";
      let se = 0;
      for (const B of Y) se += B.width;
      let q = 0;
      for (const B of Y) {
        const ge = { x: B.left - c, y: B.top - h, w: B.width, h: B.height };
        e.save(), e.beginPath(), e.rect(ge.x, ge.y, ge.w, ge.h), e.clip(), _ || (ge.x -= Q ? se - q - B.width : q, ge.w = se), q += B.width;
        let fe;
        S(b, ge, () => fe ??= zr(b, ge.w, ge.h)), e.restore();
      }
    } else S(b, d, F);
    if (f instanceof SVGSVGElement) {
      od(e, f, b.color, d, u, r);
      return;
    }
    if (f instanceof HTMLCanvasElement) {
      f.width && f.height && vs(f) && e.drawImage(f, d.x, d.y, d.w, d.h);
      return;
    }
    if (f instanceof HTMLImageElement) {
      const _ = f.currentSrc || f.src;
      if (!_) return;
      const Q = f.complete && f.naturalWidth && vs(f, _) ? f : vl(_);
      Sr(Q, u) && vs(Q, _) && Nr(e, Q, Q.naturalWidth, Q.naturalHeight, d, F(), b);
      return;
    }
    if (f instanceof HTMLVideoElement) {
      f.readyState >= 2 && f.videoWidth && vs(f, f.currentSrc) && Nr(e, f, f.videoWidth, f.videoHeight, d, F(), b);
      return;
    }
    const oe = f !== t && b.overflow !== "visible" && f !== document.body && f !== document.documentElement;
    oe && (e.save(), e.beginPath(), e.roundRect(d.x, d.y, d.w, d.h, F()), e.clip()), E(), oe && e.restore();
  };
  g(t, 1);
  for (let f = 0; f < p.length; f++) {
    if (n) {
      const b = p[f].element.getBoundingClientRect();
      if (!(b.right > n.left && b.left < n.right && b.bottom > n.top && b.top < n.bottom)) continue;
    }
    g(p[f].element, p[f].opacity, !0);
  }
  e.globalAlpha = 1;
}
function Xs(e, t, a, s, o) {
  Bo(e, t, {
    ...o,
    origin: a,
    region: { left: a.left - s, top: a.top - s, right: a.left + a.width + s, bottom: a.top + a.height + s }
  });
}
function xt(e, t, { omega: a, zeta: s }, o) {
  const n = e.x - t;
  if (s > 0.9995) {
    const r = e.v + a * n, l = Math.exp(-a * o);
    e.x = t + (n + r * o) * l, e.v = (e.v - a * r * o) * l;
  } else {
    const r = a * Math.sqrt(1 - s * s), l = (e.v + s * a * n) / r, c = Math.exp(-s * a * o), h = Math.cos(r * o), p = Math.sin(r * o), M = (n * h + l * p) * c;
    e.x = t + M, e.v = c * r * (l * h - n * p) - s * a * M;
  }
  const i = Math.max(1, Math.abs(t)), u = Math.abs(e.x - t) < 5e-4 * i && Math.abs(e.v) < 5e-3 * i;
  return u && (e.x = t, e.v = 0), !u;
}
const bs = {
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
}, gn = { ...bs, reach: 0.7, spread: 0.7, riseSpeed: 24, coverUntil: 0.5 }, md = { hold: 0.05, riseSpeed: 90, fadeSpeed: 11, spreadSpeed: 10 }, lr = { ...bs, stack: 3.5, hold: 0.5 }, gd = { ...gn, stack: lr.stack, hold: lr.hold }, Lo = {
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
}, va = {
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
}, Ko = {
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
function wl(e) {
  return Math.min(Math.max(Ko.reach * e, Ko.reachMin), Math.max(Ko.reachMin, Ko.reachMax));
}
const Fo = {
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
}, xs = /* @__PURE__ */ new WeakSet(), Ts = {
  /** The stretch (Select, Dropdown Menu): 2.12 × as fast opening (in place by 250 ms), 1.12 × closing (gone by 200 ms). */
  stretch: { open: 2.12, close: 1.12 },
  /** The morph (Popover, Dropdown Menu `over`): the way down included, in place by 250 ms; back in by 200 ms. */
  morph: { open: 3.4, close: 2.08 },
  /** The growing menu (Menu): MENU.open and MENU.close in place of Glass HQ's 0.42 and 0.32. */
  menu: { open: 0.4, close: 0.27 }
};
let Tr = "default";
const cr = /* @__PURE__ */ new Set(), bv = () => Tr;
function xv(e) {
  Tr = e, typeof document < "u" && (e === "quick" ? document.documentElement.dataset.glassTempo = "quick" : delete document.documentElement.dataset.glassTempo), cr.forEach((t) => t());
}
function vd(e) {
  return cr.add(e), () => {
    cr.delete(e);
  };
}
const Er = (e) => e ?? Tr, yl = `[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;
function vn(e, t, a = 0.55) {
  return t > 0 ? Math.sign(e) * t * (1 - 1 / (Math.abs(e) * a / t + 1)) : 0;
}
const bd = {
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
}, qt = {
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
}, Pe = (e, t, a) => e + (t - e) * a, Z = (e, t = 0, a = 1) => Math.max(t, Math.min(a, e)), gt = (e, t, a) => {
  const s = Z((a - e) / (t - e));
  return s * s * (3 - 2 * s);
}, Vo = (e, t, a) => [Pe(e[0], t[0], a), Pe(e[1], t[1], a), Pe(e[2], t[2], a)], ws = (e) => `rgb(${Math.round(e[0] * 255)} ${Math.round(e[1] * 255)} ${Math.round(e[2] * 255)})`, xd = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function Qo(e) {
  for (let t = e; t; t = t.parentElement) {
    const a = getComputedStyle(t).backgroundColor;
    if (xd(a)) return a;
  }
  return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
}
const As = 120, qr = ["uDrops[0]", "uDrops[1]", "uDrops[2]", "uDrops[3]"], wd = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`, yd = `#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`, Md = `#version 300 es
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
function kd() {
  const e = document.createElement("canvas"), t = e.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1, depth: !1, stencil: !1 });
  if (!t) return null;
  const a = (m, R) => {
    const z = t.createShader(m);
    return z ? (t.shaderSource(z, R), t.compileShader(z), z) : null;
  }, s = a(t.VERTEX_SHADER, wd), o = a(t.FRAGMENT_SHADER, Md), n = t.createProgram();
  if (!s || !o || !n) return null;
  if (t.attachShader(n, s), t.attachShader(n, o), t.linkProgram(n), !t.getProgramParameter(n, t.LINK_STATUS)) {
    for (const m of [s, o]) t.getShaderParameter(m, t.COMPILE_STATUS) || console.warn("[liquid-glass] shader failed to compile", t.getShaderInfoLog(m));
    return null;
  }
  t.useProgram(n), t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), t.STATIC_DRAW);
  const i = t.getAttribLocation(n, "a");
  t.enableVertexAttribArray(i), t.vertexAttribPointer(i, 2, t.FLOAT, !1, 0, 0);
  const u = () => {
    const m = document.createElement("canvas");
    return { canvas: m, ctx: m.getContext("2d") };
  }, r = (m) => {
    t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, m ? t.LINEAR_MIPMAP_LINEAR : t.LINEAR);
  }, l = (m) => {
    const R = t.createTexture();
    return t.bindTexture(t.TEXTURE_2D, R), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, 1, 1, 0, t.RGBA, t.UNSIGNED_BYTE, new Uint8Array(4)), r(m), m && t.generateMipmap(t.TEXTURE_2D), R;
  }, c = u(), h = (m, R, z, G) => m.tex && m.w === R && m.h === z ? (t.bindTexture(t.TEXTURE_2D, m.tex), !1) : (m.tex && t.deleteTexture(m.tex), m.tex = t.createTexture(), t.bindTexture(t.TEXTURE_2D, m.tex), r(G), t.texStorage2D(t.TEXTURE_2D, G ? Math.floor(Math.log2(Math.max(R, z))) + 1 : 1, t.RGBA8, R, z), m.w = R, m.h = z, !0), p = (m, R, z, G) => {
    const K = R.width, O = R.height;
    if (h(m, K, O, z) && (G = null), G && c.ctx) {
      const C = Math.min(K, Math.max(c.canvas.width, G.w)), P = Math.min(O, Math.max(c.canvas.height, G.h));
      (c.canvas.width !== C || c.canvas.height !== P) && (c.canvas.width = C, c.canvas.height = P), G = { x: Math.min(G.x, K - C), y: Math.min(G.y, O - P), w: C, h: P };
      const H = c.ctx;
      H.globalCompositeOperation = "copy", H.imageSmoothingEnabled = !1, H.drawImage(R, G.x, G.y, G.w, G.h, 0, 0, G.w, G.h), t.texSubImage2D(t.TEXTURE_2D, 0, G.x, O - G.y - G.h, t.RGBA, t.UNSIGNED_BYTE, c.canvas);
    } else
      G = null, t.texSubImage2D(t.TEXTURE_2D, 0, 0, 0, t.RGBA, t.UNSIGNED_BYTE, R);
    return z && t.generateMipmap(t.TEXTURE_2D), G ?? null;
  }, M = u(), w = u();
  if (!M.ctx || !w.ctx) return null;
  const v = 12, y = /* @__PURE__ */ new Map();
  let g = 0;
  const S = (m, R) => {
    const z = u();
    return z.canvas.width = m, z.canvas.height = R, z;
  }, k = (m, R, z, G) => {
    const K = `${m}x${R}|${z}x${G}`;
    let O = y.get(K);
    if (!O) {
      if (y.size >= v) {
        let C = "", P = 1 / 0;
        for (const [te, xe] of y) xe.used < P && ([C, P] = [te, xe.used]);
        const H = y.get(C);
        for (const te of H ? [H.back, H.front] : []) te && (te.canvas.width = te.canvas.height = 0);
        y.delete(C);
      }
      y.set(K, O = { back: S(m, R), front: null, used: 0 });
    }
    return z && !O.front && (O.front = S(z, G)), O.used = ++g, O;
  }, f = { most: 2 }, b = (m, R) => {
    const z = m.refraction;
    if (!z || m.blob?.material || Z(z.blurMix ?? 1) < 1) return 0;
    const G = Math.max(0, z.blur ?? 0) * Math.min(1, Math.max(0.05, m.tune?.frostEdge ?? 1)) * R;
    return G > 0 ? Z(Math.floor(Math.log2(G * 0.8) - 0.5), 0, f.most) : 0;
  }, T = /* @__PURE__ */ new Map(), d = u();
  if (!d.ctx) return null;
  const x = [], E = /* @__PURE__ */ new Map(), A = 0.5, I = /* @__PURE__ */ new Set(), F = 0.25, D = 2, Y = document.createElement("canvas"), oe = Y.getContext("2d", { willReadFrequently: !0 }), _ = (m) => {
    if (!oe) return null;
    const R = Math.max(1, Math.round(m.width * F)), z = Math.max(1, Math.round(m.height * F));
    return (Y.width < R || Y.height < z) && (Y.width = Math.max(Y.width, R), Y.height = Math.max(Y.height, z)), oe.globalCompositeOperation = "copy", oe.imageSmoothingQuality = "high", oe.drawImage(m, 0, 0, m.width, m.height, 0, 0, R, z), oe.getImageData(0, 0, R, z).data;
  }, Q = (m, R) => {
    if (m.length !== R.length) return !0;
    for (let z = 0; z < m.length; z++) if (Math.abs(m[z] - R[z]) > D) return !0;
    return !1;
  };
  let se;
  const q = () => {
    if (se !== void 0) return se;
    se = null;
    const m = a(t.FRAGMENT_SHADER, yd), R = t.createProgram(), z = t.createFramebuffer();
    return !m || !R || !z || (t.attachShader(R, s), t.attachShader(R, m), t.bindAttribLocation(R, i, "a"), t.linkProgram(R), !t.getProgramParameter(R, t.LINK_STATUS)) ? null : (t.useProgram(R), t.uniform1i(t.getUniformLocation(R, "uWas"), 4), t.uniform1i(t.getUniformLocation(R, "uNext"), 5), t.useProgram(n), se = { program: R, at: t.getUniformLocation(R, "uMix"), fbo: z, sure: !1 });
  }, B = (m) => {
    [m.pic, m.next] = [m.next, m.pic], m.since = 0;
  }, ge = (m, R, z, G) => {
    const K = q();
    if (!K) return B(m);
    if (t.activeTexture(t.TEXTURE4), t.bindTexture(t.TEXTURE_2D, m.was.tex), t.activeTexture(t.TEXTURE5), t.bindTexture(t.TEXTURE_2D, m.next.tex), t.activeTexture(t.TEXTURE2), h(m.pic, m.w, m.h, !0), t.bindFramebuffer(t.FRAMEBUFFER, K.fbo), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, m.pic.tex, 0), !K.sure && (K.sure = !0, t.checkFramebufferStatus(t.FRAMEBUFFER) !== t.FRAMEBUFFER_COMPLETE))
      return t.bindFramebuffer(t.FRAMEBUFFER, null), se = null, B(m);
    t.viewport(0, 0, m.w, m.h), t.useProgram(K.program), t.uniform4f(K.at, m.dx, m.dy, R, 0), t.drawArrays(t.TRIANGLES, 0, 3), t.bindFramebuffer(t.FRAMEBUFFER, null), t.useProgram(n), t.viewport(0, 0, z, G), t.generateMipmap(t.TEXTURE_2D);
  }, fe = 400, ne = 2e3;
  let ve = !1, ft = !1;
  const Ee = { back: l(!0), front: l(!1) };
  t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, Ee.front), t.activeTexture(t.TEXTURE0);
  const Ie = 120, Xe = { reach: 48, after: 600 };
  t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, !0), t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), t.uniform1i(t.getUniformLocation(n, "uBack"), 0), t.uniform1i(t.getUniformLocation(n, "uFront"), 1), t.uniform1i(t.getUniformLocation(n, "uAround"), 2);
  const et = { area: 15e4, sigma: 5, texel: 2.5, most: 3 };
  t.uniform1i(t.getUniformLocation(n, "uFrostPic"), 3);
  const st = t.getUniformLocation(n, "uFrostPass");
  let Gt = 0;
  const Me = { tex: null, fbo: null, w: 0, h: 0, broken: !1 }, at = (m, R) => {
    if (Me.broken) return !1;
    if (Me.tex && Me.w >= m && Me.h >= R) return !0;
    const z = Math.max(Me.w, m), G = Math.max(Me.h, R);
    return Me.tex && t.deleteTexture(Me.tex), Me.tex = t.createTexture(), t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, Me.tex), r(!1), t.texStorage2D(t.TEXTURE_2D, 1, t.RGBA8, z, G), Me.fbo ??= t.createFramebuffer(), t.bindFramebuffer(t.FRAMEBUFFER, Me.fbo), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, Me.tex, 0), Me.broken = t.checkFramebufferStatus(t.FRAMEBUFFER) !== t.FRAMEBUFFER_COMPLETE, t.bindFramebuffer(t.FRAMEBUFFER, null), Me.w = z, Me.h = G, !Me.broken;
  }, Ce = /* @__PURE__ */ new Map(), qe = (m) => (Ce.has(m) || Ce.set(m, t.getUniformLocation(n, m)), Ce.get(m) ?? null), Ct = [], tt = [], pe = [], $ = (m, R, z, G, K) => {
    tt.push(m), pe.push(z === void 0 ? 1 : G === void 0 ? 2 : K === void 0 ? 3 : 4), Ct.push(R, z ?? 0, G ?? 0, K ?? 0);
  }, ce = /* @__PURE__ */ new Map(), He = () => {
    for (let m = 0; m < tt.length; m++) {
      const R = m * 4, z = Ct[R], G = Ct[R + 1], K = Ct[R + 2], O = Ct[R + 3];
      let C = ce.get(tt[m]);
      if (C && C[0] === z && C[1] === G && C[2] === K && C[3] === O) continue;
      C ? [C[0], C[1], C[2], C[3]] = [z, G, K, O] : ce.set(tt[m], C = [z, G, K, O]);
      const P = qe(tt[m]);
      pe[m] === 1 ? t.uniform1f(P, z) : pe[m] === 2 ? t.uniform2f(P, z, G) : pe[m] === 3 ? t.uniform3f(P, z, G, K) : t.uniform4f(P, z, G, K, O);
    }
  }, pt = /* @__PURE__ */ new WeakMap(), U = /* @__PURE__ */ new Set(), Ve = window.matchMedia("(prefers-reduced-motion: reduce)");
  let yt = !1;
  const ct = document.createElement("canvas");
  ct.width = ct.height = 1;
  const ra = ct.getContext("2d", { willReadFrequently: !0 }), oa = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, Et = /* @__PURE__ */ new Map(), nt = (m) => {
    if (!ra) return [1, 1, 1, 1];
    const R = oa.test(m) && !/currentcolor/i.test(m), z = R ? Et.get(m) : void 0;
    if (z) return [z[0], z[1], z[2], z[3]];
    const G = document.createElement("span");
    G.style.color = m, document.body.appendChild(G);
    const K = getComputedStyle(G).color;
    G.remove(), ra.clearRect(0, 0, 1, 1), ra.fillStyle = K, ra.fillRect(0, 0, 1, 1);
    const [O, C, P, H] = ra.getImageData(0, 0, 1, 1).data;
    return R && (Et.size > 400 && Et.clear(), Et.set(m, [O / 255, C / 255, P / 255, H / 255])), [O / 255, C / 255, P / 255, H / 255];
  }, ot = { x: 0, y: 0, active: !1, moved: !1, mix: 0 }, dt = { x: 0, y: 0, over: null, id: -1 }, Wt = /* @__PURE__ */ new Map();
  let Rt = !1;
  const vt = (m) => m.canvas.parentElement, jt = (m) => !!m.blob && Math.abs(dt.x - (m.sx - m.bodyX + m.blob.x)) <= m.blob.hx && Math.abs(dt.y - (m.sy + m.blob.y)) <= m.blob.hy, ua = (m, R) => {
    if ((Math.abs(dt.x - R.sx) > R.hx || Math.abs(dt.y - R.sy) > R.hy) && !jt(R)) return !1;
    if (R.free) return !0;
    const z = vt(m);
    return !!z && dt.over instanceof Node && z.contains(dt.over) && !z.matches(':disabled, [data-disabled], [aria-disabled="true"]');
  }, ha = (m) => {
    const R = vt(m);
    for (const [z, G] of Wt) {
      const K = vt(z);
      if (z !== m && !G.free && z.visible && R && K && K !== R && R.contains(K) && ua(z, G)) return !1;
    }
    return !0;
  }, rt = (m, R, z) => {
    const G = Wt.get(m);
    if (!G) return !1;
    const K = G.press || G.key, O = K ? Lo.press : 0;
    if (z) {
      const C = G.glow.x !== O;
      return G.glow.x = O, G.glow.v = 0, C;
    }
    return xt(G.glow, O, K ? { omega: 2 * Math.PI / Math.max(Lo.rise, 0.01), zeta: Z(1 - Lo.riseBounce, 0.05, 1) } : { omega: 2 * Math.PI / Math.max(Lo.fade, 0.01), zeta: 1 }, R);
  }, kt = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", ut = /* @__PURE__ */ new Map(), le = (m, R = !1) => {
    if (R) return { ...le(m), ...md };
    if (m <= 0) return bs;
    if (m >= 1) return gn;
    const z = { ...bs };
    for (const G of Object.keys(z)) z[G] = Pe(bs[G], gn[G], m);
    return z;
  }, J = (m, R, z, G, K, O = !1, C = !1) => {
    const P = vt(m);
    if (!P) return null;
    let H = ut.get(m);
    H || ut.set(m, H = { glow: { x: 0, v: 0 }, spread: { x: 0, v: 0 }, x: 0, y: 0, hold: 0, level: 0, small: 0, height: 0, by: -1, key: !1, choice: !1, halo: !1, brief: !1 });
    const te = P.getBoundingClientRect();
    H.glow.x < 0.08 && (H.spread.x = H.spread.v = 0), H.x = R === void 0 ? 0 : Z(R - (te.left + te.width / 2), -te.width / 2, te.width / 2), H.y = z === void 0 ? 0 : Z(z - (te.top + te.height / 2), -te.height / 2, te.height / 2), H.choice = !!G, H.halo = O, H.brief = C, H.height = (G ?? K ?? P).offsetHeight, H.small = G ? 0 : 1 - gt(2, 2.4, (K ?? P).offsetWidth / Math.max(H.height, 1));
    const xe = le(H.small, H.brief);
    return H.level = Math.min(Math.max(H.glow.x, 0) + (G ? xe.select : 1), xe.stack), H.hold = xe.hold, $e(), H;
  }, ee = (m, R, z) => {
    const G = ut.get(m);
    if (!G) return !1;
    if (z) {
      const te = G.glow.x !== 0;
      return G.glow.x = G.glow.v = G.spread.x = G.spread.v = G.hold = 0, te;
    }
    const K = G.by !== -1 || G.key || G.hold > 0, O = G.hold > 0;
    G.hold = Math.max(0, G.hold - R);
    const C = le(G.small, G.brief), P = xt(G.glow, K ? G.level : 0, { omega: K ? C.riseSpeed : C.fadeSpeed, zeta: 1 }, R), H = xt(G.spread, K || G.glow.x > 4e-3 ? 1 : 0, { omega: C.spreadSpeed, zeta: 1 }, R);
    return O || P || H && G.glow.x > 4e-3;
  }, ie = (m) => {
    const R = ut.get(m);
    if (!R || R.glow.x <= 4e-3) return;
    const z = le(R.small, R.brief), G = Math.max(0.5, m.grow ?? 1), K = Z(R.spread.x), O = R.choice ? z.selectReach + z.selectSpread * K : z.reach + z.spread * K;
    return { x: R.x / G, y: R.y / G, r: R.height * O, amount: Math.max(0, R.glow.x) * z.amount, blob: 1, halo: R.halo ? { around: "body", amount: z.halo } : void 0 };
  }, we = /* @__PURE__ */ new Map(), Ne = (m) => {
    let R = we.get(m);
    return R || we.set(m, R = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, by: null, driftX: 0, driftY: 0, own: null, moved: "", scaled: "" }), R;
  }, Ke = (m, R) => {
    const z = m.getBoundingClientRect();
    return { x: z.left + z.width / 2 - R.x.x, y: z.top + z.height / 2 - R.y.x };
  }, Ue = (m, R) => {
    R.by = null, m.held = !1;
  }, $t = (m, R, z) => {
    const G = we.get(m);
    if (!G && m.grow === void 0) return !1;
    const K = vt(m);
    if (!K) return !1;
    const O = G ?? Ne(m);
    O.by && m.pull !== !0 && Ue(m, O);
    let C = 1, P = 1, H = !1;
    if (z)
      O.x.x = O.x.v = O.y.x = O.y.v = O.driftX = O.driftY = 0;
    else if (O.by || O.x.x !== 0 || O.y.x !== 0 || O.x.v !== 0 || O.y.v !== 0 || O.driftX !== 0 || O.driftY !== 0) {
      const mt = Math.max(K.offsetWidth, 1), bt = Math.max(K.offsetHeight, 1), Ze = Math.max(mt, bt), It = Ze <= Ua.smallUntil;
      let Qe = 0, na = 0;
      const Xt = O.by;
      if (Xt) {
        const Dt = Ke(K, O), Ma = It ? Xt.nowX - Xt.x - (Dt.x - Xt.cx) : Xt.nowX - Z(Xt.nowX, Dt.x - mt / 2, Dt.x + mt / 2), Mt = It ? Xt.nowY - Xt.y - (Dt.y - Xt.cy) : Xt.nowY - Z(Xt.nowY, Dt.y - bt / 2, Dt.y + bt / 2), Oa = It ? Ua.smallReach + Ua.smallReachPerPx * Ze : Math.min(Ua.reachMax, Ua.reach + Ua.reachPerPx * Ze);
        Qe = vn(Ma, Oa, Ua.resistance), na = vn(Mt, Oa, Ua.resistance), R > 0 && (O.driftX += ((Dt.x - Xt.lastX) / R - O.driftX) * Math.min(1, R * Ua.driftIn), O.driftY += ((Dt.y - Xt.lastY) / R - O.driftY) * Math.min(1, R * Ua.driftIn)), Xt.lastX = Dt.x, Xt.lastY = Dt.y;
      } else
        O.driftX = Math.abs(O.driftX) < 1 ? 0 : O.driftX * Math.exp(-R * Ua.driftOut), O.driftY = Math.abs(O.driftY) < 1 ? 0 : O.driftY * Math.exp(-R * Ua.driftOut);
      const ya = Xt ? { omega: 2 * Math.PI / (Ua.follow + Ua.followPerPx * Xt.size), zeta: 1 } : { omega: 2 * Math.PI / Ua.release, zeta: 1 - Ua.releaseBounce }, Fa = xt(O.x, Qe, ya, R), Ot = xt(O.y, na, ya, R), ia = It ? Ua.smallStretchMax : Ua.stretchMax, aa = (Dt, Ma, Mt) => Math.min(ia, Ua.stretch * Math.abs(Dt.x) / Ma + Ua.stretchPerSpeed * Math.abs(Dt.v) + Ua.stretchPerDrift * Math.abs(Mt)), ma = aa(O.x, mt, O.driftX), Zt = aa(O.y, bt, O.driftY);
      C = (1 + ma) / Math.sqrt(1 + Zt), P = (1 + Zt) / Math.sqrt(1 + ma), H = !!Xt || Fa || Ot || O.driftX !== 0 || O.driftY !== 0;
    }
    const te = Math.abs(O.x.x) > 0.01 || Math.abs(O.y.x) > 0.01, xe = `${O.x.x.toFixed(3)}px`, ue = `${O.y.x.toFixed(3)}px`, j = te ? O.own ? `calc(${O.own[0]} + ${xe}) calc(${O.own[1] ?? "0px"} + ${ue})` : `${xe} ${ue}` : "", de = m.grow ?? 1, Le = Math.abs(C - 1) < 1e-4 && Math.abs(P - 1) < 1e-4, Be = Le ? de === 1 ? "" : de.toFixed(4) : `${(de * C).toFixed(5)} ${(de * P).toFixed(5)}`;
    (j !== O.moved || Be !== O.scaled) && (H = !0), j !== O.moved && (K.style.translate = O.moved = j), Be !== O.scaled && (K.style.scale = O.scaled = Be);
    const wt = m.pulled ?? (m.pulled = { x: 0, y: 0, sx: 1, sy: 1 });
    return wt.x = te ? O.x.x : 0, wt.y = te ? O.y.x : 0, wt.sx = Le ? 1 : C, wt.sy = Le ? 1 : P, H;
  }, Yt = (m) => {
    const R = ot.x - m.screenX, z = ot.y - m.screenY, G = Math.hypot(R, z), K = m.cursorLight ? ot.mix : 0;
    return { aim: K > 0 && G > 0.5 ? Math.round(Math.atan2(z, R) * (360 / Math.PI)) * Math.PI / 360 : -Math.PI / 2, mix: K };
  }, Aa = (m, R) => {
    const z = R.pointerLight !== !1 ? Z(m.glow.x) : 0;
    if (z <= 0) return null;
    const G = 0.2126 * R.surface[0] + 0.7152 * R.surface[1] + 0.0722 * R.surface[2], K = m.onBlob && m.blob ? Math.max(m.blob.hx, m.blob.hy) : Math.max(R.hx, R.hy), O = Z(Lo.size * 2 * K, Lo.sizeMin, Math.max(Lo.sizeMin, Lo.sizeMax));
    return [m.x, m.y, O, z * Z(Pe(Lo.strengthDark, Lo.strength, gt(0.25, 0.6, G)))];
  }, ba = 4, xa = Array.from(
    { length: ba },
    (m, R) => ["uNear", "uNearShape", "uNearTint", "uNearLine", "uNearLook", "uNearShade", "uNearMirror", "uNearGlow", "uNearLight"].map((z) => `${z}[${R}]`)
  ), wa = Array.from({ length: ba }, (m, R) => `uNearPair[${R}]`), Ea = xa[0].length * 4 + 2, fa = (m) => m.refraction ? m.strength * Math.max(0, m.tune?.mirror ?? 1) * Z((1 - m.refraction.frost) / 0.4) : 0, Ga = (m) => {
    const R = m.reflection ? Z(m.reflection.height * ea.reach, ea.reachMin, Math.max(ea.reachMin, ea.reachMax)) : 0;
    return { deep: Math.max(0.01, ea.depth) * Math.max(1, Math.min(m.hx, m.hy, R || 1 / 0)), reach: fa(m) > 0 && m.reflection ? R : 0, soft: Math.max(0, ea.soft) * R };
  }, La = /* @__PURE__ */ new Map();
  let _a = /* @__PURE__ */ new Set(), za = !1;
  const Ka = (m, R) => {
    const z = vt(m);
    if (!z || !R || R.width < 2 || R.height < 2) return null;
    const G = R.scale && R.scale > 0 ? R.scale : 1, K = Math.max(0, Math.min(R.radius, R.hx - 0.5, R.hy - 0.5)), O = R.refraction ? (R.band ?? 0) * R.unit : 0;
    return {
      v: m,
      m: R,
      host: z,
      g: G,
      sx: R.screenX,
      sy: R.screenY,
      x: R.screenX + R.bodyX * G,
      y: R.screenY,
      hx: Math.max(R.hx, 0.5 * R.unit) * G,
      hy: Math.max(R.hy, 0.5 * R.unit) * G,
      r: K * G,
      fr: Math.min(Math.max(K, O), Math.max(0, Math.min(R.hx, R.hy) - 0.5)) * G,
      rest: As * R.unit * G,
      du: R.unit * G
    };
  }, lo = (m) => Number.parseInt(getComputedStyle(m).zIndex) || 0, X = (m, R, z, G, K) => {
    const O = 1 / m.du, C = R.m, P = C.refraction, H = C.border ? Math.max(0, C.borderWidth ?? 1) : 0, te = C.border ?? C.color;
    K.push((R.x - m.sx) * O, (R.y - m.sy) * O, R.hx * O, R.hy * O), K.push(R.r * O, R.fr * O, Math.max(z * O, 1e-3), Math.max(C.bevel, 2) * R.du * O), K.push(C.color[0], C.color[1], C.color[2], P ? Z(P.frost) : 0), K.push(te[0], te[1], te[2], H > 0 ? Z(C.borderAlpha ?? 1) : 0), K.push((P?.refract ?? 0) * R.du * O, P ? 1 : 0, H * R.g * O, Yt(C).aim), K.push(C.shadow * C.strength, C.shadowSoftness * R.du * O, C.shadowOffset * R.du * O, R.du * O);
    const xe = Ga(C), ue = fa(m.m);
    K.push(xe.deep * R.g * O, xe.reach * R.g * O, xe.soft * R.g * O, ue > 0 ? fa(C) / ue : 0);
    const j = C.glow ?? ie(R.v);
    j ? K.push((R.sx + j.x * R.g - m.sx) * O, (R.sy + j.y * R.g - m.sy) * O, j.r * R.g * O, Math.max(0, j.amount)) : K.push(0, 0, 1, 0);
    const de = Wt.get(R.v), Le = de ? Aa(de, C) : null;
    Le ? K.push((R.sx + Le[0] * R.g - m.sx) * O, (R.sy + Le[1] * R.g - m.sy) * O, Le[2] * R.g * O, Le[3]) : K.push(0, 0, 1, 0);
    const [Be, wt] = [lo(m.host), lo(R.host)];
    K.push((Be !== wt ? wt > Be : m.host.compareDocumentPosition(R.host) & Node.DOCUMENT_POSITION_FOLLOWING) ? 1 : 0, G);
  }, re = (m) => {
    const R = [], z = /* @__PURE__ */ new Set();
    for (const C of U) {
      if (C.button !== !0 || !C.visible) continue;
      z.add(C);
      let P = m.get(C);
      P === void 0 && m.set(C, P = C.lens(!1));
      const H = Ka(C, P);
      H && R.push(H);
    }
    _a = z;
    const G = /* @__PURE__ */ new Set(), K = /* @__PURE__ */ new Set(), O = /* @__PURE__ */ new Set();
    for (const C of R) {
      const P = [];
      for (const j of R) {
        if (j === C || C.host.contains(j.host) || j.host.contains(C.host)) continue;
        const de = wl(Math.min(C.rest, j.rest));
        if (de <= 0) continue;
        const Le = Math.max(Math.abs(j.x - C.x) - C.hx - j.hx, Math.abs(j.y - C.y) - C.hy - j.hy), Be = de * (1 - gt(0.5, 1, Le / de));
        Be > 0.05 && P.push({ b: j, gap: Le, k: Be, join: (1 - gt(de / 4, de / 2, Le)) * Z(Ko.light) });
      }
      P.sort((j, de) => j.gap - de.gap);
      const H = [], te = [];
      for (const { b: j, k: de, join: Le } of P.slice(0, ba))
        X(C, j, de, Le, H), te.push(j.host);
      const xe = La.get(C.v);
      ((xe?.length ?? 0) !== H.length || H.some((j, de) => j !== xe[de])) && G.add(C.v), H.length ? (La.set(C.v, H), O.add(C.v)) : La.delete(C.v);
      const ue = C.v.near ?? [];
      (ue.length !== te.length || te.some((j) => !ue.includes(j))) && (C.v.near = te.length ? te : void 0, K.add(C.v));
    }
    for (const C of [...La.keys()])
      O.has(C) || (La.delete(C), G.add(C));
    return { changed: G, regrouped: K };
  }, ae = { grain: 32, most: 0.85 }, De = (m, R, z, G, K, O) => {
    const C = R.refraction;
    if (!C?.part || O || (C.blur ?? 0) > 0 || (C.radial ?? 0) > 0 || C.bezel && C.bezel.depth > 0 || C.magnify <= -1 || R.blob || R.droplet && R.droplet.r > 0 || R.droplets?.length || m.button === !0 && Ko.on && La.get(m)?.length) return null;
    const P = R.unit, H = C.magnify >= 0 ? 1 : 1 / (1 + C.magnify), te = Math.max(R.hx, P / 2) + 2, xe = Math.max(R.hy, P / 2) + 2, ue = Math.abs(C.refract) * (1 + 0.35 * Math.abs(C.dispersion)) * P, j = Math.max(C.blurCenter, C.blurEdge) + Math.log2(Math.max(P * z / 2.27, 1e-3)), de = 2 ** (Math.ceil(Math.max(j, 0)) + 2) + 4, Le = (Ze, It, Qe) => {
      const na = Math.max(0, Math.floor(Z(Ze * z, 0, Qe) - de)), Xt = Math.min(Qe, Math.ceil(Z(It * z, 0, Qe) + de)), ya = Math.min(Qe, Math.ceil((Xt - na) / ae.grain) * ae.grain);
      return [Math.max(0, Math.min(na, Qe - ya)), ya];
    }, [Be, wt] = Le(R.cx + Math.min(0, H * (R.bodyX - te)) - ue, R.cx + Math.max(0, H * (R.bodyX + te)) + ue, G), [mt, bt] = Le(R.cy - H * xe - ue, R.cy + H * xe + ue, K);
    return wt * bt < ae.most * G * K ? { x: Be, y: mt, w: wt, h: bt } : null;
  }, Oe = (m, R) => !m || !!R && m.x <= R.x && m.y <= R.y && m.x + m.w >= R.x + R.w && m.y + m.h >= R.y + R.h, Se = { pad: 3, most: 0.85 }, Ae = (m, R, z, G, K, O) => {
    if (K || O || m.blob || m.droplet && m.droplet.r > 0 || m.droplets?.length) return null;
    const C = m.unit, P = Math.max(m.hx / C, 0.5), H = Math.max(m.hy / C, 0.5);
    let te = P, xe = H, ue = H;
    if (m.shadow * m.strength > 0) {
      const Ze = m.shadowSoftness, It = m.shadowOffset;
      if (!(Ze > 0) || !Number.isFinite(It)) return null;
      te = P + 1.5 * Ze, xe = H + Math.max(0, Ze - It, 1.5 * Ze - 1.6 * It), ue = H + Math.max(0, Ze + It, 1.5 * Ze + 1.6 * It);
    }
    const j = C * R, de = (m.cx + m.bodyX) / C, Le = m.cy / C, Be = Math.max(0, Math.floor((de - te) * j) - Se.pad), wt = Math.min(z, Math.ceil((de + te) * j) + Se.pad), mt = Math.max(0, Math.floor((Le - xe) * j) - Se.pad), bt = Math.min(G, Math.ceil((Le + ue) * j) + Se.pad);
    return wt > Be && bt > mt && (wt - Be) * (bt - mt) < Se.most * z * G ? { x: Be, y: mt, w: wt - Be, h: bt - mt } : null;
  }, it = (m, R, z, G, K = !1, O = !1) => {
    const C = G !== void 0 ? G : m.lens(R);
    let P = pt.get(m);
    if (P || pt.set(m, P = { sent: [], box: "" }), !C || C.width < 2 || C.height < 2) {
      m.ctx.clearRect(0, 0, m.canvas.width, m.canvas.height), P.sent.length = 0;
      return;
    }
    const H = `${C.left}|${C.top}|${C.width}|${C.height}`;
    if (H !== P.box) {
      P.box = H;
      const ye = m.canvas.style;
      ye.left = `${C.left}px`, ye.top = `${C.top}px`, ye.width = `${C.width}px`, ye.height = `${C.height}px`;
    }
    const te = Math.min(window.devicePixelRatio || 1, 2), xe = Math.max(2, Math.round(C.width * te)), ue = Math.max(2, Math.round(C.height * te));
    (m.canvas.width !== xe || m.canvas.height !== ue) && (m.canvas.width = xe, m.canvas.height = ue, P.sent.length = 0);
    const j = C.unit, de = C.refraction;
    let Le = !0, Be, wt;
    const mt = !!de && de.paint.length > 1, bt = b(C, te), Ze = de?.viewport, It = Math.max(A, te / 2 ** bt), Qe = de?.part ? De(m, C, te, xe, ue, bt) : null;
    if (de) {
      Be = T.get(m), Be || T.set(m, Be = { back: { tex: null, w: 0, h: 0 }, front: { tex: null, w: 0, h: 0 }, w: 0, h: 0, skip: 0, at: 0, held: null, near: -1 / 0 });
      const ye = performance.now(), eo = Be.w === xe && Be.h === ue && Be.skip === bt, Qa = Oe(Be.held, Qe);
      ot.active && Math.abs(ot.x - C.screenX) <= C.width / 2 + Xe.reach && Math.abs(ot.y - C.screenY) <= C.height / 2 + Xe.reach && (Be.near = ye);
      const ho = O && ye - Be.near > Xe.after;
      if (Le = !z && eo && Qa && (K || ho || ye - Be.at < Ie), Ze) {
        const to = Math.ceil(Ze.width * It), ao = Math.ceil(Ze.height * It);
        if (Le = !Ze.stale && Be.back.w === to && Be.back.h === ao, !Le) {
          wt = k(to, ao, 0, 0);
          const $a = wt.back.ctx;
          $a.setTransform(1, 0, 0, 1, 0, 0), $a.clearRect(0, 0, to, ao), $a.setTransform(to / Ze.width, 0, 0, ao / Ze.height, 0, 0), de.paint($a, w.ctx);
        }
      } else if (!Le) {
        const to = bt ? Math.max(2, Math.ceil(xe / 2 ** bt)) : xe, ao = bt ? Math.max(2, Math.ceil(ue / 2 ** bt)) : ue, $a = k(to, ao, mt ? xe : 0, mt ? ue : 0);
        $a.back.ctx.setTransform(1, 0, 0, 1, 0, 0), $a.back.ctx.clearRect(0, 0, to, ao), bt ? $a.back.ctx.setTransform(to / C.width, 0, 0, ao / C.height, 0, 0) : $a.back.ctx.setTransform(te, 0, 0, te, 0, 0), mt && $a.front && ($a.front.ctx.setTransform(1, 0, 0, 1, 0, 0), $a.front.ctx.clearRect(0, 0, xe, ue), $a.front.ctx.setTransform(te, 0, 0, te, 0, 0)), Le = de.paint($a.back.ctx, ($a.front ?? w).ctx) === !1 && eo && Qa, Le || (wt = $a, Be.w = xe, Be.h = ue, Be.skip = bt, Be.at = ye);
      }
    }
    Ct.length = tt.length = pe.length = 0;
    const na = de ? Z((1 - de.frost) / 0.4) : 0, Xt = C.strength * Math.max(0, C.tune?.mirror ?? 1) * na, ya = Xt > 1e-3 ? C.reflection : void 0;
    if (R && C.reflection && !ya) {
      const ye = E.get(m);
      ye && (ye.due = !0);
    }
    let Fa, Ot = !1, ia, aa = -1;
    if (Ze)
      $("uAroundBox", -Ze.x / j, -Ze.y / j, Ze.width / j, Ze.height / j), $("uAroundScale", It * j), $("uReach", ya ? Z(ya.height * ea.reach, ea.reachMin, ea.reachMax) / j : 0);
    else if (ya) {
      let ye = E.get(m);
      ye || (q(), E.set(
        m,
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
      const eo = ye, Qa = Z(ya.height * ea.reach, ea.reachMin, Math.max(ea.reachMin, ea.reachMax)), ho = Math.max(2, Math.ceil((C.width + 2 * Qa) * A)), to = Math.max(2, Math.ceil((C.height + 2 * Qa) * A)), ao = performance.now();
      if ((R || ya.live && z || ye.w !== ho || ye.h !== to || ye.reach !== Qa) && (ye.due = !0), !(ye.due && ye.w && m.around === "moving" && !ya.live)) {
        if (ye.due && ye.w && ve && !ya.live && ao - ye.at < ne)
          ye.busy = !0;
        else if (ye.due && ye.w && ao - ye.at < fe)
          ye.timer || (ye.timer = window.setTimeout(
            () => {
              eo.timer = 0, E.get(m) === eo && (m.repaint = !0, $e());
            },
            fe - (ao - ye.at)
          ));
        else if (ye.due) {
          ye.due = !1, (d.canvas.width !== ho || d.canvas.height !== to) && (d.canvas.width = ho, d.canvas.height = to);
          const $a = d.ctx;
          $a.setTransform(1, 0, 0, 1, 0, 0), $a.clearRect(0, 0, ho, to), $a.setTransform(A, 0, 0, A, Qa * A, Qa * A), ya.paint($a, Qa), Fa = ye, ye.since && ao - ye.since >= ye.over && B(ye);
          const $r = Math.max(0, ya.live ? Math.min(ea.fade, fe) : ea.fade), Pr = ye.pic.tex !== null && ye.w === ho && ye.h === to && ye.reach === Qa, ic = document.documentElement.getAttribute("data-sweep") !== "navigation", Fn = $r > 0 && ic ? _(d.canvas) : null;
          Pr && Fn && ye.glance && Q(Fn, ye.glance) && q() ? (Ot = !0, ye.since = ao, ye.over = $r, ye.even = !!ya.live, ye.dx = (C.left - ye.left) * A / ho, ye.dy = -(C.top - ye.top) * A / to) : Pr || (ye.since = 0), ye.glance = Fn, ye.w = ho, ye.h = to, ye.at = ao, ye.left = C.left, ye.top = C.top, ye.reach = Qa, x.push(ye), Le = !1;
        }
      }
      if (ye.since) {
        Le = !1;
        const $a = (ao - ye.since) / ye.over;
        aa = $a >= 1 ? 1 : ye.even ? $a : 0.5 - 0.5 * Math.cos(Math.PI * $a), $a < 1 && I.add(m);
      }
      $("uAroundBox", (ye.left - C.left - ye.reach) / j, (ye.top - C.top - ye.reach) / j, ye.w / A / j, ye.h / A / j), $("uAroundScale", A * j), $("uReach", Qa / j);
    } else
      $("uAroundBox", 0, 0, 1, 1), $("uAroundScale", 1), $("uReach", 0);
    $("uTextured", de ? 1 : 0), $("uRefract", de?.refract ?? 0), $("uMag", de?.magnify ?? 0), $("uDisp", de?.dispersion ?? 0), $("uBlurCenter", de?.blurCenter ?? 0), $("uBlurEdge", de?.blurEdge ?? 0), $("uBlurShift", Math.log2(Math.max(j * te / 2.27, 1e-3))), $("uFrost", de?.frost ?? 0), Ze ? $(
      "uBackRect",
      Ze.x / Ze.width,
      1 - (Ze.y + C.height) / Ze.height,
      C.width / Ze.width,
      C.height / Ze.height
    ) : $("uBackRect", 0, 0, 1, 1), $("uBackSkip", Ze ? Math.log2(te / It) : bt), $("uFrostBlur", Math.max(0, de?.blur ?? 0) / j), $("uFrostMix", Z(de?.blurMix ?? 1));
    const ma = Math.max(0, de?.radial ?? 0);
    $("uRadial", ma * window.innerWidth / j, ma * window.innerHeight / j);
    const Zt = de?.bezel && de.bezel.depth > 0 ? de.bezel : void 0;
    $("uBezel", Zt ? Zt.depth / j : 0, Zt ? Zt.bend / j : 0, Zt ? Z(Zt.zoom ?? 1, 0.25, 8) : 1, Zt ? Math.max(0, Zt.split ?? 0) : 0), $("uBezelShine", Zt ? Z(Zt.shine ?? 0) : 0), $("uCssPx", 1 / j), $("uSize", xe, ue), $("uRoom", Math.max(0, C.room?.x ?? 0) * te, Math.max(0, C.room?.top ?? 0) * te), $("uUnit", j * te), $("uDevicePx", 1 / (j * te)), $("uCenter", C.cx / j, C.cy / j), $("uHalf", Math.max(C.hx / j, 0.5), Math.max(C.hy / j, 0.5));
    const Dt = Math.max(0, Math.min(C.radius, C.hx - 0.5, C.hy - 0.5) / j);
    $("uRadius", Dt);
    const Ma = de ? Zt ? Zt.depth / j : C.band ?? 0 : 0;
    $("uBand", Ma);
    const Mt = (ye) => Math.min(Math.max(ye, Ma), Math.max(0, (Math.min(C.hx, C.hy) - 0.5) / j));
    $("uFieldRadius", Mt(Dt));
    const [Oa, la, Ht, Da] = C.corners ? C.corners.map((ye) => Math.max(0, Math.min(ye, C.hx - 0.5, C.hy - 0.5) / j)) : [Dt, Dt, Dt, Dt];
    $("uCorners", Oa, la, Ht, Da), $("uFieldCorners", Mt(Oa), Mt(la), Mt(Ht), Mt(Da)), $("uBodyX", C.bodyX / j), $("uDrop", (C.droplet?.x ?? 0) / j, (C.droplet?.r ?? 0) / j, (C.droplet?.k ?? 0) / j);
    const ga = C.droplets, Xa = ga ? Math.min(qr.length, ga.length) : 0;
    $("uDropCount", Xa);
    for (let ye = 0; ye < Xa; ye++) $(qr[ye], ga[ye].x / j, ga[ye].y / j, ga[ye].r / j, ga[ye].k / j);
    const _t = C.blob;
    $("uBlob", (_t?.x ?? 0) / j, (_t?.y ?? 0) / j, (_t?.hx ?? 0) / j, (_t?.hy ?? 0) / j), $("uBlobShape", (_t?.r ?? 0) / j, (_t?.k ?? 0) / j), $("uBlobNeck", (_t?.neck?.x ?? 0) / j, (_t?.neck?.w ?? 0) / j), $("uBlobFade", _t?.fade?.amount ?? 0, _t?.fade?.reach ?? 0.5);
    const Pt = _t?.material;
    $("uBlobMat", Z(Pt?.frost ?? 0), Math.max(0, Pt?.blur ?? 0) / j, Math.max(0.05, Pt?.bendCurve ?? 1.6), 0.35 * Math.max(0.05, Pt?.bendDepth ?? 1)), $("uBlobLine", Math.max(0, Pt?.borderWidth ?? 0) / j, Z(Pt?.borderAlpha ?? 0), Pt ? 1 : 0, Z(Pt?.borderShade ?? 1));
    const Ja = Pt?.color ?? C.color;
    $("uBlobLook", Ja[0], Ja[1], Ja[2], Math.max(0, Pt?.saturation ?? C.tune?.saturation ?? 1)), $("uBevel", Math.max(C.bevel, 2));
    const Na = C.tune ?? {};
    $("uRim", 0.55 * C.strength * (Na.rim ?? 1)), $("uCaustic", 0.08 * C.strength * (Na.caustic ?? 1)), $("uInner", 0.1 * C.strength * (Na.inner ?? 1)), $("uTopRefl", 0.3 * C.strength * (Na.reflection ?? 1)), $("uTopBase", 0.02 * C.strength * (Na.reflection ?? 1)), $("uRimWidth", Math.max(0.05, Na.rimWidth ?? 1)), $("uFresnel", 0.02 * (Na.fresnel ?? 1));
    const no = Na.iridescence, qa = no?.angle ?? 0;
    $("uIridescence", Z(no?.intensity ?? 0), Math.cos(qa), Math.sin(qa), Math.max(0.1, no?.width ?? 8.5));
    const co = C.reflection ? Z(C.reflection.height * ea.reach, ea.reachMin, Math.max(ea.reachMin, ea.reachMax)) : 0, Co = Math.max(0.01, ea.depth) * Math.max(1, Math.min(C.hx, C.hy, co || 1 / 0)) / j;
    $("uMirror", Z(ea.line) * Xt, ea.band * Xt, Co, Z(ea.dim)), $("uSoft", Math.max(0, ea.soft) * co / j);
    const Va = Math.max(ea.near + ea.mid + ea.far, 1e-3);
    $("uSeen", ea.near / Va, ea.mid / Va, ea.far / Va, Math.max(0, ea.gain)), $("uBounce", Math.max(0, ea.bounce), Z(ea.tint) * na), $("uFall", Math.max(0.05, ea.fall)), $("uUnder", Math.max(0, ea.under), Math.max(ea.under + 1e-3, ea.underFull)), $("uBendCurve", Math.max(0.05, Na.bendCurve ?? 1.6)), $("uEdgeBand", 0.35 * Math.max(0.05, Na.bendDepth ?? 1)), $("uSaturation", Math.max(0, Na.saturation ?? 1)), $("uFrostEdge", Math.max(0.05, Na.frostEdge ?? 1)), $("uShadow", C.shadow * C.strength), $("uShadowSoft", C.shadowSoftness), $("uShadowOffset", C.shadowOffset), $("uShadowFlush", C.shadowFlush ? 1 : 0), $("uSurface", ...C.surface), $("uColor", ...C.color), $("uEdgeClear", C.edgeClear), $("uBorder", ...C.border ?? C.color);
    const Za = C.outline && C.outline.alpha > 0 ? Math.max(0, C.outline.width) : 0;
    $("uBorderWidth", C.border ? (Math.max(0, C.borderWidth ?? 1) + Za) / j : 0), $("uOutline", ...C.outline?.color ?? C.color, Za ? Z(C.outline.alpha) : 0), $("uOutlineWidth", Za / j), $("uBorderAlpha", Z(C.borderAlpha ?? 1));
    const { aim: Eo, mix: es } = Yt(C);
    $("uLightDir", Math.cos(Eo), Math.sin(Eo)), $("uLightMix", es);
    const wo = C.glow ?? ie(m);
    $("uGlow", (wo?.x ?? 0) / j, (wo?.y ?? 0) / j, (wo?.r ?? 0) / j, Math.max(0, wo?.amount ?? 0)), $("uGlowHalo", wo?.halo ? wo.halo.around === "blob" && _t ? 2 : 1 : 0, Z(wo?.halo?.amount ?? 0)), $("uGlowBlob", Z(wo?.blob ?? 1));
    let ka = Wt.get(m);
    const Sa = C.lightOf && C.lightOf !== m ? Wt.get(C.lightOf) : void 0;
    if (Sa)
      ka = { ...Sa, x: Sa.x + Sa.sx - Sa.bodyX - C.screenX, y: Sa.y + Sa.sy - C.screenY };
    else if (C.pointerLight !== !1) {
      if (!ka) {
        const eo = vt(m);
        ka = { glow: { x: 0, v: 0 }, x: 0, y: 0, press: !1, key: !1, free: !!eo && getComputedStyle(eo).pointerEvents === "none", sx: 0, sy: 0, hx: 0, hy: 0, bodyX: 0, blob: null, onBlob: !1 }, Wt.set(m, ka);
      }
      ka.sx = C.screenX + C.bodyX, ka.sy = C.screenY, ka.hx = C.hx, ka.hy = C.hy, ka.bodyX = C.bodyX, ka.blob = _t ? { x: _t.x, y: _t.y, hx: _t.hx, hy: _t.hy } : null;
      const ye = ka.press || dt.id !== -1 && ua(m, ka) && ha(m);
      ye !== ka.press && (Rt = !0), ye && (!ka.press || C.pointerLight === "follow") && (ka.x = dt.x - C.screenX, ka.y = dt.y - C.screenY, ka.onBlob = jt(ka) && (Math.abs(dt.x - ka.sx) > ka.hx || Math.abs(dt.y - ka.sy) > ka.hy)), ka.press = ye;
    }
    const ja = ka ? Aa(ka, C) : null;
    ja ? $("uLight", ja[0] / j, ja[1] / j, ja[2] / j, ja[3]) : $("uLight", 0, 0, 1, 0);
    const po = m.button === !0 && Ko.on ? La.get(m) : void 0, Io = po ? Math.min(ba, po.length / Ea) : 0;
    $("uNearCount", Io), Io && $("uNearFade", Math.max(0.01, Ko.lightFade));
    for (let ye = 0; ye < Io; ye++) {
      const eo = xa[ye];
      for (let Qa = 0; Qa < eo.length; Qa++) {
        const ho = ye * Ea + Qa * 4;
        $(eo[Qa], po[ho], po[ho + 1], po[ho + 2], po[ho + 3]);
      }
      $(wa[ye], po[ye * Ea + Ea - 2], po[ye * Ea + Ea - 1]);
    }
    if (Le && P.sent.length === Ct.length && Ct.every((ye, eo) => ye === P.sent[eo])) return;
    P.sent = Ct.slice();
    const qs = de && !_t?.material ? Math.max(0, de.blur ?? 0) * Math.min(1, Math.max(0.05, Na.frostEdge ?? 1)) * te : 0, uo = qs >= et.sigma && 4 * C.hx * C.hy * te * te >= et.area ? Math.min(et.most, Math.floor(qs / et.texel)) : 0, _o = uo >= 2 ? Math.ceil(xe / uo) + 1 : 0, Ao = uo >= 2 ? Math.ceil(ue / uo) + 1 : 0, yo = uo >= 2 && at(_o, Ao);
    if ((e.width < xe || e.height < ue) && (e.width = Math.max(e.width, xe), e.height = Math.max(e.height, ue)), t.viewport(0, 0, xe, ue), t.activeTexture(t.TEXTURE0), Be && wt ? Be.held = p(Be.back, wt.back.canvas, !0, Qe) : t.bindTexture(t.TEXTURE_2D, Be?.back.tex ?? Ee.back), t.activeTexture(t.TEXTURE1), Be && wt?.front && mt ? p(Be.front, wt.front.canvas, !1) : t.bindTexture(t.TEXTURE_2D, mt && Be?.front.tex || Ee.front), Fa && Ot ? ([Fa.pic, Fa.was] = [Fa.was, Fa.pic], t.activeTexture(t.TEXTURE5), p(Fa.next, d.canvas, !0)) : Fa && (t.activeTexture(Fa.since ? t.TEXTURE5 : t.TEXTURE2), p(Fa.since ? Fa.next : Fa.pic, d.canvas, !0)), ia?.since && (aa >= 1 ? B(ia) : ge(ia, aa, xe, ue)), t.activeTexture(t.TEXTURE2), t.bindTexture(t.TEXTURE_2D, (Ze ? Be?.back.tex : ia?.pic.tex) || Ee.back), He(), yo) {
      const ye = 1 / (uo * Me.w), eo = 1 / (uo * Me.h);
      t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, Ee.front), t.bindFramebuffer(t.FRAMEBUFFER, Me.fbo), t.invalidateFramebuffer(t.FRAMEBUFFER, [t.COLOR_ATTACHMENT0]), t.viewport(0, 0, _o, Ao), t.uniform4f(st, 1, uo, ye, eo), t.drawArrays(t.TRIANGLES, 0, 3), t.bindFramebuffer(t.FRAMEBUFFER, null), t.viewport(0, 0, xe, ue), t.bindTexture(t.TEXTURE_2D, Me.tex), t.uniform4f(st, 2, uo, ye, eo), Gt = 2;
    } else Gt && (t.uniform4f(st, 0, 1, 0, 0), Gt = 0);
    const Ln = Ze && !wt ? Z(Math.ceil((Ze.height - Ze.y) * te), 1, ue) : ue, ro = Ln < ue ? { x: 0, y: 0, w: xe, h: Ln } : Ae(C, te, xe, ue, Io, !!wo?.halo);
    ro && (t.enable(t.SCISSOR_TEST), t.scissor(ro.x, ue - ro.y - ro.h, ro.w, ro.h)), t.drawArrays(t.TRIANGLES, 0, 3), m.ctx.clearRect(0, 0, xe, Ln), ro ? (t.disable(t.SCISSOR_TEST), m.ctx.drawImage(e, ro.x, e.height - ue + ro.y, ro.w, ro.h, ro.x, ro.y, ro.w, ro.h)) : m.ctx.drawImage(e, 0, e.height - ue, xe, ue, 0, 0, xe, ue), m.drawn?.();
  }, At = /* @__PURE__ */ new Set(), ke = (m) => {
    let R = !1;
    for (const z of [...At])
      z(m) ? R = !0 : At.delete(z);
    return R;
  };
  let St = !1, Lt = 0;
  const Qt = (m) => {
    const R = Lt ? Math.min((m - Lt) / 1e3, 0.03333333333333333) : 0.016666666666666666;
    Lt = m, St = ke(R), St ? requestAnimationFrame(Qt) : Lt = 0;
  }, sa = () => {
    St || !At.size || (St = !0, requestAnimationFrame(Qt));
  };
  let lt = 0, Tt = 0;
  const he = (m) => {
    if (lt = 0, yt) return;
    const R = Tt ? Math.min((m - Tt) / 1e3, 1 / 30) : 1 / 60;
    Tt = m;
    const z = Ve.matches, G = ot.active && !z ? 1 : 0, K = ot.mix;
    ot.mix += (G - ot.mix) * Math.min(1, R * 6), Math.abs(ot.mix - G) < 2e-3 && (ot.mix = G);
    const O = ot.moved || ot.mix !== K;
    ot.moved = !1;
    let C = ot.mix !== G;
    ve = ft || C, ke(R) && (C = ve = !0);
    const P = [];
    let H = !1, te = !1, xe = za;
    za = !1;
    for (const ue of U) {
      const j = ue.step(R, z), de = $t(ue, R, z), Le = j || de, Be = rt(ue, R, z), wt = ee(ue, R, z), mt = Be || wt;
      (Le || mt) && (C = ve = !0);
      const bt = ue.button === !0;
      bt && ue.visible !== _a.has(ue) && (xe = !0);
      let Ze = I.delete(ue);
      if (!ue.visible) continue;
      const It = ue.repaint === !0;
      if (ue.around === "changed") {
        const Qe = E.get(ue);
        Qe && H ? te = !0 : (ue.around = void 0, Qe && (H = Ze = Qe.due = !0));
      }
      if (Le || mt || ue.dirty || It || O || Ze) {
        const Qe = !(Le || mt || ue.dirty || It || O), na = ue.dirty;
        ue.dirty = !1, ue.repaint = !1;
        const Xt = !(Le || mt || na || It);
        bt ? P.push({ v: ue, refresh: na, repaint: Le || na || It, kept: Qe, lightOnly: Xt }) : it(ue, na, Le || na || It, void 0, Qe, Xt);
      }
    }
    if (P.length || xe) {
      const ue = /* @__PURE__ */ new Map();
      for (const Le of P) ue.set(Le.v, Le.v.lens(Le.refresh));
      const { changed: j, regrouped: de } = re(ue);
      for (const Le of P) it(Le.v, Le.refresh, Le.repaint || de.has(Le.v), ue.get(Le.v), Le.kept, Le.lightOnly && !j.has(Le.v) && !de.has(Le.v));
      for (const Le of j) Le.visible && !P.some((Be) => Be.v === Le) && it(Le, !1, de.has(Le), ue.get(Le));
    }
    if (Rt && (C = !0), Rt = !1, C) for (const ue of x) ue.busy = !0;
    if (x.length = 0, ft = C, C) $e();
    else {
      lt || (Tt = 0);
      let ue = !1;
      for (const [j, de] of E)
        de.busy && (de.busy = !1, de.due = !0, de.at = 0, j.repaint = !0, ue = !0);
      ue && $e();
    }
    (I.size || te) && $e();
  }, $e = () => {
    !lt && !yt && (lt = requestAnimationFrame(he));
  }, _e = () => {
    for (const m of U) m.dirty = !0;
    $e();
  }, Ft = 120, zt = { at: 0, timer: 0, boxes: /* @__PURE__ */ new Set(), beside: /* @__PURE__ */ new Set() }, be = () => {
    const m = Ft - (performance.now() - zt.at);
    if (m > 1) {
      zt.timer = window.setTimeout(be, m);
      return;
    }
    zt.timer = 0, zt.boxes.clear();
    let R = !1;
    for (const z of zt.beside)
      U.has(z) && (z.around = "changed", R = !0);
    zt.beside.clear(), R && $e();
  };
  window.addEventListener(
    "scroll",
    (m) => {
      const R = m.target instanceof Element ? m.target : null;
      if (!(!R || !E.size)) {
        if (!zt.boxes.has(R)) {
          zt.boxes.add(R);
          let z;
          for (const [G, K] of E) {
            if (!G.visible || !K.w || zt.beside.has(G) || R.contains(G.canvas)) continue;
            z ??= R.getBoundingClientRect();
            const O = G.canvas.getBoundingClientRect();
            z.right > O.left - K.reach && z.left < O.right + K.reach && z.bottom > O.top - K.reach && z.top < O.bottom + K.reach && (zt.beside.add(G), G.around = "moving");
          }
        }
        zt.at = m.timeStamp, zt.timer || (zt.timer = window.setTimeout(be, Ft));
      }
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointermove",
    (m) => {
      m.pointerType === "mouse" && (ot.x = m.clientX, ot.y = m.clientY, ot.active = !0, ot.moved = !0, $e());
    },
    { passive: !0 }
  ), document.documentElement.addEventListener("pointerleave", () => {
    ot.active = !1, ot.moved = !0, $e();
  }), window.addEventListener(
    "pointerdown",
    (m) => {
      if (m.button !== 0 || Ve.matches || !(m.target instanceof Node) || xs.has(m)) return;
      let R = null, z = null;
      for (const O of U) {
        const C = vt(O);
        if (!(O.pull !== !0 || !C || !C.contains(m.target) || C.matches(':disabled, [data-disabled], [aria-disabled="true"]'))) {
          if (we.get(O)?.by) return;
          (!z || z.contains(C)) && (R = O, z = C);
        }
      }
      if (!R || !z) return;
      const G = Ne(R);
      if (!G.moved) {
        const O = getComputedStyle(z).translate;
        G.own = !O || O === "none" ? null : O.split(" ");
      }
      const K = Ke(z, G);
      G.by = { id: m.pointerId, x: m.clientX, y: m.clientY, nowX: m.clientX, nowY: m.clientY, cx: K.x, cy: K.y, lastX: K.x, lastY: K.y, size: Math.max(z.offsetWidth, z.offsetHeight) }, G.driftX = G.driftY = 0, R.held = !0, $e();
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointermove",
    (m) => {
      for (const R of we.values())
        R.by?.id === m.pointerId && (R.by.nowX = m.clientX, R.by.nowY = m.clientY, $e());
    },
    { passive: !0, capture: !0 }
  );
  const Fe = (m) => {
    for (const [R, z] of we)
      z.by?.id === m.pointerId && (Ue(R, z), $e());
  };
  window.addEventListener("pointerup", Fe, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Fe, { passive: !0, capture: !0 });
  const me = () => {
    ot.moved = !0, $e();
  };
  window.addEventListener(
    "pointermove",
    (m) => {
      m.pointerId === dt.id && (dt.x = m.clientX, dt.y = m.clientY, dt.over = m.target, me());
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointerdown",
    (m) => {
      m.button !== 0 || xs.has(m) || (dt.x = m.clientX, dt.y = m.clientY, dt.over = m.target, dt.id = m.pointerId, me());
    },
    { passive: !0, capture: !0 }
  );
  const Ra = (m) => {
    if (m.pointerId === dt.id) {
      dt.id = -1;
      for (const R of Wt.values()) R.press = !1;
      me();
    }
  };
  window.addEventListener("pointerup", Ra, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Ra, { passive: !0, capture: !0 }), window.addEventListener(
    "pointerdown",
    (m) => {
      if (m.button !== 0 || xs.has(m) || !(m.target instanceof Node)) return;
      const R = m.target instanceof Element ? m.target.closest(kt) : null, z = R && !R.matches('[data-disabled], [aria-disabled="true"]') ? R : null;
      let G = null, K = null;
      for (const C of U) {
        const P = vt(C);
        !P || P.matches(':disabled, [data-disabled], [aria-disabled="true"]') || (C.button === !0 ? !(C.pressArea ?? P).contains(m.target) : !z || C.choices === !1 || !C.visible || !P.contains(z)) || (!K || K.contains(P)) && (G = C, K = P);
      }
      const O = G && J(G, m.clientX, m.clientY, G.button === !0 ? void 0 : z ?? void 0);
      O && (O.by = m.pointerId);
    },
    { passive: !0, capture: !0 }
  );
  const Wa = (m) => {
    for (const R of ut.values())
      R.by === m.pointerId && (R.by = -1, $e());
  };
  window.addEventListener("pointerup", Wa, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Wa, { passive: !0, capture: !0 });
  const Ia = (m) => {
    if (m.key !== " " && m.key !== "Enter") return;
    const R = m.type === "keydown";
    if (R && m.repeat) return;
    if (!R) {
      for (const P of ut.values()) P.key = !1;
      return $e();
    }
    const z = document.activeElement;
    if (!z) return;
    const G = z.closest(kt), K = G && !G.matches('[data-disabled], [aria-disabled="true"]') ? G : null;
    let O = null, C = null;
    for (const P of U) {
      const H = vt(P);
      if (!(!H || H.matches(':disabled, [data-disabled], [aria-disabled="true"]')))
        if (P.button === !0) {
          if (!z.contains(P.canvas)) continue;
          const te = J(P);
          te && (te.key = !0);
        } else K && P.choices !== !1 && P.visible && H.contains(K) && (!C || C.contains(H)) && (O = P, C = H);
    }
    if (O && K) {
      const P = K.getBoundingClientRect(), H = J(O, P.left + P.width / 2, P.top + P.height / 2, K);
      H && (H.key = !0);
    }
    $e();
  };
  window.addEventListener("keydown", Ia, !0), window.addEventListener("keyup", Ia, !0), window.addEventListener(
    "focusout",
    () => {
      for (const m of ut.values()) m.key = !1;
      $e();
    },
    !0
  );
  const Jt = (m) => {
    if (m.key !== " " && m.key !== "Enter") return;
    const R = m.type === "keydown";
    if (R && m.repeat) return;
    const z = document.activeElement;
    for (const [G, K] of Wt) {
      const O = R && !K.free && !!z && z.contains(G.canvas);
      O && !K.key && !K.press && (K.x = K.bodyX, K.y = 0), K.key = O;
    }
    $e();
  };
  return window.addEventListener("keydown", Jt, !0), window.addEventListener("keyup", Jt, !0), window.addEventListener(
    "focusout",
    () => {
      for (const m of Wt.values()) m.key = !1;
      $e();
    },
    !0
  ), new MutationObserver(_e).observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["class", "data-theme", "style"]
  }), new MutationObserver(_e).observe(document.body, { attributes: !0, attributeFilter: ["data-theme"], subtree: !0 }), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", _e), window.addEventListener("resize", _e, { passive: !0 }), e.addEventListener("webglcontextlost", () => {
    yt = !0;
    for (const m of U)
      m.lost(), m.ctx.clearRect(0, 0, m.canvas.width, m.canvas.height);
    for (const [m, R] of we) {
      const z = vt(m);
      m.held = !1, z && R.moved && (z.style.translate = ""), z && R.scaled && (z.style.scale = "");
    }
    we.clear(), sa(), nn = void 0;
  }), {
    add: (m) => {
      U.add(m), za = !0, $e();
    },
    remove: (m) => {
      U.delete(m), Wt.delete(m), ut.delete(m), m.button === !0 && (za = !0, $e()), La.delete(m), _a.delete(m), m.near = void 0;
      const R = we.get(m);
      if (R) {
        we.delete(m), m.held = !1;
        const K = vt(m);
        K && R.moved && (K.style.translate = ""), K && R.scaled && (K.style.scale = "");
      }
      const z = E.get(m);
      z && (E.delete(m), I.delete(m), clearTimeout(z.timer), t.deleteTexture(z.pic.tex), t.deleteTexture(z.was.tex), t.deleteTexture(z.next.tex));
      const G = T.get(m);
      G && (T.delete(m), t.deleteTexture(G.back.tex), t.deleteTexture(G.front.tex));
    },
    wake: $e,
    light: (m, R) => {
      m.button === !0 || R?.press ? J(m, void 0, void 0, void 0, R?.on, R?.press === !0 && m.button !== !0, R?.brief) : J(m, void 0, void 0, R?.on ?? vt(m) ?? void 0, void 0, !1, R?.brief);
    },
    lit: (m) => (ut.get(m)?.glow.x ?? 0) > 4e-3 || (Wt.get(m)?.glow.x ?? 0) > 4e-3,
    drive: (m) => (At.add(m), yt ? sa() : $e(), () => {
      At.delete(m);
    }),
    resolveColor: nt
  };
}
let nn;
function So() {
  return typeof window > "u" ? null : (nn === void 0 && (nn = kd()), nn);
}
const ur = /* @__PURE__ */ new WeakMap(), Sd = 1.08, Td = 1.04, Ed = 0.08, Rd = 6, Cd = 0.25, Ml = /* @__PURE__ */ new WeakMap(), kl = (e) => Ml.get(e)?.(), Ad = 0.16, Ld = 0.15, Fd = { x: 24, y: 20 }, $d = { amount: 0.5, in: 30, out: 5, even: 4, back: 12 }, rn = { after: 120, apart: 50 };
let Vr = 0, Sl = 0;
function Tl(e, t) {
  const a = () => {
    const s = Math.max(Vr, Sl + rn.after) - performance.now();
    if (s > 0) return e(window.setTimeout(a, s));
    Vr = performance.now() + rn.apart, e(0), t();
  };
  e(window.setTimeout(a, rn.after));
}
const Pd = 24, Bd = 128, zd = `
${yl}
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
`, Ks = /* @__PURE__ */ new WeakSet();
function jo(e) {
  const t = So();
  if (!t || Ks.has(e)) return;
  Ks.add(e);
  const a = /* @__PURE__ */ new Map();
  let s = 0;
  t.drive((o) => {
    if (e.getAttribute("data-glass-frozen") === "true")
      return Ks.delete(e), !1;
    let n = !1;
    const i = e.querySelectorAll("[data-glass-host]");
    for (const u of e.matches("[data-glass-host]") ? [e, ...i] : i) {
      const r = u.getBoundingClientRect(), l = `${r.left.toFixed(2)}|${r.top.toFixed(2)}|${r.width.toFixed(2)}|${r.height.toFixed(2)}`;
      l !== a.get(u) && (a.set(u, l), u.dispatchEvent(new Event("glass-measure")), n = !0);
    }
    return s = n ? 0 : s + o, s < 0.25 && e.isConnected ? !0 : (Ks.delete(e), !1);
  });
}
function Hs() {
  if (document.getElementById("liquid-glass-styles")) return;
  const e = document.createElement("style");
  e.id = "liquid-glass-styles", e.textContent = zd, document.head.append(e);
}
function Rr(e) {
  const t = Kt("default");
  let a;
  return io(() => {
    const s = () => {
      t.value = Er();
    };
    s(), a = vd(s);
  }), lc(() => a?.()), () => cc(e) ?? t.value;
}
const Yr = {
  PRESS_SCALE: Sd,
  HOVER_SCALE: Td,
  HOVER_GROW: Ed,
  MAX_GROW_PX: Rd,
  DROPLET_GAP: Cd,
  PULSE: Ad,
  NOD_AT: Ld,
  PULSE_KICK: Fd,
  PULSE_BEND: $d,
  SETTLE: rn,
  GROW: Pd,
  GROW_WIDE: Bd,
  lightOf: Ml,
  markMoved: (e) => {
    Sl = e;
  }
}, To = /* @__PURE__ */ Ut({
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
      PULSE: i,
      NOD_AT: u,
      PULSE_KICK: r,
      PULSE_BEND: l,
      SETTLE: c,
      GROW: h,
      GROW_WIDE: p,
      lightOf: M
    } = Yr, w = e, v = Kt(), y = Te(() => Math.max(0, typeof w.slack == "number" ? w.slack : w.slack.x ?? 0)), g = Te(() => Math.max(0, typeof w.slack == "number" ? w.slack : w.slack.y ?? 0)), S = Te(() => typeof w.slack == "object" && !!w.slack.fixedWidth);
    let k = null, f = null, b = null;
    return io(Hs), ht([() => w.droplet, () => w.tint, () => w.blur, () => w.optics, () => w.restHeight], () => k?.(), { flush: "post" }), ht(() => w.droplet, (T, d) => {
      d !== "none" && T !== "none" && b?.();
    }, { flush: "post" }), ht(() => w.pulse, () => f?.(), { flush: "post" }), ht(() => [
      v.value,
      w.material,
      w.backdrop,
      w.live,
      y.value,
      g.value,
      S.value,
      w.except,
      w.trigger,
      w.disabled,
      w.swell,
      w.pull
    ], ([T, d, x, E, A, I, F, D, Y, oe, _, Q], se, q) => {
      const B = T?.parentElement, ge = T?.getContext("2d"), fe = oe ? null : So();
      if (!T || !B || !ge || !fe) return;
      const ne = d === "clear", ve = ne && !E && B.hasAttribute("data-glass-viewport"), ft = ea.reachMax + 32;
      let Ee = 0, Ie = 0, Xe = !1, et = null, st = null, Gt = [1, 1, 1], Me = [
        [1, 1, 1],
        [1, 1, 1]
      ], at = null, Ce = 1, qe = null, Ct = !1, tt = 1, pe = !1, $ = !1, ce = !1, He = !1, pt = !1;
      const U = {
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
      const nt = [], ot = (Se, Ae, it, At) => {
        const ke = `${Ae.toFixed(1)}|${it.toFixed(3)}|${At.toFixed(3)}`;
        if (nt[Se] === ke) return;
        nt[Se] = ke;
        const St = Et[Se].el.style;
        St.setProperty("--glass-drop-x", `${Ae.toFixed(1)}px`), St.setProperty("--glass-drop-size", it.toFixed(3)), St.setProperty("--glass-drop-out", At.toFixed(3));
      };
      let dt = 0, Wt = 0;
      const Rt = [];
      let vt = 0, jt = 0, ua = 0, ha = !1;
      const rt = () => {
        ha = !1, He ? (yt.v += r.x, ct.v += r.y) : ua = i;
      };
      let kt = 0, ut = 0, le = "", J = "", ee = "";
      const ie = (Se) => {
        le !== Se && (le = Se, Se ? B.style.setProperty("--glass-bend", Se) : B.style.removeProperty("--glass-bend"));
      }, we = () => 1 + 2 * o / Math.max(Ee, 1), Ne = B.closest('[data-glass-scroll="settled"]'), Ke = (Se) => {
        if (x) return B.closest(x) ?? document.body;
        const Ae = B.closest("[data-glass-snapshot-root]");
        if (!Ae) return document.body;
        if (Ae.getAttribute("data-glass-snapshot-root") === "isolated") return Ae;
        const it = Ae.getBoundingClientRect();
        return Se.left >= it.left && Se.top >= it.top && Se.right <= it.right && Se.bottom <= it.bottom ? Ae : document.body;
      }, Ue = {
        canvas: T,
        ctx: ge,
        dirty: !0,
        visible: !1,
        // What this glass is, for the light of a press (see GLOW in engine.ts): one that swells is a
        // button and takes the flash of a press; one that holds still (a card) is a surface.
        button: _,
        // A button is pulled after the pointer that holds it (PULL); glass that holds still (a card) is not.
        pull: Q && _,
        grow: 1,
        step: (Se, Ae) => {
          if (Ae || Ne?.inert) {
            Ve.x = yt.x = ct.x = Ve.v = yt.v = ct.v = 0, oa.x = Xe && w.droplet === "apart" ? 1 : 0, oa.v = 0;
            for (const be of Rt)
              be.x = oa.x, be.v = 0;
            return vt = oa.x ? 0 : 1, ut = He ? 1 : 0, jt = ua = kt = 0, ha = !1, ie(""), ra.x = 1, Ue.grow = 1, tt !== 1 && (Ue.dirty = !0), tt = 1, !1;
          }
          const it = jt > 0;
          jt = Math.max(0, jt - Se);
          const At = ua > 0;
          ua = Math.max(0, ua - Se);
          const ke = He || it || At ? 1 : 0, St = ce || _ && Ue.held === !0 || it, Lt = St ? Math.min(t, we()) : ke ? Math.min(a, we()) : 1, Qt = xt(Ve, St ? 1 : 0, va.press, Se), sa = xt(yt, ke, va.hoverX, Se), lt = xt(ct, ke, va.hoverY, Se), Tt = xt(ra, Lt, va.press, Se), he = w.droplet === "apart" && Ue.visible && !ce, $e = Et.length > 0;
          let _e = Xe ? xt(oa, he ? 1 : 0, $e ? he ? va.budBody : va.budIn : he ? va.dropletOut : va.dropletIn, Se) : !1;
          Wt = $e && he ? Wt + Se : 0;
          for (let be = 0; be < Et.length; be++) {
            const Fe = he && Wt >= Fo.wait + (be ? Fo.lead + (be - 1) * Fo.stagger : 0);
            (xt(Rt[be] ??= { x: 0, v: 0 }, Fe ? 1 : 0, Fe ? va.budOut : va.budIn, Se) || he && !Fe) && (_e = !0);
          }
          vt = Z(vt + (he ? -1 : 1) * Se * 12), ha && (he || oa.x < u) && rt(), kt = Z(kt + ((it ? 1 : 0) - kt) * Math.min(1, Se * (it ? l.in : l.out))), !it && kt < 4e-3 && (kt = 0), ut = Z(ut + (ke - ut) * Math.min(1, Se * (ke > ut ? l.even : l.back)));
          const Ft = kt * l.amount * 2 * s;
          ie(kt ? `${(1 + Ft * (yt.x - ut) * Ie / Math.max(Ee, 1)).toFixed(4)} ${(1 + Ft * (ct.x - ut)).toFixed(4)}` : ""), Ue.grow = ra.x;
          const zt = 1 - tt > 4e-3;
          return tt = zt ? tt + (1 - tt) * Math.min(1, Se * 14) : 1, Qt || sa || lt || Tt || _e || it || At || ha || kt > 0 || zt || ne && E && Ue.visible;
        },
        lens: (Se) => {
          if (Se) {
            Ee = B.offsetWidth, Ie = B.offsetHeight;
            const Ot = getComputedStyle(B), ia = (Mt) => Mt.endsWith("%") ? Math.min(Ee, Ie) * parseFloat(Mt) / 100 : parseFloat(Mt) || 0, aa = ia(Ot.borderTopLeftRadius);
            et = aa >= Math.min(Ee, Ie) / 2 - 0.5 ? null : aa;
            const ma = [aa, ia(Ot.borderTopRightRadius), ia(Ot.borderBottomRightRadius), ia(Ot.borderBottomLeftRadius)];
            st = et !== null && ma.some((Mt) => Math.abs(Mt - aa) > 0.01) ? ma : null;
            const Zt = Xe, Dt = w.droplet === "none" ? [] : [...B.children].filter((Mt) => Mt.hasAttribute("data-glass-drop"));
            Xe = Dt.length > 0, Et = Dt.length > 1 ? Dt.map((Mt) => ({ x: Mt.offsetLeft + B.clientLeft + Mt.offsetWidth / 2 - Ee / 2, y: Mt.offsetTop + B.clientTop + Mt.offsetHeight / 2 - Ie / 2, r: Mt.offsetWidth / 2, el: Mt })).sort((Mt, Oa) => Mt.x - Oa.x).slice(0, 4) : [], nt.length = 0, dt = Et.length ? Math.max(0, Ee / 2 - (Et[0].x - Et[0].r - Math.max(0, Et[1].x - Et[1].r - Et[0].x - Et[0].r))) : 0, Xe !== Zt && fe.wake();
            const Ma = fe.resolveColor(Qo(B.parentElement));
            if (Gt = [Ma[0], Ma[1], Ma[2]], ne) {
              const Mt = w.optics, Oa = 0.2126 * Gt[0] + 0.7152 * Gt[1] + 0.0722 * Gt[2], la = Mt?.tintColor || getComputedStyle(B).getPropertyValue("--glass-tint").trim() || (Oa > 0.5 ? "" : Mt?.dark?.tintColor ?? ""), Ht = la ? fe.resolveColor(la) : null, Da = Ht ? [Ht[0], Ht[1], Ht[2]] : Oa > 0.5 ? [1, 1, 1] : [0, 0, 0], ga = 0.2126 * Da[0] + 0.7152 * Da[1] + 0.0722 * Da[2] > 0.5 ? "light" : "dark";
              B.dataset.glassTone !== ga && (B.dataset.glassTone = ga), Ct = ga === "dark", Me = [Da, Da];
              const Xa = Ct ? { ...Mt, ...Mt?.dark } : Mt, _t = Xa?.borderColor && (Xa.borderAlpha ?? 0) > 0 ? fe.resolveColor(Xa.borderColor) : null;
              at = _t ? [[_t[0], _t[1], _t[2]], [_t[0], _t[1], _t[2]]] : null, Ce = _t ? Z((Xa?.borderAlpha ?? 0) * _t[3]) : 1;
              const Pt = (Xa?.outlineAlpha ?? 0) > 0 ? fe.resolveColor(Xa?.outlineColor || "#000000") : null;
              qe = Pt ? { color: [Pt[0], Pt[1], Pt[2]], alpha: Z((Xa?.outlineAlpha ?? 0) * Pt[3]) } : null, tt = 1, $ = !0;
            } else {
              const Mt = "glassReady" in B.dataset, Oa = B.style.transition;
              B.style.transition = "none", Mt && delete B.dataset.glassReady;
              const la = getComputedStyle(B), Ht = fe.resolveColor(la.backgroundColor), Da = la.borderTopStyle === "solid" && parseFloat(la.borderTopWidth) || 0, ga = fe.resolveColor(la.borderTopColor), Xa = la.backgroundImage !== "none" || la.borderTopStyle !== "solid" && la.borderTopStyle !== "none";
              Mt && (B.dataset.glassReady = "", getComputedStyle(B).backgroundColor), B.style.transition = Oa;
              const _t = Vo(Gt, [Ht[0], Ht[1], Ht[2]], Ht[3]), Pt = Da > 0 && ga[3] > 0.02 ? Vo(_t, [ga[0], ga[1], ga[2]], ga[3]) : null;
              pe = Xa || Ht[3] < 0.02 && !Pt;
              const Ja = $ ? Vo(Me[0], Me[1], tt) : _t, Na = $ && at ? Vo(at[0], at[1], tt) : Pt ?? _t, no = $ && (Ja.some((qa, co) => Math.abs(qa - _t[co]) > 4e-3) || !!at != !!Pt);
              Me = [Ja, _t], at = Pt ? [Na, Pt] : null, tt = no ? 0 : 1, $ = !0, no && fe.wake();
            }
          }
          if (Ee < 2 || Ie < 2) return null;
          if (pe)
            return pt && (pt = !1, delete B.dataset.glassReady), null;
          const Ae = Z(Ve.x, -0.12, 1.15), it = Math.max(0.5, ra.x), At = Pe(1, Math.min(t, we()), Ae) / it, ke = Ie * s / it, St = Et.length > 0, Lt = Xe ? Z(oa.x, 0, St ? 1.2 : 1.06) : 0, Qt = St ? dt * Lt : Ie * (1 + n) * Lt, sa = Math.max(1, w.restHeight ?? Ie), lt = Ie / 2 * At + ke * ct.x, Tt = (Ee / 2 - Ie / 2) * At + ke * Pe(yt.x - ct.x, yt.x * 0.5, gt(0, 0.15, Lt)), he = St ? Math.ceil((Et[Et.length - 1].x - (Ee / 2 - dt)) * Fo.overshoot) + 2 : 0, $e = Math.max(Ee / 2 * At + ke * yt.x, !St && Lt > 1e-3 ? Tt + lt : 0), _e = Ue.pulled?.sx ?? 1, Ft = Ue.pulled?.sy ?? 1, zt = _e === 1 && Ft === 1 ? 0 : Math.max(Ee, Ie) <= Ua.smallUntil ? Ua.smallStretchMax : Ua.stretchMax, be = _ ? Math.ceil(wl(Ie) / 4) + 3 : 0, Fe = w.optics, me = (Fe?.shadow ?? 1) > 0, Ra = (_ ? 34 : 34 * 0.6) * Math.max(0.05, Fe?.shadowSoftness ?? 1) * 1.5, Wa = ((_ ? 22 : 22 * 0.5) * Math.max(0, Fe?.shadowOffset ?? 1) * 1.6 + Ra) / As, Ia = me && (Fe?.shadowSoftness ?? 1) > 1 ? Math.ceil(sa * Ra / As) + 8 : 0, Jt = Fe?.bendMode !== "bezel" ? 0 : Fe.bendDepth === void 0 ? Math.min(0.3 * Math.min(Ee, Ie), 36) : Z(Fe.bendDepth) * Math.min(Ee, Ie) / 2, m = Jt > 0 ? { depth: Jt, bend: (Fe?.refraction ?? 2) * 0.5 * Jt, zoom: Fe?.zoom, split: 0.2 * Math.max(0, Fe?.dispersion ?? 0.6), shine: Fe?.rimShine } : void 0, R = m && m.bend < 0 ? Math.ceil(-m.bend) + 2 : 0, z = (Ot) => Math.max(8, Math.ceil($e * (1 + Ot) - Ee / 2 + 2), be, he, Ia, R), G = (Ot) => Math.max(10, Math.ceil(lt * (1 + Ot) - Ie / 2 + 2), be, Math.ceil(Ia / 3), R), K = z(zt), O = G(zt), C = Math.max(me ? Math.round(sa * Math.max(0.8, Wa + 0.08) + 4) + (Ia ? 8 : 0) : O, R), P = O + (A > 0 || I > 0 ? (h - (Math.ceil(Ie) + O + C) % h) % h : 0), H = A > 0 && !F ? (p - (Math.ceil(Ee) + 2 * K) % p) % p : 0, te = `${K + Ee / 2}px ${P + Ie / 2}px`, xe = _e === 1 && Ft === 1 ? "" : `${(1 / _e).toFixed(6)} ${(1 / Ft).toFixed(6)}`;
          (xe !== J || xe && te !== ee) && (T.style.transformOrigin = ee = te, T.style.scale = J = xe);
          const ue = B.getBoundingClientRect(), j = ve ? Math.floor(ue.left - K) - ft : 0, de = ve ? {
            x: ue.left - K - j,
            y: ue.top - P + ft,
            width: Ee + 2 * (K + ft),
            height: innerHeight + 2 * ft,
            stale: U.stale || j !== U.lx || scrollX !== U.sx || scrollY !== U.sy || U.fill !== ws(Gt) || U.key !== document.documentElement.className
          } : void 0, Le = Z(Ve.x), Be = sa / As, wt = Pe(As * 0.42, 62, Le), mt = et === null ? 999 : et * (lt / (Ie / 2)), bt = st ? st.map((Ot) => Ot * (lt / (Ie / 2))) : void 0, { tint: Ze, blur: It, optics: Qe } = w, na = Math.max(Z(Qe?.light ?? 1, 0, 3), 1e-4), Xt = Ie * 0.34 * Ft * gt(0, 0.15, Lt) * (1 - gt(0.8, 1, Lt)), ya = Math.hypot(lt * Ft, Qt * At * _e / 2) - lt * Ft, Fa = St ? Et.flatMap((Ot, ia) => {
            const aa = Math.min(Rt[ia]?.x ?? 0, 1 + Fo.overshoot), ma = Pe(Fo.seed, 1, gt(0, Math.min(1, Fo.grown + ia * Fo.grownStep), aa)), Zt = Pe(Pe(Et[0].x, Ot.x, Z(Fo.from)), Ot.x, aa);
            if (ot(ia, Zt - Ot.x, ma, Z(aa)), aa <= 1e-3) return [];
            const Dt = sa * Fo.softness * gt(0, 0.15, aa) * (1 - gt(0.8, 1, aa));
            return [{ x: Zt, y: Ot.y, r: Ot.r * ma, k: Dt * (1 - 0.6 * vt) }];
          }) : void 0;
          return {
            // The canvas is placed against the padding box; the glass is measured on the border box.
            left: -K - B.clientLeft,
            top: -P - B.clientTop,
            width: Ee + 2 * K + H,
            height: Ie + P + C,
            // Keep the shadow's fade boundary fixed when a drag expands the canvas.
            room: zt ? { x: K - z(0), top: O - G(0) } : void 0,
            unit: Be,
            cx: K + Ee / 2,
            cy: P + Ie / 2,
            hx: ((Ee / 2 - Qt / 2) * At + ke * yt.x) * _e,
            hy: lt * Ft,
            radius: mt,
            corners: bt,
            bodyX: -Qt / 2 * At * _e,
            droplets: Fa,
            droplet: !St && Lt > 1e-3 ? {
              x: Tt * _e,
              r: lt * Ft,
              k: Pe(Xt, Math.min(Xt, 4 * ya), vt)
            } : void 0,
            // Shading bands deeper than a square corner would meet in diagonal seams: the bevel
            // stays within the corner, and the bend keeps the depth it has on a pill.
            bevel: (et === null ? wt : Math.min(wt, mt / Be * 1.2)) * Math.max(0.05, Qe?.bevel ?? 1),
            band: et === null || Xe ? void 0 : wt * 0.35 * Math.max(0.05, Qe?.bendDepth ?? 1),
            shadow: 0.12 * Pe(0.55, 1, Le) * Math.max(0, Qe?.shadow ?? 1) / na,
            shadowSoftness: 34 * Pe(0.6, 1, Le) * Math.max(0.05, Qe?.shadowSoftness ?? 1),
            shadowOffset: 22 * Pe(0.5, 1, Le) * Math.max(0, Qe?.shadowOffset ?? 1),
            shadowFlush: Qe?.shadowFlush,
            strength: na,
            tune: Qe && {
              rim: Qe.rim,
              rimWidth: Qe.rimWidth,
              fresnel: Qe.fresnel,
              inner: Qe.inner,
              reflection: Qe.reflection,
              caustic: Qe.caustic,
              mirror: Qe.mirror,
              bendCurve: Qe.bendCurve,
              bendDepth: Qe.bendDepth,
              saturation: Qe.saturation,
              frostEdge: Qe.frostEdge
            },
            color: Vo(Me[0], Me[1], tt),
            border: at ? Vo(at[0], at[1], tt) : void 0,
            borderAlpha: ne ? Ce : void 0,
            borderWidth: ne ? Qe?.borderWidth : void 0,
            outline: ne && qe ? { ...qe, width: Math.max(0, Qe?.outlineWidth ?? 1) } : void 0,
            surface: Gt,
            edgeClear: 0.2,
            cursorLight: Qe?.cursorLight ?? !0,
            pointerLight: !0,
            // What the rim of clear glass mirrors: the page around it. Tinted glass mirrors nothing.
            reflection: ne ? {
              height: sa,
              live: E,
              paint: (Ot, ia) => {
                const aa = B.getBoundingClientRect(), ma = { left: aa.left + (aa.width - Ee) / 2 - K, top: aa.top + (aa.height - Ie) / 2 - P, width: Ee + 2 * K + H, height: Ie + P + C };
                Xs(Ot, Ke(aa), ma, ia, {
                  skip: (Zt) => Zt === B || Zt.hasAttribute("data-glass-skip") || !!D && Zt.matches(D),
                  onStale: Yt
                });
              }
            } : void 0,
            refraction: ne ? {
              viewport: de,
              paint: (Ot) => {
                if (de) {
                  clearTimeout(U.timer), U.stale = !1, U.lx = j, U.sx = scrollX, U.sy = scrollY, U.fill = ws(Gt), U.key = document.documentElement.className, Bo(Ot, Ke(ue), {
                    origin: { left: j, top: -ft },
                    region: { left: j, top: -ft, right: j + de.width, bottom: de.height - ft },
                    skip: (Sa) => Sa === B || Sa.hasAttribute("data-glass-skip") || !!D && Sa.matches(D),
                    onStale: X
                  });
                  return;
                }
                Ot.translate(K, P);
                const ia = ws(Gt), aa = ia !== U.fill;
                U.fill = ia, Ot.fillStyle = ia, Ot.fillRect(-K, -P, Ee + 2 * K + H, Ie + P + C);
                const ma = B.getBoundingClientRect(), Zt = ma.left + (ma.width - Ee) / 2, Dt = ma.top + (ma.height - Ie) / 2, Ma = Ot.canvas, Mt = `${Ma.width}:${Ma.height}:${Math.round(Zt * 2)}:${Math.round(Dt * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, Oa = performance.now();
                U.ctx || (U.ctx = U.canvas.getContext("2d"));
                const la = { left: Zt - K, top: Dt - P, right: Zt + Ee + K, bottom: Dt + Ie + C }, Ht = Zt - U.lx + scrollX - U.sx, Da = Dt - U.ly + scrollY - U.sy, ga = U.pinned.filter((Sa) => {
                  const ja = Sa.getBoundingClientRect();
                  return ja.width > 0 && ja.height > 0 && ja.right > la.left && ja.left < la.right && ja.bottom > la.top && ja.top < la.bottom;
                }), Xa = scrollX === U.sx && scrollY === U.sy ? ga.every((Sa) => U.painted.includes(Sa)) : U.rigid && !ga.length && !U.pins.some((Sa) => Sa.right > Ht - K && Sa.left < Ht + Ee + K && Sa.bottom > Da - P && Sa.top < Da + Ie + C), _t = !E && Xa && U.size === `${Ma.width}:${Ma.height}` && Math.abs(Ht) < 0.05 && Math.abs(Da) < 0.05, Pt = Ot.getTransform(), Ja = Mt !== U.key, Na = !E && U.ex + U.ey > 0 && Xa && Pt.a === U.a && Pt.d === U.d && Ht - K > U.box.left - 0.05 && Da - P > U.box.top - 0.05 && Ht + Ee + K < U.box.right + 0.05 && Da + Ie + C < U.box.bottom + 0.05, no = U.scrolled;
                U.scrolled = !1;
                const qa = U.under > 0 && Oa - U.under < 80;
                U.near !== Ue.near && (U.near = Ue.near, U.stale = !0);
                const co = Oa - U.at > (E || qa ? 12 : 120), Co = _t && no, Va = !!U.ctx && (U.stale || (Na && !qa ? aa : Ja && !_t || co && !Co));
                if (clearTimeout(U.timer), U.timer = 0, U.ctx && Va) {
                  U.stale = !1, U.key = Mt, U.at = Oa, U.size = `${Ma.width}:${Ma.height}`, U.lx = Zt, U.ly = Dt, U.sx = scrollX, U.sy = scrollY;
                  const Sa = E ? 0 : A, ja = E ? 0 : I, po = Math.round(Sa * Pt.a), Io = Math.round(ja * Pt.d);
                  U.ex = po, U.ey = Io, U.a = Pt.a, U.d = Pt.d, U.e = Pt.e, U.f = Pt.f, U.box = { left: -K - Sa, top: -P - ja, right: Ee + K + Sa, bottom: Ie + C + ja };
                  const qs = { left: la.left - Sa, top: la.top - ja, right: la.right + Sa, bottom: la.bottom + ja };
                  (U.canvas.width !== Ma.width + 2 * po || U.canvas.height !== Ma.height + 2 * Io) && (U.canvas.width = Ma.width + 2 * po, U.canvas.height = Ma.height + 2 * Io);
                  const uo = U.ctx;
                  uo.setTransform(1, 0, 0, 1, 0, 0), uo.clearRect(0, 0, U.canvas.width, U.canvas.height), uo.setTransform(Pt.a, Pt.b, Pt.c, Pt.d, Pt.e + po, Pt.f + Io);
                  const _o = { pinned: [], touched: !1, loose: !1 };
                  Bo(uo, Ke(ma), {
                    origin: { left: Zt, top: Dt },
                    region: qs,
                    // (What is pinned to the viewport is pictured where the glass itself is, not in the room around it.)
                    pinnedIn: la,
                    skip: (Ao) => Ao === B || Ao.hasAttribute("data-glass-skip") || !!Ue.near?.includes(Ao) || !!D && Ao.matches(D),
                    onStale: () => {
                      U.stale = !0, Ue.dirty = !0, fe.wake();
                    },
                    found: _o
                  }), U.pinned = _o.pinned, U.rigid = !_o.loose, U.painted = [], U.pins = [];
                  for (const Ao of _o.touched ? _o.pinned : []) {
                    const yo = Ao.getBoundingClientRect();
                    yo.width > 0 && yo.height > 0 && yo.right > la.left && yo.left < la.right && yo.bottom > la.top && yo.top < la.bottom && (U.painted.push(Ao), U.pins.push({ left: yo.left - Zt, top: yo.top - Dt, right: yo.right - Zt, bottom: yo.bottom - Dt }));
                  }
                }
                Ot.save(), Ot.setTransform(1, 0, 0, 1, 0, 0);
                const Za = Na && !Va, Eo = Za ? -Math.round(U.ex + U.a * Ht + U.e - Pt.e) : -U.ex, es = Za ? -Math.round(U.ey + U.d * Da + U.f - Pt.f) : -U.ey;
                Ot.drawImage(U.canvas, Eo, es), Ot.restore(), (Za ? !_t || !no && Oa - U.at > c.after : Co && co && !Va) && Tl(
                  (Sa) => U.timer = Sa,
                  () => {
                    U.stale = !0, Ue.repaint = !0, fe.wake();
                  }
                );
                const wo = `${Ma.width}:${Ma.height}:${Eo}:${es}`, ka = wo !== U.read;
                return U.read = wo, Za && ka && Yr.markMoved(Oa), Va || aa || ka;
              },
              refract: Pe(44, 37, Le) * Math.max(0, Qe?.refraction ?? 1),
              magnify: Math.max(0, Qe?.magnify ?? 0),
              dispersion: Math.max(0, Qe?.dispersion ?? 0.12),
              blurCenter: Math.max(0, Qe?.clearBlur ?? 0.35),
              blurEdge: Math.max(0, Qe?.clearBlurEdge ?? 2.2),
              frost: Z(Ct ? Qe?.dark?.tint ?? Ze : Ze),
              blur: It,
              blurMix: Qe?.frostMix,
              radial: Qe?.bendMode === "radial" ? 0.065 * Math.max(0, Qe?.refraction ?? 1) : void 0,
              bezel: m
            } : void 0,
            screenX: ue.left + ue.width / 2,
            screenY: ue.top + ue.height / 2,
            // The host's scale on screen (its own and its ancestors'), without a pull's stretch, which the canvas undoes.
            scale: ue.width / Math.max(Ee * _e, 1e-3)
          };
        },
        drawn: () => {
          ur.get(T)?.(), !pt && (pt = !0, B.dataset.glassReady = "");
        },
        lost: () => {
          delete B.dataset.glassReady, Ue.grow = 1;
        }
      }, $t = () => B.matches(":disabled, [aria-disabled='true']"), Yt = () => {
        Ue.dirty = !0, fe.wake();
      };
      k = Yt, b = () => {
        !_ || B.matches(":disabled") || (Xe && w.droplet === "merged" && oa.x >= u ? ha = !0 : rt(), Yt());
      }, f = () => {
        !_ || B.matches(":disabled") || (He && (yt.v += r.x, ct.v += r.y), jt = Math.max(0, w.pulseHold ?? i), fe.light(Ue), Yt());
      }, M.set(B, () => {
        fe.light(Ue), Yt();
      });
      const Aa = () => M.delete(B), ba = () => {
        !_ || $t() || (ce = !0, fe.wake());
      }, xa = () => {
        ce = !1, fe.wake();
      }, wa = (Se) => {
        !_ || Se.pointerType !== "mouse" || $t() || (He = !0, Yt());
      }, Ea = () => {
        ce = !1, He = !1, Yt();
      }, fa = (Y ? B.closest(Y) : null) ?? B;
      fa !== B && (Ue.pressArea = fa), fa.addEventListener("pointerdown", ba), fa.addEventListener("pointerup", xa), fa.addEventListener("pointercancel", xa), fa.addEventListener("pointerenter", wa), fa.addEventListener("pointerleave", Ea);
      const Ga = E ? null : B.parentElement?.closest("[data-glass-frozen]");
      let La = !1;
      const _a = () => {
        Ue.visible = La && Ga?.getAttribute("data-glass-frozen") !== "true", Yt();
      }, za = new IntersectionObserver(([Se]) => {
        La = Se.isIntersecting, _a();
      });
      za.observe(B);
      const Ka = new ResizeObserver(() => {
        ve && (U.stale = !0), Yt();
      });
      Ka.observe(B);
      const lo = () => {
        U.stale = !0, Ue.repaint = !0, fe.wake();
      }, X = () => {
        clearTimeout(U.timer), U.timer = window.setTimeout(lo, c.after);
      }, re = ve ? () => {
        Ue.repaint = !0, fe.wake(), pt && X();
      } : Yt;
      B.addEventListener("glass-measure", re);
      const ae = new MutationObserver(_a);
      Ga && ae.observe(Ga, { attributes: !0, attributeFilter: ["data-glass-frozen"] }), ae.observe(B, {
        childList: !0,
        attributes: !0,
        attributeFilter: ["class", "disabled", "aria-pressed", "aria-checked", "aria-selected", "aria-expanded", "data-state"]
      });
      let De = 0;
      const Oe = (Se) => {
        const Ae = Se.target instanceof Element ? Se.target : null;
        if (ve && Ae) {
          if (Ae.closest("[data-glass-skip]")) return;
          U.stale = !0;
        }
        if (!Ae && Ne) {
          clearTimeout(De), Ue.visible && (De = window.setTimeout(lo, 100));
          return;
        }
        if (!Ae) U.scrolled = !0;
        else if (Ae.contains(B)) U.stale = !0;
        else {
          const it = Ae.getBoundingClientRect(), At = T.getBoundingClientRect();
          if (!(it.right > At.left && it.left < At.right && it.bottom > At.top && it.top < At.bottom)) return;
          U.under = performance.now(), clearTimeout(U.followTimer), U.followTimer = window.setTimeout(() => {
            U.followTimer = 0, U.under = 0, U.stale = !0, Ue.repaint = !0, fe.wake();
          }, 48);
        }
        Ue.repaint = !0, fe.wake();
      };
      ne && (addEventListener("scroll", Oe, { passive: !0, capture: !0 }), B.addEventListener("glass-refresh", lo)), fe.add(Ue), q(() => {
        if (fe.remove(Ue), clearTimeout(De), clearTimeout(U.timer), clearTimeout(U.followTimer), za.disconnect(), Ka.disconnect(), B.removeEventListener("glass-measure", re), ae.disconnect(), removeEventListener("scroll", Oe, { capture: !0 }), B.removeEventListener("glass-refresh", lo), fa.removeEventListener("pointerdown", ba), fa.removeEventListener("pointerup", xa), fa.removeEventListener("pointercancel", xa), fa.removeEventListener("pointerenter", wa), fa.removeEventListener("pointerleave", Ea), !B.closest("[data-glass-leaving]")) {
          ge.clearRect(0, 0, T.width, T.height), delete B.dataset.glassReady, delete B.dataset.glassTone, B.style.removeProperty("--glass-bend");
          for (const Se of Et) for (const Ae of ["--glass-drop-x", "--glass-drop-size", "--glass-drop-out"]) Se.el.style.removeProperty(Ae);
          T.style.scale = "";
        }
        k = null, f = null, b = null, Aa();
      });
    }, { flush: "post" }), (T, d) => (L(), V("canvas", {
      ref_key: "canvasRef",
      ref: v,
      "aria-hidden": "true",
      style: { position: "absolute", "z-index": "-1", "max-width": "none", "pointer-events": "none", width: "0", height: "0" }
    }, null, 512));
  }
});
function dr(e) {
  if (Array.isArray(e)) {
    const t = e.flatMap((a) => {
      const s = dr(a);
      return Array.isArray(s) ? s : s == null || s === !1 ? [] : [s];
    });
    return t.length === 1 ? t[0] : t;
  }
  return rr(e) ? e.type === Ji ? String(e.children ?? "") : e.type === el ? null : e.type === Vt ? dr(e.children) : e : e;
}
function ln(e, t) {
  if (Object.is(e, t)) return !0;
  if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((o, n) => ln(o, t[n]));
  if (!rr(e) || !rr(t) || e.type !== t.type || e.key !== t.key) return !1;
  const a = e.props ?? {}, s = t.props ?? {};
  for (const o of /* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(s)])) {
    const n = a[o], i = s[o];
    if (o === "icon") {
      if (!ln(n, i)) return !1;
    } else if ((n === null || typeof n != "object") && (i === null || typeof i != "object") && !Object.is(n, i) && !(typeof n == "function" && typeof i == "function"))
      return !1;
  }
  return typeof e.children == "string" || typeof t.children == "string" ? e.children === t.children : Array.isArray(e.children) && Array.isArray(t.children) ? ln(e.children, t.children) : !0;
}
const Bs = Ut({
  name: "GlassSwap",
  props: { content: null },
  setup(e, { slots: t }) {
    let a, s = 0, o = !1;
    return () => {
      const n = dr(e.content ?? t.default?.());
      if (Array.isArray(n)) return n.map((i, u) => Ba(Bs, { key: u, content: i }));
      if (o && !ln(a, n) && s++, o = !0, a = n, !s || n == null || typeof n == "boolean") return n;
      if (typeof n == "string" || typeof n == "number") {
        const i = String(n);
        return [
          Ba(
            "span",
            { key: s, "aria-hidden": !0 },
            Array.from(i, (u, r) => Ba("span", { key: r, "data-glass-letter": "", style: { "--glass-c": r } }, u))
          ),
          Ba("span", { class: "sr-only" }, i)
        ];
      }
      return Ba("span", { key: s, "data-glass-in": "", style: { display: "inline-flex" } }, [n]);
    };
  }
}), rs = /* @__PURE__ */ Ut({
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
    const t = e, a = Ws(), s = Te(() => t.material ?? t.variant ?? "clear"), o = {
      sm: "h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",
      md: "h-10 gap-2 px-5 text-sm [&_svg]:size-4",
      lg: "h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",
      xl: "h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"
    }, n = {
      // Text follows the glass's own tone once it draws, so it reads on any backdrop.
      clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
      tinted: ""
    }, i = () => `inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(String(a.class ?? "")) ? "" : "rounded-full"} font-semibold whitespace-nowrap select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${o[t.size]} ${n[s.value]}`;
    return (u, r) => (L(), je(N(Ec), {
      "data-glass-host": "",
      class: ze(["glass-native", i()]),
      "data-glass-tempo": e.tempo,
      type: e.type,
      disabled: e.disabled
    }, kn({
      default: Re(() => [
        Ge(To, {
          material: s.value,
          tint: e.tint,
          pull: e.pull,
          swell: e.swell,
          live: e.live
        }, null, 8, ["material", "tint", "pull", "swell", "live"]),
        u.$slots.icon && e.iconPosition === "start" ? (L(), je(N(Bs), { key: 0 }, {
          default: Re(() => [
            Bt(u.$slots, "icon")
          ]),
          _: 3
        })) : Ye("", !0),
        Ge(N(Bs), null, {
          default: Re(() => [
            Bt(u.$slots, "default")
          ]),
          _: 3
        }),
        u.$slots.icon && e.iconPosition === "end" ? (L(), je(N(Bs), { key: 1 }, {
          default: Re(() => [
            Bt(u.$slots, "icon")
          ]),
          _: 3
        })) : Ye("", !0)
      ]),
      _: 2
    }, [
      u.$slots.render ? {
        name: "render",
        fn: Re((l) => [
          Bt(u.$slots, "render", pn(mn(l)))
        ]),
        key: "0"
      } : void 0
    ]), 1032, ["class", "data-glass-tempo", "type", "disabled"]));
  }
}), El = { seconds: 0.45, closeSeconds: 0.45, ease: [0.645, 0.045, 0.355, 1] }, Id = { seconds: 0.3, closeSeconds: 0.25 }, Od = 300, Kr = { bounce: 20, flat: 35 }, Nn = { stiffness: 545, bounce: 35, flat: 47 }, jr = 10, Zr = 18, Dd = 0.6, Nd = 10.25, Ud = {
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
}, Wd = { tintColor: "#000000", borderColor: "#ffffff", borderAlpha: 0.79 }, Gd = { y: 256 }, hr = "[data-glass-accordion-item]", Xd = { x: 320, y: 256 }, fr = "[data-glass-accordion-item],[data-glass-accordion-control]", Hd = "px-6 rounded-none first:rounded-t-[18px] last:rounded-b-[18px] data-[open]:my-[10px] data-[open]:rounded-[18px] [[data-open]+&]:rounded-t-[18px] has-[+[data-open]]:rounded-b-[18px] [[data-closed]+&]:data-[closed]:-mt-px", _d = "border border-black/8 bg-white/(--glass-accordion-tint) text-neutral-900 backdrop-blur-(--glass-accordion-blur) backdrop-saturate-150 dark:border-white/8 dark:bg-black/(--glass-accordion-tint) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", qd = "transition-[opacity,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:blur-[2px] group-data-[starting-style]/panel:opacity-0 group-data-[starting-style]/panel:blur-[2px] motion-reduce:blur-none! motion-reduce:transition-none", Vd = "group/item w-fit max-w-full rounded-[28px]", Yd = "bg-white/(--glass-accordion-tint) text-neutral-900 ring-1 ring-black/8 backdrop-blur-(--glass-accordion-blur) backdrop-saturate-150 dark:bg-black/(--glass-accordion-tint) dark:text-white dark:ring-white/8 data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", Kd = "flex w-max max-w-[calc(100cqw-3rem)] rounded-[inherit] group-data-[open]/item:absolute group-data-[open]/item:start-0 group-data-[open]/item:top-0", Rl = "flex box-border min-h-14 w-full min-w-0 origin-left cursor-pointer items-center gap-3 rounded-[inherit] py-2.5 ps-3.5 pe-8 text-left text-base font-medium whitespace-normal text-balance @max-[20rem]:pe-4 @max-[20rem]:gap-2 outline-none transition-[opacity,scale,visibility] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] group-data-[open]/item:invisible group-data-[open]/item:scale-90 group-data-[open]/item:opacity-0 group-data-[open]/item:delay-[0s,0s,150ms] group-data-[open]/item:duration-[150ms,150ms,0s] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 motion-reduce:group-data-[open]/item:scale-100 rtl:origin-right", jd = Rl + " delay-[200ms,200ms,0s] duration-[300ms,300ms,0s] ease-out", Zd = Rl + " delay-[150ms,150ms,0s] duration-[150ms,150ms,0s] ease-[cubic-bezier(0.23,1,0.32,1)]", Qd = "group/panel absolute start-0 top-0 w-max max-w-[min(25rem,100cqw-3rem)] rounded-[inherit] outline-none transition-[visibility] duration-[450ms] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] data-[open]:relative data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none", Jd = "group/panel absolute start-0 top-0 w-max max-w-[min(25rem,100cqw-3rem)] rounded-[inherit] outline-none transition-[visibility] duration-[250ms] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] data-[open]:relative data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none", eh = "flex flex-col gap-3 p-7 text-base text-pretty transition-[opacity,translate] delay-150 duration-[400ms] ease-out group-data-[closed]/panel:translate-y-4 group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:delay-0 group-data-[closed]/panel:duration-150 group-data-[starting-style]/panel:translate-y-4 group-data-[starting-style]/panel:opacity-0 motion-reduce:group-data-[closed]/panel:translate-y-0 motion-reduce:group-data-[starting-style]/panel:translate-y-0", th = "flex flex-col gap-3 p-7 text-base text-pretty transition-[opacity,translate] delay-100 duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-data-[closed]/panel:translate-y-4 group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:delay-0 group-data-[closed]/panel:duration-[120ms] group-data-[starting-style]/panel:translate-y-4 group-data-[starting-style]/panel:opacity-0 motion-reduce:group-data-[closed]/panel:translate-y-0 motion-reduce:group-data-[starting-style]/panel:translate-y-0", Qr = "inline-flex shrink-0 scale-90 opacity-0 transition-[opacity,scale] duration-150 ease-out data-[shown]:scale-100 data-[shown]:opacity-100 data-[shown]:duration-[250ms,150ms] motion-reduce:scale-100", Yo = (e) => `${e.toFixed(2)}px`, Ls = (e, t) => e.querySelector(`:scope > [data-glass-accordion-clip] > [data-glass-accordion-${t}]`);
function Cl(e) {
  let t = !1, a = null, s = 0, o = 0;
  const n = (i) => {
    const u = Math.min(0.064, Math.max(0, (i - o) / 1e3));
    o = i, t = e(u), s = t ? requestAnimationFrame(n) : 0;
  };
  return {
    run() {
      if (t) return;
      t = !0;
      const i = So();
      i ? a = i.drive((u) => t = e(u)) : (o = performance.now(), s = requestAnimationFrame(n));
    },
    stop() {
      a?.(), cancelAnimationFrame(s);
    }
  };
}
function bn(e, t, a) {
  for (const s of e) {
    const o = s.getBoundingClientRect(), n = `${o.left.toFixed(2)}|${o.top.toFixed(2)}|${o.width.toFixed(2)}|${o.height.toFixed(2)}`;
    !t.has(s) && n === a.get(s) || (a.set(s, n), s.dispatchEvent(new Event("glass-measure")));
  }
}
function ah(e, t, a, s) {
  const o = (i, u, r) => 3 * i * r * (1 - r) ** 2 + 3 * u * r * r * (1 - r) + r ** 3, n = (i, u, r) => 3 * i * (1 - r) ** 2 + 6 * (u - i) * r * (1 - r) + 3 * (1 - u) * r * r;
  return (i) => {
    if (i <= 0) return 0;
    if (i >= 1) return 1;
    let u = i;
    for (let r = 0; r < 8; r++) {
      const l = n(e, a, u);
      if (Math.abs(l) < 1e-6) break;
      u = Math.min(1, Math.max(0, u - (o(e, a, u) - i) / l));
    }
    return o(t, s, u);
  };
}
const Al = ah(...El.ease), Jr = () => ({ from: 0, to: 0, x: 0, t: 0, d: 0, k: 1 });
function ei(e, t, a, s) {
  const o = e.t < e.d && Math.abs(a - e.from) < 0.5, n = e.d > 0 ? Al(Math.min(1, e.t / e.d)) : 1;
  e.k = o ? Math.min(1, Math.max(0, n * e.k + (1 - e.k))) : 1, e.from = e.x = t, e.to = a, e.t = 0, e.d = (a >= t ? s.seconds : s.closeSeconds) * e.k;
}
function ti(e, t) {
  return e.t += t, e.t >= e.d ? (e.x = e.to, !1) : (e.x = e.from + (e.to - e.from) * Al(e.t / e.d), !0);
}
function oh(e, t, a) {
  const s = /* @__PURE__ */ new WeakMap(), o = /* @__PURE__ */ new WeakMap(), n = window.matchMedia("(prefers-reduced-motion: reduce)");
  let i = "";
  const u = (M) => [...e.querySelectorAll(M)].filter((w) => w.closest("[data-glass-accordion]") === e), r = (M, w) => {
    M.style.width = w.moving ? Yo(w.width.x) : "", M.style.height = w.moving ? Yo(w.height.x) : "";
  }, l = Cl((M) => {
    const w = u(fr), v = /* @__PURE__ */ new Set();
    let y = !1;
    for (const g of w) {
      const S = s.get(g);
      if (!S?.moving) continue;
      const k = ti(S.width, M), f = ti(S.height, M);
      S.moving = k || f, r(g, S), v.add(g), y ||= S.moving;
    }
    return bn(w, v, o), y;
  }), c = (M) => {
    const w = u(hr), v = w.map((d) => ({ value: d.getAttribute("data-glass-accordion-item") ?? "", disabled: d.hasAttribute("data-disabled") })).filter((d) => d.value), y = JSON.stringify(v);
    y !== i && (i = y, t(v));
    const g = /* @__PURE__ */ new Set();
    let S = null, k = null, f = !1;
    for (const d of w) {
      const x = d.hasAttribute("data-open"), E = s.get(d);
      if (!E) {
        s.set(d, { open: x, width: Jr(), height: Jr(), moving: !1 });
        continue;
      }
      if (x === E.open) continue;
      E.open = x, x ? S = d : k = d, x && kl(d);
      const A = Ls(d, "heading"), I = Ls(d, "panel"), F = x ? A : I, D = x ? I : A, Y = !!D && !M && !n.matches;
      if (D && Y) {
        const oe = F ?? D, _ = E.moving ? { width: E.width.x, height: E.height.x } : { width: oe.offsetWidth, height: oe.offsetHeight }, Q = a() ? Id : El;
        ei(E.width, _.width, D.offsetWidth, Q), ei(E.height, _.height, D.offsetHeight, Q);
      }
      E.moving = Y, r(d, E), g.add(d), f ||= E.moving;
    }
    bn(u(fr), g, o), f && l.run();
    const b = document.activeElement;
    if (!(b instanceof HTMLElement) || !e.contains(b)) return;
    const T = !!b.closest("[data-glass-accordion-heading]");
    S && T ? Ls(S, "panel")?.focus({ preventScroll: !0 }) : k && !T && !w.some((d) => d.hasAttribute("data-open")) && Ls(k, "heading")?.querySelector("button")?.focus({ preventScroll: !0 });
  };
  c(!0);
  const h = (M) => M instanceof HTMLElement && (M.matches("[data-glass-accordion-item],[data-glass-accordion-panel]") || !!M.querySelector(hr)), p = new MutationObserver((M) => {
    M.some((w) => w.type === "attributes" || [...w.addedNodes, ...w.removedNodes].some(h)) && c(!1);
  });
  return p.observe(e, { subtree: !0, childList: !0, attributes: !0, attributeFilter: ["data-open", "data-disabled"] }), () => {
    p.disconnect(), l.stop();
  };
}
const Es = (e) => ({ x: e, v: 0, to: e });
function ai(e, t, a, s) {
  if (e.x === e.to && e.v === 0) return !1;
  const o = Math.max(1, Math.ceil(s / 25e-5)), n = s / o;
  for (let i = 0; i < o; i++)
    e.v += (-t * (e.x - e.to) - a * e.v) * n, e.x += e.v * n;
  return Math.abs(e.x - e.to) < 0.05 && Math.abs(e.v) < 0.5 ? (e.x = e.to, e.v = 0, !1) : !0;
}
function sh(e, t) {
  const a = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new WeakMap(), o = window.matchMedia("(prefers-reduced-motion: reduce)"), n = () => [...e.children].filter((h) => h.hasAttribute("data-glass-accordion-item")), i = (h) => Ls(h, "panel"), u = (h, p) => {
    const M = h.style;
    if (p.marginTop.x !== p.marginTop.to || p.marginBottom.x !== p.marginBottom.to || p.top.x !== p.top.to || p.bottom.x !== p.bottom.to) {
      const y = Yo(Math.max(0, p.top.x)), g = Yo(Math.max(0, p.bottom.x));
      M.marginTop = Yo(p.marginTop.x), M.marginBottom = Yo(p.marginBottom.x), M.borderTopLeftRadius = M.borderTopRightRadius = y, M.borderBottomLeftRadius = M.borderBottomRightRadius = g;
    } else
      M.marginTop = M.marginBottom = M.borderTopLeftRadius = M.borderTopRightRadius = M.borderBottomLeftRadius = M.borderBottomRightRadius = "";
    const v = i(h);
    v && (v.style.height = p.settled ? "" : Yo(Math.max(0, p.height.x)), v.style.marginBottom = p.settled || p.height.x >= 0 ? "" : Yo(p.height.x));
  }, r = Cl((h) => {
    const { k: p, c: M } = t(), w = n(), v = /* @__PURE__ */ new Set();
    let y = !1;
    for (const g of w) {
      const S = a.get(g);
      if (!S) continue;
      const k = [S.height, S.marginTop, S.marginBottom, S.top, S.bottom], f = k.map((x) => x.x), b = ai(S.height, p, M, h), T = [S.marginTop, S.marginBottom, S.top, S.bottom].map((x) => ai(x, p, M, h)).some(Boolean), d = !b && S.height.to > 0 && !S.settled;
      d && (S.settled = !0), u(g, S), (d || k.some((x, E) => x.x !== f[E])) && v.add(g), y ||= b || T;
    }
    return bn(w, v, s), y;
  }), l = (h) => {
    const p = n(), M = p.map((y) => y.hasAttribute("data-open")), w = /* @__PURE__ */ new Set();
    let v = !1;
    p.forEach((y, g) => {
      const S = g > 0 && M[g - 1], k = g < p.length - 1 && M[g + 1], f = {
        marginTop: M[g] ? jr : g === 0 || S ? 0 : -1,
        marginBottom: M[g] ? jr : 0,
        top: M[g] || g === 0 || S ? Zr : 0,
        bottom: M[g] || g === p.length - 1 || k ? Zr : 0
      }, b = i(y);
      let T = a.get(y);
      if (!T) {
        T = { height: Es(0), settled: M[g], open: M[g], marginTop: Es(f.marginTop), marginBottom: Es(f.marginBottom), top: Es(f.top), bottom: Es(f.bottom) }, a.set(y, T);
        return;
      }
      M[g] && !T.open && !h && !o.matches && kl(y), T.open = M[g], T.marginTop.to = f.marginTop, T.marginBottom.to = f.marginBottom, T.top.to = f.top, T.bottom.to = f.bottom, M[g] ? T.settled || (T.height.to = b?.firstElementChild?.offsetHeight ?? 0) : (T.settled && (T.height.x = b?.offsetHeight ?? 0, T.height.v = 0, T.settled = !1), T.height.to = 0);
      const d = [T.height, T.marginTop, T.marginBottom, T.top, T.bottom], x = h || o.matches;
      if (x) {
        for (const A of d)
          A.x = A.to, A.v = 0;
        M[g] && (T.settled = !0);
      }
      const E = d.some((A) => A.x !== A.to || A.v !== 0);
      u(y, T), (E || x) && w.add(y), v ||= E;
    }), bn(p, w, s), v && r.run();
  };
  l(!0);
  const c = new MutationObserver((h) => {
    h.some((p) => p.type === "attributes" || [...p.addedNodes, ...p.removedNodes].some((M) => M instanceof HTMLElement && (M.hasAttribute("data-glass-accordion-item") || M.hasAttribute("data-glass-accordion-panel")))) && l(!1);
  });
  return c.observe(e, { subtree: !0, childList: !0, attributes: !0, attributeFilter: ["data-open"] }), () => {
    c.disconnect(), r.stop();
  };
}
const nh = ["role"], rh = {
  key: 0,
  "aria-hidden": "true",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "1.5",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  class: "pointer-events-none size-7 shrink-0"
}, ih = {
  key: 1,
  "aria-hidden": "true",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  class: "pointer-events-none mt-1 size-4 shrink-0 opacity-60 transition-transform duration-200 group-aria-expanded/trigger:rotate-180 motion-reduce:transition-none"
}, lh = { key: 0 }, ch = {
  key: 0,
  class: "absolute top-0 right-0 flex flex-col gap-2"
}, uh = ["data-shown"], dh = ["data-shown"], wv = /* @__PURE__ */ Ut({
  __name: "GlassAccordion",
  props: /* @__PURE__ */ so({
    items: {},
    multiple: { type: Boolean },
    variant: { default: "pills" },
    bounce: { type: Boolean, default: !0 },
    tint: { default: Dd },
    blur: { default: Nd },
    optics: {},
    tempo: {}
  }, {
    modelValue: { default: () => [] },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, a = fo(e, "modelValue"), s = Kt(), o = Kt(), n = Kt([]), i = Rr(() => t.tempo), u = Te(() => i() === "quick"), r = wc(), l = Te(() => t.variant === "tiles"), c = Te(() => ({
      ...Ud,
      ...t.optics,
      dark: {
        ...Wd,
        tint: t.tint,
        ...t.optics?.borderColor ? { borderColor: t.optics.borderColor } : null,
        ...t.optics?.borderAlpha !== void 0 ? { borderAlpha: t.optics.borderAlpha } : null,
        ...t.optics?.dark
      }
    })), h = Te(() => ({
      "--glass-accordion-tint": Math.min(1, Math.max(0, t.tint)) * 100 + "%",
      "--glass-accordion-blur": Math.max(0, t.blur) + "px"
    }));
    ht([s, o, l], ([v, y, g], S, k) => {
      const f = g ? y : v?.querySelector("[data-accordion-root]");
      if (!f) return;
      k(g ? sh(f, () => u.value ? { k: Nn.stiffness, c: t.bounce ? Nn.bounce : Nn.flat } : { k: Od, c: t.bounce ? Kr.bounce : Kr.flat }) : oh(f, (T) => {
        n.value = T;
      }, () => u.value));
    }, { flush: "post" });
    function p(v) {
      let y = n.value.findIndex((g) => a.value.includes(g.value));
      if (y !== -1) {
        do
          y += v;
        while (n.value[y]?.disabled);
        return n.value[y];
      }
    }
    function M(v) {
      const y = p(v);
      y && r.setValue([y.value]);
    }
    function w(v) {
      l.value || !a.value.length || v?.defaultPrevented || r.closeAll() && v?.preventDefault();
    }
    return (v, y) => (L(), V("div", {
      ref_key: "root",
      ref: s,
      class: "w-full min-w-0 max-w-lg [overflow-wrap:anywhere]"
    }, [
      Ge(N(yc), {
        modelValue: a.value,
        "onUpdate:modelValue": y[1] || (y[1] = (g) => a.value = g),
        controller: N(r),
        multiple: e.multiple,
        "data-accordion-root": "",
        "data-glass-accordion": l.value ? void 0 : "",
        class: ze(l.value ? "flex w-full flex-col" : "@container relative isolate w-full"),
        onKeydown: tl(w, ["esc"])
      }, {
        default: Re(() => [
          W("div", {
            ref_key: "itemList",
            ref: o,
            role: l.value ? void 0 : "list",
            class: ze(l.value ? "contents" : "flex flex-col items-start gap-3")
          }, [
            (L(!0), V(Vt, null, pa(e.items, (g) => (L(), je(N(Mc), {
              key: g.value,
              value: g.value,
              disabled: g.disabled,
              role: l.value ? void 0 : "listitem",
              "data-glass-host": "",
              "data-glass-accordion-item": l.value ? "" : g.value,
              class: ze(l.value ? [N(Hd), N(_d)] : [N(Vd), N(Yd)]),
              style: Je(h.value)
            }, {
              default: Re(() => [
                Ge(To, {
                  material: "clear",
                  tint: e.tint,
                  blur: e.blur,
                  swell: !1,
                  slack: l.value ? N(Gd) : N(Xd),
                  except: l.value ? N(hr) : N(fr),
                  optics: c.value
                }, null, 8, ["tint", "blur", "slack", "except", "optics"]),
                y[4] || (y[4] = W("span", {
                  "aria-hidden": "true",
                  class: "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_1px_2px_rgb(0_0_0/0.05)]",
                  style: { zIndex: -2 }
                }, null, -1)),
                W("div", {
                  "data-glass-accordion-clip": "",
                  class: ze(l.value ? "contents" : "relative size-full overflow-hidden rounded-[inherit]")
                }, [
                  Ge(N(kc), {
                    "data-glass-accordion-heading": l.value ? void 0 : "",
                    class: ze(l.value ? "flex" : N(Kd))
                  }, {
                    default: Re(() => [
                      Ge(N(Sc), {
                        class: ze(["glass-native", l.value ? "group/trigger flex flex-1 cursor-pointer items-start justify-between gap-4 rounded-lg py-2.5 text-left text-base font-semibold outline-none hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] data-[disabled]:cursor-not-allowed data-[disabled]:no-underline data-[disabled]:opacity-40" : u.value ? N(Zd) : N(jd)])
                      }, {
                        default: Re(() => [
                          l.value ? Ye("", !0) : (L(), V("svg", rh, [...y[2] || (y[2] = [
                            W("circle", {
                              cx: "12",
                              cy: "12",
                              r: "10"
                            }, null, -1),
                            W("path", { d: "M8 12h8M12 8v8" }, null, -1)
                          ])])),
                          da(" " + We(g.title) + " ", 1),
                          l.value ? (L(), V("svg", ih, [...y[3] || (y[3] = [
                            W("path", { d: "m6 9 6 6 6-6" }, null, -1)
                          ])])) : Ye("", !0)
                        ]),
                        _: 2
                      }, 1032, ["class"])
                    ]),
                    _: 2
                  }, 1032, ["data-glass-accordion-heading", "class"]),
                  Ge(N(Tc), {
                    "data-glass-accordion-panel": "",
                    tabindex: l.value ? void 0 : -1,
                    class: ze(l.value ? ["group/panel overflow-hidden transition-[visibility] data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none", u.value ? "duration-400" : "duration-700"] : u.value ? N(Jd) : N(Qd))
                  }, {
                    default: Re(() => [
                      W("div", {
                        class: ze(l.value ? ["pb-2.5 text-base leading-relaxed text-current/70", N(qd)] : u.value ? N(th) : N(eh))
                      }, [
                        l.value ? Ye("", !0) : (L(), V("strong", lh, We(g.title), 1)),
                        Bt(v.$slots, g.value, {}, () => [
                          da(We(g.content), 1)
                        ])
                      ], 2)
                    ]),
                    _: 2
                  }, 1032, ["tabindex", "class"])
                ], 2)
              ]),
              _: 2
            }, 1032, ["value", "disabled", "role", "data-glass-accordion-item", "class", "style"]))), 128))
          ], 10, nh),
          l.value ? Ye("", !0) : (L(), V("div", ch, [
            (L(), V(Vt, null, pa([{ label: "上一项", icon: "↑", offset: -1 }, { label: "下一项", icon: "↓", offset: 1 }], (g) => W("span", {
              key: g.label,
              "data-shown": a.value.length ? "" : void 0,
              class: ze(N(Qr))
            }, [
              Ge(rs, {
                "data-glass-accordion-control": "",
                class: "w-9 px-0",
                size: "sm",
                "aria-label": g.label,
                inert: !a.value.length,
                disabled: !p(g.offset),
                onClick: (S) => M(g.offset)
              }, {
                default: Re(() => [
                  da(We(g.icon), 1)
                ]),
                _: 2
              }, 1032, ["aria-label", "inert", "disabled", "onClick"])
            ], 10, uh)), 64)),
            W("span", {
              "data-shown": a.value.length ? "" : void 0,
              class: ze(N(Qr))
            }, [
              Ge(rs, {
                "data-glass-accordion-control": "",
                class: "w-9 px-0",
                size: "sm",
                "aria-label": "关闭",
                inert: !a.value.length,
                onClick: y[0] || (y[0] = (g) => w())
              }, {
                default: Re(() => [...y[5] || (y[5] = [
                  da("×", -1)
                ])]),
                _: 1
              }, 8, ["inert"])
            ], 10, dh)
          ]))
        ]),
        _: 3
      }, 8, ["modelValue", "controller", "multiple", "data-glass-accordion", "class"])
    ], 512));
  }
}), Ro = Math.PI * 2, { sin: mo, cos: Do, sqrt: Un } = Math, oi = [0.72, 0.94, 0.82, 0.96, 0.52], cn = /* @__PURE__ */ new Set();
let ms = 0;
const si = 1e3 / 60;
let Fs = 0;
function Ll(e) {
  ms = requestAnimationFrame(Ll), !(e + 0.5 < Fs) && (Fs = (e - Fs >= si ? e : Fs) + si, cn.forEach((t) => t(e)));
}
function ni(e, t) {
  t ? (cn.add(e), ms || (ms = requestAnimationFrame(Ll))) : (cn.delete(e), !cn.size && ms && (cancelAnimationFrame(ms), ms = 0, Fs = 0));
}
function hh(e, t) {
  const a = t < 28 ? 6 : t < 48 ? 9 : 13, s = a * 2, o = a * s, n = Array.from({ length: a }, (g, S) => {
    const k = (S + 0.5) / a, f = 2 * k - 1;
    return { v: k, y: f, radius: Un(1 - f * f) };
  }), i = new Float32Array(o * 3), u = new Float32Array(i.length), r = Math.floor(s * 0.8), l = a + 3, c = new Float64Array(9);
  let h = -1, p = 0, M, w, v = 0, y = 1;
  return (g, S, k, f) => {
    const b = (S * 1.55 + 2.4) % 6;
    if (g === "writing" && w === g && y === 1 && b >= h && b < p && e.fillStyle === M) return;
    g === "writing" && (h = b, p = 6, M = e.fillStyle), w && w !== g && (u.set(i.subarray(0, v * 3)), u.fill(0, v * 3), y = 0), w = g, y = f ? 1 : Math.min(1, y + k / 0.45);
    const T = y * y * (3 - 2 * y), d = e.canvas.width / 2;
    e.setTransform(d, 0, 0, d, d, d), e.clearRect(-1, -1, 2, 2), e.lineWidth = 0.018;
    const x = 0.35 + 0.28 * mo(S * 0.85), E = Do(x), A = mo(x), I = S * 2.3 - Math.PI / 2, F = g === "idle" ? 0.5 + 0.5 * mo(S * 1.8) : 0, D = g === "planning" ? 0.46 + 0.1 * mo(S * 2) : 0;
    if (g === "listening")
      for (let _ = 0; _ < c.length; _++) {
        const Q = (_ - 4) / 4;
        c[_] = 0.14 + (0.9 - 0.75 * Q * Q) * (0.58 + 0.42 * mo(S * 5 + _ * 2.3));
      }
    let Y = 0;
    const oe = g === "idle" ? s * 2 + 1 : g === "listening" ? 9 * a : g === "planning" ? s * 3 : g === "solving" ? l : g === "writing" ? r * oi.length : g === "working" ? a * 3 : o;
    v = T < 1 ? o : oe;
    for (let _ = 0; _ < v; _++) {
      const Q = _ % s / s, se = n[Math.floor(_ / s)], q = se.v, B = Ro * Q;
      let ge = B + S * 0.68, { y: fe, radius: ne } = se, ve = 1, ft = !1, Ee = 1;
      switch (g) {
        case "idle": {
          ft = !0, ge = 0;
          const Ce = _ * Math.PI / s, qe = _ === 0 ? 0 : 0.62 + 0.25 * F;
          ne = qe * Do(Ce), fe = qe * mo(Ce), ve = _ === 0 ? 1 : 0.8 - 0.4 * F, Ee = _ === 0 ? 2 + F : 1;
          break;
        }
        case "listening": {
          ft = !0;
          const Ce = _ % 9, qe = (Ce - 4) / 4;
          ge = 0, ne = qe, fe = (Math.floor(_ / 9) % a * 2 / (a - 1) - 1) * c[Ce], Ee = 1.35;
          break;
        }
        case "thinking":
          Q === 0 && (Y = q * 2 + 0.4 * mo(S + q * Ro)), ge += Y, fe += 0.24 * ne * mo(ge * 2 + S * 1.6 + q * 3), ve = 0.72 + 0.28 * Do(ge + q * 4);
          break;
        case "planning": {
          ft = !0, ge = 0;
          const Ce = Math.floor(_ / s) % 3, qe = 1 - 4 * Math.abs(Q - 0.5);
          ne = qe, fe = (Ce - 1) * D + (Q < 0.5 ? -0.36 : 0.36) * (1 - Math.abs(qe)), ve = 0.7 + 0.3 * Do(S * 3 - Ce * 2), Ee = 1.36;
          break;
        }
        case "searching": {
          ft = !0, ge = 0;
          const Ce = B + Math.floor(_ / s) % 2 * Math.PI / s, qe = q + 0.5 / a, Ct = ((I - Ce) % Ro + Ro) % Ro;
          if (ne = qe * Do(Ce), fe = qe * mo(Ce), ve = (qe > 0.99 ? 0.58 : 0.1) + 0.77 * Math.exp(-Ct * 1.55), _ < a)
            ne = Do(I) * _ / a, fe = mo(I) * _ / a, ve = 1;
          else if (_ % s === 0 && Math.floor(_ / s) % 2 === 1) {
            const tt = _ / s * 2.4;
            ne = qe * Do(tt), fe = qe * mo(tt);
            const pe = ((I - tt) % Ro + Ro) % Ro;
            ve = 0.28 + 0.72 * Math.exp(-pe), Ee = 1.8;
          }
          break;
        }
        case "connecting":
          ge = Ro * _ / o * 2 + S * 1.4 + _ % 2 * Math.PI, fe = 2 * _ / o - 1, ne = 0.82 * Un(1 - fe * fe), ve = _ % 3 === 0 ? 1 : 0.24;
          break;
        case "working": {
          ft = !0;
          const Ce = Math.floor(_ / 3) % a / (a - 1), qe = _ % 3 * Ro / 3 + S * 2.6 - Ce * 2.75, Ct = 0.15 + 0.82 * Ce;
          ge = 0, ne = Ct * Do(qe), fe = Ct * mo(qe), ve = 1 - Ce * 0.48, Ee = 1.55;
          break;
        }
        case "solving":
          ge = _ * 2.4 + S * 0.84, fe = (_ % l + 0.5) * 2 / l - 1, ne = Un(1 - fe * fe), Ee = 1.85;
          break;
        case "writing": {
          ft = !0, ge = 0;
          const Ce = Math.floor(_ / r), qe = _ % r / (r - 1), Ct = oi[Ce] ?? 0;
          fe = (Math.min(4, Ce) - 2) * 0.35, ne = (qe * 2 - 1) * 0.93 + fe * fe * 0.42;
          const tt = b - Ce - qe;
          qe <= Ct && tt < 0.12 && (p = Math.min(p, Ce + qe + (tt < 0 ? 0 : 0.12))), ve = qe > Ct ? 0 : tt < 0 ? 0.16 : tt < 0.12 ? 1 : 0.72, Ee = tt >= 0 && tt < 0.12 ? 1.9 : 1.25;
          break;
        }
      }
      _ >= oe && (ve = 0);
      const Ie = ft ? ne : ne * Do(ge), Xe = ft ? 0 : ne * mo(ge), et = _ * 3, st = ft ? 1 : (Xe * E + fe * A + 1) / 2, Gt = i[et] = u[et] * (1 - T) + Ie * 0.86 * T, Me = i[et + 1] = u[et + 1] * (1 - T) + (ft ? fe : fe * E - Xe * A) * 0.86 * T, at = i[et + 2] = u[et + 2] * (1 - T) + (0.26 + 0.74 * st) * ve * T;
      if (!(at < 0.01)) {
        if (g === "solving" && _ < l) {
          e.globalAlpha = at * 0.5 * T, e.beginPath();
          for (let Ce = 0; Ce < et; Ce += 3) {
            const qe = Gt - i[Ce], Ct = Me - i[Ce + 1];
            qe * qe + Ct * Ct > 0.84 * 0.84 || (e.moveTo(i[Ce], i[Ce + 1]), e.lineTo(Gt, Me));
          }
          e.stroke();
        }
        e.globalAlpha = Math.min(1, at), e.beginPath(), e.arc(Gt, Me, (0.245 + 0.21 * at) * Ee / a, 0, Ro), e.fill();
      }
    }
  };
}
const fh = ["data-glass-host"], ph = {
  key: 2,
  class: "glass-thinking-sr"
}, mh = /* @__PURE__ */ Ut({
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
    const t = e, a = Nt(), s = Nt(), o = Te(() => Math.max(12, Math.min(256, t.size)));
    let n, i, u, r;
    const l = Nt(!0);
    let c = 0, h = 0, p = !1;
    function M(y) {
      const g = Math.max(0, Math.min(0.08, (y - h) / 1e3));
      if (h = y, c += g * t.speed, r?.(t.state, c, g, !1), t.shimmer && s.value) {
        const S = Math.min(1, c % 2.2 / 1.7160000000000002);
        (S < 1 || p) && (s.value.style.backgroundPositionX = (100 * (1 - S)).toFixed(2) + "%"), p = S < 1;
      }
    }
    function w() {
      const y = t.paused || t.speed <= 0 || !!u?.matches, g = l.value && !document.hidden && !!r;
      if (ni(M, g && !y), !g) return;
      const S = a.value, k = S?.getContext("2d");
      S && k && (k.fillStyle = k.strokeStyle = getComputedStyle(S).color), h = performance.now(), y && r?.(t.state, c, 0, !0);
    }
    function v() {
      const y = a.value, g = y?.getContext("2d");
      !y || !g || (y.width = y.height = Math.round(o.value * Math.min(3, Math.max(2, window.devicePixelRatio))), r = hh(g, o.value), w());
    }
    return io(() => {
      i = new MutationObserver(w), i.observe(document.documentElement, { attributes: !0, attributeFilter: ["class", "data-theme"] }), i.observe(a.value.parentElement, { attributes: !0, attributeFilter: ["data-glass-tone"] }), u = matchMedia("(prefers-reduced-motion: reduce)"), u.addEventListener("change", w), document.addEventListener("visibilitychange", w), typeof IntersectionObserver < "u" && (n = new IntersectionObserver(([y]) => {
        l.value = y.isIntersecting, w();
      }), n.observe(a.value)), v();
    }), ht(o, v), ht(() => [t.state, t.color, t.speed, t.paused, t.label], w, { flush: "post" }), zo(() => {
      n?.disconnect(), i?.disconnect(), u?.removeEventListener("change", w), document.removeEventListener("visibilitychange", w), ni(M, !1);
    }), (y, g) => (L(), V("span", {
      class: ze(["glass-thinking-orbs", e.label && "glass-native glass-thinking-pill rounded-full border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900"]),
      "data-glass-host": e.label ? "" : void 0,
      role: "status",
      "aria-atomic": "true"
    }, [
      e.label ? (L(), je(To, {
        key: 0,
        material: "clear",
        tint: e.tint,
        live: e.live
      }, null, 8, ["tint", "live"])) : Ye("", !0),
      W("canvas", {
        ref_key: "canvas",
        ref: a,
        class: "glass-thinking-particles",
        "aria-hidden": "true",
        style: Je({ width: o.value + "px", height: o.value + "px", color: e.color })
      }, null, 4),
      e.label ? (L(), V("span", {
        key: 1,
        ref_key: "text",
        ref: s,
        class: ze({ "glass-thinking-shimmer": e.shimmer && !e.paused && e.speed > 0 && l.value })
      }, We(e.label), 3)) : (L(), V("span", ph, We(e.state), 1))
    ], 10, fh));
  }
}), Xo = (e, t) => {
  const a = e.__vccOpts || e;
  for (const [s, o] of t)
    a[s] = o;
  return a;
}, yv = /* @__PURE__ */ Xo(mh, [["__scopeId", "data-v-a145ff43"]]), Pa = {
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
}, gh = 120, vh = `#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`, bh = `#version 300 es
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
}`, js = 0.19;
function xh(e, t, a, s) {
  const o = (u) => u * e * Math.exp(-u / a) + t * Math.exp(-2 * u / a);
  if (e * a / Math.E + t * Math.exp(-96 / a) < js) return 0;
  if (o(s) >= js) return s;
  let n = Math.min(a, s);
  if (o(n) < js) return n;
  let i = s;
  for (let u = 0; u < 24; u++) {
    const r = (n + i) / 2;
    o(r) >= js ? n = r : i = r;
  }
  return i;
}
let us, $s = null;
function Fl() {
  if (us !== void 0) return us;
  us = null;
  const e = document.createElement("canvas"), t = e.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1, depth: !1, stencil: !1 }), a = document.createElement("canvas"), s = a.getContext("2d");
  if (!t || !s) return null;
  const o = (c, h) => {
    const p = t.createShader(c);
    return p ? (t.shaderSource(p, h), t.compileShader(p), p) : null;
  }, n = o(t.VERTEX_SHADER, vh), i = o(t.FRAGMENT_SHADER, bh), u = t.createProgram();
  if (!n || !i || !u) return null;
  if (t.attachShader(u, n), t.attachShader(u, i), t.linkProgram(u), !t.getProgramParameter(u, t.LINK_STATUS)) {
    for (const c of [n, i]) t.getShaderParameter(c, t.COMPILE_STATUS) || console.warn("[liquid-glass] gather shader failed to compile", t.getShaderInfoLog(c));
    return null;
  }
  t.useProgram(u), t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), t.STATIC_DRAW);
  const r = t.getAttribLocation(u, "aPos");
  t.enableVertexAttribArray(r), t.vertexAttribPointer(r, 2, t.FLOAT, !1, 0, 0), t.uniform1i(t.getUniformLocation(u, "uPage"), 0);
  const l = {};
  for (const c of ["uRes", "uDpr", "uO", "uSpan", "uReach", "uScale", "uGather", "uHaze", "uFront", "uWidth", "uRing", "uLean", "uWave", "uSplit", "uKeep", "uKeepR", "uKeepSoft"]) l[c] = t.getUniformLocation(u, c);
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.setAttribute("data-glass-gather", ""), e.style.cssText = "position:fixed;z-index:2147482999;pointer-events:none;margin:0", e.addEventListener("webglcontextlost", () => {
    gs?.end(), $s = null, us = null;
  }), us = { canvas: e, gl: t, at: l, tex: null, tw: 0, th: 0, picture: a, ctx: s }, us;
}
let gs = null;
const Cr = (e, t) => Math.min(2, devicePixelRatio || 1, Math.sqrt(15e5 / (e * t)));
function wh(e) {
  e.tex && e.gl.deleteTexture(e.tex), e.tex = null, e.tw = e.th = 0, e.canvas.width = e.canvas.height = 1, e.picture.width = e.picture.height = 0;
}
const Wn = (e) => e * e * (3 - 2 * e);
function $l(e, t, a, s, o) {
  if (!Pl()) return null;
  const n = So(), i = Fl();
  if (!n || !i) return null;
  const { canvas: u, gl: r, at: l, picture: c, ctx: h } = i, p = Math.max(120, t.span ?? Pa.span), M = p * Pa.reach, w = Math.max(0, Math.floor(e.x - M)), v = Math.max(0, Math.ceil(t.above ?? 0), Math.floor(e.y - M)), y = Math.min(innerWidth, Math.ceil(e.x + M)), g = Math.min(innerHeight, Math.ceil(e.y + M)), S = y - w, k = g - v;
  if (S < 8 || k < 8) return null;
  const f = Cr(S, k), b = gs?.gather ?? 0;
  gs?.end();
  const T = (Me) => Me.hasAttribute("data-glass-skip") || !!t.skip?.(Me), d = [w, v, S, k, f, scrollX, scrollY].join(","), x = !!s && $s?.key === d && $s.keep === t.keep;
  $s = null;
  let E = !1;
  const A = () => {
    E = !1, c.width !== F && (c.width = F), c.height !== D && (c.height = D), h.setTransform(f, 0, 0, f, 0, 0), h.fillStyle = Qo(document.body), h.fillRect(0, 0, S, k), Bo(h, document.body, { origin: { left: w, top: v }, region: { left: w, top: v, right: y, bottom: g }, skip: T, onStale: (() => {
      E = !0;
    }) }), r.texSubImage2D(r.TEXTURE_2D, 0, 0, 0, r.RGBA, r.UNSIGNED_BYTE, c), r.generateMipmap(r.TEXTURE_2D);
  }, I = () => document.getAnimations().some((Me) => {
    if (Me.playState !== "running") return !1;
    const at = Me.effect?.target;
    if (!at) return !1;
    for (let qe = at; qe; qe = qe.parentElement) if (T(qe)) return !1;
    const Ce = at.getBoundingClientRect();
    return Ce.width > 0 && Ce.height > 0 && Ce.right > w && Ce.left < y && Ce.bottom > v && Ce.top < g;
  }), F = Math.max(1, Math.round(S * f)), D = Math.max(1, Math.round(k * f));
  u.width !== F && (u.width = F), u.height !== D && (u.height = D), u.style.left = `${w}px`, u.style.top = `${v}px`, u.style.width = `${S}px`, u.style.height = `${k}px`, r.viewport(0, 0, u.width, u.height), r.activeTexture(r.TEXTURE0), !i.tex || i.tw !== F || i.th !== D ? (i.tex && r.deleteTexture(i.tex), i.tex = r.createTexture(), r.bindTexture(r.TEXTURE_2D, i.tex), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR_MIPMAP_LINEAR), r.texStorage2D(r.TEXTURE_2D, Math.floor(Math.log2(Math.max(F, D))) + 1, r.RGBA8, F, D), i.tw = F, i.th = D) : r.bindTexture(r.TEXTURE_2D, i.tex), x || A();
  let Y = performance.now();
  const oe = Z(p / 600, 0.25, 1), _ = 0.5 * M / Math.sqrt(Pa.tight);
  r.uniform2f(l.uRes, S, k), r.uniform1f(l.uDpr, f), r.uniform2f(l.uO, e.x - w, e.y - v), r.uniform1f(l.uSpan, p), r.uniform1f(l.uReach, M), r.uniform1f(l.uScale, oe), r.uniform1f(l.uWidth, _);
  const Q = Pa.pull, se = Pa.falloff * p, q = (t.haze ?? Pa.haze) * oe;
  r.uniform2f(l.uLean, Q, Pa.falloff), r.uniform4f(l.uWave, t.haze ?? Pa.haze, Pa.crest, Pa.trough, Pa.wake), r.uniform1f(l.uSplit, Pa.split);
  const B = t.keep && parseFloat(getComputedStyle(t.keep).borderTopLeftRadius) || 0, ge = Math.max(0, t.soft ?? 0);
  let fe = "";
  const ne = () => {
    const Me = t.keep?.getBoundingClientRect(), at = Me ? `${Me.left},${Me.top},${Me.width},${Me.height}` : "";
    if (!Me || at === fe) return;
    fe = at, r.uniform4f(l.uKeep, Me.left + Me.width / 2 - w, Me.top + Me.height / 2 - v, Me.width / 2, Me.height / 2), r.uniform1f(l.uKeepR, Math.min(Me.width / 2, Me.height / 2, B));
    const Ce = t.keep instanceof HTMLElement && t.keep.offsetWidth ? Me.width / t.keep.offsetWidth : 1;
    r.uniform1f(l.uKeepSoft, ge * Ce);
  };
  r.uniform4f(l.uKeep, 0, 0, 0, 0), r.uniform1f(l.uKeepR, 0), r.uniform1f(l.uKeepSoft, 0), ne();
  const ve = performance.now();
  let ft = !1, Ee = () => {
  };
  const Ie = () => {
    ft || (ft = !0, Ee(), removeEventListener("scroll", Xe, { capture: !0 }), removeEventListener("resize", Ie), u.remove(), gs === et && (gs = null, $s || wh(i)));
  }, Xe = () => {
    s?.() || Ie();
  }, et = { end: Ie, gather: b };
  gs = et;
  let st = !0;
  const Gt = () => {
    if (ft) return !1;
    const Me = performance.now();
    s?.() || (E ? A() : Me - Y >= gh && (Y = Me, I() && A())), t.keep?.isConnected && !s?.() && ne();
    const at = a(Me - ve, b, M);
    if (!at)
      return Ie(), !1;
    et.gather = at.gather;
    const Ce = at.ring > 0 ? M : xh(Math.abs(at.gather) * Q, Math.abs(at.haze) * q, se, M);
    if (Ce <= 0)
      return st || (st = !0, r.clearColor(0, 0, 0, 0), r.clear(r.COLOR_BUFFER_BIT)), !0;
    st = !1, r.uniform1f(l.uGather, at.gather), r.uniform1f(l.uHaze, at.haze), r.uniform1f(l.uFront, at.front), r.uniform1f(l.uRing, at.ring), r.clearColor(0, 0, 0, 0), r.clear(r.COLOR_BUFFER_BIT);
    const qe = Math.max(0, Math.floor((e.x - w - Ce - 1) * f)), Ct = Math.min(u.width, Math.ceil((e.x - w + Ce + 1) * f)), tt = Math.max(0, Math.floor((e.y - v - Ce - 1) * f)), pe = Math.min(u.height, Math.ceil((e.y - v + Ce + 1) * f)), $ = Ct - qe < u.width || pe - tt < u.height;
    return $ && (r.enable(r.SCISSOR_TEST), r.scissor(qe, u.height - pe, Math.max(0, Ct - qe), Math.max(0, pe - tt))), r.drawArrays(r.TRIANGLES, 0, 3), $ && r.disable(r.SCISSOR_TEST), !0;
  };
  return addEventListener("scroll", Xe, { capture: !0, passive: !0 }), addEventListener("resize", Ie), r.clearColor(0, 0, 0, 0), r.clear(r.COLOR_BUFFER_BIT), document.body.appendChild(u), Ee = n.drive(Gt), { end: Ie, canvas: u };
}
function Pl() {
  return typeof window > "u" || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches ? !1 : !!So() && !!Fl();
}
function yh(e, t = {}) {
  let a = 1;
  const s = $l(e, t, (o, n, i) => {
    if (o < Pa.in) {
      const p = o / Pa.in;
      return a = n + (1 - n) * Wn(p) * p, { gather: a, haze: a, front: 0, ring: 0 };
    }
    const u = o - Pa.in, r = Z(u / Pa.run);
    if (r >= 1) return null;
    const l = a * Math.max(0, 1 - u / Pa.release) ** 2, c = (Pa.peek + (1 - Pa.peek) * (1 - (1 - r) ** 2.4)) * i, h = (1 - r) ** 1.2 * Wn(Z(u / Pa.ramp)) * Wn(Z(u / Pa.ringIn));
    return { gather: l, haze: l, front: c, ring: h };
  });
  return s && s.end;
}
const ri = 2;
function Mh(e, t = {}) {
  let a = 0, s = 0, o = 0, n = 0, i = !1;
  const u = $l(
    e,
    t,
    (r, l, c) => ({ gather: a, haze: s, front: o * c, ring: n }),
    () => i
  );
  return u && {
    lean: (r, l = r) => {
      a = Z(r, 0, ri), s = Z(l);
    },
    ripple: (r, l) => {
      o = Z(r), n = Z(l, 0, ri);
    },
    still: () => {
      i = !0;
    },
    end: u.end,
    canvas: u.canvas
  };
}
const Ns = {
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
}, Bl = {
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
function kh(e) {
  for (const t in Ns) if (Ns[t] === e) return Bl[t];
  return e;
}
const ds = { colour: 0.6, blur: 0.35, trail: 0.5 };
function Sh(e) {
  const t = { ...e };
  return t.strength *= ds.colour, t.rimStrength *= ds.colour, t.hairlineOpacity *= ds.colour, t.gatherGlow *= ds.colour, t.blur *= ds.blur, t.blurBehind *= ds.trail, (e.palette === Ns.mono || e.palette === Bl.mono) && (t.hairlineOpacity = 0), t.palette = kh(e.palette), t;
}
function Th(e) {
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
    palette: Ns.colorful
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
    palette: Ns.green,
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
function zl(e) {
  return e.anticipation + Math.max(e.travel * 0.6, e.linger + e.rimFade, e.linger + e.hairlineLinger + e.hairlineFade, e.particleLife);
}
function Ar(e, t, a, s) {
  const o = (n, i, u) => {
    const r = 1 - n;
    return 3 * r * r * n * i + 3 * r * n * n * u + n * n * n;
  };
  return (n) => {
    if (n <= 0) return 0;
    if (n >= 1) return 1;
    let i = 0, u = 1;
    for (let r = 0; r < 24; r++) {
      const l = (i + u) / 2;
      o(l, e, a) < n ? i = l : u = l;
    }
    return o((i + u) / 2, t, s);
  };
}
const Il = Ar(0.22, 1, 0.36, 1);
let Rs = [0.22, 1, 0.36, 1], ii = Il;
function Eh(e) {
  const t = e.easeX1 ?? 0.22, a = e.easeY1 ?? 1, s = e.easeX2 ?? 0.36, o = e.easeY2 ?? 1;
  return t === 0.22 && a === 1 && s === 0.36 && o === 1 ? Il : ((t !== Rs[0] || a !== Rs[1] || s !== Rs[2] || o !== Rs[3]) && (Rs = [t, a, s, o], ii = Ar(Math.min(Math.max(t, 0), 1), a, Math.min(Math.max(s, 0), 1), o)), ii);
}
const li = Ar(0.42, 0, 0.58, 1), oo = (e, t, a) => {
  const s = Math.min(Math.max((a - e) / (t - e), 0), 1);
  return s * s * (3 - 2 * s);
};
function Ol() {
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
const xn = 60, Rh = 1.4, Ch = 0.22, Ah = 0.5, Lh = 100, Fh = 0.45, $h = 0.2, Ph = 0.55;
function Bh(e, t, a, s, o, n, i) {
  const u = zl(o), r = Math.min(Math.max(e, 0), 1) * u, l = r - o.anticipation, c = oo(0, Math.max(o.anticipation, 1e-3), r), h = Math.min(Math.max(l / o.travel, 0), 1), p = Eh(o)(h), M = o.type === "center", w = o.type === "horizontal", v = M ? 1 : Rh, y = t.x + t.w / 2, g = t.y + t.h / 2, S = Math.min(t.w, t.h) / 2, k = w ? t.h : t.w, f = M ? 0 : Math.max(0, k / 2 - S), b = w ? Math.PI / 2 : 0, T = Math.cos(b), d = Math.sin(b);
  let x = 0;
  const E = x * k / 2 * o.orientation, A = x * o.orientation * Fh, I = b + A, F = oo(0, 0.45, p), D = Math.cos(I), Y = Math.sin(I);
  let oe = 0;
  for (let ft = 0; ft < 4; ft++) {
    const Ee = (ft & 1 ? a : 0) - y - E * T, Ie = (ft & 2 ? s : 0) - g - E * d;
    oe = Math.max(oe, Math.hypot((D * Ee + Y * Ie) * v, -Y * Ee + D * Ie));
  }
  const _ = oe + (o.swell + xn) * v, Q = 1 - oo($h, Ph, h), se = S + Math.max(o.launchGap, 0), q = l < 0 ? se + o.inhale * (1 - c) : se + (_ + Lh - se) * p, B = Math.min(Ah * Math.max(o.gatherGlow, 0), 1), ge = S - o.rimSoftness, fe = oe + (o.rimSoftness + o.swell) * v, ne = i ?? Ol(), ve = oo(0, 0.1, p);
  return ne.ox = y + E * ve * T, ne.oy = g + E * ve * d, ne.tilt = b + A * ve, ne.spine = f * (1 - F), ne.radius = q, ne.moved = p, ne.squash = 1 + (v - 1) * oo(0, 0.5, p), ne.time = r, ne.energy = oo(0, 0.05, h) * Q, ne.swell = o.swell * oo(0, 0.3, p), ne.width = a, ne.height = s, ne.gravity = o.pull * c * (1 - oo(0, Ch, l)), ne.glow = l < 0 ? B * c : (B + (1 - B) * oo(0, 0.07, h)) * Q, ne.clearRadius = ge + (fe - ge) * li((l - o.linger) / Math.max(o.rimFade, 0.01)), ne.hairClearRadius = ge + (fe - ge) * li((l - o.linger - o.hairlineLinger) / Math.max(o.hairlineFade, 0.01)), ne.rim = o.rimStrength * oo(0, 0.1, h) * (1 - oo(0.9, 1, r / u)), ne.sparkle = oo(0, Math.max(o.anticipation, 1e-3) * 0.35, r), ne.flying = Math.max(l, 0), ne.launched = l > 0, ne.hasCleared = q > _, ne.ring = M, ne.sideways = w, ne.hold = M ? S : 0, ne;
}
const ys = 7, zh = new Float32Array(ys * 3), Gn = (e, t, a) => {
  const s = Math.sin(e * t + a) * 43758.5453;
  return s - Math.floor(s);
};
function ci(e, t, a, s, o) {
  const n = Math.max(t / 2 - s, 0), i = Math.max(a / 2 - s, 0), u = 4 * (n + i + 0.5 * Math.PI * s), r = zh;
  for (let l = 0; l < ys; l++) {
    const c = Gn(l, 12.9898, 1.3), h = Gn(l, 78.233, 4.1), p = Gn(l, 39.425, 2.7), M = u * (l + 0.35 * c) / ys + e * (-22 + 44 * h) * (1 + 2 * o), w = u / ys * (0.2 + 0.25 * p), v = (0.25 + 0.3 * o) * Math.sin(e * (1.1 + 1.2 * c) * (1 + o) + l * 2.4);
    r[l * 3] = M, r[l * 3 + 1] = w, r[l * 3 + 2] = (0.2 + 2.6 * h) * (1 + v);
  }
  return r;
}
const Ih = 0.22, Oh = 0.3, Zs = (e, t, a) => {
  const s = Math.sin(e * 12.9898 + t * 78.233 + a * 37.719) * 43758.5453;
  return s - Math.floor(s);
};
function Dh(e) {
  const t = [];
  for (let a = 0; a < Math.round(e.particleCount); a++) {
    const s = a + 1, o = (i) => s * i % 1, n = o(0.5497004779);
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
function Nh(e, t, a, s, o = { x: 0, y: 0, a: 0 }) {
  const n = 0.5 + 0.5 * Math.sin(t.time * e.twinkleRate + e.phase), i = e.brightness * (0.7 + 0.3 * n), u = Math.min(Math.max(s.particleSpread, 0), 1), r = a.x + a.w / 2, l = a.y + a.h / 2;
  if (!t.launched) {
    const k = t.time / e.hop + e.hopOffset, f = Math.floor(k), b = k - f, T = oo(0, 0.25, b) * (1 - oo(0.55, 1, b)), d = 1 - oo(s.anticipation * 0.75, s.anticipation, t.time), x = t.sparkle * T * d * i * s.gatherDots;
    if (t.ring) {
      const ne = Zs(e.index, f, 1) * 2 * Math.PI, ve = Math.min(a.w, a.h) / 2 + s.particleGap + s.particleFlight, Ee = ve + Math.max(s.particleReach - ve, 0) * Zs(e.index, f, 2) - s.particleFlight * b * b;
      return o.x = r + Math.cos(ne) * Ee, o.y = l + Math.sin(ne) * Ee, o.a = x, o;
    }
    const E = (t.sideways ? a.h : a.w) / 2, A = (t.sideways ? a.w : a.h) / 2, I = (Zs(e.index, f, 1) * 2 - 1) * (E + 24), F = s.particleGap + s.particleFlight, D = F + Math.max(s.particleReach - F, 0) * Zs(e.index, f, 2), Y = Math.min(a.w, a.h) / 2, oe = A + D, _ = Math.min(Math.max(I, -E + Y), E - Y), Q = t.sideways ? r + oe : r + I, se = t.sideways ? l + I : l - oe, q = (t.sideways ? r + A : r + _) - Q, B = (t.sideways ? l + _ : l - A) - se, ge = Math.max(Math.hypot(q, B), 1), fe = s.particleFlight * b * b;
    return o.x = Q + q / ge * fe, o.y = se + B / ge * fe, o.a = x, o;
  }
  const h = (1 - oo(e.life * 0.55, e.life, t.flying)) * i, p = e.sway * Math.sin(e.swayRate * t.flying + e.phase) * Math.min(t.flying / 0.25, 1);
  if (t.ring) {
    const k = Math.min(a.w, a.h) / 2, f = k + ((t.radius - k) * e.pace + e.drift * t.flying) * u, b = Math.cos(e.heading), T = Math.sin(e.heading);
    return o.x = t.ox + b * f - T * p, o.y = t.oy + T * f + b * p, o.a = h, o;
  }
  const M = Math.min(a.w, a.h) / 2, w = 1 + Ih * t.moved * e.pace * u, v = e.column * (t.sideways ? a.h : a.w) / 2 * w + p, y = (M + (t.radius - M) * e.pace * u) * (1 - Oh * e.column * e.column) + e.drift * t.flying * u, g = Math.cos(t.tilt), S = Math.sin(t.tilt);
  return o.x = t.ox + g * v + S * y, o.y = t.oy + S * v - g * y, o.a = h, o;
}
function Xn(e) {
  const t = (r) => {
    const l = r / 255;
    return l <= 0.04045 ? l / 12.92 : Math.pow((l + 0.055) / 1.055, 2.4);
  }, [a, s, o] = [t(e[0]), t(e[1]), t(e[2])], n = Math.cbrt(0.4122214708 * a + 0.5363325363 * s + 0.0514459929 * o), i = Math.cbrt(0.2119034982 * a + 0.6806995451 * s + 0.1073969566 * o), u = Math.cbrt(0.0883024619 * a + 0.2817188376 * s + 0.6299787005 * o);
  return [0.2104542553 * n + 0.793617785 * i - 0.0040720468 * u, 1.9779984951 * n - 2.428592205 * i + 0.4505937099 * u, 0.0259040371 * n + 0.7827717662 * i - 0.808675766 * u];
}
const Hn = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`, Uh = `#version 300 es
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
}`, Wh = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`, Gh = `#version 300 es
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
uniform vec3 uLumps[${ys}];
out vec4 outColor;

const float coverZone = ${xn.toFixed(1)};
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
  for (int i = 0; i < ${ys}; i++) {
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
}`, Xh = `#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`, Hh = `#version 300 es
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
function ui(e, t, a) {
  const s = e.createShader(t);
  if (e.shaderSource(s, a), e.compileShader(s), !e.getShaderParameter(s, e.COMPILE_STATUS))
    throw new Error(`${t === e.VERTEX_SHADER ? "vertex" : "fragment"} shader: ${e.isContextLost() ? "context lost" : e.getShaderInfoLog(s)}`);
  return s;
}
function Qs(e, t, a) {
  const s = e.createProgram();
  if (e.attachShader(s, ui(e, e.VERTEX_SHADER, t)), e.attachShader(s, ui(e, e.FRAGMENT_SHADER, a)), e.bindAttribLocation(s, 0, "aPos"), e.bindAttribLocation(s, 0, "aDot"), e.linkProgram(s), !e.getProgramParameter(s, e.LINK_STATUS)) throw new Error(e.getProgramInfoLog(s) || "link");
  const o = /* @__PURE__ */ new Map();
  return { p: s, loc: (i) => (o.has(i) || o.set(i, e.getUniformLocation(s, i)), o.get(i)) };
}
const _h = ["uC0", "uC1", "uC2", "uR0", "uR1", "uR2"], ts = 7;
function di(e) {
  const t = e;
  return {
    w: t.naturalWidth || t.videoWidth || t.displayWidth || t.width || 1,
    h: t.naturalHeight || t.videoHeight || t.displayHeight || t.height || 1
  };
}
class qh {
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
    this.main = Qs(s, Hn, Gh), this.blur = Qs(s, Hn, Uh), this.copy = Qs(s, Hn, Wh), this.dot = Qs(s, Xh, Hh), this.quad = s.createBuffer(), s.bindBuffer(s.ARRAY_BUFFER, this.quad), s.bufferData(s.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), s.STATIC_DRAW), this.dots = s.createBuffer();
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
    const n = this.gl, i = n.createTexture();
    return n.bindTexture(n.TEXTURE_2D, i), n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), s ? n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, s) : n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, t, a, 0, n.RGBA, n.UNSIGNED_BYTE, null), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, o ? n.LINEAR_MIPMAP_LINEAR : n.LINEAR), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MAG_FILTER, n.LINEAR), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE), o && n.generateMipmap(n.TEXTURE_2D), i;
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
    const i = this.gl, u = a / this.sizePt.w, r = o * u, l = Math.max(1, Math.round(r / 5)), c = Math.max(1, Math.round(a / l)), h = Math.max(1, Math.round(s / l));
    let p = n;
    (!p || p.w !== c || p.h !== h) && (this.drop(p), p = this.target(c, h));
    const M = this.scratch(c, h);
    i.viewport(0, 0, c, h), i.bindFramebuffer(i.FRAMEBUFFER, p.fb), i.activeTexture(i.TEXTURE0), i.bindTexture(i.TEXTURE_2D, t), i.useProgram(this.copy.p), i.uniform1i(this.copy.loc("uTex"), 0), i.uniform1f(this.copy.loc("uLod"), Math.log2(l)), this.quadDraw(this.copy);
    const w = r / l;
    return i.useProgram(this.blur.p), i.uniform1i(this.blur.loc("uTex"), 0), i.uniform1f(this.blur.loc("uSigma"), Math.max(w, 0.01)), i.bindFramebuffer(i.FRAMEBUFFER, M.fb), i.bindTexture(i.TEXTURE_2D, p.tex), i.uniform2f(this.blur.loc("uStep"), 1 / c, 0), this.quadDraw(this.blur), i.bindFramebuffer(i.FRAMEBUFFER, p.fb), i.bindTexture(i.TEXTURE_2D, M.tex), i.uniform2f(this.blur.loc("uStep"), 0, 1 / h), this.quadDraw(this.blur), i.bindFramebuffer(i.FRAMEBUFFER, null), p;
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
    const i = this.gl, { w: u, h: r } = di(t);
    this.sizePt.w = a, this.sizePt.h = s;
    let l = this.screens[n];
    l && (l.w !== u || l.h !== r) && (this.dropScreen(l), l = null), l ? (i.bindTexture(i.TEXTURE_2D, l.sharp), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, i.RGBA, i.UNSIGNED_BYTE, t), i.generateMipmap(i.TEXTURE_2D)) : l = { sharp: this.texture(u, r, t, !0), near: null, far: null, w: u, h: r }, l.near = this.blurred(l.sharp, l.w, l.h, ts, l.near), l.far = this.blurred(l.sharp, l.w, l.h, Math.max(o, ts), l.far), this.screens[n] = l, this.farBlur = o;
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
    const { w: i, h: u } = di(a);
    if (s < 0 || o < 0 || s + i > n.w || o + u > n.h) return;
    const r = this.gl;
    r.bindTexture(r.TEXTURE_2D, n.sharp), r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), r.texSubImage2D(r.TEXTURE_2D, 0, s, o, r.RGBA, r.UNSIGNED_BYTE, a), r.generateMipmap(r.TEXTURE_2D);
  }
  /** Remakes a screen's blurred copies from its sharp one, after patches. */
  reblur(t) {
    if (!this.ok) return;
    const a = this.screens[t];
    a && (a.near = this.blurred(a.sharp, a.w, a.h, ts, a.near), a.far = this.blurred(a.sharp, a.w, a.h, Math.max(this.farBlur, ts), a.far));
  }
  /** Remake the far copies when the style's blur radius moves. */
  setBlur(t) {
    if (!(!this.ok || t === this.farBlur)) {
      this.farBlur = t;
      for (const a of [this.screens.content, this.screens.revealed])
        a && (a.far = this.blurred(a.sharp, a.w, a.h, Math.max(t, ts), a.far));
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
    const i = this.screens.content;
    if (!i && !this.alpha) return;
    if (!t && this.alpha && (n.floor ?? 0) < 1) {
      this.clear();
      return;
    }
    const u = n.same ? i : this.screens.revealed ?? i, r = this.gl, l = this.canvas.width, c = this.canvas.height;
    r.bindFramebuffer(r.FRAMEBUFFER, null), r.viewport(0, 0, l, c), r.disable(r.BLEND);
    const h = this.main;
    r.useProgram(h.p);
    const p = i ? null : this.blankTexture();
    for (let f = 0; f < 6; f++) {
      const b = f < 3 ? i : u, T = b ? f % 3 === 0 ? b.sharp : f % 3 === 1 ? b.near.tex : b.far.tex : p;
      r.activeTexture(r.TEXTURE0 + f), r.bindTexture(r.TEXTURE_2D, T), r.uniform1i(h.loc(_h[f]), f);
    }
    r.uniform2f(h.loc("uSize"), this.sizePt.w, this.sizePt.h), r.uniform2f(h.loc("uPx"), l, c);
    const M = !!t;
    if (r.uniform1i(h.loc("uLive"), M ? 1 : 0), !t) {
      r.uniform1i(h.loc("uRevealed"), 0), this.quadDraw(h);
      return;
    }
    const w = i ? Math.min(Math.max(n.gain ?? 1, 0), 1) : 0, v = t.energy * w, y = t.gravity * w, g = this.field;
    g[0] = t.ox, g[1] = t.oy, g[2] = t.spine, g[3] = t.radius, g[4] = t.squash, g[5] = t.time, g[6] = v, g[7] = t.swell, g[8] = t.width, g[9] = t.height, g[10] = y, g[11] = t.glow, g[12] = t.clearRadius, g[13] = t.rim, g[14] = t.tilt, g[15] = t.ring ? 1 : 0, g[16] = t.hold, g[17] = t.launched ? 1 : 0, g[18] = t.hairClearRadius, r.uniform1fv(h.loc("uF"), g);
    const S = v > 0;
    r.uniform1i(h.loc("uContent"), t.hasCleared ? 0 : 1), r.uniform1i(h.loc("uRevealed"), t.launched ? 1 : 0), r.uniform1i(h.loc("uLens"), S || y > 0 ? 1 : 0), r.uniform1i(h.loc("uSame"), n.same || u === i ? 1 : 0), r.uniform1i(h.loc("uRound"), n.round ? 1 : 0), r.uniform1f(h.loc("uFloor"), Math.min(Math.max(n.floor ?? (this.alpha ? 0 : 1), 0), 1)), r.uniform1f(h.loc("uRelease"), Math.max(n.release ?? 0, 0)), r.uniform1i(h.loc("uCarryOld"), n.carryOld ? 1 : 0), r.uniform1f(h.loc("uAmplitude"), a.amplitude), r.uniform1f(h.loc("uLensWidth"), a.lensWidth), r.uniform1f(h.loc("uAberration"), a.aberration), r.uniform1f(h.loc("uBlur"), S ? Math.max(a.blur, ts) : 0), r.uniform1f(h.loc("uBlurAhead"), a.blurAhead), r.uniform1f(h.loc("uBlurBehind"), a.blurBehind), r.uniform1f(h.loc("uNear"), ts);
    const k = Math.min(a.palette.colors.length, 9);
    if (this.palKey !== a.palette) {
      this.palKey = a.palette;
      for (let f = 0; f < k; f++) this.pal.set(Xn(a.palette.colors[f]), f * 3);
      this.ahead.set(Xn(a.palette.ahead)), this.behind.set(Xn(a.palette.behind));
    }
    if (r.uniform3fv(h.loc("uPal"), this.pal), r.uniform1i(h.loc("uPalCount"), Math.max(k, 1)), r.uniform3fv(h.loc("uAhead"), this.ahead), r.uniform3fv(h.loc("uBehind"), this.behind), r.uniform1f(h.loc("uLead"), a.lead), r.uniform1f(h.loc("uTail"), a.tail), r.uniform1f(h.loc("uStrength"), a.strength), r.uniform1f(h.loc("uRimWidth"), a.rimWidth), r.uniform1f(h.loc("uRimSoftness"), a.rimSoftness), r.uniform1f(h.loc("uCorner"), a.cornerRadius), r.uniform1f(h.loc("uUneven"), a.rimUnevenness), r.uniform1f(h.loc("uPulse"), a.rimPulse), r.uniform1f(h.loc("uHairW"), a.hairlineWidth), r.uniform1f(h.loc("uHairO"), a.hairlineOpacity), r.uniform1f(h.loc("uHairWhite"), a.hairlineWhite), r.uniform1f(h.loc("uLight"), n.light ? 1 : 0), r.uniform3fv(h.loc("uLumps"), s), this.quadDraw(h), o && o.count > 0) {
      const f = this.dot;
      r.enable(r.BLEND), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.useProgram(f.p), r.uniform2f(f.loc("uSize"), this.sizePt.w, this.sizePt.h);
      const b = l / this.sizePt.w;
      r.uniform1f(f.loc("uScale"), b), r.uniform1f(f.loc("uLight"), n.light ? 1 : 0), r.uniform1f(f.loc("uPoint"), Math.ceil((a.particleSize + 1) * b) + 2), r.bindBuffer(r.ARRAY_BUFFER, this.dots), this.dotsSize < o.data.length && (r.bufferData(r.ARRAY_BUFFER, o.data.byteLength, r.DYNAMIC_DRAW), this.dotsSize = o.data.length), r.bufferSubData(r.ARRAY_BUFFER, 0, o.data, 0, o.count * 3), r.enableVertexAttribArray(0), r.vertexAttribPointer(0, 3, r.FLOAT, !1, 0, 0), r.drawArrays(r.POINTS, 0, o.count), r.disable(r.BLEND);
    }
  }
  /** Draws a frame nobody sees. A driver puts off the last of the work on a
      program until it first draws with it, and that would otherwise land in
      the first frame of the first wave. Call it with the screens in, at
      rest: the canvas is left clear. */
  prime(t, a, s, o, n = {}) {
    if (!this.ok) return;
    const i = this.gl;
    i.enable(i.SCISSOR_TEST), i.scissor(0, 0, 1, 1), this.render(t, a, s, o, n), i.disable(i.SCISSOR_TEST), this.clear();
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
const Vh = ["top", "bottom", "left", "right", "center"], Dl = {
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
}, Yh = `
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
`, pr = 200, zs = ["pointerdown", "wheel", "keydown"], Kh = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`, jh = `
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
let hs;
function Zh() {
  if (hs !== void 0) return hs;
  hs = null;
  const e = document.createElement("canvas"), t = e.getContext("webgl", { alpha: !0, antialias: !1, premultipliedAlpha: !0, depth: !1, stencil: !1 });
  if (!t) return null;
  const a = (r, l) => {
    const c = t.createShader(r);
    return c ? (t.shaderSource(c, l), t.compileShader(c), c) : null;
  }, s = a(t.VERTEX_SHADER, Kh), o = a(t.FRAGMENT_SHADER, jh), n = t.createProgram();
  if (!s || !o || !n) return null;
  if (t.attachShader(n, s), t.attachShader(n, o), t.linkProgram(n), !t.getProgramParameter(n, t.LINK_STATUS))
    return console.warn("[sweep] the band shader failed to compile", t.getShaderInfoLog(o)), null;
  t.useProgram(n), t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), t.STATIC_DRAW);
  const i = t.getAttribLocation(n, "a");
  t.enableVertexAttribArray(i), t.vertexAttribPointer(i, 2, t.FLOAT, !1, 0, 0);
  const u = {};
  for (const r of ["uRes", "uTime", "uProgress", "uAlpha", "uTight", "uTravel", "uHue", "uBrightness", "uSwell", "uCurve", "uCenter", "uFrom", "uOrigin", "uEdge", "uWake", "uLine", "uDots", "uDpr", "uLinger", "uUnder", "uUnderR", "uUnderA", "uDusk", "uTones", "uStops", "uC0", "uC1", "uC2", "uC3", "uPalA", "uPalB", "uPalC", "uPalD"]) u[r] = t.getUniformLocation(n, r);
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.setAttribute("data-sweep-band", ""), e.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0", e.addEventListener("webglcontextlost", () => {
    e.remove(), hs = void 0;
  }), Nl(), hs = { canvas: e, gl: t, at: u, hue: Math.random() * 0.4, born: performance.now() }, hs;
}
function Nl() {
  if (document.querySelector("style[data-sweep-css]")) return;
  const e = document.createElement("style");
  e.setAttribute("data-sweep-css", ""), e.textContent = Yh, document.head.appendChild(e);
}
function wn(e) {
  const t = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT);
  let a = t.nextNode();
  for (; a; ) {
    let s = !0;
    if (!e.has(a) && !a.hasAttribute("data-glass-gather") && !a.hasAttribute("data-sweep-band")) {
      const o = getComputedStyle(a), n = o.getPropertyValue("view-transition-name");
      n && n !== "none" && (a.setAttribute("data-sweep-unnamed", ""), e.add(a)), s = o.display !== "none";
    }
    a = s ? t.nextNode() : Qh(t);
  }
}
function Qh(e) {
  do
    if (e.nextSibling()) return e.currentNode;
  while (e.parentNode());
  return null;
}
function Ul(e) {
  for (const t of e) t.removeAttribute("data-sweep-unnamed");
  e.clear();
}
let Cs;
const Jh = 393 * 852, ef = 2e6, tf = { anticipation: 0, pull: 0, inhale: 0, gatherGlow: 0, gatherDots: 0 };
function af() {
  if (Cs !== void 0) return Cs;
  Cs = null;
  const e = document.createElement("canvas"), t = new qh(e, { alpha: !0 });
  if (!t.ok) return null;
  e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.setAttribute("data-sweep-band", ""), e.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";
  const a = document.createElement("canvas");
  a.setAttribute("aria-hidden", "true"), a.setAttribute("data-glass-skip", ""), a.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none";
  const s = { canvas: e, renderer: t, picture: a, cut: null };
  e.addEventListener("webglcontextlost", () => {
    e.remove(), a.remove(), Cs = void 0;
  }), Nl();
  try {
    const o = document.createElement("style");
    o.setAttribute("data-sweep-cut", ""), document.head.appendChild(o);
    const n = o.sheet;
    n && (n.insertRule("html[data-sweep]::view-transition-old(root) {}", 0), n.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}", 1), s.cut = [n.cssRules[0], n.cssRules[1]]);
  } catch {
  }
  return Cs = s, s;
}
const of = (e) => {
  const [t, a, s] = Gl(e);
  return [t * 255, a * 255, s * 255];
}, Js = (e, t, a) => [e[0] + (t[0] - e[0]) * a, e[1] + (t[1] - e[1]) * a, e[2] + (t[2] - e[2]) * a];
function sf(e, t) {
  if (e) {
    const [s, o, n, i] = [0, 1, 2, 3].map((u) => of(e[u % e.length]));
    return { colors: [o, n, s, i, o, Js(n, i, 0.5), Js(o, s, 0.5)], ahead: i, behind: s };
  }
  const a = (s) => [0, 1, 2].map((o) => Z(t.a[o] + t.b[o] * Math.cos(2 * Math.PI * (t.c[o] * s + t.d[o]))) * 255);
  return { colors: [0, 1, 2, 3, 4, 5, 6].map((s) => a(s / 7)), ahead: Js(a(0.2), [255, 255, 255], 0.45), behind: Js(a(0.7), [0, 0, 0], 0.3) };
}
let as = null;
function nf(e) {
  if (!as) {
    const n = document.createElement("canvas");
    n.width = n.height = 1, as = n.getContext("2d", { willReadFrequently: !0 });
  }
  if (!as) return !1;
  as.clearRect(0, 0, 1, 1), as.fillStyle = e, as.fillRect(0, 0, 1, 1);
  const [t, a, s] = as.getImageData(0, 0, 1, 1).data, o = (n) => (n /= 255) <= 0.04045 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
  return 0.2126 * o(t) + 0.7152 * o(a) + 0.0722 * o(s) > 0.3;
}
function rf({ point: e, keep: t, under: a, work: s, change: o, S: n, from: i, colors: u, taken: r, finishOnInput: l, engine: c, w: h }) {
  Wo = !0;
  const p = t instanceof HTMLElement ? t : null, M = p?.contains(document.activeElement) ? document.activeElement : null;
  p && (p.inert = !0);
  const w = () => {
    !p || !p.inert || (p.inert = !1, M?.isConnected && document.activeElement === document.body && M.focus({ preventScroll: !0 }));
  }, { canvas: v, renderer: y, picture: g } = h, S = document.documentElement, k = innerWidth, f = innerHeight, b = devicePixelRatio || 1, T = typeof document.startViewTransition == "function" && k * f * b * b <= ef, d = r?.lean.canvas.isConnected ? r : null, x = !d;
  let E = d?.lean ?? null;
  const A = d?.gather ?? 0, I = d?.haze ?? 0, F = Hl(t, e, n.sink, A), D = () => n.beat > 0 ? os(n.beat) : void 0, Y = i === "center", oe = Y ? "center" : i === "left" || i === "right" ? "horizontal" : "vertical", _ = i === "right", Q = i === "top", se = Z(Math.sqrt(k * f / Jh), 0.6, 2.2), q = k / se, B = f / se, ge = Th(oe), fe = ge;
  for (const [J, ee] of Object.entries({ ...Y && !x ? tf : null, ...n.wave })) typeof ee == "number" && Number.isFinite(ee) && (fe[J] = ee);
  ge.palette = sf(u, n.palette), ge.cornerRadius = 0, ge.hairlineWidth /= Math.sqrt(se), ge.particleSize /= Math.sqrt(se);
  const ne = nf(Qo(document.body)), ve = ne ? Sh(ge) : ge, ft = zl(ve), Ee = Dh(ve), Ie = { data: new Float32Array(Ee.length * 3), count: 0 }, Xe = Ol(), et = { x: 0, y: 0, a: 0 }, st = Y && a?.isConnected ? a.getBoundingClientRect() : null, Gt = _ ? k - e.x : e.x, Me = Q ? f - e.y : e.y;
  let at;
  if (Y) at = st && st.width > 0 ? { x: st.left, y: st.top, w: st.width, h: st.height } : { x: Gt - 29 * se, y: Me - 29 * se, w: 58 * se, h: 58 * se };
  else if (oe === "horizontal") {
    const J = f - 48 * se;
    at = { x: -20 * se, y: (f - J) / 2, w: 40 * se, h: J };
  } else {
    const J = k - 48 * se;
    at = { x: (k - J) / 2, y: f - 20 * se, w: J, h: 40 * se };
  }
  const Ce = { x: at.x / se, y: at.y / se, w: at.w / se, h: at.h / se }, qe = Cr(k, f), Ct = Math.max(1, Math.round(k * qe)), tt = Math.max(1, Math.round(f * qe)), pe = (J) => J.hasAttribute("data-glass-skip") || T && J === t, $ = () => {
    g.remove(), g.width = g.height = 0;
  }, ce = (J) => {
    g.isConnected || document.body.appendChild(g), (g.width !== Ct || g.height !== tt) && (g.width = Ct, g.height = tt);
    const ee = g.getContext("2d");
    return ee ? (ee.setTransform(_ ? -qe : qe, 0, 0, Q ? -qe : qe, _ ? Ct : 0, Q ? tt : 0), ee.globalAlpha = 1, ee.fillStyle = Qo(document.body), ee.fillRect(0, 0, k, f), Bo(ee, document.body, { origin: { left: 0, top: 0 }, region: { left: 0, top: 0, right: k, bottom: f }, skip: pe }), y.setScreen(g, q, B, ve.blur, J), !0) : !1;
  };
  v.width = Ct, v.height = tt, v.style.width = `${k}px`, v.style.height = `${f}px`, v.style.transform = _ || Q ? `scale(${_ ? -1 : 1}, ${Q ? -1 : 1})` : "", y.clear();
  const He = (J = 0, ee = 0) => {
    const ie = Xe.radius - xn;
    if (ie <= 0) return "none";
    const we = [], Ne = ($t, Yt) => we.push(`${($t - J).toFixed(1)}px ${(Yt - ee).toFixed(1)}px`);
    for (const [$t, Yt] of [[-0.02, -0.02], [1.02, -0.02], [1.02, 1.02], [-0.02, 1.02], [-0.02, -0.02]]) Ne($t * k, Yt * f);
    const Ke = Math.cos(Xe.tilt), Ue = Math.sin(Xe.tilt);
    for (let $t = 0; $t <= 56; $t++) {
      const Yt = $t / 56 * Math.PI * 2, Aa = ((Math.cos(Yt) >= 0 ? Xe.spine : -Xe.spine) + ie * Math.cos(Yt)) / Xe.squash, ba = ie * Math.sin(Yt), xa = (Xe.ox + Ke * Aa - Ue * ba) * se, wa = (Xe.oy + Ue * Aa + Ke * ba) * se;
      Ne(_ ? k - xa : xa, Q ? f - wa : wa);
    }
    return `polygon(evenodd, ${we.join(", ")})`;
  }, pt = xn + ve.swell + 12;
  let U = "waiting";
  const Ve = performance.now();
  let yt = 0, ct = 0, ra = 0, oa = 1, Et = { gather: A, haze: I }, nt = !1, ot = null, dt = null;
  const Wt = /* @__PURE__ */ new Set(), Rt = () => {
    for (const J of h.cut ?? []) J.style.clipPath = "";
  }, vt = () => {
    const J = ot, ee = (!!J || !T && nt) && !Xe.hasCleared;
    ot = null, J?.skipTransition(), T || (ua(), ee || y.clearScreen("content")), E?.end(), E = null, w(), ee && nt && (nt = !1, ce("content"), $());
  }, jt = (J) => {
    vt(), J instanceof PointerEvent && J.isPrimary && J.button === 0 && Xl(J);
  }, ua = () => {
    const J = !!ot;
    ot = null, dt?.cancel(), dt = null, Rt();
    for (const ee of zs) removeEventListener(ee, jt, !0);
    S.removeAttribute("data-sweep"), Ul(Wt), t?.removeAttribute("data-sweep-kept"), J && U === "run" && vt();
  }, ha = () => {
    ra = performance.now(), oa = Et.gather, U = "run";
  }, rt = (J) => J.catch(() => {
  }).then(() => {
    Wo && (vt(), nt = !1, ce("content"), $(), requestAnimationFrame(ha));
  }), kt = () => {
    if (U = "turn", E?.still(), ce("content"), !T) {
      y.setSize(q, B), y.render(null, ve, ci(0, q, B, 0, ve.rimPulse), null, { floor: 1 }), document.body.appendChild(v), E?.end(), E = null, S.setAttribute("data-sweep", "");
      let we = Promise.resolve(), Ne = !1;
      (async () => {
        if (we = Promise.resolve().then(o), Ne = !await Promise.race([we.then(() => !0, () => !0), os(pr).then(() => !1)]), !!Wo) {
          if (Ne) {
            $(), rt(we);
            return;
          }
          nt = ce("revealed"), $();
          for (const Ke of zs) addEventListener(Ke, jt, { capture: !0, passive: !0 });
          ha();
        }
      })();
      return;
    }
    document.body.appendChild(v), wn(Wt), S.setAttribute("data-sweep", ""), st && t?.setAttribute("data-sweep-kept", "");
    let J = Promise.resolve(), ee = !1;
    const ie = document.startViewTransition(async () => {
      J = Promise.resolve().then(o), ee = !await Promise.race([J.then(() => !0, () => !0), os(pr).then(() => !1)]), ee || (nt = ce("revealed"), $(), wn(Wt));
    });
    ot = ie, ie.finished.catch(() => {
    }).then(ua), ie.ready.then(
      () => {
        if (ee) {
          ie.skipTransition(), $(), rt(J);
          return;
        }
        if (st)
          try {
            dt = S.animate({ opacity: [1, 0] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(sweep-keep)" }), dt.pause();
          } catch {
          }
        for (const we of zs) addEventListener(we, jt, { capture: !0, passive: !0 });
        ha();
      },
      () => {
        $(), rt(J);
      }
    );
  }, ut = () => {
    E?.end(), E = null, F.end(), ot?.skipTransition(), T || ua(), Rt(), v.remove(), $(), y.releaseScreens(), v.width = v.height = 1, Wo = !1, w();
  };
  Promise.all([s, os(x ? 0 : n.gather)]).then(D).then(
    () => {
      yt = performance.now(), ct = Et.gather, U = "snap";
    },
    // The work failed: the page is let go and nothing turns.
    ut
  );
  const le = st ? Math.max(...[st.left, st.right].flatMap((J) => [st.top, st.bottom].map((ee) => Math.hypot(J - (st.left + st.width / 2), ee - (st.top + st.height / 2))))) : 0;
  return c.drive(() => {
    if (!Wo) return !1;
    const J = performance.now();
    let { gather: ee, haze: ie } = Et;
    if (x && U === "snap")
      return kt(), !0;
    if (x && U === "waiting") return !0;
    if (U === "waiting" || U === "snap") {
      const we = Z((J - Ve) / (n.gather + n.beat));
      if (ee = A + Math.max(0, n.hold - A) * ko(we) * we, ie = I, U === "snap") {
        const Ne = Math.max(n.strike, ct), Ke = Ne > 0 ? n.snap * (1 - ct / Ne) : 0, Ue = Ke > 0 ? Z((J - yt) / Ke) : 1;
        if (ee = ct + (Ne - ct) * Wl(Ue), ie = I + (1 - I) * ko(Ue), Ue >= 1)
          return Et = { gather: ee, haze: ie }, E?.lean(ee, ie), F.to(ee), kt(), !0;
      }
    } else if (U === "run") {
      if (y.lost)
        return ut(), !1;
      const we = J - ra, Ne = Z(we / (ft * 1e3)), Ke = Math.max(0, 1 - Math.max(0, we - ve.anticipation * 1e3) / Math.max(1, n.letGo)) ** 2;
      if (ee = oa * Ke, ie = Math.min(1, oa) * Ke, Ne >= 1)
        return ut(), !1;
      if (Bh(Ne, Ce, q, B, ve, null, Xe), ot) {
        if (Xe.hasCleared) vt();
        else if (h.cut) {
          h.cut[0].style.clipPath = He();
          const $t = E?.canvas.getBoundingClientRect();
          h.cut[1].style.clipPath = $t ? He($t.left, $t.top) : "";
        }
        dt && (dt.currentTime = ko(Z((Xe.radius * se - le - 24) / (0.3 * f))) * 1e3);
      } else !T && S.hasAttribute("data-sweep") && Xe.hasCleared && vt();
      let Ue = 0;
      for (const $t of Ee)
        Nh($t, Xe, Ce, ve, et), !(et.a <= 2e-3) && (Ie.data[Ue * 3] = et.x, Ie.data[Ue * 3 + 1] = et.y, Ie.data[Ue * 3 + 2] = Math.floor($t.size * 10) + Math.min(et.a, 0.999), Ue++);
      Ie.count = Ue, y.setSize(q, B), y.setBlur(ve.blur), y.render(Xe, ve, ci(Ne * ft, q, B, 0, ve.rimPulse), Ie, { floor: 0, gain: 1, round: !0, same: !nt, light: ne, release: nt ? pt : 0, carryOld: !T && nt });
    }
    return Et = { gather: ee, haze: ie }, E?.lean(ee, ie), F.to(ee), !0;
  }), !0;
}
const ko = (e) => e * e * (3 - 2 * e), Wl = (e) => 1 - (1 - e) ** 3, Gl = (e) => {
  const t = e.replace("#", ""), a = parseInt(t.length === 3 ? t.replace(/./g, "$&$&") : t, 16) || 0;
  return [(a >> 16) / 255, (a >> 8 & 255) / 255, (a & 255) / 255];
}, os = (e) => new Promise((t) => setTimeout(t, e));
function Xl(e) {
  const t = (o) => {
    if (s(), o.target !== document.documentElement) return;
    const n = document.elementFromPoint(e.clientX, e.clientY);
    !(n instanceof HTMLElement) || n === document.documentElement || (o.stopImmediatePropagation(), n.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({ preventScroll: !0 }), n.click());
  }, a = setTimeout(() => s(), 1500), s = () => {
    clearTimeout(a), removeEventListener("click", t, !0);
  };
  addEventListener("click", t, !0);
}
function lf({ zone: e, along: t, lag: a, center: s, sideways: o, far: n }) {
  const r = a + e, l = Math.ceil((r + e + 1.5 * t) / 4), c = l * 4, h = document.createElement("canvas");
  h.width = o ? l : 96, h.height = o ? 96 : l;
  const p = h.getContext("2d");
  if (!p) return null;
  const M = p.createImageData(h.width, h.height);
  for (let y = 0; y < 96; y++) {
    const g = Z(((y + 0.5) / 96 - s) / 0.5, -1, 1), S = r - a * g * g;
    for (let k = 0; k < l; k++) {
      const f = Z(((k + 0.5) * 4 - S + e) / (2 * e)), b = n ? l - 1 - k : k;
      M.data[(o ? y * h.width + b : b * h.width + y) * 4 + 3] = Math.round(255 * f * f * (3 - 2 * f));
    }
  }
  p.putImageData(M, 0, 0);
  const w = h.toDataURL("image/png"), v = new Image();
  return v.src = w, v.decode?.().catch(() => {
  }), { url: w, length: c, crest: r, read: v };
}
let Wo = !1;
const cf = () => typeof document < "u" && !document.hidden && typeof document.startViewTransition == "function" && !matchMedia("(prefers-reduced-motion: reduce)").matches, uf = (e, t, a, s) => Mh(e, { span: t ?? Math.min(innerWidth, innerHeight), keep: a, soft: df(a), above: s, skip: a && ((o) => o === a) }), df = (e) => {
  if (!e?.hasAttribute("data-sweep-keep")) return 0;
  const t = getComputedStyle(e);
  return Math.max(0, Math.min(parseFloat(t.paddingTop), parseFloat(t.paddingRight), parseFloat(t.paddingBottom), parseFloat(t.paddingLeft)) || 0);
};
function Hl(e, t, a, s) {
  const o = a > 0 && e instanceof HTMLElement ? e : null;
  if (!o) return { to: (u) => {
  }, end: () => {
  } };
  const n = o.getBoundingClientRect(), i = { origin: o.style.transformOrigin, transform: o.style.transform };
  return o.style.transformOrigin = `${t.x - n.left}px ${t.y - n.top}px`, {
    to: (u) => {
      o.style.transform = `scale(${(1 / (1 + a * Pa.pull * Math.max(0, u - s))).toFixed(4)})`;
    },
    end: () => {
      o.style.transformOrigin = i.origin, o.style.transform = i.transform;
    }
  };
}
let hi = null;
function hf(e) {
  return ff(e, !1);
}
function ff({ at: e, keep: t, under: a = t, span: s, above: o, tune: n, work: i, change: u, ...r }, l) {
  const c = { ...Dl, ...n }, h = r.from ?? c.from, p = r.colors !== void 0 ? r.colors : c.colors, M = hi;
  hi = null;
  const w = cf() && !Wo ? So() : null, v = w && c.look === "wave" ? af() : null;
  if (w && v) return rf({ point: e, keep: t, under: a, work: i, change: u, S: c, from: h, colors: p?.length ? p : null, taken: M, finishOnInput: l, engine: w, w: v });
  const y = w && Zh();
  if (!w || !y)
    return M?.lean.end(), !1;
  Wo = !0;
  const g = t instanceof HTMLElement ? t : null, S = g?.contains(document.activeElement) ? document.activeElement : null;
  g && (g.inert = !0);
  const { canvas: k, gl: f, at: b } = y, T = document.documentElement, d = innerWidth, x = innerHeight, E = Cr(d, x), A = M?.lean.canvas.isConnected ? M : null;
  let I = A ? A.lean : uf(e, s, t, o);
  const F = A?.gather ?? 0, D = A?.haze ?? 0, Y = Hl(t, e, c.sink, F), oe = () => c.beat > 0 ? os(c.beat) : void 0, _ = p?.length ? p : null, Q = h === "center", se = h === "left" || h === "right", q = h === "bottom" || h === "right", B = c.wake > 0 && !!_, ge = Math.max(0.2, c.linger), fe = B ? ge : Math.max(0.2, Math.sqrt(4.6 / c.tight)), ne = Math.hypot(Math.max(e.x, d - e.x), Math.max(e.y, x - e.y)) / x, ve = Q ? { start: 0, end: ne + fe } : { start: -0.2, end: 1 + fe + c.curve }, ft = Z(se ? e.y / x : e.x / d), Ee = (rt, kt) => {
    const ut = q ? 1 - kt : kt;
    return se ? [ut * d, rt * x] : [rt * d, ut * x];
  }, Ie = (rt, kt = 0, ut = 0) => {
    const le = ve.start + (ve.end - ve.start) * rt, J = [], ee = (ie, we) => J.push(`${(ie - kt).toFixed(1)}px ${(we - ut).toFixed(1)}px`);
    if (Q) {
      const ie = [[-0.02, -0.02], [1.02, -0.02], [1.02, 1.02], [-0.02, 1.02], [-0.02, -0.02]];
      for (const [we, Ne] of ie) ee(we * d, Ne * x);
      for (let we = 0; we <= 48; we++) {
        const Ne = we / 48 * Math.PI * 2;
        ee(e.x + Math.cos(Ne) * le * x, e.y + Math.sin(Ne) * le * x);
      }
      return `polygon(evenodd, ${J.join(", ")})`;
    }
    for (let ie = 0; ie <= 32; ie++) {
      const we = -0.02 + 1.04 * ie / 32, Ne = Z((we - ft) / 0.5, -1, 1);
      ee(...Ee(we, le - c.curve * Ne * Ne));
    }
    return ee(...Ee(1.02, le + 3)), ee(...Ee(-0.02, le + 3)), `polygon(${J.join(", ")})`;
  }, Xe = se ? d : x, et = Q ? 0 : Math.max(0, c.soft) * 0.5 * Xe / Math.sqrt(c.tight), st = et > 0 ? lf({ zone: et, along: Xe, lag: c.curve * Xe, center: ft, sideways: se, far: q }) : null, Gt = ((Q ? ne : 1 + c.curve + et / Xe) - ve.start) / (ve.end - ve.start);
  k.width = Math.round(d * E), k.height = Math.round(x * E), k.style.width = `${d}px`, k.style.height = `${x}px`, f.viewport(0, 0, k.width, k.height), f.uniform2f(b.uRes, k.width, k.height), f.uniform1f(b.uTight, c.tight), f.uniform2f(b.uTravel, ve.start, ve.end), f.uniform1f(b.uHue, y.hue), f.uniform1f(b.uBrightness, T.getAttribute("data-theme") === "dark" ? c.dim : c.brightness), f.uniform1f(b.uSwell, c.swell), f.uniform1f(b.uCurve, c.curve), f.uniform1f(b.uCenter, ft), f.uniform1f(b.uFrom, Vh.indexOf(h)), f.uniform2f(b.uOrigin, e.x * E, e.y * E), f.uniform1f(b.uEdge, c.edge * E), f.uniform1f(b.uTones, c.tones), f.uniform1f(b.uWake, c.wake * E), f.uniform1f(b.uLine, Math.max(0.5, c.line) * E), f.uniform1f(b.uDots, c.dots), f.uniform1f(b.uDpr, E), f.uniform1f(b.uLinger, ge);
  const Me = Q && a ? a.getBoundingClientRect() : null, at = () => {
    const rt = a?.isConnected ? a.getBoundingClientRect() : null;
    if (!a || !rt || rt.width <= 0) return;
    const kt = Math.min(rt.width / 2, rt.height / 2, parseFloat(getComputedStyle(a).borderTopLeftRadius) || 0);
    f.uniform4f(b.uUnder, (rt.left + rt.width / 2) * E, (rt.top + rt.height / 2) * E, rt.width / 2 * E, rt.height / 2 * E), f.uniform1f(b.uUnderR, kt * E);
  };
  f.uniform4f(b.uUnder, 0, 0, 0, 0), Me && at();
  const Ce = Me ? Math.max(Math.hypot(Me.left - e.x, Me.top - e.y), Math.hypot(Me.right - e.x, Me.top - e.y), Math.hypot(Me.left - e.x, Me.bottom - e.y), Math.hypot(Me.right - e.x, Me.bottom - e.y)) : 0, qe = [(Ce + 24) / (ve.end * x), (Ce + 24) / (ve.end * x) + 0.3 / ve.end].map((rt) => Z(rt, 0, 0.98)), Ct = (rt) => 1 - ko(Z((rt - qe[0]) / Math.max(1e-3, qe[1] - qe[0])));
  if (f.uniform1f(b.uStops, _ ? 1 : 0), _) for (let rt = 0; rt < 4; rt++) f.uniform3f(b[`uC${rt}`], ...Gl(_[rt % _.length]));
  const { a: tt, b: pe, c: $, d: ce } = c.palette;
  f.uniform3f(b.uPalA, tt[0], tt[1], tt[2]), f.uniform3f(b.uPalB, pe[0], pe[1], pe[2]), f.uniform3f(b.uPalC, $[0], $[1], $[2]), f.uniform3f(b.uPalD, ce[0], ce[1], ce[2]), f.clearColor(0, 0, 0, 0), f.clear(f.COLOR_BUFFER_BIT), document.body.appendChild(k);
  const He = c.hold >= c.strike;
  let pt = "waiting";
  const U = performance.now();
  let Ve = 0, yt = 0, ct = 0, ra = 1, oa = 1, Et = { gather: F, haze: D, progress: 0, strength: 0 }, nt = null, ot = [];
  const dt = /* @__PURE__ */ new Set(), Wt = () => {
    nt?.skipTransition(), I?.end(), I = null;
  }, Rt = (rt) => {
    Wt(), rt instanceof PointerEvent && rt.isPrimary && rt.button === 0 && Xl(rt);
  }, vt = () => {
    nt = null;
    for (const rt of ot) rt.cancel();
    ot = [];
    for (const rt of zs) removeEventListener(rt, Rt, !0);
    T.removeAttribute("data-sweep"), Ul(dt), t?.removeAttribute("data-sweep-kept"), pt === "run" && Wt();
  }, jt = () => {
    ct = performance.now(), ra = Et.strength, oa = Et.gather, pt = "run";
  }, ua = () => {
    pt = "turn", I?.still(), wn(dt), T.setAttribute("data-sweep", ""), Me && t?.setAttribute("data-sweep-kept", "");
    let rt = Promise.resolve(), kt = !1;
    const ut = document.startViewTransition(async () => {
      rt = Promise.resolve().then(u), kt = !await Promise.race([rt.then(() => !0, () => !0), os(pr).then(() => !1)]), kt || wn(dt);
    });
    nt = ut, ut.finished.catch(() => {
    }).then(vt), ut.ready.then(
      () => {
        if (kt) {
          ut.skipTransition(), rt.catch(() => {
          }).then(() => {
            Wt(), requestAnimationFrame(jt);
          });
          return;
        }
        const le = (we, Ne = 0, Ke = 0) => {
          try {
            const Ue = T.animate({ clipPath: [Ie(0, Ne, Ke), Ie(1, Ne, Ke)] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: we });
            Ue.pause(), ot.push(Ue);
          } catch {
          }
        }, J = (we, Ne = 0, Ke = 0) => {
          if (!st) return !1;
          try {
            const Ue = (ba) => {
              const xa = (ve.start + (ve.end - ve.start) * ba) * Xe - st.crest, wa = q ? Xe - xa - st.length : xa;
              return se ? `${(wa - Ne).toFixed(1)}px ${-Ke}px` : `${-Ne}px ${(wa - Ke).toFixed(1)}px`;
            }, $t = se ? `${st.length}px ${x}px` : `${d}px ${st.length}px`, Yt = `url("${st.url}")`, Aa = T.animate(
              { maskImage: [Yt, Yt], maskSize: [$t, $t], maskRepeat: ["no-repeat", "no-repeat"], maskPosition: [Ue(0), Ue(1)] },
              { duration: 1e3, fill: "both", easing: "linear", pseudoElement: we }
            );
            return Aa.pause(), ot.push(Aa), !0;
          } catch {
            return !1;
          }
        }, ee = (we, Ne = 0, Ke = 0) => {
          J(we, Ne, Ke) || le(we, Ne, Ke);
        };
        ee("::view-transition-old(root)");
        const ie = I?.canvas.getBoundingClientRect();
        if (ie && ee("::view-transition-new(sweep-lean)", ie.left, ie.top), Me)
          try {
            const we = T.animate({ opacity: [1, 1, 0, 0], offset: [0, qe[0], qe[1], 1] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(sweep-keep)" });
            we.pause(), ot.push(we);
          } catch {
          }
        for (const we of zs) addEventListener(we, Rt, { capture: !0, passive: !0 });
        jt();
      },
      // No transition after all (the browser skipped it): the band still runs, over the new page.
      () => rt.catch(() => {
      }).then(() => {
        Wt(), jt();
      })
    );
  }, ha = () => {
    I?.end(), I = null, Y.end(), nt?.skipTransition(), k.remove(), k.width = k.height = 1, Wo = !1, g && (g.inert = !1, S?.isConnected && document.activeElement === document.body && S.focus({ preventScroll: !0 }));
  };
  return Promise.all([i, os(c.gather)]).then(oe).then(
    () => {
      Ve = performance.now(), yt = Et.gather, pt = "snap";
    },
    // The work failed: the page is let go and nothing turns.
    ha
  ), w.drive(() => {
    if (!Wo) return !1;
    const rt = performance.now();
    let { gather: kt, haze: ut, progress: le, strength: J } = Et, ee = { along: 0, ring: 0 };
    if (pt === "waiting" || pt === "snap") {
      const ie = Z((rt - U) / (c.gather + c.beat));
      if (kt = F + Math.max(0, c.hold - F) * ko(ie) * ie, ut = He ? Math.max(D, Math.min(1, kt)) : D, J = (He ? 1 : 0.55) * ko(ie), le = c.peek * ko(ie), pt === "snap") {
        const we = Math.max(c.strike, yt), Ne = we > 0 ? c.snap * (1 - yt / we) : 0, Ke = Ne > 0 ? Z((rt - Ve) / Ne) : 1;
        kt = yt + (we - yt) * Wl(Ke), ut = D + (1 - D) * ko(Ke), J = Math.max(J, ko(Ke)), Ke >= 1 && ua();
      }
    } else if (pt === "run") {
      const ie = rt - ct, we = Z(ie / c.run), Ne = Math.max(0, 1 - ie / c.release) ** 2;
      kt = oa * Ne, ut = Math.min(1, oa) * Ne;
      const Ke = c.rippleRun > 0 ? Z(ie / c.rippleRun) : 1;
      ee = { along: Pa.peek + (1 - Pa.peek) * (1 - (1 - Ke) ** 2.4), ring: c.ripple * (1 - Ke) ** 1.2 * ko(Z(ie / c.ramp)) }, le = c.peek + (1 - c.peek) * (1 - (1 - we) ** 2.4), J = (B ? 1 - ko(Z((we - 0.7) / 0.3)) : (1 - we) ** 1.2) * (ra + (1 - ra) * ko(Z(ie / c.ramp)));
      for (const Ue of ot) Ue.currentTime = Z(le) * 1e3;
      if (nt && le >= Gt && Wt(), we >= 1)
        return ha(), !1;
    }
    return Et = { gather: kt, haze: ut, progress: le, strength: J }, I?.lean(kt, ut), Y.to(kt), I?.ripple(ee.along, ee.ring), f.uniform1f(b.uTime, (rt - y.born) / 1e3), f.uniform1f(b.uProgress, le), f.uniform1f(b.uAlpha, Z(J * c.alpha, 0, 1.5)), f.uniform1f(b.uUnderA, pt === "run" ? Ct(le) : 1), f.uniform1f(b.uDusk, Z(c.dusk) * Z(kt)), Me && at(), f.clear(f.COLOR_BUFFER_BIT), f.drawArrays(f.TRIANGLE_STRIP, 0, 4), !0;
  }), !0;
}
function pf(e, t = Dl.from) {
  const a = e.getBoundingClientRect(), s = t === "center" && e.matches('[role="slider"]'), o = { x: s ? a.right - a.height / 2 : a.left + a.width / 2, y: a.top + a.height / 2 };
  let n = 0;
  for (const c of document.querySelectorAll("[data-sweep-above]")) n = Math.max(n, c.getBoundingClientRect().bottom);
  const i = n < o.y ? n : 0, u = t === "top" ? { x: o.x, y: i } : t === "bottom" ? { x: o.x, y: innerHeight } : t === "left" ? { x: 0, y: o.y } : t === "right" ? { x: innerWidth, y: o.y } : o, r = t === "center" && n < o.y ? (o.y - n) / Pa.reach : 1 / 0, l = s && e.querySelector('[data-glass-slide="disc"]') || e;
  return { at: u, keep: e.closest("[data-sweep-keep]") ?? e, under: l, span: Math.min(innerWidth, innerHeight, r), above: i, from: t };
}
const mf = ["type", "data-state", "aria-busy", "aria-disabled", "disabled"], gf = ["data-glass-letter"], vf = ["data-glass-in"], bf = ["data-glass-in"], xf = { class: "sr-only" }, wf = {
  role: "status",
  class: "sr-only"
}, yf = 0.54, Mf = 0.6, kf = `
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`, _n = "duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", Mv = /* @__PURE__ */ Ut({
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
    }, n = { duration: 0.25, gap: 0.01 }, i = (F) => `linear-gradient(${F},transparent,#000 8px,#000 calc(100% - 8px),transparent)`, u = {
      maskImage: `${i("to right")},${i("to bottom")}`,
      maskComposite: "intersect",
      WebkitMaskImage: `${i("to right")},${i("to bottom")}`,
      WebkitMaskComposite: "source-in"
    }, r = { scale: "var(--glass-bend, 1)" }, l = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": !0 }, c = e, h = a, p = Nt("idle"), M = Nt(!1), w = Nt(!1), v = Nt(0), y = Nt(), g = Kt();
    let S = !0, k = 0, f;
    const b = Te(() => s[c.size]), T = Te(() => {
      if (p.value === "pending") return c.pendingLabel;
      if (p.value === "success") return c.successLabel;
      if (M.value) return c.errorLabel ?? c.retryLabel;
    }), d = Te(() => T.value ?? c.label), x = Te(() => T.value ?? ""), E = Te(() => {
      const F = w.value ? n.duration + n.gap * Math.max(0, Array.from(d.value).length - 1) : 0;
      return Math.max(F, w.value ? yf : 0) + Mf;
    });
    io(() => {
      if (document.getElementById("liquid-glass-letters")) return;
      const F = document.createElement("style");
      F.id = "liquid-glass-letters", F.textContent = kf, document.head.append(F);
    }), zo(() => {
      S = !1, f?.();
    }), ht(g, (F, D, Y) => {
      if (!F) return;
      const oe = new ResizeObserver(() => {
        y.value = F.offsetWidth;
      });
      oe.observe(F), Y(() => oe.disconnect());
    }, { flush: "post" }), ht([p, () => c.resetAfter], ([F, D], Y, oe) => {
      if (F !== "success" || !D) return;
      const _ = setTimeout(() => {
        p.value = "idle";
      }, D);
      oe(() => clearTimeout(_));
    });
    function A() {
      k++, f?.(), f = void 0, p.value = "idle", M.value = !1;
    }
    ht(() => c.resetKey, A), t({ reset: A });
    function I(F) {
      const D = F.currentTarget, Y = c.onAction ?? c.action;
      if (p.value !== "idle" || c.disabled || !Y) return;
      const oe = ++k, _ = () => S && oe === k;
      w.value = !0, M.value = !1, p.value = "pending";
      const Q = new Promise((ne, ve) => {
        f = () => ve(new Error("Action reset")), Promise.resolve(Y()).then(ne, ve);
      }), se = () => {
        _() && (f = void 0, p.value = "success", v.value++, h("success"));
      }, q = (ne) => {
        _() && (f = void 0, p.value = "idle", M.value = !0, h("actionError", ne), h("error", ne));
      }, B = c.sweep === !0 ? {} : c.sweep || null;
      if (!B) return void Q.then(se, q);
      const ge = async () => {
        if (se(), !_()) return;
        const ne = await B.change?.();
        return await Mr(), ne;
      }, fe = pf(D, B.from);
      c.material === "clear" && (fe.under = null), hf({ ...fe, colors: B.colors, tune: B.tune, work: Q, change: ge }) ? Q.catch(q) : Q.then(ge, q);
    }
    return (F, D) => (L(), V("button", {
      type: e.type,
      "data-glass-host": "",
      "data-glass-tempo": "quick",
      "data-state": p.value,
      "aria-busy": p.value === "pending",
      "aria-disabled": p.value !== "idle" || void 0,
      disabled: e.disabled,
      onClick: I,
      style: Je({ paddingRight: b.value.merged + "px" }),
      class: ze(["glass-native inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default", [b.value.host, o[e.material]]])
    }, [
      Ge(To, {
        material: e.material,
        tint: e.tint,
        droplet: p.value === "idle" ? "apart" : "merged",
        pulse: v.value,
        "pulse-hold": E.value
      }, null, 8, ["material", "tint", "droplet", "pulse", "pulse-hold"]),
      W("span", {
        "aria-hidden": "true",
        class: ze(["relative -m-4 inline-flex overflow-hidden p-4 transition-[width]", _n]),
        style: Je({ boxSizing: "content-box", width: y.value === void 0 ? void 0 : y.value + "px", ...u, ...r })
      }, [
        W("span", {
          ref_key: "sizer",
          ref: g,
          class: "invisible absolute"
        }, [
          T.value === void 0 ? Bt(F.$slots, "default", {}, () => [
            da(We(d.value), 1)
          ], void 0, 0) : (L(), V(Vt, { key: 1 }, [
            da(We(d.value), 1)
          ], 64))
        ], 512),
        T.value !== void 0 || !F.$slots.default ? (L(), V("span", { key: p.value }, [
          (L(!0), V(Vt, null, pa(Array.from(d.value), (Y, oe) => (L(), V("span", {
            key: oe,
            "data-glass-letter": w.value ? "" : void 0,
            style: Je({ "--glass-c": oe })
          }, We(Y), 13, gf))), 128))
        ])) : (L(), V("span", {
          key: p.value + "-slot",
          "data-glass-in": w.value ? "" : void 0
        }, [
          Bt(F.$slots, "default")
        ], 8, vf))
      ], 4),
      W("span", {
        "aria-hidden": "true",
        class: ze(["shrink-0 transition-[width]", _n]),
        style: Je({ width: (p.value === "idle" ? b.value.apart - b.value.merged : 0) + "px" })
      }, null, 4),
      p.value === "idle" ? (L(), V("span", {
        key: 0,
        "aria-hidden": "true",
        "data-glass-fallback": "",
        class: "pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",
        style: Je({ right: b.value.cap + "px" })
      }, null, 4)) : Ye("", !0),
      W("span", {
        "aria-hidden": "true",
        "data-glass-drop": "",
        class: ze(["pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0", [_n, b.value.drop]]),
        style: Je({ ...r, translate: p.value === "idle" ? void 0 : "-3px" })
      }, [
        (L(), V("span", {
          key: p.value,
          class: "flex",
          "data-glass-in": w.value ? "" : void 0
        }, [
          p.value === "pending" ? (L(), V("svg", Ta({ key: 0 }, l, {
            "stroke-width": "2.5",
            "data-glass-spin": ""
          }), [...D[0] || (D[0] = [
            W("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" }, null, -1)
          ])], 16)) : p.value === "success" ? (L(), V("svg", Ta({ key: 1 }, l, { "stroke-width": "2.5" }), [...D[1] || (D[1] = [
            W("path", {
              "data-glass-draw": "",
              d: "M4.5 12.75l6 6 9-13.5"
            }, null, -1)
          ])], 16)) : Bt(F.$slots, "icon", {}, () => [
            (L(), V("svg", Ta(l, { "stroke-width": "2" }), [...D[2] || (D[2] = [
              W("path", { d: "M4 12h14" }, null, -1),
              W("path", { d: "m11 5 7 7-7 7" }, null, -1)
            ])], 16))
          ], void 0, 2)
        ], 8, bf))
      ], 6),
      W("span", xf, [
        Bt(F.$slots, "default", {}, () => [
          da(We(c.label), 1)
        ])
      ]),
      W("span", wf, We(x.value), 1)
    ], 14, mf));
  }
}), Sf = {
  "data-glass-host": "",
  class: "pointer-events-none inline-flex h-[22px] w-16 items-center overflow-visible rounded-full bg-[#3291FF] text-xs leading-none font-semibold tracking-[-0.01em] [:where(&)]:text-white"
}, Tf = { class: "sr-only" }, Ef = {
  "aria-hidden": "true",
  "data-glass-fallback": "",
  class: "flex w-full overflow-hidden rounded-full [mask-image:linear-gradient(to_right,transparent,#000_18%,#000_82%,transparent)] motion-reduce:hidden"
}, Rf = {
  "data-glass-marquee": "",
  class: "flex w-max shrink-0 items-center"
}, Cf = { class: "px-1" }, Af = {
  "aria-hidden": "true",
  "data-glass-fallback": "",
  class: "hidden w-full text-center motion-reduce:block"
}, qn = 80, Lf = 3.5, Ff = 1.6, kv = /* @__PURE__ */ Ut({
  __name: "GlassBadge",
  props: {
    text: {},
    dotColor: {},
    speed: { default: 0.4 },
    tint: { default: 0.82 }
  },
  setup(e) {
    const t = qn * 1.35 / 120, a = e, s = Kt();
    return io(Hs), ht(() => [s.value, a.text, a.dotColor, a.speed, a.tint], ([o, n, i, u, r], l, c) => {
      const h = o?.parentElement, p = o?.getContext("2d"), M = So();
      if (!o || !h || !p || !M) return;
      let w = 0, v = 0, y = [1, 1, 1], g = "blue", S = "white", k = "white", f = "600 12px sans-serif", b = 0, T = !1, d = 1, x = !1;
      const E = { canvas: document.createElement("canvas"), small: document.createElement("canvas"), stale: !0, at: 0 }, A = () => {
        w = h.offsetWidth, v = h.offsetHeight;
        const se = M.resolveColor(Qo(h.parentElement));
        y = [se[0], se[1], se[2]];
        const q = "glassReady" in h.dataset;
        q && delete h.dataset.glassReady;
        const B = getComputedStyle(h), ge = M.resolveColor(B.backgroundColor);
        q && (h.dataset.glassReady = ""), g = ws([ge[0], ge[1], ge[2]]), S = B.color, k = i ?? B.color, f = `${B.fontWeight} ${B.fontSize} ${B.fontFamily}`, E.stale = !0;
      }, I = {
        canvas: o,
        ctx: p,
        dirty: !0,
        visible: !1,
        step: (se, q) => (T = q, q || !I.visible ? !1 : (d += ((x ? Lf : 1) - d) * Math.min(1, se * Ff), b += se * u * d, !0)),
        lens: (se) => {
          if ((se || !w) && A(), w < 2 || v < 2) return null;
          const q = 6, B = 8, ge = Math.round(v * 0.9 + 6), fe = h.getBoundingClientRect();
          return {
            left: -q,
            top: -B,
            width: w + 2 * q,
            height: v + B + ge,
            unit: v / qn,
            cx: q + w / 2,
            cy: B + v / 2,
            hx: w / 2,
            hy: v / 2,
            radius: 999,
            bodyX: 0,
            bevel: qn * 0.42,
            shadow: 0.1,
            shadowSoftness: 30 * t,
            shadowOffset: 12 * t,
            strength: 1,
            color: y,
            surface: y,
            edgeClear: 0,
            refraction: {
              paint: (ne) => {
                const ve = ne.getTransform().a;
                ne.translate(q, B);
                const ft = performance.now(), Ee = ne.canvas.width, Ie = ne.canvas.height;
                if (E.stale || ft - E.at > 500) {
                  E.stale = !1, E.at = ft;
                  const st = Math.max(1, Math.round(Ee / 4)), Gt = Math.max(1, Math.round(Ie / 4));
                  E.small.width = st, E.small.height = Gt;
                  const Me = E.small.getContext("2d");
                  if (Me) {
                    Me.setTransform(ve / 4, 0, 0, ve / 4, q * ve / 4, B * ve / 4), Me.fillStyle = ws(y), Me.fillRect(-q, -B, Ee, Ie);
                    const at = h.offsetParent ?? document.body;
                    Bo(Me, at, {
                      origin: { left: fe.left, top: fe.top },
                      region: { left: fe.left - q, top: fe.top - B, right: fe.right + q, bottom: fe.bottom + ge },
                      skip: (Ce) => Ce === h,
                      onStale: () => {
                        E.stale = !0, I.dirty = !0, M.wake();
                      }
                    });
                  }
                }
                ne.save(), ne.setTransform(1, 0, 0, 1, 0, 0), ne.imageSmoothingQuality = "high", ne.drawImage(E.small, 0, 0, Ee, Ie), ne.restore(), ne.globalAlpha = r, ne.fillStyle = g, ne.fillRect(-q, -B, w + 2 * q, v + B + ge), ne.globalAlpha = 1, ne.font = f, ne.textBaseline = "middle", ne.fillStyle = S;
                const Xe = v / 2 + 0.5;
                if (T) {
                  ne.textAlign = "center", ne.fillText(n, w / 2, Xe);
                  return;
                }
                const et = ne.measureText(n).width + 12;
                ne.textAlign = "left";
                for (let st = -(b % 1 * et) - et; st < w + et; st += et)
                  ne.fillStyle = S, ne.fillText(n, st + 6, Xe), ne.fillStyle = k, ne.fillRect(st - 2, v / 2 - 1.5, 4, 4);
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
              paint: (ne, ve) => {
                Xs(ne, document.body, { left: fe.left - q, top: fe.top - B, width: w + 2 * q, height: v + B + ge }, ve, {
                  skip: (ft) => ft === h || ft.hasAttribute("data-glass-skip"),
                  onStale: F
                });
              }
            },
            screenX: fe.left + w / 2,
            screenY: fe.top + v / 2
          };
        },
        drawn: () => {
          h.dataset.glassReady = "";
        },
        lost: () => {
          delete h.dataset.glassReady;
        }
      }, F = () => {
        I.dirty = !0, M.wake();
      }, D = new IntersectionObserver(([se]) => {
        I.visible = se.isIntersecting, F();
      });
      D.observe(h);
      const Y = new ResizeObserver(F);
      Y.observe(h);
      const oe = h.offsetParent;
      oe && Y.observe(oe);
      const _ = (se) => {
        se.pointerType === "mouse" && (x = !0);
      }, Q = () => {
        x = !1;
      };
      oe?.addEventListener("pointerenter", _), oe?.addEventListener("pointerleave", Q), M.add(I), c(() => {
        M.remove(I), p.clearRect(0, 0, o.width, o.height), D.disconnect(), Y.disconnect(), oe?.removeEventListener("pointerenter", _), oe?.removeEventListener("pointerleave", Q), delete h.dataset.glassReady;
      });
    }, { flush: "post" }), (o, n) => (L(), V("span", Sf, [
      W("canvas", {
        ref_key: "canvasRef",
        ref: s,
        "aria-hidden": "true",
        style: { position: "absolute", "max-width": "none", "pointer-events": "none", width: "0", height: "0" }
      }, null, 512),
      W("span", Tf, We(e.text), 1),
      W("span", Ef, [
        W("span", Rf, [
          (L(), V(Vt, null, pa(4, (i) => W("span", {
            key: i,
            class: "flex items-center"
          }, [
            W("span", Cf, We(e.text), 1),
            W("span", {
              class: "size-1",
              style: Je({ background: e.dotColor ?? "currentColor" })
            }, null, 4)
          ])), 64))
        ])
      ]),
      W("span", Af, We(e.text), 1)
    ]));
  }
}), fi = 120, pi = 0.6, Ha = { tint: 0.6, darkTint: 0.6, dark: [0, 0, 0], blur: 10.25, frostMix: 0.89, frostEdge: 1.15, saturation: 1.5, bendCurve: 12, bendDepth: 0.7 }, $f = 0.92, Uo = { alpha: 0.08, darkAlpha: 0.79, width: 0.3 }, un = {
  tint: Ha.tint,
  blur: Ha.blur,
  optics: {
    borderColor: "#000000",
    borderAlpha: Uo.alpha,
    borderWidth: Uo.width,
    frostMix: Ha.frostMix,
    frostEdge: Ha.frostEdge,
    saturation: Ha.saturation,
    bendDepth: Ha.bendDepth,
    bendCurve: Ha.bendCurve,
    dark: { tintColor: "#000000", borderColor: "#ffffff", borderAlpha: Uo.darkAlpha }
  }
}, en = 16, Pf = 1, Vn = 28, Bf = 56, Ca = bd, Yn = ":is([role=option],[role=menuitem],[data-glass-item])", _l = 7, mi = (e) => Math.min(e, _l) * Ca.itemsGap + Math.max(Ca.itemsFade, 0.01), gi = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", zf = ":is([role=listbox],[role=menu],[data-glass-list])", vi = 0.07, ql = ["--glass-ride-x", "--glass-ride-y", "--glass-zoom", "--glass-clip", "--glass-soft"], If = { omega: 28, zeta: 1 }, Of = { omega: 16, zeta: 1 }, Df = 0.3, bi = 1.08, Nf = 1.04, Uf = 0.08, Wf = 6, Gf = 0.16, Kn = { lift: 0.55, bloom: 7, alpha: 0.65 }, jn = { duration: 0.4, gap: 0.01, blur: 10 }, tn = 1.06, Xf = 2, xi = (e, t) => e * (window.devicePixelRatio || 1) >= Xf ? `blur(${e.toFixed(t)}px)` : "";
function Hf(e, t, a, s, o) {
  const n = Math.min(e.r, e.hx, e.hy), i = (l) => {
    const c = Math.abs(t * l) + s * l, h = Math.abs(a * l) + o * l;
    if (c > e.hx + 0.5 || h > e.hy + 0.5) return !1;
    const p = c - (e.hx - n), M = h - (e.hy - n);
    return p <= 0 || M <= 0 || p * p + M * M <= (n + 0.5) * (n + 0.5);
  };
  if (i(1)) return 1;
  let u = 0.2, r = 1;
  for (let l = 0; l < 12; l++) {
    const c = (u + r) / 2;
    i(c) ? u = c : r = c;
  }
  return u;
}
const _f = `
${yl}
${[...ql, "--glass-list-lit"].map((e) => `@property ${e}{syntax:'*';inherits:false}`).join(`
`)}
[data-glass-popup]{isolation:isolate;overflow:visible!important;background:transparent;border:0}
[data-glass-popup][data-glass-off]{background:rgb(255 255 255 / .86);border:1px solid rgb(0 0 0 / .1);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
:is(.dark,[data-theme=dark]) [data-glass-popup][data-glass-off]{background:rgb(23 23 23 / .86);border-color:rgb(255 255 255 / .14);color:white}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:var(--glass-out,0)}
[data-glass-popup]:not([data-glass-off]) :is([role=option],[role=menuitem],[data-glass-item]){--glass-in:clamp(0,calc((var(--glass-items,0) - min(var(--glass-i,0),${_l}) * var(--glass-gap)) / var(--glass-fade)),1);opacity:calc(var(--glass-base,1) * var(--glass-in));translate:0 calc((1 - var(--glass-in)) * 6px)}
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
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${jn.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${jn.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${jn.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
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
`, wi = () => ({ canvas: document.createElement("canvas"), ctx: null, key: "", at: 0, stale: !0, fill: "", size: "", left: 0, top: 0, sx: 0, sy: 0, pinned: [], rigid: !1, scrolled: !1, timer: 0 });
function qf(e, t, a) {
  let s;
  const o = () => Er(s) === "quick", n = t === "morph", i = t === "grow", u = a === "bottom" ? -1 : 1;
  let r = null, l = null, c = null, h = null, p = null, M = null;
  const w = { x: 0, v: 0 }, v = { x: 0, v: 0 }, y = { x: 0, v: 0 }, g = { x: 0, v: 0 }, S = { x: 0, v: 0 }, k = { x: 0, v: 0 }, f = { x: 0, v: 0 }, b = { x: 0, v: 0 }, T = { x: 0, v: 0 }, d = [k, f, b, T];
  let x = 0;
  const E = { x: 0, v: 0 };
  let A = 0, I = !1;
  const F = { x: 0, v: 0 }, D = { x: 0, v: 0 }, Y = { x: 0, v: 0 }, oe = { x: 1, v: 0 }, _ = { x: 0, v: 0 }, Q = { x: 0, v: 0 }, se = { x: 0, y: 0 };
  let q = 0, B = !1, ge = !1, fe = "";
  const ne = (X) => {
    fe !== X && (fe = X, l && (X ? l.dataset.glassLabel = X : delete l.dataset.glassLabel));
  };
  let ve = 0;
  const ft = (X, re) => 1 - gt(2, 2.4, X / Math.max(re, 1)), Ee = () => {
    const X = n ? lr : bs, re = n ? gd : gn;
    if (ve <= 0) return X;
    if (ve >= 1) return re;
    const ae = { ...X };
    for (const De of Object.keys(ae)) ae[De] = Pe(X[De], re[De], ve);
    return ae;
  };
  let Ie = 0, Xe = !1, et = !1, st = !1, Gt = !1, Me = 0, at = !0, Ce = !1, qe = !1, Ct = !1, tt = !1, pe = !1, $ = [], ce = 0, He = null, pt = !1, U = !1, Ve = 1, yt = [1, 1, 1], ct = [1, 1, 1], ra = pi, oa = Ha.tint, Et = [1, 1, 1], nt = !0, ot = 24;
  const dt = () => !!c && c.hasAttribute("data-open") && !c.hasAttribute("data-ending-style"), Wt = () => h?.getAnimations().forEach((X) => X.finish());
  let Rt = 0, vt = 0, jt = -1, ua = -1;
  const ha = (X, re, ae, De) => {
    if (!c) return !1;
    if (i) {
      const Lt = ae ? X : gt(ca.contentFrom, Math.max(ca.contentTo, ca.contentFrom + 0.01), Z(w.x));
      vt = !ae && !X ? Math.min(Lt, Math.max(0, vt - re / Math.max(ca.closeFade, 0.01))) : Lt, Rt = vt > 0 ? 99 : 0;
    } else if (n) {
      const Lt = ae ? X : gt(0, Math.max(qt.contentFade, 0.01), Z(S.x));
      vt = !ae && !X && qt.closeSoft > 0.5 ? Math.min(Lt, Math.max(0, vt - re / Math.max(qt.closeFade, 0.01))) : Lt, Rt = vt > 0 ? 99 : 0;
    } else De !== void 0 ? (Rt = De, vt = Math.max(0, vt - re / vi)) : ae ? (Rt = X ? 99 : 0, vt = X) : X ? (vt = 1, w.x > Ca.itemsAt && (Rt = Math.min(Rt + re, 99))) : (vt = Math.max(0, vt - re / vi), vt || (Rt = 0));
    const Oe = c.style, Se = (Lt, Qt) => {
      Oe.getPropertyValue(Lt) !== Qt && Oe.setProperty(Lt, Qt);
    }, Ae = c.querySelectorAll(Yn), it = Ae.length;
    if (Rt === 0) jt = -1;
    else if (jt < 0 || it !== ua) {
      jt = 0, ua = it;
      for (const Lt of Ae) jt = Math.max(jt, parseFloat(Lt.style.getPropertyValue("--glass-i") || getComputedStyle(Lt).getPropertyValue("--glass-i")) || 0);
    }
    const At = Math.max(Ca.itemsFade, 0.01), ke = mi(Math.max(jt, it));
    Se("--glass-items", (jt < 0 ? Rt : Math.min(Rt, ke)).toFixed(3)), Se("--glass-out", vt.toFixed(3)), Se("--glass-gap", String(Ca.itemsGap)), Se("--glass-fade", String(At));
    const St = !n && !i && (!!X || De !== void 0) && Rt < ke;
    return St !== "glassArriving" in c.dataset && (St ? c.dataset.glassArriving = "" : delete c.dataset.glassArriving), n || i ? !1 : X ? St : vt > 0;
  }, rt = /* @__PURE__ */ new WeakMap(), kt = (X, re, ae) => {
    let De = rt.get(X);
    De || rt.set(X, De = {}), De[re] !== ae && (De[re] = ae, X.style.setProperty(re, ae));
  };
  let ut = null;
  const le = () => ut?.isConnected && c?.contains(ut) ? ut : ut = c?.querySelector(zf) ?? null, J = () => {
    const X = c?.getBoundingClientRect();
    return X && X.width > 2 && X.height > 2 ? X : null;
  };
  let ee = !1;
  const ie = () => {
    p && (p.dirty = !0), M && (M.dirty = !0), r?.wake();
  }, we = (X, re, ae = 1, De = !1, Oe = !De && !dt()) => {
    if (!l || i && De) return;
    i && (Oe = !1);
    const Se = l.getBoundingClientRect();
    _.x < 0.08 && (Q.x = Q.v = 0);
    const Ae = De ? 1 / 0 : 0.5;
    se.x = X === void 0 ? 0 : Z(X - (Se.left + Se.width / 2), -Se.width * Ae, Se.width * Ae), se.y = re === void 0 ? 0 : Z(re - (Se.top + Se.height / 2), -Se.height * Ae, Se.height * Ae), ve = ft(l.offsetWidth, l.offsetHeight);
    const it = Ee();
    Ie = Math.min(Math.max(_.x, 0) + ae * (De ? it.select : 1), it.stack), B = Oe, ge = De, q = it.hold;
  }, Ne = (X) => {
    const re = B && dt(), ae = Ee(), De = re ? w.x < ae.coverUntil : et || p?.held === !0 || q > 0;
    q = Math.max(0, q - X);
    const Oe = xt(_, De ? Ie : 0, { omega: De ? ae.riseSpeed : re ? ae.coverFadeSpeed : ae.fadeSpeed, zeta: 1 }, X), Se = xt(Q, De || _.x > 4e-3 ? 1 : 0, { omega: ae.spreadSpeed, zeta: 1 }, X);
    return q > 0 || Oe || Se && _.x > 4e-3;
  }, Ke = () => 1 + 2 * Wf / Math.max(l?.offsetWidth ?? 1, 1), Ue = (X, re) => {
    if (!l) return !1;
    const ae = !dt() && w.x < 4e-3;
    if (re)
      return F.x = D.x = Y.x = F.v = D.v = Y.v = oe.v = 0, oe.x = 1, _.x = _.v = Q.x = Q.v = q = 0, p && (p.grow = 1), Me = 0, at = ae, ne(""), !1;
    ae && !at && (n && qt.closeSoft > 0.5 || (Me = Gf), n && ne("in")), ae || ne(""), at = ae;
    const De = Me > 0;
    Me = Math.max(0, Me - X);
    const Oe = (Xe || De) && ae ? 1 : 0;
    p && (p.pull = ae);
    const Se = (et || p?.held === !0) && ae, Ae = Se ? Math.min(bi, Ke()) : Oe ? Math.min(Nf, Ke()) : 1, it = xt(F, Se ? 1 : 0, va.press, X), At = xt(D, Oe, va.hoverX, X), ke = xt(Y, Oe, va.hoverY, X), St = xt(oe, Ae, va.press, X);
    p && (p.grow = oe.x);
    const Lt = Ne(X);
    return it || At || ke || St || Lt || De;
  }, $t = () => ({
    frost: oa,
    blur: Ha.blur,
    bendCurve: Ha.bendCurve,
    bendDepth: Ha.bendDepth,
    borderAlpha: nt ? Uo.alpha : Uo.darkAlpha,
    borderWidth: Uo.width,
    color: Et,
    saturation: Ha.saturation,
    borderShade: nt ? 0 : 1
  }), Yt = () => {
    if (!l) return null;
    const X = l.getBoundingClientRect(), re = Math.max(0.5, Number(oe.x.toFixed(4))), ae = { x: p?.pulled?.sx ?? 1, y: p?.pulled?.sy ?? 1 }, De = l.offsetWidth, Oe = l.offsetHeight, Ae = Math.abs(De - X.width) >= 1 || Math.abs(Oe - X.height) >= 1 || re !== 1 || ae.x !== 1 || ae.y !== 1 ? new DOMRect(X.x + (X.width - De) / 2, X.y + (X.height - Oe) / 2, De, Oe) : X;
    if (Ae.width < 2 || Ae.height < 2) return null;
    ve = ft(Ae.width, Ae.height);
    const it = Pe(1, Math.min(bi, Ke()), Z(F.x, -0.12, 1.15)), At = Ae.height * Uf, ke = J(), St = Z(v.x, 0, 1.1), Lt = Math.round(y.x * 128) / 128, Qt = n ? 0 : Lt;
    ke && (Ve = ke.top < Ae.top ? -1 : 1);
    const sa = ke ? St * gt(0, 0.6, Z(w.x)) : 0, lt = {
      cx: Ae.left + Ae.width / 2,
      // (A morphing control is thrown down by its own weight at the press, before its surface comes out.)
      cy: Ae.top + Ae.height / 2 + Ve * (Ca.triggerSag * sa - Ca.triggerJolt * Qt) + (n ? u * qt.throw * Lt : 0),
      hx: (Ae.width / 2 * it + At * D.x) * ae.x - 1.5 * sa + 3.2 * Qt,
      hy: (Ae.height / 2 * it + At * Y.x) * ae.y + sa - 2 * Qt
    };
    let Tt, he = 0;
    if (qe = !1, ke && !n && !i) {
      const H = Z(w.x, -0.04, 1.08), te = Z(H), xe = Ve < 0 ? Ae.top : Ae.bottom, ue = Ve < 0 ? ke.bottom : ke.top, j = Ve < 0 ? ke.top : ke.bottom, de = Ve * Ca.panelJolt * Qt * gt(0, 0.35, te), Le = Pe(xe - Ve * 6, ue - Ve * Ca.neckPull * St, gt(0, Df, te)) + de, Be = Pe(xe - Ve, j, H) + de * 0.5, wt = Pe(Ae.width * 0.3, ke.width / 2, H) * (1 - 0.012 * Qt), mt = Math.max(Math.abs(Be - Le) / 2, 0.5);
      he = gt(0, 48, Ve * (Be - xe));
      const bt = 1 - gt(2, 2.4, Ae.width / Ae.height), Ze = Math.max(Pe(Ca.neckSoftness, Ca.smallNeckSoftness, bt) * St * gt(0, 90, Ve * (Be - xe)), 0.05);
      qe = Ze > 2 * Math.max(Ve * (Le - (lt.cy + Ve * lt.hy)), 0), Tt = {
        x: Pe(lt.cx, ke.left + ke.width / 2, te) - lt.cx,
        y: (Le + Be) / 2 - lt.cy,
        hx: wt,
        hy: mt,
        // Still attached, the panel is rounder: surface tension lets go as the neck does.
        r: Math.min(Pe(ot, ot * 1.8, St), wt, mt),
        k: Ze,
        // The bridge spans the whole trigger at first and gathers into a neck at its middle. On a
        // small control a neck that narrow would stand out as a ridge: there it is no thinner
        // than the control's height allows, and the softness fades towards its far edge.
        neck: { x: 0, w: Math.max(Ae.width * Pe(0.2, 0.6, Z(St)), bt * Ae.height * Pe(Ca.smallNeck, Ca.smallNeckWide, Z(St))) },
        fade: { amount: Z(Ca.smallEdgeFade) * bt, reach: Ca.smallEdgeReach },
        // One surface from start to finish: the card's glass, melted into the control's at the neck.
        material: $t()
      };
    }
    let $e;
    if (ke && n && c) {
      const H = Math.abs(ke.height - Ae.height) >= Math.abs(ke.width - Ae.width), te = w.x, xe = g.x, ue = Z(1 - qt.pinch * (te - xe), 0.5, 1.3), j = Math.max(Pe(Pe(Math.min(lt.hx, lt.hy), lt.hx, Z(qt.seed)), ke.width / 2, H ? xe : te) * (H ? ue : 1), 1), de = Math.max(Pe(lt.hy, ke.height / 2, H ? te : xe) * (H ? 1 : ue), 1), Le = Pe(lt.cx, ke.left + ke.width / 2, H ? xe : te), Be = Pe(lt.cy, ke.top + ke.height / 2, H ? te : xe) - u * qt.drop * (Z(te) - Math.min(E.x, Z(te))), wt = Math.min(Pe(Math.min(j, de), ot, gt(Math.min(qt.cornersFrom, 0.99), 1, Z(S.x))), j, de), mt = le();
      he = gt(0, 48, 2 * Math.max(j - lt.hx, de - lt.hy)), Tt = { x: Le - lt.cx, y: Be - lt.cy, hx: j, hy: de, r: wt, k: 0.05, material: $t() };
      const bt = j / (ke.width / 2), Ze = de / (ke.height / 2), It = Math.sqrt(bt * Ze);
      $e = {
        cx: Le,
        cy: Be,
        hx: j,
        hy: de,
        r: wt,
        // The content is as large as the glass is far along (MORPH.zoom of that: 0 keeps it full size),
        // side by side: it takes the swing of each, as far as its text can stretch without showing it.
        zoomX: Pe(1, Z(It * Z(bt / It, 1 / tn, tn), 0.1, 1.5), Z(qt.zoom)),
        zoomY: Pe(1, Z(It * Z(Ze / It, 1 / tn, tn), 0.1, 1.5), Z(qt.zoom)),
        list: mt && { L: ke.left + c.clientLeft + mt.offsetLeft, T: ke.top + c.clientTop + mt.offsetTop, W: mt.offsetWidth, H: mt.offsetHeight }
      };
    }
    let _e;
    if (ke && i && c) {
      const H = w.x, te = ke.top >= Ae.bottom - 0.5 || ke.bottom <= Ae.top + 0.5, xe = ke.left >= Ae.right - 0.5 || ke.right <= Ae.left + 0.5, ue = Math.abs(ke.left + ke.width / 2 - lt.cx) / Math.max(ke.width, 1), j = Math.abs(ke.top + ke.height / 2 - lt.cy) / Math.max(ke.height, 1), de = te === xe ? j >= ue : te, Le = (ia, aa, ma, Zt, Dt, Ma) => {
        const Mt = Zt - aa, Oa = Z(Math.abs(ma - ia) / Math.max(Math.abs(Mt), 1)), la = Pe(Dt, Ma, Oa);
        return { half: Math.max(aa + Mt * la, 0.5), mid: ia + (ma - ia) * Dt + Oa * Math.sign(ma - ia) * Mt * (Dt - la) };
      }, Be = Le(lt.cx, lt.hx, ke.left + ke.width / 2, ke.width / 2, de ? b.x : k.x, de ? T.x : f.x), wt = Le(lt.cy, lt.hy, ke.top + ke.height / 2, ke.height / 2, de ? k.x : b.x, de ? f.x : T.x), mt = Be.half, bt = wt.half, Ze = Be.mid, It = wt.mid, Qe = Math.min(mt, bt), na = Z(H), Xt = Pe(Math.min(lt.hx, lt.hy), Math.min(ot, Qe), na), ya = Math.min(Qe, Math.max(Xt, 2 * ca.round * Qe)), Fa = Math.min(Qe, Pe(Xt, ya, 1 - gt(ca.roundFrom, Math.max(ca.roundUntil, ca.roundFrom + 0.01), na))), Ot = le();
      he = gt(0, 48, 2 * Math.max(mt - lt.hx, bt - lt.hy)), Tt = { x: Ze - lt.cx, y: It - lt.cy, hx: mt, hy: bt, r: Fa, k: 0.05, material: $t() }, _e = { cx: Ze, cy: It, hx: mt, hy: bt, r: Fa, alongY: de, dir: Math.sign(de ? ke.top + ke.height / 2 - lt.cy : ke.left + ke.width / 2 - lt.cx) || 1, list: Ot && { L: ke.left + c.clientLeft + Ot.offsetLeft, T: ke.top + c.clientTop + Ot.offsetTop, W: Ot.offsetWidth, H: Ot.offsetHeight } };
    }
    const Ft = Z(w.x), zt = ke ? i ? gt(ca.frostFrom, Math.max(ca.frostTo, ca.frostFrom + 0.01), Ft) : n ? gt(qt.frostFrom, Math.max(qt.frostTo, qt.frostFrom + 0.01), Z(S.x)) : (1 - gt(0, 0.35, Z(St))) * gt(0.35, 0.8, Ft) : 0, be = { y: lt.cy - (Ae.top + Ae.height / 2), sx: 1 + (3.2 * Qt - 1.5 * sa) / (Ae.width / 2), sy: 1 + (sa - 2 * Qt) / (Ae.height / 2) }, Fe = ke ? 0.75 * Ve * Ca.panelJolt * Qt * gt(0, 0.35, Z(w.x)) : 0, me = Ee(), Ra = B && Tt && me.cover > 0 ? gt(0, 1, Ft) : 0, Wa = Z(Q.x), Ia = n && ge && qt.closeSoft > 0.5 && !dt(), Jt = Ia ? 1 - gt(0, 1, Ft) : 0, m = Ae.height * re * (ge ? me.selectReach + me.selectSpread * Wa : me.reach + me.spread * Wa), R = _.x > 4e-3 ? {
      x: Pe(Pe(se.x, 0, Jt), Tt?.x ?? 0, Ra),
      y: Pe(Pe(se.y - be.y, 0, Jt), Tt?.y ?? 0, Ra),
      r: Pe(Pe(m, Math.min(m, Ae.height * re * qt.closeGlowReach), Jt), Math.max(m, 2 * me.cover * Math.hypot(Tt?.hx ?? 0, Tt?.hy ?? 0)), Ra),
      amount: Math.max(0, _.x) * me.amount * (ge && !Ia ? gt(Math.min(me.selectLeave, 0.99), 1, Ft) : 1),
      blob: B || ge ? 1 : 0,
      spill: me.halo
    } : void 0, z = { hostLeft: l.clientLeft, hostTop: l.clientTop, left: c?.clientLeft ?? 0, top: c?.clientTop ?? 0 }, G = !!$e && pt && (Ft >= 4e-3 || dt()), K = window.devicePixelRatio || 1, O = (H) => Math.round(H * K) / K, C = { left: O(Ae.left), top: O(Ae.top), right: O(Ae.right), bottom: O(Ae.bottom) }, P = !!_e && zt >= 0.999 && Ft >= ca.labelTo;
    return { a: Ae, c: ke, sc: re, stretch: ae, seam: C, body: lt, blob: Tt, t: Ft, card: zt, out: he, sway: be, ride: Fe, lit: R, edge: z, morph: $e, grow: _e, onPanel: G, parted: i ? P : n ? !!Tt && zt >= 0.999 : zt > 0 && !qe };
  };
  let Aa = null, ba = !1;
  const xa = () => (ba || (ba = !0, Aa = Yt(), queueMicrotask(() => ba = !1)), Aa), wa = (X) => {
    const re = (he, $e, _e, Ft) => {
      he && (_e === Ft ? he.style.removeProperty($e) : he.style.getPropertyValue($e) !== _e && he.style.setProperty($e, _e));
    }, ae = le();
    if (re(l, "--glass-sway-y", `${X.sway.y.toFixed(2)}px`, "0.00px"), re(l, "--glass-sway-sx", X.sway.sx.toFixed(4), "1.0000"), re(l, "--glass-sway-sy", X.sway.sy.toFixed(4), "1.0000"), i) {
      const he = X.grow ? gt(ca.labelFrom, Math.max(ca.labelTo, ca.labelFrom + 0.01), X.t) : 0;
      l && he > 0 != "glassMorphing" in l.dataset && (he > 0 ? l.dataset.glassMorphing = "" : delete l.dataset.glassMorphing), re(l, "--glass-label", (1 - he).toFixed(3), "1.000"), re(l, "--glass-label-blur", `${(ca.labelBlur * he).toFixed(2)}px`, "0.00px");
      const $e = X.grow, _e = $e?.list, Ft = Z((X.t - ca.contentZoomFrom) / Math.max(1 - ca.contentZoomFrom, 0.01)), zt = $e && _e && vt > 0 ? 1 + ca.contentZoom * (1 - Ft) ** 1.5 : 1, be = Math.abs(zt - 1) > 5e-4, Fe = $e && _e && be && !$e.alongY ? $e.dir * (zt - 1) * _e.W / 2 : 0, me = $e && _e && be && $e.alongY ? $e.dir * (zt - 1) * _e.H / 2 : 0;
      re(ae, "--glass-zoom", be ? zt.toFixed(4) : "", ""), re(ae, "--glass-ride-x", Fe ? `${Fe.toFixed(2)}px` : "", ""), re(ae, "--glass-ride-y", me ? `${me.toFixed(2)}px` : "", "");
      const Ra = _e ? _e.L + _e.W / 2 : 0, Wa = _e ? _e.T + _e.H / 2 : 0, Ia = $e && _e ? [_e.H / 2 + ($e.cy - $e.hy - me - Wa) / zt, _e.W / 2 - ($e.cx + $e.hx - Fe - Ra) / zt, _e.H / 2 - ($e.cy + $e.hy - me - Wa) / zt, _e.W / 2 + ($e.cx - $e.hx - Fe - Ra) / zt] : null, Jt = !!$e && !!Ia && vt > 0 && Ia.some((R) => R > 0.5);
      re(ae, "--glass-clip", Jt ? `inset(${Ia.map((R) => `${R.toFixed(1)}px`).join(" ")} round ${($e.r / zt).toFixed(1)}px)` : "", "");
      const m = vt > 0 && vt < 1 ? ca.contentBlur * (1 - vt) : 0;
      re(ae, "--glass-soft", xi(m, 1), "");
      return;
    }
    if (!n) return re(ae, "--glass-ride-y", `${X.ride.toFixed(2)}px`, "0.00px");
    const De = gt(0, qt.labelOut, X.t);
    l && De > 0 != "glassMorphing" in l.dataset && (De > 0 ? l.dataset.glassMorphing = "" : delete l.dataset.glassMorphing), re(l, "--glass-label", (1 - De).toFixed(3), "1.000"), re(l, "--glass-label-blur", `${(qt.labelBlur * De).toFixed(2)}px`, "0.00px");
    const Oe = X.morph, Se = Oe?.list, Ae = (he, $e) => {
      if (!X.lit) return "";
      const _e = Math.hypot(he - X.lit.x, $e - X.lit.y) / Math.max(X.lit.r, 1), Ft = X.lit.amount * Math.exp(-_e * _e);
      return Ft < 0.02 ? "" : `brightness(${(1 + Ft * Kn.lift).toFixed(3)}) drop-shadow(0 0 ${(Kn.bloom * Math.min(Ft, 1)).toFixed(1)}px rgb(255 255 255 / ${(Kn.alpha * Math.min(Ft / 2, 1)).toFixed(3)}))`;
    };
    if (re(l, "--glass-lit", Ae(0, 0), ""), re(ae, "--glass-list-lit", Oe && X.lit?.blob ? Ae(Oe.cx - X.body.cx, Oe.cy - X.body.cy) : "", ""), !Oe || !Se || !X.c || Math.abs(w.x - 1) < 1e-3 && Math.abs(g.x - 1) < 1e-3 && S.x > 0.999 && E.x > 0.9995) {
      for (const he of ql) re(ae, he, "", "");
      return;
    }
    const it = Hf(Oe, (Se.L + Se.W / 2 - (X.c.left + X.c.width / 2)) * Oe.zoomX, (Se.T + Se.H / 2 - (X.c.top + X.c.height / 2)) * Oe.zoomY, Se.W / 2 * Oe.zoomX, Se.H / 2 * Oe.zoomY), At = Oe.zoomX * it, ke = Oe.zoomY * it, St = Se.L + Se.W / 2, Lt = Se.T + Se.H / 2, Qt = Oe.cx + (St - (X.c.left + X.c.width / 2)) * At, sa = Oe.cy + (Lt - (X.c.top + X.c.height / 2)) * ke, lt = [Se.H / 2 + (Oe.cy - Oe.hy - sa) / ke, Se.W / 2 - (Oe.cx + Oe.hx - Qt) / At, Se.H / 2 - (Oe.cy + Oe.hy - sa) / ke, Se.W / 2 + (Oe.cx - Oe.hx - Qt) / At], Tt = qt.contentBlur * (1 - gt(0, 1, Z(S.x)));
    re(ae, "--glass-ride-x", `${(Qt - St).toFixed(2)}px`, ""), re(ae, "--glass-ride-y", `${(sa - Lt).toFixed(2)}px`, ""), re(ae, "--glass-zoom", `${At.toFixed(4)} ${ke.toFixed(4)}`, ""), re(ae, "--glass-clip", `inset(${lt.map((he) => `${he.toFixed(1)}px`).join(" ")} round ${(Oe.r / At).toFixed(1)}px / ${(Oe.r / ke).toFixed(1)}px)`, ""), re(ae, "--glass-soft", xi(Tt, 2), "");
  }, Ea = (X, re, ae, De, Oe = 0) => {
    const Se = re.a.height * re.sc / fi;
    return {
      width: X.W,
      height: X.H,
      unit: Se,
      cx: re.body.cx - X.L,
      cy: re.body.cy - X.T,
      hx: re.body.hx,
      hy: re.body.hy,
      radius: 999,
      bodyX: 0,
      blob: re.blob,
      bevel: fi * 0.42,
      // The engine scales the shadow with `strength`, so both leave together as the card arrives.
      shadow: 0.12 * Pe(0.55, 1, re.t),
      shadowSoftness: 34 * Pe(0.6, 1, re.t),
      shadowOffset: 22 * Pe(0.5, 1, re.t),
      strength: 1 - Oe,
      // (Only the surface is frosted, so its rim's frost can be set for the whole lens.)
      tune: { bendCurve: Pe(1.6, Ha.bendCurve, Oe), bendDepth: Pe(1, Ha.bendDepth, Oe), saturation: Pe(1, Ha.saturation, Oe), frostEdge: Ha.frostEdge, fresnel: 1 - Oe },
      color: Oe > 0 ? Vo(ct, Et, Oe) : ct,
      border: Oe > 0 ? nt ? [0, 0, 0] : [1, 1, 1] : void 0,
      borderAlpha: Oe > 0 ? Oe * (nt ? Uo.alpha : Uo.darkAlpha) : void 0,
      borderWidth: Oe > 0 ? Uo.width : void 0,
      surface: yt,
      edgeClear: 0.2,
      cursorLight: Oe < 0.5,
      // The light may spill past the surface's edge, never past the control's.
      glow: re.lit && (re.blob && !re.parted && re.lit.blob ? { ...re.lit, halo: { around: "blob", amount: re.out * re.lit.spill } } : re.lit),
      refraction: {
        paint: (Ae) => {
          const it = ws(yt), At = it !== ae.fill;
          ae.fill = it, Ae.fillStyle = it, Ae.fillRect(0, 0, X.W, X.H);
          const ke = Ae.canvas, St = `${ke.width}:${ke.height}:${X.L}:${X.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`, Lt = performance.now();
          ae.ctx || (ae.ctx = ae.canvas.getContext("2d"));
          const Qt = { left: X.L, top: X.T, right: X.L + X.W, bottom: X.T + X.H }, sa = ae.rigid && ae.size === `${ke.width}:${ke.height}` && Math.abs(X.L - ae.left + scrollX - ae.sx) < 0.05 && Math.abs(X.T - ae.top + scrollY - ae.sy) < 0.05 && !ae.pinned.some(($e) => {
            const _e = $e.getBoundingClientRect();
            return _e.width > 0 && _e.height > 0 && _e.right > Qt.left && _e.left < Qt.right && _e.bottom > Qt.top && _e.top < Qt.bottom;
          }), lt = Lt - ae.at > 120, Tt = sa && ae.scrolled;
          ae.scrolled = !1;
          const he = !!ae.ctx && (ae.stale || St !== ae.key && !sa || !Ce && lt && !Tt);
          if (clearTimeout(ae.timer), ae.timer = 0, Tt && lt && !he && !Ce && Tl(
            ($e) => ae.timer = $e,
            () => {
              ae.stale = !0, p && (p.repaint = !0), M && (M.repaint = !0), r?.wake();
            }
          ), ae.ctx && he) {
            ae.stale = !1, ae.key = St, ae.at = Lt, ae.size = `${ke.width}:${ke.height}`, ae.left = X.L, ae.top = X.T, ae.sx = scrollX, ae.sy = scrollY, (ae.canvas.width !== ke.width || ae.canvas.height !== ke.height) && (ae.canvas.width = ke.width, ae.canvas.height = ke.height), ae.ctx.setTransform(1, 0, 0, 1, 0, 0), ae.ctx.clearRect(0, 0, ke.width, ke.height), ae.ctx.setTransform(Ae.getTransform());
            const $e = { pinned: [], touched: !1, loose: !1 };
            Bo(ae.ctx, document.body, {
              origin: { left: X.L, top: X.T },
              region: Qt,
              skip: (_e) => _e === l || _e === c || _e.hasAttribute("data-glass-skip"),
              onStale: () => {
                ae.stale = !0, De();
              },
              found: $e
            }), ae.pinned = $e.pinned, ae.rigid = !$e.loose && !$e.touched;
          }
          return Ae.save(), Ae.setTransform(1, 0, 0, 1, 0, 0), Ae.drawImage(ae.canvas, 0, 0), Ae.restore(), he || At;
        },
        refract: 44,
        magnify: 0,
        dispersion: Pe(0.12, 0, Oe),
        blurCenter: 0.35,
        blurEdge: 2.2,
        frost: Pe(ra, oa, Oe),
        blur: Ha.blur * Oe,
        blurMix: Ha.frostMix
      },
      screenX: re.body.cx,
      screenY: re.body.cy
    };
  }, fa = (X, re) => ({
    height: re,
    paint: (ae, De) => {
      Xs(ae, document.body, { left: X.L, top: X.T, width: X.W, height: X.H }, De, {
        skip: (Oe) => Oe === l || Oe === c || Oe.hasAttribute("data-glass-skip"),
        onStale: ie
      });
    }
  }), Ga = (X, re) => X.grow && X.blob ? {
    cx: X.grow.cx - re.L,
    cy: X.grow.cy - re.T,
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
    if (!l || !r) return;
    const X = r.resolveColor(Qo(l.parentElement));
    yt = [X[0], X[1], X[2]];
    let re = 0.2126 * X[0] + 0.7152 * X[1] + 0.0722 * X[2] > 0.5;
    if (ct = re ? [1, 1, 1] : [0, 0, 0], ra = pi, oa = re ? Ha.tint : Ha.darkTint, Et = re ? [1, 1, 1] : Ha.dark, "glassFill" in l.dataset) {
      const De = "glassReady" in l.dataset;
      De && delete l.dataset.glassReady;
      const Oe = r.resolveColor(getComputedStyle(l).backgroundColor);
      De && (l.dataset.glassReady = ""), Oe[3] > 0.02 && (ct = [Oe[0], Oe[1], Oe[2]], ra = 1, oa = $f, Et = ct, re = 0.2126 * ct[0] + 0.7152 * ct[1] + 0.0722 * ct[2] > 0.5);
    }
    nt = re;
    const ae = re ? "light" : "dark";
    if (l.dataset.glassTone !== ae && (l.dataset.glassTone = ae), c) {
      c.dataset.glassTone !== ae && (c.dataset.glassTone = ae), ot = parseFloat(getComputedStyle(c).borderTopLeftRadius) || 24;
      const De = `${l.offsetWidth}px`;
      e && c.style.width !== De && (c.style.width = De);
    }
  }, _a = (X) => {
    const re = X?.parentElement, ae = X?.getContext("2d");
    if (r = So(), !X || !re || !ae || !r) return () => {
    };
    const De = r;
    l = re, c && delete c.dataset.glassOff, re.dataset.glassAnchor = "", s && (re.dataset.glassTempo = s);
    const Oe = wi(), Se = [Oe], Ae = (be, Fe) => {
      const me = dt() ? 1 : 0, Ra = !!J();
      if (Fe) {
        w.x = g.x = S.x = E.x = me, w.v = g.v = S.v = E.v = v.x = v.v = y.x = y.v = 0;
        for (const O of d) O.x = me, O.v = 0;
        return ee = !1, ha(me, be, !0), $ = [], He = null, me || Wt(), Ce = !1;
      }
      if (me && w.x === 0 && !tt) {
        !et && !q && _.x < 0.08 && we(void 0, void 0, 1, !1, !0);
        for (const O of [...Se, za]) O && (O.stale = !0);
        $ = [], ce = 0;
      }
      if (i) {
        if (tt = !!me, me && !Ra) return Ce = !0;
        const O = me ? { omega: 2 * Math.PI / Math.max(o() ? Ts.menu.open : ca.open, 0.05), zeta: 1 - Z(ca.openBounce, 0, 0.95) } : { omega: 2 * Math.PI / Math.max(o() ? Ts.menu.close : ca.close, 0.05), zeta: 1 - Z(ca.closeBounce, 0, 0.95) };
        Ce = xt(w, me, O, be);
        const C = o() ? Ts.menu.open / Math.max(ca.open, 0.05) : 1, P = (j, de) => me ? { omega: 2 * Math.PI / Math.max(j * C, 0.05), zeta: 1 - Z(de, 0, 0.95) } : O, H = xt(k, me, P(ca.reach, ca.reachBounce), be), te = xt(f, me, P(ca.size, ca.sizeBounce), be), xe = xt(b, me, P(ca.reachAcross, ca.reachAcrossBounce), be), ue = xt(T, me, P(ca.sizeAcross, ca.sizeAcrossBounce), be);
        if (Ce = Ce || H || te || xe || ue, ha(me, be, !1), !me && w.x <= 0.012 && Math.abs(w.v) <= 0.15) {
          w.x = w.v = 0;
          for (const j of d) j.x = j.v = 0;
          I || (I = !0, ha(0, be, !0), Wt(), ie()), Ce = !1;
        } else I = !1;
        return Ce;
      }
      if (o()) {
        const O = n ? Ts.morph : Ts.stretch;
        be *= me ? O.open : O.close;
      }
      if (me) A = 0, ee = !1;
      else if (n && He === null && w.x > 4e-3 && A < qt.closeDelay)
        return A += be, Ce = !0;
      const Wa = n && qt.closeSoft > 0.5;
      if (!me && He === null && $.length > 1 && w.x > 4e-3 && !Wa) {
        const O = mi(Math.max(jt, c?.querySelectorAll(Yn).length ?? 0));
        let C = $.length - 1;
        const P = (H) => n ? Math.abs(H.open - 1) < 0.012 && Math.abs(H.cross - 1) < 0.012 && H.calm > 0.95 && Math.abs(H.rc) < 0.01 && H.drop > 0.995 : H.open >= 0.995 && H.bridge <= 0.02 && H.reveal >= O;
        for (; C > 0 && P($[C]); ) C--;
        He = $[Math.min(C + 1, $.length - 1)].t;
      }
      if (me && He !== null) {
        const O = He;
        $ = $.filter((C) => C.t <= O), ce = O, He = null, w.v = g.v = S.v = v.v = y.v = 0, tt = w.x > 0.02;
      }
      if (He !== null) {
        if (He -= be * (n ? qt.closePace : Ca.closeSpeed / Math.max(Ca.openSpeed, 0.1)), He <= 0)
          return He = null, $ = [], w.x = w.v = g.x = g.v = S.x = S.v = E.x = E.v = v.x = v.v = y.x = y.v = 0, tt = pe = Ct = !1, ha(0, be, !0), Wt(), ie(), Ce = ee;
        let O = $.length - 2;
        for (; O > 0 && $[O].t > He; ) O--;
        const C = $[O], P = $[O + 1], H = Z((He - C.t) / Math.max(P.t - C.t, 1e-4));
        return w.x = Pe(C.open, P.open, H), v.x = Pe(C.bridge, P.bridge, H), y.x = Pe(C.rc, P.rc, H), g.x = Pe(C.cross, P.cross, H), S.x = Pe(C.calm, P.calm, H), E.x = Pe(C.drop, P.drop, H), E.v = 0, w.v = g.v = S.v = v.v = y.v = 0, pe = C.snapped, Ct = qe, ha(0, be, !1, Pe(C.reveal, P.reveal, H)), Ce = !0;
      }
      if (n) {
        const O = { omega: Wa ? qt.closeSpeed : qt.openSpeed * 1.5, zeta: 1 }, C = Math.max(qt.weight, 0.1);
        me && !tt && (tt = !0, w.x > 0.02 ? x = Math.max(qt.openDelay, qt.dropDelay) : (x = 0, y.v += qt.kick / C)), me || (tt = !1);
        const P = me === 1 && x < qt.openDelay;
        me && (x += be);
        const H = P || xt(w, me, me ? { omega: qt.openSpeed, zeta: qt.openDamping } : O, be), te = P || xt(g, me, me ? { omega: qt.crossSpeed, zeta: qt.crossDamping } : O, be), xe = P || xt(S, me, me ? { omega: qt.calmSpeed, zeta: 1 } : O, be), ue = me === 1 && x >= qt.dropDelay, j = me === 1 && !ue || xt(E, ue ? 1 : me, me ? { omega: qt.dropSpeed, zeta: Math.min(qt.dropDamping, 1) } : O, be);
        let de = xt(y, 0, me || ee ? { omega: qt.swingSpeed / Math.sqrt(C), zeta: Math.min(qt.swingDamping, 0.999) } : O, be);
        return de && Math.abs(y.x) < 6e-3 && Math.abs(y.v) < 0.02 && (y.x = y.v = 0, de = !1), ha(me, be, !1), !me && Math.max(w.x, g.x, S.x) < 4e-3 ? ((w.x || g.x || S.x) && (de = ee), w.x = w.v = g.x = g.v = S.x = S.v = E.x = E.v = 0, de || (y.x = y.v = 0, ee = !1), (ee || !I) && (Wt(), ie()), I = !ee, Ce = ee) : (I = !1, Ce = H || te || xe || de || j, me && Ce && $.length < 1500 && (ce += be, $.push({ t: ce, open: w.x, bridge: 0, rc: y.x, reveal: Rt, snapped: !1, cross: g.x, calm: S.x, drop: E.x })), Ce);
      }
      const Ia = Math.max(Ca.weight, 0.1), Jt = Ca.kick / Ia, m = xt(w, me, me ? { omega: Ca.openSpeed, zeta: Ca.openDamping } : { omega: Ca.closeSpeed, zeta: 0.7 }, be), R = Ra && (me ? w.x < Ca.detachAt : !0), z = xt(v, R ? 1 : 0, R || !me ? If : pe ? Of : { omega: Ca.snapSpeed, zeta: 1 }, be);
      me && !tt && w.x > 0.02 && (tt = !0, y.v += Jt * 0.5), me || (tt = pe = !1), Ct && !qe && me && !pe && (pe = !0, y.v += Jt), !Ct && qe && !me && (y.v += Jt * 0.5), Ct = qe;
      let G = xt(y, 0, { omega: Ca.recoilSpeed / Math.sqrt(Ia), zeta: Math.min(Ca.recoilDamping, 0.999) }, be);
      G && Math.abs(y.x) < 6e-3 && Math.abs(y.v) < 0.02 && (y.x = y.v = 0, G = !1);
      const K = ha(me, be, !1);
      return !me && w.x < 4e-3 && Wt(), Ce = m || z || G || K, me && Ce && $.length < 1500 && (ce += be, $.push({ t: ce, open: w.x, bridge: v.x, rc: y.x, reveal: Rt, snapped: pe, cross: 0, calm: 0, drop: 0 })), Ce;
    }, it = {
      canvas: X,
      ctx: ae,
      dirty: !0,
      visible: !1,
      // The light around a choice is the engine's on a growing surface; the others bring their own (see `light`).
      choices: i,
      // Shut, the control is a button, pulled after the pointer that holds it (see stepSwell).
      pull: !0,
      grow: 1,
      // The one place the springs advance; the popup's view reports the same answer.
      step: (be, Fe) => {
        const me = dt(), Ra = Fe || me !== Gt && st;
        Gt = me;
        const Wa = Ae(be, Ra);
        return Ue(be, Ra) || Wa;
      },
      lens: (be) => {
        be && La();
        const Fe = xa();
        if (!Fe || (wa(Fe), Fe.onPanel || Fe.grow && Fe.parted && pt)) return null;
        const { a: me } = Fe, Ra = n ? Math.ceil(Math.abs(qt.throw) * qt.kick / (Math.sqrt(Math.max(qt.weight, 0.1)) * Math.max(qt.swingSpeed, 1))) : 0, Wa = Math.ceil(Math.max(0, Fe.stretch.x - 1) * me.width * 0.5), Ia = Math.ceil(Math.max(0, Fe.stretch.y - 1) * me.height * 0.5), Jt = {
          L: Math.floor(me.left - en - Wa),
          T: Math.floor(me.top - en - Ra - Ia),
          W: Math.ceil(me.width + 2 * (en + Wa)) + 1,
          H: Math.ceil(me.height * 1.8 + 2 * (en + Ia) + Ra) + 1
        }, m = Fe.sc * Fe.stretch.x, R = Fe.sc * Fe.stretch.y;
        kt(X, "transform-origin", `${me.left + me.width / 2 - Jt.L}px ${me.top + me.height / 2 - Jt.T}px`), kt(X, "scale", m === 1 && R === 1 ? "" : m === R ? (1 / m).toFixed(6) : `${(1 / m).toFixed(6)} ${(1 / R).toFixed(6)}`);
        const z = Pf;
        return kt(
          X,
          "clip-path",
          Fe.c && pt && !Fe.parted ? `inset(${Fe.seam.top - Jt.T - z}px ${Jt.L + Jt.W - Fe.seam.right - z}px ${Jt.T + Jt.H - Fe.seam.bottom - z}px ${Fe.seam.left - Jt.L - z}px)` : ""
        ), {
          ...Ea(Jt, Fe, Oe, ie, Fe.grow ? Fe.card : 0),
          // What the control's rim mirrors while it is clear glass: the page around it. (Painted in its own fill it mirrors nothing, and neither does the surface: it is unlit.)
          reflection: fa(Jt, me.height),
          blob: Fe.parted ? void 0 : Fe.blob,
          ...Ga(Fe, Jt),
          left: Jt.L - me.left - Fe.edge.hostLeft,
          top: Jt.T - me.top - Fe.edge.hostTop
        };
      },
      drawn: () => {
        U || (U = !0, re.dataset.glassReady = "");
      },
      lost: () => {
        U = !1, delete re.dataset.glassReady, it.grow = 1, delete re.dataset.glassMorphing, c && (c.dataset.glassOff = ""), Wt();
      }
    };
    p = it;
    const At = () => re.matches(":disabled, [aria-disabled='true']"), ke = (be) => {
      At() || be.button > 0 || xs.has(be) || (et = !0, we(be.clientX, be.clientY), ie());
    }, St = () => {
      et = !1, ie();
    };
    let Lt = null;
    const Qt = (be) => {
      if (xs.has(be) || be.button !== 0 || be.pointerType === "touch" || !(be.target instanceof Element)) return;
      const Fe = be.target.closest("[aria-haspopup]");
      !Fe || !re.contains(Fe) || Fe.matches(":disabled, [data-disabled], [aria-disabled='true']") || Fe.getAttribute("aria-expanded") === "true" || dt() || (be.stopPropagation(), Lt = { id: be.pointerId, control: Fe }, ke(be));
    }, sa = (be) => {
      const Fe = Lt;
      if (!Fe || be.pointerId !== Fe.id || (Lt = null, et = !1, ie(), be.type !== "pointerup" || !(be.target instanceof Node) || !Fe.control.contains(be.target))) return;
      const me = new PointerEvent("pointerdown", {
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        pointerId: be.pointerId,
        pointerType: be.pointerType,
        isPrimary: be.isPrimary,
        button: 0,
        buttons: 1,
        // (As a mouse reports a press: one with no pressure reads as an assistive tool's.)
        pressure: 0.5,
        width: be.width,
        height: be.height,
        clientX: be.clientX,
        clientY: be.clientY,
        screenX: be.screenX,
        screenY: be.screenY,
        ctrlKey: be.ctrlKey,
        shiftKey: be.shiftKey,
        altKey: be.altKey,
        metaKey: be.metaKey
      });
      xs.add(me), Fe.control.dispatchEvent(me), ie();
    }, lt = (be) => {
      be.pointerType !== "mouse" || At() || (Xe = !0, ie());
    }, Tt = () => {
      et = Xe = !1, ie();
    }, he = () => {
      st = !0;
    }, $e = () => {
      st = !1;
    };
    addEventListener("keydown", he, { capture: !0 }), addEventListener("pointerdown", $e, { capture: !0 }), re.addEventListener("pointerdown", Qt, { capture: !0 }), addEventListener("pointerup", sa, { capture: !0 }), addEventListener("pointercancel", sa, { capture: !0 }), re.addEventListener("pointerdown", ke), re.addEventListener("pointerup", St), re.addEventListener("pointercancel", St), re.addEventListener("pointerenter", lt), re.addEventListener("pointerleave", Tt);
    const _e = new IntersectionObserver(([be]) => {
      it.visible = be.isIntersecting, ie();
    });
    _e.observe(re);
    const Ft = new ResizeObserver(ie);
    Ft.observe(re);
    const zt = (be) => {
      if (!(be.target instanceof Element))
        for (const Fe of [...Se, za]) Fe && (Fe.scrolled = !0);
      p && (p.repaint = !0), M && (M.repaint = !0), De.wake();
    };
    return addEventListener("scroll", zt, { passive: !0, capture: !0 }), De.add(it), () => {
      removeEventListener("keydown", he, { capture: !0 }), removeEventListener("pointerdown", $e, { capture: !0 }), re.removeEventListener("pointerdown", Qt, { capture: !0 }), removeEventListener("pointerup", sa, { capture: !0 }), removeEventListener("pointercancel", sa, { capture: !0 }), re.removeEventListener("pointerdown", ke), re.removeEventListener("pointerup", St), re.removeEventListener("pointercancel", St), re.removeEventListener("pointerenter", lt), re.removeEventListener("pointerleave", Tt);
      for (const be of ["--glass-sway-y", "--glass-sway-sx", "--glass-sway-sy", "--glass-label", "--glass-label-blur", "--glass-lit"]) re.style.removeProperty(be);
      delete re.dataset.glassAnchor, delete re.dataset.glassMorphing, ne(""), et = Xe = !1, De.remove(it), ae.clearRect(0, 0, X.width, X.height), _e.disconnect(), Ft.disconnect(), removeEventListener("scroll", zt, { capture: !0 });
      for (const be of Se) clearTimeout(be.timer);
      delete re.dataset.glassReady, delete re.dataset.glassTone, p = null, l = null, Ce = !1, c && (c.dataset.glassOff = ""), Wt();
    };
  };
  let za = null;
  return { setTrigger: _a, setPanel: (X, re, ae) => {
    const De = X?.parentElement, Oe = X?.getContext("2d");
    if (!X || !De || !Oe) return () => {
    };
    const Se = So();
    if (!Se)
      return De.dataset.glassOff = "", () => {
        delete De.dataset.glassOff;
      };
    r = Se, c = De, De.toggleAttribute("data-glass-off", !l), h = re;
    const Ae = za = wi(), it = {
      canvas: X,
      ctx: Oe,
      dirty: !0,
      // An open surface is drawn from its first frame: the observer below answers a frame late,
      // and a morphing surface is the only canvas its control has by then.
      visible: De.hasAttribute("data-open"),
      // The light around a choice is the engine's on a growing surface; the others bring their own (see `light`).
      choices: i,
      step: () => Ce,
      lens: (Tt) => {
        Tt && La();
        const he = xa();
        if (!he?.c || he.t < 4e-3 && !dt())
          return pt = !1, null;
        const { a: $e, c: _e } = he, Ft = Math.floor(Math.min($e.left, _e.left) - Vn), zt = n ? u * qt.drop : 0, be = Math.floor(Math.min($e.top, _e.top) - Vn - Math.max(zt, 0)), Fe = { L: Ft, T: be, W: Math.ceil(Math.max($e.right, _e.right) + Vn - Ft), H: Math.ceil(Math.max($e.bottom, _e.bottom) + Bf + Math.max(-zt, 0) - be) }, me = he.seam.left - Ft, Ra = he.seam.top - be;
        if (kt(X, "clip-path", he.parted || he.morph ? "" : `path(evenodd,"M0 0H${Fe.W}V${Fe.H}H0Z M${me} ${Ra}H${he.seam.right - Ft}V${he.seam.bottom - be}H${me}Z")`), ae && he.blob) {
          const Jt = he.body.cx + he.blob.x, m = he.body.cy + he.blob.y;
          kt(
            ae,
            "inset",
            `${(m - he.blob.hy - _e.top - he.edge.top).toFixed(1)}px ${(_e.right - Jt - he.blob.hx - he.edge.left).toFixed(1)}px ${(_e.bottom - m - he.blob.hy - he.edge.top).toFixed(1)}px ${(Jt - he.blob.hx - _e.left - he.edge.left).toFixed(1)}px`
          ), kt(ae, "border-radius", `${he.blob.r.toFixed(1)}px`), kt(ae, "opacity", he.out.toFixed(3));
        }
        const Wa = he.parted && he.blob && !he.grow ? {
          cx: he.body.cx + he.blob.x - Fe.L,
          cy: he.body.cy + he.blob.y - Fe.T,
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
        } : {}, Ia = !he.parted && !he.morph && p ? p : void 0;
        return he.grow ? { ...Ea(Fe, he, Ae, ie, he.card), ...Ga(he, Fe), reflection: he.parted ? void 0 : fa(Fe, $e.height), lightOf: Ia, left: Ft - _e.left - he.edge.left, top: be - _e.top - he.edge.top } : { ...Ea(Fe, he, Ae, ie, he.parted ? 1 : he.morph ? he.card : 0), ...Wa, lightOf: Ia, left: Ft - _e.left - he.edge.left, top: be - _e.top - he.edge.top };
      },
      drawn: () => {
        pt || (pt = !0, p && (p.dirty = !0));
      },
      lost: () => {
        De.dataset.glassOff = "";
      }
    };
    M = it;
    const At = (Tt) => !!Tt && !Tt.matches("[data-disabled], [aria-disabled='true']"), ke = (Tt) => {
      Tt.button > 0 || !(Tt.target instanceof Element) || !At(Tt.target.closest(gi)) || (we(Tt.clientX, Tt.clientY, 1, !0), ie());
    }, St = (Tt) => {
      if (Tt.key !== "Enter" && Tt.key !== " ") return;
      const he = document.activeElement?.closest(gi) ?? De.querySelector(`${Yn}[data-highlighted]`);
      if (!At(he) || !De.contains(he)) return;
      const $e = he.getBoundingClientRect();
      we($e.left + $e.width / 2, $e.top + $e.height / 2, 1, !0), ie();
    };
    De.addEventListener("pointerdown", ke), De.addEventListener("keydown", St);
    const Lt = /--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g, Qt = new MutationObserver((Tt) => {
      const he = (De.getAttribute("style") ?? "").replace(Lt, "");
      if (Tt.every(($e) => $e.attributeName === "style")) {
        Tt.some(($e) => ($e.oldValue ?? "").replace(Lt, "") !== he) && (p && (p.repaint = !0), it.repaint = !0, Se.wake());
        return;
      }
      dt() && (it.visible = !0), ie();
    });
    Qt.observe(De, { attributes: !0, attributeOldValue: !0, attributeFilter: ["data-open", "data-closed", "data-ending-style", "data-side", "style"] });
    const sa = new ResizeObserver(ie);
    sa.observe(De);
    const lt = new IntersectionObserver(([Tt]) => {
      it.visible = Tt.isIntersecting, ie();
    });
    return lt.observe(De), Se.add(it), ie(), () => {
      Se.remove(it), De.removeEventListener("pointerdown", ke), De.removeEventListener("keydown", St), Oe.clearRect(0, 0, X.width, X.height), Qt.disconnect(), sa.disconnect(), lt.disconnect(), delete De.dataset.glassTone, delete De.dataset.glassOff, M = null, clearTimeout(Ae.timer), za = null, pt = !1, c = null, h = null, ie();
    };
  }, setTempo: (X) => {
    s = X, l && (X ? l.dataset.glassTempo = X : delete l.dataset.glassTempo);
  } };
}
const Vl = "[position-try-fallbacks:none]! data-[side=bottom]:-translate-y-1/2 data-[side=top]:translate-y-1/2 data-[side=bottom]:[transform:translateY(calc(var(--anchor-height)*-0.5))] data-[side=top]:[transform:translateY(calc(var(--anchor-height)*0.5))]", Yl = "data-[side=bottom]:[transform:translateY(calc(var(--anchor-height)*-1))] data-[side=top]:[transform:translateY(var(--anchor-height))]";
function Lr(e) {
  const t = Te(() => {
    const { matchWidth: a = !1, opening: s = "stretch", from: o = "top" } = e();
    return qf(a, s, o);
  });
  return al(() => t.value.setTempo(e().tempo)), t;
}
function Kl() {
  if (Hs(), document.getElementById("liquid-glass-popup")) return;
  const e = document.createElement("style");
  e.id = "liquid-glass-popup", e.textContent = _f, document.head.append(e);
}
const ks = /* @__PURE__ */ Ut({
  __name: "GlassPopupAnchor",
  props: {
    popup: {}
  },
  setup(e) {
    const t = e, a = Kt();
    return io(Kl), ht(() => [a.value, t.popup], ([s, o], n, i) => {
      s && i(o.setTrigger(s));
    }, { flush: "post" }), (s, o) => (L(), V("canvas", {
      ref_key: "canvas",
      ref: a,
      "aria-hidden": "true",
      style: { position: "absolute", "z-index": "-1", "max-width": "none", "pointer-events": "none", width: "0", height: "0" }
    }, null, 512));
  }
}), Vf = {
  key: 0,
  class: "inline-flex items-center"
}, Yf = ["aria-hidden"], Kf = ["aria-hidden"], jf = ["aria-hidden"], Zn = "duration-[320ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:transition-none", jl = /* @__PURE__ */ Ut({
  __name: "GlassReveal",
  props: {
    word: {},
    shown: { type: Boolean },
    keep: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e, a = Kt(), s = Kt(), o = Nt(), n = Te(() => "max(var(--glass-open, 0), " + Number(t.shown) + ")"), i = "col-start-1 row-start-1 transition-opacity " + Zn;
    return ht([a, s, () => t.keep], ([u, r], l, c) => {
      if (!u) return;
      const h = () => {
        const M = parseFloat(getComputedStyle(u).width), w = r ? parseFloat(getComputedStyle(r).width) : 0;
        M > 0 && (w > 0 || !r) && (M !== o.value?.word || w !== o.value.icon) && (o.value = { word: M, icon: w });
      };
      h();
      const p = new ResizeObserver(h);
      p.observe(u), r && p.observe(r), c(() => p.disconnect());
    }, { flush: "post" }), (u, r) => e.keep ? (L(), V("span", Vf, [
      Bt(u.$slots, "default"),
      W("span", {
        "aria-hidden": !e.shown,
        class: ze(["block overflow-hidden [interpolate-size:numeric-only] transition-[width,opacity]", Zn]),
        style: Je(o.value ? { width: "calc(" + o.value.word + "px * " + n.value + ")", opacity: n.value } : { maxWidth: "calc(999px * " + n.value + ")", opacity: n.value })
      }, [
        W("span", {
          ref_key: "text",
          ref: a,
          class: "block w-max ps-[var(--glass-gap,0.5em)] whitespace-nowrap"
        }, We(e.word), 513)
      ], 12, Yf)
    ])) : (L(), V("span", {
      key: 1,
      class: ze(["relative grid items-center overflow-hidden [interpolate-size:numeric-only] transition-[width]", Zn]),
      style: Je({ width: o.value ? (e.shown ? o.value.word : o.value.icon) + "px" : void 0 })
    }, [
      W("span", {
        "aria-hidden": !e.shown,
        class: ze(["block", [i, o.value || e.shown ? "" : "w-0"]]),
        style: Je({ opacity: e.shown ? 1 : 0 })
      }, [
        W("span", {
          ref_key: "text",
          ref: a,
          class: "block w-max whitespace-nowrap"
        }, We(e.word), 513)
      ], 14, Kf),
      W("span", {
        ref_key: "mark",
        ref: s,
        "aria-hidden": e.shown,
        class: ze(["flex w-max items-center justify-self-start", i]),
        style: Je({ opacity: e.shown ? 0 : 1 })
      }, [
        Bt(u.$slots, "default")
      ], 12, jf)
    ], 4));
  }
}), yn = /* @__PURE__ */ Symbol("GlassMenu popup"), Fr = /* @__PURE__ */ Symbol("GlassButtonGroup popup"), Zf = 1200, Qf = "bg-white text-neutral-900", Jf = "duration-[320ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:transition-none", Sv = /* @__PURE__ */ Ut({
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
    }, n = { sm: 12, md: 14, lg: 18 }, i = { sm: 6, md: 8, lg: 8 }, u = { shadowOffset: 0.35, shadowSoftness: 0.35 }, r = {
      // Text follows the glass's own tone once it draws, so it reads on any backdrop.
      clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
      tinted: ""
    }, l = e, c = t, h = Ws(), p = Te(() => l.orientation === "vertical"), M = Kt(), w = Te(() => l.popup ?? M.value), v = Nt("");
    let y;
    zo(() => clearTimeout(y));
    const g = () => {
      const b = String(h.class ?? ""), T = l.material === "tinted" && !/(^|\s)!?bg-/.test(b) ? Qf : "", d = /(^|\s)!?rounded-/.test(b) ? "" : p.value ? a[l.size].stacked : "rounded-full";
      return `inline-flex shrink-0 ${p.value ? "flex-col items-stretch" : "items-center"} ${d} ${a[l.size].pad} font-semibold whitespace-nowrap select-none ${r[l.material]} ${T}`;
    }, S = Te(() => `inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full ${o[l.size]} outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg]:shrink-0`);
    Gs(Fr, {
      itemClass: S,
      register(b) {
        return M.value = b, () => {
          M.value === b && (M.value = void 0);
        };
      }
    });
    function k(b, T, d, x = 0) {
      const E = b.currentTarget;
      clearTimeout(y);
      const A = () => {
        (d || v.value === T) && (v.value = d ? T : ""), jo(E.closest('[role="toolbar"]') ?? E.closest("[data-glass-host]") ?? E);
      };
      x ? y = setTimeout(A, x) : A();
    }
    function f(b) {
      return { "--glass-gap": i[l.size] + "px", paddingInline: `calc(${n[l.size]}px * max(var(--glass-open, 0), ${+(v.value === b)}))` };
    }
    return (b, T) => (L(), je(N(Rc), {
      orientation: e.orientation,
      disabled: e.disabled,
      loop: e.loop,
      "data-glass-host": "",
      "data-glass-tempo": e.tempo,
      "aria-label": e.label,
      class: ze(g()),
      "data-glass-fill": w.value && e.material === "tinted" ? "" : void 0
    }, {
      default: Re(() => [
        w.value ? (L(), je(ks, {
          key: 0,
          popup: w.value
        }, null, 8, ["popup"])) : (L(), je(To, {
          key: 1,
          material: e.material,
          tint: e.tint,
          optics: p.value ? u : void 0
        }, null, 8, ["material", "tint", "optics"])),
        Bt(b.$slots, "default", {}, () => [
          (L(!0), V(Vt, null, pa(e.options, (d) => (L(), V(Vt, {
            key: d.value
          }, [
            d.separator ? (L(), je(N(Cc), {
              key: 0,
              class: ze(["shrink-0 bg-current opacity-20", p.value ? "mx-2.5 my-0.5 h-px" : ["mx-0.5 w-px", s[e.size]]])
            }, null, 8, ["class"])) : Ye("", !0),
            Ge(N(ol), {
              type: "button",
              disabled: d.disabled,
              "aria-label": d.reveal,
              class: ze(["glass-native", [S.value, d.reveal ? "transition-[padding] " + Jf : ""]]),
              style: Je(d.reveal ? f(d.value) : void 0),
              onClick: (x) => c("select", d.value),
              onPointerenter: (x) => d.reveal && k(x, d.value, !0),
              onPointerleave: (x) => d.reveal && k(x, d.value, !1, x.pointerType === "touch" ? Zf : 0),
              onFocus: (x) => d.reveal && x.currentTarget.matches(":focus-visible") && k(x, d.value, !0),
              onBlur: (x) => d.reveal && k(x, d.value, !1)
            }, {
              default: Re(() => [
                d.reveal ? (L(), je(jl, {
                  key: 0,
                  word: d.reveal,
                  shown: v.value === d.value,
                  keep: ""
                }, {
                  default: Re(() => [
                    Bt(b.$slots, "icon", { option: d }, () => [
                      da(We(d.label), 1)
                    ])
                  ]),
                  _: 2
                }, 1032, ["word", "shown"])) : (L(), je(N(Bs), { key: 1 }, {
                  default: Re(() => [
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
}), e0 = "0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)", yi = 0.62, t0 = 3, Sn = /* @__PURE__ */ Ut({
  __name: "GlassCard",
  props: {
    material: { default: "clear" },
    tint: {},
    blur: { default: t0 },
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
    }, o = e, n = Ws(), i = () => /(^|\s)!?rounded-/.test(String(n.class ?? "")) ? "" : "rounded-[28px]", u = Te(() => ({
      "--glass-card-tint": `${Math.min(1, Math.max(0, o.tint ?? yi)) * 100}%`,
      "--glass-card-tint-dark": `${Math.min(1, Math.max(0, o.tint ?? a.tint)) * 100}%`,
      "--glass-card-blur": `${Math.max(0, o.blur)}px`
    })), r = Te(() => ({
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
    return (l, c) => (L(), V("div", {
      "data-glass-host": "",
      class: ze([i(), s[e.material]]),
      style: Je(u.value)
    }, [
      Ge(To, {
        material: e.material,
        tint: e.tint ?? yi,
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
        style: Je({ zIndex: -2, boxShadow: `var(--glass-card-shadow, ${e0})` })
      }, null, 4),
      Bt(l.$slots, "default")
    ], 6));
  }
}), a0 = ["data-vertical"], o0 = /* @__PURE__ */ Ut({
  __name: "GlassCarouselIndicator",
  props: {
    page: {},
    count: {},
    vertical: { type: Boolean }
  },
  setup(e) {
    const t = e, a = Kt();
    return ht(a, (s, o, n) => {
      if (!s?.parentElement) return;
      const i = s, u = s.parentElement, r = matchMedia("(prefers-reduced-motion: reduce)"), l = { x: 0, v: 0 }, c = { x: 0, v: 0 }, h = { x: 0, v: 0 };
      let p = 0, M = 0, w = 1, v = 0, y = 0;
      function g() {
        const x = Z(h.x), E = Z(h.x, -0.12, 1.12), A = 1 + 0.78 * E, I = 1 + 0.26 * E, F = `${50 + w * 36 * x}%`;
        i.style.translate = `${l.x}px ${c.x}px`;
        const D = t.vertical ? `${I}, ${A}` : `${A}, ${I}`;
        i.style.transform = `translate(-50%, -50%) scale(${D})`, x > 3e-3 ? (i.style.setProperty("--indicator-glass", x.toFixed(3)), i.style.setProperty("--indicator-shine", F)) : (i.style.removeProperty("--indicator-glass"), i.style.removeProperty("--indicator-shine"));
      }
      const S = () => {
        cancelAnimationFrame(v), v = 0;
      };
      function k(x) {
        const E = Math.max(0, (x - y) / 1e3);
        y = x;
        const A = xt(l, p, va.slide, E), I = xt(c, M, va.slide, E), F = t.vertical ? c.v : l.v;
        Math.abs(F) > 20 && (w = Math.sign(F));
        const D = xt(h, Z(Math.abs(F) / 160), va.press, E);
        g(), v = A || I || D ? requestAnimationFrame(k) : 0;
      }
      function f(x) {
        const E = u.querySelector(`[data-carousel-page="${t.page}"]`);
        if (!E) {
          S(), delete i.dataset.positioned;
          return;
        }
        if (p = E.offsetLeft + E.offsetWidth / 2, M = E.offsetTop + E.offsetHeight / 2, x && "positioned" in i.dataset && !r.matches) {
          !v && (p !== l.x || M !== c.x) && (y = performance.now(), v = requestAnimationFrame(k));
          return;
        }
        S(), l.x = p, c.x = M, l.v = c.v = 0, h.x = h.v = 0, g(), i.dataset.positioned = "";
      }
      const b = () => f(!1), T = ht(() => [t.page, t.count, t.vertical], () => f(!0), { flush: "post", immediate: !0 }), d = new ResizeObserver(b);
      d.observe(u), r.addEventListener("change", b), n(() => {
        T(), d.disconnect(), r.removeEventListener("change", b), S();
      });
    }, { flush: "post" }), (s, o) => (L(), V("span", {
      ref_key: "indicator",
      ref: a,
      class: "glass-carousel-indicator",
      "data-vertical": e.vertical || void 0,
      "aria-hidden": "true"
    }, null, 8, a0));
  }
}), s0 = /* @__PURE__ */ Xo(o0, [["__scopeId", "data-v-1bee3884"]]), n0 = {
  key: 0,
  class: "glass-carousel-filter",
  "aria-hidden": "true",
  focusable: "false",
  width: "0",
  height: "0"
}, r0 = ["href"], i0 = ["scale"], l0 = { class: "glass-carousel-frame" }, c0 = { class: "glass-carousel-screen" }, u0 = { class: "glass-carousel-face" }, d0 = { class: "glass-carousel-control-shell" }, h0 = {
  key: 0,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2.5",
  "stroke-linecap": "round",
  "aria-hidden": "true"
}, f0 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": "true"
}, p0 = { class: "glass-carousel-dot-row" }, m0 = /* @__PURE__ */ Ut({
  __name: "GlassCarousel",
  props: /* @__PURE__ */ so({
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
    const t = e, a = fo(e, "modelValue"), s = Nt(t.autoplay), o = Nt(), n = Nt(!1);
    let i;
    const u = Te(() => t.orientation === "vertical"), r = Te(() => t.items.length > 1), l = Te(() => t.bend && r.value), c = `glass-carousel-bend-${Ss()}`, h = Te(() => {
      const S = [[0, 224], [4, 185], [9, 141], [14, 128], [86, 128], [91, 115], [96, 71], [100, 32]].map(([k, f]) => {
        const b = u.value ? 128 : f, T = u.value ? f : 128;
        return `<stop offset="${k}%" stop-color="rgb(${b},${T},128)"/>`;
      }).join("");
      return "data:image/svg+xml," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">
      <linearGradient id="bend" x2="${u.value ? 0 : 1}" y2="${u.value ? 1 : 0}">
        ${S}
      </linearGradient>
      <rect width="100" height="100" fill="url(#bend)"/>
    </svg>
  `);
    }), p = Te(() => r.value && (t.autoplay || t.interval !== void 0)), M = Te(() => {
      const g = t.interval ?? 5e3;
      return Number.isFinite(g) && g > 0 ? g : 5e3;
    }), w = (g) => typeof g == "number" ? `${g}px` : g, v = ["previous", "next"];
    ht(p, (g) => {
      g || (s.value = !1);
    }), ht(() => t.autoplay, (g) => {
      s.value = g;
    });
    function y() {
      n.value = !0;
    }
    return ht(o, (g) => {
      if (i?.disconnect(), !(!g || n.value)) {
        if (typeof IntersectionObserver > "u") {
          y();
          return;
        }
        i = new IntersectionObserver(([S]) => {
          S.isIntersecting && (i?.disconnect(), y());
        }), i.observe(g);
      }
    }, { flush: "post" }), io(() => {
      matchMedia("(prefers-reduced-motion: reduce)").matches && (s.value = !1);
    }), zo(() => {
      i?.disconnect();
    }), (g, S) => (L(), je(N(Ac), {
      modelValue: a.value,
      "onUpdate:modelValue": S[0] || (S[0] = (k) => a.value = k),
      playing: s.value,
      "onUpdate:playing": S[1] || (S[1] = (k) => s.value = k),
      class: "glass-carousel",
      "data-vertical": u.value || void 0,
      "data-fade": e.fade && r.value || void 0,
      "data-arrived": n.value || void 0,
      style: Je({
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
      default: Re(() => [
        l.value ? (L(), V("svg", n0, [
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
            }, null, 8, r0),
            W("feDisplacementMap", {
              in: "SourceGraphic",
              in2: "bend",
              scale: u.value ? 22 : 29,
              xChannelSelector: "R",
              yChannelSelector: "G"
            }, null, 8, i0)
          ])
        ])) : Ye("", !0),
        W("div", l0, [
          W("div", c0, [
            W("div", {
              class: "glass-carousel-optics",
              style: Je(l.value ? { filter: `url(#${c})` } : void 0)
            }, [
              Ge(N(Lc), { class: "glass-carousel-viewport" }, {
                default: Re(() => [
                  Ge(N(Fc), {
                    class: "glass-carousel-track",
                    "data-glass-snapshot-overflow": ""
                  }, {
                    default: Re(() => [
                      (L(!0), V(Vt, null, pa(e.items, (k, f) => (L(), je(N($c), {
                        key: k.id,
                        "aria-label": k.label,
                        class: "glass-carousel-item"
                      }, {
                        default: Re(() => [
                          W("div", u0, [
                            Bt(g.$slots, "default", {
                              item: k,
                              index: f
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
          r.value ? (L(), V(Vt, { key: 0 }, pa(v, (k) => Ge(Ya(k === "previous" ? N(Pc) : N(Bc)), {
            key: k,
            "aria-label": e.labels?.[k] ?? (k === "previous" ? "Previous slide" : "Next slide")
          }, {
            render: Re(({ props: f }) => [
              Ge(rs, Ta({ ref_for: !0 }, f, {
                tint: u.value ? void 0 : 0.3,
                pull: !1,
                class: ["glass-carousel-arrow glass-carousel-chrome", `is-${k}`]
              }), {
                default: Re(() => [...S[2] || (S[2] = [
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
          }, 1032, ["aria-label"])), 64)) : Ye("", !0)
        ]),
        r.value ? (L(), V("div", {
          key: 1,
          ref_key: "controls",
          ref: o,
          class: "glass-carousel-controls"
        }, [
          W("div", d0, [
            p.value ? (L(), je(N(zc), {
              key: 0,
              "aria-label": s.value ? e.labels?.pause ?? "Pause slideshow" : e.labels?.play ?? "Play slideshow"
            }, {
              render: Re(({ props: k }) => [
                Ge(rs, Ta(k, { class: "glass-carousel-play glass-carousel-chrome" }), {
                  default: Re(() => [
                    s.value ? (L(), V("svg", h0, [...S[3] || (S[3] = [
                      W("path", { d: "M9 6v12m6-12v12" }, null, -1)
                    ])])) : (L(), V("svg", f0, [...S[4] || (S[4] = [
                      W("path", { d: "M9 5.8a.75.75 0 0 0-1.15.63v11.14a.75.75 0 0 0 1.15.63l8.6-5.57a.75.75 0 0 0 0-1.26Z" }, null, -1)
                    ])]))
                  ]),
                  _: 1
                }, 16)
              ]),
              _: 1
            }, 8, ["aria-label"])) : Ye("", !0),
            W("div", {
              class: ze(["glass-carousel-pill glass-carousel-chrome", { "has-play": p.value }]),
              "data-glass-host": ""
            }, [
              Ge(To, { swell: !1 }),
              Ge(N(Ic), {
                "aria-label": e.labels?.pages ?? "Choose a slide",
                "aria-orientation": e.orientation,
                class: "glass-carousel-dots"
              }, {
                default: Re(({ state: k }) => [
                  W("div", p0, [
                    Ge(s0, {
                      page: k.page,
                      count: k.pageCount ?? 0,
                      vertical: u.value
                    }, null, 8, ["page", "count", "vertical"]),
                    (L(!0), V(Vt, null, pa(k.pageCount ?? 0, (f) => (L(), je(N(Oc), {
                      key: f,
                      page: f,
                      "data-carousel-page": f,
                      "aria-label": `${e.labels?.page ?? "Slide"} ${f}`,
                      class: "glass-carousel-dot"
                    }, {
                      default: Re(() => [...S[5] || (S[5] = [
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
        ], 512)) : Ye("", !0)
      ]),
      _: 3
    }, 8, ["modelValue", "playing", "data-vertical", "data-fade", "data-arrived", "style", "orientation", "aria-label", "default-page", "interval", "loop", "drag"]));
  }
}), Tv = /* @__PURE__ */ Xo(m0, [["__scopeId", "data-v-6f48a899"]]);
function ss(e, t, a, s, o, n) {
  const i = Math.max(0, Math.min(n, s / 2, o / 2));
  e.beginPath(), e.roundRect(t, a, Math.max(s, 0), Math.max(o, 0), i);
}
function Zl(e, t) {
  const { x: a, y: s, length: o, height: n, fillEnd: i } = t;
  ss(e, a, s - n / 2, o, n, n / 2), e.fillStyle = t.track, e.fill();
  const u = Math.max(a + n, i);
  i <= a || (t.fillOpacity ?? 1) <= 0 || (e.save(), e.globalAlpha = t.fillOpacity ?? 1, ss(e, a, s - n / 2, u - a, n, n / 2), e.fillStyle = t.accent, e.fill(), e.restore());
}
function Tn(e, t) {
  return {
    ...e,
    refraction: e.refraction * t,
    restRefraction: e.restRefraction * t,
    bevelWidth: e.bevelWidth * t,
    shadowSoftness: e.shadowSoftness * t,
    shadowOffset: e.shadowOffset * t
  };
}
function Po(e, t, a, s, o) {
  const n = e.x - t;
  if (s > 0.9995) {
    const u = e.v + a * n, r = Math.exp(-a * o);
    e.x = t + (n + u * o) * r, e.v = (e.v - a * u * o) * r;
  } else {
    const u = a * Math.sqrt(1 - s * s), r = (e.v + s * a * n) / u, l = Math.exp(-s * a * o), c = Math.cos(u * o), h = Math.sin(u * o), p = (n * c + r * h) * l;
    e.x = t + p, e.v = l * u * (r * c - n * h) - s * a * p;
  }
  const i = Math.abs(e.x - t) < 5e-4 * Math.max(1, Math.abs(t)) && Math.abs(e.v) < 5e-3;
  return i && (e.x = t, e.v = 0), !i;
}
const Jo = { omega: 16, zeta: 0.6 }, Mo = (e, t, a) => e + (t - e) * a, Zo = (e) => Math.max(0, Math.min(1, e)), _s = {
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
function En(e, t, a, s, o = _s) {
  const n = Math.max(-0.12, Math.min(1.15, e)), i = Zo(e), u = Mo(t.w / 2, a.w / 2, n), r = Mo(t.h / 2, a.h / 2, n), l = s * (1 - i), c = 1 - l;
  return {
    hx: u,
    hy: r,
    radius: Math.min(Mo(t.h / 2, o.cornerRadius, i), Math.min(u, r) - 1),
    bevel: Math.max(Mo(t.h * 0.42, o.bevelWidth, i), 2),
    refract: Mo(o.restRefraction, o.refraction, i) * Mo(0.06, 1, c),
    mag: o.magnification * i,
    disp: o.dispersion * c,
    blurCenter: Mo(o.blurCenter, o.frostBlur, l),
    blurEdge: Mo(o.blurEdge, o.frostBlur, l),
    frost: l,
    rim: o.rimIntensity * Mo(0.04, 1, c),
    caustic: o.causticStrength * c,
    // A fully frosted (white) pill is flat: no inner shading bands or top dimming.
    inner: o.innerShading * c,
    topRefl: o.topReflection * c,
    // Only clear glass casts a shadow; a frosted pill sits flat.
    shadowOpacity: o.shadowOpacity * Mo(0.55, 1, i) * c,
    shadowSoftness: o.shadowSoftness * Mo(0.6, 1, i),
    shadowOffset: o.shadowOffset * Mo(0.5, 1, i)
  };
}
function Rn(e) {
  const t = Kt(), a = Kt(!1);
  let s;
  ht(t, (n, i, u) => {
    if (!n) return;
    let r = !1;
    import("./runtime-UDXEGLMJ.js").then(({ getGlassRuntime: l }) => l()).then((l) => l.createView(n, e)).then((l) => {
      r ? l.dispose() : (s = l, a.value = !0, l.invalidate());
    }).catch(() => {
      r || (a.value = !1);
    }), u(() => {
      r = !0, s?.dispose(), s = void 0, a.value = !1;
    });
  }, { flush: "post" });
  const o = () => s?.invalidate();
  return uc(o), { canvasRef: t, ready: a, invalidate: o };
}
const Mi = {
  light: {
    surface: "#dedfe2",
    track: "#c6c5c9",
    accent: "#3291FF",
    accentDeep: "#02458f",
    frostCenter: "#f9fafc",
    frostEdge: "#e2e4e9",
    text: "#1d1d1f",
    textMuted: "#6e6e75",
    well: "rgba(0, 0, 0, 0.055)"
  },
  dark: {
    surface: "#17181c",
    track: "#34353b",
    accent: "#3291FF",
    accentDeep: "#02458f",
    frostCenter: "#2a2c31",
    frostEdge: "#1c1d21",
    text: "#f5f5f7",
    textMuted: "#8d8d95",
    well: "rgba(255, 255, 255, 0.06)"
  }
};
function Ev(e) {
  const t = e.replace("#", ""), a = parseInt(t.length === 3 ? t.replace(/./g, "$&$&") : t.slice(0, 6), 16);
  return [(a >> 16 & 255) / 255, (a >> 8 & 255) / 255, (a & 255) / 255];
}
const Ql = /* @__PURE__ */ Symbol("glass-radio-group"), go = 100, No = { x: 40, top: 40, bottom: 120 }, g0 = { sm: 18, md: 22, lg: 28 }, fs = 1.2, v0 = 0.55, dn = 0.12, ki = 0.38, b0 = 0.58;
function Si(e) {
  const t = e.trim().replace(/^#/, "");
  if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(t)) return null;
  const a = t.length === 3 ? t.replace(/./g, "$&$&") : t, s = parseInt(a, 16);
  return [s >> 16 & 255, s >> 8 & 255, s & 255];
}
function hn(e, t, a) {
  const s = Si(e), o = Si(t);
  if (!s || !o) return t;
  const n = (i, u) => Math.round(i + (u - i) * a);
  return `#${[n(s[0], o[0]), n(s[1], o[1]), n(s[2], o[2])].map((i) => i.toString(16).padStart(2, "0")).join("")}`;
}
function x0(e, t, a) {
  return a ? { center: a, rim: a.startsWith("#") ? hn(a, "#000000", 0.45 * ki + 0.1) : a } : {
    center: hn(e, t, dn),
    rim: hn(e, t, dn + (1 - dn) * ki)
  };
}
const Ti = hn(Mi.light.accent, Mi.light.accentDeep, dn), w0 = ["data-theme"], y0 = {
  key: 0,
  class: "h-[47%] w-[47%] rounded-full bg-white"
}, M0 = ["for"], k0 = { class: "text-[13px] leading-5 font-medium text-neutral-900 dark:text-white" }, S0 = {
  key: 0,
  class: "text-[12px] text-neutral-500"
}, T0 = /* @__PURE__ */ Ut({
  __name: "GlassRadio",
  props: {
    value: {},
    label: {},
    description: {},
    disabled: { type: Boolean },
    size: {},
    theme: {},
    color: {},
    swell: {}
  },
  setup(e) {
    const t = e, a = Ms(Ql, null), s = Ss(), o = Te(() => a ? a.model.value === t.value : !1), n = Te(() => t.size ?? a?.size.value ?? "md"), i = Te(() => t.theme ?? a?.theme.value), u = Te(() => t.color ?? a?.color.value), r = Te(() => t.swell ?? a?.swell.value ?? 1.18), l = Te(() => t.disabled || (a?.disabled.value ?? !1)), c = Te(() => {
      const g = g0[n.value], S = g / go, k = go / 2;
      return {
        box: g,
        unit: S,
        radius: k,
        width: (go + No.x * 2) * S,
        height: (go + No.top + No.bottom) * S
      };
    }), h = {
      fill: { x: o.value ? 1 : 0, v: 0 },
      dot: { x: o.value ? 1 : 0, v: 0 },
      press: { x: 0, v: 0 }
    };
    let p = !1;
    const { canvasRef: M, ready: w, invalidate: v } = Rn(() => {
      const { width: g, height: S, unit: k } = c.value;
      return {
        width: g,
        height: S,
        unit: k,
        cursorLight: !0,
        step(f, b) {
          const T = h, d = o.value ? 1 : 0;
          if (b)
            return T.fill = { x: d, v: 0 }, T.dot = { x: d, v: 0 }, T.press = { x: p ? 1 : 0, v: 0 }, !1;
          const x = Po(T.fill, d, 18, 1, f), E = Po(T.dot, d, 24, 0.55, f), A = Po(T.press, p ? 1 : 0, Jo.omega, Jo.zeta, f);
          return x || E || A;
        },
        draw(f, b, T) {
          const { box: d, radius: x, unit: E } = c.value, A = h, I = No.x * E, F = No.top * E, D = x / go * d;
          ss(f, I, F, d, d, D), f.fillStyle = T.well, f.fill();
          const Y = Zo(A.fill.x);
          if (Y < 1) {
            const se = d * 0.075;
            f.save(), f.globalAlpha = 1 - Y, f.lineWidth = se, f.strokeStyle = T.track, ss(f, I + se / 2, F + se / 2, d - se, d - se, D - se / 2), f.stroke(), f.restore();
          }
          if (Y > 0) {
            f.save(), f.globalAlpha = Y, ss(f, I, F, d, d, D);
            let se = u.value;
            se && !/^#[\da-f]{3}([\da-f]{3})?$/i.test(se) && (f.fillStyle = Ti, M.value && (f.fillStyle = getComputedStyle(M.value).color), se = f.fillStyle);
            const q = x0(T.accent, T.accentDeep, se), B = I + d / 2, ge = F + d / 2, fe = f.createRadialGradient(B, ge, d / 2 * b0, B, ge, d / 2);
            fe.addColorStop(0, q.center), fe.addColorStop(1, q.rim), f.fillStyle = fe, f.fill();
            const ne = Math.max(0, A.dot.x);
            f.beginPath(), f.arc(B, ge, d * 0.235 * ne, 0, Math.PI * 2), f.fillStyle = "#ffffff", f.fill(), f.restore();
          }
          const oe = Tn(_s, go * fs * r.value / 120), _ = { ...oe, restRefraction: oe.refraction * v0, cornerRadius: x * fs * r.value }, Q = En(A.press.x, { w: go * fs, h: go * fs }, { w: go * fs * r.value, h: go * fs * r.value }, 0, _);
          return Q.radius = x * (Q.hy / (go / 2)), { ...Q, x: No.x + go / 2, y: No.top + go / 2, stretchX: 1, stretchY: 1, shiftX: 0 };
        }
      };
    });
    function y(g) {
      p = g, v();
    }
    return ht(o, () => v()), (g, S) => (L(), V("div", {
      "data-theme": i.value,
      class: "inline-flex items-start gap-3"
    }, [
      Ge(N(Dc), {
        id: N(s),
        value: e.value,
        disabled: l.value,
        onPointerdown: S[0] || (S[0] = (k) => y(!0)),
        onPointerup: S[1] || (S[1] = (k) => y(!1)),
        onPointerleave: S[2] || (S[2] = (k) => y(!1)),
        onPointercancel: S[3] || (S[3] = (k) => y(!1)),
        class: "glass-native relative shrink-0 cursor-pointer rounded-full disabled:cursor-not-allowed disabled:opacity-40 data-disabled:cursor-not-allowed data-disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]",
        style: Je({ width: c.value.box + "px", height: c.value.box + "px", color: N(Ti) })
      }, {
        default: Re(() => [
          N(w) ? Ye("", !0) : (L(), V("span", {
            key: 0,
            "aria-hidden": "true",
            class: ze(["absolute inset-0 grid place-items-center rounded-full border-2", o.value ? "border-transparent" : "border-neutral-400"]),
            style: Je(o.value ? { color: u.value, backgroundColor: "currentColor" } : void 0)
          }, [
            o.value ? (L(), V("span", y0)) : Ye("", !0)
          ], 6)),
          W("canvas", {
            ref_key: "canvasRef",
            ref: M,
            "aria-hidden": "true",
            class: "pointer-events-none absolute",
            style: Je({
              color: u.value,
              left: -N(No).x * c.value.unit + "px",
              top: -N(No).top * c.value.unit + "px",
              width: c.value.width + "px",
              height: c.value.height + "px"
            })
          }, null, 4)
        ]),
        _: 1
      }, 8, ["id", "value", "disabled", "style"]),
      e.label ? (L(), V("label", {
        key: 0,
        for: N(s),
        class: ze(["relative flex cursor-pointer flex-col justify-center select-none", l.value ? "cursor-not-allowed opacity-40" : ""]),
        style: Je({ minHeight: c.value.box + "px" })
      }, [
        W("span", k0, We(e.label), 1),
        e.description ? (L(), V("span", S0, We(e.description), 1)) : Ye("", !0)
      ], 14, M0)) : Ye("", !0)
    ], 8, w0));
  }
}), E0 = ["data-theme"], R0 = ["id"], Rv = /* @__PURE__ */ Ut({
  __name: "GlassRadioGroup",
  props: /* @__PURE__ */ so({
    options: {},
    label: {},
    name: {},
    orientation: { default: "vertical" },
    size: { default: "md" },
    theme: {},
    color: {},
    disabled: { type: Boolean },
    required: { type: Boolean },
    loop: { type: Boolean, default: !0 },
    swell: { default: 1.18 }
  }, {
    modelValue: { required: !0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, a = fo(e, "modelValue");
    Gs(Ql, {
      model: a,
      size: Te(() => t.size),
      theme: Te(() => t.theme),
      color: Te(() => t.color),
      disabled: Te(() => t.disabled ?? !1),
      swell: Te(() => t.swell)
    });
    const s = Ss(), o = dc("root");
    function n(i) {
      if (i.key !== "Home" && i.key !== "End") return;
      const u = Array.from(o.value?.querySelectorAll('[role="radio"]') ?? []).filter((l) => !l.disabled && l.getAttribute("aria-disabled") !== "true"), r = i.key === "Home" ? u[0] : u.at(-1);
      r && (i.preventDefault(), r.focus(), r.click());
    }
    return (i, u) => (L(), V("div", {
      ref_key: "root",
      ref: o,
      "data-theme": e.theme,
      class: "inline-flex flex-col gap-2",
      onKeydown: n
    }, [
      e.label ? (L(), V("span", {
        key: 0,
        id: N(s),
        class: "text-[12px] font-medium text-neutral-500"
      }, We(e.label), 9, R0)) : Ye("", !0),
      Ge(N(Nc), {
        value: a.value,
        disabled: e.disabled,
        required: e.required,
        name: e.name,
        loop: e.loop,
        "aria-labelledby": e.label ? N(s) : void 0,
        "aria-orientation": e.orientation,
        "data-orientation": e.orientation,
        class: "flex data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:items-start data-[orientation=horizontal]:gap-x-6 data-[orientation=horizontal]:gap-y-3 data-[orientation=vertical]:flex-col data-[orientation=vertical]:gap-3",
        "onUpdate:value": u[0] || (u[0] = (r) => a.value = r ?? null)
      }, {
        default: Re(() => [
          (L(!0), V(Vt, null, pa(e.options ?? [], (r) => (L(), je(T0, {
            key: r.value,
            value: r.value,
            label: r.label,
            description: r.description,
            disabled: r.disabled
          }, null, 8, ["value", "label", "description", "disabled"]))), 128)),
          Bt(i.$slots, "default")
        ]),
        _: 3
      }, 8, ["value", "disabled", "required", "name", "loop", "aria-labelledby", "aria-orientation", "data-orientation"])
    ], 40, E0));
  }
}), C0 = ["data-theme"], A0 = ["for"], L0 = { class: "text-[13px] leading-5 font-medium text-neutral-900 dark:text-white" }, F0 = {
  key: 0,
  class: "text-[12px] text-neutral-500"
}, vo = 100, ps = 1.2, $0 = 0.55, Cv = /* @__PURE__ */ Ut({
  __name: "GlassCheckbox",
  props: /* @__PURE__ */ so({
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
    const t = { sm: 18, md: 22, lg: 28 }, a = { x: 40, top: 40, bottom: 120 }, s = e, o = fo(e, "modelValue"), n = Ss(), i = Te(() => {
      const w = t[s.size], v = w / vo;
      return {
        box: w,
        unit: v,
        radius: s.shape === "circle" ? vo / 2 : 30,
        width: (vo + a.x * 2) * v,
        height: (vo + a.top + a.bottom) * v
      };
    }), u = { fill: { x: o.value ? 1 : 0, v: 0 }, press: { x: 0, v: 0 } };
    let r = !1;
    function l(w, v, y, g, S) {
      if (v <= 0.02) return;
      const k = [
        [-0.27, 0.02],
        [-0.08, 0.2],
        [0.29, -0.2]
      ].map(([T, d]) => [y + T * S, g + d * S]), f = Math.hypot(k[1][0] - k[0][0], k[1][1] - k[0][1]), b = Math.hypot(k[2][0] - k[1][0], k[2][1] - k[1][1]);
      w.save(), w.strokeStyle = "#ffffff", w.lineWidth = S * 0.13, w.lineCap = "round", w.lineJoin = "round", w.setLineDash([f + b, f + b]), w.lineDashOffset = (f + b) * (1 - v), w.beginPath(), w.moveTo(k[0][0], k[0][1]), w.lineTo(k[1][0], k[1][1]), w.lineTo(k[2][0], k[2][1]), w.stroke(), w.restore();
    }
    const { canvasRef: c, ready: h, invalidate: p } = Rn(() => {
      const { width: w, height: v, unit: y } = i.value;
      return {
        width: w,
        height: v,
        unit: y,
        cursorLight: !0,
        step(g, S) {
          const k = u;
          if (S)
            return k.fill = { x: o.value ? 1 : 0, v: 0 }, k.press = { x: r ? 1 : 0, v: 0 }, !1;
          const f = Po(k.fill, o.value ? 1 : 0, 18, 1, g), b = Po(k.press, r ? 1 : 0, Jo.omega, Jo.zeta, g);
          return f || b;
        },
        draw(g, S, k) {
          const { box: f, radius: b, unit: T } = i.value, { color: d, swell: x } = s, E = u, A = a.x * T, I = a.top * T, F = b / vo * f;
          ss(g, A, I, f, f, F), g.fillStyle = k.well, g.fill();
          const D = Zo(E.fill.x);
          D > 0 && (g.save(), g.globalAlpha = D, ss(g, A, I, f, f, F), g.fillStyle = d ?? k.accent, g.fill(), l(g, D, A + f / 2, I + f / 2, f), g.restore());
          const Y = Tn(_s, vo * ps * x / 120), oe = { ...Y, restRefraction: Y.refraction * $0, cornerRadius: b * ps * x }, _ = En(E.press.x, { w: vo * ps, h: vo * ps }, { w: vo * ps * x, h: vo * ps * x }, 0, oe);
          return _.radius = b * (_.hy / (vo / 2)), { ..._, x: a.x + vo / 2, y: a.top + vo / 2, stretchX: 1, stretchY: 1, shiftX: 0 };
        }
      };
    });
    function M(w) {
      r = w, p();
    }
    return (w, v) => (L(), V("div", {
      "data-theme": e.theme,
      class: "inline-flex items-start gap-3"
    }, [
      Ge(N(Uc), {
        id: N(n),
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
        style: Je({ width: i.value.box + "px", height: i.value.box + "px", borderRadius: i.value.radius + "%" })
      }, {
        default: Re(() => [
          N(h) ? Ye("", !0) : (L(), V("span", {
            key: 0,
            "aria-hidden": "true",
            class: ze(["absolute inset-0 grid place-items-center rounded-[inherit] text-white", o.value ? "bg-[#3291FF]" : "bg-neutral-600"])
          }, We(o.value ? "✓" : ""), 3)),
          W("canvas", {
            ref_key: "canvasRef",
            ref: c,
            "aria-hidden": "true",
            class: "pointer-events-none absolute",
            style: Je({
              left: -40 * i.value.unit + "px",
              top: -40 * i.value.unit + "px",
              width: i.value.width + "px",
              height: i.value.height + "px"
            })
          }, null, 4)
        ]),
        _: 1
      }, 8, ["id", "checked", "disabled", "required", "name", "style"]),
      e.label ? (L(), V("label", {
        key: 0,
        for: N(n),
        class: "relative flex cursor-pointer flex-col justify-center select-none",
        style: Je({ minHeight: i.value.box + "px" })
      }, [
        W("span", L0, We(e.label), 1),
        e.description ? (L(), V("span", F0, We(e.description), 1)) : Ye("", !0)
      ], 12, A0)) : Ye("", !0)
    ], 8, C0));
  }
}), P0 = { class: "glass-counter" }, B0 = ["data-counter-place"], z0 = { class: "glass-counter-value" }, I0 = { key: 1 }, O0 = { class: "sr-only" }, D0 = /* @__PURE__ */ Ut({
  __name: "GlassCounter",
  props: {
    value: {},
    follow: { type: Boolean },
    locales: {},
    format: {}
  },
  setup(e) {
    const t = e, a = Nt(), s = Te(() => new Intl.NumberFormat(t.locales, t.format)), o = Te(() => {
      const { locale: b, numberingSystem: T } = s.value.resolvedOptions(), d = new Intl.NumberFormat(b, { numberingSystem: T, useGrouping: !1 });
      return Array.from({ length: 10 }, (x, E) => d.format(E));
    }), n = Te(() => {
      const b = s.value.formatToParts(t.value);
      let T = b.reduce((A, I) => I.type === "integer" ? A + [...I.value].length : A, 0), d = 0, x = 0;
      const E = b.flatMap((A, I) => A.type === "integer" || A.type === "fraction" || A.type === "exponentInteger" ? [...A.value].map((F) => ({
        char: F,
        digit: o.value.indexOf(F),
        key: A.type === "integer" ? `int-${T--}` : A.type === "fraction" ? `frac-${d++}` : `exp-${x++}`
      })) : [{ char: A.value, digit: -1, key: `text-${I}` }]);
      return { text: b.map((A) => A.value).join(""), cells: E };
    }), i = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set(), r = (b) => (b % 10 + 10) % 10;
    let l = 0, c = t.value, h, p, M = !0, w;
    function v(b) {
      b.position = b.digit, b.cell.removeAttribute("data-rolling");
    }
    function y(b, T) {
      const d = Math.min(1, Math.max(0, (T - b.begun) / b.duration));
      return b.position = b.target + (b.from - b.target) * (1 - d) ** 3, d < 1;
    }
    function g(b) {
      const T = Math.floor(b.position);
      if (b.painted !== T) {
        b.painted = T;
        const d = b.strip.children;
        for (let x = 0; x < d.length; x++) d[x].textContent = o.value[r(T + x - 1)];
      }
      b.strip.style.transform = `translateY(${(-100 * (1 + b.position - T)).toFixed(2)}%)`, b.cell.hasAttribute("data-rolling") || b.cell.setAttribute("data-rolling", "");
    }
    function S(b) {
      l = 0;
      for (const T of u)
        y(T, b) ? g(T) : (v(T), u.delete(T));
      u.size && (l = requestAnimationFrame(S));
    }
    function k() {
      l && cancelAnimationFrame(l), l = 0;
      for (const b of u) v(b);
      u.clear();
    }
    function f() {
      const b = a.value;
      if (!b || !h) return;
      const T = performance.now(), d = t.follow && t.value < c ? -1 : 1;
      c = t.value;
      const x = w !== o.value;
      w = o.value;
      const E = M && !h.matches && !x, A = new Map([...b.querySelectorAll("[data-counter-place]")].map((I) => [I.dataset.counterPlace, I]));
      for (const [I, F] of i)
        A.get(I) !== F.cell && (u.delete(F), i.delete(I));
      for (const { key: I, digit: F } of n.value.cells) {
        const D = A.get(I);
        if (!D) continue;
        const Y = i.get(I);
        if (!Y) {
          i.set(I, { cell: D, strip: D.lastElementChild, digit: F, position: F, from: F, target: F, begun: 0, duration: 0, painted: void 0 });
          continue;
        }
        if (x && (Y.painted = void 0), !E) {
          Y.digit = F, v(Y), u.delete(Y);
          continue;
        }
        if (F === Y.digit) continue;
        const oe = u.has(Y) && y(Y, T), _ = oe ? Y.position : Y.digit, Q = r((F - _) * d), se = oe && Q > 9.5 ? Q - 10 : Q;
        if (Y.digit = F, Math.abs(se) < 1e-3) {
          v(Y), u.delete(Y);
          continue;
        }
        Y.from = _, Y.target = _ + se * d, Y.begun = T, Y.duration = oe ? Math.min(220, 75 + 28 * Math.abs(se)) : 125 + 35 * Math.abs(se), u.add(Y), g(Y);
      }
      u.size && !l && (l = requestAnimationFrame(S));
    }
    return ht([n, () => t.value], f, { flush: "post" }), io(() => {
      h = matchMedia("(prefers-reduced-motion: reduce)"), h.addEventListener("change", k), a.value && typeof IntersectionObserver < "u" && (p = new IntersectionObserver(([b]) => {
        M = b.isIntersecting, M || k();
      }), p.observe(a.value)), f();
    }), zo(() => {
      k(), p?.disconnect(), h?.removeEventListener("change", k);
    }), (b, T) => (L(), V("span", P0, [
      W("span", {
        ref_key: "reel",
        ref: a,
        "aria-hidden": "true",
        class: "glass-counter-reel"
      }, [
        (L(!0), V(Vt, null, pa(n.value.cells, ({ key: d, char: x, digit: E }) => (L(), V(Vt, { key: d }, [
          E >= 0 ? (L(), V("span", {
            key: 0,
            "data-counter-place": d,
            class: "glass-counter-cell"
          }, [
            W("span", z0, We(x), 1),
            T[0] || (T[0] = W("span", { class: "glass-counter-strip" }, [
              W("span"),
              W("span"),
              W("span")
            ], -1))
          ], 8, B0)) : (L(), V("span", I0, We(x), 1))
        ], 64))), 128))
      ], 512),
      W("span", O0, We(n.value.text), 1)
    ]));
  }
}), N0 = /* @__PURE__ */ Xo(D0, [["__scopeId", "data-v-9cc10c46"]]), ta = {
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
}, mr = 5, Is = mr * 2 + 1, U0 = (e) => {
  const t = new MutationObserver(e);
  return t.observe(document.documentElement, { attributes: !0, attributeFilter: ["lang"] }), () => t.disconnect();
}, Ei = (e) => `opacity ${ta.reveal.duration}s ${ta.reveal.ease} ${e * ta.stagger}s`, Us = (e, t) => (e % t + t) % t, $o = (e) => String(e).padStart(2, "0"), W0 = (e, t) => new Date(Date.UTC(e, t, 0)).getUTCDate(), Os = (e, t) => Math.round((t - e.min) / e.step), Mn = (e, t) => e.min + (e.cyclic ? Us(t, e.count) : Math.max(0, Math.min(e.count - 1, t))) * e.step;
function gr(e, t, a) {
  const s = /* @__PURE__ */ new Date(), o = {};
  for (const M of e) M.editable && (o[M.type] = a[M.type] ?? M.value ?? void 0);
  const n = (M) => e.some((w) => w.type === M), i = n("dayPeriod"), u = n("hour") ? i ? (o.hour ?? (s.getHours() % 12 || 12)) % 12 + ((o.dayPeriod ?? (s.getHours() >= 12 ? 1 : 0)) === 1 ? 12 : 0) : o.hour ?? s.getHours() : 0;
  let r = `${$o(u)}:${$o(o.minute ?? 0)}`;
  if (n("second") && (r += `:${$o(o.second ?? 0)}`), t === "time") return r;
  const l = o.year ?? s.getFullYear(), c = o.month ?? s.getMonth() + 1, h = Math.min(o.day ?? s.getDate(), W0(l, c)), p = `${String(l).padStart(4, "0")}-${$o(c)}-${$o(h)}`;
  return t === "date" ? p : `${p}T${r}`;
}
function G0(e, t) {
  const a = /* @__PURE__ */ new Date();
  a.setMinutes(Math.round(a.getMinutes() / t) * t, 0, 0);
  const s = `${$o(a.getHours())}:${$o(a.getMinutes())}`, o = `${a.getFullYear()}-${$o(a.getMonth() + 1)}-${$o(a.getDate())}`;
  return e === "time" ? s : e === "date" ? o : `${o}T${s}`;
}
class X0 {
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
      const s = Us(t.target, a.count);
      t.pos += s - t.target, t.target = s;
    }
    if (t.spring.x = t.pos, t.commit) {
      t.commit = !1;
      const s = Mn(a, t.target);
      s !== t.value && (t.value = s, this.commit(a.type, s));
    }
    return !1;
  }
  /** Lays the reel's rows on the drum: up and down a circle, narrowed by perspective, faded as they turn away. */
  draw(t) {
    const { row: a, angle: s, radius: o, depth: n, fade: i } = ta, u = o * a, r = n * u, l = Math.round(t.pos);
    for (let c = -mr; c <= mr; c++) {
      const h = l + c, p = Us(h, Is), w = (h - t.pos) * s, y = t.spec.cyclic || h >= 0 && h < t.spec.count ? t.spec.label(Mn(t.spec, h)) : "", g = Math.abs(w) < Math.PI / 2 - 1e-3, S = Math.cos(w), k = r / (r + u * (1 - S)), f = g ? `translate3d(0px, ${(u * Math.sin(w)).toFixed(2)}px, 0px) scale(${k.toFixed(4)}, ${(k * S).toFixed(4)})` : "scale(0)", b = g ? Math.pow(S, i).toFixed(3) : "0";
      for (const [T, d] of [
        [t.drum, !1],
        [t.lens, !0]
      ]) {
        const x = T[p];
        x && (t.shown[p + (d ? Is : 0)] !== y && (x.textContent = y, t.shown[p + (d ? Is : 0)] = y), x.style.transform = f, x.style.opacity = d ? g ? "1" : "0" : b);
      }
    }
  }
}
function H0(e, t, a, s) {
  const { type: o } = e;
  if (o === "month") {
    const u = new Intl.DateTimeFormat(t, { month: "short", timeZone: "UTC" }), r = Array.from({ length: 12 }, (l, c) => u.format(Date.UTC(2001, c, 1)));
    return { type: o, min: 1, count: 12, step: 1, cyclic: !0, label: (l) => r[l - 1] ?? "" };
  }
  if (o === "year") return { type: o, min: s[0], count: s[1] - s[0] + 1, step: 1, cyclic: !1, label: String };
  if (o === "dayPeriod") {
    const u = new Intl.DateTimeFormat(t, { hour: "numeric", hour12: !0, timeZone: "UTC" }), r = (c) => u.formatToParts(Date.UTC(2001, 0, 1, c)).find((h) => h.type === "dayPeriod")?.value ?? (c < 12 ? "AM" : "PM"), l = [r(9), r(21)];
    return { type: o, min: 0, count: 2, step: 1, cyclic: !1, label: (c) => l[c] ?? "" };
  }
  const n = o === "minute" ? a : 1, i = o === "minute" || o === "second" || o === "hour" && e.min === 0;
  return {
    type: o,
    min: e.min,
    count: Math.floor((e.max - e.min) / n) + 1,
    step: n,
    cyclic: !0,
    label: (u) => i ? $o(u) : String(u)
  };
}
function Ri(e) {
  return Array.from(e.reels.values()).map(
    (t) => ({ type: t.spec.type, value: t.value, editable: !0, key: t.spec.type, text: "", min: t.spec.min, max: t.spec.min + (t.spec.count - 1) * t.spec.step, empty: t.value === null, label: "" })
  );
}
function _0(e, t) {
  const a = performance.now() - e.keyAt < 250 ? ta.spring : ta.set;
  let s = 0;
  for (const o of t) {
    const n = e.reels.get(o.type);
    if (!n || o.value === null) continue;
    const i = n.spec.cyclic ? Os(n.spec, o.value) : Math.max(0, Math.min(n.spec.count - 1, Os(n.spec, o.value))), u = n.spec.cyclic ? Us(n.target, n.spec.count) : n.target;
    if (n.value = o.value, i === u || n.motion === "drag") continue;
    let r = i;
    if (n.spec.cyclic) {
      const l = n.spec.count;
      let c = Us(i - u, l);
      c > l / 2 && (c -= l), r = n.target + c;
    }
    e.settle(n, r, { wait: s * ta.stagger, pace: a }), s++;
  }
}
const q0 = /* @__PURE__ */ Ut({
  __name: "GlassReelRow",
  props: {
    reels: {},
    segments: {},
    height: {}
  },
  emits: ["segments"],
  setup(e, { emit: t }) {
    const a = e, s = t;
    return ht(() => a.segments, (o) => {
      s("segments", o), typeof window < "u" && _0(a.reels, o.filter((n) => n.editable));
    }, { flush: "post", immediate: !0 }), (o, n) => (L(), V(Vt, null, [
      W("div", {
        "aria-hidden": "true",
        class: "pointer-events-none absolute inset-x-0 z-[1] rounded-xl bg-black/[0.05] dark:bg-white/[0.1]",
        style: Je({ top: e.height / 2 - N(ta).row / 2 + "px", height: N(ta).row + "px" })
      }, null, 4),
      Bt(o.$slots, "default")
    ], 64));
  }
}), V0 = ["data-reel"], Ci = "absolute inset-x-0 top-1/2 text-center whitespace-nowrap will-change-transform", Y0 = /* @__PURE__ */ Ut({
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
    const t = e, a = Kt(), s = Kt(), o = Kt(), n = Te((v) => {
      const y = t.segment;
      return v && v.type === y.type && v.min === y.min && v.max === y.max ? v : y;
    }), i = Te(() => H0(n.value, t.locale, t.step, t.years)), u = Te(() => {
      const v = i.value;
      return Array.from({ length: Math.min(v.count, 400) }, (y, g) => v.label(v.min + g * v.step));
    }), r = { height: ta.row + "px", marginTop: -ta.row / 2 + "px", lineHeight: ta.row + "px", opacity: 0 };
    ht([a, s, o, i], ([v, y, g, S]) => {
      if (!v || !y || !g) return;
      const { reels: k, segment: f } = t;
      let b = k.reels.get(f.type);
      const T = f.value === null ? 0 : Os(S, f.value), d = S.cyclic ? T : Math.max(0, Math.min(S.count - 1, T));
      if (!b)
        b = {
          spec: S,
          pos: d,
          target: d,
          value: f.value,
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
        }, k.reels.set(f.type, b);
      else if (b.spec !== S) {
        const x = b.motion === "rest";
        b.spec = S, x && (b.pos = b.target = b.spring.x = d);
      }
      b.el = v ?? null, b.drum = Array.from(y?.children ?? []), b.lens = Array.from(g?.children ?? []), b.shown = [], k.draw(b);
    }, { flush: "post" }), zo(() => {
      t.reels.reels.delete(t.segment.type);
    }), ht([a, i], ([v, y], g, S) => {
      if (!v) return;
      const { reels: k, segment: f } = t, b = (T) => {
        const d = k.reels.get(f.type);
        if (!d || t.disabled || t.readOnly) return;
        T.preventDefault();
        const x = T.deltaMode === 1 ? T.deltaY * 16 : T.deltaMode === 2 ? T.deltaY * v.clientHeight : T.deltaY;
        d.motion !== "wheel" && (d.wheelTarget = d.motion === "rest" ? d.target : d.pos, d.spring.x = d.pos), d.motion = "wheel", d.commit = !0, d.wait = 0, d.wheelIdle = 0, d.wheelTarget += x / ta.wheel, y.cyclic || (d.wheelTarget = Math.max(0, Math.min(y.count - 1, d.wheelTarget))), k.wake();
      };
      v.addEventListener("wheel", b, { passive: !1 }), S(() => v.removeEventListener("wheel", b));
    }, { flush: "post" });
    const l = ta.drag, c = (v) => {
      const { reels: y, segment: g, disabled: S, readOnly: k, ctl: f, mode: b } = t, T = y.reels.get(g.type);
      if (!T || S || v.button !== 0) return;
      v.preventDefault();
      const d = v.currentTarget.querySelector("input");
      if (d && (d.dataset.pressed = "", d.focus({ preventScroll: !0 })), k) return;
      const x = v.currentTarget;
      x.setPointerCapture(v.pointerId), T.motion = "drag", T.wait = 0, T.drag = { y0: v.clientY, pos0: T.pos, samples: [{ t: performance.now(), y: v.clientY }], moved: 0, pointer: v.pointerId }, x.closest("[data-slot]")?.setAttribute("data-dragging", "");
    }, h = (v) => {
      const { reels: y, segment: g, disabled: S, readOnly: k, ctl: f, mode: b } = t, T = y.reels.get(g.type), d = T?.drag;
      if (!T || !d || d.pointer !== v.pointerId) return;
      d.moved = Math.max(d.moved, Math.abs(v.clientY - d.y0)), d.samples.push({ t: performance.now(), y: v.clientY }), d.samples.length > 8 && d.samples.shift();
      const x = d.pos0 - (v.clientY - d.y0) / l, { limit: E, resistance: A } = ta.stretch, I = T.spec.count - 1;
      T.pos = T.spec.cyclic ? x : x < 0 ? -vn(-x, E, A) : x > I ? I + vn(x - I, E, A) : x, y.draw(T);
    }, p = (v) => {
      const { reels: y, segment: g, disabled: S, readOnly: k, ctl: f, mode: b } = t, T = y.reels.get(g.type), d = T?.drag;
      if (!T || !d || d.pointer !== v.pointerId) return;
      T.drag = null, v.currentTarget.closest("[data-slot]")?.removeAttribute("data-dragging");
      const { spec: E } = T;
      if (d.moved < 4 && v.type === "pointerup") {
        const Q = v.currentTarget.getBoundingClientRect(), se = ta.radius * ta.row, q = Math.max(-1, Math.min(1, (v.clientY - (Q.top + Q.height / 2)) / se)), B = Math.asin(q) / ta.angle;
        y.settle(T, y.land(T, T.pos + B), { commit: !0 });
        return;
      }
      const A = performance.now(), I = d.samples.filter((Q) => A - Q.t < 60), F = I[0], D = I[I.length - 1], Y = F && D ? (D.t - F.t) / 1e3 : 0, oe = Y > 4e-3 ? -((D.y - F.y) / l) / Y : 0;
      if (T.spring.v = oe, !(!E.cyclic && (T.pos < 0 || T.pos > E.count - 1)) && Math.abs(oe) > 0.5) {
        const Q = y.land(T, T.pos + oe / ta.friction), se = oe / (Q - T.pos);
        if (se > 1 && se < 8) {
          T.target = Q, T.rate = se, T.motion = "glide", T.commit = !0, T.wait = 0, y.wake();
          return;
        }
        y.settle(T, Q, { commit: !0 }), T.spring.v = oe;
        return;
      }
      y.settle(T, y.land(T, T.pos), { commit: !0 });
    }, M = (v) => {
      const { reels: y, segment: g, disabled: S, readOnly: k, ctl: f, mode: b } = t, T = i.value;
      if (y.keyAt = performance.now(), v.key !== "Shift" && v.target instanceof HTMLElement && delete v.target.dataset.pressed, k || S || g.value === null) return;
      const d = Os(T, g.value);
      let x = null;
      if (T.type === "year") {
        const E = { ArrowUp: 1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[v.key];
        v.key === "Home" ? x = 0 : v.key === "End" ? x = T.count - 1 : E && (x = Math.max(0, Math.min(T.count - 1, d + E)));
      } else if (T.step > 1) {
        const E = { ArrowUp: 1, ArrowDown: -1, PageUp: 3, PageDown: -3 }[v.key];
        E && (x = d + E);
      }
      x !== null && (v.preventDefault(), v.stopPropagation(), f.setValue(gr(Ri(y), b, { [T.type]: Mn(T, x) })));
    }, w = (v) => {
      const { reels: y, segment: g, ctl: S, mode: k } = t, f = i.value;
      delete v.currentTarget.dataset.pressed, !(f.step === 1 || g.value === null || g.value % f.step === 0) && S.setValue(gr(Ri(y), k, { minute: Mn(f, Os(f, g.value)) }));
    };
    return (v, y) => (L(), V("div", {
      ref_key: "el",
      ref: a,
      "data-reel": e.segment.type,
      onPointerdown: c,
      onPointermove: h,
      onPointerup: p,
      onPointercancel: p,
      onKeydownCapture: M,
      class: "relative cursor-grab touch-none px-2 text-lg tabular-nums in-data-dragging:cursor-grabbing in-data-disabled:cursor-default in-data-disabled:opacity-50",
      style: Je({ height: e.height + "px", "--reel-i": e.order })
    }, [
      W("span", {
        "aria-hidden": "true",
        class: "invisible grid font-medium",
        style: Je({ height: N(ta).row + "px", lineHeight: N(ta).row + "px", marginTop: e.height / 2 - N(ta).row / 2 + "px" })
      }, [
        (L(!0), V(Vt, null, pa(u.value, (g, S) => (L(), V("span", {
          key: S,
          class: "col-start-1 row-start-1 whitespace-nowrap"
        }, We(g), 1))), 128))
      ], 4),
      W("span", {
        ref_key: "drum",
        ref: s,
        "aria-hidden": "true",
        "data-reel-drum": "",
        class: "pointer-events-none absolute inset-x-2 inset-y-0 z-0 text-neutral-500 in-data-reel-intro:opacity-0 dark:text-neutral-400",
        style: Je({ transition: N(Ei)(e.playing ? e.order : 0) })
      }, [
        (L(!0), V(Vt, null, pa(N(Is), (g) => (L(), V("span", {
          key: g,
          "data-reel-item": "",
          class: ze(Ci),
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
        style: Je({ top: e.height / 2 - N(ta).row / 2 + "px", height: N(ta).row + "px", transition: N(Ei)(e.playing ? e.order : 0) })
      }, [
        (L(!0), V(Vt, null, pa(N(Is), (g) => (L(), V("span", {
          key: g,
          "data-reel-item": "",
          class: ze(Ci),
          style: Je({ ...r, top: N(ta).row / 2 + "px" })
        }, null, 4))), 128))
      ], 4),
      (L(), je(Ya(e.mode === "time" ? N(nl) : N(sl)), {
        segment: e.segment,
        inputmode: "none",
        onBlur: w,
        class: "glass-native absolute inset-0 z-[3] size-full cursor-[inherit] appearance-none rounded-xl bg-transparent text-transparent caret-transparent outline-none! placeholder:text-transparent selection:bg-transparent data-pressed:opacity-0 focus-visible:not-data-pressed:ring-2 focus-visible:not-data-pressed:ring-[#3291FF]"
      }, null, 40, ["segment"]))
    ], 44, V0));
  }
}), K0 = ["data-reel-intro"], Av = /* @__PURE__ */ Ut({
  __name: "GlassDateReel",
  props: /* @__PURE__ */ so({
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
    const t = e, a = fo(e, "modelValue"), s = Kt(), o = Te(() => t.mode === "time" ? Xc() : Wc()), n = hc(new X0()), i = Nt("en-US"), u = Te(() => t.locale ?? i.value), r = a.value === void 0 && t.defaultValue === void 0 ? G0(t.mode, t.minuteStep) : t.defaultValue, l = Nt(t.intro ? "wait" : "done"), c = 2 * ta.radius * ta.row, h = Te(() => {
      const v = (/* @__PURE__ */ new Date()).getFullYear();
      return [t.startYear ?? (Number(t.min?.slice(0, 4)) || v - 100), t.endYear ?? (Number(t.max?.slice(0, 4)) || v + 20)];
    }), p = Te(() => ({
      min: t.min ?? (t.mode !== "time" && t.startYear ? t.startYear + "-01-01" : void 0),
      max: t.max ?? (t.mode !== "time" && t.endYear ? t.endYear + "-12-31" : void 0)
    }));
    let M;
    io(() => {
      const v = () => {
        i.value = document.documentElement.lang || navigator.language;
      };
      v();
      const y = U0(v), g = window.matchMedia("(prefers-reduced-motion: reduce)"), S = () => {
        n.reduced = g.matches;
      };
      S(), g.addEventListener("change", S), M = () => {
        y(), g.removeEventListener("change", S), n.stop();
      };
    }), zo(() => M?.()), ht(s, (v, y, g) => {
      if (!v || l.value !== "wait") return;
      const S = new IntersectionObserver(
        (k) => {
          if (!k.some((b) => b.isIntersecting)) return;
          S.disconnect();
          let f = 0;
          for (const b of n.reels.values()) {
            const { spec: T } = b, d = b.target;
            let x = d - ta.intro - f;
            !T.cyclic && x < 0 && (x = d + ta.intro + f < T.count ? d + ta.intro + f : d === 0 ? Math.min(T.count - 1, 1) : 0), b.pos = x, b.motion = "glide", b.rate = ta.friction, b.wait = f * ta.stagger + ta.reveal.turn, b.commit = !1, n.draw(b), f++;
          }
          l.value = "play", n.wake();
        },
        { threshold: 0.5 }
      );
      S.observe(v), g(() => S.disconnect());
    }, { flush: "post" });
    function w(v) {
      n.commit = (y, g) => o.value.setValue(gr(v, t.mode, { [y]: g }));
    }
    return (v, y) => (L(), V("div", {
      ref_key: "root",
      ref: s,
      "data-reel-intro": l.value === "wait" ? "" : void 0,
      class: "relative inline-flex select-none"
    }, [
      (L(), je(Ya(e.mode === "time" ? N(Hc) : N(Gc)), Ta({
        controller: o.value,
        "model-value": a.value,
        "onUpdate:modelValue": y[0] || (y[0] = (g) => a.value = g),
        "default-value": N(r)
      }, p.value, {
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
        default: Re(({ state: g }) => [
          Ge(q0, {
            reels: N(n),
            segments: g.segments,
            height: c,
            onSegments: w
          }, {
            default: Re(() => [
              (L(!0), V(Vt, null, pa(g.segments.filter((S) => S.editable), (S, k) => (L(), je(Y0, {
                key: S.type,
                segment: S,
                disabled: g.disabled,
                "read-only": g.readOnly,
                order: k,
                reels: N(n),
                locale: u.value,
                step: e.minuteStep,
                years: h.value,
                mode: e.mode,
                ctl: o.value,
                height: c,
                playing: l.value === "play"
              }, null, 8, ["segment", "disabled", "read-only", "order", "reels", "locale", "step", "years", "mode", "ctl", "playing"]))), 128)),
              (L(!0), V(Vt, null, pa(g.segments.filter((S) => !S.editable), (S) => (L(), je(Ya(e.mode === "time" ? N(nl) : N(sl)), {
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
    ], 8, K0));
  }
}), j0 = { class: "-mx-2 grid auto-cols-fr grid-flow-col gap-2.5" }, Z0 = 0.3, Q0 = 0.6, J0 = 10.25, ep = "[transition:opacity_.2s_ease-out,scale_.6s_linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1)] data-[starting-style]:scale-[0.92] data-[starting-style]:opacity-0 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[ending-style]:[transition:opacity_.15s_cubic-bezier(0.23,1,0.32,1),scale_.15s_cubic-bezier(0.23,1,0.32,1)] motion-reduce:scale-100!", tp = "flex-col gap-4 rounded-[38px] px-[22px] pt-[23px] pb-3.5", Ai = "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-[15px] font-semibold whitespace-nowrap outline-none transition-[background-color,scale] duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.97] motion-reduce:active:scale-100 disabled:cursor-not-allowed disabled:opacity-40 data-[pending]:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0", Lv = /* @__PURE__ */ Ut({
  __name: "GlassDialog",
  props: /* @__PURE__ */ so({
    title: {},
    description: {},
    confirmLabel: { default: "确定" },
    cancelLabel: {},
    dim: { default: Z0 },
    tint: { default: Q0 },
    blur: { default: J0 },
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
    }, n = e, i = fo(e, "modelValue"), u = Te(() => n.alert ? { root: au, backdrop: tu, content: eu, title: Jc, description: Qc, close: Zc } : { root: jc, backdrop: Kc, content: Yc, title: Vc, description: qc, close: _c }), r = Te(() => ({
      ...t,
      ...n.optics,
      dark: {
        ...a,
        ...n.optics?.borderColor ? { borderColor: n.optics.borderColor } : null,
        ...n.optics?.borderAlpha !== void 0 ? { borderAlpha: n.optics.borderAlpha } : null,
        ...n.optics?.dark
      }
    })), l = Te(() => n.inline ? "absolute z-50" : "fixed"), c = Te(() => n.inline ? "max-h-[calc(100%-2rem)]" : "max-h-[calc(100dvh-2rem)]");
    function h(p) {
      !p.metaKey || p.key !== "." || (p.preventDefault(), p.currentTarget?.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", bubbles: !0, cancelable: !0 })));
    }
    return (p, M) => (L(), je(Ya(u.value.root), Ta({
      modelValue: i.value,
      "onUpdate:modelValue": M[0] || (M[0] = (w) => i.value = w)
    }, e.alert ? {} : { modal: e.modal }), {
      default: Re(() => [
        (e.alert || e.modal) && e.dim > 0 ? (L(), je(Ya(u.value.backdrop), {
          key: 0,
          "data-glass-skip": "",
          class: ze(["inset-0 m-0 size-auto border-0 bg-black/(--glass-dialog-dim) p-0 transition-opacity duration-200 ease-out data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[starting-style]:opacity-0", l.value]),
          style: Je({ "--glass-dialog-dim": Math.min(1, e.dim) * 100 + "%" })
        }, null, 8, ["class", "style"])) : Ye("", !0),
        (L(), je(Ya(u.value.content), {
          "data-glass-skip": "",
          inline: e.inline,
          onKeydown: h
        }, {
          render: Re(({ props: w, children: v }) => [
            Ge(Sn, Ta(w, {
              tint: e.tint,
              blur: e.blur,
              optics: r.value,
              class: ["group/glass inset-0 m-auto flex h-fit overflow-visible! text-[15px] outline-none", [l.value, c.value, s[e.alert ? "alert" : "dialog"], tp, ep]]
            }), {
              default: Re(() => [
                (L(), je(Ya(v)))
              ]),
              _: 2
            }, 1040, ["tint", "blur", "optics", "class"])
          ]),
          default: Re(() => [
            M[1] || (M[1] = W("span", {
              "aria-hidden": "true",
              class: "pointer-events-none absolute inset-0 -z-[3] rounded-[inherit] shadow-[0_28px_70px_rgb(0_0_0/0.16)]"
            }, null, -1)),
            (L(), je(Ya(u.value.title), { class: "text-[17px] leading-[22px] font-semibold text-pretty" }, {
              default: Re(() => [
                da(We(e.title), 1)
              ]),
              _: 1
            })),
            e.description ? (L(), je(Ya(u.value.description), {
              key: 0,
              class: "-mt-2.5 text-[15px] leading-5 text-pretty opacity-70"
            }, {
              default: Re(() => [
                da(We(e.description), 1)
              ]),
              _: 1
            })) : Ye("", !0),
            Bt(p.$slots, "default"),
            Bt(p.$slots, "actions", {}, () => [
              W("div", j0, [
                e.cancelLabel ? (L(), je(Ya(u.value.close), {
                  key: 0,
                  "data-glass-pick": "",
                  class: ze(["glass-native", [Ai, o.quiet]])
                }, {
                  default: Re(() => [
                    da(We(e.cancelLabel), 1)
                  ]),
                  _: 1
                }, 8, ["class"])) : Ye("", !0),
                (L(), je(Ya(u.value.close), {
                  "data-glass-pick": "",
                  class: ze(["glass-native", [Ai, o.solid]])
                }, {
                  default: Re(() => [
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
}), ap = { class: "flex flex-col" }, Li = "relative flex h-10 cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 font-medium whitespace-nowrap outline-none select-none data-[disabled]:cursor-not-allowed data-[highlighted]:bg-current/10 [&_svg]:size-4 [&_svg]:shrink-0", op = "min-w-44 rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", sp = "overflow-visible! origin-(--transform-origin) transition-[opacity,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] data-[ending-style]:duration-100 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.97] data-[starting-style]:opacity-0 motion-reduce:scale-100! data-[glass-tone=dark]:[&_[data-destructive]]:text-red-400", np = /* @__PURE__ */ Ut({
  __name: "GlassMenuItem",
  props: {
    item: {},
    index: {}
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const a = t;
    return (s, o) => {
      const n = fc("GlassMenuItem", !0);
      return e.item.items?.length ? (L(), je(N(rl), { key: 0 }, {
        default: Re(() => [
          Ge(N(il), {
            "data-glass-item": "",
            disabled: e.item.disabled,
            style: Je({ "--glass-i": e.index ?? 0 }),
            class: ze(["data-[open]:bg-current/10", Li])
          }, {
            default: Re(() => [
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
          Ge(N(ll), {
            "data-glass-skip": "",
            "side-offset": 14,
            "align-offset": -6
          }, {
            render: Re(({ props: i, children: u }) => [
              Ge(Sn, Ta(i, {
                tint: N(un).tint,
                blur: N(un).blur,
                optics: N(un).optics,
                class: [op, sp]
              }), {
                default: Re(() => [
                  (L(), je(Ya(u)))
                ]),
                _: 2
              }, 1040, ["tint", "blur", "optics", "class"])
            ]),
            default: Re(() => [
              W("div", ap, [
                (L(!0), V(Vt, null, pa(e.item.items, (i, u) => (L(), je(n, {
                  key: i.value,
                  item: i,
                  index: u,
                  onSelect: o[0] || (o[0] = (r) => a("select", r))
                }, null, 8, ["item", "index"]))), 128))
              ])
            ]),
            _: 1
          })
        ]),
        _: 1
      })) : (L(), je(N(cl), {
        key: 1,
        disabled: e.item.disabled,
        "data-destructive": e.item.destructive ? "" : void 0,
        style: Je({ "--glass-i": e.index ?? 0 }),
        "on-select": () => a("select", e.item.value),
        class: ze([Li, "data-[destructive]:text-red-600 group-data-[glass-tone=dark]/glass:data-[destructive]:text-red-400"])
      }, {
        default: Re(() => [
          da(We(e.item.label), 1)
        ]),
        _: 1
      }, 8, ["disabled", "data-destructive", "style", "on-select"]));
    };
  }
}), Cn = /* @__PURE__ */ Ut({
  __name: "GlassPopupSurface",
  props: {
    popup: {}
  },
  setup(e) {
    const t = e, a = Kt(), s = Kt(), o = Kt();
    return ht(() => [a.value, s.value, o.value, t.popup], ([n, i, u, r], l, c) => {
      n && i && u && c(r.setPanel(n, i, u));
    }, { flush: "post" }), (n, i) => (L(), V(Vt, null, [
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
}), rp = { class: "sr-only" }, Jl = /* @__PURE__ */ Ut({
  __name: "GlassPopupText",
  props: {
    text: {},
    delay: { default: 0 }
  },
  setup(e) {
    return (t, a) => (L(), V("span", null, [
      W("span", rp, We(e.text), 1),
      W("span", {
        "aria-hidden": "true",
        style: Je({ "--glass-at": e.delay + "s" })
      }, [
        (L(!0), V(Vt, null, pa(Array.from(e.text), (s, o) => (L(), V("span", {
          key: o,
          "data-glass-char": "",
          style: Je({ "--glass-c": o })
        }, We(s), 5))), 128))
      ], 4)
    ]));
  }
}), ip = { class: "inline-flex items-center gap-[inherit]" }, lp = {
  "data-glass-list": "",
  class: "flex flex-col"
}, ec = /* @__PURE__ */ Ut({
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
    const a = e, s = t, o = Lr(() => ({
      opening: a.mode === "grow" ? "grow" : a.over ? "morph" : "stretch",
      from: a.from,
      get tempo() {
        return a.tempo;
      }
    }));
    return Gs(yn, o), (n, i) => (L(), je(N(ou), Ta(n.$attrs, {
      items: e.label === void 0 && !n.$slots.anchor && !n.$slots.trigger ? e.items : void 0
    }), {
      default: Re(() => [
        e.label === void 0 && !n.$slots.anchor && !n.$slots.trigger ? Bt(n.$slots, "default", {}, void 0, void 0, 0) : (L(), V(Vt, { key: 1 }, [
          n.$slots.anchor ? Bt(n.$slots, "anchor", { popup: N(o) }, void 0, void 0, 0) : (L(), je(N(ir), {
            key: 1,
            "data-glass-host": "",
            class: ze(["glass-native inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 px-5 whitespace-nowrap text-neutral-900 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0", e.mode === "grow" ? "h-12 text-[15px] font-medium" : "h-10 text-sm font-semibold"])
          }, {
            default: Re(() => [
              Ge(ks, { popup: N(o) }, null, 8, ["popup"]),
              W("span", ip, [
                Bt(n.$slots, "trigger", {}, () => [
                  e.over ? (L(), je(Jl, {
                    key: 0,
                    text: e.label ?? ""
                  }, null, 8, ["text"])) : (L(), V(Vt, { key: 1 }, [
                    da(We(e.label), 1)
                  ], 64))
                ])
              ])
            ]),
            _: 3
          }, 8, ["class"])),
          Ge(N(ul), {
            "data-glass-popup": "",
            "data-glass-skip": "",
            side: e.over === "center" ? "bottom" : e.side,
            align: e.align ?? (e.mode === "grow" ? "start" : "center"),
            "side-offset": e.sideOffset ?? (e.mode === "grow" ? 8 : e.over ? 0 : 12),
            class: ze(["group/glass min-w-44 rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", e.over && e.sideOffset === void 0 ? e.over === "center" ? N(Vl) : N(Yl) : ""])
          }, {
            default: Re(() => [
              Ge(Cn, { popup: N(o) }, null, 8, ["popup"]),
              W("div", lp, [
                Bt(n.$slots, "default", {}, () => [
                  (L(!0), V(Vt, null, pa(e.items, (u, r) => (L(), je(np, {
                    key: u.value,
                    item: u,
                    index: r,
                    onSelect: i[0] || (i[0] = (l) => s("select", l))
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
}), Fv = /* @__PURE__ */ Ut({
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
    return (s, o) => (L(), je(ec, {
      label: e.label,
      items: e.items,
      over: e.over,
      from: e.from,
      tempo: e.tempo,
      mode: "dropdown",
      onSelect: o[0] || (o[0] = (n) => a("select", n))
    }, kn({ _: 2 }, [
      s.$slots.anchor ? {
        name: "anchor",
        fn: Re((n) => [
          Bt(s.$slots, "anchor", pn(mn(n)))
        ]),
        key: "0"
      } : void 0,
      s.$slots.trigger ? {
        name: "trigger",
        fn: Re(() => [
          Bt(s.$slots, "trigger")
        ]),
        key: "1"
      } : void 0,
      s.$slots.default ? {
        name: "default",
        fn: Re(() => [
          Bt(s.$slots, "default")
        ]),
        key: "2"
      } : void 0
    ]), 1032, ["label", "items", "over", "from", "tempo"]));
  }
}), cp = {
  sm: { h: 32, pad: 12, text: "text-[16px] sm:text-[13px]", icon: "[&_svg]:size-3.5" },
  md: { h: 40, pad: 16, text: "text-[16px] sm:text-sm", icon: "[&_svg]:size-4" },
  lg: { h: 48, pad: 18, text: "text-[16px]", icon: "[&_svg]:size-[18px]" }
}, up = 1.25, Fi = {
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
}, dp = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/70 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/70 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
}, $i = "ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", Qn = { x: [0, -2, 2, -2, 2, 0], ms: 200, ease: "cubic-bezier(.42,0,1,1)" }, vr = {
  from: { y: 20, scale: 0.9, blur: 4 },
  spring: { bounce: 0.2, visualDuration: 0.2 },
  hideAfter: 2e3,
  leave: { y: -20, scale: 1.4, blur: 12, ms: 300, ease: "cubic-bezier(0,0,.58,1)" }
};
function hp({ bounce: e, visualDuration: t }) {
  const a = 2 * Math.PI / (t * 1.2), s = Math.min(1, Math.max(0.05, 1 - e)), o = a * Math.sqrt(Math.max(1e-6, 1 - s * s)), n = (l) => Math.exp(-s * a * l) * (Math.cos(o * l) + s * a / o * Math.sin(o * l)), i = Math.log(1e3 * Math.hypot(1, s * a / o)) / (s * a), u = 48, r = Array.from({ length: u + 1 }, (l, c) => (c === u ? 1 : 1 - n(i * c / u)).toFixed(4));
  return { ms: Math.round(i * 1e3), easing: `linear(${r.join(", ")})` };
}
const br = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function xr(e) {
  const t = document.timeline.currentTime;
  return t !== null && (e.startTime = t), e;
}
const fp = /* @__PURE__ */ Ut({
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
      const i = o.value;
      if (!i) return;
      const { from: u, spring: r } = vr, l = hp(r);
      n = br() ? i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: "ease-out" }) : xr(i.animate([
        { opacity: 0, transform: `translateY(${u.y}px) scale(${u.scale})`, filter: `blur(${u.blur}px)` },
        { opacity: 1, transform: "translateY(0px) scale(1)", filter: "blur(0px)" }
      ], { duration: l.ms, easing: l.easing }));
    }), zo(() => n?.cancel()), ht(() => a.leaving, (i, u, r) => {
      const l = o.value;
      if (!i || !l) return;
      const { leave: c } = vr;
      n && n.playState !== "finished" && n.commitStyles(), n?.cancel();
      const h = br() ? l.animate([{ opacity: 0 }], { duration: 150, easing: "ease-out", fill: "forwards" }) : xr(l.animate(
        [{ opacity: 0, transform: `translateY(${c.y}px) scale(${c.scale})`, filter: `blur(${c.blur}px)` }],
        { duration: c.ms, easing: c.ease, fill: "forwards" }
      ));
      h.onfinish = () => s("gone"), r(() => h.cancel());
    }, { flush: "post" }), (i, u) => (L(), V("span", {
      ref_key: "element",
      ref: o,
      class: "[grid-area:1/1] rounded-full bg-[#CE2C3C1F] px-3.5 py-1.5 text-sm leading-5 tracking-[0.02em] whitespace-nowrap text-[#A12D39] backdrop-blur-[3px] dark:bg-[#FF5C6C29] dark:text-[#FFA3AC]"
    }, We(e.content), 513));
  }
}), pp = {
  key: 0,
  class: "flex shrink-0 items-center whitespace-nowrap opacity-60 select-none"
}, mp = {
  key: 1,
  class: "flex shrink-0 items-center whitespace-nowrap opacity-60 select-none"
}, gp = ["aria-label", "aria-hidden", "tabindex"], vp = { class: "relative h-0" }, bp = {
  "aria-hidden": "true",
  class: "pointer-events-none absolute inset-x-0 top-1 z-10 grid justify-items-center"
}, xp = /* @__PURE__ */ Ut({
  inheritAttrs: !1,
  __name: "GlassInput",
  props: /* @__PURE__ */ so({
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
    const t = e, a = fo(e, "modelValue"), s = Ws(), o = Te(() => cp[t.size]), n = Te(() => ({ ...Fi, ...t.optics, dark: { ...Fi.dark, ...t.optics?.dark } })), i = Te(() => t.clearable && a.value !== "" && !t.disabled && !t.readOnly), u = Kt(), r = hu(), l = Kt([]);
    let c = -1 / 0, h = 0;
    function p(y) {
      y && (c = performance.now()), l.value = [
        ...l.value.map((g) => g.leaving ? g : { ...g, leaving: !0 }),
        ...y ? [{ key: ++h, content: y, leaving: !1 }] : []
      ];
    }
    ht(() => t.error, (y) => {
      (!y || performance.now() - c > 150) && p(y);
    }, { flush: "post" });
    const M = Te(() => l.value.find((y) => !y.leaving)?.key);
    ht(M, (y, g, S) => {
      if (!y) return;
      const k = setTimeout(() => {
        l.value = l.value.map((f) => f.key === y ? { ...f, leaving: !0 } : f);
      }, vr.hideAfter);
      S(() => clearTimeout(k));
    });
    function w(y) {
      l.value = l.value.filter((g) => g.key !== y);
    }
    function v(y) {
      r.clear({ reason: "clear-press", event: y }), r.focus();
    }
    return ht([u, () => t.shake], ([y, g], S, k) => {
      const f = y?.querySelector("input");
      if (!y || !f) return;
      let b;
      const T = () => {
        !g || br() || b?.playState === "running" && Number(b.currentTime ?? 0) < 60 || (b?.cancel(), b = xr(y.animate(Qn.x.map((A) => ({ transform: "translateX(" + A + "px)", easing: Qn.ease })), { duration: Qn.ms })));
      };
      let d = f.getAttribute("aria-invalid") === "true";
      const x = new MutationObserver(() => {
        const A = f.getAttribute("aria-invalid") === "true";
        A && !d && T(), d = A;
      });
      x.observe(f, { attributes: !0, attributeFilter: ["aria-invalid"] });
      const E = () => {
        T(), performance.now() - c > 100 && p(t.error || f.validationMessage);
      };
      f.addEventListener("invalid", E), k(() => {
        x.disconnect(), f.removeEventListener("invalid", E), b?.cancel();
      });
    }, { flush: "post" }), (y, g) => (L(), V("div", {
      ref_key: "host",
      ref: u,
      class: "max-w-full"
    }, [
      Ge(N(hl), {
        invalid: !!e.error,
        class: "glass-input-field grid max-w-full grid-cols-1 gap-2"
      }, {
        default: Re(() => [
          e.label ? (L(), je(N(fl), {
            key: 0,
            class: "glass-input-label text-sm font-medium text-neutral-900 dark:text-white"
          }, {
            default: Re(() => [
              da(We(e.label), 1)
            ]),
            _: 1
          })) : Ye("", !0),
          Ge(N(fu), {
            "data-glass-host": "",
            style: Je({ height: o.value.h + "px", paddingInline: o.value.pad + "px" }),
            class: ze(["group/glass relative inline-flex shrink-0 cursor-text items-center gap-2 rounded-full has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-40", [o.value.text, o.value.icon, /(^|\s)!?(w-|max-w-full)/.test(String(N(s).class ?? "")) ? "" : "w-72 max-w-full", N(dp)[e.material], N(s).class]])
          }, {
            default: Re(() => [
              Ge(To, {
                material: e.material,
                tint: e.tint,
                blur: e.blur,
                swell: !1,
                droplet: e.clearable ? i.value ? "apart" : "merged" : "none",
                optics: n.value
              }, null, 8, ["material", "tint", "blur", "droplet", "optics"]),
              y.$slots.start ? (L(), V("span", pp, [
                Bt(y.$slots, "start", {}, void 0, !0)
              ])) : Ye("", !0),
              Ge(N(pu), {
                controller: N(r),
                modelValue: a.value,
                "onUpdate:modelValue": g[0] || (g[0] = (S) => a.value = S),
                placeholder: e.placeholder,
                name: e.name,
                required: e.required,
                type: e.type,
                disabled: e.disabled,
                "read-only": e.readOnly,
                class: ze(["glass-native glass-input-native h-full min-w-0 flex-1 bg-transparent font-medium placeholder:font-normal placeholder:text-current/50 disabled:cursor-not-allowed", e.inputClass])
              }, null, 8, ["controller", "modelValue", "placeholder", "name", "required", "type", "disabled", "read-only", "class"]),
              y.$slots.end ? (L(), V("span", mp, [
                Bt(y.$slots, "end", {}, void 0, !0)
              ])) : Ye("", !0),
              e.clearable ? (L(), V(Vt, { key: 2 }, [
                W("span", {
                  "aria-hidden": "true",
                  class: ze(["-ml-2 shrink-0 transition-[width] duration-300", N($i)]),
                  style: Je({ width: (i.value ? o.value.h * N(up) - o.value.pad / 2 : 0) + "px" })
                }, null, 6),
                W("button", {
                  type: "button",
                  "data-glass-drop": "",
                  "aria-label": e.clearLabel,
                  "aria-hidden": !i.value || void 0,
                  tabindex: i.value ? 0 : -1,
                  onClick: v,
                  style: Je({ width: o.value.h + "px", height: o.value.h + "px" }),
                  class: ze(["glass-native absolute top-1/2 -translate-y-1/2 grid cursor-pointer place-items-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]", [e.material === "clear" ? "-right-px" : "right-0", i.value ? "" : "pointer-events-none"]])
                }, [
                  W("span", {
                    "aria-hidden": "true",
                    class: ze(["grid place-items-center transition-[opacity,scale,filter]", [N($i), i.value ? "scale-100 opacity-70 blur-none delay-150 duration-300" : "scale-[.4] opacity-0 blur-[6px] duration-150 motion-reduce:scale-100 motion-reduce:blur-none"]])
                  }, [...g[1] || (g[1] = [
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
                ], 14, gp)
              ], 64)) : Ye("", !0)
            ]),
            _: 3
          }, 8, ["style", "class"]),
          Ge(N(du), { class: "sr-only" }, {
            default: Re(() => [
              da(We(e.error), 1)
            ]),
            _: 1
          }),
          W("div", vp, [
            W("div", bp, [
              (L(!0), V(Vt, null, pa(l.value, (S) => (L(), je(fp, {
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
}), $v = /* @__PURE__ */ Xo(xp, [["__scopeId", "data-v-93b36702"]]), An = "relative flex h-10 cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 font-medium whitespace-nowrap outline-none select-none data-[disabled]:cursor-not-allowed data-[highlighted]:bg-current/10 [&_svg]:size-4 [&_svg]:shrink-0", tc = "min-w-44 rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", wp = "glass-native inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 text-[15px] font-medium whitespace-nowrap text-neutral-900 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0", yp = "overflow-visible! origin-(--transform-origin) transition-[opacity,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] data-[ending-style]:duration-100 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.97] data-[starting-style]:opacity-0 motion-reduce:transition-none motion-reduce:scale-100! data-[glass-tone=dark]:[&_[data-destructive]]:text-red-400", Pv = ec;
function Ho(e, t, a, s = !1) {
  const o = (n, { attrs: i, slots: u }) => Ba(e, Ta({ class: t, "data-glass-item": s ? "" : void 0 }, i), a ? { ...u, default: (r) => [u.default?.(r), a()] } : u);
  return o.inheritAttrs = !1, o;
}
function ac(e, t) {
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
const Bv = Ut({
  name: "GlassMenuTrigger",
  inheritAttrs: !1,
  props: { asChild: Boolean },
  setup(e, { attrs: t, slots: a }) {
    const s = Ms(yn, null), o = Ms(Fr, null);
    al((i) => {
      e.asChild && s && o && i(o.register(s.value));
    });
    const n = (i) => Ba("span", { class: "inline-flex items-center gap-[inherit]" }, i == null ? [] : [i]);
    return () => {
      if (!e.asChild) {
        const i = /(^|\s)!?px-/.test(ze(t.class));
        return Ba(ir, Ta({ class: [wp, !i && "px-5"], "data-glass-host": "" }, t), {
          default: (u) => [
            s && Ba(ks, { popup: s.value }),
            n(a.default?.(u))
          ]
        });
      }
      return Ba(ir, t, {
        render: ({ props: i, state: u }) => {
          const r = a.default?.({ state: u })?.filter((M) => M.type !== el && !(M.type === Ji && !String(M.children).trim())), l = r?.length === 1 ? r[0] : void 0;
          if (!l) return [];
          if (!s || o) return pc(l, i, !0);
          const c = (M) => [Ba(ks, { popup: s.value }), n(M)], h = Ta({ "data-glass-host": "" }, l.props ?? {}, i);
          if (typeof l.type == "string") return Ba(l.type, h, c(l.children));
          const p = l.children;
          return Ba(l.type, h, {
            ...p,
            default: (...M) => c(p?.default?.(...M))
          });
        }
      });
    };
  }
}), zv = Ut({
  name: "GlassMenuContent",
  inheritAttrs: !1,
  setup(e, { attrs: t, slots: a }) {
    const s = Ms(yn, null);
    return Gs(yn, null), io(Kl), () => Ba(ul, Ta({
      side: "bottom",
      align: "start",
      sideOffset: 8,
      class: ["group/glass", tc, !s && "bg-white/90 backdrop-blur-md dark:bg-neutral-900/90 dark:text-white"],
      "data-glass-popup": s ? "" : void 0,
      "data-glass-skip": ""
    }, t), {
      default: (o) => [
        s && Ba(Cn, { popup: s.value }),
        Ba("div", { "data-glass-list": "", class: "flex flex-col" }, a.default?.(o))
      ]
    });
  }
}), Iv = Ho(
  cl,
  An + " data-[destructive]:text-red-600 group-data-[glass-tone=dark]/glass:data-[destructive]:text-red-400"
), Ov = Ho(
  su,
  An,
  () => Ba(dl, { class: "ml-auto pl-4" }, { default: () => ac("M5 12.5l4.5 4.5L19 7.5") }),
  !0
), Dv = Ho(nu, "flex flex-col"), Nv = Ho(
  ru,
  An,
  () => Ba(dl, { class: "ml-auto pl-4" }, { default: () => Ba("span", { "aria-hidden": !0, class: "block size-2 rounded-full bg-current" }) }),
  !0
), Uv = Ho(iu, "flex flex-col"), Wv = Ho(lu, "px-3.5 pt-2 pb-1 text-xs font-medium opacity-55 select-none"), Gv = Ho(cu, "ml-auto pl-6 text-[13px] font-normal tracking-wide opacity-50"), Xv = Ho(uu, "mx-3.5 my-1 h-px shrink-0 bg-current/15"), Hv = rl, _v = Ho(
  il,
  An + " data-[open]:bg-current/10",
  () => ac("M9 6l6 6-6 6", "ml-auto opacity-50 rtl:-scale-x-100"),
  !0
), Mp = (e, { attrs: t, slots: a }) => Ba(ll, Ta({
  sideOffset: 14,
  alignOffset: -6,
  "data-glass-skip": "",
  class: [tc, yp]
}, t), {
  render: ({ props: s, children: o }) => Ba(Sn, Ta(un, s), { default: () => [Ba(o)] }),
  default: (s) => Ba("div", { class: "flex flex-col" }, [a.default?.(s)])
});
Mp.inheritAttrs = !1;
const kp = (e, { attrs: t, slots: a }) => {
  const s = Ms(Fr, null);
  return Ba(ol, Ta({ type: "button", class: ["glass-native", s?.itemClass.value] }, t), a);
};
kp.inheritAttrs = !1;
const Sp = { class: "inline-flex items-center gap-[inherit]" }, Tp = {
  "data-glass-list": "",
  class: "flex flex-col gap-3"
}, qv = /* @__PURE__ */ Ut({
  __name: "GlassPopover",
  props: /* @__PURE__ */ so({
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
    const t = e, a = fo(e, "modelValue"), s = Lr(() => ({ opening: "morph", from: t.from, tempo: t.tempo }));
    return (o, n) => (L(), je(N(mu), {
      modelValue: a.value,
      "onUpdate:modelValue": n[0] || (n[0] = (i) => a.value = i)
    }, {
      default: Re(() => [
        Ge(N(gu), {
          "data-glass-host": "",
          class: "glass-native inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 px-5 text-[15px] font-medium whitespace-nowrap text-neutral-900 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0"
        }, {
          default: Re(() => [
            Ge(ks, { popup: N(s) }, null, 8, ["popup"]),
            W("span", Sp, [
              Bt(o.$slots, "trigger", {}, () => [
                Ge(Jl, {
                  text: e.trigger ?? e.label
                }, null, 8, ["text"])
              ])
            ])
          ]),
          _: 3
        }),
        Ge(N(vu), {
          "data-glass-popup": "",
          "data-glass-skip": "",
          "aria-label": e.label,
          side: e.over === "center" ? "bottom" : e.side,
          align: e.align,
          "side-offset": e.sideOffset ?? 0,
          class: ze(["group/glass w-72 max-w-[calc(100vw-1rem)] rounded-[26px] p-4 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", e.sideOffset === void 0 ? e.over === "center" ? N(Vl) : N(Yl) : ""])
        }, {
          default: Re(() => [
            Ge(Cn, { popup: N(s) }, null, 8, ["popup"]),
            W("div", Tp, [
              Bt(o.$slots, "default")
            ])
          ]),
          _: 3
        }, 8, ["aria-label", "side", "align", "side-offset", "class"])
      ]),
      _: 3
    }, 8, ["modelValue"]));
  }
}), qo = 48, Ep = 4, Rp = {
  opening: { mass: 1, stiffness: 545, damping: 47 },
  closing: { mass: 1, stiffness: 841, damping: 58 },
  rowMs: 250,
  rowBackMs: 200
}, bo = {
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
}, Pi = "linear-gradient(to right,transparent,#000 14px,#000 calc(100% - 14px),transparent)", Cp = { maskImage: Pi, WebkitMaskImage: Pi }, Ap = `
@keyframes glass-search-in{from{opacity:0;scale:var(--glass-search-from,1.1);filter:blur(4px)}}
[data-glass-arrive]{animation:glass-search-in var(--glass-search-ms,149ms) cubic-bezier(.2,.9,.3,1.12)}
@keyframes glass-search-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-arrive]{animation:glass-search-fade .15s ease-out}}
`, Bi = {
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
}, Lp = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/70 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/70 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
}, Fp = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": !0 }, $p = ["data-state"], Pp = ["aria-label"], Bp = {
  key: 1,
  "aria-hidden": "true",
  class: "pointer-events-none absolute inset-0 flex items-center overflow-hidden font-medium whitespace-pre"
}, zp = { class: "invisible" }, Ip = { class: "rounded-[5px] bg-current/15" }, Op = { class: "truncate font-normal opacity-50" }, Dp = {
  key: 1,
  class: "flex gap-1.5 overflow-x-auto px-3 pt-2.5 [scrollbar-width:none]"
}, Np = ["tabindex", "onClick"], Up = {
  "aria-hidden": "true",
  class: "grid size-7 shrink-0 place-items-center [&_svg]:size-5"
}, Wp = { class: "min-w-0 flex-1" }, Gp = { class: "block truncate text-[15px] leading-5 font-medium" }, Xp = {
  key: 0,
  class: "block truncate text-xs leading-4 opacity-60"
}, Hp = {
  key: 0,
  class: "shrink-0 pr-1 text-xs opacity-50"
}, _p = {
  key: 2,
  "aria-hidden": "true",
  class: "max-h-[min(20rem,60vh)] overflow-hidden p-1.5"
}, qp = ["data-highlighted"], Vp = { class: "grid size-7 shrink-0 place-items-center [&_svg]:size-5" }, Yp = { class: "min-w-0 flex-1" }, Kp = { class: "block truncate text-[15px] leading-5 font-medium" }, jp = {
  key: 0,
  class: "block truncate text-xs leading-4 opacity-60"
}, Zp = {
  key: 0,
  class: "shrink-0 pr-1 text-xs opacity-50"
}, Qp = ["aria-label", "title", "aria-hidden", "tabindex", "onClick"], zi = "flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl px-2.5 py-1.5 outline-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 data-[highlighted]:bg-current/10 data-[pending]:opacity-60", Ii = "glass-native inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-current/10 pr-2.5 pl-2 text-[13px] font-medium whitespace-nowrap outline-none select-none hover:bg-current/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] [&_svg]:size-3.5 [&_svg]:shrink-0", Jp = /* @__PURE__ */ Ut({
  __name: "GlassSearch",
  props: /* @__PURE__ */ so({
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
  emits: /* @__PURE__ */ so(["select", "layerChange", "queryChange"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const a = (pe) => pe.normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i").toLowerCase();
    function s(pe, $) {
      if (!$) return 1;
      const ce = a(pe.label);
      return ce.startsWith($) ? 5 : ce.split(/[\s\-_./]+/).some((He) => He.startsWith($)) ? 4 : ce.includes($) ? 3 : pe.keywords?.some((He) => a(He).includes($)) ? 2 : 0;
    }
    const o = e, n = t, i = fo(e, "modelValue"), { gap: u, bodyMin: r, meltMs: l } = bo, c = Rr(() => o.tempo), h = Te(() => c() === "quick" ? Rp : bo), p = Te(() => ({ ...Bi, ...o.optics, dark: { ...Bi.dark, ...o.optics?.dark } })), M = bu(), w = Nt(o.defaultLayer), v = Te(() => o.layers ?? [{ value: "components", label: "组件", items: o.items }]), y = Te(() => v.value.find((pe) => pe.value === w.value) ?? null), g = Te(() => i.value !== "" || y.value !== null);
    let S = 0;
    ht([i, w], () => {
      S++;
    }, { flush: "sync" }), zo(() => {
      S++;
    });
    function k(pe) {
      w.value = pe, n("layerChange", pe), M.focus();
    }
    function f(pe) {
      i.value = pe, n("queryChange", pe);
    }
    const b = Kt({}), T = Nt(0);
    ht([i, w, g, v], ([pe, $, ce, He], pt, U) => {
      if (!ce) {
        b.value = {};
        return;
      }
      const Ve = He.filter((ct) => ct.search && (!$ || ct.value === $));
      if (!Ve.length) return;
      const yt = new AbortController();
      T.value = Ve.length;
      for (const ct of Ve)
        Promise.resolve().then(() => ct.search(pe, yt.signal)).then((ra) => {
          yt.signal.aborted || (b.value = { ...b.value, [ct.value]: ra });
        }, () => {
        }).finally(() => {
          yt.signal.aborted || T.value--;
        });
      U(() => {
        yt.abort(), T.value = 0;
      });
    });
    const d = Te(() => {
      if (!g.value) return { rows: [], answered: /* @__PURE__ */ new Set() };
      const pe = a(i.value.trim()), $ = /* @__PURE__ */ new Set(), ce = [];
      for (const He of v.value) {
        if (y.value && He !== y.value) continue;
        const pt = (He.items ?? []).map((Ve) => ({ item: Ve, score: s(Ve, pe) })), U = (b.value[He.value] ?? []).map((Ve) => ({ item: Ve, score: Math.max(1, s(Ve, pe)) }));
        for (const { item: Ve, score: yt } of [...pt, ...U]) {
          const ct = He.value + ":" + Ve.value;
          yt <= 0 || $.has(ct) || ($.add(ct), ce.push({ key: ct, item: Ve, layer: He, score: yt }));
        }
      }
      return { rows: ce.sort((He, pt) => pt.score - He.score).slice(0, Math.max(1, o.limit)), answered: new Set(ce.map((He) => He.layer)) };
    }), x = Te(() => d.value.rows), E = Te(() => y.value ? [] : v.value.filter((pe) => d.value.answered.has(pe))), A = Te(() => x.value[0]), I = Te(() => {
      const pe = i.value, $ = A.value?.item.label;
      return $ && pe && pe.length < 32 && $.length > pe.length && a($.slice(0, pe.length)) === a(pe) ? $.slice(pe.length) : "";
    }), F = Te(() => T.value > 0), D = Te(() => g.value && (x.value.length > 0 || !F.value)), Y = Nt(!1), oe = Kt({ rows: x.value, chips: E.value, root: !y.value });
    ht([D, x, E, y], ([pe, $, ce, He], [pt]) => {
      pe && (oe.value = { rows: $, chips: ce, root: !He }), pe !== pt && (Y.value = !pe);
    }, { flush: "sync" });
    const _ = Kt(), Q = Kt(), se = Kt(), q = Nt(0), B = Nt(0);
    ht([se, _], ([pe, $], ce, He) => {
      if (!pe || !$) return;
      const pt = new ResizeObserver(() => {
        q.value = pe.offsetHeight, B.value = $.offsetWidth;
      });
      pt.observe(pe), pt.observe($), He(() => pt.disconnect());
    }, { flush: "post" });
    const ge = Nt(!1), fe = Nt(!1), ne = Nt(!1), ve = Te(() => {
      const pe = Math.min(Ep, Math.floor((B.value - r) / (qo + u)));
      return v.value.length > 1 && pe > 1 ? v.value.slice(0, pe) : [];
    }), ft = Te(() => (ge.value || fe.value) && !g.value && ve.value.length > 0);
    ht([ft, () => o.layersAfter], ([pe, $], ce, He) => {
      if (!pe) {
        ne.value = !1;
        return;
      }
      const pt = setTimeout(() => {
        ne.value = !0;
      }, Math.max(0, $));
      He(() => clearTimeout(pt));
    });
    const Ee = Te(() => ft.value && ne.value), Ie = Te(() => ve.value.length * (qo + u)), Xe = `(var(--glass-drop-out, 1) - ${bo.iconFrom}) / ${Math.max(0.01, bo.iconTo - bo.iconFrom)}`, et = Nt(!1);
    ht(Ee, (pe, $, ce) => {
      if (et.value = !pe, pe) return;
      const He = setTimeout(() => {
        et.value = !1;
      }, l);
      ce(() => clearTimeout(He));
    }, { flush: "sync" });
    const st = { x: qo, v: 0 }, Gt = Te(() => qo + (D.value && !et.value ? q.value : 0));
    ht([_, Q, Gt, D, h], ([pe, $, ce, He, pt], U, Ve) => {
      if (!pe || !$) return;
      const yt = () => {
        st.x = ce, st.v = 0, pe.style.height = $.style.height = ce + "px", pe.dispatchEvent(new Event("glass-measure")), He || (Y.value = !1);
      };
      if (matchMedia("(prefers-reduced-motion: reduce)").matches || He && Math.abs(st.v) <= 0.5 && st.x > qo + 0.5) return yt();
      const ct = (ot) => {
        const { mass: dt, stiffness: Wt, damping: Rt } = He ? pt.opening : pt.closing, vt = Math.max(0.05, dt), jt = Math.max(1, Wt), ua = xt(st, ce, { omega: Math.sqrt(jt / vt), zeta: Math.max(0.05, Rt) / (2 * Math.sqrt(jt * vt)) }, Math.min(ot, 1 / 30));
        return $.style.height = pe.style.height, pe.style.height = Math.max(qo * 0.85, st.x).toFixed(2) + "px", pe.dispatchEvent(new Event("glass-measure")), ua || yt(), ua;
      }, ra = So();
      if (ra) {
        Ve(ra.drive(ct));
        return;
      }
      let oa = 0, Et = 0;
      const nt = (ot) => {
        const dt = Et ? (ot - Et) / 1e3 : 0.016666666666666666;
        Et = ot, ct(dt) && (oa = requestAnimationFrame(nt));
      };
      oa = requestAnimationFrame(nt), Ve(() => cancelAnimationFrame(oa));
    }, { flush: "post" });
    const Me = Kt(), at = Kt(), Ce = Nt(0);
    ht([Me, at], ([pe, $], ce, He) => {
      if (!pe || !$) return;
      const pt = () => {
        Ce.value = $.offsetWidth > pe.clientWidth + 0.5 ? $.offsetWidth : 0;
      }, U = new ResizeObserver(pt);
      U.observe(pe), U.observe($), He(() => U.disconnect());
    }, { flush: "post" }), io(() => {
      if (document.getElementById("liquid-glass-search")) return;
      const pe = document.createElement("style");
      pe.id = "liquid-glass-search", pe.textContent = Ap, document.head.append(pe);
    });
    function qe(pe) {
      const $ = pe.currentTarget, ce = $.selectionStart === i.value.length && $.selectionEnd === i.value.length;
      I.value && A.value && (pe.key === "Tab" && !pe.shiftKey || pe.key === "ArrowRight" && ce) ? (pe.preventDefault(), f(A.value.item.label)) : pe.key === "Backspace" && !i.value && y.value ? (pe.preventDefault(), k(null)) : pe.key === "Escape" && (i.value || y.value) && (pe.preventDefault(), i.value ? f("") : k(null));
    }
    function Ct(pe) {
      pe.target instanceof Element && pe.target.closest('button, input, [role="option"]') || (pe.preventDefault(), M.focus());
    }
    function tt(pe) {
      const $ = x.value.find((pt) => pt.key === pe);
      if (!$) return;
      const ce = ++S, He = o.onAction?.($.item, $.layer);
      return Promise.resolve(He).then(async () => {
        n("select", $.item.value), await Mr(), ce === S && f("");
      }, () => {
      }), He;
    }
    return (pe, $) => (L(), je(N(xu), {
      controller: N(M),
      query: i.value,
      filter: !1,
      status: F.value ? "loading" : "idle",
      "on-action": tt,
      onQueryChange: f,
      onFocusin: $[1] || ($[1] = (ce) => ge.value = !0),
      onFocusout: $[2] || ($[2] = (ce) => !ce.currentTarget.contains(ce.relatedTarget) && (ge.value = !1)),
      onPointerenter: $[3] || ($[3] = (ce) => ce.pointerType === "mouse" && (fe.value = !0)),
      onPointerleave: $[4] || ($[4] = (ce) => fe.value = !1),
      "data-glass-arrive": e.arrive ? "" : void 0,
      "data-glass-search-expanded": D.value || Y.value ? "" : void 0,
      style: Je(e.arrive ? { "--glass-search-from": N(bo).arriveScale, "--glass-search-ms": N(bo).arriveMs + "ms" } : void 0),
      class: ze(["relative h-12 w-80 max-w-full", D.value || Y.value ? "z-20" : ""])
    }, {
      default: Re(() => [
        W("div", {
          ref_key: "host",
          ref: _,
          "data-glass-host": "",
          "data-state": D.value ? "open" : "closed",
          onPointerdown: Ct,
          class: ze(["group/glass absolute inset-x-0 top-0 h-12 cursor-text rounded-[24px] text-[16px]", N(Lp)[e.material]])
        }, [
          Ge(To, {
            material: e.material,
            tint: e.tint,
            blur: e.blur,
            swell: !1,
            droplet: Ee.value ? "apart" : "merged",
            "rest-height": N(qo),
            optics: p.value
          }, null, 8, ["material", "tint", "blur", "droplet", "rest-height", "optics"]),
          W("div", {
            ref_key: "clip",
            ref: Q,
            class: "absolute inset-x-0 top-0 h-12 overflow-hidden rounded-[inherit]"
          }, [
            W("div", {
              class: "flex h-12 items-center gap-2.5 pl-4 transition-[padding] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",
              style: Je({ paddingRight: (Ee.value ? Ie.value + 8 : 14) + "px", transitionDuration: (Ee.value ? h.value.rowMs : h.value.rowBackMs) + "ms" })
            }, [
              (L(), V("svg", Ta(N(Fp), {
                class: ["size-[18px] shrink-0", ge.value ? "search-icon-focused" : "opacity-60"]
              }), [...$[5] || ($[5] = [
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
                class: ze(Ii),
                onClick: $[0] || ($[0] = (ce) => k(null))
              }, [
                y.value.icon ? (L(), je(Ya(y.value.icon), { key: 0 })) : Ye("", !0),
                da(We(y.value.label), 1)
              ], 8, Pp)) : Ye("", !0),
              W("div", {
                ref_key: "room2",
                ref: Me,
                class: "relative h-full min-w-0 flex-1"
              }, [
                Ge(N(wu), {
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
                  style: Je(Ce.value && !i.value ? N(Cp) : void 0)
                }, [
                  W("span", {
                    ref_key: "sizer",
                    ref: at,
                    class: "invisible absolute"
                  }, We(e.placeholder), 513),
                  i.value ? Ye("", !0) : (L(), V(Vt, { key: 0 }, [
                    Ce.value ? (L(), V("span", {
                      key: 0,
                      "data-glass-marquee": "",
                      class: "flex w-max",
                      style: Je({ "--glass-marquee-duration": ((Ce.value + N(bo).flowGap) / Math.max(1, N(bo).flowSpeed)).toFixed(2) + "s" })
                    }, [
                      (L(), V(Vt, null, pa(2, (ce) => W("span", {
                        key: ce,
                        style: Je({ paddingRight: N(bo).flowGap + "px" })
                      }, We(e.placeholder), 5)), 64))
                    ], 4)) : (L(), V(Vt, { key: 1 }, [
                      da(We(e.placeholder), 1)
                    ], 64))
                  ], 64))
                ], 4)) : Ye("", !0),
                I.value ? (L(), V("span", Bp, [
                  W("span", zp, We(i.value), 1),
                  W("span", Ip, We(I.value), 1),
                  W("span", Op, " — " + We(A.value?.layer.label), 1)
                ])) : Ye("", !0)
              ], 512),
              D.value && A.value && !et.value && (A.value.item.icon || A.value.layer.icon) ? (L(), V("span", {
                key: A.value.key,
                "aria-hidden": "true",
                class: "grid size-6 shrink-0 place-items-center [&_svg]:size-5"
              }, [
                (L(), je(Ya(A.value.item.icon ?? A.value.layer.icon)))
              ])) : Ye("", !0)
            ], 4),
            W("div", {
              ref_key: "body",
              ref: se
            }, [
              D.value || Y.value ? (L(), V("div", {
                key: 0,
                "aria-hidden": "true",
                class: ze(["mx-4 h-px bg-current/10 transition-opacity duration-200 ease-out motion-reduce:transition-none", D.value ? "opacity-100" : "opacity-0"])
              }, null, 2)) : Ye("", !0),
              (D.value || Y.value) && oe.value.chips.length > 1 ? (L(), V("div", Dp, [
                (L(!0), V(Vt, null, pa(oe.value.chips, (ce) => (L(), V("button", {
                  key: ce.value,
                  type: "button",
                  "data-glass-pick": "",
                  "aria-pressed": "false",
                  tabindex: D.value ? 0 : -1,
                  class: ze(Ii),
                  onClick: (He) => k(ce.value)
                }, [
                  ce.icon ? (L(), je(Ya(ce.icon), { key: 0 })) : Ye("", !0),
                  da(We(ce.label), 1)
                ], 8, Np))), 128))
              ])) : Ye("", !0),
              Ge(N(yu), {
                class: ze(["max-h-[min(20rem,60vh)] overflow-y-auto overscroll-contain outline-none", D.value && x.value.length ? "p-1.5" : ""])
              }, {
                default: Re(() => [
                  (L(!0), V(Vt, null, pa(D.value ? x.value : [], (ce) => (L(), je(N(Mu), {
                    key: ce.key,
                    value: ce.key,
                    label: ce.item.label,
                    disabled: ce.item.disabled,
                    "data-glass-item": "",
                    class: ze(zi)
                  }, {
                    default: Re(() => [
                      W("span", Up, [
                        (L(), je(Ya(ce.item.icon ?? ce.layer.icon)))
                      ]),
                      W("span", Wp, [
                        W("span", Gp, We(ce.item.label), 1),
                        ce.item.description ? (L(), V("span", Xp, We(ce.item.description), 1)) : Ye("", !0)
                      ]),
                      oe.value.root ? (L(), V("span", Hp, We(ce.layer.label), 1)) : Ye("", !0)
                    ]),
                    _: 2
                  }, 1032, ["value", "label", "disabled"]))), 128))
                ]),
                _: 1
              }, 8, ["class"]),
              Y.value && oe.value.rows.length ? (L(), V("div", _p, [
                (L(!0), V(Vt, null, pa(oe.value.rows, (ce, He) => (L(), V("div", {
                  key: ce.key,
                  "data-highlighted": He === 0 ? "" : void 0,
                  class: ze(zi)
                }, [
                  W("span", Vp, [
                    (L(), je(Ya(ce.item.icon ?? ce.layer.icon)))
                  ]),
                  W("span", Yp, [
                    W("span", Kp, We(ce.item.label), 1),
                    ce.item.description ? (L(), V("span", jp, We(ce.item.description), 1)) : Ye("", !0)
                  ]),
                  oe.value.root ? (L(), V("span", Zp, We(ce.layer.label), 1)) : Ye("", !0)
                ], 8, qp))), 128))
              ])) : Ye("", !0),
              D.value && !F.value && !x.value.length ? (L(), je(N(ku), {
                key: 3,
                class: "px-4 py-6 text-center text-sm opacity-60"
              }, {
                default: Re(() => [
                  da(We(e.empty), 1)
                ]),
                _: 1
              })) : Ye("", !0)
            ], 512)
          ], 512),
          (L(!0), V(Vt, null, pa(ve.value, (ce, He) => (L(), V("button", {
            key: ce.value,
            type: "button",
            "data-glass-drop": "",
            "aria-label": ce.label,
            title: ce.label,
            "aria-pressed": "false",
            "aria-hidden": !Ee.value || void 0,
            tabindex: Ee.value ? 0 : -1,
            onClick: (pt) => k(ce.value),
            style: Je({ right: (ve.value.length - 1 - He) * (N(qo) + N(u)) + "px", translate: "var(--glass-drop-x, 0px) 0", scale: "var(--glass-drop-size, 1)" }),
            class: ze(["glass-native absolute top-0 grid size-12 cursor-pointer place-items-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] [&_svg]:size-5", Ee.value ? "" : "pointer-events-none [[data-glass-host]:not([data-glass-ready])_&]:opacity-0"])
          }, [
            $[6] || ($[6] = W("span", {
              "aria-hidden": "true",
              "data-glass-fallback": "",
              class: "absolute inset-0 -z-10 rounded-full border border-black/10 bg-white/70 backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/70"
            }, null, -1)),
            W("span", {
              "aria-hidden": "true",
              class: "grid place-items-center",
              style: Je({ opacity: "clamp(0, " + Xe + ", 1)", scale: "calc(" + N(bo).iconScale + " + " + (1 - N(bo).iconScale) + " * clamp(0, " + Xe + ", 1))", filter: "blur(calc((1 - clamp(0, " + Xe + ", 1)) * " + N(bo).iconBlur + "px))" })
            }, [
              ce.icon ? (L(), je(Ya(ce.icon), { key: 0 })) : (L(), V(Vt, { key: 1 }, [
                da(We(ce.label.slice(0, 1)), 1)
              ], 64))
            ], 4)
          ], 14, Qp))), 128))
        ], 42, $p)
      ]),
      _: 1
    }, 8, ["controller", "query", "status", "data-glass-arrive", "data-glass-search-expanded", "style", "class"]));
  }
}), Vv = /* @__PURE__ */ Xo(Jp, [["__scopeId", "data-v-1e6820f2"]]), em = {
  key: 0,
  "aria-hidden": "true",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  class: "size-4 shrink-0"
}, Yv = /* @__PURE__ */ Ut({
  __name: "GlassSelect",
  props: /* @__PURE__ */ so({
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
    const t = e, a = fo(e, "modelValue"), s = Lr(() => ({
      matchWidth: !t.compact,
      get tempo() {
        return t.tempo;
      }
    }));
    return (o, n) => (L(), je(N(Su), {
      value: a.value,
      items: e.compact ? e.options : void 0,
      placeholder: e.placeholder,
      disabled: e.disabled,
      name: e.name,
      required: e.required,
      onValueChange: n[0] || (n[0] = (i) => a.value = typeof i == "string" ? i : null)
    }, {
      default: Re(() => [
        W("div", {
          class: ze(["flex max-w-full flex-col", e.compact ? "items-start" : "w-64 gap-2"])
        }, [
          Ge(N(Tu), {
            class: ze(e.compact ? "sr-only" : "text-sm font-medium text-neutral-900 dark:text-white")
          }, {
            default: Re(() => [
              da(We(e.label), 1)
            ]),
            _: 1
          }, 8, ["class"]),
          Ge(N(Eu), {
            "data-glass-host": "",
            class: ze(["glass-native relative flex h-12 cursor-pointer items-center rounded-full border border-black/10 bg-white/60 text-[15px] font-medium text-neutral-900 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", e.compact ? "justify-center gap-1.5 px-3" : "w-full justify-between pr-4 pl-5"])
          }, {
            default: Re(() => [
              Ge(ks, { popup: N(s) }, null, 8, ["popup"]),
              Ge(N(Ru), {
                class: ze({ "sr-only": o.$slots.trigger })
              }, null, 8, ["class"]),
              Bt(o.$slots, "trigger", {}, () => [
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
        Ge(N(Cu), {
          "data-glass-popup": "",
          "data-glass-skip": "",
          "side-offset": 12,
          class: ze(["rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", { "min-w-36": e.compact }])
        }, {
          default: Re(() => [
            Ge(Cn, { popup: N(s) }, null, 8, ["popup"]),
            Ge(N(Au), { class: "max-h-72 overflow-y-auto rounded-[18px] outline-none" }, {
              default: Re(() => [
                (L(!0), V(Vt, null, pa(e.options, (i, u) => (L(), je(N(Lu), {
                  key: i.value,
                  value: i.value,
                  disabled: i.disabled,
                  style: Je({ "--glass-i": u }),
                  class: "relative flex h-10 cursor-pointer items-center justify-between gap-2 rounded-2xl px-3.5 font-medium outline-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 data-[highlighted]:bg-black/8 data-[selected]:font-semibold dark:data-[highlighted]:bg-white/12"
                }, {
                  default: Re(() => [
                    W("span", null, We(i.label), 1),
                    e.compact && a.value === i.value ? (L(), V("svg", em, [...n[2] || (n[2] = [
                      W("path", { d: "m5 12 4 4L19 6" }, null, -1)
                    ])])) : Ye("", !0)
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
}), tm = ["data-glass-frozen"], am = {
  "data-glass-host": "",
  "data-glass-viewport": "",
  class: "glass-sheet-surface",
  "aria-hidden": "true"
}, om = {
  key: 1,
  class: "glass-sheet-handle",
  "aria-hidden": "true"
}, sm = {
  class: "glass-sheet-heading",
  "data-drawer-no-drag": ""
}, nm = {
  class: "glass-sheet-body",
  "data-drawer-no-drag": ""
}, rm = {
  key: 2,
  class: "glass-sheet-footer",
  "data-drawer-no-drag": ""
}, Kv = /* @__PURE__ */ Ut({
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
    const a = e, s = t, o = Te(() => {
      const v = [...new Set(a.snapPoints.filter((y) => y > 0 && y <= 1))];
      return v.length ? v.sort((y, g) => y - g) : [0.6];
    }), n = Te(() => a.snap === void 0 ? void 0 : o.value.includes(a.snap) ? a.snap : o.value[0]), i = Rr(() => a.tempo), u = Te(() => {
      const v = a.speed !== void 0 && Number.isFinite(a.speed) ? Math.min(3, Math.max(0.5, a.speed)) : i() === "quick" ? 2 : 1;
      return { response: Fu.ios.response / v };
    }), r = $u();
    function l() {
      a.modelValue && n.value !== void 0 && r.getSnapPoint() !== n.value && r.setSnapPoint(n.value);
    }
    ht([n, () => a.modelValue], l, { flush: "post" });
    function c(v) {
      a.modelValue && (M.value = void 0), !(typeof v != "number" || v === n.value) && (s("update:snap", v), Mr(l));
    }
    const h = Te(() => ({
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
    })), p = Kt(), M = Kt();
    ht(() => a.modelValue, (v) => {
      if (v) {
        const y = n.value ?? r.getSnapPoint(), g = typeof y == "number" && o.value.includes(y) ? y : o.value[0];
        M.value = g / o.value[o.value.length - 1] * 100 + "%";
      } else p.value && (M.value = getComputedStyle(p.value).height);
    }, { immediate: !0 });
    function w(v) {
      v && a.modelValue && (M.value = void 0), s("openChangeComplete", v);
    }
    return ht([() => a.tint, () => a.blur, () => a.optics], () => {
      if (a.modelValue)
        for (const v of p.value?.querySelectorAll("[data-glass-host]:not([data-glass-viewport])") ?? [])
          v.dispatchEvent(new Event("glass-refresh"));
    }, { flush: "post" }), ht(p, (v, y, g) => {
      if (!v?.parentElement) return;
      const S = v.parentElement, k = () => {
        a.modelValue && S.hasAttribute("data-dragging") && (M.value = void 0), (a.modelValue || a.live) && jo(v);
      }, f = new MutationObserver(k);
      f.observe(S, { attributes: !0, attributeFilter: ["style", "data-open", "data-dragging", "data-snap-point"] }), k(), g(() => f.disconnect());
    }, { flush: "post" }), (v, y) => (L(), je(N(Pu), {
      "model-value": e.modelValue,
      modal: e.modelValue,
      driver: "pointer",
      "snap-points": o.value,
      controller: N(r),
      "default-snap-point": n.value,
      dismissible: e.dismissible,
      physics: u.value,
      "onUpdate:modelValue": y[0] || (y[0] = (g) => s("update:modelValue", g)),
      "onUpdate:snapPoint": c,
      onOpenChangeComplete: w
    }, {
      default: Re(() => [
        v.$slots.background ? (L(), je(N(Bu), {
          key: 0,
          class: "glass-sheet-background"
        }, {
          default: Re(() => [
            Bt(v.$slots, "background")
          ]),
          _: 3
        })) : Ye("", !0),
        Ge(N(zu), {
          "data-glass-skip": "",
          class: "glass-sheet-backdrop",
          style: Je({ "--sheet-dim": Math.max(0, Math.min(1, e.dim)) })
        }, null, 8, ["style"]),
        Ge(N(Iu), Ta(v.$attrs, {
          class: "glass-sheet",
          "data-glass-skip": "",
          "data-drawer-no-drag": e.draggable ? void 0 : "",
          style: { height: o.value[o.value.length - 1] * 100 + "%", "--sheet-tint": Math.max(0, Math.min(1, e.tint)), "--sheet-blur": Math.max(0, e.blur) + "px" }
        }), {
          default: Re(() => [
            W("div", {
              ref_key: "frame",
              ref: p,
              class: "glass-sheet-frame",
              "data-glass-snapshot-root": "isolated",
              "data-glass-frozen": !e.modelValue && !e.live,
              style: Je({ height: M.value })
            }, [
              W("div", am, [
                Ge(To, {
                  backdrop: "body",
                  swell: !1,
                  pull: !1,
                  tint: e.tint,
                  blur: e.blur,
                  live: e.live,
                  optics: h.value
                }, null, 8, ["tint", "blur", "live", "optics"])
              ]),
              o.value.length > 1 ? (L(), je(N(Ou), {
                key: 0,
                class: "glass-sheet-handle",
                "aria-label": e.handleLabel
              }, null, 8, ["aria-label"])) : e.draggable ? (L(), V("div", om)) : Ye("", !0),
              W("div", sm, [
                W("div", null, [
                  Ge(N(Du), { class: "glass-sheet-title" }, {
                    default: Re(() => [
                      da(We(e.title), 1)
                    ]),
                    _: 1
                  }),
                  e.description ? (L(), je(N(Nu), {
                    key: 0,
                    class: "glass-sheet-description"
                  }, {
                    default: Re(() => [
                      da(We(e.description), 1)
                    ]),
                    _: 1
                  })) : Ye("", !0)
                ]),
                e.showClose ? (L(), je(N(Uu), {
                  key: 0,
                  class: "glass-sheet-close",
                  "aria-label": e.closeLabel
                }, {
                  default: Re(() => [...y[1] || (y[1] = [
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
                }, 8, ["aria-label"])) : Ye("", !0)
              ]),
              W("div", nm, [
                Bt(v.$slots, "default")
              ]),
              v.$slots.footer ? (L(), V("div", rm, [
                Bt(v.$slots, "footer")
              ])) : Ye("", !0)
            ], 12, tm)
          ]),
          _: 3
        }, 16, ["data-drawer-no-drag", "style"])
      ]),
      _: 3
    }, 8, ["model-value", "modal", "snap-points", "controller", "default-snap-point", "dismissible", "physics"]));
  }
}), im = {
  key: 0,
  class: "flex items-center justify-between px-1 text-[13px] font-medium"
}, lm = {
  key: 1,
  class: "text-neutral-500 tabular-nums"
}, cm = {
  key: 0,
  "aria-hidden": "true",
  class: "pointer-events-none absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 rounded-full bg-neutral-600"
}, Oi = 32, um = 22, jv = /* @__PURE__ */ Ut({
  __name: "GlassSlider",
  props: /* @__PURE__ */ so({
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
    pressSpeed: { default: Jo.omega },
    pressBounce: { default: 1 - Jo.zeta }
  }, {
    modelValue: { required: !0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = { w: 245, h: 120 }, a = { w: 132, h: 68 }, s = a.h / t.h, o = { x: 80, top: 80, bottom: 220 }, n = { sm: 8, md: 12, lg: 18, xl: 26 }, i = { useGrouping: !1, maximumFractionDigits: 20 }, u = e, r = fo(e, "modelValue"), l = Te(() => r.value === 0 ? 0 : r.value), c = Nt(0), h = Te(() => {
      const { size: d, min: x, max: E, lensScale: A, refraction: I, dispersion: F, rimIntensity: D, magnification: Y } = u, oe = c.value, _ = n[d] / Oi, Q = Math.max(oe / _, 1), se = a.h * _ + 8, q = E > x ? Zo((r.value - x) / (E - x)) : 0, B = Math.min(1, Math.max(s, A)) || 1, ge = { ..._s, refraction: I, dispersion: F, rimIntensity: D, magnification: Y }, fe = B === 1 ? ge : Tn(ge, B), ne = B === 1 ? t : { w: t.w * B, h: t.h * B };
      return { areaW: oe, unit: _, areaH: se, length: Q, fraction: q, scale: B, optics: fe, held: ne };
    }), p = { value: { x: h.value.fraction, v: 0 }, press: { x: 0, v: 0 }, stretch: 0, pressed: !1 };
    let M = null;
    function w() {
      const { length: d, scale: x, optics: E, held: A } = h.value, I = En(p.press.x, a, A, u.restFrost, E), F = Zo(p.press.x), D = I.hx * (1 - 0.44 * F);
      return { lens: I, x: Math.min(d - D, Math.max(D, p.value.x * d - um * x * F)) };
    }
    const { canvasRef: v, ready: y, invalidate: g } = Rn(() => {
      const { areaW: d, unit: x } = h.value;
      return {
        width: d + o.x * 2 * x,
        height: (o.top + o.bottom) * x,
        unit: x,
        cursorLight: !0,
        step(E, A) {
          const { length: I, fraction: F } = h.value, { motionSmoothing: D, motionStretch: Y, pressBounce: oe, pressSpeed: _ } = u, Q = p, se = Q.pressed ? 1 : 0;
          if (A)
            return Q.value = { x: F, v: 0 }, Q.press = { x: se, v: 0 }, Q.stretch = 0, !1;
          const q = Po(Q.value, F, Math.max(D, 0.01), 1, E), B = Q.value.v * I, ge = Math.max(-0.04, Math.min(0.04, B * 3e-5 * Y));
          Q.stretch += (ge - Q.stretch) * Math.min(1, E * 18);
          const fe = Math.min(1, Math.max(0.05, 1 - oe)), ne = Po(Q.press, se, Math.max(_, 0.01), fe, E);
          return q || ne || Math.abs(Q.stretch) > 1e-4;
        },
        draw(E, A, I) {
          const { unit: F, length: D, areaW: Y } = h.value, { color: oe } = u, _ = p;
          Zl(E, {
            x: o.x * F,
            y: o.top * F,
            length: Y,
            height: Oi * F,
            fillEnd: (o.x + _.value.x * D) * F,
            track: I.track,
            accent: oe ?? I.accent
          });
          const { lens: Q, x: se } = w();
          return {
            ...Q,
            x: o.x + se,
            y: o.top,
            stretchX: 1 + Math.abs(_.stretch),
            stretchY: 1 - Math.abs(_.stretch) * 0.45,
            shiftX: _.stretch * -60,
            // The resting thumb is a white pill in both themes; it turns to glass only while held.
            frostCenter: "#ffffff",
            frostEdge: "#e9ebef"
          };
        }
      };
    });
    ht(v, (d, x, E) => {
      const A = d?.parentElement;
      if (!A) return;
      const I = () => {
        c.value = A.offsetWidth;
      };
      I();
      const F = new ResizeObserver(I);
      F.observe(A), E(() => F.disconnect());
    }, { flush: "post" });
    const S = (d) => {
      const { min: x, max: E, step: A } = u, I = x + Zo(d) * (E - x);
      r.value = Hu(I, { min: x, max: E, step: A }).value, g();
    }, k = (d) => d.clientX - d.currentTarget.getBoundingClientRect().left, f = (d) => {
      if (u.disabled || d.button !== 0 || M) return;
      const { areaW: x, fraction: E, unit: A } = h.value;
      d.currentTarget.setPointerCapture(d.pointerId), p.pressed = !0, g();
      const F = k(d), { lens: D, x: Y } = w();
      let oe = E;
      Math.abs(F / A - Y) > D.hx + 8 && (oe = F / x, S(oe)), M = { id: d.pointerId, startX: F, startFraction: oe, before: r.value, moved: !1 }, d.preventDefault();
    }, b = (d) => {
      const x = M;
      if (!x || d.pointerId !== x.id) return;
      const { areaW: E } = h.value, A = k(d) - x.startX;
      Math.abs(A) > 3 && (x.moved = !0), S(x.startFraction + A / E);
    }, T = (d) => {
      const x = M;
      x && d.pointerId !== x.id || (x && d.type === "pointercancel" && !x.moved && (r.value = x.before), M = null, p.pressed = !1, g());
    };
    return (d, x) => (L(), je(N(hl), {
      "data-theme": e.theme,
      class: "flex w-full max-w-md flex-col gap-2"
    }, {
      default: Re(() => [
        e.label || e.showValue ? (L(), V("div", im, [
          Ge(N(fl), { class: "text-neutral-900 dark:text-white" }, {
            default: Re(() => [
              da(We(e.label), 1)
            ]),
            _: 1
          }),
          e.showValue && e.rollValue ? (L(), je(N0, {
            key: 0,
            value: l.value,
            follow: "",
            format: i,
            class: "text-neutral-500"
          }, null, 8, ["value"])) : e.showValue ? (L(), V("span", lm, We(l.value), 1)) : Ye("", !0)
        ])) : Ye("", !0),
        Ge(N(Wu), {
          value: r.value,
          min: e.min,
          max: e.max,
          step: e.step,
          "large-step": (e.max - e.min) / 10,
          name: e.name,
          disabled: e.disabled,
          class: "flex items-center gap-4 text-neutral-500",
          onValueChange: x[0] || (x[0] = (E) => r.value = Number(E))
        }, {
          default: Re(() => [
            Bt(d.$slots, "start-icon"),
            Ge(N(Gu), {
              onPointerdown: f,
              onPointermove: b,
              onPointerup: T,
              onPointercancel: T,
              class: "relative flex-1 cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full select-none active:cursor-grabbing has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-[#3291FF]",
              style: Je({ height: h.value.areaH + "px" })
            }, {
              default: Re(() => [
                N(y) ? Ye("", !0) : (L(), V("span", cm, [
                  W("span", {
                    class: "absolute inset-y-0 left-0 rounded-full bg-[#3291FF]",
                    style: Je({ width: h.value.fraction * 100 + "%" })
                  }, null, 4),
                  W("span", {
                    class: "absolute top-1/2 h-5 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-sm",
                    style: Je({ left: h.value.fraction * 100 + "%" })
                  }, null, 4)
                ])),
                W("canvas", {
                  ref_key: "canvasRef",
                  ref: v,
                  "aria-hidden": "true",
                  class: "pointer-events-none absolute",
                  style: Je({
                    left: -80 * h.value.unit + "px",
                    top: h.value.areaH / 2 - o.top * h.value.unit + "px",
                    width: h.value.areaW + o.x * 2 * h.value.unit + "px",
                    height: (o.top + o.bottom) * h.value.unit + "px"
                  })
                }, null, 4),
                Ge(N(Xu), { class: "pointer-events-none size-px" })
              ]),
              _: 1
            }, 8, ["style"]),
            Bt(d.$slots, "end-icon")
          ]),
          _: 3
        }, 8, ["value", "min", "max", "step", "large-step", "name", "disabled"])
      ]),
      _: 3
    }, 8, ["data-theme"]));
  }
}), dm = ["tabindex", "aria-label", "aria-valuenow", "aria-valuetext", "aria-busy", "aria-disabled", "data-state", "data-disabled"], hm = {
  "aria-hidden": "true",
  "data-glass-slide": "track",
  class: "absolute inset-y-0 right-0 left-0"
}, fm = {
  "data-glass-slide": "status",
  class: "absolute top-0 right-full flex h-full items-center pr-3 text-neutral-900 opacity-0 dark:text-white"
}, pm = ["data-glass-in"], mm = {
  key: 0,
  class: "relative"
}, gm = { class: "motion-safe:text-neutral-400 dark:motion-safe:text-neutral-500" }, vm = { class: "absolute inset-0 [transform:translateX(75%)]" }, bm = {
  "data-glass-slide": "glyph",
  class: "flex"
}, xm = ["d"], wm = ["stroke-width"], ym = ["d"], Mm = {
  role: "status",
  class: "sr-only"
}, Jn = 80, Di = 0.12, km = 0.2, Sm = 0.12, Tm = 0.2, Em = 0.74, Rm = 0.043, Cm = 1.35, Am = 0.8, Lm = 0.78, er = 16, Fm = 0.75, $m = 1.15, Pm = 0.2, Bm = 0.6, zm = "transition-[filter] duration-200 [[data-glass-traveling]_&]:[filter:drop-shadow(0_0_5px_rgb(255_255_255/0.35))]", Im = 0.8, Om = 6, an = "inset(8px 0 round 999px)", Dm = 0.9, Nm = 4200, Um = 0.6, Ni = 0.25, Ui = 4, Wm = 0.75, Gm = 0.09, Wi = 0.12, Xm = 29, Hm = 18.7, _m = 0.99, Gi = "absolute flex items-center justify-center overflow-hidden px-2", Xi = "absolute inset-0 flex items-center justify-center opacity-0", Zv = /* @__PURE__ */ Ut({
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
    const a = { speed: 0.6, from: 0.5, window: 80 }, s = Jn * 1.35 / 120, o = { omega: 17, zeta: 0.8 }, n = { omega: 24, zeta: 0.32 }, i = { seconds: 2, spread: 2, reach: 75 }, u = (q) => {
      const B = `linear-gradient(90deg,#0000,#000,#0000) center / ${2 * i.spread * q}px 100% no-repeat`;
      return { mask: B, WebkitMask: B };
    }, r = { omega: 18, zeta: 1 }, l = { omega: 40, zeta: 1 }, c = { omega: 20, zeta: 1 }, h = { omega: 30, zeta: 1 }, p = { omega: 13.4, zeta: 1 }, M = { omega: 22, zeta: 0.75 }, w = {
      sm: { host: "h-10 text-[13px] [&_svg]:size-4", thumb: "size-8", fill: "h-12 w-8", label: "left-10", copy: "left-9 h-10" },
      md: { host: "h-12 text-sm [&_svg]:size-[18px]", thumb: "size-10", fill: "h-14 w-10", label: "left-12", copy: "left-11 h-12" },
      lg: { host: "h-14 text-[15px] [&_svg]:size-5", thumb: "size-12", fill: "h-16 w-12", label: "left-14", copy: "left-[52px] h-14" },
      xl: { host: "h-24 text-[20px] [&_svg]:size-8", thumb: "size-[88px]", fill: "h-[104px] w-[88px]", label: "left-24", copy: "left-[92px] h-24" }
    }, v = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" }, y = [9.5, 5.5, 16, 12, 9.5, 18.5], g = [4.5, 12.75, 10.5, 18.75, 19.5, 5.25], S = (q) => {
      const B = y.map((ge, fe) => +Pe(ge, g[fe], q).toFixed(2));
      return `M${B[0]} ${B[1]}L${B[2]} ${B[3]}L${B[4]} ${B[5]}`;
    }, k = e, f = Kt(), b = Kt(), T = Nt("idle"), d = Nt(!1), x = Nt(!1), E = Nt("");
    let A = null, I = !0;
    const F = Te(() => w[k.size]), D = Te(() => d.value ? k.errorLabel ?? k.label : k.label), Y = Te(() => k.shimmer && !d.value && !k.disabled), oe = Te(() => T.value === "pending" ? k.pendingLabel ?? "" : T.value === "success" ? k.successLabel ?? k.confirmedLabel ?? "已确认" : "");
    function _(q) {
      T.value = "idle", d.value = q, A?.unlock();
    }
    async function Q() {
      x.value = !0, d.value = !1, T.value = "pending";
      try {
        await k.onConfirm?.(), I && (T.value = "success");
      } catch (q) {
        I && _(!0), k.onConfirmError?.(q);
      }
    }
    const se = () => ({
      run: Q,
      threshold: k.threshold,
      hint: k.hint,
      disabled: k.disabled,
      state: T.value,
      fill: k.fill,
      mirror: k.mirror,
      shimmers: Y.value
    });
    return io(Hs), zo(() => {
      I = !1;
    }), ht([T, Y, () => k.disabled], () => A?.wake(), { flush: "post" }), ht(oe, (q) => {
      q && (E.value = q);
    }, { flush: "sync" }), ht([T, () => k.resetAfter], ([q, B], ge, fe) => {
      if (q !== "success" || !B) return;
      const ne = setTimeout(() => _(!1), B);
      fe(() => clearTimeout(ne));
    }), t({ reset: () => {
      T.value !== "pending" && _(!1);
    } }), ht([f, b], ([q, B], ge, fe) => {
      const ne = B?.getContext("2d");
      if (!q || !B || !ne) return;
      const ve = (P) => q.querySelector(`[data-glass-slide="${P}"]`), ft = ve("track"), Ee = ve("bed"), Ie = ve("label"), Xe = ve("fill"), et = ve("copy"), st = ve("status"), Gt = ve("thumb"), Me = ve("disc"), at = ve("done"), Ce = ve("mark"), qe = ve("glyph"), Ct = ve("spinner"), tt = ve("check");
      if (!ft || !Ee || !Ie || !Xe || !et || !st || !Gt || !Me || !at || !Ce || !Ct || !tt) return;
      const pe = Ce.querySelector('[data-glass-slide="ink"]'), $ = tt.querySelector("path");
      let ce = So();
      const He = window.matchMedia("(prefers-reduced-motion: reduce)");
      let pt = 0, U = 0, Ve = 0, yt = 0, ct = 1, ra = [1, 1, 1], oa = [0.2, 0.57, 1], Et = [1, 1, 1], nt = "none", ot = se().state !== "idle", dt = ot, Wt = !1, Rt = 0, vt = 0, jt = -1, ua = [], ha = 0, rt = 0, kt = !1, ut = !1, le = "";
      const J = { x: 0, v: 0 }, ee = { x: 0, v: 0 };
      let ie = 1, we = 1, Ne = 0;
      const Ke = { x: 0, v: 0 };
      let Ue = 8, $t = 8, Yt = !1, Aa = "", ba = !1, xa = !1;
      const wa = { x: 0, v: 0 }, Ea = { x: ot ? 1 : 0, v: 0 }, fa = { x: 0, v: 0 }, Ga = { x: 0, v: 0 }, La = { x: 0, v: 0 }, _a = { x: 0, v: 0 }, za = { x: 0, v: 0 }, Ka = { x: 0, v: 0 };
      let lo = se().state === "success", X = "", re = !1, ae = !1, De = [];
      const Oe = () => {
        const P = ve("band"), H = P?.firstElementChild, te = !!P && !!H && se().shimmers && me.visible && !re && !He.matches;
        if (te === ae || (ae = te, De.forEach((de) => de.cancel()), De = [], !te || !P || !H)) return;
        const xe = `translateX(${i.reach}%)`, ue = "translateX(-75%)", j = { duration: i.seconds * 1e3, iterations: 1 / 0 };
        De = [P.animate({ transform: [ue, xe] }, j), H.animate({ transform: [xe, ue] }, j)];
      };
      let Se = null, Ae = null, it = "";
      const At = () => {
        it = "";
      }, ke = (P, H) => {
        const te = ae ? ve("band") : null, xe = te?.firstElementChild;
        if (!te || !xe) return;
        const ue = xe.getBoundingClientRect(), j = te.getBoundingClientRect(), de = Math.ceil(ue.width), Le = Math.ceil(ue.height), Be = (Se ??= document.createElement("canvas")).getContext("2d"), wt = (Ae ??= document.createElement("canvas")).getContext("2d");
        if (!Be || !wt || !de || !Le) return;
        const mt = Math.min(2, window.devicePixelRatio || 1);
        Se.width = Math.ceil(de * mt), Se.height = Math.ceil(Le * mt);
        const bt = getComputedStyle(xe), Ze = `${de}|${Le}|${mt}|${xe.textContent}|${bt.color}|${bt.font}|${bt.letterSpacing}|${bt.textTransform}|${bt.direction}|${document.documentElement.lang}`;
        Ze !== it && (it = Ze, Ae.width = Se.width, Ae.height = Se.height, wt.setTransform(mt, 0, 0, mt, 0, 0), Bo(wt, xe, { origin: ue })), Be.drawImage(Ae, 0, 0), Be.setTransform(mt, 0, 0, mt, 0, 0);
        const It = j.left + j.width / 2 - ue.left, Qe = i.spread * (xe.textContent ?? "").length, na = Be.createLinearGradient(It - Qe, 0, It + Qe, 0);
        if (na.addColorStop(0, "rgba(0,0,0,0)"), na.addColorStop(0.5, "#000"), na.addColorStop(1, "rgba(0,0,0,0)"), Be.globalCompositeOperation = "destination-in", Be.fillStyle = na, Be.fillRect(0, 0, de, Le), P.save(), Aa !== "hidden") {
          const Xt = Xe.getBoundingClientRect().right - H.left;
          P.beginPath(), P.rect(Xt, -1e4, 2e4, 2e4), P.clip();
        }
        P.globalAlpha = Number(Ie.style.opacity || 1), P.drawImage(Se, ue.left - H.left, ue.top - H.top, de, Le), P.restore();
      }, St = () => {
        if (pt = q.offsetWidth, U = q.offsetHeight, Ve = Gt.offsetWidth, yt = (U - Ve) / 2, ct = Math.max(1, pt - U), Ue = Math.max(0, -Ee.offsetTop), $t = Math.max(0, yt - Xe.offsetTop), q.style.setProperty("--glass-slide-ink", getComputedStyle(Xe).color), et.style.width = `${pt - U}px`, dt && nt === "none" && (J.x = ee.x = ct), ce) {
          const P = ce.resolveColor(getComputedStyle(Me).backgroundColor);
          ra = [P[0], P[1], P[2]];
          const H = ce.resolveColor(getComputedStyle(at).backgroundColor);
          oa = [H[0], H[1], H[2]];
          const te = ce.resolveColor(Qo(q.parentElement));
          Et = [te[0], te[1], te[2]];
        }
      }, Lt = () => {
        const P = Z(J.x / ct), H = Z(Ea.x), te = H * ct, xe = Ve / 2, ue = nt === "drag" ? 0 : Math.max(0, -J.x), j = Math.min(Pm, $m * ue / Ve), de = Math.max(J.x, -(yt + xe * j));
        Ne = de;
        const Le = Math.min(0, Ne + xe * j), Be = Math.max(0, ee.x - te - Le), wt = Math.max(0, Ne - te - Le), mt = wt - Be, bt = 12 * P, Ze = Z(Math.abs(J.v) / (22 * Ve)), It = Math.min(er, Fm * Math.min(yt, Math.max(0, -de))), Qe = Math.min(er, Lm * Math.max(0, de - ct));
        ie = (1 + km * Ze) * (1 - j) * (1 + Wi * za.x), we = (1 - Sm * Ze) * (1 + Bm * j) * (1 + Wi * Ka.x), Me.style.scale = Math.abs(ie - 1) > 4e-3 || Math.abs(we - 1) > 4e-3 ? `${ie.toFixed(3)} ${we.toFixed(3)}` : "";
        const na = String(+((1 - 0.7 * P) * (1 - gt(0, 1 / 3, H))).toFixed(3)), Xt = Math.max(0, Ke.x) * Rm * U * (1 + Am * Ze), ya = Cm * Ve / 2;
        Gt.style.translate = `${Ne.toFixed(2)}px`, ft.style.left = `${(te - It).toFixed(2)}px`, ft.style.right = `${(-Qe).toFixed(2)}px`, Xe.style.translate = `${(te + Le).toFixed(2)}px`, Xe.style.width = `${(Math.max(Be, wt) + Ve).toFixed(2)}px`;
        const Fa = Xt * Im;
        if (mt > 0.5 || Fa > 0.02) {
          const Ht = Be + xe, Da = wt + xe, ga = (Va) => Fa * Math.exp(-(((Va - Da) / ya) ** 2)), Xa = Math.max(1, Math.round((Ht - xe) / 6));
          let _t = "", Pt = "";
          for (let Va = 0; Va <= Xa; Va++) {
            const Za = xe + (Ht - xe) * Va / Xa, Eo = ga(Za);
            _t += `L${Za.toFixed(1)} ${($t - Eo).toFixed(2)}`, Pt = `L${Za.toFixed(1)} ${($t + Ve + Eo).toFixed(2)}${Pt}`;
          }
          let Ja = Ht, Na = "", no = "";
          if (mt > 0.5) {
            const Va = Math.min(Tm * mt, Em * xe), Za = (Ht + mt / 2).toFixed(1), Eo = ($t + Va).toFixed(2), es = ($t + Ve - Va).toFixed(2);
            Na = `C${Za} ${Eo} ${Za} ${Eo} ${Da.toFixed(1)} ${($t - ga(Da)).toFixed(2)}`, no = `C${Za} ${es} ${Za} ${es} ${Ht.toFixed(1)} ${($t + Ve + ga(Ht)).toFixed(2)}`, Ja = Da;
          }
          const qa = ga(xe), co = ga(Ja), Co = (Va) => `A${xe} ${(xe + Va).toFixed(2)} 0 0 1 `;
          Xe.style.clipPath = `path('M${xe} ${($t - qa).toFixed(2)}${_t}${Na}${Co(co)}${Ja.toFixed(1)} ${($t + Ve + co).toFixed(2)}${no}${Pt}${Co(qa)}${xe} ${($t - qa).toFixed(2)}Z')`, Yt = !0;
        } else Yt && (Xe.style.clipPath = an, Yt = !1);
        const Ot = Math.max(Be, wt) - 0.5, ia = se().fill ? Pe(ut ? Z(wa.x) : 0, 1, Z(Ot / Om)) : 0, aa = ia < 0.01 ? "hidden" : ia > 0.99 ? "" : String(+ia.toFixed(3));
        aa !== Aa && (Aa = aa, Xe.style.visibility = aa === "hidden" ? "hidden" : "", Xe.style.opacity = aa === "hidden" ? "" : aa);
        const ma = pt - te + It + Qe;
        if (Xt > 0.02 && ma - U > 1) {
          const Ht = U / 2, Da = yt + Ne + Ve / 2 - te + It, ga = (qa) => Xt * Math.exp(-(((qa - Da) / ya) ** 2)), Xa = Math.max(2, Math.round((ma - U) / 6));
          let _t = "", Pt = "";
          for (let qa = 0; qa <= Xa; qa++) {
            const co = Ht + (ma - U) * qa / Xa, Co = ga(co);
            _t += `L${co.toFixed(1)} ${(Ue - Co).toFixed(2)}`, Pt = `L${co.toFixed(1)} ${(Ue + U + Co).toFixed(2)}${Pt}`;
          }
          const Ja = ga(Ht), Na = ga(ma - Ht), no = (qa) => `A${Ht} ${(Ht + qa).toFixed(2)} 0 0 1 `;
          Ee.style.clipPath = `path('M${Ht} ${(Ue - Ja).toFixed(2)}${_t}${no(Na)}${(ma - Ht).toFixed(1)} ${(Ue + U + Na).toFixed(2)}${Pt}${no(Ja)}${Ht} ${(Ue - Ja).toFixed(2)}Z')`, xa = !0;
        } else xa && (Ee.style.clipPath = an, xa = !1);
        Ie.style.translate = `${bt.toFixed(2)}px`, Ie.style.opacity = na, re = +na < 0.01, et.style.translate = `${(bt - te - Le).toFixed(2)}px`, et.style.opacity = na, st.style.opacity = String(+gt(0.5, 1, H).toFixed(3));
        const Zt = +Z(fa.x).toFixed(3), Dt = +Z(Ga.x).toFixed(3), Ma = +Z(La.x).toFixed(3), Mt = +Z(_a.x).toFixed(3), Oa = `${Zt} ${Dt} ${Ma} ${Mt} ${ut}`;
        if (Oa !== X) {
          if (X = Oa, at.style.opacity = ut ? "0" : String(+Math.sqrt(Dt).toFixed(3)), Ee.style.opacity = Dt > 0 ? String(+(1 - Dt).toFixed(3)) : "", Me.style.opacity = Dt > 0 && !ut ? String(+(1 - Dt).toFixed(3)) : "", Ce.style.opacity = String(+((1 - Zt) * (1 - Mt)).toFixed(3)), Ct.style.opacity = String(Zt), tt.style.opacity = String(+((1 - Zt) * Mt).toFixed(3)), pe && $) {
            const Ht = S(Ma);
            pe.setAttribute("d", Ht), $.setAttribute("d", Ht);
          } else if (qe) {
            const Ht = Mt > 0 && Mt < 1;
            qe.style.scale = Ht ? String(+Pe(1, Ni, Mt).toFixed(3)) : "", qe.style.filter = Ht ? `blur(${+(Ui * Mt).toFixed(2)}px)` : "", tt.style.scale = Ht ? String(+Pe(Ni, 1, Mt).toFixed(3)) : "", tt.style.filter = Ht ? `blur(${+(Ui * (1 - Mt)).toFixed(2)}px)` : "";
          }
        }
        const la = String(Math.round(P * 100));
        la !== le && q.setAttribute("aria-valuenow", le = la);
      }, Qt = () => {
        ut && (ut = !1, wa.x = wa.v = 0, delete q.dataset.glassMoving, delete q.dataset.glassTraveling, me.dirty = !0);
      }, sa = () => {
        ut || !ce || !me.visible || He.matches || (St(), ut = !0);
      }, lt = () => {
        ot = !0, nt = "none", q.style.cursor = "";
      };
      let Tt = null, he = !1;
      const $e = (P, H) => (Tt = he && ut ? q.getBoundingClientRect() : null, he = _e(P, H), he), _e = (P, H) => {
        let te = ot ? ct : 0;
        nt === "drag" ? te = Rt < 0 ? yt * Rt / (Ve / 2 - Rt) : Math.min(Rt, ct) : nt === "keys" ? te = rt * ct : nt === "hold" && (ha = H ? 1 : Math.min(1, ha + P / Dm), te = ha * ct, ha >= 1 && lt());
        let xe = !1;
        if (H)
          J.x = ee.x = te, J.v = ee.v = Ke.x = Ke.v = 0, Qt();
        else {
          const Qe = nt === "drag" || nt === "hold";
          nt !== "none" && (ba = !1);
          const na = xt(J, te, Qe ? va.drag : ba ? M : va.slide, P);
          na || (ba = !1);
          const Xt = ut && (Qe || Math.abs(J.x - te) > Ve * 0.06), ya = ut && xt(wa, Xt ? 1 : 0, va.press, P);
          if (ut) {
            const ia = ot && nt === "none" && !se().fill && wa.x > 0.5;
            !Xt && !ia ? delete q.dataset.glassTraveling : "glassMoving" in q.dataset && (q.dataset.glassTraveling = "");
          }
          const Fa = xt(ee, J.x, o, P), Ot = xt(Ke, Qe ? 1 : 0, n, P);
          xe = na || ya || Fa || Ot;
        }
        ot && !dt && !Wt && Math.abs(J.x - ct) <= Ve * 0.06 && (dt = !0, kt = !0, se().run());
        const ue = dt ? 1 : 0;
        let j = !1;
        H ? (Ea.x = ue, Ea.v = 0) : j = xt(Ea, ue, p, P);
        let de = !1;
        Wt && Ea.x <= Gm && (Wt = ot = !1, de = ba = !0);
        const Le = se().state, Be = Le === "success" && nt === "none" && Ea.x > _m;
        Be && !lo && !H && (za.v += Xm, Ka.v += Hm, ce?.light(me, { on: Me, press: !0, brief: !0 })), lo = Be;
        const wt = Le === "pending" && Ea.x > Um ? 1 : 0, mt = Be || Le !== "success" && Ga.x > 0.5 && Ea.x > Wm ? 1 : 0, bt = Be ? 1 : 0;
        let Ze = !1;
        if (H)
          fa.x = wt, Ga.x = _a.x = mt, La.x = bt, za.x = Ka.x = 0, fa.v = Ga.v = La.v = _a.v = za.v = Ka.v = 0;
        else {
          const Qe = xt(fa, wt, wt ? r : l, P), na = xt(Ga, mt, l, P), Xt = xt(La, bt, c, P), ya = xt(_a, mt, pe ? l : h, P), Fa = xt(za, 0, va.hoverX, P), Ot = xt(Ka, 0, va.hoverY, P);
          Ze = Qe || na || Xt || ya || Fa || Ot;
        }
        Lt(), Oe();
        const It = ae && ut && wa.x > 0.05;
        return xe || j || Ze || de || It || nt === "hold" && !H;
      };
      let Ft = 0, zt = 0;
      const be = (P) => {
        Ft = 0;
        const H = zt ? Math.min((P - zt) / 1e3, 1 / 30) : 1 / 60;
        zt = P, $e(H, He.matches) ? Ft = requestAnimationFrame(be) : zt = 0;
      }, Fe = () => {
        ce ? ce.wake() : Ft || (Ft = requestAnimationFrame(be));
      }, me = {
        canvas: B,
        ctx: ne,
        dirty: !1,
        visible: !1,
        step: $e,
        lens: (P) => {
          if (!ut || !ce) return null;
          P && (St(), At());
          const H = Z(wa.x, -0.12, 1.15), te = Z(wa.x), xe = 1 - te, ue = se().state !== "idle" ? 72 : 0, j = Math.round(Ve * 0.75 + 12) + er + ue, de = Math.round(Ve * 0.3 + 6) + ue, Le = Math.round(Ve * 1.1 + 8) + ue, Be = !P && Tt || q.getBoundingClientRect();
          Tt = null;
          const wt = yt + Ne + Ve / 2, mt = ce;
          return {
            left: -j,
            top: -de,
            width: pt + 2 * j,
            height: U + de + Le,
            unit: Ve / Jn,
            cx: j + wt,
            cy: de + U / 2,
            hx: Ve / 2 * (1 + Di * H) * ie,
            hy: Ve / 2 * (1 + Di * H) * we,
            radius: 999,
            bodyX: 0,
            bevel: Pe(Jn * 0.42, 62 * s, te),
            shadow: 0.12 * Pe(0.55, 1, te),
            shadowSoftness: 34 * s * Pe(0.6, 1, te),
            shadowOffset: 22 * s * Pe(0.5, 1, te),
            strength: 1,
            color: Vo(ra, oa, Z(Ga.x)),
            surface: Et,
            edgeClear: 0,
            refraction: {
              // What lies beneath the thumb: the track, the label and the fill.
              paint: (bt) => {
                bt.translate(j, de), Bo(bt, q, {
                  origin: Be,
                  skip: (Ze) => Ze === B || Ze === Gt || Ze.dataset.glassSlide === "band",
                  onStale: () => {
                    me.dirty = !0, mt.wake();
                  }
                }), ke(bt, Be);
              },
              refract: Pe(6, 37, te) * s * Pe(0.06, 1, te),
              magnify: 0.12 * te,
              dispersion: 0.12 * te,
              blurCenter: Pe(0.35, 4, xe),
              blurEdge: Pe(2.2, 4, xe),
              frost: xe,
              // The track is painted whole on every frame the thumb moves, and the thumb reads only
              // what lies around it: only that part is uploaded.
              part: !0
            },
            cursorLight: !0,
            pointerLight: !0,
            // With `mirror`, what the thumb's rim mirrors while it is held (clear): the page around the track.
            reflection: se().mirror ? {
              height: Ve,
              paint: (bt, Ze) => {
                Xs(bt, document.body, { left: Be.left - j, top: Be.top - de, width: pt + 2 * j, height: U + de + Le }, Ze, {
                  skip: (It) => It === B || It === Gt || It.hasAttribute("data-glass-skip"),
                  onStale: () => {
                    me.dirty = !0, mt.wake();
                  }
                });
              }
            } : void 0,
            screenX: Be.left + wt,
            screenY: Be.top + U / 2
          };
        },
        // The flat disc hides only once the lens has drawn its first frame. The icon takes the
        // fill's text colour only while the glass is clear, never on the frosted glass at rest.
        drawn: () => {
          !ut || "glassMoving" in q.dataset || (q.dataset.glassMoving = "", (nt !== "none" || wa.x > 0.05) && (q.dataset.glassTraveling = ""));
        },
        // The GPU context is gone: the plain disc takes over, on our own loop.
        lost: () => {
          ce = null, Qt(), Fe();
        }
      }, Ra = () => !ot && !se().disabled && se().state === "idle", Wa = (P) => P.clientX - q.getBoundingClientRect().left, Ia = (P) => {
        if (nt !== "drag" || P.pointerId !== jt) return;
        Rt = Wa(P) - vt;
        const H = P.timeStamp;
        for (ua.push({ x: Rt, t: H }); ua.length > 2 && H - ua[0].t > a.window; ) ua.shift();
        Rt >= ct && lt(), Fe();
      }, Jt = (P) => {
        if (nt !== "drag" || P.pointerId !== jt) return;
        jt = -1, q.style.cursor = "";
        const H = Z(Rt, 0, ct) / ct, te = ua[0], xe = te && P.timeStamp - te.t > 0 && P.timeStamp - te.t <= a.window * 2 ? (Rt - te.x) / (P.timeStamp - te.t) : 0;
        ua = [], P.type === "pointerup" && (H >= se().threshold || H >= a.from && xe >= a.speed) ? lt() : nt = "none", Fe();
      }, m = (P) => {
        if (P.button !== 0 || nt === "drag" || !Ra()) return;
        const H = Wa(P), te = yt + J.x;
        if (!(H < te - 10 || H > te + Ve + 10)) {
          kt = !0, nt = "drag", jt = P.pointerId, vt = H - J.x, Rt = J.x, ua = [{ x: J.x, t: P.timeStamp }];
          try {
            q.setPointerCapture(P.pointerId);
          } catch {
          }
          q.style.cursor = "grabbing", sa(), Fe();
        }
      }, R = (P) => {
        if (!Ra()) return;
        const H = P.key, te = H === "ArrowRight" || H === "ArrowUp" ? 0.1 : H === "ArrowLeft" || H === "ArrowDown" ? -0.1 : H === "PageUp" ? 0.25 : H === "PageDown" ? -0.25 : 0, xe = H === " " || H === "Enter";
        !te && !xe && H !== "Home" && H !== "End" || (P.preventDefault(), !(nt === "drag" || xe && P.repeat) && (kt = !0, xe ? (nt = "hold", ha = Z(J.x / ct)) : (rt = H === "Home" ? 0 : H === "End" ? 1 : Z((nt === "keys" ? rt : 0) + te), nt = "keys", rt >= 0.999 ? lt() : rt <= 1e-3 && (nt = "none")), sa(), Fe()));
      }, z = () => {
        nt !== "hold" && nt !== "keys" || (nt = "none", Fe());
      }, G = (P) => {
        nt === "hold" && (P.key === " " || P.key === "Enter") && z();
      };
      A = {
        unlock: () => {
          ot && (dt = !1, Wt = !0, nt = "none", Fe());
        },
        wake: () => {
          k.disabled && !dt && !Wt && (jt !== -1 && q.hasPointerCapture(jt) && q.releasePointerCapture(jt), jt = -1, ua = [], q.style.cursor = "", nt = "none", ot = !1), Oe(), Fe();
        }
      }, q.addEventListener("pointerdown", m), q.addEventListener("pointermove", Ia), q.addEventListener("pointerup", Jt), q.addEventListener("pointercancel", Jt), q.addEventListener("keydown", R), q.addEventListener("keyup", G), q.addEventListener("blur", z);
      const K = new IntersectionObserver(([P]) => {
        me.visible = P.isIntersecting, me.visible && (sa(), me.dirty = !0, Fe()), Oe();
      });
      K.observe(q);
      const O = new ResizeObserver(() => {
        St(), Lt(), ut && (me.dirty = !0), Fe();
      });
      O.observe(q), document.fonts?.addEventListener("loadingdone", At);
      const C = setInterval(() => {
        kt || !se().hint || !Ra() || nt !== "none" || !me.visible || He.matches || document.hidden || (J.v = 8 * Ve, Fe());
      }, Nm);
      St(), Lt(), ce?.add(me), fe(() => {
        ce?.remove(me), cancelAnimationFrame(Ft), clearInterval(C), De.forEach((P) => P.cancel()), ne.clearRect(0, 0, B.width, B.height), K.disconnect(), O.disconnect(), document.fonts?.removeEventListener("loadingdone", At), q.removeEventListener("pointerdown", m), q.removeEventListener("pointermove", Ia), q.removeEventListener("pointerup", Jt), q.removeEventListener("pointercancel", Jt), q.removeEventListener("keydown", R), q.removeEventListener("keyup", G), q.removeEventListener("blur", z), q.style.cursor = "", delete q.dataset.glassMoving, delete q.dataset.glassTraveling, q.style.removeProperty("--glass-slide-ink"), A = null;
      });
    }, { flush: "post" }), (q, B) => (L(), V("div", {
      ref_key: "rootRef",
      ref: f,
      role: "slider",
      tabindex: e.disabled ? -1 : 0,
      "aria-label": e.label,
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": T.value === "idle" ? 0 : 100,
      "aria-valuetext": oe.value || void 0,
      "aria-busy": T.value === "pending",
      "aria-disabled": e.disabled || T.value !== "idle" || void 0,
      "data-glass-host": "",
      "data-state": T.value,
      "data-disabled": e.disabled ? "" : void 0,
      class: ze(["relative isolate block w-full cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full font-medium whitespace-nowrap text-neutral-600 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 aria-disabled:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-300", F.value.host])
    }, [
      W("canvas", {
        ref_key: "canvasRef",
        ref: b,
        "aria-hidden": "true",
        style: { position: "absolute", "z-index": "30", "max-width": "none", "pointer-events": "none", width: "0", height: "0" }
      }, null, 512),
      W("span", hm, [
        W("span", {
          "data-glass-slide": "bed",
          class: "absolute inset-x-0 -inset-y-2 rounded-full bg-black/[0.06] dark:bg-white/[0.1]",
          style: Je({ clipPath: an })
        }, null, 4),
        W("span", {
          "data-glass-slide": "done",
          class: ze(["absolute inset-0 rounded-full opacity-0", e.fillClassName])
        }, null, 2),
        W("span", fm, [
          (L(), V("span", {
            key: E.value,
            "data-glass-in": x.value ? "" : void 0
          }, We(E.value), 9, pm))
        ])
      ]),
      W("span", {
        "aria-hidden": "true",
        "data-glass-slide": "label",
        class: ze(["inset-y-0 right-0", [Gi, F.value.label, d.value ? "text-red-600 dark:text-red-400" : ""]])
      }, [
        Y.value ? (L(), V("span", mm, [
          W("span", gm, We(D.value), 1),
          W("span", {
            "data-glass-slide": "band",
            class: "absolute inset-0 [transform:translateX(-75%)] text-black motion-reduce:hidden dark:text-white",
            style: Je(u(D.value.length))
          }, [
            W("span", vm, We(D.value), 1)
          ], 4)
        ])) : (L(), V(Vt, { key: 1 }, [
          da(We(D.value), 1)
        ], 64))
      ], 2),
      W("span", {
        "aria-hidden": "true",
        "data-glass-slide": "fill",
        class: ze(["absolute -top-1 left-1 overflow-hidden rounded-full", [F.value.fill, e.fillClassName]]),
        style: Je({ clipPath: an })
      }, [
        W("span", {
          "data-glass-slide": "copy",
          class: ze(["top-1", [Gi, F.value.copy]])
        }, We(D.value), 3)
      ], 6),
      W("span", {
        "aria-hidden": "true",
        "data-glass-slide": "thumb",
        class: ze(["absolute top-1 left-1 z-40 flex items-center justify-center text-neutral-900 transition-colors duration-150 [&_svg]:shrink-0", [F.value.thumb, e.fill ? "[[data-glass-traveling]_&]:text-[color:var(--glass-slide-ink)]" : "dark:[[data-glass-traveling]_&]:text-white"]])
      }, [
        B[1] || (B[1] = W("span", {
          "data-glass-slide": "disc",
          class: "absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.14),0_3px_8px_rgb(0_0_0/0.12)] [[data-glass-moving]_&]:opacity-0"
        }, null, -1)),
        W("span", {
          "data-glass-slide": "mark",
          class: ze(["relative flex", e.mirror ? zm : ""])
        }, [
          W("span", bm, [
            Bt(q.$slots, "icon", {}, () => [
              (L(), V("svg", Ta(v, { "stroke-width": "2.25" }), [
                W("path", {
                  "data-glass-slide": "ink",
                  d: S(0)
                }, null, 8, xm)
              ], 16))
            ])
          ])
        ], 2),
        W("span", {
          "data-glass-slide": "spinner",
          class: ze(Xi)
        }, [
          (L(), V("svg", Ta(v, {
            "stroke-width": "2.5",
            "data-glass-spin": ""
          }), [...B[0] || (B[0] = [
            W("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" }, null, -1)
          ])], 16))
        ]),
        W("span", {
          "data-glass-slide": "check",
          class: ze([Xi, "text-[color:var(--glass-slide-ink)]"])
        }, [
          (L(), V("svg", Ta(v, {
            "stroke-width": q.$slots.icon ? 2.5 : 2.25
          }), [
            W("path", {
              d: S(1)
            }, null, 8, ym)
          ], 16, wm))
        ])
      ], 2),
      W("span", Mm, We(oe.value || (d.value ? e.errorLabel ?? "" : "")), 1)
    ], 10, dm));
  }
}), qm = ["data-open"], Vm = { class: "glass-swipe-window" }, Ym = {
  key: 0,
  class: "glass-swipe-leading"
}, Km = {
  class: "glass-swipe-copy",
  dir: "auto"
}, jm = {
  key: 1,
  class: "glass-swipe-trailing"
}, Zm = ["aria-label", "aria-expanded", "aria-controls"], Qm = {
  viewBox: "0 0 24 24",
  width: "18",
  height: "18",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "aria-hidden": "true"
}, Jm = {
  key: 0,
  d: "m10 6 6 6-6 6"
}, eg = {
  key: 1,
  d: "M5 12h.01m6.99 0h.01m6.99 0h.01"
}, tg = ["id", "inert", "aria-hidden"], Hi = 4, tr = 8, ag = 16, og = 84, ar = 8, sg = /* @__PURE__ */ Ut({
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
    const a = e, s = t, o = Ss(), n = Nt(), i = Nt(), u = Nt(), r = Nt(!1), l = (d) => typeof d == "number" ? `${d}px` : d, c = (d) => d.material ?? (d.color ? "tinted" : "clear");
    function h(d) {
      const x = c(d) === "clear";
      return {
        borderRadius: l(d.radius ?? a.actionRadius),
        "--glass-tint": x ? d.color : void 0,
        "--glass-swipe-action-tint": x ? `${Math.min(1, Math.max(0, d.tint ?? 0.6)) * 100}%` : void 0,
        backgroundColor: x ? void 0 : d.color,
        color: !x && d.color ? "#fff" : void 0
      };
    }
    let p;
    mc(() => {
      p?.listeners.abort(), n.value?.setAttribute("data-glass-leaving", "");
    }), ht(() => a.open, (d) => {
      d && (r.value = !0), !a.live && n.value && jo(n.value);
    }, { immediate: !0, flush: "post" });
    function M(d) {
      const x = n.value;
      if (p || !d.isPrimary || d.button !== 0 || !i.value || !x) return;
      const E = d.target instanceof Element && d.target.closest("button, a, input, textarea, select, [contenteditable]");
      if (E && E !== u.value) return;
      const A = i.value.getBoundingClientRect().width + ar;
      if (A <= ar) return;
      d.pointerType === "mouse" && !E && (d.preventDefault(), x.setPointerCapture(d.pointerId));
      const I = getComputedStyle(x).transform, F = I === "none" ? 0 : -new DOMMatrixReadOnly(I).m41, D = Math.max(0, Math.min(A, F)), Y = new AbortController();
      p = {
        listeners: Y,
        pointer: d.pointerId,
        pointerType: d.pointerType,
        x: d.clientX,
        y: d.clientY,
        reveal: A,
        start: D,
        extreme: D
      };
      const oe = { signal: Y.signal, capture: !0 }, _ = d.pointerType === "mouse" ? window : x;
      _.addEventListener("pointermove", v, oe), _.addEventListener("pointerup", S, oe), _.addEventListener("pointercancel", S, oe), window.addEventListener("blur", g, { signal: Y.signal });
    }
    function w(d, x) {
      const E = x.clientX - d.x, A = Math.max(0, Math.min(d.reveal, d.start - E));
      if (d.targetOpen === void 0) {
        const D = x.clientY - d.y;
        if (Math.abs(E) <= Math.abs(D)) {
          Math.abs(D) >= tr && d.pointerType !== "mouse" && g();
          return;
        }
        if (Math.abs(E) < (d.pointerType === "mouse" ? Hi : tr)) return;
        d.targetOpen = E < 0;
      }
      const I = A - d.extreme, F = d.pointerType === "mouse" && d.extreme === d.start ? Hi : ag;
      return Math.abs(I) >= F && (d.targetOpen = I > 0), d.extreme = d.targetOpen ? Math.max(d.extreme, A) : Math.min(d.extreme, A), A;
    }
    function v(d) {
      const x = p, E = n.value;
      if (!x || !E || x.pointer !== d.pointerId || x.pointerType === "mouse" && !(d.buttons & 1)) return;
      const A = x.targetOpen === void 0, I = w(x, d);
      I !== void 0 && (A && (r.value = !0, E.dataset.dragging = "", E.hasPointerCapture(d.pointerId) || E.setPointerCapture(d.pointerId)), E.style.transform = `translateX(${-I}px)`, a.live || jo(E));
    }
    function y(d) {
      const x = p;
      if (x?.pointerType !== "touch" || !d.cancelable || d.touches.length !== 1) return;
      const E = d.touches[0], A = Math.abs(E.clientX - x.x), I = Math.abs(E.clientY - x.y);
      (x.targetOpen !== void 0 || A >= tr && A > I) && d.preventDefault();
    }
    function g() {
      p?.listeners.abort(), p = void 0;
      const d = n.value;
      d?.hasAttribute("data-dragging") && (delete d.dataset.dragging, d.style.removeProperty("transform"), a.live || jo(d));
    }
    function S(d) {
      const x = p;
      !x || x.pointer !== d.pointerId || d.type === "lostpointercapture" && x.pointerType === "mouse" || (d.type === "pointerup" && x.targetOpen === void 0 && w(x, d), g(), d.type === "pointerup" && x.targetOpen !== void 0 && s("update:open", x.targetOpen));
    }
    function k(d) {
      p?.pointer === d.pointerId && p.pointerType !== "mouse" && p.targetOpen === void 0 && g();
    }
    function f(d) {
      a.open && (d.stopPropagation(), u.value?.focus({ preventScroll: !0 }), s("update:open", !1));
    }
    function b(d) {
      const x = d.target, E = i.value;
      !(x instanceof HTMLElement) || !x.matches(":focus-visible") || !E || E.scrollWidth <= E.clientWidth || x.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
    function T(d) {
      i.value?.contains(document.activeElement) && u.value?.focus({ preventScroll: !0 }), s("action", d);
    }
    return (d, x) => (L(), V("li", {
      class: "glass-swipe-row",
      "data-open": e.open || void 0,
      style: Je({ "--glass-swipe-actions-width": `${e.actions.length * (og + ar)}px` }),
      onKeydown: tl(f, ["esc"])
    }, [
      W("div", Vm, [
        W("div", {
          ref_key: "track",
          ref: n,
          class: "glass-swipe-track",
          onTouchmove: y,
          onLostpointercapture: gc(S, ["self"]),
          onPointerleave: k
        }, [
          Ge(Sn, {
            class: "glass-swipe-card",
            except: ".glass-swipe-actions",
            tint: e.tint,
            blur: e.blur,
            live: e.live,
            swell: "",
            style: Je({ borderRadius: l(e.radius) }),
            onPointerdown: M
          }, {
            default: Re(() => [
              d.$slots.leading ? (L(), V("div", Ym, [
                Bt(d.$slots, "leading", {}, void 0, !0)
              ])) : Ye("", !0),
              W("div", Km, [
                W("strong", null, We(e.item.title), 1),
                W("p", null, We(e.item.description), 1)
              ]),
              d.$slots.trailing ? (L(), V("div", jm, [
                Bt(d.$slots, "trailing", {}, void 0, !0)
              ])) : Ye("", !0),
              e.actions.length ? (L(), V("button", {
                key: 2,
                ref_key: "toggle",
                ref: u,
                class: "glass-swipe-toggle",
                type: "button",
                "aria-label": `${e.open ? e.closeLabel : e.openLabel}: ${e.item.title}`,
                "aria-expanded": e.open,
                "aria-controls": N(o),
                onClick: x[0] || (x[0] = (E) => s("update:open", !e.open))
              }, [
                (L(), V("svg", Qm, [
                  e.open ? (L(), V("path", Jm)) : (L(), V("path", eg))
                ]))
              ], 8, Zm)) : Ye("", !0)
            ]),
            _: 3
          }, 8, ["tint", "blur", "live", "style"]),
          e.actions.length ? (L(), V("div", {
            key: 0,
            id: N(o),
            ref_key: "lane",
            ref: i,
            class: "glass-swipe-actions",
            inert: !e.open,
            "aria-hidden": !e.open || void 0,
            onFocusin: b
          }, [
            r.value ? (L(!0), V(Vt, { key: 0 }, pa(e.actions, (E) => (L(), je(rs, {
              key: E.id,
              class: ze(["glass-swipe-action", { "glass-swipe-action-tint": c(E) === "clear" && (E.tint !== void 0 || E.color) }]),
              type: "button",
              material: c(E),
              tint: E.tint,
              pull: !1,
              live: e.live,
              disabled: E.disabled,
              style: Je(h(E)),
              onClick: (A) => T(E)
            }, {
              default: Re(() => [
                da(We(E.label), 1)
              ]),
              _: 2
            }, 1032, ["class", "material", "tint", "live", "disabled", "style", "onClick"]))), 128)) : Ye("", !0)
          ], 40, tg)) : Ye("", !0)
        ], 544)
      ])
    ], 44, qm));
  }
}), ng = /* @__PURE__ */ Xo(sg, [["__scopeId", "data-v-9e2152b2"]]);
function _i(e, t, a) {
  const s = Math.max(0, a - Math.abs(e - t));
  return Math.max(e, t) + s * s / (4 * a);
}
function rg(e, t, a, s, o, n) {
  const i = new Path2D();
  if (e < a * 0.24)
    return i.arc(0, 0, a, 0, Math.PI * 2), i;
  const u = e + Math.max(a, s, o, t), r = Math.min(320, Math.ceil(u * 4)), l = a * a * 0.86, c = [];
  for (let h = 0; h <= r; h++) {
    const p = u * (2 * h / r - 1), M = Math.abs(p) - e, w = Math.sin(Math.PI * Math.min(1, Math.abs(p) / e)), v = t * Math.abs(t) * (1 - 0.46 * w) - Math.max(M, 0) ** 2, y = (p < 0 ? s : o) ** 2 - M ** 2, g = _i(_i(v, y, l), a * a - p * p, l);
    if (g > 0 && h < r) {
      const S = Math.sqrt(g), k = n * Math.sign(p) * gt(0, e, Math.abs(p));
      c.length || i.moveTo(p - u / r, k), i.lineTo(p, k - S), c.push(p, k + S);
    } else if (c.length) {
      i.lineTo(p - u / r, n * Math.sign(p) * gt(0, e, Math.abs(p)));
      for (let S = c.length - 2; S >= 0; S -= 2) i.lineTo(c[S], c[S + 1]);
      i.closePath(), c.length = 0;
    }
  }
  return i;
}
function ig(e) {
  const t = document.createElement("canvas");
  t.width = 20, t.height = 5;
  const a = t.getContext("2d");
  if (!a) return;
  const s = e.getBoundingClientRect();
  a.scale(t.width / s.width, t.height / s.height);
  try {
    Bo(a, e, { origin: s, region: s });
  } catch {
    return;
  }
  return t;
}
function lg(e, t, a, s) {
  const o = ig(t), n = Math.max(1, Math.min((a - 28) / 2, (s - 20) / 2)), i = Math.max(0, a / 2 - 14 - n), u = 620;
  return {
    duration: u,
    draw(r) {
      const l = r / u, c = gt(0.02, 0.32, l), h = gt(0.2, 0.82, l), p = gt(0.71, 1, l), M = gt(0.56, 1, l);
      if (t.style.opacity = String(1 - c), t.style.transform = `scale(${1 - 0.1 * c}, ${1 - 0.36 * c})`, e.clearRect(0, 0, a, s), p > 0.995) return M;
      const w = i * (1 - h), v = n * (1 - gt(0.06, 0.5, l) - gt(0.47, 0.59, l)), y = n * Math.min(1 - M, (1 - c * 0.42 + gt(0.56, 0.72, l) * 0.16) * (1 - p)), g = y * Pe(1, 0.62, c), S = y * Pe(1, 0.78, c), k = -Math.sin(h * Math.PI) * y * 0.48, f = rg(w, v, y, g, S, k), b = Math.max(y, v), T = w + b;
      e.save(), e.translate(a / 2, Pe(s / 2, 10, M)), e.globalAlpha = c * (1 - p);
      const d = e.createLinearGradient(0, -b, 0, b);
      d.addColorStop(0, "#ffffffed"), d.addColorStop(0.16, "#c9edff9e"), d.addColorStop(0.48, "#82b5e452"), d.addColorStop(0.82, "#5276b688"), d.addColorStop(1, "#edffffee"), e.fillStyle = d, e.fill(f), e.save(), e.clip(f), o && (e.globalAlpha *= 0.64 - 0.46 * h, e.drawImage(o, -T, -b, 2 * T, 2 * b), e.scale(1, -1), e.drawImage(o, -T, -b, 2 * T, b * 0.56)), e.restore(), e.lineJoin = "round", e.strokeStyle = "#26406542", e.lineWidth = 1.4, e.stroke(f), e.clip(f);
      const x = e.createLinearGradient(-T, -b, T, b);
      x.addColorStop(0, "#39608655"), x.addColorStop(0.42, "#80baff55"), x.addColorStop(0.72, "#33518977"), x.addColorStop(1, "#b9faff83"), e.lineWidth = Math.min(6, y * 0.32), e.strokeStyle = x, e.stroke(f), e.lineWidth *= 0.48, e.strokeStyle = "#ffffffc9", e.stroke(f);
      const E = gt(y, 2 * y, w);
      for (const [A, I, F, D] of [[-w, -k, g, E], [w, k, S, E], [0, 0, y, 1]])
        e.globalAlpha = c * (1 - p) * D, e.fillStyle = "#ffffffef", e.beginPath(), e.ellipse(A - F * 0.29, I - F * 0.62, F * 0.29, F * 0.085, -0.37, 0, Math.PI * 2), e.fill(), e.fillStyle = "#cefcffbb", e.beginPath(), e.ellipse(A + F * 0.31, I + F * 0.58, F * 0.4, F * 0.1, -0.5, 0, Math.PI * 2), e.fill();
      return e.restore(), M;
    }
  };
}
const wr = 250, oc = 260, Ds = 36, on = 32;
function cg() {
  const e = document.createElement("canvas");
  e.width = e.height = 32;
  const t = e.getContext("2d");
  if (!t) return;
  const a = t.createRadialGradient(16, 16, 0, 16, 16, 16);
  return a.addColorStop(0, "#fff"), a.addColorStop(0.13, "#e3faff"), a.addColorStop(0.27, "#73d4ffd9"), a.addColorStop(0.43, "#6099ff66"), a.addColorStop(1, "#806fff00"), t.fillStyle = a, t.fillRect(0, 0, 32, 32), e;
}
function sc(e, t, a, s = 0) {
  const o = document.createElement("canvas"), n = o.getContext("2d");
  if (!n) return;
  const i = a + 2 * s, u = Math.min(devicePixelRatio, 2, 2048 / t, 1024 / i);
  return o.width = Math.ceil(t * u), o.height = Math.ceil(i * u), n.scale(u, u), o.style.cssText = `position:absolute;pointer-events:none;inset:-${s}px 0 auto;width:100%;height:${i}px;z-index:1`, e.append(o), n;
}
function ug(e, t, a) {
  const s = sc(e, t, a, on);
  if (!s) return;
  const o = cg(), n = e.previousElementSibling ? 0 : on + 2, i = ["#fff", "#bbecff", "#77dcff", "#428dff", "#9082ff"], u = Array.from({ length: Math.min(640, Math.round(t * a / 60)) }, () => {
    const r = 14 + Math.random() * (t - 28), l = 15 + Math.random() * (a - 30), c = wr * (t + Ds - r) / (t + 2 * Ds);
    return {
      x: r,
      y: l,
      start: c + (Math.random() - 0.5) * 32,
      life: oc * (0.55 + Math.random() * 0.45),
      dx: -10 - Math.random() * 54,
      dy: (Math.random() - 0.74) * 54,
      size: 0.45 + Math.random() ** 3 * 1.5,
      color: i[Math.floor(Math.random() * i.length)]
    };
  });
  return (r) => {
    s.clearRect(0, 0, t, a + 2 * on);
    for (const l of u) {
      const c = (r - l.start) / l.life;
      if (c < 0 || c >= 1) continue;
      const h = c * (2 - c), p = l.x + h * l.dx, M = on + l.y + h * l.dy - 13 * c * c, w = l.size * (1 - c * 0.65);
      if (s.globalAlpha = gt(0, 0.14, c) * (1 - gt(0.22, 1, c)) * Z(p / 16) * gt(n, n + 16, M), o && l.size > 1.1) {
        const v = w * 3.25;
        s.drawImage(o, p - v, M - v, 2 * v, 2 * v);
      } else
        s.fillStyle = l.color, s.fillRect(p - w, M - w, w * 2, w * 2);
    }
  };
}
function dg(e, t, a, s, o) {
  const n = a.style;
  if (e === "liquid") {
    const u = sc(t, s, o);
    if (u) return lg(u, a, s, o);
    e = "scale";
  }
  if (e === "slide")
    return t.style.overflow = "clip", {
      duration: 380,
      draw(u) {
        const r = Z(u / 245);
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
        const r = gt(0, 360, u), l = r * Math.PI / 2;
        return n.transform = `perspective(520px) rotateX(${-l}rad)`, n.opacity = String(1 - gt(0.76, 1, r)), 1 - Math.cos(l) / (1 + o * Math.sin(l) / 520);
      }
    };
  const i = ug(t, s, o);
  return n.maskImage = `linear-gradient(to right, #000 calc(50% - ${Ds}px), transparent calc(50% + ${Ds}px))`, n.maskSize = `calc(200% + ${Ds * 2}px) 100%`, {
    duration: wr + oc,
    draw(u) {
      const r = Z(u / wr);
      return n.maskPosition = `${r * 100}% 0`, n.opacity = String(1 - gt(0.12, 1, r)), n.translate = `${-r * 16}px 0`, i?.(u), gt(155, 425, u);
    }
  };
}
function hg(e, t, a) {
  const s = e, o = s.parentElement, n = s.firstElementChild;
  if (!o || !s.isConnected) return t();
  if (s.contains(document.activeElement)) {
    const g = s.querySelector(".glass-swipe-toggle"), S = Array.from(o.querySelectorAll(".glass-swipe-row:not([inert]) .glass-swipe-toggle")), k = g ? S.indexOf(g) : -1;
    (S[k + 1] ?? S[k - 1] ?? o).focus({ preventScroll: !0 });
  }
  if (s.inert = !0, s.setAttribute("data-glass-skip", ""), window.matchMedia?.("(prefers-reduced-motion: reduce)").matches || document.hidden) return t();
  const i = s.getBoundingClientRect();
  if (!i.width || !i.height || i.bottom <= 0 || i.top >= innerHeight || i.right <= 0 || i.left >= innerWidth) return t();
  const u = s.offsetWidth, r = getComputedStyle(s), l = parseFloat(r.height), c = parseFloat(r.marginBottom), h = l + parseFloat(r.marginTop) + c, p = getComputedStyle(o).rowGap, M = dg(a, s, n, u, l), w = Er() === "quick" ? 1.5 : 1, v = performance.now();
  function y(g) {
    if (!s.isConnected) return t();
    const S = Math.max(0, g - v) * w;
    if (S >= M.duration) {
      t(), o?.childElementCount && jo(o);
      return;
    }
    const k = M.draw(S);
    if (k > 0) {
      s.style.height = `${l - h * k}px`;
      const f = s.previousElementSibling || s.nextElementSibling;
      p !== "normal" && (s.style.marginBottom = f ? `calc(${c}px - ${p} * ${k})` : "");
    }
    requestAnimationFrame(y);
  }
  requestAnimationFrame(y);
}
const fg = /* @__PURE__ */ Ut({
  __name: "GlassSwipeList",
  props: /* @__PURE__ */ so({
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
  emits: /* @__PURE__ */ so(["action"], ["update:openItem"]),
  setup(e, { emit: t }) {
    const a = e, s = t, o = fo(e, "openItem");
    function n(l) {
      return l.actions ?? a.actions ?? [];
    }
    ht(() => o.value === null || a.items.some((l) => l.id === o.value && n(l).length > 0), (l) => {
      l || (o.value = null);
    }, { immediate: !0 });
    function i(l, c) {
      (c || o.value === l) && (o.value = c ? l : null);
    }
    function u(l, c) {
      o.value = null, s("action", l, c);
    }
    function r(l, c) {
      hg(l, c, a.exitAnimation);
    }
    return (l, c) => (L(), je(vc, {
      tag: "ul",
      class: "glass-swipe-list",
      role: "list",
      tabindex: "-1",
      css: !1,
      style: Je({ gap: typeof e.gap == "number" ? `${e.gap}px` : e.gap }),
      onLeave: r
    }, {
      default: Re(() => [
        (L(!0), V(Vt, null, pa(e.items, (h) => (L(), je(ng, {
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
          "onUpdate:open": (p) => i(h.id, p),
          onAction: (p) => u(p, h)
        }, kn({ _: 2 }, [
          l.$slots.leading ? {
            name: "leading",
            fn: Re(() => [
              Bt(l.$slots, "leading", { item: h }, void 0, !0)
            ]),
            key: "0"
          } : void 0,
          l.$slots.trailing ? {
            name: "trailing",
            fn: Re(() => [
              Bt(l.$slots, "trailing", { item: h }, void 0, !0)
            ]),
            key: "1"
          } : void 0
        ]), 1032, ["item", "actions", "open", "radius", "action-radius", "tint", "blur", "live", "open-label", "close-label", "onUpdate:open", "onAction"]))), 128))
      ]),
      _: 3
    }, 8, ["style"]));
  }
}), Qv = /* @__PURE__ */ Xo(fg, [["__scopeId", "data-v-3e3b40e0"]]), pg = ["data-theme"], mg = ["for"], gg = { class: "text-[13px] font-medium text-neutral-900 dark:text-white" }, vg = {
  key: 0,
  class: "text-[12px] text-neutral-500"
}, Jv = /* @__PURE__ */ Ut({
  __name: "GlassSwitch",
  props: /* @__PURE__ */ so({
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
    const t = { w: 137, h: 60 }, a = { w: 81, h: 51 }, s = (t.h - a.h) / 2, o = { x: 60, top: 50, bottom: 130 }, n = { sm: 22, md: 28, lg: 36 }, i = { speed: 0.11, window: 80 }, u = e, r = fo(e, "modelValue"), l = Ss(), c = Te(() => {
      const d = n[u.size] / t.h;
      return { unit: d, w: t.w * d, h: t.h * d };
    }), h = t.w - a.w - s * 2, p = { pos: { x: r.value ? 1 : 0, v: 0 }, press: { x: 0, v: 0 }, pressed: !1, dragPos: null };
    let M = null, w = !1;
    const { canvasRef: v, ready: y, invalidate: g } = Rn(() => {
      const { unit: d } = c.value;
      return {
        width: (t.w + o.x * 2) * d,
        height: (t.h + o.top + o.bottom) * d,
        unit: d,
        cursorLight: !0,
        step(x, E) {
          const A = p, I = A.dragPos ?? (r.value ? 1 : 0);
          if (E)
            return A.pos = { x: I, v: 0 }, A.press = { x: A.pressed ? 1 : 0, v: 0 }, !1;
          const F = A.dragPos === null && Math.abs(A.pos.x - I) > 0.08, D = A.dragPos !== null ? Po(A.pos, I, 40, 1, x) : Po(A.pos, I, 15, 1 - u.knobBounce, x), Y = Po(A.press, A.pressed || F ? 1 : 0, Jo.omega, Jo.zeta, x);
          return D || Y;
        },
        draw(x, E, A) {
          const { lensScale: I, refraction: F, color: D } = u, { unit: Y, w: oe, h: _ } = c.value, Q = p;
          Zl(x, {
            x: o.x * Y,
            y: (o.top + t.h / 2) * Y,
            length: oe,
            height: _,
            fillEnd: (o.x + t.w) * Y,
            track: A.track,
            accent: D ?? A.accent,
            fillOpacity: Zo(Q.pos.x)
          });
          const se = a.h * I / 120, q = { ...Tn(_s, se), refraction: F, cornerRadius: 999 };
          return {
            ...En(Q.press.x, a, { w: a.w * I, h: a.h * I }, 1, q),
            x: o.x + s + a.w / 2 + Q.pos.x * h,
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
      u.disabled || d.button !== 0 || M || (d.currentTarget.setPointerCapture(d.pointerId), p.pressed = !0, M = { id: d.pointerId, startX: S(d), startPos: r.value ? 1 : 0, moved: !1, trail: [{ x: S(d), t: d.timeStamp }] }, g());
    }, f = (d) => {
      const x = M;
      if (!x || d.pointerId !== x.id) return;
      for (x.trail.push({ x: S(d), t: d.timeStamp }); x.trail.length > 2 && d.timeStamp - x.trail[0].t > i.window; ) x.trail.shift();
      const E = S(d) - x.startX;
      !x.moved && Math.abs(E) < 3 || (x.moved = !0, p.dragPos = Zo(x.startPos + E / (h * c.value.unit)), g());
    }, b = (d) => {
      const x = M;
      if (x && d.pointerId !== x.id) return;
      M = null;
      const E = p;
      if (E.pressed = !1, g(), !x) return;
      if (d.type === "pointercancel") {
        E.dragPos = null;
        return;
      }
      const A = x.trail[0], I = d.timeStamp - A.t, F = I > 0 && I <= i.window * 2 ? (S(d) - A.x) / I : 0, D = x.moved ? Math.abs(F) >= i.speed ? F > 0 : (E.dragPos ?? 0) > 0.5 : !r.value;
      E.dragPos = null, w = !0, r.value = D, g();
    };
    function T(d, x) {
      if (w) {
        w = !1, x.cancel();
        return;
      }
      r.value = d;
    }
    return (d, x) => (L(), V("div", {
      "data-theme": e.theme,
      class: ze(["inline-flex items-center", [e.label ? "gap-3" : "", e.labelSide === "left" ? "flex-row-reverse" : ""]])
    }, [
      Ge(N(_u), {
        id: N(l),
        checked: r.value,
        disabled: e.disabled,
        name: e.name,
        onCheckedChange: T,
        onPointerdown: k,
        onPointermove: f,
        onPointerup: b,
        onPointercancel: b,
        class: "glass-native relative shrink-0 cursor-pointer touch-none rounded-full disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]",
        style: Je({ width: c.value.w + "px", height: c.value.h + "px" })
      }, {
        default: Re(() => [
          N(y) ? Ye("", !0) : (L(), V("span", {
            key: 0,
            class: ze(["absolute inset-0 rounded-full", r.value ? "bg-[#3291FF]" : "bg-neutral-600"]),
            "aria-hidden": "true"
          }, [
            W("span", {
              class: ze(["absolute inset-y-[7.5%] w-[59%] rounded-full bg-white shadow-sm", r.value ? "right-[3.3%]" : "left-[3.3%]"])
            }, null, 2)
          ], 2)),
          W("canvas", {
            ref_key: "canvasRef",
            ref: v,
            "aria-hidden": "true",
            class: "pointer-events-none absolute",
            style: Je({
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
        for: N(l),
        class: "relative flex cursor-pointer flex-col select-none"
      }, [
        W("span", gg, We(e.label), 1),
        e.description ? (L(), V("span", vg, We(e.description), 1)) : Ye("", !0)
      ], 8, mg)) : Ye("", !0)
    ], 10, pg));
  }
}), or = 80, qi = 0.12, bg = 0.35, Vi = 1.15, xg = 100, wg = 80, Yi = '[role="radio"], [role="tab"], [data-glass-option]', nc = /* @__PURE__ */ Ut({
  __name: "GlassTravelLens",
  props: {
    value: {},
    orientation: {},
    disabled: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = or * 1.35 / 120;
    function a(c, h, p) {
      const M = getComputedStyle(c).borderTopLeftRadius;
      return M.endsWith("%") ? Math.min(h, p) * parseFloat(M) / 100 : parseFloat(M) || 0;
    }
    const s = /* @__PURE__ */ new WeakMap();
    function o(c, h, p, M, w, v, y, g) {
      let S = s.get(h);
      S || s.set(h, S = /* @__PURE__ */ new Map());
      let k = S.get(p);
      if (!k) {
        const f = h.cloneNode(!0);
        f.removeAttribute("class"), f.setAttribute("xmlns", "http://www.w3.org/2000/svg"), f.setAttribute("width", String(v)), f.setAttribute("height", String(y)), f.style.color = p, k = new Image(), k.onload = g, k.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(f))}`, S.set(p, k);
      }
      k.complete && k.naturalWidth && c.drawImage(k, M, w, v, y);
    }
    const n = (c) => !!c && c !== "transparent" && !/rgba\(.*,\s*0\)$/.test(c) && !/\/\s*0\)$/.test(c);
    function i(c, h, p, M, w, v) {
      const y = p.getBoundingClientRect();
      let g;
      try {
        g = Intl.getCanonicalLocales(document.documentElement.lang)[0];
      } catch {
      }
      const S = (k) => {
        if (k instanceof HTMLCanvasElement || k.hasAttribute("data-glass-highlight") || k.hasAttribute("data-glass-lens-skip")) return;
        const f = getComputedStyle(k);
        if (f.display === "none" || f.visibility === "hidden" || f.opacity === "0") return;
        const b = k.getBoundingClientRect(), T = b.left - y.left, d = b.top - y.top;
        if (k instanceof SVGSVGElement) {
          if (b.width < 1 || b.height < 1) return;
          o(c, k, w(f.color), T, d, b.width, b.height, v), o(h, k, M, T, d, b.width, b.height, v);
          return;
        }
        if (f.display !== "contents" && b.width > 1 && b.height > 1) {
          const x = Math.min(parseFloat(f.borderTopLeftRadius) || 0, b.width / 2, b.height / 2);
          n(f.backgroundColor) && (c.beginPath(), c.roundRect(T, d, b.width, b.height, x), c.fillStyle = f.backgroundColor, c.fill());
          const E = parseFloat(f.borderTopWidth) || 0;
          E > 0 && f.borderTopStyle !== "none" && n(f.borderTopColor) && (c.beginPath(), c.roundRect(T + E / 2, d + E / 2, b.width - E, b.height - E, Math.max(0, x - E / 2)), c.lineWidth = E, c.strokeStyle = f.borderTopColor, c.stroke());
        }
        for (const x of k.childNodes)
          if (x instanceof Element) S(x);
          else if (x.nodeType === Node.TEXT_NODE && x.textContent?.trim()) {
            const E = document.createRange();
            E.selectNodeContents(x);
            const A = E.getBoundingClientRect();
            if (A.width < 1) continue;
            const I = x.textContent.trim(), F = f.textTransform === "uppercase" ? I.toLocaleUpperCase(g) : f.textTransform === "lowercase" ? I.toLocaleLowerCase(g) : I;
            for (const [D, Y] of [
              [c, w(f.color)],
              [h, M]
            ]) {
              D.font = `${f.fontStyle} ${f.fontWeight} ${f.fontSize} ${f.fontFamily}`, D.letterSpacing = f.letterSpacing === "normal" ? "0px" : f.letterSpacing, D.textAlign = "left", D.textBaseline = "alphabetic";
              const oe = D.measureText(F);
              D.fillStyle = Y;
              const _ = D.globalAlpha;
              D.globalAlpha = _ * Number(f.opacity), D.fillText(F, A.left - y.left, A.top - y.top + (A.height - oe.fontBoundingBoxAscent - oe.fontBoundingBoxDescent) / 2 + oe.fontBoundingBoxAscent), D.globalAlpha = _;
            }
          }
      };
      S(p);
    }
    const u = e, r = Kt();
    let l = null;
    return io(Hs), ht(() => u.value, () => l?.(!0), { flush: "post" }), ht(() => [r.value, u.disabled, u.orientation], ([c, h, p], M, w) => {
      const v = c?.parentElement, y = c?.getContext("2d"), g = h ? null : So();
      if (!c || !v || !y || !g) return;
      const S = window.matchMedia("(prefers-reduced-motion: reduce)"), k = v.hasAttribute("data-glass-tab-track"), f = k ? v.parentElement?.querySelector(":scope > canvas") : null;
      let b = null, T = !1, d = !1, x = !1, E = -1, A = !1, I = null, F = null, D = !1, Y = !1, oe = 0, _ = 0, Q = null, se = [0, 0, 0], q = 1, B = [1, 1, 1], ge = "white", fe = [1, 1, 1];
      const ne = (le) => {
        const [J, ee, ie] = le.map((we) => we <= 0.04045 ? we / 12.92 : ((we + 0.055) / 1.055) ** 2.4);
        return 0.2126 * J + 0.7152 * ee + 0.0722 * ie;
      }, ve = (le) => {
        const J = g.resolveColor(le), ee = ne([0, 1, 2].map((we) => Pe(fe[we], J[we], J[3]))), ie = ne(fe);
        return (Math.max(ee, ie) + 0.05) / (Math.min(ee, ie) + 0.05);
      }, ft = (le) => ve(ge) >= ve(le) ? ge : le, Ee = { x: 0, v: 0 }, Ie = { x: 0, v: 0 }, Xe = { x: 0, v: 0 }, et = { x: 0, v: 0 }, st = { x: 0, v: 0 }, Gt = { x: 0, v: 0 }, Me = { x: 0, v: 0 }, at = { x: 1, v: 0 }, Ce = (le) => {
        Ee.x = le.x, Ie.x = le.y, Xe.x = le.w, et.x = le.h, st.x = le.r ?? Math.min(le.w, le.h) / 2, Ee.v = Ie.v = Xe.v = et.v = st.v = 0;
      }, qe = () => [...v.querySelectorAll(Yi)].map((le) => {
        const J = v.getBoundingClientRect(), ee = le.getBoundingClientRect();
        return { el: le, x: ee.left - J.left + ee.width / 2, y: ee.top - J.top + ee.height / 2, w: ee.width, h: ee.height };
      }), Ct = (le) => le.length >= 2 && Math.min(...le.map((J) => J.x + J.w / 2)) > Math.max(...le.map((J) => J.x - J.w / 2)) && Math.max(...le.map((J) => J.y)) - Math.min(...le.map((J) => J.y)) > 0.5, tt = () => {
        if (p === "vertical" || p === "horizontal") d = p === "vertical";
        else {
          const le = v.getAttribute("aria-orientation") ?? v.getAttribute("data-orientation");
          d = le === "vertical" || le === "horizontal" ? le === "vertical" : Ct(qe());
        }
        v.style.touchAction = d ? "pan-x" : "pan-y";
      }, pe = (le, J, ee, ie, we) => {
        if (d) {
          const Ke = ee.map((Ue) => Ue.y);
          return { x: ie.x, y: Z(J, Math.min(...Ke), Math.max(...Ke)), w: ie.w, h: ie.h, r: we };
        }
        const Ne = ee.map((Ke) => Ke.x);
        return { x: Z(le, Math.min(...Ne), Math.max(...Ne)), y: ie.y, w: ie.w, h: ie.h, r: we };
      }, $ = (le, J, ee = qe()) => {
        const ie = d && Ct(ee);
        let we = null, Ne = 1 / 0;
        for (const Ke of ee) {
          const Ue = d ? Math.abs(Ke.y - J) + (ie ? 0 : Math.max(0, Math.abs(Ke.x - le) - Ke.w / 2) * 4) : Math.abs(Ke.x - le) + Math.abs(Ke.y - J) * 4;
          Ue < Ne && (Ne = Ue, we = Ke);
        }
        return we;
      }, ce = () => {
        T = !1, Gt.x = Gt.v = 0, Me.x = Me.v = 0, D = Y = !1, at.x = 1, at.v = 0, Q?.cancel(), Q = null, b && Ce(b), delete v.dataset.glassMoving, delete v.dataset.glassTraveling, U.dirty = !0, setTimeout(() => {
          const le = v.querySelector("[data-glass-highlight]")?.parentElement;
          !T && le && (ge = getComputedStyle(le).color);
        }, 400);
      };
      let He = !1;
      const pt = () => {
        T || !b || (Ce(b), T = !0);
      }, U = {
        canvas: c,
        ctx: y,
        dirty: !1,
        visible: !1,
        step: (le, J) => {
          if (!T || !b) return !1;
          if (J)
            return ce(), !1;
          let ee = b;
          const ie = !k || v.hasAttribute("data-glass-preview"), we = ie && (I !== null || F !== null);
          if (we) {
            const La = qe(), _a = I ?? Ee.x, za = F ?? Ie.x, Ka = $(_a, za, La);
            Ka && La.length && (ee = pe(_a, za, La, Ka, b.r));
          } else D && (ee = { x: Ee.x, y: Ie.x, w: Xe.x, h: et.x, r: b.r });
          const Ne = we || k && x ? va.drag : va.slide, Ke = xt(Ee, ee.x, k ? va.drag : Ne, le), Ue = k && xt(
            Me,
            we ? Z(Math.abs(Ee.v) / 1600) : 0,
            we ? va.drag : va.press,
            le
          ), $t = xt(Ie, ee.y, Ne, le), Yt = xt(Xe, ee.w, Ne, le), Aa = xt(et, ee.h, Ne, le), ba = ee.r !== null && xt(st, ee.r, Ne, le), xa = !we && Math.hypot(Ee.x - ee.x, Ie.x - ee.y) > (d ? b.h : b.w) * 0.06;
          !k && He && !xa && !x && !D && !Y && g.light(U, { brief: !0 }), He = xa;
          const wa = x && ie || xa || D;
          !wa || Y ? delete v.dataset.glassTraveling : "glassMoving" in v.dataset && (v.dataset.glassTraveling = "");
          const Ea = xt(Gt, wa ? 1 : 0, va.press, le), fa = xt(at, Y ? 0 : 1, va.press, le);
          if (Y && at.x < 0.02)
            return ce(), !1;
          const Ga = Ke || $t || Yt || Aa || Ea || ba || fa || Ue;
          return !Ga && !x && !D && !g.lit(U) && ce(), Ga;
        },
        lens: () => {
          if (!T || !b) return null;
          const le = Z(at.x, 0, 1.15);
          if (le < 0.02) return null;
          const J = Z(Gt.x, -0.12, Vi), ee = Z(Gt.x), ie = k ? gt(0.1, 0.8, ee) : ee, we = 1 - ie, Ne = k ? Math.max(16, Math.ceil(b.w / 2 * qi * Vi) + 6) : 16, Ke = Math.max(b.h, et.x), Ue = Math.round(Ke * 0.3 + 6), $t = Math.round(Ke * 1.1 + 8), Yt = v.getBoundingClientRect(), Aa = we * q, ba = ie + Aa;
          (q < 1 || c.style.opacity) && (c.style.opacity = ba < 1 ? String(ba) : "");
          const xa = et.x / or * le, wa = 1 + bg * J, Ea = Math.min(4, Xe.x * 0.04) * Me.x * ee, fa = Xe.x / 2 * (1 + qi * J) * le + Ea, Ga = et.x / 2 * wa * le - Ea * 0.4, La = 0.6 * Math.min(fa, Ga) / xa, _a = k ? ee * ee : ee, za = Pe(or * 0.42, 62 * t, ee), Ka = b.r === null, lo = Ka ? 999 : Math.min(st.x * wa * le, fa, Ga);
          return {
            left: -Ne,
            top: -Ue,
            width: v.offsetWidth + 2 * Ne,
            height: v.offsetHeight + Ue + $t,
            unit: xa,
            cx: Ne + Ee.x,
            cy: Ue + Ie.x,
            hx: fa,
            hy: Ga,
            radius: lo,
            bodyX: 0,
            // Shading deeper than a square corner would meet in diagonal seams: the bevel stays
            // within the corner, and the bend keeps the depth it has on a pill.
            bevel: Ka ? za : Math.min(za, lo / xa * 1.2),
            band: k ? La : Ka ? void 0 : za * 0.35,
            shadow: 0.12 * Pe(0.55, 1, ee),
            shadowSoftness: 34 * t * Pe(0.6, 1, ee),
            shadowOffset: 22 * t * Pe(0.5, 1, ee),
            strength: ee,
            // A narrow glint keeps the rim visible even over a blank part of the bar.
            tune: k ? { iridescence: { intensity: 0.32 * ee, angle: -0.35, width: 3 } } : void 0,
            color: se,
            surface: B,
            edgeClear: 0,
            refraction: {
              paint: (X, re) => {
                if (X.translate(Ne, Ue), re.translate(Ne, Ue), f) {
                  const ae = f.getBoundingClientRect();
                  X.drawImage(f, ae.left - Yt.left, ae.top - Yt.top, ae.width, ae.height);
                }
                i(X, re, v, ge, ft, () => {
                  U.dirty = !0, g.wake();
                });
              },
              refract: k ? La * 0.31 * _a : Pe(6, 37, ee) * t * Pe(0.06, 1, ee),
              magnify: 0.12 * _a,
              dispersion: (k ? 0.2 : 0.12) * _a,
              // The tab bar fades back to live text. Keep its texture sharp through
              // that handoff and soften only the bent pixels at the rim.
              blurCenter: k ? 0 : Pe(0.35, 4, we),
              blurEdge: k ? 0.8 : Pe(2.2, 4, we),
              frost: ba > 0 ? Aa / ba : 0
            },
            cursorLight: !0,
            pointerLight: k ? "follow" : !0,
            // What the lens's rim mirrors while it travels (clear): the page around the options.
            reflection: {
              height: Ke,
              paint: (X, re) => {
                Xs(X, document.body, { left: Yt.left - Ne, top: Yt.top - Ue, width: v.offsetWidth + 2 * Ne, height: v.offsetHeight + Ue + $t }, re, {
                  skip: (ae) => ae === c || ae.hasAttribute("data-glass-skip") || ae.hasAttribute("data-glass-lens-skip"),
                  onStale: () => {
                    U.dirty = !0, g.wake();
                  }
                });
              }
            },
            screenX: Yt.left + Ee.x,
            screenY: Yt.top + Ie.x
          };
        },
        // The flat highlight hides only once the lens has drawn its first frame.
        drawn: () => {
          !T || "glassMoving" in v.dataset || (v.dataset.glassMoving = "", v.dataset.glassTraveling = "");
        },
        lost: () => {
          clearTimeout(oe), clearTimeout(_), x = !1, E = -1, I = F = null, ce();
        }
      }, Ve = () => {
        const le = v.querySelector("[data-glass-highlight]"), J = le?.parentElement;
        if (!le || !J) return null;
        const ee = v.getBoundingClientRect(), ie = J.getBoundingClientRect();
        if (ie.width < 2 || ie.height < 2) return null;
        const we = g.resolveColor(getComputedStyle(le).backgroundColor);
        se = [we[0], we[1], we[2]], q = we[3];
        const Ne = g.resolveColor(Qo(v.parentElement));
        B = [Ne[0], Ne[1], Ne[2]];
        const Ke = g.resolveColor(getComputedStyle(v).backgroundColor);
        fe = [Pe(Ne[0], Ke[0], Ke[3]), Pe(Ne[1], Ke[1], Ke[3]), Pe(Ne[2], Ke[2], Ke[3])];
        const Ue = getComputedStyle(J);
        T || (ge = Ue.color);
        let $t = a(le, ie.width, ie.height);
        (Ue.overflowX !== "visible" || Ue.overflowY !== "visible") && ($t = Math.max($t, a(J, ie.width, ie.height)));
        const Yt = ie.width, Aa = ie.height;
        return { x: ie.left - ee.left + Yt / 2, y: ie.top - ee.top + Aa / 2, w: Yt, h: Aa, r: $t >= Math.min(Yt, Aa) / 2 - 0.5 ? null : $t };
      }, yt = (le) => {
        const J = ge, ee = b, ie = Ve();
        if (!(ie && ee && Math.abs(ie.x - ee.x) < 0.5 && Math.abs(ie.y - ee.y) < 0.5 && Math.abs(ie.w - ee.w) < 0.5 && Math.abs(ie.h - ee.h) < 0.5 && ie.r === ee.r)) {
          if (!le && T && ee && ie) {
            I === null && F === null && !D && (Ee.x += ie.x - ee.x, Ie.x += ie.y - ee.y, Xe.x += ie.w - ee.w, et.x += ie.h - ee.h), b = ie, U.repaint = !0, g.wake();
            return;
          }
          if (D && (D = Y = !1, clearTimeout(_), Q?.cancel(), Q = null), !le || A || !ie || !ee || !U.visible || S.matches) {
            b = ie, T && (!x || k && !ie) && ce();
            return;
          }
          ge = J, pt(), b = ie, g.wake();
        }
      };
      l = yt, yt(!1);
      let ct = 0, ra = 0, oa = !1;
      const Et = (le) => le.clientX - v.getBoundingClientRect().left, nt = (le) => le.clientY - v.getBoundingClientRect().top, ot = () => {
        if (oe = 0, !x || T || !b || !U.visible) return;
        const le = qe();
        if (!le.length) return;
        const J = I ?? ct, ee = F ?? ra, ie = $(J, ee, le);
        if (!ie) return;
        Ce(pe(J, ee, le, ie, b.r)), at.x = at.v = 0, Gt.x = 1, Gt.v = 0, D = T = !0, I = J, F = ee;
        const we = v.querySelector("[data-glass-highlight]");
        Q = we?.animate([{ opacity: getComputedStyle(we).opacity }, { opacity: 0 }], { duration: 140, easing: "ease-out", fill: "both" }) ?? null, g.wake();
      }, dt = () => {
        _ = 0, !(!D || x) && (Y = !0, Q?.reverse(), g.wake());
      }, Wt = (le) => {
        if (le.pointerId !== E) return;
        const J = Et(le), ee = nt(le);
        !oa && Math.abs(d ? ee - ra : J - ct) < 4 || (oa = !0, d ? F = ee : I = J, oe && (clearTimeout(oe), ot()), g.wake());
      }, Rt = (le) => {
        if (le.pointerId === E) {
          if (E = -1, removeEventListener("pointermove", Wt), removeEventListener("pointerup", Rt), removeEventListener("pointercancel", Rt), clearTimeout(oe), oe = 0, x = !1, oa && (I !== null || F !== null) && le.type === "pointerup") {
            const J = $(I ?? Ee.x, F ?? Ie.x);
            J && !J.el.hasAttribute("data-glass-option") && !J.el.querySelector("[data-glass-highlight]") ? (J.el.dispatchEvent(new MouseEvent("mousedown", { bubbles: !0, cancelable: !0, button: 0 })), J.el.click()) : D = !1;
          }
          D && (le.type === "pointercancel" ? dt() : _ = window.setTimeout(dt, wg)), I = F = null, g.wake();
        }
      }, vt = (le) => {
        if (A = !1, le.button !== 0 || E !== -1 || S.matches || !b || !U.visible || k && !le.isPrimary) return;
        const J = le.target instanceof Element ? le.target.closest(Yi) : null;
        if (!J || J.matches("[data-glass-option]:disabled")) return;
        clearTimeout(oe), clearTimeout(_), Y && ce(), tt(), x = !0, E = le.pointerId, oa = !1, ct = Et(le), ra = nt(le), !k && !T && !J.querySelector("[data-glass-highlight]") && !J.matches(':disabled, [aria-disabled="true"], [data-disabled]') ? oe = window.setTimeout(ot, xg) : pt(), addEventListener("pointermove", Wt), addEventListener("pointerup", Rt), addEventListener("pointercancel", Rt), g.wake();
      }, jt = () => {
        A = !0;
      }, ua = (le) => {
        E !== -1 && le.preventDefault();
      };
      v.addEventListener("pointerdown", vt), k && v.addEventListener("lostpointercapture", Rt), v.addEventListener("keydown", jt, { capture: !0 }), v.addEventListener("dragstart", ua);
      const ha = v.style.touchAction;
      tt();
      const rt = new MutationObserver(() => tt());
      rt.observe(v, { attributes: !0, attributeFilter: ["aria-orientation", "data-orientation"] });
      const kt = new IntersectionObserver(([le]) => {
        U.visible = le.isIntersecting;
      });
      kt.observe(v);
      const ut = new ResizeObserver(() => {
        tt(), yt(!1);
      });
      ut.observe(v), g.add(U), f && ur.set(f, () => {
        T && (U.repaint = !0, g.wake());
      }), w(() => {
        f && ur.delete(f), g.remove(U), y.clearRect(0, 0, c.width, c.height), c.style.opacity = "", kt.disconnect(), ut.disconnect(), rt.disconnect(), v.removeEventListener("pointerdown", vt), k && v.removeEventListener("lostpointercapture", Rt), v.removeEventListener("keydown", jt, { capture: !0 }), v.removeEventListener("dragstart", ua), removeEventListener("pointermove", Wt), removeEventListener("pointerup", Rt), removeEventListener("pointercancel", Rt), clearTimeout(oe), clearTimeout(_), Q?.cancel(), v.style.touchAction = ha, l = null, delete v.dataset.glassMoving, delete v.dataset.glassTraveling;
      });
    }, { flush: "post" }), (c, h) => (L(), V("canvas", {
      ref_key: "canvasRef",
      ref: r,
      "aria-hidden": "true",
      style: { position: "absolute", "z-index": "30", "max-width": "none", "pointer-events": "none", width: "0", height: "0" }
    }, null, 512));
  }
}), yg = ["aria-label", "data-mode", "data-inline", "data-compact", "data-narrow", "data-split"], Mg = ["data-glass-preview", "data-pointer-focus"], kg = ["disabled", "aria-label", "aria-current", "data-active", "onPointerdown", "onClick"], Sg = {
  key: 0,
  class: "bar-highlight",
  "data-glass-highlight": "",
  "aria-hidden": "true"
}, Tg = {
  key: 1,
  class: "bar-icon",
  "aria-hidden": "true"
}, Eg = { class: "bar-label" }, Rg = ["aria-label", "aria-pressed"], Cg = /* @__PURE__ */ Ut({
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
    const a = e, s = t, o = Nt(), n = Nt(), i = Nt(null), u = Te(() => i.value ?? a.modelValue);
    let r = null;
    const l = Nt(!1), c = Nt(!1), h = Te(() => typeof a.mode == "string" ? a.mode : a.mode.expanded ?? "both"), p = Te(() => c.value ? typeof a.mode == "object" && a.mode.collapsed ? a.mode.collapsed : h.value === "text" ? "text" : "icon" : h.value), M = Nt(0), w = Te(() => !!a.searchLabel && M.value > 0 && M.value < 320), v = Te(() => {
      if (c.value || a.searchActive) return !0;
      const x = w.value || h.value !== "both" ? 70 : 80;
      return M.value > 0 && M.value < x + 8 + a.items.length * 44;
    }), y = { saturation: 1.5, light: 0, mirror: 0, shadow: 0 };
    function g() {
      o.value?.dispatchEvent(new Event("glass-refresh"));
    }
    ht([() => a.modelValue, () => a.searchActive], g, { flush: "post" }), io(() => {
      ht(() => !!a.searchLabel, (x, E, A) => {
        const I = o.value;
        if (!x || !I) return;
        const F = new ResizeObserver(([D]) => {
          M.value = D.contentRect.width;
        });
        F.observe(I), A(() => {
          F.disconnect(), M.value = 0;
        });
      }, { immediate: !0 }), ht(() => a.scrollTarget, (x, E, A) => {
        if (!x || x.contains(o.value ?? null)) return;
        const I = new MutationObserver(g);
        I.observe(x, { childList: !0, subtree: !0, characterData: !0 }), A(() => I.disconnect());
      }, { immediate: !0 }), ht(() => [a.scrollTarget, a.inline, a.collapseOnScroll], ([x, E, A], I, F) => {
        if (c.value = !1, !A || E && !x) return;
        const D = x ?? window, Y = () => Math.max(0, x ? x.scrollTop : window.scrollY);
        let oe = Y();
        const _ = () => {
          const Q = Y();
          Q <= 4 || Q <= oe - 12 ? c.value = !1 : Q >= oe + 24 && (c.value = !0), oe = c.value ? Math.max(oe, Q) : Math.min(oe, Q);
        };
        D.addEventListener("scroll", _, { passive: !0 }), F(() => D.removeEventListener("scroll", _));
      }, { immediate: !0 });
    });
    function S(x) {
      !x.disabled && x.value !== a.modelValue && s("update:modelValue", x.value);
    }
    function k(x, E) {
      !n.value || r !== null || E.disabled || !x.isPrimary || x.button !== 0 || x.defaultPrevented || (n.value.setPointerCapture(x.pointerId), r = x.pointerId, l.value = !0, i.value = E.value);
    }
    function f(x) {
      const E = n.value;
      if (!E) return;
      const A = E.getBoundingClientRect();
      if (x.clientY < A.top - 12 || x.clientY > A.bottom + 12) return;
      const I = E.querySelectorAll("[data-glass-option]");
      for (const [F, D] of I.entries()) {
        const Y = D.getBoundingClientRect();
        if (x.clientX >= Y.left && x.clientX < Y.right) {
          const oe = a.items[F];
          return oe && !oe.disabled ? { item: oe, button: D } : void 0;
        }
      }
    }
    function b(x) {
      r === x.pointerId && (i.value = f(x)?.item.value ?? null);
    }
    function T(x) {
      if (r !== x.pointerId) return;
      r = null, i.value = null;
      const E = x.type === "pointerup" ? f(x) : void 0, A = E?.button ?? n.value?.querySelector("[aria-current]:enabled");
      A && (E || n.value?.contains(document.activeElement)) ? (A.focus({ preventScroll: !0 }), l.value = document.activeElement === A) : l.value = !1, E && S(E.item);
    }
    function d(x) {
      if (l.value = !1, !n.value || x.altKey || x.ctrlKey || x.metaKey) return;
      const E = Array.from(n.value.querySelectorAll("[data-glass-option]:enabled")), A = E.indexOf(x.target);
      if (A < 0) return;
      const I = x.key === "Home" ? 0 : x.key === "End" ? E.length - 1 : x.key === "ArrowRight" ? (A + 1) % E.length : x.key === "ArrowLeft" ? (A + E.length - 1) % E.length : -1;
      I < 0 || (x.preventDefault(), E[I].focus({ preventScroll: !0 }));
    }
    return (x, E) => (L(), V("nav", {
      ref_key: "bar",
      ref: o,
      class: "glass-tab-bar",
      "data-glass-host": "",
      "aria-label": e.label,
      "data-mode": x.$slots.icon ? p.value : "text",
      style: Je({ "--bar-tint": e.tint, "--bar-blur": Math.max(0, e.blur) + "px" }),
      "data-inline": e.inline || void 0,
      "data-compact": c.value || void 0,
      "data-narrow": w.value || void 0,
      "data-split": !!e.searchLabel && !v.value || void 0
    }, [
      Ge(To, {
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
        "data-glass-preview": i.value ?? void 0,
        "data-pointer-focus": l.value || void 0,
        onFocusout: E[0] || (E[0] = (A) => l.value = !1),
        onKeydown: d,
        onPointermove: b,
        onPointerup: T,
        onPointercancel: T,
        onLostpointercapture: T
      }, [
        Ge(nc, {
          value: u.value,
          orientation: "horizontal"
        }, null, 8, ["value"]),
        (L(!0), V(Vt, null, pa(e.items, (A, I) => (L(), V("button", {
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
          u.value === A.value ? (L(), V("span", Sg)) : Ye("", !0),
          x.$slots.icon && p.value !== "text" ? (L(), V("span", Tg, [
            Bt(x.$slots, "icon", {
              item: A,
              index: I,
              active: u.value === A.value
            }, void 0, !0)
          ])) : Ye("", !0),
          W("span", Eg, We(A.label), 1)
        ], 40, kg))), 128))
      ], 40, Mg),
      e.searchLabel ? (L(), V("button", {
        key: 0,
        class: "bar-search",
        type: "button",
        "data-glass-drop": "",
        "aria-label": e.searchLabel,
        "aria-pressed": e.searchActive,
        onClick: E[1] || (E[1] = (A) => s("search"))
      }, [
        Bt(x.$slots, "search", {}, () => [
          E[2] || (E[2] = W("svg", {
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
      ], 8, Rg)) : Ye("", !0)
    ], 12, yg));
  }
}), e1 = /* @__PURE__ */ Xo(Cg, [["__scopeId", "data-v-5a1dbb72"]]), Ag = {
  key: 1,
  class: "relative z-20 flex"
}, Lg = {
  key: 2,
  class: "relative z-20"
}, t1 = /* @__PURE__ */ Ut({
  __name: "GlassTabs",
  props: /* @__PURE__ */ so({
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
    const t = e, a = fo(e, "modelValue"), s = Ws(), o = {
      sm: "h-7 px-3 text-xs gap-1.5 [&_svg]:size-3.5",
      md: "h-8 px-3.5 text-[13px] gap-1.5 [&_svg]:size-4",
      lg: "h-10 px-4 text-sm gap-2 [&_svg]:size-4"
    }, n = {
      sm: "rounded-[18px]",
      md: "rounded-[20px]",
      lg: "rounded-[24px]"
    }, i = () => {
      const r = t.orientation === "vertical", l = /(^|\s)!?rounded-/.test(String(s.class ?? "")) ? "" : r ? n[t.size] : "rounded-full";
      return `relative isolate inline-flex ${r ? "flex-col items-stretch" : "items-center"} gap-1 ${l} bg-black/[0.05] p-1 dark:bg-white/[0.08]`;
    }, u = (r) => `relative inline-flex cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap transition-colors duration-200 outline-none [[data-glass-moving]_&]:transition-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] [&_svg]:shrink-0 ${o[t.size]} ${r ? "text-neutral-900 dark:text-white [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400" : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"}`;
    return (r, l) => (L(), je(N(qu), {
      modelValue: a.value,
      "onUpdate:modelValue": l[0] || (l[0] = (c) => a.value = c),
      "aria-label": e.label,
      orientation: e.orientation,
      name: e.name,
      "data-glass-host": "",
      class: ze(i())
    }, {
      default: Re(() => [
        Ge(nc, {
          value: a.value,
          orientation: e.orientation
        }, null, 8, ["value", "orientation"]),
        (L(!0), V(Vt, null, pa(e.options, (c) => (L(), je(N(Vu), {
          key: c.value,
          class: ze(["glass-native", u(c.value === a.value)]),
          value: c.value,
          "aria-label": c["aria-label"]
        }, {
          default: Re(() => [
            c.value === a.value ? (L(), V("span", {
              key: 0,
              "aria-hidden": "true",
              "data-glass-highlight": "",
              class: ze(["absolute inset-0 rounded-full [[data-glass-moving]_&]:opacity-0", e.highlightClassName])
            }, null, 2)) : Ye("", !0),
            r.$slots.icon ? (L(), V("span", Ag, [
              Bt(r.$slots, "icon", { option: c })
            ])) : Ye("", !0),
            c.label ? (L(), V("span", Lg, We(c.label), 1)) : Ye("", !0)
          ]),
          _: 2
        }, 1032, ["value", "aria-label", "class"]))), 128))
      ]),
      _: 3
    }, 8, ["modelValue", "aria-label", "orientation", "name", "class"]));
  }
}), Fg = 0.6, $g = 10.25, Pg = {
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
}, Bg = { tintColor: "#000000", borderColor: "#ffffff", borderAlpha: 0.79 }, zg = { x: 96, y: 240, fixedWidth: !0 }, sr = 10, yr = 44, fn = yr + 10, xo = { x: 40, top: 50, bottom: 40, rampX: 143, rampTop: 120, rampBottom: 0, layers: 4, peak: 2 };
function Ig(e, t) {
  const a = Math.max(1, Math.round(xo.layers)), s = a * (a + 1) * (2 * a + 1) / 6, o = Math.max(0, e * xo.peak);
  return Array.from({ length: a }, (n, i) => {
    const u = (c, h, p = 0) => `${(Math.max(0, c) * h / a - p).toFixed(1)}px`, r = `linear-gradient(to right, transparent ${u(xo.rampX, i, t.left)}, #000 ${u(xo.rampX, i + 1, t.left)}, #000 calc(100% - ${u(xo.rampX, i + 1, t.right)}), transparent calc(100% - ${u(xo.rampX, i, t.right)}))`, l = `linear-gradient(to bottom, transparent ${u(xo.rampTop, i)}, #000 ${u(xo.rampTop, i + 1)}, #000 calc(100% - ${u(xo.rampBottom, i + 1)}), transparent calc(100% - ${u(xo.rampBottom, i)}))`;
    return { blur: `blur(${(o * (i + 1) / Math.sqrt(s)).toFixed(2)}px)`, mask: `${r}, ${l}` };
  });
}
const sn = { wait: 0.5, from: 0.8, mass: 1, stiffness: 256, damping: 19.2, haze: 40 }, nr = { time: 0.15, blur: 10, scale: 1.03 }, Ki = 48;
function Og({ mass: e, stiffness: t, damping: a }) {
  const s = Math.sqrt(Math.max(1, t) / Math.max(0.05, e)), o = Math.max(0.05, a / (2 * Math.sqrt(Math.max(1, t) * Math.max(0.05, e)))), n = Math.min(3, Math.max(0.15, Math.log(500) / (Math.min(o, 1) * s))), i = (l) => {
    if (o < 1) {
      const c = s * Math.sqrt(1 - o * o);
      return 1 - Math.exp(-o * s * l) * (Math.cos(c * l) + o * s / c * Math.sin(c * l));
    }
    return 1 - Math.exp(-s * l) * (1 + s * l);
  }, u = 24, r = Array.from({ length: u + 1 }, (l, c) => c === u ? 1 : Number(i(n * c / u).toFixed(3)));
  return { time: n, easing: `linear(${r.join(",")})` };
}
const Dg = "border border-black/8 bg-white/(--glass-toast-tint) text-neutral-900 backdrop-blur-(--glass-toast-blur) backdrop-saturate-150 dark:border-white/8 dark:bg-black/(--glass-toast-tint) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", Ng = "absolute inset-x-0 origin-bottom z-[calc(100-var(--glass-toast-index,var(--toast-index)))] h-[calc(var(--glass-toast-open)*var(--toast-height)+(1-var(--glass-toast-open))*var(--toast-front-height))] data-[front]:h-(--toast-height) [translate:var(--toast-swipe-x,0px)_calc(var(--y)+var(--toast-swipe-y,0px))] [scale:calc(1-(1-var(--glass-toast-open))*var(--glass-toast-index,var(--toast-index))*0.05)]", Ug = "top-0 [--y:calc(var(--glass-toast-open)*(var(--glass-toast-offset,var(--toast-offset))+var(--glass-toast-index,var(--toast-index))*var(--glass-toast-gap)+var(--glass-toast-head))+(1-var(--glass-toast-open))*var(--glass-toast-index,var(--toast-index))*10px)]", Wg = "bottom-0 [--glass-toast-after:max(0,var(--glass-toast-count,var(--toast-count))-1-var(--glass-toast-index,var(--toast-index)))] [--y:calc(-1*(var(--glass-toast-open)*(var(--glass-toast-stack,var(--toast-stack-height))-var(--glass-toast-offset,var(--toast-offset))-var(--toast-height,0px)+var(--glass-toast-after)*var(--glass-toast-gap))+(1-var(--glass-toast-open))*var(--glass-toast-after)*10px))]", Gg = "[transition:translate_.45s_cubic-bezier(.22,1,.36,1),scale_.45s_cubic-bezier(.22,1,.36,1),height_.45s_cubic-bezier(.22,1,.36,1),opacity_.25s_ease-out] data-[arriving]:[transition:opacity_.2s_ease-out_var(--glass-toast-wait),scale_var(--glass-toast-time,.6s)_var(--glass-toast-spring,linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1))_var(--glass-toast-wait),translate_.45s_cubic-bezier(.22,1,.36,1),height_.45s_cubic-bezier(.22,1,.36,1)] data-[starting-style]:opacity-0 data-[starting-style]:[transition:none] data-[starting-style]:data-[front]:[scale:var(--glass-toast-from,0.8)] data-[ending-style]:opacity-0 motion-safe:data-[ending-style]:[scale:calc((1-(1-var(--glass-toast-open))*var(--glass-toast-index,var(--toast-index))*0.05)*var(--glass-toast-leave-scale,1.03))] data-[ending-style]:[transition:opacity_var(--glass-toast-leave,.15s)_ease-out,scale_var(--glass-toast-leave,.15s)_ease-out,translate_.3s_cubic-bezier(.32,.72,0,1)] data-[ending-style]:data-[swipe-direction=left]:[translate:-110%_var(--y)] data-[ending-style]:data-[swipe-direction=right]:[translate:110%_var(--y)] data-[ending-style]:data-[swipe-direction=up]:[translate:0_calc(var(--y)-100%)] data-[ending-style]:data-[swipe-direction=down]:[translate:0_calc(var(--y)+100%)] data-[swiping]:[transition:none] motion-reduce:[transition-property:opacity]! motion-reduce:[transition-delay:0s]!", ji = "inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-[13px] font-semibold whitespace-nowrap outline-none transition-[background-color,scale,opacity] duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.97] motion-reduce:active:scale-100 data-[pending]:opacity-60", Xg = { class: "flex min-w-0 flex-1 flex-col gap-0.5 py-0.5 transition-opacity" }, Hg = /* @__PURE__ */ Ut({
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
    const a = e, s = t, o = Kt(), n = Nt(!0);
    function i(r) {
      jo(r.closest('[data-slot="toast-region"]') ?? r);
    }
    ht(o, (r, l, c) => {
      const h = r?.parentElement;
      if (!h) return;
      i(h);
      const p = () => i(h), M = (A) => A.buttons && i(h);
      h.addEventListener("transitionrun", p), h.addEventListener("pointerdown", p), h.addEventListener("pointermove", M);
      const w = h.closest('[data-slot="toast-region"]');
      let v = { index: "", offset: "", count: "", stack: "" }, y = 0;
      const g = () => {
        y = 0, !h.hasAttribute("data-ending-style") && (v = { index: h.style.getPropertyValue("--toast-index"), offset: h.style.getPropertyValue("--toast-offset"), count: w?.style.getPropertyValue("--toast-count") ?? "", stack: w?.style.getPropertyValue("--toast-stack-height") ?? "" });
      }, S = new MutationObserver(() => {
        if (!h.hasAttribute("data-ending-style")) return void (y ||= requestAnimationFrame(g));
        !v.index || h.style.getPropertyValue("--glass-toast-index") || (h.style.setProperty("--glass-toast-index", v.index), h.style.setProperty("--glass-toast-offset", v.offset || "0px"), v.count && h.style.setProperty("--glass-toast-count", v.count), v.stack && h.style.setProperty("--glass-toast-stack", v.stack));
      });
      S.observe(h, { attributes: !0, attributeFilter: ["style", "data-ending-style"] }), w && S.observe(w, { attributes: !0, attributeFilter: ["style"] }), g(), w && s("seen", w);
      const { gather: k, side: f } = a, b = k && !!w && h.hasAttribute("data-front") && !h.hasAttribute("data-ending-style") && Pl(), T = window.setTimeout(() => {
        if (!b || !w || !h.isConnected || h.hasAttribute("data-ending-style")) return;
        const A = w.getBoundingClientRect(), I = h.offsetHeight, F = Math.max(0, (Number(w.style.getPropertyValue("--toast-count")) || 1) - 1), D = f === "top" ? A.top + I / 2 : w.hasAttribute("data-listed") ? A.top + fn + I / 2 : A.bottom - F * 10 - I / 2;
        yh({ x: A.left + A.width / 2, y: D }, { skip: (Y) => Y === w, haze: sn.haze });
      }, Ki), d = b ? Ki + Math.round(Pa.in * sn.wait) : 0, x = Og(sn);
      h.style.setProperty("--glass-toast-wait", `${d}ms`), h.style.setProperty("--glass-toast-from", String(sn.from)), h.style.setProperty("--glass-toast-time", `${x.time.toFixed(3)}s`), h.style.setProperty("--glass-toast-spring", x.easing), h.style.setProperty("--glass-toast-leave", `${nr.time}s`), h.style.setProperty("--glass-toast-leave-blur", `${nr.blur}px`), h.style.setProperty("--glass-toast-leave-scale", String(nr.scale));
      const E = window.setTimeout(() => {
        n.value = !1;
      }, d + x.time * 1e3 + 50);
      c(() => {
        clearTimeout(E), clearTimeout(T), cancelAnimationFrame(y), S.disconnect(), h.removeEventListener("transitionrun", p), h.removeEventListener("pointerdown", p), h.removeEventListener("pointermove", M);
      });
    }, { flush: "post" });
    const u = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": !0 };
    return (r, l) => (L(), je(N(Yu), {
      "data-glass-host": "",
      "data-glass-toast": "",
      "data-arriving": n.value ? "" : void 0,
      class: ze(["group/toast rounded-[22px] text-sm outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]", [e.side === "top" ? N(Ug) : N(Wg), N(Ng), N(Gg), N(Dg)]])
    }, {
      default: Re(() => [
        Ge(To, {
          material: "clear",
          tint: e.tint,
          blur: e.blur,
          swell: !1,
          slack: N(zg),
          optics: e.optics
        }, null, 8, ["tint", "blur", "slack", "optics"]),
        l[6] || (l[6] = W("span", {
          "aria-hidden": "true",
          class: "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_10px_30px_rgb(0_0_0/0.1)]",
          style: { zIndex: -2 }
        }, null, -1)),
        W("div", {
          ref_key: "inner",
          ref: o,
          class: "flex h-full items-center gap-3 overflow-hidden rounded-[inherit] py-3 pr-3 pl-4 transition-opacity duration-200 group-[:not([data-front])]/toast:opacity-(--glass-toast-open) group-[:not([data-front])]/toast:[transition-delay:calc((1-var(--glass-toast-open))*300ms)] motion-safe:group-data-[ending-style]/toast:[filter:blur(var(--glass-toast-leave-blur,10px))] motion-safe:group-data-[ending-style]/toast:[transition:filter_var(--glass-toast-leave,.15s)_linear(0.2,0.55,0.8,0.93,1)]"
        }, [
          e.data.type === "success" ? (L(), V("svg", Ta({ key: 0 }, u, { class: "size-5 shrink-0" }), [...l[0] || (l[0] = [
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
          ])], 16)) : e.data.type === "info" ? (L(), V("svg", Ta({ key: 1 }, u, { class: "size-5 shrink-0" }), [...l[1] || (l[1] = [
            W("circle", {
              cx: "12",
              cy: "12",
              r: "9",
              opacity: ".35"
            }, null, -1),
            W("path", { d: "M12 11v5.5M12 7.75v.01" }, null, -1)
          ])], 16)) : e.data.type === "warning" ? (L(), V("svg", Ta({ key: 2 }, u, { class: "size-5 shrink-0" }), [...l[2] || (l[2] = [
            W("path", {
              d: "M12 4.5l8.5 14.5h-17z",
              opacity: ".35"
            }, null, -1),
            W("path", { d: "M12 10.5v3.75M12 16.9v.01" }, null, -1)
          ])], 16)) : e.data.type === "error" ? (L(), V("svg", Ta({ key: 3 }, u, { class: "size-5 shrink-0" }), [...l[3] || (l[3] = [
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
          }), [...l[4] || (l[4] = [
            W("circle", {
              cx: "12",
              cy: "12",
              r: "9",
              opacity: ".2"
            }, null, -1),
            W("path", { d: "M21 12a9 9 0 0 0-9-9" }, null, -1)
          ])], 16)) : Ye("", !0),
          Bt(r.$slots, "default", {}, () => [
            W("div", Xg, [
              Ge(N(Ku), { class: "leading-snug font-semibold" }),
              Ge(N(ju), { class: "leading-snug opacity-70" })
            ]),
            e.data.cancel ? (L(), je(N(Br), {
              key: 0,
              "data-glass-pick": "",
              action: e.data.cancel.onCancel,
              class: ze(["glass-native -mx-1.5 px-2.5 opacity-70 hover:opacity-100", N(ji)])
            }, {
              default: Re(() => [
                da(We(e.data.cancel.label), 1)
              ]),
              _: 1
            }, 8, ["action", "class"])) : Ye("", !0),
            Ge(N(Zu), {
              "data-glass-pick": "",
              class: ze(["glass-native bg-current/10 hover:bg-current/15", N(ji)])
            }, null, 8, ["class"])
          ])
        ], 512),
        Ge(N(Br), {
          "aria-label": "关闭通知",
          class: "glass-native absolute -top-1.5 -left-1.5 z-[1] grid size-5.5 cursor-pointer place-items-center rounded-full bg-white text-neutral-600 opacity-0 shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.12)] outline-none transition-[opacity,scale] duration-150 group-hover/toast:opacity-100 group-focus-visible/toast:opacity-100 group-has-[:focus-visible]/toast:opacity-100 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.92] motion-reduce:active:scale-100 group-[:not([data-front])]/toast:[visibility:var(--glass-toast-behind)] group-data-[ending-style]/toast:invisible! group-data-[glass-tone=dark]/toast:bg-neutral-800 group-data-[glass-tone=dark]/toast:text-neutral-300 group-data-[glass-tone=dark]/toast:shadow-[0_0_0_0.5px_rgb(255_255_255/0.2),0_2px_6px_rgb(0_0_0/0.3)] group-data-[glass-tone=dark]/toast:hover:text-white [@media(hover:none)]:opacity-100"
        }, {
          default: Re(() => [
            (L(), V("svg", Ta(u, {
              "stroke-width": "2.75",
              class: "pointer-events-none size-2.5"
            }), [...l[5] || (l[5] = [
              W("path", { d: "M6 6l12 12M18 6L6 18" }, null, -1)
            ])], 16))
          ]),
          _: 1
        })
      ]),
      _: 3
    }, 8, ["data-arriving", "class"]));
  }
}), rc = /* @__PURE__ */ Symbol("GlassToastReaching"), Zi = /* @__PURE__ */ Ut({
  __name: "GlassToastFace",
  props: {
    word: {},
    at: {}
  },
  setup(e) {
    const t = Ms(rc);
    return (a, s) => (L(), je(jl, {
      word: e.word,
      shown: !!N(t) == (e.at === "reach")
    }, {
      default: Re(() => [
        Bt(a.$slots, "default")
      ]),
      _: 3
    }, 8, ["word", "shown"]));
  }
}), _g = ["inert"], qg = { class: "min-w-0 flex-1 truncate text-[15px] font-semibold" }, Vg = ["d"], Qi = "gap-0! transition-[padding] duration-[320ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:transition-none", Yg = /* @__PURE__ */ Ut({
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
    const a = e, s = t, o = Kt(), n = Kt({ left: 0, right: 0 }), i = Kt(!1);
    Gs(rc, i);
    const u = Math.max(0, xo.x), r = Te(() => Ig(a.blur, n.value)), l = Te(() => "transition-opacity duration-300 ease-out " + (a.shown ? "opacity-100" : "opacity-0")), c = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": !0, class: "pointer-events-none size-3" };
    return ht(o, (h, p, M) => {
      if (!h) return;
      const w = () => {
        const y = h.getBoundingClientRect();
        n.value = { left: Math.max(0, Math.ceil(u - y.left)), right: Math.max(0, Math.ceil(u - (document.documentElement.clientWidth - y.right))) };
      }, v = () => jo(h);
      w(), window.addEventListener("resize", w), h.addEventListener("transitionrun", v), M(() => {
        window.removeEventListener("resize", w), h.removeEventListener("transitionrun", v);
      });
    }, { flush: "post" }), ht(() => a.shown, (h) => {
      h || (i.value = !1);
    }), (h, p) => (L(), V("div", {
      ref_key: "row",
      ref: o,
      inert: !e.shown,
      class: ze(["absolute inset-x-0 h-11 transition-[translate] duration-300 ease-out motion-reduce:transition-none", [e.side === "top" ? "top-0" : "bottom-0", e.shown ? "" : "pointer-events-none", !e.shown && !e.lift ? "translate-y-2" : ""]]),
      style: Je(e.lift ? { translate: "0 calc(" + e.lift + " + " + (e.shown ? 0 : 8) + "px)" } : void 0)
    }, [
      W("span", {
        "aria-hidden": "true",
        class: "pointer-events-none absolute",
        style: Je({ top: -N(xo).top + "px", bottom: -N(xo).bottom + "px", left: n.value.left - N(u) + "px", right: n.value.right - N(u) + "px" })
      }, [
        (L(!0), V(Vt, null, pa(r.value, (M, w) => (L(), V("span", {
          key: w,
          class: ze(["absolute inset-0", l.value]),
          style: Je({ backdropFilter: M.blur, WebkitBackdropFilter: M.blur, maskImage: M.mask, WebkitMaskImage: M.mask, maskComposite: "intersect", WebkitMaskComposite: "source-in" })
        }, null, 6))), 128))
      ], 4),
      W("div", {
        class: ze(["relative flex h-full items-center gap-2 pr-1.5 pl-4 group-has-[[data-glass-toast][data-glass-tone=dark]]/toaster:text-white group-has-[[data-glass-toast][data-glass-tone=light]]/toaster:text-neutral-900", l.value])
      }, [
        W("span", qg, We(e.title), 1),
        e.less ? (L(), je(rs, {
          key: 0,
          size: "sm",
          tint: 1,
          pull: !1,
          "aria-label": e.less,
          onClick: p[0] || (p[0] = (M) => s("less")),
          class: ze([Qi, i.value ? "px-2.5!" : "px-3.5!"])
        }, {
          default: Re(() => [
            Ge(Zi, {
              word: e.less,
              at: "rest"
            }, {
              default: Re(() => [
                (L(), V("svg", pn(mn(c)), [
                  W("path", {
                    d: e.side === "top" ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6"
                  }, null, 8, Vg)
                ], 16))
              ]),
              _: 1
            }, 8, ["word"])
          ]),
          _: 1
        }, 8, ["aria-label", "class"])) : Ye("", !0),
        Ge(rs, {
          size: "sm",
          tint: 1,
          pull: !1,
          "aria-label": e.clear,
          onClick: p[1] || (p[1] = (M) => s("clear")),
          onPointerenter: p[2] || (p[2] = (M) => i.value = !0),
          onPointerleave: p[3] || (p[3] = (M) => i.value = !1),
          onFocus: p[4] || (p[4] = (M) => i.value = M.target.matches(":focus-visible")),
          onBlur: p[5] || (p[5] = (M) => i.value = !1),
          class: ze([Qi, i.value ? "px-3.5!" : "px-2.5!"])
        }, {
          default: Re(() => [
            Ge(Zi, {
              word: e.clear,
              at: "reach"
            }, {
              default: Re(() => [
                (L(), V("svg", pn(mn(c)), [...p[6] || (p[6] = [
                  W("path", { d: "M6 6l12 12M18 6L6 18" }, null, -1)
                ])], 16))
              ]),
              _: 1
            }, 8, ["word"])
          ]),
          _: 1
        }, 8, ["aria-label", "class"])
      ], 2)
    ], 14, _g));
  }
}), a1 = /* @__PURE__ */ Ut({
  __name: "GlassToaster",
  props: {
    gather: { type: Boolean, default: !0 },
    side: { default: "top" },
    align: { default: "end" },
    offset: { default: 16 },
    title: {},
    labels: {},
    expanded: { type: Boolean },
    tint: { default: Fg },
    blur: { default: $g },
    optics: {},
    toaster: {},
    maxVisible: {}
  },
  setup(e) {
    const t = e, a = Nt(!1), s = Nt(0), o = Nt(0), n = Kt(), i = Nt(!1), u = Te(() => t.expanded || a.value && s.value > 1), r = Te(() => u.value && s.value > 1), l = Te(() => r.value && o.value > 1), c = { stack: 0, count: 1 };
    let h = { x: 0, y: 0 };
    ht(n, (g, S, k) => {
      const f = g?.querySelector('[data-slot="toast-list"]');
      if (!g || !f) return;
      const b = () => {
        const d = f.querySelectorAll(":scope > :not([data-ending-style])").length;
        s.value = f.children.length, o.value = d;
        const x = parseFloat(g.style.getPropertyValue("--toast-stack-height"));
        d > 1 && x > 0 && Number(g.style.getPropertyValue("--toast-count")) === d && (c.stack = x, c.count = d);
      };
      b();
      const T = new MutationObserver(b);
      T.observe(f, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["data-ending-style"] }), T.observe(g, { attributes: !0, attributeFilter: ["style"] }), k(() => T.disconnect());
    }, { flush: "post" }), ht(s, (g, S, k) => {
      if (g > 1) {
        i.value = !0;
        return;
      }
      a.value = !1;
      const f = setTimeout(() => {
        i.value = !1;
      }, 320);
      k(() => clearTimeout(f));
    });
    const p = Te(() => ({
      ...Pg,
      ...t.optics,
      dark: {
        ...Bg,
        ...t.optics?.borderColor ? { borderColor: t.optics.borderColor } : null,
        ...t.optics?.borderAlpha !== void 0 ? { borderAlpha: t.optics.borderAlpha } : null,
        ...t.optics?.dark
      }
    })), M = Te(() => t.side === "bottom" ? l.value ? `calc(-1 * (var(--toast-stack-height, 0px) + (var(--toast-count, 1) - 1) * ${sr}px + ${fn - yr}px))` : -(c.stack + (c.count - 1) * sr + fn - yr) + "px" : void 0), w = Te(() => {
      const g = Math.max(0, t.offset) + "px";
      return {
        inset: "auto",
        [t.side]: t.side === "top" ? `calc(env(safe-area-inset-top, 0px) + ${g})` : `calc(var(--keyboard-inset, 0px) + env(safe-area-inset-bottom, 0px) + ${g})`,
        ...t.align === "center" ? { left: "50%", translate: "-50% 0" } : t.align === "start" ? { insetInlineStart: `calc(env(safe-area-inset-left, 0px) + ${g})` } : { insetInlineEnd: `calc(env(safe-area-inset-right, 0px) + ${g})` },
        "--glass-toast-gap": sr + "px",
        "--glass-toast-open": Number(u.value),
        "--glass-toast-head": r.value ? fn + "px" : "0px",
        "--glass-toast-behind": u.value ? "visible" : "hidden",
        "--glass-toast-tint": Math.min(1, Math.max(0, t.tint)) * 100 + "%",
        "--glass-toast-blur": Math.max(0, t.blur) + "px"
      };
    });
    function v(g) {
      u.value || s.value < 2 || g.target.closest("button, a, input, textarea, select") || Math.hypot(g.clientX - h.x, g.clientY - h.y) <= 6 && (a.value = !0);
    }
    function y(g) {
      !u.value && s.value > 1 && g.target.matches(":focus-visible") && (a.value = !0);
    }
    return (g, S) => (L(), V(Vt, null, [
      Ge(N(Qu), {
        "data-glass-skip": "",
        "data-listed": u.value ? "" : void 0,
        toaster: e.toaster,
        side: e.side,
        align: e.align,
        "max-visible": e.maxVisible,
        expanded: u.value,
        style: Je(w.value),
        onPointerdown: S[1] || (S[1] = (k) => bc(h) ? h.value = { x: k.clientX, y: k.clientY } : h = { x: k.clientX, y: k.clientY }),
        onClick: v,
        onFocusin: y,
        class: "group/toaster m-0 h-(--toast-front-height) [contain:layout] [-webkit-tap-highlight-color:transparent] [interpolate-size:numeric-only] w-[min(22.5rem,calc(100vw-2rem))] overflow-visible border-0 bg-transparent p-0 text-inherit data-[listed]:h-[calc(var(--toast-stack-height)+(var(--toast-count)-1)*var(--glass-toast-gap)+var(--glass-toast-head))]"
      }, {
        default: Re(({ toast: k, item: f }) => [
          Ge(Hg, {
            data: k,
            side: e.side,
            gather: e.gather,
            tint: e.tint,
            blur: e.blur,
            optics: p.value,
            onSeen: S[0] || (S[0] = (b) => n.value = b)
          }, kn({ _: 2 }, [
            g.$slots.default ? {
              name: "default",
              fn: Re(() => [
                Bt(g.$slots, "default", {
                  toast: k,
                  item: f
                })
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["data", "side", "gather", "tint", "blur", "optics"])
        ]),
        _: 3
      }, 8, ["data-listed", "toaster", "side", "align", "max-visible", "expanded", "style"]),
      n.value && (s.value > 1 || i.value) ? (L(), je(xc, {
        key: 0,
        to: n.value
      }, [
        Ge(Yg, {
          shown: l.value,
          side: e.side,
          lift: M.value,
          title: e.title,
          blur: e.blur,
          less: e.expanded ? void 0 : e.labels?.less ?? "收起",
          clear: e.labels?.clear ?? "清空",
          onLess: S[2] || (S[2] = (k) => a.value = !1),
          onClear: S[3] || (S[3] = (k) => (e.toaster ?? N(pl)).dismiss())
        }, null, 8, ["shown", "side", "lift", "title", "blur", "less", "clear"])
      ], 8, ["to"])) : Ye("", !0)
    ], 64));
  }
});
function o1(e) {
  return pl.dismiss(e);
}
export {
  xo as $,
  sn as A,
  Gv as B,
  Hv as C,
  ta as D,
  Mp as E,
  _v as F,
  kp as G,
  xs as H,
  Bv as I,
  qv as J,
  ks as K,
  Lo as L,
  Cn as M,
  T0 as N,
  Rv as O,
  Vv as P,
  Yv as Q,
  Kv as R,
  Zv as S,
  jv as T,
  Qv as U,
  Jv as V,
  e1 as W,
  t1 as X,
  yv as Y,
  a1 as Z,
  wv as _,
  Mv as a,
  vr as a0,
  Qn as a1,
  nr as a2,
  Ts as a3,
  bo as a4,
  Rp as a5,
  Dl as a6,
  o1 as a7,
  So as a8,
  bv as a9,
  xv as aa,
  pf as ab,
  hf as ac,
  Lr as ad,
  kv as b,
  rs as c,
  Sv as d,
  Sn as e,
  Tv as f,
  Mi as g,
  Ev as h,
  Cv as i,
  N0 as j,
  Av as k,
  Lv as l,
  Fv as m,
  $v as n,
  To as o,
  nc as p,
  Pv as q,
  Ov as r,
  xt as s,
  zv as t,
  Uv as u,
  Iv as v,
  Wv as w,
  Dv as x,
  Nv as y,
  Xv as z
};
