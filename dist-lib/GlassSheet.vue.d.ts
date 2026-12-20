import { type GlassOptics } from './upstream/layer';
import type { GlassTempo } from './upstream/engine';
export interface GlassSheetProps {
    modelValue: boolean;
    title: string;
    description?: string;
    /** Heights as fractions of the viewport, in (0, 1]. */
    snapPoints?: readonly number[];
    /** A height from snapPoints, not an index. */
    snap?: number;
    draggable?: boolean;
    dismissible?: boolean;
    /** Show the header close button. Defaults to true, independently of dismissible. */
    showClose?: boolean;
    tempo?: GlassTempo;
    /** Spring speed multiplier for opening, closing and snapping. Overrides tempo. */
    speed?: number;
    closeLabel?: string;
    handleLabel?: string;
    tint?: number;
    blur?: number;
    dim?: number;
    live?: boolean;
    optics?: GlassOptics;
}
declare const __VLS_template: () => {
    __VLS_Slots: {
        background?: (props: {}) => any;
    } & {
        default?: (props: {}) => any;
    } & {
        footer?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<GlassSheetProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (open: boolean) => any;
    openChangeComplete: (open: boolean) => any;
    "update:snap": (height: number) => any;
}, string, import("vue").PublicProps, Readonly<GlassSheetProps> & Readonly<{
    "onUpdate:modelValue"?: ((open: boolean) => any) | undefined;
    onOpenChangeComplete?: ((open: boolean) => any) | undefined;
    "onUpdate:snap"?: ((height: number) => any) | undefined;
}>, {
    blur: number;
    tint: number;
    draggable: boolean;
    dim: number;
    dismissible: boolean;
    snapPoints: readonly number[];
    showClose: boolean;
    closeLabel: string;
    handleLabel: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
