import type { GlassTempo } from './upstream/engine';
import type { GlassMaterial } from './upstream/layer';
type GlassButtonSize = 'sm' | 'md' | 'lg' | 'xl';
type __VLS_Props = {
    material?: GlassMaterial;
    variant?: GlassMaterial;
    size?: GlassButtonSize;
    iconPosition?: 'start' | 'end';
    tint?: number;
    pull?: boolean;
    swell?: boolean;
    live?: boolean;
    tempo?: GlassTempo;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        render?: (props: {
            props: Record<string, unknown>;
            state: NoInfer<import("@ui-sdk/core/button").ButtonState>;
            children: import("vue").FunctionalComponent;
        }) => any;
    } & {
        icon?: (props: {}) => any;
    } & {
        default?: (props: {}) => any;
    } & {
        icon?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    size: GlassButtonSize;
    swell: boolean;
    pull: boolean;
    type: "button" | "reset" | "submit";
    iconPosition: "end" | "start";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
