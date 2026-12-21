import type { GlassTempo } from './upstream/engine';
import type { GlassMenuEntry } from './upstream/menu-types';
type __VLS_Props = {
    label: string;
    items?: GlassMenuEntry[];
    over?: 'center' | 'edge';
    from?: 'top' | 'bottom';
    tempo?: GlassTempo;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        anchor?: (props: {
            popup: {
                setTrigger: (canvas: HTMLCanvasElement | null) => () => void;
                setPanel: (canvas: HTMLCanvasElement | null, hold: HTMLElement | null, cardShadow: HTMLElement | null) => () => void;
                setTempo: (next: GlassTempo | undefined) => void;
            };
        }) => any;
    } & {
        trigger?: (props: {}) => any;
    } & {
        default?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    select: (value: string) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onSelect?: ((value: string) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
