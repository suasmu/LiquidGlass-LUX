import { type Toaster, type ToastContent } from '@ui-sdk/vue/toast';
import type { GlassOptics } from './upstream/layer';
type __VLS_Props = {
    gather?: boolean;
    side?: 'top' | 'bottom';
    align?: 'start' | 'center' | 'end';
    offset?: number;
    title?: string;
    labels?: {
        less?: string;
        clear?: string;
    };
    expanded?: boolean;
    tint?: number;
    blur?: number;
    optics?: GlassOptics;
    toaster?: Toaster<ToastContent>;
    maxVisible?: number;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {
            toast: import("@ui-sdk/core/toast").Toast<ToastContent>;
            item: import("@ui-sdk/core/toast").ToastItem<ToastContent>;
        }) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    blur: number;
    side: "top" | "bottom";
    tint: number;
    gather: boolean;
    offset: number;
    align: "center" | "end" | "start";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
