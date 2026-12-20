import type { MenuData } from '@ui-sdk/core/menu';
import type { GlassTempo } from './upstream/engine';
import type { GlassMenuEntry } from './upstream/menu-types';
type __VLS_Props = {
    label?: string;
    items?: GlassMenuEntry[] | MenuData;
    mode?: 'grow' | 'dropdown';
    over?: 'center' | 'edge';
    from?: 'top' | 'bottom';
    tempo?: GlassTempo;
    side?: 'top' | 'right' | 'bottom' | 'left';
    align?: 'start' | 'center' | 'end';
    sideOffset?: number;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    } & {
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
}>, {
    side: "left" | "top" | "right" | "bottom";
    mode: "grow" | "dropdown";
    from: "top" | "bottom";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
