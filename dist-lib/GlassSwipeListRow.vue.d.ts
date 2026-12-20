import type { GlassSwipeListAction, GlassSwipeListItem } from './swipe-list';
type __VLS_Props = {
    item: GlassSwipeListItem;
    actions: readonly GlassSwipeListAction[];
    open: boolean;
    radius: number | string;
    actionRadius: number | string;
    openLabel: string;
    closeLabel: string;
    tint?: number;
    blur?: number;
    live?: boolean;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        leading?: (props: {}) => any;
    } & {
        trailing?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    action: (action: GlassSwipeListAction) => any;
    "update:open": (open: boolean) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onAction?: ((action: GlassSwipeListAction) => any) | undefined;
    "onUpdate:open"?: ((open: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
