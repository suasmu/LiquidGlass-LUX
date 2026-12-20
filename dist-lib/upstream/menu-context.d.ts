import type { ComputedRef, InjectionKey } from 'vue';
import type { GlassPopup } from './popup';
export declare const menuPopupKey: InjectionKey<ComputedRef<GlassPopup> | null>;
export declare const groupPopupKey: InjectionKey<{
    itemClass: ComputedRef<string>;
    register: (popup: GlassPopup) => () => void;
}>;
