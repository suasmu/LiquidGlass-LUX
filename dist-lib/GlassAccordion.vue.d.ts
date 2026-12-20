import { type GlassOptics } from './upstream/layer';
import type { GlassTempo } from './upstream/engine';
type __VLS_Props = {
    items: {
        value: string;
        title: string;
        content: string;
        disabled?: boolean;
    }[];
    multiple?: boolean;
    variant?: 'pills' | 'tiles';
    bounce?: boolean;
    tint?: number;
    blur?: number;
    optics?: GlassOptics;
    tempo?: GlassTempo;
};
type __VLS_ModelProps = {
    modelValue?: string[];
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_template: () => {
    __VLS_Slots: {
        [x: string]: ((props: {}) => any) | undefined;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: string[]) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string[]) => any) | undefined;
}>, {
    blur: number;
    tint: number;
    variant: "pills" | "tiles";
    bounce: boolean;
    modelValue: string[];
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
