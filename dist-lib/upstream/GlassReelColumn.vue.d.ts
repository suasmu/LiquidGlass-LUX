import { type DateInputSegmentData } from '@ui-sdk/vue/date-input';
import { type Reels, type GlassDateReelMode } from './date-reel';
type __VLS_Props = {
    segment: DateInputSegmentData;
    disabled: boolean;
    readOnly: boolean;
    order: number;
    reels: Reels;
    locale?: string;
    step: number;
    years: [number, number];
    mode: GlassDateReelMode;
    ctl: {
        setValue: (value: string | null) => boolean;
    };
    height: number;
    playing: boolean;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
