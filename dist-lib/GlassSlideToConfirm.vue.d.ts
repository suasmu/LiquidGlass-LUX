export type GlassSlideState = 'idle' | 'pending' | 'success';
export type GlassSlideSize = 'sm' | 'md' | 'lg' | 'xl';
export type GlassSlideToConfirmProps = {
    /** The instruction, written in the track and used as the slider's name: "Slide to send $240". */
    label?: string;
    /** Runs once the thumb reaches the end. Return a promise to stay pending until it settles. */
    onConfirm?: () => unknown;
    /** Called when `onConfirm` throws or rejects; the thumb springs back to the start. */
    onConfirmError?: (error: unknown) => void;
    /** Written beside the spinner while `onConfirm` runs. */
    pendingLabel?: string;
    /** Written beside the check once it succeeds. */
    successLabel?: string;
    /** Replaces the instruction after a failure, until the next slide. */
    errorLabel?: string;
    /** Share of the track the thumb must pass before letting go confirms. The end itself confirms without letting go. */
    threshold?: number;
    /** Milliseconds after a success before the track opens again. `0` stays confirmed. */
    resetAfter?: number;
    /** Nudge the thumb every few seconds until it has been touched, to show that it moves. */
    hint?: boolean;
    /** The label is dim and a band of light crosses it again and again, at rest and while the thumb is dragged over it. `false` leaves the label plain. */
    shimmer?: boolean;
    size?: GlassSlideSize;
    /** Classes of the fill the thumb pulls behind it: its `bg-*` and the `text-*` written on it. */
    fillClassName?: string;
    /** `false` leaves the track bare: the thumb pulls no fill behind it, and `fillClassName` colours the success alone. */
    fill?: boolean;
    /** The held thumb's rim mirrors the page around the track: a colourful neighbour lights the rim that faces it, and the icon glows. */
    mirror?: boolean;
    disabled?: boolean;
};
type __VLS_Props = GlassSlideToConfirmProps & {
    confirmedLabel?: string;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        icon?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {
    reset: () => void;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    label: string;
    fill: boolean;
    size: GlassSlideSize;
    disabled: boolean;
    mirror: boolean;
    shimmer: boolean;
    resetAfter: number;
    threshold: number;
    hint: boolean;
    fillClassName: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
