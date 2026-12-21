import { type ThinkingOrbState } from './thinking-orbs';
type __VLS_Props = {
    state?: ThinkingOrbState;
    size?: number;
    color?: string;
    speed?: number;
    label?: string;
    tint?: number;
    live?: boolean;
    shimmer?: boolean;
    paused?: boolean;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    size: number;
    state: ThinkingOrbState;
    speed: number;
    shimmer: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
