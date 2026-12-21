import type { GlassPopup } from './upstream/popup';
import { type GlassMaterial } from './upstream/layer';
import type { GlassTempo } from './upstream/engine';
type GlassButtonGroupSize = 'sm' | 'md' | 'lg';
type __VLS_Props = {
    options?: {
        value: string;
        label: string;
        reveal?: string;
        disabled?: boolean;
        separator?: boolean;
    }[];
    label: string;
    orientation?: 'horizontal' | 'vertical';
    disabled?: boolean;
    loop?: boolean;
    size?: GlassButtonGroupSize;
    material?: GlassMaterial;
    tint?: number;
    tempo?: GlassTempo;
    popup?: GlassPopup;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    } & {
        icon?: (props: {
            option: {
                value: string;
                label: string;
                reveal?: string;
                disabled?: boolean;
                separator?: boolean;
            };
        }) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    select: (value: string) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onSelect?: ((value: string) => any) | undefined;
}>, {
    material: GlassMaterial;
    size: GlassButtonGroupSize;
    orientation: "vertical" | "horizontal";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
