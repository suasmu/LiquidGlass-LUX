import type { GlassMaterial } from './upstream/layer';
import { type SWEEP, type SweepFrom } from './upstream/glass-sweep';
export type GlassActionState = 'idle' | 'pending' | 'success';
/** The page's turn on a success: `sweepPage`'s own options, with the action as its work. */
export type GlassActionSweep = {
    /**
     * Turns the page as the band leaves: a navigation, or a state update (flushed for you). It runs
     * inside a view transition, so the new page has to be there when it returns or resolves.
     * Left out, the band crosses the page as it is, and the button's success is what has changed.
     */
    change?: () => unknown;
    /** Where the band comes from: a side of the screen, or `center`, a ring out of the button. Default: `SWEEP.from`. */
    from?: SweepFrom;
    /** Four colours of your own (hex), from the back of the band's wake to its front; `null` is the kit's palette. Default: `SWEEP.colors`. */
    colors?: readonly string[] | null;
    /** Numbers of `SWEEP` for this button's turn alone (a palette of its own, say), as `sweepPage` takes them. `from` and `colors` win over it. */
    tune?: Partial<typeof SWEEP>;
};
type __VLS_Props = {
    action?: () => unknown;
    onAction?: () => unknown;
    label?: string;
    pendingLabel?: string;
    successLabel?: string;
    errorLabel?: string;
    retryLabel?: string;
    resetAfter?: number;
    resetKey?: unknown;
    sweep?: boolean | GlassActionSweep;
    material?: GlassMaterial;
    size?: 'sm' | 'md' | 'lg';
    tint?: number;
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
};
declare function reset(): void;
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    } & {
        default?: (props: {}) => any;
    } & {
        icon?: (props: {}) => any;
    } & {
        default?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {
    reset: typeof reset;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    error: (error: unknown) => any;
    success: () => any;
    actionError: (error: unknown) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onError?: ((error: unknown) => any) | undefined;
    onSuccess?: (() => any) | undefined;
    onActionError?: ((error: unknown) => any) | undefined;
}>, {
    label: string;
    material: GlassMaterial;
    size: "sm" | "md" | "lg";
    type: "button" | "reset" | "submit";
    resetAfter: number;
    sweep: boolean | GlassActionSweep;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
