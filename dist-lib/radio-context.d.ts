import type { InjectionKey, Ref } from 'vue';
export type GlassRadioSize = 'sm' | 'md' | 'lg';
export type GlassRadioContext = {
    model: Ref<string | null>;
    size: Ref<GlassRadioSize>;
    theme: Ref<'light' | 'dark' | undefined>;
    color: Ref<string | undefined>;
    disabled: Ref<boolean>;
    swell: Ref<number>;
};
export declare const glassRadioKey: InjectionKey<GlassRadioContext>;
/** Design units: a 100-unit glass cap over a recessed ring, the same frame GlassCheckbox uses. */
export declare const BOX = 100;
export declare const MARGIN: {
    x: number;
    top: number;
    bottom: number;
};
export declare const boxSizes: Record<GlassRadioSize, number>;
/** The cap overhangs the ring and bends it at rest too, so the glass always reads as glass. */
export declare const CAP = 1.2;
export declare const REST_BEND = 0.55;
/** How far the default fill moves from tokens.accent toward tokens.accentDeep. */
export declare const DEFAULT_TONE = 0.12;
/** How far the outer band of the fill moves toward the deep tone. */
export declare const EDGE_DEPTH = 0.38;
/** Where the rim gradient starts, as a fraction of the radius. */
export declare const EDGE_START = 0.58;
/** Mix two hex colours; anything that is not a hex colour falls back to `to`. */
export declare function mixHex(from: string, to: string, t: number): string;
/** The fill under the glass: the centre tone and the deeper tone used for the rim band. */
export declare function fillTones(accent: string, accentDeep: string, custom: string | undefined): {
    center: string;
    rim: string;
};
/**
 * The same default fill for the no-WebGL fallback, where no tokens are handed in.
 * accent / accentDeep are identical in the light and dark token sets.
 */
export declare const FALLBACK_ACCENT: string;
