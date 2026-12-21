import type { CSSProperties } from 'vue';
import type { GlassMaterial, GlassOptics } from './layer';
declare const HEIGHT = 48;
declare const DROPLETS = 4;
/**
 * The field's own timing and measures, read on every render (the droplets' motion itself is the
 * engine's: BUD and SPRINGS.bud* in engine.ts). These values are the look: do not tune them casually.
 */
/**
 * The quick tempo (`tempo="quick"`, GlassTempo in engine.ts): Emil Kowalski's time for a list that
 * opens. Critically damped, the field is within 2% of its results by 250 ms and shut by 200 (about
 * 640 ms and 1.6 s by default); the text's room follows the droplets over 250 ms and 200.
 */
export declare const SEARCH_QUICK: {
    opening: {
        mass: number;
        stiffness: number;
        damping: number;
    };
    closing: {
        mass: number;
        stiffness: number;
        damping: number;
    };
    rowMs: number;
    rowBackMs: number;
};
export declare const SEARCH: {
    /** The gap between droplets, and between the field and the first one (px). */
    gap: number;
    /** The field keeps at least this much of itself (px) when its droplets are out: fewer come out of a narrow one. */
    bodyMin: number;
    /**
     * The field growing into its results, and shutting over them: its height rides a spring with
     * some weight. More `mass` makes it slower to start and to stop (and, past what `damping`
     * holds, it swings past its place before it settles); more `stiffness` pulls it there harder;
     * more `damping` calms it. Shutting is the softer of the two, so an emptied field never snaps.
     */
    opening: {
        mass: number;
        stiffness: number;
        damping: number;
    };
    closing: {
        mass: number;
        stiffness: number;
        damping: number;
    };
    /** Typed in while its droplets are out, the field takes them back in first: it opens this much later (ms). */
    meltMs: number;
    /** The text's own room follows the field's end: over this long as the droplets come out (ms), and this long as they go back in. */
    rowMs: number;
    rowBackMs: number;
    /**
     * A droplet's icon rides with its droplet and comes in as it lands: it begins to show once the
     * droplet is `iconFrom` of the way out (0–1) and is all there at `iconTo`. On the way it fades
     * up, grows from its own centre (from `iconScale` × its size) and clears out of `iconBlur` px
     * of blur. Each droplet has its own way out, so the icons come in order.
     */
    iconFrom: number;
    iconTo: number;
    iconScale: number;
    iconBlur: number;
    /** A placeholder too long for the field flows through it at this speed (px a second), its two copies this far apart (px). */
    flowSpeed: number;
    flowGap: number;
    /** With `arrive`: the field comes in over this long (ms), from this much larger (×). */
    arriveMs: number;
    arriveScale: number;
};
declare const FLOW_MASK: CSSProperties;
declare const ARRIVE_CSS = "\n@keyframes glass-search-in{from{opacity:0;scale:var(--glass-search-from,1.1);filter:blur(4px)}}\n[data-glass-arrive]{animation:glass-search-in var(--glass-search-ms,149ms) cubic-bezier(.2,.9,.3,1.12)}\n@keyframes glass-search-fade{from{opacity:0}}\n@media (prefers-reduced-motion:reduce){[data-glass-arrive]{animation:glass-search-fade .15s ease-out}}\n";
declare const OPTICS: GlassOptics;
declare const fallback: Record<GlassMaterial, string>;
declare const svg: {
    readonly viewBox: "0 0 24 24";
    readonly fill: "none";
    readonly stroke: "currentColor";
    readonly strokeWidth: 2;
    readonly strokeLinecap: "round";
    readonly strokeLinejoin: "round";
    readonly 'aria-hidden': true;
};
export { HEIGHT, DROPLETS, FLOW_MASK, ARRIVE_CSS, OPTICS, fallback, svg };
