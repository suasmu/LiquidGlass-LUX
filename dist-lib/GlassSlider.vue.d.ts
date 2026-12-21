type __VLS_Props = {
    label?: string;
    min?: number;
    max?: number;
    step?: number;
    name?: string;
    disabled?: boolean;
    theme?: 'light' | 'dark';
    color?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    showValue?: boolean;
    rollValue?: boolean;
    restFrost?: number;
    lensScale?: number;
    refraction?: number;
    dispersion?: number;
    rimIntensity?: number;
    magnification?: number;
    motionStretch?: number;
    motionSmoothing?: number;
    pressSpeed?: number;
    pressBounce?: number;
};
type __VLS_ModelProps = {
    modelValue: number;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_template: () => {
    __VLS_Slots: {
        'start-icon'?: (props: {}) => any;
    } & {
        'end-icon'?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: number) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: number) => any) | undefined;
}>, {
    label: string;
    refraction: number;
    size: "sm" | "md" | "lg" | "xl";
    dispersion: number;
    max: number;
    min: number;
    step: number;
    showValue: boolean;
    restFrost: number;
    lensScale: number;
    rimIntensity: number;
    magnification: number;
    motionStretch: number;
    motionSmoothing: number;
    pressSpeed: number;
    pressBounce: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
