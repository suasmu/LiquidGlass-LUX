type __VLS_Props = {
    options: readonly {
        value: string;
        label: string;
        'aria-label'?: string;
    }[];
    label?: string;
    orientation?: 'horizontal' | 'vertical';
    name?: string;
    size?: 'sm' | 'md' | 'lg';
    highlightClassName?: string;
};
type __VLS_ModelProps = {
    modelValue: string | null;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_template: () => {
    __VLS_Slots: {
        icon?: (props: {
            option: {
                value: string;
                label: string;
                'aria-label'?: string;
            };
        }) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: string | null) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string | null) => any) | undefined;
}>, {
    label: string;
    size: "sm" | "md" | "lg";
    orientation: "vertical" | "horizontal";
    highlightClassName: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
