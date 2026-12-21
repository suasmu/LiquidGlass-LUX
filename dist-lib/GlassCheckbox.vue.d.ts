type __VLS_Props = {
    label?: string;
    description?: string;
    theme?: 'light' | 'dark';
    color?: string;
    shape?: 'rounded' | 'circle';
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
    required?: boolean;
    name?: string;
    swell?: number;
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
    shape: "circle" | "rounded";
    size: "sm" | "md" | "lg";
    swell: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
