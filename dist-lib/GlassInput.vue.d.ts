import type { GlassMaterial, GlassOptics } from './upstream/layer';
import { type GlassInputSize } from './upstream/input-motion';
type __VLS_Props = {
    label?: string;
    placeholder?: string;
    error?: string;
    name?: string;
    type?: 'text' | 'email' | 'password' | 'search';
    disabled?: boolean;
    required?: boolean;
    readOnly?: boolean;
    size?: GlassInputSize;
    clearable?: boolean;
    clearLabel?: string;
    shake?: boolean;
    material?: GlassMaterial;
    tint?: number;
    blur?: number;
    optics?: GlassOptics;
    inputClass?: string;
};
type __VLS_ModelProps = {
    modelValue: string;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_template: () => {
    __VLS_Slots: {
        start?: (props: {}) => any;
    } & {
        end?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: string) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
}>, {
    blur: number;
    material: GlassMaterial;
    size: GlassInputSize;
    tint: number;
    type: "search" | "text" | "email" | "password";
    clearable: boolean;
    clearLabel: string;
    shake: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
