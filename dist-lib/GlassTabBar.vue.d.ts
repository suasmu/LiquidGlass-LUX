import { type VNode } from 'vue';
export interface GlassTabBarItem {
    value: string;
    label: string;
    disabled?: boolean;
}
export type GlassTabBarMode = 'both' | 'icon' | 'text';
export interface GlassTabBarProps {
    modelValue: string | null;
    items: readonly GlassTabBarItem[];
    label?: string;
    /** By default, 'both' collapses to 'icon'. Missing icons fall back to labels. */
    mode?: GlassTabBarMode | {
        expanded?: GlassTabBarMode;
        collapsed?: GlassTabBarMode;
    };
    inline?: boolean;
    collapseOnScroll?: boolean;
    scrollTarget?: HTMLElement | null;
    searchLabel?: string;
    searchActive?: boolean;
    tint?: number;
    blur?: number;
    live?: boolean;
}
type __VLS_Slots = {
    icon?(props: {
        item: GlassTabBarItem;
        index: number;
        active: boolean;
    }): VNode[];
    search?(): VNode[];
};
declare const __VLS_base: import("vue").DefineComponent<GlassTabBarProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    search: () => any;
    "update:modelValue": (value: string) => any;
}, string, import("vue").PublicProps, Readonly<GlassTabBarProps> & Readonly<{
    onSearch?: (() => any) | undefined;
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
}>, {
    label: string;
    blur: number;
    mode: GlassTabBarMode | {
        expanded?: GlassTabBarMode;
        collapsed?: GlassTabBarMode;
    };
    tint: number;
    collapseOnScroll: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
