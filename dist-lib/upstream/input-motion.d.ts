import type { GlassMaterial, GlassOptics } from './layer';
export type GlassInputSize = 'sm' | 'md' | 'lg';
export declare const sizes: Record<GlassInputSize, {
    h: number;
    pad: number;
    text: string;
    icon: string;
}>;
export declare const APART = 1.25;
export declare const OPTICS: GlassOptics;
export declare const fallback: Record<GlassMaterial, string>;
export declare const ease = "ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none";
/**
 * The shake of a value that fails its check: these steps of `translateX` (px) in this long (ms),
 * each step on this curve (motion's easeIn). Lué Studio's numbers: do not tune them casually.
 */
export declare const INPUT_SHAKE: {
    x: number[];
    ms: number;
    ease: string;
};
/**
 * GlassInputError's pill. It comes in from `from` on a spring (motion's `bounce` and
 * `visualDuration`), stays `hideAfter` ms, and goes to `leave` in `leave.ms` on `leave.ease`
 * (motion's easeOut). Lué Studio's numbers: do not tune them casually.
 */
export declare const INPUT_ERROR: {
    from: {
        y: number;
        scale: number;
        blur: number;
    };
    spring: {
        bounce: number;
        visualDuration: number;
    };
    hideAfter: number;
    leave: {
        y: number;
        scale: number;
        blur: number;
        ms: number;
        ease: string;
    };
};
/**
 * motion's spring for `bounce` and `visualDuration`, as Web Animations take it: a `linear()` curve
 * and the time it takes to settle. Stiffness (2π / (1.2 × visualDuration))², damping
 * 2 × (1 − bounce) × √stiffness, mass 1: motion's own conversion. It overshoots (scale past 1, the
 * pill a little above its place), as motion's does.
 */
export declare function springCurve({ bounce, visualDuration }: {
    bounce: number;
    visualDuration: number;
}): {
    ms: number;
    easing: string;
};
export declare const reduced: () => boolean;
/**
 * Starts an animation on the frame it was asked for, as motion does (its time counts from that
 * frame's start), not on the next one, where Web Animations would begin it: a frame sooner.
 */
export declare function now(animation: Animation): Animation;
