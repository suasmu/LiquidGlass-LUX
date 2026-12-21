type __VLS_Props = {
    label?: string;
    description?: string;
    theme?: 'light' | 'dark';
    color?: string;
    size?: 'sm' | 'md' | 'lg';
    labelSide?: 'left' | 'right';
    disabled?: boolean;
    name?: string;
    lensScale?: number;
    refraction?: number;
    knobBounce?: number;
};
type __VLS_ModelProps = {
    modelValue: boolean;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_export: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
}>, {
    label: string;
    refraction: number;
    size: "sm" | "md" | "lg";
    lensScale: number;
    labelSide: "left" | "right";
    knobBounce: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
